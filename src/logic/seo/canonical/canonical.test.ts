import { describe, expect, test } from 'vitest'

import { canonicalUrl, declaredCanonicalUrl } from '@/logic/seo/canonical/canonical'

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

describe('declaredCanonicalUrl', () => {
  test('déclare l’adresse canonique d’une page indexable', () => {
    const indexablePage = { path: '/automatisation', isIndexable: true }

    expect(declaredCanonicalUrl('https://exemple.fr', indexablePage)).toBe(
      'https://exemple.fr/automatisation',
    )
  })

  test('ne déclare aucune adresse canonique pour une page en noindex', () => {
    const noindexPage = { path: '/mentions-legales', isIndexable: false }

    expect(declaredCanonicalUrl('https://exemple.fr', noindexPage)).toBeUndefined()
  })
})
