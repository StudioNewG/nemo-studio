import { describe, expect, test, vi } from 'vitest'

import { createContactHandler } from './handler.js'

const validBody = {
  name: 'Lucien Martin',
  business: 'Chez Lucien',
  phone: '06 12 34 56 78',
  email: '',
  message: 'Un site avec ma carte.',
  offer: 'sites',
  website: '',
}

function contactRequest(body: unknown, ip = '203.0.113.7') {
  return new Request('https://exemple.fr/api/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': `${ip}, 10.0.0.1` },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

function handlerWith({ isAllowed = true, isUnderDailyLimit = true, isSent = true } = {}) {
  const deps = {
    isAllowed: vi.fn(async () => isAllowed),
    isUnderDailyLimit: vi.fn(async () => isUnderDailyLimit),
    sendEmail: vi.fn(async () => isSent),
    now: () => new Date('2026-11-11T14:04:00Z'),
  }
  return { deps, handle: createContactHandler(deps) }
}

describe('POST /api/contact', () => {
  test('envoie l’email et répond 200 pour une demande valide', async () => {
    const { deps, handle } = handlerWith()

    const response = await handle(contactRequest(validBody))

    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ ok: true })
    expect(deps.sendEmail).toHaveBeenCalledWith(
      expect.objectContaining({ subject: 'Nouvelle demande · Sites web · Lucien Martin' }),
    )
  })

  test('compte les envois par adresse IP du visiteur', async () => {
    const { deps, handle } = handlerWith()

    await handle(contactRequest(validBody, '198.51.100.4'))

    expect(deps.isAllowed).toHaveBeenCalledWith('198.51.100.4')
  })

  test('ignore sans rien envoyer une demande dont le champ leurre est rempli', async () => {
    const { deps, handle } = handlerWith()

    const response = await handle(contactRequest({ ...validBody, website: 'https://spam.example' }))

    expect(response.status).toBe(200)
    expect(deps.sendEmail).not.toHaveBeenCalled()
    expect(deps.isAllowed).not.toHaveBeenCalled()
  })

  test('refuse en 400 une demande invalide, sans rien envoyer', async () => {
    const { deps, handle } = handlerWith()

    const response = await handle(contactRequest({ ...validBody, phone: '06 12 34' }))

    expect(response.status).toBe(400)
    expect(await response.json()).toEqual({ error: 'VALIDATION_ERROR' })
    expect(deps.sendEmail).not.toHaveBeenCalled()
  })

  test('refuse en 400 un corps qui n’est pas du JSON', async () => {
    const { handle } = handlerWith()

    const response = await handle(contactRequest('pas du json'))

    expect(response.status).toBe(400)
    expect(await response.json()).toEqual({ error: 'VALIDATION_ERROR' })
  })

  test('refuse en 429 au-delà de la limite d’envois, sans rien envoyer', async () => {
    const { deps, handle } = handlerWith({ isAllowed: false })

    const response = await handle(contactRequest(validBody))

    expect(response.status).toBe(429)
    expect(await response.json()).toEqual({ error: 'RATE_LIMITED' })
    expect(deps.sendEmail).not.toHaveBeenCalled()
  })

  test('refuse en 503 au-delà du plafond quotidien du site, sans rien envoyer', async () => {
    const { deps, handle } = handlerWith({ isUnderDailyLimit: false })

    const response = await handle(contactRequest(validBody))

    expect(response.status).toBe(503)
    expect(await response.json()).toEqual({ error: 'DAILY_LIMIT_REACHED' })
    expect(deps.sendEmail).not.toHaveBeenCalled()
  })

  test('ne décompte pas du plafond quotidien un envoi déjà refusé par la limite par IP', async () => {
    const { deps, handle } = handlerWith({ isAllowed: false })

    await handle(contactRequest(validBody))

    expect(deps.isUnderDailyLimit).not.toHaveBeenCalled()
  })

  test('répond 502 quand l’email n’a pas pu partir', async () => {
    const { handle } = handlerWith({ isSent: false })

    const response = await handle(contactRequest(validBody))

    expect(response.status).toBe(502)
    expect(await response.json()).toEqual({ error: 'SEND_FAILED' })
  })

  test('répond 502 quand le compteur d’envois est injoignable', async () => {
    const { deps, handle } = handlerWith()
    deps.isAllowed.mockRejectedValueOnce(new Error('Upstash injoignable'))
    vi.spyOn(console, 'error').mockImplementationOnce(() => {})

    const response = await handle(contactRequest(validBody))

    expect(response.status).toBe(502)
    expect(await response.json()).toEqual({ error: 'SEND_FAILED' })
  })
})
