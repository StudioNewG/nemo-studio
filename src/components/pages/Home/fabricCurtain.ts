import {
  createDrapeCloth,
  flatPosition,
  releaseRows,
  step,
  stepDrape,
  type DrapeCloth,
  type DrapeForces,
  type DrapeGrab,
} from '@/logic/animation/drapeCloth/drapeCloth'
import { hexToRgb } from '@/logic/color/hexToRgb/hexToRgb'

// Rendu repris du Drape Background de Kokonut UI (MIT) : lumière enveloppante venue d'en haut à gauche
// et léger reflet satiné. Le haut de la page y est imprimé, dessiné en direct pour rester modifiable.
const vertexSource = `
attribute vec3 aPos;
attribute vec3 aNormal;
attribute vec2 aPage;
uniform vec2 uSize;
uniform float uFocal;
varying vec3 vNormal;
varying vec2 vPage;
void main() {
  float s = uFocal / (uFocal + aPos.z);
  vec2 p = uSize * 0.5 + (aPos.xy - uSize * 0.5) * s;
  gl_Position = vec4(p.x / uSize.x * 2.0 - 1.0, 1.0 - p.y / uSize.y * 2.0, clamp(aPos.z / 4000.0, -1.0, 1.0), 1.0);
  vNormal = aNormal;
  vPage = aPage;
}`

const fragmentSource = `
precision mediump float;
uniform sampler2D uPage;
uniform vec3 uGlow;
uniform vec3 uBase;
uniform vec3 uFold;
uniform vec3 uNight;
varying vec3 vNormal;
varying vec2 vPage;
const vec3 light = vec3(-0.4511, -0.5514, -0.7018);
float brightness(vec3 n) {
  float wrap = max(dot(n, light), 0.0) * 0.8 + 0.2;
  float sheen = pow(max(dot(reflect(-light, n), vec3(0.0, 0.0, -1.0)), 0.0), 18.0);
  return wrap * wrap + sheen * 0.087;
}
// Le dégradé du cheval imprimé sur le tissu : un halo clair en haut à gauche qui s'enfonce dans le bleu,
// puis dans la nuit en bas à droite. Il suit le drap, et se plie avec lui.
vec3 gradient(vec2 p) {
  float t = clamp(length((p - vec2(0.3, 0.3)) * vec2(0.85, 0.95)) / 0.8, 0.0, 1.0);
  if (t < 0.22) return mix(uGlow, uBase, t / 0.22);
  if (t < 0.5) return mix(uBase, uFold * 0.6, (t - 0.22) / 0.28);
  return mix(uFold * 0.6, uNight, smoothstep(0.5, 0.95, t));
}
void main() {
  vec3 n = normalize(vNormal);
  if (n.z > 0.0) n = -n;
  // Divisé par l'éclat d'un tissu face à l'écran : celui-ci rend le dégradé à l'identique.
  float b = brightness(n) / brightness(vec3(0.0, 0.0, -1.0));
  vec3 base = gradient(vPage);
  vec3 cloth = b < 1.0
    ? base * mix(0.45, 1.0, clamp((b - 0.07) / 0.93, 0.0, 1.0))
    : mix(base, uGlow, clamp((b - 1.0) / 0.9, 0.0, 1.0) * 0.5);
  // La page peinte vaut le bleu de base partout où rien n'y est écrit : le rapport vaut alors 1.
  bool isPrinted = vPage.x >= 0.0 && vPage.x <= 1.0 && vPage.y >= 0.0 && vPage.y <= 1.0;
  vec3 ink = isPrinted ? texture2D(uPage, vPage).rgb / max(uBase, vec3(0.001)) : vec3(1.0);
  // Le grain de la photo de référence, fixe à l'écran.
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  gl_FragColor = vec4(clamp(cloth * ink + grain * 0.05, 0.0, 1.0), 1.0);
}`

const pleat = 34
const focal = 1400

// Dessine le haut de la page tel qu'il apparaîtra rideau posé : chaque mot visible, à sa place, dans sa police.
function paintPage(
  target: HTMLCanvasElement,
  root: HTMLElement,
  origin: DOMRect,
  width: number,
  height: number,
  background: string,
) {
  const scale = target.width / width
  const context = target.getContext('2d')
  if (!context) return
  context.setTransform(scale, 0, 0, scale, 0, 0)
  context.fillStyle = background
  context.fillRect(0, 0, width, height)
  context.textBaseline = 'middle'
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const range = document.createRange()
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const parent = node.parentElement
    const text = node.textContent ?? ''
    if (!parent || !text.trim() || parent.closest('.sr-only')) continue
    const style = getComputedStyle(parent)
    context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
    if ('letterSpacing' in context)
      context.letterSpacing = style.letterSpacing === 'normal' ? '0px' : style.letterSpacing
    context.fillStyle = style.color
    for (const word of text.matchAll(/\S+/g)) {
      range.setStart(node, word.index)
      range.setEnd(node, word.index + word[0].length)
      const box = range.getBoundingClientRect()
      const top = box.top - origin.top
      if (box.width === 0 || top > height || top + box.height < 0) continue
      context.fillText(word[0], box.left - origin.left, top + box.height / 2)
    }
  }
}

