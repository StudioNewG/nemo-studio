import { describe, expect, test } from 'vitest'

import {
  buildFaqPageJsonLd,
  buildOrganizationJsonLd,
  serializeJsonLd,
} from '@/logic/seo/jsonLd/jsonLd'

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

describe('buildFaqPageJsonLd', () => {
  test('reprend chaque question affichée avec sa réponse', () => {
    const questions = [
      { question: 'Combien ça coûte ?', answer: 'Un devis clair après notre échange.' },
      { question: 'Le référencement est-il inclus ?', answer: 'Oui, sur chaque site.' },
    ]

    expect(buildFaqPageJsonLd(questions)).toEqual({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Combien ça coûte ?',
          acceptedAnswer: { '@type': 'Answer', text: 'Un devis clair après notre échange.' },
        },
        {
          '@type': 'Question',
          name: 'Le référencement est-il inclus ?',
          acceptedAnswer: { '@type': 'Answer', text: 'Oui, sur chaque site.' },
        },
      ],
    })
  })
})
