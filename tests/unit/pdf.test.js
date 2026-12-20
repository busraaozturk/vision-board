import { describe, expect, it } from 'vitest'
import { PAPER_SIZES } from '../../src/data/paperSizes.js'
import { strings } from '../../src/data/strings.js'
import { WALLPAPERS } from '../../src/data/wallpapers.js'
import { exportSize } from '../../src/engine/export.js'
import { buildPdf } from '../../src/engine/pdf.js'
import { ratioToNumber } from '../../src/engine/ratio.js'

describe('kâğıt boyutları', () => {
  it('menüdeki her kâğıt ve duvar kâğıdı boyutu kendi pikselinde iner', () => {
    const menu = strings.boardBar.ratioGroups.flatMap(([, options]) => options.map(([r]) => r))
    for (const [ratio, size] of Object.entries({ ...PAPER_SIZES, ...WALLPAPERS })) {
      expect(menu).toContain(ratio)
      expect(exportSize(ratio, 1)).toEqual([size.width, size.height])
      expect(size.width / size.height).toBeCloseTo(ratioToNumber(ratio), 2)
    }
  })

  it('pikseller orana uyar ve iOS tuval sınırını aşmaz', () => {
    for (const [ratio, size] of Object.entries(PAPER_SIZES)) {
      expect(exportSize(ratio, 3)).toEqual([size.width, size.height])
      expect(size.width / size.height).toBeCloseTo(ratioToNumber(ratio), 2)
      expect(size.width * size.height).toBeLessThanOrEqual(16_777_216)
    }
  })

  it('PDF sayfası kâğıt ölçüsündedir ve çapraz başvurular doğru yeri gösterir', () => {
    const pdf = buildPdf(new Uint8Array([255, 216, 255, 217]), PAPER_SIZES['210/297'])
    const text = new TextDecoder('latin1').decode(pdf)
    expect(text).toContain('/MediaBox [0 0 595.28 841.89]')
    const xref = Number(text.match(/startxref\n(\d+)/)[1])
    expect(text.slice(xref, xref + 4)).toBe('xref')
    const offsets = [...text.matchAll(/(\d{10}) 00000 n/g)].map((match) => Number(match[1]))
    offsets.forEach((offset, i) =>
      expect(text.slice(offset)).toMatch(new RegExp(`^${i + 1} 0 obj`)),
    )
  })
})
