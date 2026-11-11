import { z } from 'zod'

// Imports relatifs avec extension .js, par exception à imports-frontend.md : ce module est aussi
// lu par api/contact.ts, que Vercel compile fichier par fichier en ESM sans résoudre l'alias @/.
import type { ContactFieldErrorCode } from '../../../types/apiContract.js'
import { normalizePhone } from '../phone/phone.js'

const code = (errorCode: ContactFieldErrorCode) => ({ error: errorCode })

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, code('required')).max(120, code('tooLong')),
  business: z.string().trim().max(120, code('tooLong')),
  phone: z
    .string()
    .trim()
    .min(1, code('required'))
    .transform(normalizePhone)
    .pipe(z.string().regex(/^0\d{9}$/, code('phoneIncomplete'))),
  email: z.union([z.literal(''), z.email(code('emailInvalid'))], code('emailInvalid')),
  message: z.string().trim().max(1000, code('tooLong')),
  website: z.string(),
})

export const contactRequestSchema = contactFormSchema.extend({
  offer: z.enum(['sites', 'automatisation']),
})

export type ContactFormInput = z.input<typeof contactFormSchema>
export type ContactFormValues = z.output<typeof contactFormSchema>
