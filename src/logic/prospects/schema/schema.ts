import { z } from 'zod'

const optionalText = z
  .string()
  .trim()
  .max(300)
  .transform((value) => value || null)

const longText = z
  .string()
  .trim()
  .max(2000)
  .transform((value) => value || null)

export const prospectFormSchema = z.object({
  business_name: z.string().trim().min(1).max(160),
  activity: optionalText,
  city: optionalText,
  contact_name: optionalText,
  phone: optionalText,
  email: z.union([z.literal(''), z.email()]).transform((value) => value || null),
  profile: optionalText,
  owner_email: optionalText,
  status: z.enum(['to_contact', 'contacted', 'meeting', 'quote_sent', 'signed', 'not_interested']),
  pitch_reason: longText,
  approach: longText,
  to_verify: longText,
  note: longText,
})

export type ProspectFormInput = z.input<typeof prospectFormSchema>
export type ProspectFormValues = z.output<typeof prospectFormSchema>
