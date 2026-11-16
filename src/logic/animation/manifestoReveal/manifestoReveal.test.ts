import { describe, expect, test } from 'vitest'

import { letterScatter, litWordCount } from '@/logic/animation/manifestoReveal/manifestoReveal'

const wordCount = 40

describe('litWordCount', () => {
  test('aucun mot n’est allumé avant le défilement', () => {
    const start = 0

    expect(litWordCount(start, wordCount)).toBe(0)
  })

  test('tous les mots sont allumés avant la fin de la section', () => {
    const nearEnd = 0.7

    expect(litWordCount(nearEnd, wordCount)).toBe(wordCount)
  })
})

describe('letterScatter', () => {
  test('les lettres restent en place tant que le texte s’allume', () => {
    const whileReading = 0.5
    const lateLetter = 0.9

    expect(letterScatter(whileReading, lateLetter)).toBe(0)
  })

  test('chaque lettre est partie à la fin de la section', () => {
    const end = 1
    const lateLetter = 0.99

    expect(letterScatter(end, lateLetter)).toBe(1)
  })
})
