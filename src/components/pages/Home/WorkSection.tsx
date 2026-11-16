import { useRef, useState } from 'react'

import ProjectScreen from '@/components/pages/Home/ProjectScreen'
import useCurtainFrame from '@/components/pages/Home/useCurtainFrame'
import { home } from '@/data/home'
import { sectionProgress } from '@/logic/animation/sectionProgress/sectionProgress'
import { focusedProject, workPose } from '@/logic/animation/workPose/workPose'
import { cn } from '@/lib/utils'

const projects = home.projects.items

function pseudoRandom(seed: number) {
  const value = Math.sin(seed * 91.7) * 43758.5453
  return value - Math.floor(value)
}

// Rectangles flous qui donnent la profondeur, répartis une fois pour toutes.
const ghosts = Array.from({ length: 16 }, (_, index) => ({
  width: 120 + pseudoRandom(index) * 220,
  x: (pseudoRandom(index + 20) - 0.5) * 2200,
  y: (pseudoRandom(index + 40) - 0.5) * 1100,
  z: -pseudoRandom(index + 60) * 5200 + 600,
}))

export default function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])
  const ghostRefs = useRef<(HTMLSpanElement | null)[]>([])
  const overlayRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const [focused, setFocused] = useState(0)

  useCurtainFrame(sectionRef, () => {
    const section = sectionRef.current
    if (!section) return
    const progress = sectionProgress(section.getBoundingClientRect(), window.innerHeight)
    const viewportWidth = Math.min(window.innerWidth, 1400)
    let fanAmount = 0
    cardRefs.current.forEach((card, index) => {
      if (!card) return
      const pose = workPose(index, projects.length, progress, viewportWidth)
      fanAmount = pose.fanAmount
      card.style.transform = `translate3d(${pose.x}px, ${pose.y}px, ${pose.z}px) rotateY(${pose.rotateY}deg) rotateZ(${pose.rotateZ}deg)`
      card.style.filter = `blur(${pose.blur}px)`
      card.style.opacity = String(pose.opacity)
      card.style.zIndex = String(Math.round(100 - Math.abs(pose.z) / 150))
    })
    const travel = Math.min(Math.max((progress - 0.16) / 0.78, 0), 1) * (projects.length - 1)
    ghostRefs.current.forEach((ghost, index) => {
      const data = ghosts[index]
      if (!ghost || !data) return
      const z = data.z + travel * 1500
      ghost.style.transform = `translate3d(${data.x}px, ${data.y}px, ${z}px)`
      ghost.style.opacity = String((z > 0 ? Math.max(1 - z / 500, 0) : 1) * fanAmount)
    })
    if (titleRef.current) {
      titleRef.current.style.opacity = String(1 - fanAmount)
      titleRef.current.style.transform = `translateY(${-fanAmount * 60}px)`
    }
    if (overlayRef.current) overlayRef.current.style.opacity = String(fanAmount)
    setFocused(focusedProject(projects.length, progress))
  })

  const current = projects[focused] ?? projects[0]

  return (
    <section
      ref={sectionRef}
      id="realisations"
      data-theme="dark"
      aria-labelledby="work-title"
      className="relative h-[640vh] bg-inverse text-on-inverse"
    >
      <ul className="sr-only">
        {projects.map((project) => (
          <li key={project.name}>
            {project.name}, {project.category}. {project.text}
          </li>
        ))}
      </ul>
      <div className="sticky top-0 h-svh overflow-hidden [--card-width:82vw] md:[--card-width:min(60vw,720px)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[20%] bg-[radial-gradient(40%_35%_at_50%_50%,rgb(23_53_249/0.24),transparent_70%)]"
        />
        <div
          ref={titleRef}
          className="pointer-events-none absolute inset-x-0 top-[12vh] z-30 text-center"
        >
          <p className="font-mono text-[11px] tracking-[0.06em] text-on-inverse-muted uppercase">
            + {home.projects.eyebrow}
          </p>
          <h2
            id="work-title"
            className="mt-2.5 text-[clamp(2.75rem,7vw,7rem)] leading-none font-normal tracking-[-0.04em]"
          >
            {home.projects.title}
          </h2>
        </div>
        <div className="absolute inset-0 [perspective:1100px]">
          <div className="absolute top-[54%] left-1/2 [transform-style:preserve-3d]">
            {ghosts.map((ghost, index) => (
              <span
                key={index}
                ref={(element) => {
                  ghostRefs.current[index] = element
                }}
                aria-hidden="true"
                className="absolute rounded-md bg-horse-aura/15 opacity-0 blur-md"
                style={{ width: ghost.width, height: ghost.width * 0.6 }}
              />
            ))}
            {projects.map((project, index) => (
              <article
                key={project.name}
                ref={(element) => {
                  cardRefs.current[index] = element
                }}
                aria-hidden="true"
                className="absolute top-[calc(var(--card-width)*-0.31)] left-[calc(var(--card-width)/-2)] h-[calc(var(--card-width)*0.62)] w-[var(--card-width)] overflow-hidden rounded-xl bg-horse-white text-primary shadow-[0_40px_80px_rgb(0_0_0/0.6),0_0_0_1px_rgb(255_255_255/0.08)] will-change-transform"
              >
                <div className="flex h-[26px] items-center gap-1.5 border-b bg-muted px-3">
                  <i className="size-2 rounded-full bg-[#d0d0d5]" />
                  <i className="size-2 rounded-full bg-[#d0d0d5]" />
                  <i className="size-2 rounded-full bg-[#d0d0d5]" />
                  <span className="ml-2.5 font-mono text-[10px] text-secondary">{project.url}</span>
                </div>
                <div className="absolute inset-x-0 top-[26px] bottom-0">
                  <ProjectScreen screen={project.screen} />
                </div>
              </article>
            ))}
          </div>
        </div>
        <div ref={overlayRef} className="pointer-events-none absolute inset-0 z-40 opacity-0">
          <p className="absolute top-1/2 left-8 hidden max-w-[240px] -translate-y-1/2 text-sm leading-normal text-on-inverse-muted lg:block">
            {current?.text}
          </p>
          <ol aria-hidden="true" className="absolute top-1/2 right-8 grid -translate-y-1/2 gap-2.5">
            {projects.map((project, index) => (
              <li
                key={project.name}
                className={cn(
                  'h-px transition-all duration-500',
                  index === focused ? 'w-9 bg-accent' : 'w-[18px] bg-white/25',
                )}
              />
            ))}
          </ol>
          <div className="absolute inset-x-0 bottom-[7vh] grid items-end gap-6 px-8 text-center lg:grid-cols-[1fr_auto_1fr] lg:text-left">
            <p className="hidden font-mono text-[11px] leading-[1.8] tracking-[0.06em] text-on-inverse-muted uppercase lg:block">
              [ {String(focused + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}{' '}
              ]
              <br />
              {current?.category}
            </p>
            <p
              aria-live="polite"
              className="justify-self-center bg-accent/20 px-10 py-3.5 font-mono text-[13px] tracking-[0.14em] uppercase [clip-path:polygon(14px_0,100%_0,100%_calc(100%-14px),calc(100%-14px)_100%,0_100%,0_14px)] outline outline-1 -outline-offset-1 outline-accent"
            >
              {current?.name}
            </p>
            <p className="hidden text-right font-mono text-[11px] leading-[1.8] tracking-[0.06em] text-on-inverse-muted uppercase lg:block">
              {current?.year}
              <br />
              {current?.tags}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
