import { describe, expect, test } from 'vitest'

import { formatFigure, splitFigure } from '@/logic/animation/figure/figure'

describe('splitFigure', () => {
  test.each([
    ['72 %', { prefix: '', amount: 72, decimals: 0, suffix: ' %' }],
    ['0,63 %', { prefix: '', amount: 0.63, decimals: 2, suffix: ' %' }],
    ['13 h', { prefix: '', amount: 13, decimals: 0, suffix: ' h' }],
    ['1 sur 2', { prefix: '', amount: 1, decimals: 0, suffix: ' sur 2' }],
  ])('sépare le nombre de son unité dans « %s »', (figure, figureParts) => {
    expect(splitFigure(figure)).toEqual(figureParts)
  })

  test('ne trouve rien à animer dans un texte sans nombre', () => {
    const textWithoutNumber = 'Page un'

    expect(splitFigure(textWithoutNumber)).toBeNull()
  })
})

describe('formatFigure', () => {
  test('réécrit le nombre à la française avec ses décimales', () => {
    const figureParts = { prefix: '', amount: 0.631, decimals: 2, suffix: ' %' }

    expect(formatFigure(figureParts, 0.3)).toBe('0,30 %')
  })

  test('arrondit à l’entier quand le chiffre n’a pas de décimale', () => {
    const figureParts = { prefix: '', amount: 72, decimals: 0, suffix: ' %' }

    expect(formatFigure(figureParts, 41.6)).toBe('42 %')
  })
})
