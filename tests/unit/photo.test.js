import { describe, expect, it } from 'vitest'
import { fitWithin, photoPlacement } from '../../src/engine/photo.js'

describe('photo', () => {
  it('uzun kenarı sınıra küçültür, küçük görseli büyütmez', () => {
    expect(fitWithin(4000, 3000, 2000)).toEqual({ width: 2000, height: 1500 })
    expect(fitWithin(100, 50, 2000)).toEqual({ width: 100, height: 50 })
  })

  it('dosya sayısına göre genişlik seçer', () => {
    const place = (count) => photoPlacement({ count, index: 0, aspect: 1, boardRatio: 1 }).w
    expect([place(1), place(3), place(6)]).toEqual([28, 22, 18])
  })

  it('bırakılan noktayı merkez alır', () => {
    const result = photoPlacement({
      count: 1,
      index: 0,
      aspect: 1,
      boardRatio: 1,
      at: { x: 50, y: 50 },
      random: () => 0.5,
    })
    expect(result).toEqual({ w: 28, x: 36, y: 36, r: 0 })
  })
})
