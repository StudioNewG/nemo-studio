"""Simule dans Blender le rideau de tissu qui se déroule d'un rouleau, et écrit sa forme image par image.

Blender n'est pas une dépendance du site : il s'installe à part, en module Python (pip install bpy numpy).
  python scripts/curtain/simulate.py 1440 900 public/curtain/desktop.bin
  python scripts/curtain/simulate.py 390 844 public/curtain/phone.bin
Fichier écrit, compressé en gzip : un en-tête NCRT, puis pour chaque image l'écart de chaque sommet à sa place
dans le tissu tendu à plat (x et y en fraction de l'écran, y vers le bas, z vers la caméra en fraction de la
hauteur), en int16, en différence avec l'image précédente. Le texte n'y est pas : le site l'imprime en direct.
"""
import math
import struct
import sys

import bpy
import numpy as np

screen_w, screen_h = float(sys.argv[1]), float(sys.argv[2])
out_path = sys.argv[3]
H = 2.0
W = H * screen_w / screen_h
fps = 30
drop_s, settle_s = 1.4, 1.1
frames = int(round((drop_s + settle_s) * fps)) + 1
cols = 56 if W > H else 28
rows = 96
overhang = 1.12
Wc = W * overhang
Ltot = H * 1.08
thickness = 0.009
Ztop = H / 2
rng = np.random.default_rng(7)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.fps = fps
scene.frame_start, scene.frame_end = 1, frames

# Tissu à plat : c'est sa forme au repos, qui fixe les longueurs des fils.
xs = np.linspace(-Wc / 2, Wc / 2, cols + 1)
along = np.linspace(0, Ltot, rows + 1)  # 0 = haut de la page, Ltot = ourlet
verts, faces = [], []
for j, a in enumerate(along):
    for i, x in enumerate(xs):
        verts.append((x, 0.0, Ztop - a))
for j in range(rows):
    for i in range(cols):
        k = j * (cols + 1) + i
        faces.append((k, k + 1, k + cols + 2, k + cols + 1))
mesh = bpy.data.meshes.new('fabric')
mesh.from_pydata(verts, [], faces)
obj = bpy.data.objects.new('fabric', mesh)
scene.collection.objects.link(obj)
obj.shape_key_add(name='Basis')
attr = mesh.attributes.new('a', 'FLOAT', 'POINT')
attr.data.foreach_set('value', np.repeat(along, cols + 1).astype(np.float32))
obj.vertex_groups.new(name='pin')

# Fronces irrégulières au rouleau : le tissu est un peu plus large que le rouleau qui le retient,
# l'excédent tombe en plis. Positions des creux tirées au hasard, une fois pour toutes.
pleat_freqs = rng.uniform(2.2, 5.5, 4) * 2 * math.pi / (W if W > H else 2.6 * W)
pleat_phases = rng.uniform(0, 2 * math.pi, 4)
pleat_amps = rng.uniform(0.5, 1.0, 4)


def gather(x, amount):
    wobble = sum(A * np.sin(f * x + p) for A, f, p in zip(pleat_amps, pleat_freqs, pleat_phases))
    return x * (1 - amount) + wobble * amount * 0.12


def released_length(t):
    s = min(max(t / drop_s, 0.0), 1.0)
    return Ltot * s * s * (3 - 2 * s)


def pleats(x):
    return sum(A * np.sin(f * x + p) for A, f, p in zip(pleat_amps, pleat_freqs, pleat_phases)) / pleat_amps.sum()


def base_positions(t):
    L = released_length(t)
    R = math.sqrt(max(Ltot - L, 0.0) * thickness / math.pi)
    zc = Ztop - R
    settled = 0.0 if t < drop_s else min((t - drop_s) / settle_s, 1)
    amount = 0.05 - 0.02 * settled
    depth = H * (0.034 - 0.012 * settled)
    gx = gather(xs, amount)
    wave = pleats(xs)
    pos = np.zeros((rows + 1, cols + 1, 3), np.float32)
    for j, a in enumerate(along):
        unwound = Ltot - L  # matière encore sur le rouleau, depuis le haut de la page
        if a >= unwound:
            d = a - unwound
            pos[j, :, 0] = gx
            pos[j, :, 1] = -R - depth * wave * math.exp(-d / 0.45)
            pos[j, :, 2] = zc - d
        else:
            e = unwound - a
            r = math.sqrt(max(R * R - thickness * e / math.pi, 1e-8))
            phi = 2 * math.pi * (R - r) / thickness
            pos[j, :, 0] = gx
            pos[j, :, 1] = -r * math.cos(phi)
            pos[j, :, 2] = zc + r * math.sin(phi)
    return pos.reshape(-1, 3), Ltot - L


# Mouvement du rouleau écrit dans un cache PC2 que lit le modificateur Mesh Cache.
import tempfile
pc2 = tempfile.mktemp(suffix='.pc2')
nverts = len(verts)
released = []
with open(pc2, 'wb') as f:
    f.write(b'POINTCACHE2\0' + struct.pack('<iiffi', 1, nverts, 1.0, 1.0, frames))
    for k in range(frames):
        p, unwound = base_positions(k / fps)
        released.append(unwound)
        f.write(p.astype('<f4').tobytes())

