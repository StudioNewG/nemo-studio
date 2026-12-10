import { describe, expect, test } from 'vitest'

import { initialsOf } from '@/logic/prospects/initials/initials'

describe('initialsOf', () => {
  test('prend les deux premières lettres d’un prénom seul', () => {
    expect(initialsOf('nicolas')).toBe('NI')
  })

  test('prend l’initiale du prénom et du nom', () => {
    expect(initialsOf('Léa Roux')).toBe('LR')
  })
})
