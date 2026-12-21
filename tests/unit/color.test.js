import { describe, expect, it } from 'vitest'
import { BACKGROUND_GROUPS } from '../../src/data/backgrounds.js'
import { strings } from '../../src/data/strings.js'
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

  it('doku zeminleri kendi açık/koyu değerini kullanır', () => {
    expect(isLightBackground('tex:linen')).toBe(true)
    expect(isLightBackground('tex:chalkboard')).toBe(false)
  })

  it('her zeminin Türkçe adı vardır ve değerler benzersizdir', () => {
    const options = BACKGROUND_GROUPS.flatMap((group) => group.options)
    options.forEach(({ id }) => expect(strings.boardBar.backgroundNames[id]).toBeTruthy())
    expect(new Set(options.map((option) => option.value)).size).toBe(options.length)
  })
})
