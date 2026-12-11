import { describe, expect, test } from 'vitest'

import { buildImport, guessMapping } from '@/logic/prospects/importRows/importRows'

describe('guessMapping', () => {
  test('reconnaît les colonnes nom, téléphone, email et statut', () => {
    const headers = ['Restaurant', 'Téléphone', 'E-mail', 'Statut']

    expect(guessMapping(headers)).toEqual(['business_name', 'phone', 'email', 'status'])
  })

  test('ne range pas deux colonnes dans le même champ', () => {
    expect(guessMapping(['Nom', 'Restaurant'])).toEqual(['business_name', null])
  })

  test('ignore une colonne inconnue', () => {
    expect(guessMapping(['Score /100'])).toEqual([null])
  })
})

describe('buildImport', () => {
  const mapping = guessMapping(['Restaurant', 'Téléphone', 'Email', 'Statut'])

  test('lit le nom, le téléphone, l’email et le statut', () => {
    const rows = [['Song Heng', '01 42 78 31 70', 'bonjour@songheng.fr', 'Contacté']]

    expect(buildImport(rows, mapping, []).prospects).toEqual([
      {
        business_name: 'Song Heng',
        phone: '01 42 78 31 70',
        email: 'bonjour@songheng.fr',
        status: 'contacted',
        score: null,
      },
    ])
  })

  test('met « À contacter » quand le statut est vide ou inconnu', () => {
    const rows = [
      ['Bokko', '', '', ''],
      ['Trigo', '', '', 'Rendez-vous'],
    ]

    const statuses = buildImport(rows, mapping, []).prospects.map((prospect) => prospect.status)

    expect(statuses).toEqual(['to_contact', 'to_contact'])
  })

  test('laisse de côté un email mal formé', () => {
    const rows = [['Bokko', '', 'contact@', '']]

    expect(buildImport(rows, mapping, []).prospects[0]?.email).toBeNull()
  })

  test('saute une ligne sans nom de restaurant', () => {
    const rows = [['', '01 23 45 67 89', '', '']]

    expect(buildImport(rows, mapping, []).prospects).toEqual([])
  })

  test('écarte un restaurant déjà dans la liste ou en double dans le fichier', () => {
    const rows = [
      ['Urfa Dürüm', '', '', ''],
      ['Bokko', '', '', ''],
      ['BOKKO', '', '', ''],
    ]

    const importPreview = buildImport(rows, mapping, [{ business_name: 'urfa durum' }])

    expect(importPreview.prospects.map((prospect) => prospect.business_name)).toEqual(['Bokko'])
    expect(importPreview.duplicateCount).toBe(2)
  })
})
