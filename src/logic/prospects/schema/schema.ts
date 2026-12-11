import { z } from 'zod'

export const prospectFormSchema = z.object({
  business_name: z.string().trim().min(1).max(160),
  phone: z
    .string()
    .trim()
    .max(40)
    .transform((value) => value || null),
  email: z.union([z.literal(''), z.email()]).transform((value) => value || null),
  status: z.enum(['to_contact', 'contacted', 'client']),
  score: z
    .string()
    .trim()
    .transform((value) => (value === '' ? null : Number(value)))
    .pipe(z.number().int().min(0).max(100).nullable()),
})

export type ProspectFormInput = z.input<typeof prospectFormSchema>
export type ProspectFormValues = z.output<typeof prospectFormSchema>
