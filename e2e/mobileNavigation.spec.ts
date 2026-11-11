import { expect, test } from '@playwright/test'

test.describe('Navigation secondaire', () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) >= 1024, 'Menu propre au mobile')

  test('le menu mobile mène à la section choisie et se referme', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('button', { name: 'Ouvrir le menu' }).click()
    await page.getByRole('dialog').getByRole('link', { name: 'Valeurs' }).click()

    await expect(page.getByRole('dialog')).toBeHidden()
    await expect(page).toHaveURL(/\/#valeurs$/)
    await expect(
      page.getByRole('heading', { name: 'Entre entrepreneurs, on se comprend' }),
    ).toBeInViewport()
  })

  test('la croix referme le menu sans changer de page', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('button', { name: 'Ouvrir le menu' }).click()
    await page.getByRole('button', { name: 'Fermer le menu' }).click()

    await expect(page.getByRole('dialog')).toBeHidden()
    await expect(page).toHaveURL(/\/$/)
  })
})
