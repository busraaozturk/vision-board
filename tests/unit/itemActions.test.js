import { beforeEach, describe, expect, it } from 'vitest'
import { useBoardStore } from '../../src/store/boardStore.js'
import { createDefaultState } from '../../src/store/defaultState.js'
import { createHistory } from '../../src/store/history.js'

const photo = (id, z) => ({ id, t: 'img', st: 'polaroid', x: 10, y: 10, w: 20, r: 0, z })
const store = () => useBoardStore.getState()
const item = (id) => store().board.items.find((entry) => entry.id === id)

beforeEach(() => {
  const board = createDefaultState()
  board.items = [photo('a', 1), photo('b', 2)]
  board.top = 2
  useBoardStore.setState({ board, history: createHistory(), selectedId: 'a' })
})

describe('öge işlemleri', () => {
  it('her işlem tek geçmiş kaydı düşer', () => {
    store().updateItem('a', { x: 30, y: 40 })
    expect(item('a')).toMatchObject({ x: 30, y: 40 })
    expect(store().history.past).toHaveLength(1)
  })

  it('stil son kullanılan fotoğraf stili olur', () => {
    store().setPhotoStyle('a', 'tape')
    expect(item('a').st).toBe('tape')
    expect(store().board.pst).toBe('tape')
  })

  it('kilitli öge silinmez ve döndürülmez, çoğaltılan kopya kilitsizdir', () => {
    store().toggleLock('a')
    store().removeItem('a')
    store().rotateItem('a', 15)
    expect(item('a')).toMatchObject({ lock: true, r: 0 })

    store().duplicateItem('a')
    const copy = item(store().selectedId)
    expect(copy).toMatchObject({ x: 13, y: 13, z: 3 })
    expect(copy.lock).toBeUndefined()
  })

  it('silinen öge geri alınabilir', () => {
    store().removeItem('a')
    expect(store().selectedId).toBeNull()
    store().undo()
    expect(item('a')).toBeDefined()
  })
})
