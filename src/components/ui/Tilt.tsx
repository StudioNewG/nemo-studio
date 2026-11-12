import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import type { PointerEvent, ReactNode } from 'react'

import { tiltSpring } from '@/lib/motion'
import { cn } from '@/lib/utils'

export default function Tilt({
  maxTilt = 8,
  className,
  children,
}: {
  maxTilt?: number
  className?: string
  children: ReactNode
}) {
  const isReducedMotion = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const glareOpacity = useSpring(0, tiltSpring)
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [maxTilt, -maxTilt]), tiltSpring)
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-maxTilt, maxTilt]), tiltSpring)
  const glareX = useTransform(pointerX, [-0.5, 0.5], [0, 100])
  const glareY = useTransform(pointerY, [-0.5, 0.5], [0, 100])
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgb(255 255 255 / 0.35), transparent 55%)`

  const follow = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || isReducedMotion) return
    const box = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - box.left) / box.width - 0.5)
    pointerY.set((event.clientY - box.top) / box.height - 0.5)
    glareOpacity.set(1)
  }

  const reset = () => {
    pointerX.set(0)
    pointerY.set(0)
    glareOpacity.set(0)
  }

  return (
    <motion.div
      className={cn('relative', className)}
      onPointerMove={follow}
      onPointerLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 1200, transformStyle: 'preserve-3d' }}
    >
      {children}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{ background: glare, opacity: glareOpacity }}
      />
    </motion.div>
  )
}
