import { describe, expect, test } from 'vitest'

import {
  arrondissementCounts,
  arrondissementOf,
} from '@/logic/prospects/arrondissement/arrondissement'

describe('arrondissementOf', () => {
  test.each([
    ['26 rue de Chabrol, 75010', 10],
    ['3 rue du Louvre 75001 Paris', 1],
    ['5 rue de Passy, 75116', 16],
  ])('lit l’arrondissement de « %s »', (address, arrondissement) => {
    expect(arrondissementOf(address)).toBe(arrondissement)
  })

  test.each([['Paris'], ['12 avenue Gambetta, 92100 Boulogne'], ['1 rue de Paris, 75021']])(
    'ne trouve aucun arrondissement dans « %s »',
    (address) => {
      expect(arrondissementOf(address)).toBeNull()
    },
  )

  test('ne trouve aucun arrondissement sans adresse', () => {
    const noAddress = null

    expect(arrondissementOf(noAddress)).toBeNull()
  })
})

describe('arrondissementCounts', () => {
  test('compte les prospects de chaque arrondissement, et le total', () => {
    const prospects = [
      { address: '26 rue de Chabrol, 75010' },
      { address: '12 rue de Paradis, 75010' },
      { address: '5 rue de Passy, 75116' },
      { address: null },
    ]

    const counts = arrondissementCounts(prospects)

    expect(counts.all).toBe(4)
    expect(counts[10]).toBe(2)
    expect(counts[16]).toBe(1)
    expect(counts[1]).toBe(0)
  })
})
