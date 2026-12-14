import { describe, expect, test } from 'vitest'

import { filterProspects } from '@/logic/prospects/filter/filter'
import type { Prospect } from '@/types/apiContract'

function prospect(overrides: Partial<Prospect>): Prospect {
  return {
    id: overrides.business_name ?? 'id',
    business_name: 'Restaurant',
    phone: null,
    email: null,
    status: 'to_contact',
    address: null,
    web_need: null,
    pitch_reason: null,
    approach: null,
    score: null,
    assignee_ids: [],
    created_at: '2026-12-01T10:00:00Z',
    ...overrides,
  }
}

const crispy = prospect({
  business_name: 'Crispy Corner',
  phone: '01 23 45 67 89',
  status: 'client',
})
const marceau = prospect({
  business_name: 'Brasserie Marceau',
  email: 'bonjour@marceau.fr',
  status: 'contacted',
})
const prospects = [crispy, marceau]
const noFilter = { status: 'all', query: '', arrondissement: 'all' } as const

describe('filterProspects', () => {
  test('garde tout quand aucun filtre n’est posé', () => {
    expect(filterProspects(prospects, noFilter)).toEqual(prospects)
  })

  test('garde les prospects du statut choisi', () => {
    expect(filterProspects(prospects, { ...noFilter, status: 'contacted' })).toEqual([marceau])
  })

  test('trouve un restaurant sans tenir compte des majuscules ni des accents', () => {
    expect(filterProspects(prospects, { ...noFilter, query: 'CRÍSPY' })).toEqual([crispy])
  })

  test('trouve un prospect par son téléphone ou son email', () => {
    expect(filterProspects(prospects, { ...noFilter, query: '45 67' })).toEqual([crispy])
    expect(filterProspects(prospects, { ...noFilter, query: 'marceau.fr' })).toEqual([marceau])
  })

  test('garde les prospects de l’arrondissement choisi', () => {
    const chabrol = prospect({ business_name: 'Back to Back', address: '26 rue de Chabrol, 75010' })
    const louvre = prospect({ business_name: 'Bokko', address: '3 rue du Louvre, 75001' })
    const noAddress = prospect({ business_name: 'Trigo' })

    expect(
      filterProspects([chabrol, louvre, noAddress], { ...noFilter, arrondissement: 10 }),
    ).toEqual([chabrol])
  })
})
