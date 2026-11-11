import { describe, expect, test } from 'vitest'

import { canonicalUrl } from '@/logic/seo/canonical/canonical'

describe('canonicalUrl', () => {
  test("donne à l'accueil l'adresse du domaine avec sa barre finale", () => {
    const homePath = '/'

    expect(canonicalUrl('https://exemple.fr', homePath)).toBe('https://exemple.fr/')
  })

  test('donne à une page son adresse absolue, sans barre finale', () => {
    const legalNoticePath = '/mentions-legales'

    expect(canonicalUrl('https://exemple.fr', legalNoticePath)).toBe(
      'https://exemple.fr/mentions-legales',
    )
  })
})
