import type { Transition } from 'motion/react'

export const springTransition: Transition = { type: 'spring', stiffness: 260, damping: 26 }

export const softSpringTransition: Transition = { type: 'spring', stiffness: 140, damping: 20 }

export const revealTransition: Transition = { duration: 0.7, ease: [0.22, 1, 0.36, 1] }

export const tiltSpring = { stiffness: 180, damping: 18 }
