import { describe, expect, test } from 'vitest'

import { filterProspects } from '@/logic/prospects/filter/filter'
import type { Prospect } from '@/types/apiContract'

function prospect(overrides: Partial<Prospect>): Prospect {
  return {
    id: overrides.business_name ?? 'id',
    business_name: 'Commerce',
    activity: null,
    city: null,
    postal_code: null,
    address: null,
    contact_name: null,
    phone: null,
    email: null,
    profile: null,
    status: 'to_contact',
    owner_email: null,
    note: null,
    last_contact_at: null,
    created_at: '2026-12-01T10:00:00Z',
    score: null,
    web_presence: null,
    reputation: null,
    pitch_reason: null,
    approach: null,
    revenue: null,
    net_income: null,
    accounts_year: null,
    headcount: null,
    founded_year: null,
    siren: null,
    to_verify: null,
    maps_url: null,
    registry_url: null,
    ...overrides,
  }
}

const crispy = prospect({
  business_name: 'Crispy Corner',
  city: 'Paris 11e',
  contact_name: 'Mme Benali',
  status: 'meeting',
  owner_email: 'nico@nemo.fr',
  profile: 'Olive Chicken',
})
const marceau = prospect({
  business_name: 'Boulangerie Marceau',
  city: 'Montreuil',
  status: 'contacted',
  profile: 'Commerce de quartier',
})
const prospects = [crispy, marceau]
const noFilter = { status: 'all', ownerEmail: 'all', profile: 'all', query: '' } as const

describe('filterProspects', () => {
  test('garde tout quand aucun filtre n’est posé', () => {
    expect(filterProspects(prospects, noFilter)).toEqual(prospects)
  })

  test('garde les prospects du statut choisi', () => {
    expect(filterProspects(prospects, { ...noFilter, status: 'contacted' })).toEqual([marceau])
  })

  test('garde les prospects suivis par la personne choisie', () => {
    expect(filterProspects(prospects, { ...noFilter, ownerEmail: 'nico@nemo.fr' })).toEqual([
      crispy,
    ])
  })

  test('garde les prospects sans personne quand on filtre sur « personne »', () => {
    expect(filterProspects(prospects, { ...noFilter, ownerEmail: 'none' })).toEqual([marceau])
  })

  test('garde les prospects du profil choisi', () => {
    expect(filterProspects(prospects, { ...noFilter, profile: 'Olive Chicken' })).toEqual([crispy])
  })

  test('trouve un commerce sans tenir compte des majuscules ni des accents', () => {
    expect(filterProspects(prospects, { ...noFilter, query: 'CRISPY' })).toEqual([crispy])
  })

  test('trouve un prospect par sa ville ou son contact', () => {
    expect(filterProspects(prospects, { ...noFilter, query: 'montreuil' })).toEqual([marceau])
    expect(filterProspects(prospects, { ...noFilter, query: 'benali' })).toEqual([crispy])
  })
})
