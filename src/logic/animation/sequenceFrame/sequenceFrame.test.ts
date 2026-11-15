import { describe, expect, test } from 'vitest'

import { sequenceFrame } from '@/logic/animation/sequenceFrame/sequenceFrame'

const frameCount = 96

describe('sequenceFrame', () => {
  test('montre la première image au début du défilement', () => {
    const start = 0

    expect(sequenceFrame(start, frameCount)).toBe(0)
  })

  test('montre la dernière image à la fin du défilement', () => {
    const end = 1

    expect(sequenceFrame(end, frameCount)).toBe(95)
  })

  test('entre deux images, montre la plus proche', () => {
    const closerToEleven = 10.6 / 95

    expect(sequenceFrame(closerToEleven, frameCount)).toBe(11)
  })

  test('reste dans la suite même si la progression déborde', () => {
    const beyondEnd = 1.4

    expect(sequenceFrame(beyondEnd, frameCount)).toBe(95)
  })
})
