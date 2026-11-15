import { describe, expect, test } from 'vitest'

import { sequenceFrame } from '@/logic/animation/sequenceFrame/sequenceFrame'

const frameCount = 192

describe('sequenceFrame', () => {
  test('montre la première image seule au début', () => {
    const start = 0

    expect(sequenceFrame(start, frameCount)).toEqual({ current: 0, next: 0, blend: 0 })
  })

  test('montre la dernière image seule à la fin', () => {
    const end = 1

    expect(sequenceFrame(end, frameCount)).toEqual({ current: 191, next: 191, blend: 0 })
  })

  test('entre deux images, fond la suivante en proportion', () => {
    const quarterPastTen = 10.25 / 191

    const tenFadingIntoEleven = sequenceFrame(quarterPastTen, frameCount)

    expect(tenFadingIntoEleven.current).toBe(10)
    expect(tenFadingIntoEleven.next).toBe(11)
    expect(tenFadingIntoEleven.blend).toBeCloseTo(0.25)
  })

  test('reste dans la suite même si la progression déborde', () => {
    const beyondEnd = 1.4

    expect(sequenceFrame(beyondEnd, frameCount).current).toBe(191)
  })
})
