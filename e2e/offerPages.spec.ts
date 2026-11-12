import { expect, test, type Page } from '@playwright/test'

import { answerContactApi, fillContactForm } from './contactForm.js'

async function openHeaderLink(page: Page, isMobile: boolean, name: string) {
  if (isMobile) {
    await page.getByRole('button', { name: 'Ouvrir le menu' }).click()
    await page.getByRole('dialog').getByRole('link', { name }).click()
  } else {
    await page.getByRole('banner').getByRole('link', { name }).click()
  }
}

test.describe('Pages d’offre', () => {
  test('de la carte Sites web de la Home à une demande envoyée avec l’offre sites', async ({
    page,
  }) => {
    const api = answerContactApi(page, 200)
    await api.ready
    await page.goto('/')

    await page.getByRole('link', { name: 'Découvrir nos sites web' }).click()
    await expect(page).toHaveURL(/\/sites-web$/)
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Vos clients vous cherchent déjà. Faites qu’ils vous trouvent.',
      }),
    ).toBeVisible()

    await page.getByRole('main').getByRole('link', { name: 'Parlons de votre projet' }).click()
    await expect(page).toHaveURL(/\/sites-web#contact$/)
    await fillContactForm(page, { name: 'Lucien Martin', phone: '06 12 34 56 78' })
    await page.getByRole('button', { name: 'Envoyer ma demande' }).click()

    await expect(
      page.getByRole('heading', { name: 'Merci Lucien, votre demande est bien partie' }),
    ).toBeVisible()
    expect(api.requests).toEqual([expect.objectContaining({ offer: 'sites' })])
  })

  test('de la carte Services IA de la Home à une demande envoyée avec l’offre IA', async ({
    page,
  }) => {
    const api = answerContactApi(page, 200)
    await api.ready
    await page.goto('/')

    await page.getByRole('link', { name: 'Découvrir nos services IA' }).click()
    await expect(page).toHaveURL(/\/services-ia$/)
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Reprenez du temps sur vos journées, sans perdre la main.',
      }),
    ).toBeVisible()

    await page.getByRole('link', { name: 'Parlons de vos journées' }).click()
    await expect(page).toHaveURL(/\/services-ia#contact$/)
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

  test('le lien Services IA du header est marqué comme page courante', async ({
    page,
    viewport,
  }) => {
    test.skip((viewport?.width ?? 0) < 1024, 'Liens du header propres au desktop')
    await page.goto('/')

    await page.getByRole('banner').getByRole('link', { name: 'Services IA' }).click()

    await expect(page).toHaveURL(/\/services-ia$/)
    await expect(
      page.getByRole('banner').getByRole('link', { name: 'Services IA' }),
    ).toHaveAttribute('aria-current', 'page')
  })

  test('« Parlons de votre projet » mène au formulaire de la page en cours', async ({
    page,
    viewport,
  }) => {
    await page.goto('/services-ia')

    await openHeaderLink(page, (viewport?.width ?? 0) < 1024, 'Parlons de votre projet')

    await expect(page).toHaveURL(/\/services-ia#contact$/)
    await expect(page.getByLabel('Nom de votre entreprise')).toBeVisible()
  })
})
