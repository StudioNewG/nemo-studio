import { curtainShape, type CurtainCloth } from '@/logic/animation/curtainCloth/curtainCloth'

// Les plis viennent d'une vraie simulation de tissu faite dans Blender (scripts/curtain/simulate.py).
// Le navigateur éclaire ce tissu et y imprime le haut de la page, dessiné en direct : le texte reste modifiable.
const vertexSource = `#version 300 es
precision highp float;
in vec3 aPosition;
in vec3 aNormal;
in vec2 aPage;
in float aShadow;
uniform vec2 uSize;
uniform float uCamera;
out vec3 vNormal;
out vec2 vPage;
out float vShadow;

void main() {
  vec3 p = aPosition * vec3(uSize, uSize.y);
  float scale = uCamera / (uCamera - p.z);
  vec2 screen = uSize * 0.5 + (p.xy - uSize * 0.5) * scale;
  gl_Position = vec4(screen.x / uSize.x * 2.0 - 1.0, 1.0 - screen.y / uSize.y * 2.0, -p.z / 4000.0, 1.0);
  vNormal = aNormal;
  vPage = aPage;
  vShadow = aShadow;
}`

const fragmentSource = `#version 300 es
precision highp float;
in vec3 vNormal;
in vec2 vPage;
in float vShadow;
uniform sampler2D uPage;
out vec4 color;

// Creux froids, tirés vers le bleu du cheval ; le tissu face à la lumière reste blanc pur.
const vec3 hollow = vec3(0.86, 0.875, 0.93);

void main() {
  if (vShadow >= 0.0) {
    color = vec4(vec3(0.043, 0.043, 0.051) * vShadow, vShadow);
    return;
  }
  vec3 normal = normalize(vNormal.z < 0.0 ? -vNormal : vNormal);
  vec3 light = normalize(vec3(-0.35, -0.45, 1.0));
  float lit = clamp(dot(normal, light) / light.z, 0.0, 1.0);
  vec3 cloth = mix(hollow, vec3(1.0), pow(lit, 1.3));
  bool isPrinted = vPage.x >= 0.0 && vPage.x <= 1.0 && vPage.y <= 1.0;
  vec3 ink = isPrinted ? texture(uPage, vPage).rgb : vec3(1.0);
  color = vec4(ink * cloth, 1.0);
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

// Deux rangées sous l'ourlet portent l'ombre douce du rideau sur l'intro.
const shadowRows = 2

export function createFabricCurtain(canvas: HTMLCanvasElement, cloth: CurtainCloth) {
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

  const { columns, rows } = cloth
  const clothVertices = columns * rows
  const vertexCount = clothVertices + shadowRows * columns
  // Par sommet : position (3), normale (3), coordonnée dans la page (2), ombre (1).
  const stride = 9
  const vertices = new Float32Array(vertexCount * stride)
  const shape = new Float32Array(clothVertices * 3)
  for (let vertex = 0; vertex < vertexCount; vertex += 1) {
    const source = vertex < clothVertices ? vertex : clothVertices - columns + (vertex % columns)
    vertices[vertex * stride + 6] = cloth.flat[source * 3]!
    vertices[vertex * stride + 7] = cloth.flat[source * 3 + 1]!
    vertices[vertex * stride + 8] = -1
  }
  const indices: number[] = []
  const quad = (corner: number) => {
    indices.push(
      corner,
      corner + 1,
      corner + columns,
      corner + 1,
      corner + columns + 1,
      corner + columns,
    )
  }
  for (let row = 0; row < rows - 1; row += 1) {
    for (let column = 0; column < columns - 1; column += 1) quad(row * columns + column)
  }
  for (let column = 0; column < columns - 1; column += 1) quad(clothVertices + column)

  const vertexBuffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer)
  gl.bufferData(gl.ARRAY_BUFFER, vertices.byteLength, gl.DYNAMIC_DRAW)
  const attribute = (name: string, size: number, offset: number) => {
    const location = gl.getAttribLocation(program, name)
    gl.enableVertexAttribArray(location)
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride * 4, offset * 4)
  }
  attribute('aPosition', 3, 0)
  attribute('aNormal', 3, 3)
  attribute('aPage', 2, 6)
  attribute('aShadow', 1, 8)
  const indexBuffer = gl.createBuffer()
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer)
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(indices), gl.STATIC_DRAW)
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
  let width = 1
  let height = 1

  const position = (vertex: number, axis: number) =>
    shape[vertex * 3 + axis]! * (axis === 0 ? width : height)

  return {
    capture(shell: HTMLElement) {
      width = window.innerWidth
      height = window.innerHeight
      const pixelRatio = Math.min(window.devicePixelRatio, width < 768 ? 1.5 : 2)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      page.width = canvas.width
      page.height = canvas.height
      paintPage(page, shell, width, height)
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, page)
      gl.uniform2f(uniform('uSize'), width, height)
      gl.uniform1f(uniform('uCamera'), height * 2.2)
    },
    render(seconds: number, relaxed: number) {
      curtainShape(cloth, seconds, relaxed, shape)
      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const vertex = row * columns + column
          const left = row * columns + Math.max(column - 1, 0)
          const right = row * columns + Math.min(column + 1, columns - 1)
          const up = Math.max(row - 1, 0) * columns + column
          const down = Math.min(row + 1, rows - 1) * columns + column
          const ax = position(right, 0) - position(left, 0)
          const ay = position(right, 1) - position(left, 1)
          const az = position(right, 2) - position(left, 2)
          const bx = position(down, 0) - position(up, 0)
          const by = position(down, 1) - position(up, 1)
          const bz = position(down, 2) - position(up, 2)
          const nx = ay * bz - az * by
          const ny = az * bx - ax * bz
          const nz = ax * by - ay * bx
          const length = Math.hypot(nx, ny, nz) || 1
          const offset = vertex * stride
          vertices[offset] = shape[vertex * 3]!
          vertices[offset + 1] = shape[vertex * 3 + 1]!
          vertices[offset + 2] = shape[vertex * 3 + 2]!
          vertices[offset + 3] = nx / length
          vertices[offset + 4] = ny / length
          vertices[offset + 5] = nz / length
        }
      }
      const hemRow = (rows - 1) * columns
      const hemHeight = shape[(hemRow + Math.floor(columns / 2)) * 3 + 1]!
      const strength = 0.2 * Math.min(Math.max(hemHeight / 0.1, 0), 1)
      const blur = (70 - 52 * Math.min(Math.max(hemHeight, 0), 1)) / height
      for (let shadowRow = 0; shadowRow < shadowRows; shadowRow += 1) {
        for (let column = 0; column < columns; column += 1) {
          const hem = (hemRow + column) * 3
          const offset = (clothVertices + shadowRow * columns + column) * stride
          vertices[offset] = shape[hem]!
          vertices[offset + 1] = shape[hem + 1]! + shadowRow * blur
          vertices[offset + 2] = -0.002
          vertices[offset + 8] = shadowRow === 0 ? strength : 0
        }
      }
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer)
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, vertices)
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_INT, 0)
    },
  }
}
