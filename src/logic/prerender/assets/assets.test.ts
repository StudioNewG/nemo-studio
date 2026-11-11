import { describe, expect, test } from 'vitest'

import { localAssetPaths } from '@/logic/prerender/assets/assets'

describe('localAssetPaths', () => {
  test('relève chaque fichier du site cité par la page, une seule fois', () => {
    const pageHtml =
      '<link rel="stylesheet" href="/assets/index-a1b2.css"/><img src="/assets/hero-c3d4.webp" alt="Atelier"/><img src="/assets/hero-c3d4.webp" alt="Atelier"/><script type="module" src="/assets/index-e5f6.js"></script>'

    expect(localAssetPaths(pageHtml)).toEqual([
      '/assets/index-a1b2.css',
      '/assets/hero-c3d4.webp',
      '/assets/index-e5f6.js',
    ])
  })

  test('ignore les liens vers les pages et les adresses externes', () => {
    const pageHtml =
      '<a href="/">Accueil</a><a href="/mentions-legales">Mentions légales</a><link rel="canonical" href="https://exemple.fr/"/><img src="//cdn.exemple.fr/logo.png" alt="Logo"/>'

    expect(localAssetPaths(pageHtml)).toEqual([])
  })
})
