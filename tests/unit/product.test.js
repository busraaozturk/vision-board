import { describe, expect, it } from 'vitest'
import { TEMPLATE_KEYS, TEMPLATES } from '../../src/data/templates/index.js'
import { arrange } from '../../src/engine/arrange.js'
import { daysLeft, isDue, openDates, sealLetter } from '../../src/engine/letter.js'
import { countDone, stampDate, toYmd } from '../../src/engine/stamp.js'

const img = (id, x, y, extra = {}) => ({ id, t: 'img', x, y, w: 20, r: 3, z: 1, ...extra })
const run = (items, mode, extra = {}) =>
  arrange({
    items,
    mode,
    boardRatio: 1,
    isLock: false,
    aspect: () => 1,
    random: () => 0.5,
    ...extra,
  })

describe('arrange', () => {
  const list = [img('a', 0, 0), img('b', 50, 0), img('c', 0, 50), img('d', 50, 50)]

  it('ızgarada eşit genişlik ve düz açı verir, panoya sığar', () => {
    const patches = run(list, 'grid')
    const values = [...patches.values()]
    expect(new Set(values.map((p) => p.w)).size).toBe(1)
    for (const p of values) {
      expect(p.r).toBe(0)
      expect(p.x).toBeGreaterThanOrEqual(0)
      expect(p.x + p.w).toBeLessThanOrEqual(100)
    }
  })

  it('kilitli ögeyi yerinde bırakır, düzenlenecek öge yoksa null döner', () => {
    expect(run([...list, img('k', 1, 1, { lock: true })], 'grid').has('k')).toBe(false)
    expect(run([img('k', 1, 1, { lock: true })], 'grid')).toBeNull()
  })

  it('merkez odaklıda seçili ögeyi ortaya büyük koyar', () => {
    const patches = run(list, 'center', { selectedId: 'c' })
    const hero = patches.get('c')
    expect(hero.x + hero.w / 2).toBeCloseTo(50, 1)
    expect(hero.w).toBeGreaterThan(patches.get('a').w)
  })

  it('üstündeki süsü ev sahibiyle birlikte taşır, metnin yazısını oranlar', () => {
    const text = { id: 't', t: 'txt', x: 0, y: 0, w: 20, fs: 4, z: 1 }
    const decor = { id: 's', t: 'deco', x: 8, y: 8, w: 4, z: 2 }
    const patches = run([text, decor], 'grid')
    const host = patches.get('t')
    expect(patches.get('s').x + 2).toBeCloseTo(host.x + host.w / 2, 1)
    expect(host.fs).toBeCloseTo((4 * host.w) / 20, 1)
  })

  it('kilit ekranında saat alanını boş bırakır', () => {
    const patches = run(list, 'grid', { isLock: true, boardRatio: 1179 / 2556 })
    for (const p of patches.values()) expect(p.y).toBeGreaterThanOrEqual(25)
  })
})

describe('damga ve sayaç', () => {
  it('tarihi büyük harfli Türkçe yazar', () => {
    expect(stampDate('2026-01-09')).toBe('9 OCAK 2026')
  })

  it('yalnızca fotoğraf ve metinleri sayar', () => {
    const items = [{ t: 'img', done: 'x' }, { t: 'txt' }, { t: 'ph' }, { t: 'deco' }]
    expect(countDone(items)).toEqual({ done: 1, total: 2 })
  })
})

describe('mektup tarihleri', () => {
  it('kasımdan itibaren yıl sonu gelecek yıldır', () => {
    expect(toYmd(openDates(new Date(2026, 9, 31)).end)).toBe('2026-12-31')
    expect(toYmd(openDates(new Date(2026, 10, 1)).end)).toBe('2027-12-31')
  })

  it('kalan günü ve açılma zamanını hesaplar', () => {
    const letter = sealLetter('selam', 'year', new Date(2026, 0, 1, 23, 0))
    expect(letter.openAt).toBe('2027-01-01')
    expect(daysLeft(letter, new Date(2026, 11, 31, 23, 59))).toBe(1)
    expect(isDue(letter, new Date(2026, 11, 31))).toBe(false)
    expect(isDue(letter, new Date(2027, 0, 1))).toBe(true)
  })
})

describe('şablonlar', () => {
  it('altı şablonun tüm ögeleri geçerli tür ve konuma sahiptir', () => {
    expect(TEMPLATE_KEYS).toHaveLength(6)
    for (const key of TEMPLATE_KEYS) {
      for (const item of TEMPLATES[key].items()) {
        expect(['ph', 'deco', 'txt']).toContain(item.t)
        expect(Number.isFinite(item.x + item.y + item.w)).toBe(true)
      }
    }
  })
})
