import type { Page, Route } from '@playwright/test'

export async function fillContactForm(
  page: Page,
  values: { name: string; phone: string; businessLabel?: string },
) {
  const form = page.locator('#contact form')
  await form.getByLabel('Votre nom').fill(values.name)
  await form.getByLabel(values.businessLabel ?? 'Nom de votre commerce').fill('Chez Lucien')
  await form.getByLabel('Téléphone').fill(values.phone)
  await form.getByLabel('Votre projet').fill('Un site simple avec ma carte et mes horaires.')
}

// L'API est simulée : un vrai envoi enverrait un email à chaque lancement des tests.
export function answerContactApi(page: Page, status: number, { delayMs = 0 } = {}) {
  const requests: unknown[] = []
  const handler = async (route: Route) => {
    requests.push(route.request().postDataJSON())
    await new Promise((resolve) => setTimeout(resolve, delayMs))
    await route.fulfill({
      status,
      json:
        status === 200 ? { ok: true } : { error: status === 429 ? 'RATE_LIMITED' : 'SEND_FAILED' },
    })
  }
  return { requests, ready: page.route('**/api/contact', handler) }
}
