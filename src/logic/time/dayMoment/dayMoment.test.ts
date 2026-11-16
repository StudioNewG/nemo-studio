import { describe, expect, test } from 'vitest'

import { dayMoment } from '@/logic/time/dayMoment/dayMoment'

describe('dayMoment', () => {
  test.each([
    [3, 'Nuit'],
    [9, 'Matin'],
    [14, 'Journée'],
    [19, 'Soir'],
    [23, 'Nuit'],
  ])('à %i h, c’est « %s »', (hour, expectedMoment) => {
    expect(dayMoment(hour)).toBe(expectedMoment)
  })
})
