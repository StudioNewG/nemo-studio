import { afterEach, describe, expect, test, vi } from 'vitest'

import { ContactRequestError, sendContactRequest } from '@/lib/api/contact'
import type { ContactRequest } from '@/types/apiContract'

const request: ContactRequest = {
  name: 'Lucien Martin',
  business: '',
  phone: '0612345678',
  email: '',
  message: '',
  offer: 'sites',
  website: '',
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('sendContactRequest', () => {
  test('rejette avec le code d’erreur du contrat renvoyé par le serveur', async () => {
    vi.stubGlobal('fetch', async () => Response.json({ error: 'RATE_LIMITED' }, { status: 429 }))

    const sending = sendContactRequest(request)

    await expect(sending).rejects.toEqual(new ContactRequestError('RATE_LIMITED'))
  })

  test('rejette sans code quand la réponse d’erreur n’est pas du JSON', async () => {
    vi.stubGlobal('fetch', async () => new Response('Bad Gateway', { status: 502 }))

    const sending = sendContactRequest(request)

    await expect(sending).rejects.toEqual(new ContactRequestError(undefined))
  })

  test('se résout quand le serveur accepte la demande', async () => {
    vi.stubGlobal('fetch', async () => Response.json({ ok: true }))

    const sending = sendContactRequest(request)

    await expect(sending).resolves.toBeUndefined()
  })
})
