import type { ContactErrorCode } from '../../src/types/apiContract.js'
import { buildContactEmail, type ContactEmail } from '../../src/logic/contact/email/email.js'
import { contactRequestSchema } from '../../src/logic/contact/schema/schema.js'

type ContactHandlerDeps = {
  isAllowed: (ip: string) => Promise<boolean>
  isUnderDailyLimit: () => Promise<boolean>
  sendEmail: (email: ContactEmail) => Promise<boolean>
  now: () => Date
}

const errorResponse = (error: ContactErrorCode, status: number) =>
  Response.json({ error }, { status })

// Sur Vercel, x-forwarded-for est réécrit par la plateforme : sa première adresse est celle du
// visiteur, il ne peut pas la falsifier.
const clientIp = (request: Request) =>
  request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'

export function createContactHandler({
  isAllowed,
  isUnderDailyLimit,
  sendEmail,
  now,
}: ContactHandlerDeps) {
  return async function handleContact(request: Request): Promise<Response> {
    const body: unknown = await request.json().catch(() => null)

    if (typeof body === 'object' && body !== null && 'website' in body && body.website) {
      return Response.json({ ok: true })
    }

    const parsedRequest = contactRequestSchema.safeParse(body)
    if (!parsedRequest.success) return errorResponse('VALIDATION_ERROR', 400)

    try {
      if (!(await isAllowed(clientIp(request)))) return errorResponse('RATE_LIMITED', 429)
      if (!(await isUnderDailyLimit())) return errorResponse('DAILY_LIMIT_REACHED', 503)
      if (!(await sendEmail(buildContactEmail(parsedRequest.data, now())))) {
        return errorResponse('SEND_FAILED', 502)
      }
    } catch (error) {
      // Seul le type d'erreur est journalisé, jamais les données saisies par le visiteur.
      console.error('contact : envoi impossible', error instanceof Error ? error.name : error)
      return errorResponse('SEND_FAILED', 502)
    }

    return Response.json({ ok: true })
  }
}
