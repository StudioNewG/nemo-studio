import type { ContactRequest } from '@/types/apiContract'

export async function sendContactRequest(request: ContactRequest): Promise<void> {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  })
  if (!response.ok) throw new Error(`POST /api/contact a répondu ${response.status}`)
}
