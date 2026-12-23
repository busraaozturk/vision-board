import { describe, expect, it } from 'vitest'
import { dateLimits, isValidOpenDate, sealLetter } from '../../src/engine/letter.js'

const now = new Date(2026, 11, 23, 15, 30)

describe('kendi seçtiği açılış günü', () => {
  it('sınırlar yarın ile 10 yıl sonrasıdır', () => {
    expect(dateLimits(now)).toEqual({ min: '2026-12-24', max: '2036-12-23' })
  })

  it('yalnızca gerçek ve sınırlar içindeki günleri kabul eder', () => {
    expect(isValidOpenDate('2026-12-24', now)).toBe(true)
    expect(isValidOpenDate('2036-12-23', now)).toBe(true)
    expect(isValidOpenDate('2026-12-23', now)).toBe(false)
    expect(isValidOpenDate('2020-01-01', now)).toBe(false)
    expect(isValidOpenDate('2036-12-24', now)).toBe(false)
    expect(isValidOpenDate('2027-02-30', now)).toBe(false)
    expect(isValidOpenDate('', now)).toBe(false)
    expect(isValidOpenDate('yarın', now)).toBe(false)
  })

  it('mühür seçilen günü taşır; hazır seçenekler eskisi gibi çalışır', () => {
    expect(sealLetter('a', 'custom', now, '2028-05-01').openAt).toBe('2028-05-01')
    expect(sealLetter('a', 'year', now).openAt).toBe('2027-12-23')
    expect(sealLetter('a', 'end', now).openAt).toBe('2027-12-31')
  })
})
