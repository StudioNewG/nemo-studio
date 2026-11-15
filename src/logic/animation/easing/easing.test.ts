import { describe, expect, test } from 'vitest'

import { easeInOutCubic, easeOutCubic } from '@/logic/animation/easing/easing'

describe('easeInOutCubic', () => {
  test('part de 0, passe par le milieu à mi-temps et arrive à 1', () => {
    const instants = [0, 0.5, 1]

    expect(instants.map(easeInOutCubic)).toEqual([0, 0.5, 1])
  })

  test('démarre doucement', () => {
    const earlyInstant = 0.1

    expect(easeInOutCubic(earlyInstant)).toBeLessThan(earlyInstant)
  })
})

describe('easeOutCubic', () => {
  test('démarre vite et arrive à 1', () => {
    const earlyInstant = 0.1

    expect(easeOutCubic(earlyInstant)).toBeGreaterThan(earlyInstant)
    expect(easeOutCubic(1)).toBe(1)
  })
})
