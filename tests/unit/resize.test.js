import { describe, expect, it } from 'vitest'
import { RESIZE_DIRS, dirVector, resizeFromHandle } from '../../src/engine/resize.js'

const board = { width: 1000, height: 500 }
// 20% genişlik = 200px, yükseklik 80px (pano yüksekliğinin %16'sı).
const base = { x: 40, y: 30, w: 20, r: 0 }
const heightPct = 16

/** Ögenin ekrandaki (pano px) köşe ve kenar noktaları. */
function point(item, hPct, name) {
  const { hx, hy } = dirVector(name)
  const w = (item.w / 100) * board.width
  const h = (hPct / 100) * board.height
  const cx = (item.x / 100) * board.width + w / 2
  const cy = (item.y / 100) * board.height + h / 2
  const a = ((item.r || 0) * Math.PI) / 180
  const lx = (hx * w) / 2
  const ly = (hy * h) / 2
  return {
    x: cx + lx * Math.cos(a) - ly * Math.sin(a),
    y: cy + lx * Math.sin(a) + ly * Math.cos(a),
  }
}
const opposite = { nw: 'se', n: 's', ne: 'sw', e: 'w', se: 'nw', s: 'n', sw: 'ne', w: 'e' }

describe('resizeFromHandle', () => {
  for (const r of [0, 30, -75, 180]) {
    for (const dir of RESIZE_DIRS) {
      it(`${dir} tutamağı, ${r}°: karşı nokta sabit, oran korunur`, () => {
        const item = { ...base, r }
        const { hx, hy } = dirVector(dir)
        const a = (r * Math.PI) / 180
        // Tutamak yönünde (ögenin ekseninde) 60px dışarı çek.
        const lx = hx * 60
        const ly = hy * 60
        const delta = {
          x: lx * Math.cos(a) - ly * Math.sin(a),
          y: lx * Math.sin(a) + ly * Math.cos(a),
        }
        const next = resizeFromHandle({ item, heightPct, dir, delta, board })
        expect(next.w).toBeGreaterThan(item.w)
        const nextHeight = (heightPct * next.w) / item.w
        const before = point(item, heightPct, opposite[dir])
        const after = point({ ...item, ...next }, nextHeight, opposite[dir])
        expect(after.x).toBeCloseTo(before.x, 0)
        expect(after.y).toBeCloseTo(before.y, 0)
      })
    }
  }

  it('sağ kenardan 100px çekmek genişliği 200px → 300px yapar, sol kenar yerinde kalır', () => {
    const next = resizeFromHandle({
      item: base,
      heightPct,
      dir: 'e',
      delta: { x: 100, y: 40 },
      board,
    })
    expect(next.w).toBe(30)
    expect(next.x).toBe(40)
    // Yükseklik 80 → 120px: dikey merkez sabit kalır, üst kenar 20px yukarı çıkar.
    expect(next.y).toBeCloseTo(30 - 4, 5)
  })

  it('sol üst köşe içeri çekilince küçülür; sağ alt köşe sabit', () => {
    const next = resizeFromHandle({
      item: base,
      heightPct,
      dir: 'nw',
      delta: { x: 50, y: 20 },
      board,
    })
    expect(next.w).toBeLessThan(20)
    expect(next.x + next.w).toBeCloseTo(60, 1)
  })

  it('sınırlar: en az 5, en çok 95', () => {
    expect(
      resizeFromHandle({ item: base, heightPct, dir: 'se', delta: { x: -9999, y: -9999 }, board })
        .w,
    ).toBe(5)
    expect(
      resizeFromHandle({ item: base, heightPct, dir: 'se', delta: { x: 9999, y: 9999 }, board }).w,
    ).toBe(95)
  })

  it('yazıda yazı boyutu genişlikle orantılı değişir; fotoğrafta fs yok', () => {
    const text = resizeFromHandle({
      item: { ...base, fs: 4 },
      heightPct,
      dir: 'e',
      delta: { x: 200, y: 0 },
      board,
    })
    expect(text.w).toBe(40)
    expect(text.fs).toBe(8)
    expect(
      resizeFromHandle({ item: base, heightPct, dir: 'e', delta: { x: 10, y: 0 }, board }),
    ).not.toHaveProperty('fs')
  })

  it('hareket yoksa değer değişmez', () => {
    expect(
      resizeFromHandle({ item: base, heightPct, dir: 'sw', delta: { x: 0, y: 0 }, board }),
    ).toEqual({
      x: 40,
      y: 30,
      w: 20,
    })
  })
})
