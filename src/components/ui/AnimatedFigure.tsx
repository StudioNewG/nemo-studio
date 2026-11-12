import { animate, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

import { formatFigure, splitFigure } from '@/logic/animation/figure/figure'

// Le HTML prérendu porte la valeur réelle ; le décompte ne réécrit le texte qu'une fois le chiffre à l'écran.
export default function AnimatedFigure({
  figure,
  className,
}: {
  figure: string
  className?: string
}) {
  const figureRef = useRef<HTMLSpanElement>(null)
  const isInView = useInView(figureRef, { once: true, amount: 0.6 })
  const isReducedMotion = useReducedMotion()

  useEffect(() => {
    const node = figureRef.current
    const figureParts = splitFigure(figure)
    if (!isInView || !node || !figureParts || isReducedMotion) return
    const controls = animate(0, figureParts.amount, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (amount) => {
        node.textContent = formatFigure(figureParts, amount)
      },
      onComplete: () => {
        node.textContent = figure
      },
    })
    return () => controls.stop()
  }, [figure, isInView, isReducedMotion])

  return (
    <span ref={figureRef} className={className}>
      {figure}
    </span>
  )
}
