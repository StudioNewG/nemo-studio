const vertexSource = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`

// Le tissu en coordonnées d'écran (pixels CSS, y vers le bas). Les plis sont des ondes verticales
// dont on tire la pente pour l'éclairage, plus creusées vers l'ourlet qu'en haut.
const fragmentSource = `#version 300 es
precision highp float;
uniform vec2 uSize;
uniform float uDpr, uUnroll, uFold, uTime, uFolds, uRoll;
uniform sampler2D uPage;
out vec4 color;

const vec3 trough = vec3(0.925, 0.937, 0.98);

void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr;
  float x = px.x / uSize.x;
  float reach = uUnroll * uSize.y;
  float wave = 0.55 * sin(x * 6.2832 * uFolds * 0.5 + uTime * 2.6)
             + 0.45 * sin(x * 6.2832 * uFolds + 1.3 - uTime * 1.9);
  float sway = wave * 12.0 * uFold * min(uUnroll * 5.0, 1.0);
  float hem = reach + sway;

  if (px.y > hem) {
    float blur = mix(80.0, 18.0, clamp(uUnroll, 0.0, 1.0));
    float shadow = exp(-(px.y - hem) / blur) * 0.2 * min(uUnroll * 6.0, 1.0);
    color = vec4(vec3(0.043, 0.043, 0.051) * shadow, shadow);
    return;
  }

  if (px.y < uRoll) {
    float around = px.y / max(uRoll, 1.0);
    float shade = 0.9 + 0.1 * sin(around * 3.1416);
    color = vec4(mix(trough, vec3(1.0), shade * shade), 1.0);
    return;
  }

  float along = clamp((px.y - uRoll) / max(hem - uRoll, 1.0), 0.0, 1.0);
  float depth = uFold * mix(0.25, 1.0, along * along);
  float phase = x * 6.2832 * uFolds + 0.5 * sin(uTime * 1.7 + along * 2.0) * uFold;
  float height = sin(phase);
  float slope = cos(phase);

  vec3 normal = normalize(vec3(-slope * depth * 0.8, -0.15 * depth * along, 1.0));
  vec3 light = normalize(vec3(-0.15, 0.35, 1.0));
  float lit = clamp(dot(normal, light) / light.z, 0.0, 1.0);
  float hollow = clamp((1.0 - height) * 0.5 * depth + (1.0 - lit) * 1.6, 0.0, 1.0);

  vec2 page = vec2(px.x + slope * depth * 4.0, px.y + uSize.y - reach - sway * 0.3) / uSize;
  vec3 ink = texture(uPage, page).rgb;
  color = vec4(ink * mix(vec3(1.0), trough, hollow), 1.0);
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
    if (!parent || !text.trim()) continue
    const style = getComputedStyle(parent)
    if (style.visibility === 'collapse' || parent.closest('.sr-only')) continue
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
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, alpha: true })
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
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, 'aPos')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  const uniform = (name: string) => gl.getUniformLocation(program, name)
  const page = document.createElement('canvas')
  let dpr = 1
  let width = 0
  let height = 0

  return {
    capture(shell: HTMLElement) {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      page.width = canvas.width
      page.height = canvas.height
      paintPage(page, shell, width, height)
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, page)
    },
    render(unroll: number, fold: number, seconds: number) {
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(uniform('uSize'), width, height)
      gl.uniform1f(uniform('uDpr'), dpr)
      gl.uniform1f(uniform('uUnroll'), unroll)
      gl.uniform1f(uniform('uFold'), fold)
      gl.uniform1f(uniform('uTime'), seconds)
      gl.uniform1f(uniform('uFolds'), width >= 768 ? 6 : 3.5)
      gl.uniform1f(uniform('uRoll'), 26 * Math.pow(Math.max(1 - unroll, 0), 0.6))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
  }
}
