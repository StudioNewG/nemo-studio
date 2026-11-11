import { describe, expect, test } from 'vitest'

import { formatPhone, normalizePhone } from '@/logic/contact/phone/phone'

describe('normalizePhone', () => {
  test.each([
    ['06 12 34 56 78', '0612345678'],
    ['06.12.34.56.78', '0612345678'],
    ['06-12-34-56-78', '0612345678'],
    [' 0612345678 ', '0612345678'],
    ['+33 6 12 34 56 78', '0612345678'],
    ['+33612345678', '0612345678'],
    ['0033 6 12 34 56 78', '0612345678'],
  ])('ramène « %s » à 10 chiffres', (typedPhone, normalizedPhone) => {
    expect(normalizePhone(typedPhone)).toBe(normalizedPhone)
  })
})

describe('formatPhone', () => {
  test('groupe un numéro à 10 chiffres par paires', () => {
    const normalizedPhone = '0612345678'

    expect(formatPhone(normalizedPhone)).toBe('06 12 34 56 78')
  })
})
