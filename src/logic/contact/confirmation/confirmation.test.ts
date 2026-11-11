import { describe, expect, test } from 'vitest'

import { firstNameOf } from '@/logic/contact/confirmation/confirmation'

describe('firstNameOf', () => {
  test('garde le premier mot du nom saisi', () => {
    const fullName = 'Lucien Martin'

    expect(firstNameOf(fullName)).toBe('Lucien')
  })

  test('ignore les espaces autour du nom', () => {
    const nameWithSpaces = '  Lucien   Martin '

    expect(firstNameOf(nameWithSpaces)).toBe('Lucien')
  })
})
