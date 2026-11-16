// Un seul maillage porte tout le tissu, repéré par sa distance à l'ourlet : la partie déroulée pend
// sous le rouleau, le reste s'enroule en spirale autour de lui. Le texte suit ainsi le tissu sans glisser.
const vertexSource = `#version 300 es
precision highp float;
in vec2 aFabric;
uniform vec2 uSize;
uniform float uLength, uRadius, uFold, uAir, uTime, uSeed, uFoldWidth, uBlur, uCamera;
out vec3 vNormal;
out vec2 vPage;
out float vAlpha;
out float vShade;
out float vHollow;

const float thickness = 4.0;
const float turn = 6.28318;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 w = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), w.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), w.x), w.y);
}

vec3 hanging(float x, float along) {
  float drop = max(uLength - along, 0.0);
  float tension = smoothstep(0.0, 0.55 * uSize.y, drop);
  vec2 drift = vec2(0.12, -0.3) * uTime * uAir;
  vec2 q = vec2(x / uFoldWidth, drop / 650.0) + uSeed + drift;
  float relief = noise(q) * 0.62 + noise(q * vec2(2.3, 1.7) + 7.1) * 0.38;
  float depth = uFold * mix(0.12, 1.0, tension);
  float edges = smoothstep(-40.0, 40.0, x) * smoothstep(-40.0, 40.0, uSize.x - x);
  float gather = (noise(q * vec2(1.4, 1.0) + 3.3) - 0.5) * depth * 14.0 * edges;
  float nearHem = smoothstep(0.55, 1.0, drop / max(uLength, 1.0));
  float sway = ((noise(vec2(x / 260.0 + uTime * 0.35, uTime * 0.2) + uSeed) - 0.5) * 24.0
             + (x / uSize.x - 0.5) * 20.0 * sin(uSeed * 3.1)) * uAir * nearHem;
  float leaving = uRadius * exp(-drop / 70.0);
  float bend = (relief - 0.5) * depth * 12.0;
  return vec3(x + gather, uRadius + drop + sway + bend, (relief - 0.5) * 2.0 * depth * 42.0 + leaving);
}

vec3 wound(float x, float along) {
  float angle = (along - uLength) / max(uRadius, 0.5);
  float radius = uRadius - thickness * angle / turn;
  if (angle > turn || radius <= 0.5) return vec3(x, uRadius, 0.0);
  return vec3(x, uRadius - radius * sin(angle), radius * cos(angle));
}

float hollowAt(float x, float along) {
  float drop = max(uLength - along, 0.0);
  vec2 q = vec2(x / uFoldWidth, drop / 650.0) + uSeed + vec2(0.12, -0.3) * uTime * uAir;
  float relief = noise(q) * 0.62 + noise(q * vec2(2.3, 1.7) + 7.1) * 0.38;
  float depth = uFold * mix(0.12, 1.0, smoothstep(0.0, 0.55 * uSize.y, drop));
  return clamp((0.5 - relief) * 2.0, 0.0, 1.0) * clamp(depth, 0.0, 1.0);
}

vec3 fabric(float x, float along) {
  return along <= uLength ? hanging(x, along) : wound(x, along);
}

void main() {
  float x = aFabric.x;
  float along = aFabric.y;
  vec3 p;
  vec3 normal = vec3(0.0, 0.0, 1.0);
  vAlpha = 1.0;
  vShade = 1.0;
  vHollow = 0.0;
  if (along < 0.0) {
    vec3 hem = hanging(x, 0.0);
    p = vec3(hem.x, hem.y - along, -3.0);
    vAlpha = exp(along / uBlur) * 0.22 * clamp(uLength / 60.0, 0.0, 0.999);
  } else {
    p = fabric(x, along);
    vec3 acrossStep = fabric(x + 1.5, along) - fabric(x - 1.5, along);
    vec3 alongStep = fabric(x, along + 1.5) - fabric(x, along - 1.5);
    normal = normalize(cross(alongStep, acrossStep));
    float drop = uLength - along;
    float angle = -drop / max(uRadius, 0.5);
    float rollShadow = drop > 0.0 ? 0.14 * exp(-drop / 22.0) * clamp(uRadius / 10.0, 0.0, 1.0) : 0.0;
    float layerEdge = drop < 0.0 ? 0.35 * smoothstep(turn - 0.3, turn, angle) : 0.0;
    vShade = 1.0 - rollShadow - layerEdge;
    vHollow = drop > 0.0 ? hollowAt(x, along) : 0.0;
  }
  vNormal = normal;
  vPage = vec2(x / uSize.x, 1.0 - along / uSize.y);
  float scale = uCamera / (uCamera - p.z);
  vec2 screen = uSize * 0.5 + (p.xy - uSize * 0.5) * scale;
  gl_Position = vec4(screen.x / uSize.x * 2.0 - 1.0, 1.0 - screen.y / uSize.y * 2.0, -p.z / 2000.0, 1.0);
}`

