import { describe, expect, test } from 'vitest'

import { googleSearchUrl } from '@/logic/prospects/googleSearch/googleSearch'

describe('googleSearchUrl', () => {
  test('cherche le nom et le téléphone quand le prospect en a un', () => {
    const prospect = { business_name: 'Chào Bà', phone: '01 45 32 84 23' }

    expect(googleSearchUrl(prospect)).toBe(
      'https://www.google.com/search?q=Ch%C3%A0o+B%C3%A0+01+45+32+84+23',
    )
  })

  test('cherche le nom seul quand le prospect n’a pas de téléphone', () => {
    const prospectWithoutPhone = { business_name: 'Trigo', phone: null }

    expect(googleSearchUrl(prospectWithoutPhone)).toBe('https://www.google.com/search?q=Trigo')
  })
})
