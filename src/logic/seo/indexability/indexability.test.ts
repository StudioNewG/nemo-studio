import { describe, expect, test } from 'vitest'

import { isIndexable } from '@/logic/seo/indexability/indexability'

describe('isIndexable', () => {
  test('laisse hors des moteurs une page dont des données restent à confirmer', () => {
    const pageWithProvisionalPhone = { pendingConfirmations: ['Numéro de téléphone'] }

    expect(isIndexable(pageWithProvisionalPhone)).toBe(false)
  })

  test('ouvre aux moteurs une page dont toutes les données sont confirmées', () => {
    const confirmedPage = { pendingConfirmations: [] }

    expect(isIndexable(confirmedPage)).toBe(true)
  })

  test('laisse toujours hors des moteurs une page privée', () => {
    const privatePage = { pendingConfirmations: [], isPrivate: true }

    expect(isIndexable(privatePage)).toBe(false)
  })
})
