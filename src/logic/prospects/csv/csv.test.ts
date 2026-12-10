import { describe, expect, test } from 'vitest'

import { parseCsv } from '@/logic/prospects/csv/csv'

describe('parseCsv', () => {
  test('lit des lignes séparées par des virgules', () => {
    expect(parseCsv('Restaurant,Score\nBokko,92\n')).toEqual([
      ['Restaurant', 'Score'],
      ['Bokko', '92'],
    ])
  })

  test('reconnaît le point-virgule d’un export Excel français', () => {
    expect(parseCsv('Restaurant;Adresse\nBokko;11 place du Commerce, 75015')).toEqual([
      ['Restaurant', 'Adresse'],
      ['Bokko', '11 place du Commerce, 75015'],
    ])
  })

  test('garde les virgules, guillemets et retours à la ligne entre guillemets', () => {
    const csvWithQuotes = 'Nom,Note\n"Juji-ya, bento","Il a dit ""oui""\nhier"'

    expect(parseCsv(csvWithQuotes)).toEqual([
      ['Nom', 'Note'],
      ['Juji-ya, bento', 'Il a dit "oui"\nhier'],
    ])
  })

  test('ignore le BOM, les fins de ligne Windows et les lignes vides', () => {
    expect(parseCsv('﻿Nom,Ville\r\nBokko,Paris\r\n\r\n')).toEqual([
      ['Nom', 'Ville'],
      ['Bokko', 'Paris'],
    ])
  })
})
