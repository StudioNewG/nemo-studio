import { describe, expect, test } from 'vitest'

import { formatPhone, normalizePhone } from '@/logic/contact/phone/phone'

describe('normalizePhone', () => {
  test.each([
    ['06 12 34 56 78', '0612345678'],
    ['06.12.34.56.78', '0612345678'],
    ['06-12-34-56-78', '0612345678'],
    [' 0612345678 ', '0612345678'],
  ])('ne garde que les chiffres de « %s »', (typedPhone, normalizedPhone) => {
    expect(normalizePhone(typedPhone)).toBe(normalizedPhone)
  })
})

describe('formatPhone', () => {
  test('groupe un numéro à 10 chiffres par paires', () => {
    const normalizedPhone = '0612345678'

    expect(formatPhone(normalizedPhone)).toBe('06 12 34 56 78')
  })
})
