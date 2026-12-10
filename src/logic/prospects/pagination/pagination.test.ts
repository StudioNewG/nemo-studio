import { describe, expect, test } from 'vitest'

import { paginate } from '@/logic/prospects/pagination/pagination'

const sixtyRows = Array.from({ length: 60 }, (_, index) => index + 1)

describe('paginate', () => {
  test('découpe la liste en pages de 25', () => {
    const secondPage = paginate(sixtyRows, 2)

    expect(secondPage).toMatchObject({ page: 2, pageCount: 3, first: 26, last: 50 })
    expect(secondPage.items).toHaveLength(25)
  })

  test('ramène sur la dernière page quand la liste a rétréci', () => {
    expect(paginate(sixtyRows.slice(0, 30), 3)).toMatchObject({ page: 2, first: 26, last: 30 })
  })

  test('montre tout sur une seule page quand on choisit tout afficher', () => {
    const everyRow = paginate(sixtyRows, 'all')

    expect(everyRow).toMatchObject({ page: 1, pageCount: 1, first: 1, last: 60 })
    expect(everyRow.items).toHaveLength(60)
  })

  test('annonce 0 sur 0 pour une liste vide', () => {
    expect(paginate([], 1)).toMatchObject({ page: 1, pageCount: 1, first: 0, last: 0 })
  })
})
