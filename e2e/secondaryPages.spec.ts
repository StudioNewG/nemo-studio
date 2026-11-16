import { expect, test } from '@playwright/test'

test.describe('Pages annexes', () => {
  test('des mentions légales, le lien de retour ramène à l’accueil', async ({ page }) => {
    await page.goto('/mentions-legales')
    await expect(page.getByRole('heading', { level: 1, name: 'Mentions légales' })).toBeVisible()

    await page.getByRole('link', { name: 'Retour à l’accueil' }).click()

    await expect(page).toHaveURL(/\/$/)
    await expect(page.getByRole('heading', { level: 1, name: /imaginons/ })).toBeAttached()
  })

  test('le logo ramène à l’accueil depuis les mentions légales', async ({ page }) => {
    await page.goto('/mentions-legales')

    await page.getByRole('banner').getByRole('link', { name: 'Nemo Studio, accueil' }).click()

    await expect(page).toHaveURL(/\/$/)
  })
})
