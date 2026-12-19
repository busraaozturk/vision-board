// @ts-check
import { create } from 'zustand'
import { createDefaultState } from './defaultState.js'
import { createHistory, pushSnapshot, redo as redoHistory, undo as undoHistory } from './history.js'
import { migrateState } from './migrate.js'
import { cleanupUnusedImages, createAutoSave, openBoardDb } from './persist.js'

/**
 * @typedef {'idle' | 'loading' | 'saving' | 'saved' | 'error'} SaveStatus
 *
 * @typedef {Object} BoardStoreState
 * @property {import('./types.js').BoardState} board
 * @property {{past: string[], future: string[]}} history
 * @property {SaveStatus} saveStatus
 * @property {() => Promise<void>} init
 * @property {(mutator: (board: import('./types.js').BoardState) => void) => void} commit
 * @property {(bg: string) => void} setBackground
 * @property {(r: string) => void} setRatio
 * @property {() => void} undo
 * @property {() => void} redo
 */

/** @type {import('idb').IDBPDatabase | null} */
let db = null
/** @type {ReturnType<typeof createAutoSave> | null} */
let autoSave = null

export const useBoardStore = create((set, get) => ({
  board: createDefaultState(),
  history: createHistory(),
  saveStatus: /** @type {SaveStatus} */ ('idle'),

  async init() {
    set({ saveStatus: 'loading' })
    try {
      db = await openBoardDb()
      const raw = await db.get('kv', 'state')
      const found = raw !== undefined
      const board = migrateState(raw)
      await cleanupUnusedImages(db, board)
      autoSave = createAutoSave(db, (status) => set({ saveStatus: status }))
      set({ board, history: createHistory() })
      if (found) {
        set({ saveStatus: 'saved' })
      } else {
        autoSave.flush(board)
      }
    } catch {
      set({ saveStatus: 'error' })
    }
  },

  commit(mutator) {
    const { board, history } = get()
    const snapshot = JSON.stringify(board)
    const next = structuredClone(board)
    mutator(next)
    set({ board: next, history: pushSnapshot(history, snapshot) })
    autoSave?.schedule(next)
  },

  setBackground(bg) {
    get().commit((board) => {
      board.bg = bg
    })
  },

  setRatio(r) {
    get().commit((board) => {
      board.r = r
    })
  },

  undo() {
    const { board, history } = get()
    const result = undoHistory(history, JSON.stringify(board))
    if (!result) return
    const board2 = JSON.parse(result.snapshot)
    set({ board: board2, history: result.history })
    autoSave?.schedule(board2)
  },

  redo() {
    const { board, history } = get()
    const result = redoHistory(history, JSON.stringify(board))
    if (!result) return
    const board2 = JSON.parse(result.snapshot)
    set({ board: board2, history: result.history })
    autoSave?.schedule(board2)
  },
}))

/** @param {BoardStoreState} state */
export function selectCanUndo(state) {
  return state.history.past.length > 0
}

/** @param {BoardStoreState} state */
export function selectCanRedo(state) {
  return state.history.future.length > 0
}
