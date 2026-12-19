import { describe, expect, it } from 'vitest'
import { isLightBackground } from '../../src/engine/color.js'

describe('isLightBackground', () => {
  it("'paper' her zaman açık sayılır", () => {
    expect(isLightBackground('paper')).toBe(true)
  })

  it('beyaz açık sayılır', () => {
    expect(isLightBackground('#ffffff')).toBe(true)
  })

  it('kömür (koyu) koyu sayılır', () => {
    expect(isLightBackground('#262626')).toBe(false)
  })

  it('lacivert (koyu) koyu sayılır', () => {
    expect(isLightBackground('#1e2a4a')).toBe(false)
  })

  it('pudra (açık) açık sayılır', () => {
    expect(isLightBackground('#f6c9c0')).toBe(true)
  })
})
