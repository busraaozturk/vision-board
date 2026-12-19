import { describe, expect, it } from 'vitest'
import { createDefaultState } from '../../src/store/defaultState.js'
import { migrateState } from '../../src/store/migrate.js'

describe('migrateState', () => {
  it('kayıt yoksa/bozuksa varsayılan boş panoyu döner', () => {
    expect(migrateState(undefined)).toEqual(createDefaultState())
    expect(migrateState(null)).toEqual(createDefaultState())
    expect(migrateState({ title: 'bozuk' })).toEqual(createDefaultState())
  })

  it("v alanı yoksa zemini 'paper'a zorlayıp v:2 yapar (prototipteki geçiş kuralı)", () => {
    const result = migrateState({
      title: 'Eski pano',
      bg: '#1e2a4a',
      r: '16/9',
      top: 1,
      ts: 0,
      items: [],
    })
    expect(result.bg).toBe('paper')
    expect(result.v).toBe(2)
  })

  it('v:2 kaydı dokunulmadan kalır (bg değişmez)', () => {
    const result = migrateState({
      title: 'Pano',
      bg: '#1e2a4a',
      r: '16/9',
      v: 2,
      top: 1,
      ts: 0,
      items: [],
    })
    expect(result.bg).toBe('#1e2a4a')
  })

  it("eski metin ögesini (c alanlı, ts'siz) güncel stile taşır", () => {
    const legacy = {
      title: 'Pano',
      bg: 'paper',
      r: '16/9',
      v: 2,
      top: 1,
      ts: 0,
      items: [{ id: 'a1', t: 'txt', text: 'merhaba', c: 'none', z: 1 }],
    }
    const result = migrateState(legacy)
    const item = result.items[0]
    expect(item.ts).toBe('hand')
    expect(item.font).toBe('cv')
    expect(item.b).toBe(true)
    expect(item.al).toBe('center')
    expect(item.c).toBeUndefined()
  })

  it("metin ögesinde c rengi varsa bgc'ye taşır", () => {
    const legacy = {
      title: 'Pano',
      bg: 'paper',
      r: '16/9',
      v: 2,
      top: 1,
      ts: 0,
      items: [{ id: 'a1', t: 'txt', text: 'merhaba', c: '#ffcc00', z: 1 }],
    }
    const result = migrateState(legacy)
    expect(result.items[0].ts).toBe('postit')
    expect(result.items[0].bgc).toBe('#ffcc00')
  })

  it("z değerlerini sıraya göre yeniden numaralandırır (dizi sırası değişmez) ve top'u günceller", () => {
    const state = {
      title: 'Pano',
      bg: 'paper',
      r: '16/9',
      v: 2,
      top: 99,
      ts: 0,
      items: [
        { id: 'a', t: 'ph', z: 5 },
        { id: 'b', t: 'ph', z: 2 },
      ],
    }
    const result = migrateState(state)
    // Dizi sırası prototipteki gibi değişmez; yalnızca z değerleri eski sıraya göre yeniden numaralanır.
    expect(result.items.map((i) => i.id)).toEqual(['a', 'b'])
    expect(result.items.map((i) => i.z)).toEqual([2, 1])
    expect(result.top).toBe(2)
  })
})