cache = obj.modifiers.new('roll', 'MESH_CACHE')
cache.cache_format = 'PC2'
cache.filepath = pc2
cache.frame_start = 1
cache.deform_mode = 'OVERWRITE'

# Le tissu encore sur le rouleau et ses 6 premiers centimètres suivent le rouleau, le reste est libre.
tree = bpy.data.node_groups.new('pin', 'GeometryNodeTree')
tree.interface.new_socket('Geometry', in_out='INPUT', socket_type='NodeSocketGeometry')
tree.interface.new_socket('Geometry', in_out='OUTPUT', socket_type='NodeSocketGeometry')
n = tree.nodes
gi, go = n.new('NodeGroupInput'), n.new('NodeGroupOutput')
unwound_node = n.new('ShaderNodeValue'); unwound_node.name = 'Unwound'
named = n.new('GeometryNodeInputNamedAttribute'); named.data_type = 'FLOAT'; named.inputs['Name'].default_value = 'a'
sub = n.new('ShaderNodeMath'); sub.operation = 'SUBTRACT'
div = n.new('ShaderNodeMath'); div.operation = 'DIVIDE'; div.inputs[1].default_value = 0.12
inv = n.new('ShaderNodeMath'); inv.operation = 'SUBTRACT'; inv.inputs[0].default_value = 1.0; inv.use_clamp = True
store = n.new('GeometryNodeStoreNamedAttribute'); store.data_type = 'FLOAT'; store.domain = 'POINT'
store.inputs['Name'].default_value = 'pin'
tree.links.new(unwound_node.outputs[0], sub.inputs[1])
tree.links.new(named.outputs['Attribute'], sub.inputs[0])
tree.links.new(sub.outputs[0], div.inputs[0])
tree.links.new(div.outputs[0], inv.inputs[1])
tree.links.new(gi.outputs['Geometry'], store.inputs['Geometry'])
tree.links.new(inv.outputs[0], store.inputs['Value'])
tree.links.new(store.outputs['Geometry'], go.inputs['Geometry'])
gn = obj.modifiers.new('pin', 'NODES')
gn.node_group = tree
for k, u in enumerate(released):
    unwound_node.outputs[0].default_value = u
    unwound_node.outputs[0].keyframe_insert('default_value', frame=k + 1)

cloth = obj.modifiers.new('cloth', 'CLOTH')
cs = cloth.settings
cs.quality = 10
cs.mass = 0.12
cs.air_damping = 1.4
cs.tension_stiffness = 40
cs.compression_stiffness = 40
cs.shear_stiffness = 8
cs.bending_stiffness = 0.25
cs.tension_damping = 5
cs.bending_damping = 0.3
cs.vertex_group_mass = 'pin'
cs.pin_stiffness = 4
cs.rest_shape_key = obj.data.shape_keys.key_blocks['Basis']
cloth.point_cache.frame_start = 1
cloth.point_cache.frame_end = frames

# Un peu d'air pendant la descente, qui retombe une fois le rideau posé.
bpy.ops.object.effector_add(type='TURBULENCE', location=(0, -0.3, 0))
turb = bpy.context.object
turb.field.strength = 1.6
turb.field.size = 0.6
turb.field.noise = 0.0
turb.field.keyframe_insert('strength', frame=1)
turb.field.keyframe_insert('strength', frame=int(drop_s * fps))
turb.field.strength = 0.0
turb.field.keyframe_insert('strength', frame=int((drop_s + 0.5) * fps))

depsgraph = bpy.context.evaluated_depsgraph_get()
out = np.zeros((frames, nverts, 3), np.float32)
for k in range(frames):
    scene.frame_set(k + 1)
    ev = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
    m = ev.to_mesh()
    co = np.empty(nverts * 3, np.float32)
    m.vertices.foreach_get('co', co)
    ev.to_mesh_clear()
    co = co.reshape(-1, 3)
    out[k, :, 0] = (co[:, 0] + W / 2) / W
    out[k, :, 1] = (Ztop - co[:, 2]) / H
    out[k, :, 2] = -co[:, 1] / H

# Écart à la position du tissu tendu à plat, écrit en différence d'une image à l'autre puis compressé.
u = (np.arange(cols + 1) / cols - 0.5) * overhang + 0.5
v = np.arange(rows + 1) / rows * Ltot / H
flat = np.zeros((rows + 1, cols + 1, 3), np.float32)
flat[..., 0] = u[None, :]
flat[..., 1] = v[:, None]
quantum = 1 / 4096
q = np.round((out - flat.reshape(1, -1, 3)) / quantum).astype(np.int32)
delta = np.diff(q, axis=0, prepend=0)
assert np.abs(delta).max() < 32767
header = struct.pack('<4sHHHHfff', b'NCRT', cols + 1, rows + 1, frames, fps, overhang, Ltot / H, quantum)
import gzip
with open(out_path, 'wb') as f:
    f.write(gzip.compress(header + delta.astype('<i2').tobytes(), 9))
print('ok', out.shape, 'bytes', q.nbytes, 'z range', out[..., 2].min(), out[..., 2].max())
