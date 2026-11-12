import { expect, test } from '@playwright/test'

import { answerContactApi, fillContactForm } from './contactForm.js'

test.describe('Parcours principal', () => {
  test('de la Home à la confirmation de la demande', async ({ page }) => {
    const api = answerContactApi(page, 200, { delayMs: 500 })
    await api.ready
    await page.goto('/')

    await page.getByRole('main').getByRole('link', { name: 'Parlons de votre projet' }).click()
    await expect(page).toHaveURL(/\/#contact$/)
    await fillContactForm(page, { name: 'Lucien Martin', phone: '06 12 34 56 78' })
    await page.getByRole('button', { name: 'Envoyer ma demande' }).click()

    await expect(page.getByRole('button', { name: 'Envoi en cours…' })).toBeVisible()
    await expect(page.getByLabel('Votre nom')).toBeDisabled()
    await expect(
      page.getByRole('heading', { name: 'Merci Lucien, votre demande est bien partie' }),
    ).toBeFocused()
    await expect(page.getByText('au 06 12 34 56 78')).toBeVisible()
    expect(api.requests).toEqual([
      expect.objectContaining({
        name: 'Lucien Martin',
        phone: '0612345678',
        offer: 'sites',
        website: '',
      }),
    ])

    await page.getByRole('button', { name: 'Envoyer une autre demande' }).click()
    await expect(page.getByLabel('Votre nom')).toHaveValue('')
  })
})
