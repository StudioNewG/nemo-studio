import { useRef, type ElementType } from 'react'

import useCurtainFrame from '@/components/pages/Home/useCurtainFrame'
import { damp } from '@/logic/animation/damp/damp'
import { litWordCount } from '@/logic/animation/manifestoReveal/manifestoReveal'

// Les mots passent du gris au noir à mesure que le bloc monte dans l'écran.
export default function LitText({
  as: Tag = 'p',
  lines,
  prefix,
  className,
  id,
}: {
  as?: ElementType
  lines: readonly string[]
  prefix?: string
  className?: string
  id?: string
}) {
  const ref = useRef<HTMLElement>(null)
  const shown = useRef(0)

  useCurtainFrame(ref, (deltaSeconds) => {
    const element = ref.current
    if (!element) return false
    const { top, height } = element.getBoundingClientRect()
    const viewportHeight = window.innerHeight
    const target = Math.min(
      Math.max((viewportHeight * 0.85 - top) / (height + viewportHeight * 0.35), 0),
      1,
    )
    shown.current = damp(shown.current, target, 7, deltaSeconds)
    const words = element.querySelectorAll<HTMLElement>('[data-word]')
    const lit = litWordCount(shown.current, words.length)
    words.forEach((word, index) => {
      word.dataset.lit = String(index < lit)
    })
    return Math.abs(target - shown.current) > 0.001
  })

  return (
    <Tag ref={ref} id={id} className={className}>
      {prefix && <span className="text-secondary">{prefix} </span>}
      {lines.map((line) => (
        <span key={line} className={prefix ? undefined : 'block'}>
          {line.split(' ').map((word, index) => (
            <span key={index}>
              <span
                data-word=""
                data-lit="false"
                className="text-horse-black/20 transition-colors duration-500 ease-studio data-[lit=true]:text-horse-black motion-reduce:text-horse-black"
              >
                {word}
              </span>{' '}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  )
}
