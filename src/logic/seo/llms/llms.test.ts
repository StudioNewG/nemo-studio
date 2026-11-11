import { describe, expect, test } from 'vitest'

import { buildLlmsTxt } from '@/logic/seo/llms/llms'

describe('buildLlmsTxt', () => {
  test('présente le site puis chaque page avec son adresse et sa description', () => {
    const site = {
      name: 'Nemo Studio',
      url: 'https://exemple.fr',
      description: 'Sites web pour commerces de proximité.',
    }
    const indexablePages = [
      { path: '/', title: 'Accueil', description: 'Nos services.' },
      { path: '/automatisation', title: 'Automatisation', description: 'Nos automatisations.' },
    ]

    expect(buildLlmsTxt(site, indexablePages)).toBe(
      [
        '# Nemo Studio',
        '',
        '> Sites web pour commerces de proximité.',
        '',
        '## Pages',
        '',
        '- [Accueil](https://exemple.fr/): Nos services.',
        '- [Automatisation](https://exemple.fr/automatisation): Nos automatisations.',
        '',
      ].join('\n'),
    )
  })

  test('ne garde que la présentation du site quand aucune page n’est indexable', () => {
    const site = {
      name: 'Nemo Studio',
      url: 'https://exemple.fr',
      description: 'Sites web pour commerces de proximité.',
    }

    expect(buildLlmsTxt(site, [])).toBe(
      '# Nemo Studio\n\n> Sites web pour commerces de proximité.\n',
    )
  })
})
