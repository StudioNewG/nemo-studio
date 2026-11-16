import { describe, expect, test } from 'vitest'

import {
  createDrapeCloth,
  dropSeconds,
  flatPosition,
  releaseRows,
  releasedShare,
  stepDrape,
} from '@/logic/animation/drapeCloth/drapeCloth'

const calm = { time: 0, wind: 0, hand: { x: 0, y: 0, vx: 0, vy: 0, on: false } }

function heightOf(cloth: ReturnType<typeof createDrapeCloth>, row: number) {
  const middle = row * cloth.cols + Math.floor(cloth.cols / 2)
  return cloth.pos[middle * 3 + 1]!
}

function simulate(cloth: ReturnType<typeof createDrapeCloth>, seconds: number) {
  for (let step = 0; step < seconds * 60; step += 1) stepDrape(cloth, calm)
}

describe('createDrapeCloth', () => {
  test('commence entièrement enroulé sur la tringle', () => {
    const cloth = createDrapeCloth(800, 600, { columns: 30, pleat: 30 })

    const hemHeight = heightOf(cloth, cloth.rows - 1)

    expect(hemHeight).toBeCloseTo(cloth.top)
  })
})

describe('releaseRows', () => {
  test('déroulé en entier, le tissu tombe et son ourlet passe sous le bas de l’écran', () => {
    const cloth = createDrapeCloth(800, 600, { columns: 30, pleat: 30 })

    releaseRows(cloth, 1)
    simulate(cloth, 3)

    expect(heightOf(cloth, cloth.rows - 1)).toBeGreaterThan(600)
  })

  test('garde le haut du tissu sur la tringle', () => {
    const cloth = createDrapeCloth(800, 600, { columns: 30, pleat: 30 })

    releaseRows(cloth, 1)
    simulate(cloth, 3)

    expect(heightOf(cloth, 0)).toBeCloseTo(cloth.top)
  })

  test('à moitié déroulé, le haut du tissu reste encore enroulé', () => {
    const cloth = createDrapeCloth(800, 600, { columns: 30, pleat: 30 })

    releaseRows(cloth, 0.5)
    simulate(cloth, 3)

    expect(heightOf(cloth, Math.floor(cloth.rows / 4))).toBeCloseTo(cloth.top)
    expect(heightOf(cloth, cloth.rows - 1)).toBeGreaterThan(200)
  })
})

describe('stepDrape', () => {
  test('tire le point saisi à la souris et entraîne le tissu autour', () => {
    const cloth = createDrapeCloth(800, 600, { columns: 30, pleat: 30 })
    releaseRows(cloth, 1)
    simulate(cloth, 2)
    const held = Math.floor(cloth.rows / 2) * cloth.cols + Math.floor(cloth.cols / 2)
    const neighbour = held + 1
    const neighbourBefore = cloth.pos[neighbour * 3]!

    for (let step = 0; step < 60; step += 1) stepDrape(cloth, calm, { index: held, x: 650, y: 300 })

    expect(cloth.pos[held * 3]).toBeCloseTo(650)
    expect(cloth.pos[held * 3 + 1]).toBeCloseTo(300)
    expect(cloth.pos[neighbour * 3]!).toBeGreaterThan(neighbourBefore + 100)
  })
})

describe('flatPosition', () => {
  test('place chaque point du tissu tendu à plat à sa place dans la page', () => {
    const cloth = createDrapeCloth(800, 600, { columns: 30, pleat: 30 })

    const [x, y] = flatPosition(cloth, cloth.cols + 2)

    expect(x).toBeCloseTo(cloth.left + 2 * cloth.spacing)
    expect(y).toBeCloseTo(cloth.top + cloth.rest)
  })
})

describe('releasedShare', () => {
  test('déroule le tissu doucement puis entièrement en fin de descente', () => {
    expect(releasedShare(0)).toBe(0)
    expect(releasedShare(dropSeconds / 2)).toBeCloseTo(0.5)
    expect(releasedShare(dropSeconds * 2)).toBe(1)
  })
})
