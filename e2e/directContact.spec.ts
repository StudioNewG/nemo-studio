import { expect, test } from '@playwright/test'

test.describe('Contact direct', () => {
  test('la section Contact propose d’appeler et d’écrire sur WhatsApp', async ({ page }) => {
    await page.goto('/sites-web')

    const contactSection = page.locator('#contact')
    const callLink = contactSection.getByRole('link', { name: 'Appeler' })
    const whatsappLink = contactSection.getByRole('link', { name: 'WhatsApp' })

    await expect(callLink).toHaveAttribute('href', /^tel:\+33\d{9}$/)
    await expect(whatsappLink).toHaveAttribute('href', /^https:\/\/wa\.me\/33\d{9}$/)
    await expect(whatsappLink).toHaveAttribute('target', '_blank')
  })

  test('le menu mobile propose d’appeler', async ({ page, viewport }) => {
    test.skip((viewport?.width ?? 0) >= 1024, 'Menu propre au mobile')
    await page.goto('/sites-web')

    await page.getByRole('button', { name: 'Ouvrir le menu' }).click()

    await expect(page.getByRole('dialog').getByRole('link', { name: 'Appeler' })).toHaveAttribute(
      'href',
      /^tel:\+33\d{9}$/,
    )
  })
})
