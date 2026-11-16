import { useRef } from 'react'

import RevealLines from '@/components/pages/Home/RevealLines'
import SectionLabel from '@/components/pages/Home/SectionLabel'
import useCurtainFrame from '@/components/pages/Home/useCurtainFrame'
import { home } from '@/data/home'
import { damp } from '@/logic/animation/damp/damp'
import { litWordCount } from '@/logic/animation/manifestoReveal/manifestoReveal'
import { sectionProgress } from '@/logic/animation/sectionProgress/sectionProgress'

const { label, lines, paragraphs } = home.manifesto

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
      <div className="sticky top-0 flex h-svh flex-col pt-24">
        <SectionLabel label={label} />
        <div className="grid flex-1 content-center gap-10 px-5 md:grid-cols-2 md:gap-16 lg:px-8">
          <h2 id="manifesto-title" className="type-display">
            <RevealLines lines={lines} />
          </h2>
          <div className="type-heading">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="mb-[0.6em] last:mb-0">
                {paragraph.split(' ').map((word, index) => (
                  <span key={index}>
                    <span
                      data-word=""
                      data-lit="false"
                      className="opacity-20 transition-opacity duration-500 ease-studio data-[lit=true]:opacity-100"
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
