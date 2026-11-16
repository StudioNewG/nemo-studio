import { useRef } from 'react'

import useCurtainFrame from '@/components/pages/Home/useCurtainFrame'
import { home } from '@/data/home'
import { damp } from '@/logic/animation/damp/damp'
import { litWordCount } from '@/logic/animation/manifestoReveal/manifestoReveal'
import { sectionProgress } from '@/logic/animation/sectionProgress/sectionProgress'

const { lines, paragraphs, highlights } = home.manifesto

export default function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const shown = useRef(0)

  useCurtainFrame(sectionRef, (deltaSeconds) => {
    const section = sectionRef.current
    if (!section) return false
    const target = sectionProgress(section.getBoundingClientRect(), window.innerHeight)
    shown.current = damp(shown.current, target, 8, deltaSeconds)
    const words = section.querySelectorAll<HTMLElement>('[data-word]')
    const lit = litWordCount(shown.current, words.length)
    words.forEach((word, index) => {
      word.dataset.lit = String(index < lit)
    })
    return Math.abs(target - shown.current) > 0.001
  })

  return (
    <section ref={sectionRef} aria-labelledby="manifesto-title" className="relative h-[240vh]">
      <div className="sticky top-0 h-svh p-3">
        <div className="mx-auto grid h-full max-w-[1400px] content-center gap-8 overflow-hidden rounded-[32px] bg-accent-soft px-6 md:grid-cols-2 md:items-center md:gap-16 md:px-[clamp(32px,6vw,96px)]">
          <h2 id="manifesto-title" className="type-title">
            {lines.map((line, index) => (
              <span
                key={line}
                className="block whitespace-nowrap"
                style={{ paddingLeft: `${index * 14}%` }}
              >
                {line}{' '}
              </span>
            ))}
          </h2>
          <div className="type-lead">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="mb-[0.9em] last:mb-0">
                {paragraph.split(' ').map((word, index) => (
                  <span key={index}>
                    <span
                      data-word=""
                      data-lit="false"
                      className={
                        (highlights as readonly string[]).includes(word)
                          ? 'text-[color-mix(in_srgb,var(--color-horse-grey)_40%,white)] transition-colors duration-500 ease-studio data-[lit=true]:text-accent'
                          : 'text-[color-mix(in_srgb,var(--color-horse-grey)_40%,white)] transition-colors duration-500 ease-studio data-[lit=true]:text-primary'
                      }
                    >
                      {word}
                    </span>{' '}
                  </span>
                ))}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
