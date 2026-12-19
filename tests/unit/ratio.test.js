import { describe, expect, it } from 'vitest'
import { ratioToNumber } from '../../src/engine/ratio.js'

describe('ratioToNumber', () => {
  it("'1/1' için 1 döner", () => {
    expect(ratioToNumber('1/1')).toBe(1)
  })

  it("'16/9' için ondalık değer döner", () => {
    expect(ratioToNumber('16/9')).toBeCloseTo(1.7778, 3)
  })

  it("'9/16' için ondalık değer döner", () => {
    expect(ratioToNumber('9/16')).toBeCloseTo(0.5625, 4)
  })
})