export type FabricState = { released: number; lifted: number; wind: number }

export function createFabricCurtain(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true })
  if (!gl) return null
  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    return shader
  }
  const program = gl.createProgram()
  gl.attachShader(program, compile(gl.VERTEX_SHADER, vertexSource))
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragmentSource))
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)
  const vertexBuffer = gl.createBuffer()
  const indexBuffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer)
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer)
  const stride = 8
  const attribute = (name: string, size: number, offset: number) => {
    const location = gl.getAttribLocation(program, name)
    gl.enableVertexAttribArray(location)
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride * 4, offset * 4)
  }
  attribute('aPos', 3, 0)
  attribute('aNormal', 3, 3)
  attribute('aPage', 2, 6)
  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.enable(gl.DEPTH_TEST)
  gl.depthFunc(gl.LEQUAL)
  gl.clearColor(0, 0, 0, 0)
  const uniform = (name: string) => gl.getUniformLocation(program, name)
  const page = document.createElement('canvas')
  const forces: DrapeForces = { time: 0, wind: 1, hand: { x: 0, y: 0, vx: 0, vy: 0, on: false } }
  let state: FabricState = { released: 0, lifted: 0, wind: 1 }
  let grab: DrapeGrab = null
  let cloth: DrapeCloth | null = null
  let vertices = new Float32Array(0)
  let indexCount = 0
  let width = 1
  let height = 1
  let last = 0
  let carry = 0
  let raf = 0
  let isActive = false
  let isInView = true

  const local = (clientX: number, clientY: number) => {
    const rect = canvas.getBoundingClientRect()
    return { x: clientX - rect.left, y: clientY - rect.top }
  }

  const frame = (now: number) => {
    raf = 0
    if (!cloth || !isActive || !isInView) return
    releaseRows(cloth, state.released)
    forces.wind = state.wind
    carry += last ? Math.min((now - last) / 1000, 0.1) : step
    last = now
    let steps = 0
    while (carry >= step && steps < 3) {
      forces.time += step
      stepDrape(cloth, forces, grab)
      carry -= step
      steps++
    }
    carry = Math.min(carry, step)
    forces.hand.vx *= 0.8
    forces.hand.vy *= 0.8
    writeVertices(cloth, vertices, state.lifted, height)
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.DYNAMIC_DRAW)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.drawElements(gl.TRIANGLES, indexCount, gl.UNSIGNED_SHORT, 0)
    raf = requestAnimationFrame(frame)
  }
  const run = () => {
    if (!raf && isActive && isInView) {
      last = 0
      raf = requestAnimationFrame(frame)
    }
  }
  // Hors de l'écran, le drap ne calcule plus rien.
  const observer = new IntersectionObserver(([entry]) => {
    isInView = Boolean(entry?.isIntersecting)
    run()
  })
  observer.observe(canvas)

  return {
    // Peint le texte de `content` à sa place sur le tissu, et enroule un tissu neuf sur la tringle.
    prepare(content: HTMLElement) {
      width = canvas.clientWidth
      height = canvas.clientHeight
      const isPhone = width < 768
      const pixelRatio = Math.min(window.devicePixelRatio, isPhone ? 1.5 : 2)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      page.width = canvas.width
      page.height = canvas.height
      // Les couleurs du drap sont les tokens du cheval, posés sur le rideau dans app.css.
      const style = getComputedStyle(canvas)
      const token = (name: string) => style.getPropertyValue(name).trim()
      const base = hexToRgb(token('--drape-base')) ?? [1, 1, 1]
      gl.uniform3fv(uniform('uBase'), base)
      gl.uniform3fv(uniform('uGlow'), hexToRgb(token('--drape-glow')) ?? base)
      gl.uniform3fv(uniform('uFold'), hexToRgb(token('--drape-fold')) ?? base)
      gl.uniform3fv(uniform('uNight'), hexToRgb(token('--drape-night')) ?? base)
      paintPage(page, content, canvas.getBoundingClientRect(), width, height, token('--drape-base'))
      // Le texte vit désormais sur le drap : l'original reste pour les moteurs et les lecteurs d'écran, invisible.
      content.style.opacity = '0'
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, page)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uniform('uSize'), width, height)
      gl.uniform1f(uniform('uFocal'), focal)
      cloth = createDrapeCloth(width, height, {
        columns: isPhone ? 26 : 58,
        pleat: isPhone ? 22 : pleat,
      })
      const { cols, rows } = cloth
      vertices = new Float32Array(cols * rows * stride)
      for (let n = 0; n < cols * rows; n++) {
        const [x, y] = flatPosition(cloth, n)
        vertices[n * stride + 6] = x / width
        vertices[n * stride + 7] = y / height
      }
      const indices = new Uint16Array((cols - 1) * (rows - 1) * 6)
      let offset = 0
      for (let j = 0; j < rows - 1; j++) {
        for (let i = 0; i < cols - 1; i++) {
          const a = j * cols + i
          indices.set([a, a + 1, a + cols, a + 1, a + cols + 1, a + cols], offset)
          offset += 6
        }
      }
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW)
      indexCount = indices.length
      grab = null
      carry = 0
    },
    isPrepared: () => cloth !== null,
    setState(next: FabricState) {
      state = next
    },
    setActive(active: boolean) {
      isActive = active
      run()
    },
    // La souris pousse le tissu en passant, comme dans le Drape de Kokonut.
    hover(clientX: number, clientY: number, isOn: boolean) {
      const { hand } = forces
      const { x, y } = local(clientX, clientY)
      if (isOn && hand.on) {
        hand.vx = hand.vx * 0.5 + (x - hand.x) * 0.5
        hand.vy = hand.vy * 0.5 + (y - hand.y) * 0.5
      }
      hand.x = x
      hand.y = y
      hand.on = isOn
    },
    // Saisit le point du tissu affiché le plus proche, à 70 px au plus. Renvoie s'il a été saisi.
    grab(clientX: number, clientY: number) {
      if (!cloth || !isActive) return false
      const { x, y } = local(clientX, clientY)
      let best = -1
      let bestDistance = 70 * 70
      for (let n = cloth.cols; n < cloth.pinned.length; n++) {
        if (cloth.pinned[n]) continue
        const k = n * 3
        const scale = focal / (focal + cloth.pos[k + 2]!)
        const px = width / 2 + (cloth.pos[k]! - width / 2) * scale
        const py = height / 2 + (cloth.pos[k + 1]! - height / 2) * scale
        const distance = (px - x) ** 2 + (py - y) ** 2
        if (distance < bestDistance) {
          bestDistance = distance
          best = n
        }
      }
      if (best < 0) return false
      grab = { index: best, x, y }
      forces.hand.on = false
      return true
    },
    drag(clientX: number, clientY: number) {
      if (!grab) return
      const { x, y } = local(clientX, clientY)
      grab.x = x
      grab.y = y
    },
    release() {
      grab = null
    },
    dispose() {
      cancelAnimationFrame(raf)
      observer.disconnect()
    },
  }
}

