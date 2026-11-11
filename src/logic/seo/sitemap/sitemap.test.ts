import { describe, expect, test } from 'vitest'

import { buildSitemap } from '@/logic/seo/sitemap/sitemap'

describe('buildSitemap', () => {
  test("liste l'adresse canonique de chaque page, sans date de modification", () => {
    const indexablePaths = ['/', '/automatisation']

    expect(buildSitemap('https://exemple.fr', indexablePaths)).toBe(
      [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        '  <url><loc>https://exemple.fr/</loc></url>',
        '  <url><loc>https://exemple.fr/automatisation</loc></url>',
        '</urlset>',
        '',
      ].join('\n'),
    )
  })

  test('reste un sitemap valide quand aucune page n’est indexable', () => {
    const noIndexablePath: string[] = []

    expect(buildSitemap('https://exemple.fr', noIndexablePath)).toBe(
      [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        '</urlset>',
        '',
      ].join('\n'),
    )
  })
})
