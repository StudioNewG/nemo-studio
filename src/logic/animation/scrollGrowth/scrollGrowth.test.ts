import { describe, expect, test } from 'vitest'

import { scrollGrowth } from '@/logic/animation/scrollGrowth/scrollGrowth'

describe('scrollGrowth', () => {
  test('le bloc encore sous l’écran garde sa taille réduite', () => {
    const viewportHeight = 900
    const blockTopBelowScreen = 900

    expect(scrollGrowth(blockTopBelowScreen, viewportHeight)).toBe(0.9)
  })

  test('le bloc arrivé en haut de l’écran a toute sa taille', () => {
    const viewportHeight = 900
    const blockTopAtScreenTop = 0

    expect(scrollGrowth(blockTopAtScreenTop, viewportHeight)).toBe(1)
  })

  test('à mi-chemin, le bloc a grandi de moitié', () => {
    const viewportHeight = 900
    const blockTopHalfway = 450

    expect(scrollGrowth(blockTopHalfway, viewportHeight)).toBeCloseTo(0.95)
  })
})
