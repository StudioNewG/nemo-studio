import { describe, expect, test } from 'vitest'

import { scrollFromThumb, scrollThumb } from '@/logic/scrollbar/thumb/thumb'

describe('scrollThumb', () => {
  test('hides the thumb when the content fits', () => {
    const fittingBox = { scrollTop: 0, scrollHeight: 400, clientHeight: 400, trackHeight: 372 }

    expect(scrollThumb(fittingBox).isVisible).toBe(false)
  })

  test('sizes the thumb to the visible share and moves it with the scroll', () => {
    const halfScrolledBox = { scrollTop: 300, scrollHeight: 1000, clientHeight: 400, trackHeight: 400 }

    expect(scrollThumb(halfScrolledBox)).toEqual({ size: 160, offset: 120, isVisible: true })
  })

  test('keeps a minimum size on very long content', () => {
    const longBox = { scrollTop: 0, scrollHeight: 100000, clientHeight: 400, trackHeight: 400 }

    expect(scrollThumb(longBox).size).toBe(24)
  })

  test('squashes the thumb when the trackpad pulls past the end', () => {
    const overscrolledBox = { scrollTop: 640, scrollHeight: 1000, clientHeight: 400, trackHeight: 400 }

    expect(scrollThumb(overscrolledBox).size).toBe(150)
  })
})

describe('scrollFromThumb', () => {
  test('turns a thumb drag into the matching scroll distance', () => {
    const box = { scrollHeight: 1000, clientHeight: 400, trackHeight: 400, thumbSize: 160 }

    expect(scrollFromThumb(120, box)).toBe(300)
  })
})
