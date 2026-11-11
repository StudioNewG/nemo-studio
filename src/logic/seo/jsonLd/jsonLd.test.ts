import { describe, expect, test } from 'vitest'

import { buildOrganizationJsonLd, serializeJsonLd } from '@/logic/seo/jsonLd/jsonLd'

describe('buildOrganizationJsonLd', () => {
  test("décrit l'entreprise avec les seules données affichées par la page", () => {
    const site = { name: 'Nemo Studio', url: 'https://exemple.fr', area: 'Île-de-France' }

    expect(buildOrganizationJsonLd(site)).toEqual({
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'Nemo Studio',
      url: 'https://exemple.fr/',
      areaServed: 'Île-de-France',
    })
  })
})

describe('serializeJsonLd', () => {
  test('échappe les chevrons ouvrants pour ne pas fermer la balise script', () => {
    const dataWithClosingTag = { name: '</script><b>' }

    expect(serializeJsonLd(dataWithClosingTag)).toBe('{"name":"\\u003c/script>\\u003cb>"}')
  })
})
