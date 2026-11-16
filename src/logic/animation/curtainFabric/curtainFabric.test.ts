import { describe, expect, test } from 'vitest'

import {
  curtainUnroll,
  dropSeconds,
  foldDepth,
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
    expect(foldDepth(0)).toBeGreaterThan(0.4)
  })

  test('creuse les plis au moment où le tissu s’arrête', () => {
    expect(foldDepth(dropSeconds)).toBeGreaterThan(foldDepth(dropSeconds / 2))
  })

  test('aplatit presque entièrement les plis une fois le tissu stabilisé', () => {
    expect(foldDepth(dropSeconds + settleSeconds)).toBeLessThan(0.02)
  })

  test('ne fait que s’aplatir après l’arrêt', () => {
    expect(foldDepth(dropSeconds + 0.5)).toBeLessThan(foldDepth(dropSeconds + 0.2))
  })
})
