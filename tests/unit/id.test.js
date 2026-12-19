import { describe, expect, it } from 'vitest'
import { createId } from '../../src/store/id.js'

describe('createId', () => {
  it('7 haneli base36 metin üretir', () => {
    expect(createId()).toMatch(/^[0-9a-z]{7}$/)
  })

  it('her çağrıda farklı bir değer üretir', () => {
    const ids = new Set(Array.from({ length: 50 }, () => createId()))
    expect(ids.size).toBe(50)
  })
})
