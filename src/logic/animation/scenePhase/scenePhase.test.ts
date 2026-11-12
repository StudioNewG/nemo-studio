import { describe, expect, test } from 'vitest'

import { phaseAt } from '@/logic/animation/scenePhase/scenePhase'

describe('phaseAt', () => {
  const thresholds = [0, 2, 4, 7]

  test('reste sur la première étape avant le premier seuil suivant', () => {
    const firstTick = 1

    expect(phaseAt(thresholds, firstTick)).toBe(0)
  })

  test('passe à une étape dès que son seuil est atteint', () => {
    const tickOnThreshold = 4

    expect(phaseAt(thresholds, tickOnThreshold)).toBe(2)
  })

  test('reste sur la dernière étape une fois la scène terminée', () => {
    const tickAfterEnd = 30

    expect(phaseAt(thresholds, tickAfterEnd)).toBe(3)
  })
})
