import { describe, expect, test } from 'vitest'

import { prospectFormSchema, type ProspectFormInput } from '@/logic/prospects/schema/schema'

const filledForm: ProspectFormInput = {
  business_name: '  Chicken Avenue ',
  activity: 'Restauration rapide',
  city: 'Vincennes',
  contact_name: '',
  phone: '',
  email: '',
  profile: 'Olive Chicken',
  owner_email: 'nico@nemo.fr',
  status: 'to_contact',
  pitch_reason: 'Pas de site',
  approach: '',
  to_verify: '',
  note: '',
}

describe('prospectFormSchema', () => {
  test('nettoie les espaces et range les champs vides en null', () => {
    expect(prospectFormSchema.parse(filledForm)).toEqual({
      business_name: 'Chicken Avenue',
      activity: 'Restauration rapide',
      city: 'Vincennes',
      contact_name: null,
      phone: null,
      email: null,
      profile: 'Olive Chicken',
      owner_email: 'nico@nemo.fr',
      status: 'to_contact',
      pitch_reason: 'Pas de site',
      approach: null,
      to_verify: null,
      note: null,
    })
  })

  test('refuse un prospect sans nom de commerce', () => {
    const formWithoutName = { ...filledForm, business_name: '   ' }

    expect(prospectFormSchema.safeParse(formWithoutName).success).toBe(false)
  })

  test('refuse un email mal formé', () => {
    const formWithBadEmail = { ...filledForm, email: 'contact@' }

    expect(prospectFormSchema.safeParse(formWithBadEmail).success).toBe(false)
  })
})
