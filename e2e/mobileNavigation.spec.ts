import { expect, test } from '@playwright/test'

test.describe('Navigation secondaire', () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) >= 1024, 'Menu propre au mobile')

  test('le menu mobile mène à la page d’offre choisie et se referme', async ({ page }) => {
    await page.goto('/sites-web')

    await page.getByRole('button', { name: 'Ouvrir le menu' }).click()
    await page.getByRole('dialog').getByRole('link', { name: 'Sites web' }).click()

    await expect(page.getByRole('dialog')).toBeHidden()
    await expect(page).toHaveURL(/\/sites-web$/)
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Vos clients vous cherchent déjà. Faites qu’ils vous trouvent.',
      }),
    ).toBeInViewport()
  })

  test('la croix referme le menu sans changer de page', async ({ page }) => {
    await page.goto('/sites-web')

    await page.getByRole('button', { name: 'Ouvrir le menu' }).click()
    await page.getByRole('button', { name: 'Fermer le menu' }).click()

    await expect(page.getByRole('dialog')).toBeHidden()
    await expect(page).toHaveURL(/\/$/)
  })
})
