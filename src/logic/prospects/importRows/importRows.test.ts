import { describe, expect, test } from 'vitest'

import { buildImport, guessMapping } from '@/logic/prospects/importRows/importRows'

describe('guessMapping', () => {
  test('reconnaît les colonnes du tableau Olive Chicken', () => {
    const headers = ['Restaurant', 'Adresse', 'Liens', 'Score /100', 'Type', 'CA (€)', 'Statut']

    expect(guessMapping(headers)).toEqual([
      'business_name',
      'address',
      'links',
      'score',
      'activity',
      'revenue',
      'status',
    ])
  })

  test('laisse de côté les parts du score comme « Notoriété /30 »', () => {
    expect(guessMapping(['Avis en ligne (≈)', 'Notoriété /30'])).toEqual(['reputation', null])
  })

  test('ne range pas deux colonnes dans le même champ', () => {
    expect(guessMapping(['Nom', 'Restaurant'])).toEqual(['business_name', null])
  })

  test('ignore une colonne inconnue', () => {
    expect(guessMapping(['Couleur préférée'])).toEqual([null])
  })
})

describe('buildImport', () => {
  const mapping = guessMapping([
    'Restaurant',
    'Adresse',
    'Score /100',
    'CA (€)',
    'SIREN',
    'Statut',
    'Liens',
  ])

  test('convertit les nombres, le statut, le SIREN et les liens', () => {
    const rows = [
      [
        'Song Heng',
        '3 rue Volta, 75003',
        '76',
        '267 866',
        "'484578976",
        'RDV',
        'https://www.google.com/maps/search/?api=1&query=Song · https://annuaire-entreprises.data.gouv.fr/entreprise/484578976',
      ],
    ]

    expect(buildImport(rows, mapping, 'Olive Chicken', []).prospects).toEqual([
      {
        business_name: 'Song Heng',
        address: '3 rue Volta, 75003',
        postal_code: '75003',
        city: 'Paris 3e',
        score: 76,
        revenue: 267866,
        siren: '484578976',
        status: 'meeting',
        maps_url: 'https://www.google.com/maps/search/?api=1&query=Song',
        registry_url: 'https://annuaire-entreprises.data.gouv.fr/entreprise/484578976',
        profile: 'Olive Chicken',
      },
    ])
  })

  test('écarte un prospect déjà présent avec le même nom et le même code postal', () => {
    const rows = [
      ['Bokko', '11 place du Commerce, 75015', '', '', '', '', ''],
      ['Jantchi', '6 rue Thérèse, 75001', '', '', '', '', ''],
    ]
    const existing = [{ business_name: 'BOKKO', postal_code: '75015' }]

    const importPreview = buildImport(rows, mapping, '', existing)

    expect(importPreview.prospects.map((prospect) => prospect.business_name)).toEqual(['Jantchi'])
    expect(importPreview.duplicateCount).toBe(1)
  })

  test('écarte un doublon à l’intérieur du fichier et une ligne sans nom', () => {
    const rows = [
      ['Bokko', '75015', '', '', '', '', ''],
      ['Bokko', '75015', '', '', '', '', ''],
      ['', 'Adresse seule', '', '', '', '', ''],
    ]

    const importPreview = buildImport(rows, mapping, '', [])

    expect(importPreview.prospects).toHaveLength(1)
    expect(importPreview.duplicateCount).toBe(1)
  })
})
