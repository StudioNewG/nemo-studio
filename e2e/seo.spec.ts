import { expect, test } from '@playwright/test'

// Une page ajoutée au prérendu s'ajoute ici (seo.md).
const pages = [
  { path: '/', heading: 'Un site à votre image, pensé avec vous.' },
  { path: '/mentions-legales', heading: 'Mentions légales' },
  { path: '/automatisation', heading: 'Récupérez les heures perdues chaque semaine.' },
]

test.describe('Référencement', () => {
  for (const { path, heading } of pages) {
    test(`${path} arrive en HTML complet, sans JavaScript`, async ({ request }) => {
      const response = await request.get(path)
      const html = await response.text()

      expect(response.status()).toBe(200)
      expect(html).toMatch(/<head>[\s\S]*<title>[^<]+<\/title>[\s\S]*<\/head>/)
      expect(html).toMatch(/<meta name="description" content="[^"]+"/)
      expect(html).toMatch(/<link rel="canonical" href="https:\/\/[^"]+"/)
      expect(html).toContain(`<h1`)
      expect(html).toContain(heading)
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

  test('une adresse inconnue répond 404 avec la page introuvable', async ({ page }) => {
    const response = await page.goto('/adresse-inconnue')

    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1, name: 'Page introuvable' })).toBeVisible()
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
  })

  test('sitemap.xml, robots.txt et llms.txt sont publiés', async ({ request }) => {
    for (const file of ['/sitemap.xml', '/robots.txt', '/llms.txt']) {
      expect((await request.get(file)).status()).toBe(200)
    }
  })
})
