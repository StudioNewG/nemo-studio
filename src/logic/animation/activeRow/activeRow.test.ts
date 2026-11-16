import { describe, expect, test } from 'vitest'

import { activeRow } from '@/logic/animation/activeRow/activeRow'

const lineY = 600

describe('activeRow', () => {
  test('désigne la dernière ligne dont le haut a passé la ligne de balayage', () => {
    const rowTops = [-400, 200, 900, 1600]

    expect(activeRow(rowTops, lineY)).toBe(1)
  })

  test('reste sur la première ligne tant qu’aucune n’a passé la ligne', () => {
    const rowTopsBelowLine = [700, 1400]

    expect(activeRow(rowTopsBelowLine, lineY)).toBe(0)
  })
})
