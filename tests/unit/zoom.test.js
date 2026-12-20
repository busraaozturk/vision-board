import { describe, expect, it } from 'vitest'
import { normalizeZoom, pinchInfo, wheelZoom } from '../../src/engine/zoom.js'

describe('yakınlaştırma hesapları', () => {
  it('sınırlar içinde tutar ve %100 yakınını oturtur', () => {
    expect([
      normalizeZoom(0.1),
      normalizeZoom(9),
      normalizeZoom(1.02),
      normalizeZoom(1.25),
    ]).toEqual([0.5, 3, 1, 1.25])
  })

  it('tekerlek yukarı yakınlaştırır, iki parmak orta nokta ve aralık verir', () => {
    expect(wheelZoom(1, -100)).toBeGreaterThan(1)
    expect(wheelZoom(1, 100)).toBeLessThan(1)
    expect(
      pinchInfo([
        { x: 0, y: 0 },
        { x: 6, y: 8 },
      ]),
    ).toEqual({ x: 3, y: 4, distance: 10 })
  })
})
