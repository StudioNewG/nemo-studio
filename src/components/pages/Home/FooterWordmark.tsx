import { useRef } from 'react'

import useInView from '@/components/pages/Home/useInView'
import { site } from '@/data/site'
import { revealDelay } from '@/logic/animation/revealDelay/revealDelay'
import { cn } from '@/lib/utils'

// Le nom du studio en très grand, dont les lettres montent une à une de sous la ligne, comme chez noth.in.
export default function FooterWordmark() {
  const ref = useRef<HTMLParagraphElement>(null)
  const isInView = useInView(ref, 0.4)
  const letters = [...`${site.name}.`]

  return (
    <p
      ref={ref}
      aria-hidden="true"
      className="flex justify-between overflow-hidden type-wordmark select-none"
    >
      {letters.map((letter, index) => (
        <span
          key={index}
          className={cn(
            'inline-block transition-[translate] duration-[1000ms] ease-studio motion-reduce:translate-y-0',
            isInView ? 'translate-y-0' : 'translate-y-[105%]',
            index === letters.length - 1 && 'text-accent',
          )}
          style={{ transitionDelay: `${revealDelay(index)}ms` }}
        >
          {letter === ' ' ? ' ' : letter}
        </span>
      ))}
    </p>
  )
}
