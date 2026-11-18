import { useEffect, useRef } from 'react'

import useInView from '@/components/pages/Home/useInView'
import { site } from '@/data/site'
import { elasticOut, toLinearEasing } from '@/logic/animation/elastic/elastic'
import { shuffledOrder } from '@/logic/animation/shuffledOrder/shuffledOrder'
import { cn } from '@/lib/utils'

const letters = [...`${site.name}.`]
const bounceEasing = toLinearEasing(elasticOut, 60)

// Survolée, une lettre se réduit presque à rien puis revient en rebondissant, comme chez noth.in.
function bounce(letter: HTMLElement) {
  if (letter.getAnimations().length > 0) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  letter.animate(
    [
      { scale: 1, easing: 'cubic-bezier(0.45, 0, 0.55, 1)' },
      { scale: 0.05, offset: 0.25, easing: bounceEasing },
      { scale: 1 },
    ],
    { duration: 2400 },
  )
}

// Le nom du studio sur toute la largeur. À chaque arrivée à l'écran, ses lettres montent dans un ordre
// tiré au hasard, puis le point apparaît en grossissant.
export default function FooterWordmark() {
  const ref = useRef<HTMLParagraphElement>(null)
  const isInView = useInView(ref, 0.05, true)
  // Un nouvel ordre est tiré à chaque fois que le nom quitte l'écran, dans le navigateur seulement : le
  // HTML prérendu n'en dépend pas.
  useEffect(() => {
    if (isInView) return
    const ranks = shuffledOrder(letters.length - 1, Math.random)
    ref.current?.querySelectorAll<HTMLElement>('[data-rise]').forEach((letter, index) => {
      letter.style.transitionDelay = `${200 + ranks[index]! * 30}ms`
    })
  }, [isInView])
  const lastIndex = letters.length - 1

  return (
    <p
      ref={ref}
      aria-hidden="true"
      className="flex justify-between overflow-hidden type-wordmark select-none"
    >
      {letters.map((letter, index) => {
        const isDot = index === lastIndex
        return (
          <span
            key={index}
            className="inline-block"
            onPointerEnter={(event) => bounce(event.currentTarget)}
          >
            <span
              className={cn(
                'inline-block motion-reduce:translate-y-0 motion-reduce:scale-100',
                isDot
                  ? 'origin-center transition-[scale] duration-[600ms] ease-noth-back'
                  : 'transition-[translate] duration-[1200ms] ease-noth',
                isInView ? 'translate-y-0 scale-100' : isDot ? 'scale-0' : 'translate-y-[120%]',
              )}
              data-rise={isDot ? undefined : ''}
              style={{ transitionDelay: `${isDot ? 1200 : 200 + index * 30}ms` }}
            >
              {letter === ' ' ? ' ' : letter}
            </span>
          </span>
        )
      })}
    </p>
  )
}
