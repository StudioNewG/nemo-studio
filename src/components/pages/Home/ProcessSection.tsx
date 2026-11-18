import { useEffect, useRef } from 'react'

import RevealWords from '@/components/pages/Home/RevealWords'
import { home } from '@/data/home'
import { stackScale } from '@/logic/animation/stackScale/stackScale'
import { cn } from '@/lib/utils'

const { process } = home

const STICKY_TOP_REM = 6
const STICKY_STEP_REM = 1.25

// Les étapes s'empilent comme des cartes : chacune se colle un peu plus bas que la précédente, et celle
// qu'elle recouvre rétrécit.
export default function ProcessSection() {
  const listRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const list = listRef.current
    if (!list || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cards = Array.from(list.querySelectorAll<HTMLElement>('[data-step]'))
    let frame = 0
    const update = () => {
      frame = 0
      const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize)
      const gaps = cards.map(
        (card, index) =>
          card.getBoundingClientRect().top -
          (STICKY_TOP_REM + index * STICKY_STEP_REM) * rootFontSize,
      )
      cards.forEach((card, index) => {
        card.style.scale = String(stackScale(gaps.slice(index + 1), card.offsetHeight))
      })
    }
    const onScroll = () => {
      frame ||= requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section
      aria-labelledby="process-title"
      className="mx-auto max-w-[1240px] px-5 pb-[14vh] md:px-8"
    >
      <p className="type-nav tracking-[0.12em] text-secondary uppercase">{process.eyebrow}</p>
      <RevealWords as="h2" id="process-title" text={process.title} className="mt-3 type-section" />
      <p className="mt-6 max-w-[620px] type-caption text-secondary">{process.intro}</p>
      <ol ref={listRef} className="mt-14 flex flex-col gap-6">
        {process.steps.map((step, index) => (
          <li
            key={step.name}
            data-step
            style={{ top: `${STICKY_TOP_REM + index * STICKY_STEP_REM}rem` }}
            className="group sticky origin-top rounded-3xl border border-default bg-page p-7 md:min-h-[16rem] md:p-11"
          >
            <div className="flex items-start justify-between gap-6">
              <span className="text-[clamp(3.5rem,7vw,5.5rem)] leading-none font-light tracking-[-0.04em] tabular-nums transition-colors duration-300 group-hover:text-accent">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span
                role="img"
                aria-label={`${process.stepLabel} ${index + 1} sur ${process.steps.length}`}
                className="mt-3 flex gap-1.5"
              >
                {process.steps.map((other, otherIndex) => (
                  <span
                    key={other.name}
                    className={cn(
                      'h-0.5 w-5 rounded-full',
                      otherIndex <= index ? 'bg-inverse' : 'bg-inverse/15',
                    )}
                  />
                ))}
              </span>
            </div>
            <div className="mt-6 md:mt-4 md:ml-[30%] md:max-w-[560px]">
              <h3 className="text-[clamp(1.5rem,2.4vw,2rem)] leading-tight font-medium tracking-[-0.03em]">
                {step.name}
              </h3>
              <p className="mt-3 type-body text-secondary">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