const fragmentSource = `#version 300 es
precision highp float;
in vec3 vNormal;
in vec2 vPage;
in float vAlpha;
in float vShade;
in float vHollow;
uniform sampler2D uPage;
out vec4 color;

// Le creux le plus sombre reste au-dessus de #6B6D75 à 15 % sur du blanc, tiré vers le bleu du cheval.
const vec3 hollow = vec3(0.905, 0.915, 0.955);

void main() {
  if (vAlpha < 1.0) {
    color = vec4(vec3(0.043, 0.043, 0.051) * vAlpha, vAlpha);
    return;
  }
  vec3 normal = normalize(gl_FrontFacing ? vNormal : -vNormal);
  vec3 light = normalize(vec3(-0.35, -0.45, 1.0));
  float facing = smoothstep(0.55, 1.0, clamp(dot(normal, light) / light.z, 0.0, 1.0));
  float lit = facing * (1.0 - 0.7 * vHollow) * vShade;
  vec3 cloth = mix(hollow, vec3(1.0), clamp(lit, 0.0, 1.0));
  color = vec4(texture(uPage, vPage).rgb * cloth, 1.0);
}`

// Dessine le haut de la page tel qu'il apparaîtra rideau posé : chaque mot visible, à sa place, dans sa police.
function paintPage(target: HTMLCanvasElement, shell: HTMLElement, width: number, height: number) {
  const scale = target.width / width
  const context = target.getContext('2d')
  if (!context) return
  const origin = shell.getBoundingClientRect()
  context.setTransform(scale, 0, 0, scale, 0, 0)
  context.fillStyle = '#ffffff'
  context.fillRect(0, 0, width, height)
  context.textBaseline = 'middle'
  const walker = document.createTreeWalker(shell, NodeFilter.SHOW_TEXT)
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

const skirtLength = 120

// Le maillage déborde un peu de l'écran sur les côtés, pour que les plis ne découvrent jamais l'intro.
function buildMesh(width: number, height: number, columns: number, rows: number) {
  const skirtRows = 6
  const vertices: number[] = []
  const rowCount = skirtRows + rows
  for (let row = 0; row <= rowCount; row += 1) {
    // La dernière rangée de l'ombre colle à l'ourlet sans en faire partie, pour ne pas mêler ombre et tissu.
    const along =
      row < skirtRows
        ? Math.min(-skirtLength * (1 - row / (skirtRows - 1)), -0.001)
        : (height * (row - skirtRows)) / rows
    for (let column = 0; column <= columns; column += 1) {
      vertices.push(-0.05 * width + (1.1 * width * column) / columns, along)
    }
  }
  const indices: number[] = []
  for (let row = 0; row < rowCount; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const corner = row * (columns + 1) + column
      indices.push(corner, corner + 1, corner + columns + 1)
      indices.push(corner + 1, corner + columns + 2, corner + columns + 1)
    }
  }
  return { vertices: new Float32Array(vertices), indices: new Uint32Array(indices) }
}

export function createFabricCurtain(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, alpha: true, antialias: true })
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
  const position = gl.getAttribLocation(program, 'aFabric')
  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.enable(gl.DEPTH_TEST)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  const uniform = (name: string) => gl.getUniformLocation(program, name)
  const page = document.createElement('canvas')
  let indexCount = 0
  let height = 0

  return {
    capture(shell: HTMLElement) {
      const width = window.innerWidth
      height = window.innerHeight
      const isPhone = width < 768
      const pixelRatio = Math.min(window.devicePixelRatio, isPhone ? 1.5 : 2)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      page.width = canvas.width
      page.height = canvas.height
      paintPage(page, shell, width, height)
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, page)
      const mesh = buildMesh(width, height, isPhone ? 60 : 120, isPhone ? 110 : 160)
      gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer)
      gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW)
      gl.enableVertexAttribArray(position)
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer)
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW)
      indexCount = mesh.indices.length
      gl.uniform2f(uniform('uSize'), width, height)
      gl.uniform1f(uniform('uFoldWidth'), Math.min(Math.max(width / 7, 95), 210))
      gl.uniform1f(uniform('uCamera'), height * 1.5)
      gl.uniform1f(uniform('uSeed'), 4.27)
      return height
    },
    render(state: { length: number; radius: number; fold: number; air: number; seconds: number }) {
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.uniform1f(uniform('uLength'), state.length)
      gl.uniform1f(uniform('uRadius'), state.radius)
      gl.uniform1f(uniform('uFold'), state.fold)
      gl.uniform1f(uniform('uAir'), state.air)
      gl.uniform1f(uniform('uTime'), state.seconds)
      gl.uniform1f(uniform('uBlur'), 70 - 52 * Math.min(state.length / Math.max(height, 1), 1))
      gl.drawElements(gl.TRIANGLES, indexCount, gl.UNSIGNED_INT, 0)
    },
  }
}
