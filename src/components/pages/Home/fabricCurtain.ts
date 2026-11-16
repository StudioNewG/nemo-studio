import {
  createDrapeCloth,
  flatPosition,
  releaseRows,
  step,
  stepDrape,
  type DrapeCloth,
  type DrapeForces,
} from '@/logic/animation/drapeCloth/drapeCloth'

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
varying vec3 vNormal;
varying vec2 vPage;
// Face éclairée blanche, creux froids tirés vers le bleu du cheval.
const vec3 lit = vec3(1.0);
const vec3 shade = vec3(0.80, 0.82, 0.89);
void main() {
  vec3 n = normalize(vNormal);
  if (n.z > 0.0) n = -n;
  vec3 light = normalize(vec3(-0.45, -0.55, -0.7));
  float diffuse = max(dot(n, light), 0.0);
  float wrap = diffuse * 0.8 + 0.2;
  float sheen = pow(max(dot(reflect(-light, n), vec3(0.0, 0.0, -1.0)), 0.0), 18.0);
  // Ramené pour qu'un tissu face à l'écran soit blanc pur, comme la page : la passation ne se voit pas.
  float t = clamp(wrap * wrap / 0.58 + sheen * 0.15, 0.0, 1.0);
  bool isPrinted = vPage.x >= 0.0 && vPage.x <= 1.0 && vPage.y >= 0.0 && vPage.y <= 1.0;
  vec3 ink = isPrinted ? texture2D(uPage, vPage).rgb : vec3(1.0);
  gl_FragColor = vec4(ink * mix(shade, lit, t), 1.0);
}`

const pleat = 34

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
  let cloth: DrapeCloth | null = null
  let vertices = new Float32Array(0)
  let indexCount = 0
  let width = 1
  let height = 1
  let last = 0
  let carry = 0

  return {
    // Peint le haut de la page et enroule un tissu neuf sur la tringle.
    prepare(shell: HTMLElement) {
      width = window.innerWidth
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
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uniform('uSize'), width, height)
      gl.uniform1f(uniform('uFocal'), 1400)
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
      last = 0
      carry = 0
    },
    pointer(x: number, y: number, isOn: boolean) {
      const { hand } = forces
      if (isOn && hand.on) {
        hand.vx = hand.vx * 0.5 + (x - hand.x) * 0.5
        hand.vy = hand.vy * 0.5 + (y - hand.y) * 0.5
      }
      hand.x = x
      hand.y = y
      hand.on = isOn
    },
    // `released` déroule le tissu, `relaxed` le tend à plat sur la page, `lifted` le remonte hors de l'écran.
    frame(now: number, state: { released: number; relaxed: number; lifted: number; wind: number }) {
      if (!cloth) return
      releaseRows(cloth, state.released)
      forces.wind = state.wind
      carry += last ? Math.min((now - last) / 1000, 0.1) : step
      last = now
      let steps = 0
      while (carry >= step && steps < 3) {
        forces.time += step
        stepDrape(cloth, forces)
        carry -= step
        steps++
      }
      carry = Math.min(carry, step)
      forces.hand.vx *= 0.8
      forces.hand.vy *= 0.8
      writeVertices(cloth, vertices, state, height)
      gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.DYNAMIC_DRAW)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.drawElements(gl.TRIANGLES, indexCount, gl.UNSIGNED_SHORT, 0)
    },
  }
}

// Position et normale de chaque point, rapprochées du tissu à plat selon `relaxed`.
function writeVertices(
  cloth: DrapeCloth,
  out: Float32Array,
  { relaxed, lifted }: { relaxed: number; lifted: number },
  height: number,
) {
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
      const [flatX, flatY] = flatPosition(cloth, n)
      const o = n * 8
      out[o] = pos[n * 3]! + (flatX - pos[n * 3]!) * relaxed
      out[o + 1] = pos[n * 3 + 1]! + (flatY - pos[n * 3 + 1]!) * relaxed - lift
      out[o + 2] = pos[n * 3 + 2]! * (1 - relaxed)
      out[o + 3] = (nx / length) * (1 - relaxed)
      out[o + 4] = (ny / length) * (1 - relaxed)
      out[o + 5] = (nz / length) * (1 - relaxed) - relaxed
    }
  }
}
