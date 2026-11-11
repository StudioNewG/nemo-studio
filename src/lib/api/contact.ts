import type { ContactErrorCode, ContactRequest } from '@/types/apiContract'

export class ContactRequestError extends Error {
  readonly code: ContactErrorCode | undefined

  constructor(code: ContactErrorCode | undefined) {
    super(`POST /api/contact a échoué : ${code ?? 'réponse inattendue'}`)
    this.name = 'ContactRequestError'
    this.code = code
  }
}

export async function sendContactRequest(request: ContactRequest): Promise<void> {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  })
  if (response.ok) return

  const body: unknown = await response.json().catch(() => null)
  const code =
    typeof body === 'object' && body !== null && 'error' in body
      ? (body.error as ContactErrorCode)
      : undefined
  throw new ContactRequestError(code)
}
