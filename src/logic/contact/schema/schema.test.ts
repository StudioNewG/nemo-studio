import { describe, expect, test } from 'vitest'

import { contactFormSchema, contactRequestSchema } from '@/logic/contact/schema/schema'

const completeForm = {
  name: '  Lucien Martin ',
  business: 'Chez Lucien',
  phone: '06 12 34 56 78',
  email: 'lucien@chezlucien.fr',
  message: 'Je voudrais un site avec ma carte.',
  website: '',
}

function errorCodesOf(input: unknown) {
  const parsedForm = contactFormSchema.safeParse(input)
  return Object.fromEntries(
    (parsedForm.error?.issues ?? []).map((issue) => [issue.path[0], issue.message]),
  )
}

describe('contactFormSchema', () => {
  test('accepte un formulaire complet, nom nettoyé et téléphone réduit à ses chiffres', () => {
    const parsedForm = contactFormSchema.parse(completeForm)

    expect(parsedForm).toEqual({ ...completeForm, name: 'Lucien Martin', phone: '0612345678' })
  })

  test('accepte un formulaire réduit au nom et au téléphone', () => {
    const minimalForm = {
      name: 'Lucien',
      business: '',
      phone: '0612345678',
      email: '',
      message: '',
      website: '',
    }

    expect(contactFormSchema.safeParse(minimalForm).success).toBe(true)
  })

  test('exige le nom, même rempli d’espaces', () => {
    const formWithBlankName = { ...completeForm, name: '   ' }

    expect(errorCodesOf(formWithBlankName)).toEqual({ name: 'required' })
  })

  test('accepte un numéro saisi au format international', () => {
    const formWithInternationalPhone = { ...completeForm, phone: '+33 6 12 34 56 78' }

    expect(contactFormSchema.parse(formWithInternationalPhone).phone).toBe('0612345678')
  })

  test('exige le téléphone', () => {
    const formWithoutPhone = { ...completeForm, phone: '' }

    expect(errorCodesOf(formWithoutPhone)).toEqual({ phone: 'required' })
  })

  test.each(['06 12 34', '06 12 34 56 78 90', '6 12 34 56 78', '06 12 ab 56 78'])(
    'refuse le téléphone « %s », qui ne compte pas 10 chiffres commençant par 0',
    (incompletePhone) => {
      const formWithIncompletePhone = { ...completeForm, phone: incompletePhone }

      expect(errorCodesOf(formWithIncompletePhone)).toEqual({ phone: 'phoneIncomplete' })
    },
  )

  test('refuse un email rempli mais mal écrit', () => {
    const formWithInvalidEmail = { ...completeForm, email: 'lucien@' }

    expect(errorCodesOf(formWithInvalidEmail)).toEqual({ email: 'emailInvalid' })
  })

  test('refuse un message de plus de 1000 caractères', () => {
    const formWithLongMessage = { ...completeForm, message: 'a'.repeat(1001) }

    expect(errorCodesOf(formWithLongMessage)).toEqual({ message: 'tooLong' })
  })

  test('accepte un message de 1000 caractères tout juste', () => {
    const formWithLongestMessage = { ...completeForm, message: 'a'.repeat(1000) }

    expect(contactFormSchema.safeParse(formWithLongestMessage).success).toBe(true)
  })
})

describe('contactRequestSchema', () => {
  test('exige l’offre concernée', () => {
    const requestWithoutOffer = completeForm

    expect(contactRequestSchema.safeParse(requestWithoutOffer).success).toBe(false)
  })

  test('accepte l’offre automatisation', () => {
    const automationRequest = { ...completeForm, offer: 'automatisation' }

    expect(contactRequestSchema.parse(automationRequest).offer).toBe('automatisation')
  })
})
