import { describe, expect, test } from 'vitest'

import {
  airMotion,
  curtainUnroll,
  dropSeconds,
  foldDepth,
  restFold,
  rollRadius,
  settleSeconds,
} from '@/logic/animation/curtainFabric/curtainFabric'

describe('curtainUnroll', () => {
  test('part roulé en haut et finit entièrement déroulé', () => {
    const atStart = curtainUnroll(0)
    const atEnd = curtainUnroll(dropSeconds)

    expect(atStart).toBe(0)
    expect(atEnd).toBe(1)
  })

  test('reste déroulé après la descente', () => {
    expect(curtainUnroll(dropSeconds + 3)).toBe(1)
  })

  test('dépasse à peine son point d’arrivée avant de revenir, comme un rebond amorti', () => {
    const samples = Array.from({ length: 141 }, (_, index) =>
      curtainUnroll((index / 140) * dropSeconds),
    )

    const highest = Math.max(...samples)

    expect(highest).toBeGreaterThan(1)
    expect(highest).toBeLessThan(1.05)
  })

  test('descend sans jamais remonter pendant la première moitié', () => {
    const firstHalf = Array.from({ length: 50 }, (_, index) =>
      curtainUnroll((index / 100) * dropSeconds),
    )

    const isGoingDown = firstHalf.every(
      (value, index) => index === 0 || value >= firstHalf[index - 1]!,
    )

    expect(isGoingDown).toBe(true)
  })
})

describe('foldDepth', () => {
  test('marque les plis pendant la descente', () => {
    expect(foldDepth(0)).toBeGreaterThan(0.5)
  })

  test('creuse les plis au moment où le tissu s’arrête', () => {
    expect(foldDepth(dropSeconds)).toBeGreaterThan(foldDepth(dropSeconds / 2))
  })

  test('garde des plis très doux une fois le tissu stabilisé, sans les effacer', () => {
    const atRest = foldDepth(dropSeconds + settleSeconds)

    expect(atRest).toBeGreaterThan(restFold * 0.95)
    expect(atRest).toBeLessThan(restFold * 1.1)
  })

  test('ne fait que se détendre après l’arrêt', () => {
    expect(foldDepth(dropSeconds + 0.5)).toBeLessThan(foldDepth(dropSeconds + 0.2))
  })
})

describe('airMotion', () => {
  test('anime le tissu pendant toute la descente', () => {
    expect(airMotion(dropSeconds / 2)).toBe(1)
  })

  test('s’éteint une fois le tissu stabilisé', () => {
    expect(airMotion(dropSeconds + settleSeconds)).toBeLessThan(0.06)
  })
})

describe('rollRadius', () => {
  test('est le plus gros quand tout le tissu est enroulé', () => {
    expect(rollRadius(0, 900, 4)).toBeGreaterThan(rollRadius(450, 900, 4))
  })

  test('garde la surface de tissu enroulé, comme une vraie bobine', () => {
    const radius = rollRadius(300, 900, 4)

    expect(Math.PI * radius ** 2).toBeCloseTo(4 * 600)
  })

  test('disparaît quand le tissu est entièrement déroulé, même au-delà', () => {
    expect(rollRadius(900, 900, 4)).toBe(0)
    expect(rollRadius(950, 900, 4)).toBe(0)
  })
})
