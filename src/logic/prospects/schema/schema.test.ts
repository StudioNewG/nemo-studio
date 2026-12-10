import { describe, expect, test } from 'vitest'

import { prospectFormSchema, type ProspectFormInput } from '@/logic/prospects/schema/schema'

const filledForm: ProspectFormInput = {
  business_name: '  Chicken Avenue ',
  phone: ' 01 23 45 67 89 ',
  email: '',
  status: 'to_contact',
  score: ' 72 ',
}

describe('prospectFormSchema', () => {
  test('nettoie les espaces et range les champs vides en null', () => {
    expect(prospectFormSchema.parse(filledForm)).toEqual({
      business_name: 'Chicken Avenue',
      phone: '01 23 45 67 89',
      email: null,
      status: 'to_contact',
      score: 72,
    })
  })

  test('refuse un prospect sans nom de restaurant', () => {
    const formWithoutName = { ...filledForm, business_name: '   ' }

    expect(prospectFormSchema.safeParse(formWithoutName).success).toBe(false)
  })

  test('refuse un email mal formé', () => {
    const formWithBadEmail = { ...filledForm, email: 'contact@' }

    expect(prospectFormSchema.safeParse(formWithBadEmail).success).toBe(false)
  })

  test('refuse un statut hors des trois proposés', () => {
    const formWithOldStatus = { ...filledForm, status: 'meeting' }

    expect(prospectFormSchema.safeParse(formWithOldStatus).success).toBe(false)
  })

  test('range un score vide en null', () => {
    const formWithoutScore = { ...filledForm, score: '' }

    expect(prospectFormSchema.parse(formWithoutScore).score).toBeNull()
  })

  test.each(['101', '-1', '7.5', 'beaucoup'])('refuse le score %s', (score) => {
    const formWithBadScore = { ...filledForm, score }

    expect(prospectFormSchema.safeParse(formWithBadScore).success).toBe(false)
  })
})
