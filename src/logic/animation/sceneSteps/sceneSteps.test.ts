import { describe, expect, test } from 'vitest'

import { nextStop, stopProgress } from '@/logic/animation/sceneSteps/sceneSteps'

const stopCount = 4

describe('nextStop', () => {
  test('un défilement vers le bas avance d’un arrêt', () => {
    const secondStop = 1

    expect(nextStop(secondStop, 1, false, stopCount)).toBe(2)
  })

  test('un défilement vers le haut recule d’un arrêt', () => {
    const secondStop = 1

    expect(nextStop(secondStop, -1, false, stopCount)).toBe(0)
  })

  test('un défilement fort vers le bas va directement à la fin', () => {
    const firstStop = 0

    expect(nextStop(firstStop, 1, true, stopCount)).toBe(3)
  })

  test('un défilement fort vers le haut revient directement au début', () => {
    const lastStop = 3

    expect(nextStop(lastStop, -1, true, stopCount)).toBe(0)
  })

  test('ne dépasse pas le dernier arrêt', () => {
    const lastStop = 3

    expect(nextStop(lastStop, 1, false, stopCount)).toBe(3)
  })
})

describe('stopProgress', () => {
  test('place chaque arrêt sur une image entière de la suite', () => {
    const frameCount = 192

    const progressOfStops = [0, 1, 2, 3].map((stop) => stopProgress(stop, stopCount, frameCount))

    expect(progressOfStops.map((progress) => progress * (frameCount - 1))).toEqual([
      0, 64, 127, 191,
    ])
  })
})
