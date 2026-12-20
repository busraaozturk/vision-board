import { beforeEach, describe, expect, it } from 'vitest'
import { useBoardStore } from '../../src/store/boardStore.js'
import { createDefaultState } from '../../src/store/defaultState.js'
import { createHistory } from '../../src/store/history.js'

const state = () => useBoardStore.getState()
const items = () => state().board.items

beforeEach(() => {
  useBoardStore.setState({
    board: createDefaultState(),
    history: createHistory(),
    selectedId: null,
    editing: null,
    preview: null,
  })
})

describe('metin ve süs işlemleri', () => {
  it('yazarken geçmiş büyümez, bitirince tek kayıt düşer', () => {
    state().addText()
    const { id } = items()[0]
    expect(state().editing).toEqual({ id, all: true })
    state().typeText(id, 'Ja')
    state().typeText(id, 'Japonya')
    expect(state().history.past).toHaveLength(1)
    state().endEdit(id, 'Japonya\n')
    expect(items()[0].text).toBe('Japonya')
    expect(state().history.past).toHaveLength(2)
    state().undo()
    expect(items()[0].text).toBe('Yeni hedef')
  })

  it('boş bırakılan metin silinir ve geri alınabilir', () => {
    state().addText()
    const { id } = items()[0]
    state().endEdit(id, '  \n')
    expect(items()).toHaveLength(0)
    expect(state().selectedId).toBeNull()
    state().undo()
    expect(items()).toHaveLength(1)
  })

  it('önizleme panoyu değiştirmez, bırakınca tek kayıt düşer', () => {
    state().addDecor('washi')
    const { id, col } = items()[0]
    state().previewItem(id, { col: '#000000' })
    state().previewItem(id, { col: '#111111' })
    expect(items()[0].col).toBe(col)
    state().commitPreview()
    expect(items()[0].col).toBe('#111111')
    expect(state().history.past).toHaveLength(2)
  })
})
