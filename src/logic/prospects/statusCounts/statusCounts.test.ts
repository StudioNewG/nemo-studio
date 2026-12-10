import { describe, expect, test } from 'vitest'

import { statusCounts } from '@/logic/prospects/statusCounts/statusCounts'
import type { ProspectStatus } from '@/types/apiContract'

describe('statusCounts', () => {
  test('compte les prospects de chaque statut, et le total', () => {
    const prospects: { status: ProspectStatus }[] = [
      { status: 'to_contact' },
      { status: 'to_contact' },
      { status: 'signed' },
    ]

    expect(statusCounts(prospects)).toEqual({
      all: 3,
      to_contact: 2,
      contacted: 0,
      meeting: 0,
      quote_sent: 0,
      signed: 1,
      not_interested: 0,
    })
  })
})
