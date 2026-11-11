import { expect, test } from '@playwright/test'

import { answerContactApi, fillContactForm } from './contactForm.js'

test.describe('Offre automatisation', () => {
  test('du bandeau de la Home à une demande envoyée avec l’offre automatisation', async ({
    page,
  }) => {
    const api = answerContactApi(page, 200)
    await api.ready
    await page.goto('/')

    await page.getByRole('link', { name: 'Découvrir l’automatisation' }).click()
    await expect(page).toHaveURL(/\/automatisation$/)
    await expect(
      page.getByRole('heading', { level: 1, name: 'Récupérez les heures perdues chaque semaine.' }),
    ).toBeVisible()

    await page.getByRole('link', { name: 'Demander un diagnostic' }).click()
    await expect(page).toHaveURL(/\/automatisation#contact$/)
    await fillContactForm(page, {
      name: 'Lucien Martin',
      phone: '06 12 34 56 78',
      businessLabel: 'Nom de votre entreprise',
    })
    await page.getByRole('button', { name: 'Envoyer ma demande' }).click()

    await expect(
      page.getByRole('heading', { name: 'Merci Lucien, votre demande est bien partie' }),
    ).toBeVisible()
    expect(api.requests).toEqual([expect.objectContaining({ offer: 'automatisation' })])
  })

  test('le lien Automatisation du header est marqué comme page courante', async ({
    page,
    viewport,
  }) => {
    test.skip((viewport?.width ?? 0) < 1024, 'Liens du header propres au desktop')
    await page.goto('/')

    await page.getByRole('banner').getByRole('link', { name: 'Automatisation' }).click()

    await expect(page).toHaveURL(/\/automatisation$/)
    await expect(
      page.getByRole('banner').getByRole('link', { name: 'Automatisation' }),
    ).toHaveAttribute('aria-current', 'page')
  })

  test('« Demander un devis » mène au formulaire de la page Automatisation', async ({
    page,
    viewport,
  }) => {
    await page.goto('/automatisation')

    if ((viewport?.width ?? 0) < 1024) {
      await page.getByRole('button', { name: 'Ouvrir le menu' }).click()
      await page.getByRole('dialog').getByRole('link', { name: 'Demander un devis' }).click()
    } else {
      await page.getByRole('banner').getByRole('link', { name: 'Demander un devis' }).click()
    }

    await expect(page).toHaveURL(/\/automatisation#contact$/)
    await expect(page.getByLabel('Nom de votre entreprise')).toBeVisible()
  })
})
