import { describe, expect, test } from 'vitest'

import { googleMapsUrl } from '@/logic/prospects/googleSearch/googleSearch'

describe('googleMapsUrl', () => {
  test('cherche le nom et l’adresse quand le prospect en a une', () => {
    const prospect = {
      business_name: 'Back to Back',
      address: '26 rue de Chabrol, 75010',
      phone: null,
    }

    expect(googleMapsUrl(prospect)).toBe(
      'https://www.google.com/maps/search/?api=1&query=Back+to+Back+26+rue+de+Chabrol%2C+75010',
    )
  })

  test('cherche le nom et le téléphone quand le prospect n’a pas d’adresse', () => {
    const prospectWithoutAddress = {
      business_name: 'Chào Bà',
      address: null,
      phone: '01 45 32 84 23',
    }

    expect(googleMapsUrl(prospectWithoutAddress)).toBe(
      'https://www.google.com/maps/search/?api=1&query=Ch%C3%A0o+B%C3%A0+01+45+32+84+23',
    )
  })

  test('cherche le nom et Paris quand le prospect n’a ni adresse ni téléphone', () => {
    const prospectWithNameOnly = { business_name: 'Trigo', address: null, phone: null }

    expect(googleMapsUrl(prospectWithNameOnly)).toBe(
      'https://www.google.com/maps/search/?api=1&query=Trigo+Paris',
    )
  })
})
