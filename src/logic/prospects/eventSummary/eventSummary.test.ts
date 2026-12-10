import { describe, expect, test } from 'vitest'

import { eventChanges, eventDateLabel } from '@/logic/prospects/eventSummary/eventSummary'
import type { ProspectEvent } from '@/types/apiContract'

const statusAndPhoneUpdate: ProspectEvent = {
  id: 1,
  prospect_id: 'p1',
  business_name: 'Bokko',
  actor_email: 'nico@nemo.fr',
  action: 'updated',
  changes: {
    status: { from: 'to_contact', to: 'contacted' },
    phone: { from: null, to: '01 23 45 67 89' },
  },
  created_at: '2026-12-10T10:15:00Z',
}

describe('eventChanges', () => {
  test('liste les champs modifiés dans l’ordre du tableau', () => {
    expect(eventChanges(statusAndPhoneUpdate)).toEqual([
      { field: 'phone', from: null, to: '01 23 45 67 89' },
      { field: 'status', from: 'to_contact', to: 'contacted' },
    ])
  })
})

describe('eventDateLabel', () => {
  const now = new Date('2026-12-10T16:00:00Z')

  test('dit « Aujourd’hui » avec l’heure de Paris', () => {
    expect(eventDateLabel('2026-12-10T10:15:00Z', now)).toBe('Aujourd’hui, 11:15')
  })

  test('dit « Hier » pour la veille', () => {
    expect(eventDateLabel('2026-12-09T22:30:00Z', now)).toBe('Hier, 23:30')
  })

  test('donne le jour et le mois au-delà, et l’année si elle diffère', () => {
    expect(eventDateLabel('2026-12-02T08:05:00Z', now)).toBe('2 déc., 09:05')
    expect(eventDateLabel('2025-11-20T08:05:00Z', now)).toBe('20 nov. 2025, 09:05')
  })
})
