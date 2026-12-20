import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createDefaultState } from '../../src/store/defaultState.js'
import { createHistory } from '../../src/store/history.js'

vi.mock('../../src/store/persist.js', () => ({
  openBoardDb: vi.fn().mockResolvedValue({ get: vi.fn().mockResolvedValue(undefined) }),
  cleanupUnusedImages: vi.fn().mockResolvedValue(undefined),
  loadImageUrls: vi.fn().mockResolvedValue({}),
  createAutoSave: vi.fn(() => ({ schedule: vi.fn(), flush: vi.fn(), cancel: vi.fn() })),
}))

const persist = await import('../../src/store/persist.js')
const { selectCanRedo, selectCanUndo, useBoardStore } =
  await import('../../src/store/boardStore.js')

describe('useBoardStore', () => {
  beforeEach(async () => {
    vi.clearAllMocks()
    await useBoardStore.getState().init()
    useBoardStore.setState({
      board: createDefaultState(),
      history: createHistory(),
      saveStatus: 'idle',
    })
  })

  it('başlangıçta geri al/ileri al yapılamaz', () => {
    const state = useBoardStore.getState()
    expect(selectCanUndo(state)).toBe(false)
    expect(selectCanRedo(state)).toBe(false)
  })

  it('setBackground zemini değiştirir, geçmişe tek kayıt düşer ve kaydı zamanlar', () => {
    useBoardStore.getState().setBackground('#1e2a4a')

    const state = useBoardStore.getState()
    expect(state.board.bg).toBe('#1e2a4a')
    expect(state.history.past).toHaveLength(1)
    expect(selectCanUndo(state)).toBe(true)
    expect(persist.createAutoSave).toHaveBeenCalledTimes(1)
  })

  it('setRatio oranı değiştirir', () => {
    useBoardStore.getState().setRatio('16/9')
    expect(useBoardStore.getState().board.r).toBe('16/9')
  })

  it('undo son değişikliği geri alır, redo ile ileri alınabilir', () => {
    useBoardStore.getState().setBackground('#1e2a4a')
    useBoardStore.getState().setRatio('16/9')

    useBoardStore.getState().undo()
    let state = useBoardStore.getState()
    expect(state.board.r).toBe('1/1')
    expect(state.board.bg).toBe('#1e2a4a')
    expect(selectCanRedo(state)).toBe(true)

    useBoardStore.getState().undo()
    state = useBoardStore.getState()
    expect(state.board.bg).toBe('paper')
    expect(selectCanUndo(state)).toBe(false)

    useBoardStore.getState().redo()
    state = useBoardStore.getState()
    expect(state.board.bg).toBe('#1e2a4a')
  })

  it('geçmiş yokken undo/redo durumu değiştirmez', () => {
    useBoardStore.getState().undo()
    useBoardStore.getState().redo()
    expect(useBoardStore.getState().board).toEqual(createDefaultState())
  })

  it('init: kayıt yoksa yeni panoyu hemen kaydeder (flush)', async () => {
    await useBoardStore.getState().init()
    const autoSave = persist.createAutoSave.mock.results.at(-1).value
    expect(autoSave.flush).toHaveBeenCalledWith(expect.objectContaining({ title: '2027 panom' }))
  })

  it('init: kayıt varsa durumu "saved" yapar, hemen kaydetmez', async () => {
    vi.mocked(persist.openBoardDb).mockResolvedValueOnce({
      get: vi.fn().mockResolvedValue({ ...createDefaultState(), v: 2 }),
    })
    await useBoardStore.getState().init()
    const autoSave = persist.createAutoSave.mock.results.at(-1).value
    expect(autoSave.flush).not.toHaveBeenCalled()
    expect(useBoardStore.getState().saveStatus).toBe('saved')
  })
})