// Position et normale de chaque point, le tout remonté de `lifted` (0 à 1) quand le rideau se relève.
function writeVertices(cloth: DrapeCloth, out: Float32Array, lifted: number, height: number) {
  const { cols, rows, pos } = cloth
  const lift = lifted * height * 1.2
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const n = j * cols + i
      const l = (j * cols + Math.max(i - 1, 0)) * 3
      const r = (j * cols + Math.min(i + 1, cols - 1)) * 3
      const u = (Math.max(j - 1, 0) * cols + i) * 3
      const d = (Math.min(j + 1, rows - 1) * cols + i) * 3
      const ax = pos[r]! - pos[l]!
      const ay = pos[r + 1]! - pos[l + 1]!
      const az = pos[r + 2]! - pos[l + 2]!
      const bx = pos[d]! - pos[u]!
      const by = pos[d + 1]! - pos[u + 1]!
      const bz = pos[d + 2]! - pos[u + 2]!
      const nx = by * az - bz * ay
      const ny = bz * ax - bx * az
      const nz = bx * ay - by * ax
      const length = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1
      const o = n * 8
      out[o] = pos[n * 3]!
      out[o + 1] = pos[n * 3 + 1]! - lift
      out[o + 2] = pos[n * 3 + 2]!
      out[o + 3] = nx / length
      out[o + 4] = ny / length
      out[o + 5] = nz / length
    }
  }
}
