import { expect, test, type APIRequestContext } from '@playwright/test'

// Une page ajoutée au prérendu s'ajoute ici (seo.md).
const pages = [
  { path: '/', heading: 'On prend le temps de comprendre votre commerce.' },
  { path: '/sites-web', heading: 'Vos clients vous cherchent déjà. Faites qu’ils vous trouvent.' },
  { path: '/services-ia', heading: 'Reprenez du temps sur vos journées, sans perdre la main.' },
  { path: '/mentions-legales', heading: 'Mentions légales' },
]

async function rawPage(request: APIRequestContext, path: string) {
  const response = await request.get(path)
  const html = await response.text()
  const head = html.split('</head>')[0] ?? ''
  const attribute = (pattern: RegExp) => head.match(pattern)?.[1]

  return {
    status: response.status(),
    html,
    lang: html.match(/<html lang="([^"]+)"/)?.[1],
    titles: head.match(/<title>[^<]*<\/title>/g) ?? [],
    description: attribute(/<meta name="description" content="([^"]*)"/),
    canonical: attribute(/<link rel="canonical" href="([^"]*)"/),
    isNoindex: /<meta [^>]*name="robots" content="noindex"/.test(head),
    ogImage: attribute(/<meta property="og:image" content="([^"]*)"/),
    headings: html.match(/<h1[\s>]/g) ?? [],
    jsonLd: [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(
      (match) => match[1] ?? '',
    ),
  }
}

async function sitemapPaths(request: APIRequestContext) {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  return [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => new URL(match[1] ?? '').pathname,
  )
}

test.describe('Référencement', () => {
  for (const { path, heading } of pages) {
    test(`${path} arrive en HTML complet et juste, sans JavaScript`, async ({ request }) => {
      const page = await rawPage(request, path)
      const listedPaths = await sitemapPaths(request)

      expect(page.status).toBe(200)
      expect(page.lang).toBe('fr')
      expect(page.titles).toHaveLength(1)
      expect(page.description?.length).toBeGreaterThan(0)
      expect(page.description?.length).toBeLessThanOrEqual(155)
      expect(page.headings).toHaveLength(1)
      expect(page.html).toContain(heading)
      for (const jsonLd of page.jsonLd) expect(() => JSON.parse(jsonLd)).not.toThrow()
      if (page.isNoindex) {
        expect(page.canonical).toBeUndefined()
        expect(listedPaths).not.toContain(path)
      } else {
        expect(page.canonical).toMatch(/^https:\/\//)
        expect(new URL(page.canonical ?? '').pathname).toBe(path)
        expect(listedPaths).toContain(path)
      }
      if (page.ogImage) {
        expect((await request.get(new URL(page.ogImage).pathname)).status()).toBe(200)
      }
    })

    test(`${path} est reprise par le navigateur sans erreur`, async ({ page }) => {
      const errors: string[] = []
      page.on('pageerror', (error) => errors.push(error.message))
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text())
      })

      await page.goto(path)
      await page.waitForLoadState('networkidle')

      expect(errors).toEqual([])
      await expect(page.locator('title')).toHaveCount(1)
      await expect(page.locator('h1')).toHaveCount(1)
    })
  }

  test('chaque adresse du sitemap répond, se déclare canonique et reste indexable', async ({
    request,
  }) => {
    for (const path of await sitemapPaths(request)) {
      const page = await rawPage(request, path)

      expect(page.status).toBe(200)
      expect(page.isNoindex).toBe(false)
      expect(new URL(page.canonical ?? 'https://x').pathname).toBe(path)
    }
  })

  test('robots.txt ouvre le site et annonce le sitemap', async ({ request }) => {
    const robots = await (await request.get('/robots.txt')).text()

    expect(robots).toContain('Allow: /')
    expect(robots).toMatch(/^Sitemap: https:\/\/[^\s]+\/sitemap\.xml$/m)
  })

  test('llms.txt présente le site', async ({ request }) => {
    const llms = await (await request.get('/llms.txt')).text()

    expect(llms).toMatch(/^# Nemo Studio\n\n> .+/)
  })

  test('une adresse inconnue répond 404 avec la page introuvable', async ({ page }) => {
    const response = await page.goto('/adresse-inconnue')

    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1, name: 'Page introuvable' })).toBeVisible()
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
  })
})
