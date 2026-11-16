import { useRef } from 'react'
import { ArrowDownIcon } from 'lucide-react'

import { lightFlowShader } from '@/components/pages/Home/lightFlowShader'
import useCurtainFrame from '@/components/pages/Home/useCurtainFrame'
import useCurtainOpened from '@/components/pages/Home/useCurtainOpened'
import useShaderCanvas, { cssColor } from '@/components/pages/Home/useShaderCanvas'
import { home } from '@/data/home'
import { cn } from '@/lib/utils'

const flow = home.lightFlow

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const openedAt = useCurtainOpened(sectionRef)
  const isOpen = openedAt !== null
  const pointer = useRef({ x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 })
  const nameRef = useRef<HTMLHeadingElement>(null)

  // Le nom s'éloigne et pâlit quand on quitte l'ouverture, comme sur get-daffed.com.
  useCurtainFrame(sectionRef, () => {
    const section = sectionRef.current
    const name = nameRef.current
    if (!section || !name) return false
    const { top, height } = section.getBoundingClientRect()
    const left = Math.min(Math.max(-top / height, 0), 1)
    name.style.opacity = String(1 - left * 0.8)
    name.style.translate = `0 ${left * -60}px`
  })

  useShaderCanvas(
    canvasRef,
    lightFlowShader,
    (gl, uniform, { seconds, now, isReducedMotion }) => {
      const p = pointer.current
      p.x += (p.targetX - p.x) * 0.05
      p.y += (p.targetY - p.y) * 0.05
      const grown =
        openedAt === null ? 0 : Math.min((now - openedAt) / (flow.growSeconds * 1000), 1)
      gl.uniform1f(uniform('uTime'), seconds)
      gl.uniform1f(uniform('uGrow'), isReducedMotion ? 1 : 1 - Math.pow(1 - grown, 3))
      gl.uniform2f(uniform('uMouse'), p.x, p.y)
      gl.uniform3fv(uniform('cWhite'), cssColor('--color-horse-white'))
      gl.uniform3fv(uniform('cBlue'), cssColor('--color-horse-blue'))
      gl.uniform3fv(uniform('cCore'), cssColor('--color-horse-core'))
      gl.uniform3fv(uniform('cAura'), cssColor('--color-horse-aura'))
      gl.uniform2f(uniform('uOrigin'), flow.originX, flow.originY)
      gl.uniform1f(uniform('uCount'), flow.count)
      gl.uniform1f(uniform('uLen'), flow.length)
      gl.uniform1f(uniform('uSpread'), flow.spread)
      gl.uniform1f(uniform('uAngle'), (flow.angle * Math.PI) / 180)
      gl.uniform1f(uniform('uConverge'), flow.converge)
      gl.uniform1f(uniform('uCoreW'), flow.core)
      gl.uniform1f(uniform('uBodyW'), flow.body)
      gl.uniform1f(uniform('uHaloW'), flow.halo)
      gl.uniform1f(uniform('uTaper'), flow.taper)
      gl.uniform1f(uniform('uFlow'), flow.flow)
      gl.uniform1f(uniform('uPulse'), flow.pulse)
      gl.uniform1f(uniform('uWave'), flow.wave)
      gl.uniform1f(uniform('uWaveSpeed'), flow.waveSpeed)
      gl.uniform1f(uniform('uTurb'), flow.turbulence)
      gl.uniform1f(uniform('uAttract'), flow.attract)
      gl.uniform1f(uniform('uIntensity'), flow.intensity)
      gl.uniform1f(uniform('uDepth'), flow.depth)
      gl.uniform1f(uniform('uSeed'), flow.seed)
    },
    // Lumière floue par nature : la demi-résolution ne se voit pas et allège le calcul.
    0.5,
  )

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative flex h-[calc(100svh-3.5rem)] min-h-[560px] flex-col overflow-hidden"
      onPointerMove={(event) => {
        const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
        pointer.current.targetX = (event.clientX - left) / width
        pointer.current.targetY = 1 - (event.clientY - top) / height
      }}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] justify-between px-5 pt-4 type-nav md:px-8">
        <p>
          {home.header.tagline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <p className="flex items-center gap-1.5 self-start">
          {home.hero.scrollCue}
          <ArrowDownIcon aria-hidden="true" className="size-4" />
        </p>
      </div>
      <h1
        ref={nameRef}
        id="hero-title"
        className="relative z-10 mt-auto overflow-hidden pb-[4vh] text-center type-giant whitespace-nowrap"
      >
        <span
          className={cn(
            'inline-block transition-transform duration-[1400ms] ease-studio motion-reduce:translate-y-0 motion-reduce:transition-none',
            isOpen ? 'translate-y-0' : 'translate-y-[105%]',
          )}
        >
          {home.hero.name}
          <span aria-hidden="true" className="text-accent">
            .
          </span>
        </span>
      </h1>
    </section>
  )
}
