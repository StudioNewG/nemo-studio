import { expect, test } from '@playwright/test'

test.describe('Pages annexes', () => {
  test('du footer aux mentions légales, puis retour à l’accueil', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('contentinfo').getByRole('link', { name: 'Mentions légales' }).click()
    await expect(page).toHaveURL(/\/mentions-legales$/)
    await expect(page.getByRole('heading', { level: 1, name: 'Mentions légales' })).toBeVisible()

    await page.getByRole('link', { name: 'Retour à l’accueil' }).click()
    await expect(page).toHaveURL(/\/$/)
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'On prend le temps de comprendre votre commerce.',
      }),
    ).toBeVisible()
  })

  test('le logo ramène à l’accueil depuis les mentions légales', async ({ page }) => {
    await page.goto('/mentions-legales')

    await page.getByRole('banner').getByRole('link', { name: 'Nemo Studio, accueil' }).click()

    await expect(page).toHaveURL(/\/$/)
  })
})
