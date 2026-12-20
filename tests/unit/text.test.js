import { describe, expect, it } from 'vitest'
import { decorItem, fillSlot, textItem } from '../../src/engine/newItems.js'
import { applyTextStyle, nextAlign, stepFontSize, tornClipPath } from '../../src/engine/text.js'

const half = () => 0.5

describe('metin ve yeni öge hesapları', () => {
  it('yazı boyutunu sınırlar içinde adımlar ve hizalamayı döndürür', () => {
    expect(stepFontSize(3, 1)).toBe(3.36)
    expect(stepFontSize(0.85, -1)).toBe(0.8)
    expect(stepFontSize(19, 1)).toBe(20)
    expect([nextAlign('left'), nextAlign('center'), nextAlign('right')]).toEqual([
      'center',
      'right',
      'left',
    ])
  })

  it('stil değişince varsayılan yazı tipini taşır, elle seçileni korur', () => {
    const item = { ts: 'postit', font: 'cv', col: '#1f1d1a', bgc: '#fff1a1' }
    applyTextStyle(item, 'torn', 'paper')
    expect(item).toMatchObject({ ts: 'torn', font: 'ph', bgc: '#fffdf7' })
    item.font = 'cp'
    item.bgc = '#123456'
    applyTextStyle(item, 'postit', 'paper')
    expect(item).toMatchObject({ font: 'cp', bgc: '#123456' })
    applyTextStyle(item, 'plain', '#1e2a4a')
    expect(item.col).toBe('#ffffff')
  })

  it('yırtık kenar aynı kimlikte aynıdır', () => {
    expect(tornClipPath('abc')).toBe(tornClipPath('abc'))
    expect(tornClipPath('abc')).not.toBe(tornClipPath('abd'))
  })

  it('metin son kullanılan stille, koyu zeminde beyaz açılır', () => {
    const item = textItem({ tst: 'hand', bg: '#262626' }, 'x', half)
    expect(item).toMatchObject({ ts: 'hand', font: 'cv', col: '#ffffff', al: 'center', x: 36 })
    expect(textItem({ bg: 'paper' }, 'x', half).ts).toBe('postit')
  })

  it('süs ortaya yakın, fotoğraf yeri dolgusu çerçeveye sığar', () => {
    expect(decorItem('pin', { cat: 'acc', w: 6 }, half)).toMatchObject({
      x: 47,
      r: 0,
      col: null,
    })
    const slot = { x: 10, y: 20, w: 30, r: 2, z: 4, ar: 1 }
    expect(fillSlot(slot, 2)).toMatchObject({ w: 15, x: 17.5, y: 20, r: 2, z: 4 })
    expect(fillSlot(slot, 0.5)).toMatchObject({ w: 30, x: 10 })
  })
})
