import { useMemo, useRef } from 'react'

import useCurtainFrame from '@/components/pages/Home/useCurtainFrame'
import { home } from '@/data/home'
import { letterScatter, litWordCount } from '@/logic/animation/manifestoReveal/manifestoReveal'
import { sectionProgress } from '@/logic/animation/sectionProgress/sectionProgress'

// Tirage fixe, pour que le HTML prérendu et le navigateur donnent les mêmes lettres.
function pseudoRandom(seed: number) {
  const value = Math.sin(seed * 127.1) * 43758.5453
  return value - Math.floor(value)
}

export default function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { lines, paragraphs, highlights } = home.manifesto

  const letters = useMemo(() => {
    let index = 0
    return lines.map((line) =>
      [...line].map((character) => {
        index += 1
        return {
          character,
          randomness: pseudoRandom(index),
          dx: (pseudoRandom(index + 50) - 0.7) * 160,
          dy: (pseudoRandom(index + 90) - 0.5) * 120,
          rotate: (pseudoRandom(index + 130) - 0.5) * 70,
        }
      }),
    )
  }, [lines])

  useCurtainFrame(sectionRef, () => {
    const section = sectionRef.current
    if (!section) return
    const progress = sectionProgress(section.getBoundingClientRect(), window.innerHeight)
    const words = section.querySelectorAll<HTMLElement>('[data-word]')
    const lit = litWordCount(progress, words.length)
    words.forEach((word, index) => {
      word.dataset.lit = String(index < lit)
    })
    section.querySelectorAll<HTMLElement>('[data-letter]').forEach((element) => {
      const amount = letterScatter(progress, Number(element.dataset.randomness))
      element.style.transform = amount
        ? `translate(${Number(element.dataset.dx) * amount}px, ${Number(element.dataset.dy) * amount}px) rotate(${Number(element.dataset.rotate) * amount}deg)`
        : ''
      element.style.opacity = String(1 - amount)
    })
  })

  return (
    <section ref={sectionRef} aria-labelledby="manifesto-title" className="relative h-[260vh]">
      <div className="sticky top-0 h-svh p-3">
        <div className="grid h-full content-center gap-7 overflow-hidden rounded-[28px] bg-accent-soft px-6 md:grid-cols-2 md:items-center md:gap-12 md:rounded-[44px] md:px-[clamp(24px,8vw,140px)]">
          <h2
            id="manifesto-title"
            className="font-serif text-[clamp(2.1rem,4.4vw,4.25rem)] leading-[1.02] font-normal"
          >
            {letters.map((line, lineIndex) => (
              <span
                key={lines[lineIndex]}
                className="block whitespace-nowrap"
                style={{ paddingLeft: `${lineIndex * 22}%` }}
              >
                {line.map((letter, letterIndex) => (
                  <span
                    key={letterIndex}
                    data-letter=""
                    data-randomness={letter.randomness}
                    data-dx={letter.dx}
                    data-dy={letter.dy}
                    data-rotate={letter.rotate}
                    className="inline-block whitespace-pre will-change-transform"
                  >
                    {letter.character}
                  </span>
                ))}{' '}
              </span>
            ))}
          </h2>
          <div className="text-[clamp(1.2rem,1.75vw,1.7rem)] leading-[1.38] tracking-[-0.01em]">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="mb-[0.9em]">
                {paragraph.split(' ').map((word, index) => (
                  <span key={index}>
                    <span
                      data-word=""
                      data-lit="false"
                      className={
                        (highlights as readonly string[]).includes(word)
                          ? 'text-[color-mix(in_srgb,var(--color-horse-grey)_45%,white)] transition-colors duration-300 data-[lit=true]:text-accent'
                          : 'text-[color-mix(in_srgb,var(--color-horse-grey)_45%,white)] transition-colors duration-300 data-[lit=true]:text-primary'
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
