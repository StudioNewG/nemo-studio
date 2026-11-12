import { motion } from 'motion/react'
import type { ReactNode } from 'react'

import { revealTransition } from '@/lib/motion'

// Le HTML prérendu garde le texte complet pour les moteurs, seul le style le masque jusqu'à l'apparition.
export default function Reveal({
  delay = 0,
  className,
  children,
}: {
  delay?: number
  className?: string
  children: ReactNode
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40, rotateX: -14 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ ...revealTransition, delay }}
      style={{ transformPerspective: 1000, transformOrigin: '50% 100%' }}
    >
      {children}
    </motion.div>
  )
}
