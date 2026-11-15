import { describe, expect, test } from 'vitest'

import { rubberBand } from '@/logic/animation/rubberBand/rubberBand'

const limit = 100

describe('rubberBand', () => {
  test('suit d’abord presque le geste', () => {
    const smallPull = 5

    expect(rubberBand(smallPull, limit)).toBeCloseTo(5, 0)
  })

  test('résiste de plus en plus sans jamais dépasser la limite', () => {
    const hugePull = 300

    expect(rubberBand(hugePull, limit)).toBeLessThan(limit)
    expect(rubberBand(hugePull, limit)).toBeGreaterThan(90)
  })

  test('garde le sens du geste', () => {
    const upwardPull = -40

    expect(rubberBand(upwardPull, limit)).toBe(-rubberBand(40, limit))
  })
})
