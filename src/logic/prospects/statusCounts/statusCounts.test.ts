import { describe, expect, test } from 'vitest'

import { statusCounts } from '@/logic/prospects/statusCounts/statusCounts'
import type { ProspectStatus } from '@/types/apiContract'

describe('statusCounts', () => {
  test('compte les prospects de chaque statut, et le total', () => {
    const prospects: { status: ProspectStatus }[] = [
      { status: 'to_contact' },
      { status: 'to_contact' },
      { status: 'client' },
    ]

    expect(statusCounts(prospects)).toEqual({ all: 3, to_contact: 2, contacted: 0, client: 1 })
  })
})
