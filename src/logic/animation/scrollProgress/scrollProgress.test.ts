import { describe, expect, test } from 'vitest'

import { scrollProgress } from '@/logic/animation/scrollProgress/scrollProgress'

const viewportHeight = 900
const sectionHeight = 3600

describe('scrollProgress', () => {
  test('vaut 0 tant que la section n’a pas commencé à défiler', () => {
    const sectionTopBelowViewportTop = 120

    expect(scrollProgress(sectionTopBelowViewportTop, sectionHeight, viewportHeight)).toBe(0)
  })

  test('avance avec le défilement à l’intérieur de la section', () => {
    const halfwayThroughScroll = -(sectionHeight - viewportHeight) / 2

    expect(scrollProgress(halfwayThroughScroll, sectionHeight, viewportHeight)).toBe(0.5)
  })

  test('vaut 1 une fois la section entièrement défilée, et ne la dépasse pas', () => {
    const pastTheEnd = -(sectionHeight - viewportHeight) - 500

    expect(scrollProgress(pastTheEnd, sectionHeight, viewportHeight)).toBe(1)
  })

  test('vaut 0 si la section ne dépasse pas l’écran', () => {
    const sectionAsTallAsViewport = viewportHeight

    expect(scrollProgress(-50, sectionAsTallAsViewport, viewportHeight)).toBe(0)
  })
})
