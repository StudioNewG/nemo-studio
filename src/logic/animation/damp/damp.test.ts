import { describe, expect, test } from 'vitest'

import { damp } from '@/logic/animation/damp/damp'

describe('damp', () => {
  test('rapproche la valeur de sa cible sans l’atteindre d’un coup', () => {
    const current = 0
    const target = 4

    const next = damp(current, target, 5, 1 / 60)

    expect(next).toBeGreaterThan(current)
    expect(next).toBeLessThan(target)
  })

  test('parcourt la même part de l’écart, que l’écart soit grand ou petit', () => {
    const smallGap = damp(0, 1, 5, 1 / 60)
    const bigGap = damp(0, 8, 5, 1 / 60)

    expect(bigGap).toBeCloseTo(smallGap * 8)
  })

  test('arrive au même point quel que soit le rythme des images', () => {
    let atSixtyFps = 0
    for (let frame = 0; frame < 60; frame += 1) atSixtyFps = damp(atSixtyFps, 4, 5, 1 / 60)
    let atThirtyFps = 0
    for (let frame = 0; frame < 30; frame += 1) atThirtyFps = damp(atThirtyFps, 4, 5, 1 / 30)

    expect(atSixtyFps).toBeCloseTo(atThirtyFps)
  })

  test('recule aussi quand la cible est derrière', () => {
    const current = 6
    const target = 2

    expect(damp(current, target, 5, 1 / 60)).toBeLessThan(current)
  })
})
