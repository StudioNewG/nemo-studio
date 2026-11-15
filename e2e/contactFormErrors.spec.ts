import { expect, test } from '@playwright/test'

import { answerContactApi, fillContactForm } from './contactForm.js'

test.describe('Erreurs du formulaire', () => {
  test('signale les champs fautifs, puis l’échec du serveur sans perdre la saisie', async ({
    page,
  }) => {
    await page.goto('/sites-web#contact')
    const form = page.locator('#contact form')

    await form.getByRole('button', { name: 'Envoyer ma demande' }).click()
    await expect(
      form.getByText('Indiquez votre nom pour que nous sachions à qui parler.'),
    ).toBeVisible()
    await expect(form.getByLabel('Votre nom')).toBeFocused()

    await fillContactForm(page, { name: 'Lucien Martin', phone: '06 12 34' })
    await form.getByLabel('Votre projet').focus()
    await expect(
      form.getByText('Ce numéro semble incomplet. Il doit compter 10 chiffres.'),
    ).toBeVisible()

    const failingApi = answerContactApi(page, 500)
    await failingApi.ready
    await form.getByLabel('Téléphone').fill('06 12 34 56 78')
    await form.getByRole('button', { name: 'Envoyer ma demande' }).click()

    await expect(form.getByRole('alert')).toContainText('L’envoi n’a pas abouti')
    await expect(form.getByLabel('Votre nom')).toHaveValue('Lucien Martin')
    await expect(form.getByLabel('Votre projet')).toHaveValue(
      'Un site simple avec ma carte et mes horaires.',
    )

    await page.unroute('**/api/contact')
    const workingApi = answerContactApi(page, 200)
    await workingApi.ready
    await form.getByRole('button', { name: 'Envoyer ma demande' }).click()

    await expect(
      page.getByRole('heading', { name: 'Merci Lucien, votre demande est bien partie' }),
    ).toBeVisible()
  })

  test('renvoie vers le téléphone quand la limite d’envois est atteinte', async ({ page }) => {
    const limitedApi = answerContactApi(page, 429)
    await limitedApi.ready
    await page.goto('/sites-web#contact')

    await fillContactForm(page, { name: 'Lucien Martin', phone: '06 12 34 56 78' })
    await page.getByRole('button', { name: 'Envoyer ma demande' }).click()

    await expect(page.locator('#contact form').getByRole('alert')).toContainText(
      'Vous nous avez déjà envoyé plusieurs demandes.',
    )
  })
})
