import { describe, expect, test } from 'vitest'

import { buildRobotsTxt } from '@/logic/seo/robots/robots'

describe('buildRobotsTxt', () => {
  test('ouvre le site et annonce le sitemap du domaine', () => {
    const siteUrl = 'https://exemple.fr'

    expect(buildRobotsTxt(siteUrl)).toBe(
      'User-agent: *\nAllow: /\n\nSitemap: https://exemple.fr/sitemap.xml\n',
    )
  })
})
