import { describe, expect, test } from 'vitest'

import { pageFileName } from '@/logic/prerender/fileName/fileName'

describe('pageFileName', () => {
  test("écrit l'accueil dans index.html", () => {
    const homePath = '/'

    expect(pageFileName(homePath)).toBe('index.html')
  })

  test('écrit une page dans un fichier à plat, au nom de son adresse', () => {
    const legalNoticePath = '/mentions-legales'

    expect(pageFileName(legalNoticePath)).toBe('mentions-legales.html')
  })
})
