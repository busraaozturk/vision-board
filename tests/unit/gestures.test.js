import { describe, expect, it } from 'vitest'
import { clampPosition, normalizeAngle, rotationFor, scaleFor } from '../../src/engine/gestures.js'

const rad = (deg) => (deg * Math.PI) / 180

describe('gestures', () => {
  it('açıyı -180..180 aralığına indirger', () => {
    expect(normalizeAngle(190)).toBe(-170)
    expect(normalizeAngle(-190)).toBe(170)
  })

  it('0 dereceye yakınsa yakalar, Shift ile 15 derece adımlar', () => {
    expect(rotationFor(0, 0, rad(2), false)).toBe(0)
    expect(rotationFor(0, 0, rad(20), false)).toBe(20)
    expect(rotationFor(0, 0, rad(20), true)).toBe(15)
  })

  it('ölçeklerken merkezi sabit tutar ve genişliği sınırlar', () => {
    const start = { x: 40, y: 40, w: 20 }
    expect(scaleFor(start, 2, 1, 1)).toEqual({ w: 40, x: 30, y: 30 })
    expect(scaleFor(start, 100, 1, 1).w).toBe(95)
    expect(scaleFor(start, 0, 1, 1).w).toBe(5)
  })

  it('konumu pano sınırlarına kıstırır', () => {
    expect(clampPosition(-40, 120)).toEqual({ x: -15, y: 95 })
  })
})
