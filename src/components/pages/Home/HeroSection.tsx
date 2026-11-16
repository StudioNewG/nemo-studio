import { useRef } from 'react'
import { Link } from 'react-router'

import { lightFlowShader } from '@/components/pages/Home/lightFlowShader'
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
      className="relative h-svh min-h-[640px] overflow-hidden"
      onPointerMove={(event) => {
        const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
        pointer.current.targetX = (event.clientX - left) / width
        pointer.current.targetY = 1 - (event.clientY - top) / height
      }}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
      <div className="relative z-10 px-5 pt-32 lg:px-8">
        <h1
          id="hero-title"
          className="text-[clamp(2.5rem,5.4vw,5.25rem)] leading-[1.03] font-normal tracking-[-0.035em]"
        >
          {home.hero.title.map((line, index) => (
            <span key={line} className="-mb-[0.08em] block overflow-hidden pb-[0.08em]">
              <span
                className={cn(
                  'inline-block transition-transform duration-[1150ms] ease-[cubic-bezier(.22,.8,.2,1)] motion-reduce:translate-y-0 motion-reduce:transition-none',
                  isOpen ? 'translate-y-0' : 'translate-y-[110%]',
                )}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                {line}
              </span>{' '}
            </span>
          ))}
        </h1>
        <div
          className={cn(
            'mt-11 flex flex-col gap-6 transition-opacity delay-300 duration-1000 sm:flex-row sm:items-end sm:gap-12 motion-reduce:opacity-100',
            isOpen ? 'opacity-100' : 'opacity-0',
          )}
        >
          <Link
            to={home.hero.projectsCta.to}
            className="self-start border-b border-primary pb-2.5 text-[15px] font-medium hover:border-accent hover:text-accent"
          >
            {home.hero.projectsCta.label}
          </Link>{' '}
          <p className="max-w-[300px] text-sm leading-normal text-secondary">{home.hero.text}</p>
        </div>
      </div>
      <p className="absolute bottom-7 left-5 z-10 flex items-center gap-3 font-mono text-[11px] tracking-[0.06em] text-secondary uppercase lg:left-8">
        <span
          aria-hidden="true"
          className="h-9 w-px origin-top animate-scroll-cue bg-gradient-to-b from-primary to-transparent"
        />{' '}
        {home.hero.scrollCue}
      </p>
    </section>
  )
}
