import { type RefObject, useEffect, useRef } from 'react'

type Uniform = (name: string) => WebGLUniformLocation | null
type Draw = (
  gl: WebGL2RenderingContext,
  uniform: Uniform,
  frame: { seconds: number; now: number; isReducedMotion: boolean },
) => void

const vertexSource = '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'

const colorCache = new Map<string, number[]>()

// Le build réécrit les couleurs (#fff, oklch…) : on laisse le navigateur les convertir en pixels.
export function cssColor(name: string) {
  const cached = colorCache.get(name)
  if (cached) return cached
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  if (!context) return [0, 0, 0]
  context.fillStyle = value
  context.fillRect(0, 0, 1, 1)
  const [red = 0, green = 0, blue = 0] = context.getImageData(0, 0, 1, 1).data
  const rgb = [red / 255, green / 255, blue / 255]
  colorCache.set(name, rgb)
  return rgb
}

// Un plein écran dessiné par un shader. Le rendu s'arrête quand le canvas sort de l'écran.
export default function useShaderCanvas(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  fragmentSource: string,
  draw: Draw,
  resolution = 1,
) {
  const drawRef = useRef(draw)
  useEffect(() => {
    drawRef.current = draw
  })

  useEffect(() => {
    const canvas = canvasRef.current
    const gl = canvas?.getContext('webgl2', { antialias: false })
    if (!canvas || !gl) return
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
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
    gl.useProgram(program)
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, 'p')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    const locations = new Map<string, WebGLUniformLocation | null>()
    const uniform: Uniform = (name) => {
      if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name))
      return locations.get(name)!
    }
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect()
      const ratio = Math.min(window.devicePixelRatio || 1, 2) * resolution
      canvas.width = Math.max(1, Math.round(width * ratio))
      canvas.height = Math.max(1, Math.round(height * ratio))
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    let isVisible = false
    let frame = 0
    const render = (now: number) => {
      frame = 0
      gl.uniform2f(uniform('uRes'), canvas.width, canvas.height)
      drawRef.current(gl, uniform, {
        seconds: isReducedMotion ? 20 : now / 1000,
        now,
        isReducedMotion,
      })
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (isVisible && !isReducedMotion) frame = requestAnimationFrame(render)
    }
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = Boolean(entry?.isIntersecting)
      if (isVisible && !frame) frame = requestAnimationFrame(render)
    })
    observer.observe(canvas)
    resize()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      gl.deleteProgram(program)
      gl.deleteBuffer(buffer)
    }
  }, [canvasRef, fragmentSource, resolution])
}
