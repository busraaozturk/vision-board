import { describe, expect, it } from 'vitest'
import { snapRect, snapTargets } from '../../src/engine/snap.js'

const threshold = { x: 1, y: 1 }

describe('snap', () => {
  it('öge merkezini pano merkezine yapıştırır', () => {
    const rect = { x: 39.5, y: 10, w: 20, h: 20 }
    const result = snapRect(rect, snapTargets([]), threshold)
    expect(result).toEqual({ x: 40, y: 10, guideX: 50, guideY: null })
  })

  it('diğer ögenin kenarına hizalar', () => {
    const targets = snapTargets([{ x: 10, y: 20, w: 10, h: 10 }])
    const result = snapRect({ x: 20.4, y: 30.6, w: 8, h: 8 }, targets, threshold)
    expect(result).toMatchObject({ x: 20, y: 30, guideX: 20, guideY: 30 })
  })

  it('eşiğin dışında dokunmaz', () => {
    const result = snapRect({ x: 23, y: 23, w: 10, h: 10 }, snapTargets([]), threshold)
    expect(result).toEqual({ x: 23, y: 23, guideX: null, guideY: null })
  })
})
