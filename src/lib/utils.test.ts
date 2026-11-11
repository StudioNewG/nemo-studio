import { describe, expect, test } from 'vitest'

import { cn } from '@/lib/utils'

describe('cn', () => {
  test.each([
    'text-display',
    'text-display-sm',
    'text-h2',
    'text-h2-sm',
    'text-h3',
    'text-eyebrow',
  ])('garde la taille maison %s à côté d’une couleur de texte', (fontSize) => {
    expect(cn(fontSize, 'text-accent')).toBe(`${fontSize} text-accent`)
  })

  test('départage deux tailles maison au profit de la dernière', () => {
    expect(cn('text-h3', 'text-h2')).toBe('text-h2')
  })
})
