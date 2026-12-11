import { describe, expect, test } from 'vitest'

import { sortProspects } from '@/logic/prospects/sort/sort'
import type { Prospect } from '@/types/apiContract'

function prospect(business_name: string, score: number | null): Prospect {
  return {
    id: business_name,
    business_name,
    phone: null,
    email: null,
    status: 'to_contact',
    address: null,
    web_need: null,
    pitch_reason: null,
    approach: null,
    score,
    assignee_ids: [],
    created_at: '2026-12-01T10:00:00Z',
  }
}

const bokko = prospect('Bokko', 40)
const crispy = prospect('Crispy Corner', null)
const marceau = prospect('Marceau', 85)
const trigo = prospect('Trigo', 40)
const prospectsByName = [bokko, crispy, marceau, trigo]

describe('sortProspects', () => {
  test('garde l’ordre alphabétique reçu quand le tri est par nom', () => {
    expect(sortProspects(prospectsByName, 'name')).toEqual(prospectsByName)
  })

  test('met le meilleur score en tête et les prospects sans score à la fin', () => {
    expect(sortProspects(prospectsByName, 'score')).toEqual([marceau, bokko, trigo, crispy])
  })

  test('ne modifie pas la liste reçue', () => {
    const originalProspects = [...prospectsByName]

    sortProspects(prospectsByName, 'score')

    expect(prospectsByName).toEqual(originalProspects)
  })
})
