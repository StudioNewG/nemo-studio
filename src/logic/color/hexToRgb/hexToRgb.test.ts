import { describe, expect, test } from 'vitest'

import { hexToRgb } from '@/logic/color/hexToRgb/hexToRgb'

describe('hexToRgb', () => {
  test('rend le bleu du cheval en trois canaux entre 0 et 1', () => {
    const horseBlue = '#1735f9'

    expect(hexToRgb(horseBlue)).toEqual([0x17 / 255, 0x35 / 255, 0xf9 / 255])
  })

  test('lit la forme courte à trois chiffres', () => {
    const shortWhite = ' #fff '

    expect(hexToRgb(shortWhite)).toEqual([1, 1, 1])
  })

  test('ne rend rien pour une valeur qui n’est pas une couleur hexadécimale', () => {
    const emptyToken = ''

    expect(hexToRgb(emptyToken)).toBeNull()
  })
})
