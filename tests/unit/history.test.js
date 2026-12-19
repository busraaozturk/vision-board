import { describe, expect, it } from 'vitest'
import { HISTORY_LIMIT, createHistory, pushSnapshot, redo, undo } from '../../src/store/history.js'

describe('history', () => {
  it('boş başlar', () => {
    expect(createHistory()).toEqual({ past: [], future: [] })
  })

  it("pushSnapshot geçmişe ekler ve future'ı temizler", () => {
    let history = createHistory()
    history = pushSnapshot(history, 'a')
    history = pushSnapshot(history, 'b')
    expect(history.past).toEqual(['a', 'b'])
    expect(history.future).toEqual([])
  })

  it(`en fazla ${HISTORY_LIMIT} kayıt tutar, eskiler düşer`, () => {
    let history = createHistory()
    for (let i = 0; i < HISTORY_LIMIT + 10; i++) {
      history = pushSnapshot(history, String(i))
    }
    expect(history.past).toHaveLength(HISTORY_LIMIT)
    expect(history.past[0]).toBe('10')
    expect(history.past[history.past.length - 1]).toBe(String(HISTORY_LIMIT + 9))
  })

  it("undo: past'ten alır, current'ı future'a koyar", () => {
    let history = createHistory()
    history = pushSnapshot(history, 'a')
    const result = undo(history, 'b')
    expect(result).toEqual({ history: { past: [], future: ['b'] }, snapshot: 'a' })
  })

  it('undo: geçmiş boşsa null döner', () => {
    expect(undo(createHistory(), 'x')).toBeNull()
  })

  it("redo: future'tan alır, current'ı past'e koyar", () => {
    let history = createHistory()
    history = pushSnapshot(history, 'a')
    const afterUndo = undo(history, 'b')
    const result = redo(afterUndo.history, afterUndo.snapshot)
    expect(result).toEqual({ history: { past: ['a'], future: [] }, snapshot: 'b' })
  })

  it('redo: future boşsa null döner', () => {
    expect(redo(createHistory(), 'x')).toBeNull()
  })

  it("yeni bir pushSnapshot, future'ı temizler (yeni dal)", () => {
    let history = createHistory()
    history = pushSnapshot(history, 'a')
    const afterUndo = undo(history, 'b')
    expect(afterUndo.history).toEqual({ past: [], future: ['b'] })
    const branched = pushSnapshot(afterUndo.history, 'c')
    expect(branched).toEqual({ past: ['c'], future: [] })
  })
})
