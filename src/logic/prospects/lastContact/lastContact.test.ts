import { describe, expect, test } from 'vitest'

import { lastContactLabel } from '@/logic/prospects/lastContact/lastContact'

const now = new Date('2026-12-10T15:00:00+01:00')

describe('lastContactLabel', () => {
  test('dit « Jamais » sans échange', () => {
    expect(lastContactLabel(null, now)).toBe('Jamais')
  })

  test('dit « Aujourd’hui » pour un échange du jour', () => {
    expect(lastContactLabel('2026-12-10T08:00:00+01:00', now)).toBe('Aujourd’hui')
  })

  test('dit « Hier » pour un échange de la veille', () => {
    expect(lastContactLabel('2026-12-09T23:30:00+01:00', now)).toBe('Hier')
  })

  test('donne le jour et le mois abrégé au-delà', () => {
    expect(lastContactLabel('2026-12-08T10:00:00+01:00', now)).toBe('8 déc.')
  })

  test('ajoute l’année quand l’échange date d’une autre année', () => {
    expect(lastContactLabel('2025-11-28T10:00:00+01:00', now)).toBe('28 nov. 2025')
  })
})
