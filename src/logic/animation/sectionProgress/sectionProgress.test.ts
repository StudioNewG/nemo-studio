import { describe, expect, test } from 'vitest'

import { sectionProgress } from '@/logic/animation/sectionProgress/sectionProgress'

const viewportHeight = 800

describe('sectionProgress', () => {
  test('vaut 0 tant que le haut de la section n’a pas atteint le haut de l’écran', () => {
    const sectionBelowScreenTop = { top: 300, height: 2400 }

    expect(sectionProgress(sectionBelowScreenTop, viewportHeight)).toBe(0)
  })

  test('avance avec le défilement à travers la section', () => {
    const halfwayThrough = { top: -800, height: 2400 }

    expect(sectionProgress(halfwayThrough, viewportHeight)).toBe(0.5)
  })

  test('plafonne à 1 une fois la section dépassée', () => {
    const sectionScrolledPast = { top: -3000, height: 2400 }

    expect(sectionProgress(sectionScrolledPast, viewportHeight)).toBe(1)
  })

  test('vaut 0 pour une section pas plus haute que l’écran', () => {
    const shortSection = { top: -100, height: 800 }

    expect(sectionProgress(shortSection, viewportHeight)).toBe(0)
  })
})
