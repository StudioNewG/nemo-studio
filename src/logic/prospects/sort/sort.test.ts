import { describe, expect, test } from 'vitest'

import { sortProspects } from '@/logic/prospects/sort/sort'
import type { Prospect } from '@/types/apiContract'

function prospect(
  business_name: string,
  score: number | null,
  address: string | null = null,
): Prospect {
  return {
    id: business_name,
    business_name,
    phone: null,
    email: null,
    status: 'to_contact',
    address,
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

  test('range par arrondissement, du 1er au 20e, les adresses sans code postal à la fin', () => {
    const chabrol = prospect('Back to Back', null, '26 rue de Chabrol, 75010')
    const commerce = prospect('Bokko', null, '11 place du Commerce, 75015')
    const louvre = prospect('Crispy Corner', null, '3 rue du Louvre, 75001')
    const unknown = prospect('Marceau', null, 'Paris')
    const noAddress = prospect('Trigo', null)
    const prospectsByAddressName = [chabrol, commerce, louvre, unknown, noAddress]

    expect(sortProspects(prospectsByAddressName, 'arrondissement')).toEqual([
      louvre,
      chabrol,
      commerce,
      unknown,
      noAddress,
    ])
  })

  test('garde l’ordre alphabétique dans un même arrondissement', () => {
    const bokko = prospect('Bokko', null, '11 place du Commerce, 75015')
    const trigo = prospect('Trigo', null, '2 rue Lecourbe 75015 Paris')

    expect(sortProspects([bokko, trigo], 'arrondissement')).toEqual([bokko, trigo])
  })

  test('range le 75116 avec le 16e arrondissement', () => {
    const passy = prospect('Passy', null, '5 rue de Passy, 75116')
    const auteuil = prospect('Auteuil', null, '40 rue d’Auteuil, 75016')
    const vaugirard = prospect('Vaugirard', null, '1 rue de Vaugirard, 75017')

    expect(sortProspects([vaugirard, passy, auteuil], 'arrondissement')).toEqual([
      passy,
      auteuil,
      vaugirard,
    ])
  })
})
