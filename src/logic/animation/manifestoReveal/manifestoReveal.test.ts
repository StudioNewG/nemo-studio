import { describe, expect, test } from 'vitest'

import { litWordCount } from '@/logic/animation/manifestoReveal/manifestoReveal'

const wordCount = 40

describe('litWordCount', () => {
  test('aucun mot n’est allumé avant le défilement', () => {
    const start = 0

    expect(litWordCount(start, wordCount)).toBe(0)
  })

  test('tous les mots sont allumés avant la fin de la section', () => {
    const nearEnd = 0.9

    expect(litWordCount(nearEnd, wordCount)).toBe(wordCount)
  })
})
