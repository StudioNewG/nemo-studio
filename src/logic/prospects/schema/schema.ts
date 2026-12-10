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
})

export type ProspectFormInput = z.input<typeof prospectFormSchema>
export type ProspectFormValues = z.output<typeof prospectFormSchema>
