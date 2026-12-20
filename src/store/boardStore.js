// @ts-check
import { create } from 'zustand'
import { createBoardActions } from './boardActions.js'
import { createDefaultState } from './defaultState.js'
import { createHistory, pushSnapshot, redo as redoHistory, undo as undoHistory } from './history.js'
import { createItemActions } from './itemActions.js'
import { migrateState } from './migrate.js'
import { cleanupUnusedImages, createAutoSave, loadImageUrls, openBoardDb } from './persist.js'
import { createPhotoActions } from './photoActions.js'
import { createTextActions } from './textActions.js'

/**
 * @typedef {'idle' | 'loading' | 'saving' | 'saved' | 'error'} SaveStatus
 *
 * @typedef {Object} BoardStoreBase
 * @property {import('./types.js').BoardState} board
 * @property {{past: string[], future: string[]}} history
 * @property {SaveStatus} saveStatus
 * @property {() => Promise<void>} init
 * @property {(mutator: (board: import('./types.js').BoardState) => void) => void} commit
 * @property {(bg: string) => void} setBackground
 * @property {(r: string) => void} setRatio
 * @property {() => void} undo
 * @property {() => void} redo
 *
 * @typedef {BoardStoreBase & ReturnType<typeof createBoardActions> & ReturnType<typeof createItemActions> & ReturnType<typeof createPhotoActions> & ReturnType<typeof createTextActions>} BoardStoreState
 */

/** @type {import('idb').IDBPDatabase | null} */
let db = null
/** @type {ReturnType<typeof createAutoSave> | null} */
let autoSave = null

/** Mektup gibi pano dışı kayıtlar aynı veritabanını kullanır. */
export const getBoardDb = () => db

export const useBoardStore = create((set, get) => ({
  board: createDefaultState(),
  history: createHistory(),
  saveStatus: /** @type {SaveStatus} */ ('idle'),
  ...createBoardActions(set, get),
  ...createItemActions(set, get),
  ...createPhotoActions(set, get, () => db),
  ...createTextActions(set, get),

  async init() {
    set({ saveStatus: 'loading' })
    try {
      db = await openBoardDb()
      const raw = await db.get('kv', 'state')
      const found = raw !== undefined
      const board = migrateState(raw)
      await cleanupUnusedImages(db, board)
      autoSave = createAutoSave(db, (status) => set({ saveStatus: status }))
      const imageUrls = await loadImageUrls(db, board)
      set({ board, imageUrls, history: createHistory(), selectedId: null })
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
    set({ board: next, history: pushSnapshot(history, snapshot), photoError: false })
    autoSave?.schedule(next)
  },

  /** Geçmiş kaydı düşmeden değiştirir ve kaydeder (yazarken). */
  applyUnrecorded(mutator) {
    const next = structuredClone(get().board)
    mutator(next)
    set({ board: next })
    autoSave?.schedule(next)
  },

  /** Sürekli bir işlemin bitiminde, başlangıç anlık görüntüsünü geçmişe ekler. */
  record(snapshot) {
    if (snapshot === JSON.stringify(get().board)) return
    set({ history: pushSnapshot(get().history, snapshot) })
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

  /** Sayfa gizlenirken/kapanırken bekleyen kaydı hemen yazar. */
  flushSave() {
    autoSave?.flushPending()
  },

  undo() {
    const { board, history } = get()
    const result = undoHistory(history, JSON.stringify(board))
    if (!result) return
    const board2 = JSON.parse(result.snapshot)
    set({ board: board2, history: result.history, selectedId: keepSelection(get(), board2) })
    autoSave?.schedule(board2)
  },

  redo() {
    const { board, history } = get()
    const result = redoHistory(history, JSON.stringify(board))
    if (!result) return
    const board2 = JSON.parse(result.snapshot)
    set({ board: board2, history: result.history, selectedId: keepSelection(get(), board2) })
    autoSave?.schedule(board2)
  },
}))

/** Geri al/ileri al sonrası seçili öge artık yoksa seçimi kaldırır. */
function keepSelection({ selectedId }, board) {
  return board.items.some((item) => item.id === selectedId) ? selectedId : null
}

/** @param {BoardStoreState} state */
export function selectCanUndo(state) {
  return state.history.past.length > 0
}

/** @param {BoardStoreState} state */
export function selectCanRedo(state) {
  return state.history.future.length > 0
}
