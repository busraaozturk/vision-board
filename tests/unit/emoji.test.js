import { describe, expect, it } from 'vitest'
import { DECOR, DECOR_CATEGORIES, decorSource } from '../../src/data/decor/index.js'
import { EMOJI_CHARS } from '../../src/data/decor/emoji.js'
import { strings } from '../../src/data/strings.js'
import { decorItem } from '../../src/engine/newItems.js'

const keys = Object.keys(EMOJI_CHARS)

describe('emoji süsleri', () => {
  it('kategori ve ad tanımlı, anahtarlar çakışmıyor', () => {
    expect(DECOR_CATEGORIES).toContain('emoji')
    expect(strings.decor.categories.emoji).toBe('Emojiler')
    expect(keys).toHaveLength(26)
    for (const key of keys) {
      expect(key.startsWith('e-')).toBe(true)
      expect(DECOR[key].cat).toBe('emoji')
      expect(strings.decor.names[key]).toBeTruthy()
    }
    expect(new Set(Object.keys(DECOR)).size).toBe(50)
  })

  it('decorSource geçerli SVG data URL üretir ve emoji karakterini içerir', () => {
    for (const key of keys) {
      const src = decorSource(key)
      expect(src.startsWith('data:image/svg+xml,')).toBe(true)
      const svg = decodeURIComponent(src.split(',')[1])
      expect(svg).toMatch(/^<svg viewBox="0 0 100 100" xmlns="http:\/\/www.w3.org\/2000\/svg">/)
      expect(svg.endsWith('</svg>')).toBe(true)
      expect(svg).toContain(`>${EMOJI_CHARS[key]}</text>`)
      expect(svg).toContain('Apple Color Emoji')
    }
  })

  it('renk alanı yok: yeni ögede col null, rengi seçici gizlenir', () => {
    expect(DECOR['e-heart'].col).toBeUndefined()
    const item = decorItem('e-heart', DECOR['e-heart'], () => 0.5)
    expect(item.col).toBeNull()
    expect(item.t).toBe('deco')
  })
})
