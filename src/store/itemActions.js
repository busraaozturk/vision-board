// @ts-check
/** Seçim ve öge işlemleri (prototipteki fotoğraf menüsü davranışı). */
import { clamp, normalizeAngle } from '../engine/gestures.js'
import { moveLayer } from '../engine/layers.js'
import { toYmd } from '../engine/stamp.js'
import { useUiStore } from './uiStore.js'
import { createId } from './id.js'

const COPY_OFFSET = 3

/** @param {Function} set @param {Function} get */
export function createItemActions(set, get) {
  const find = (id) => get().board.items.find((item) => item.id === id)

  /** Ögeyi bulup tek geçmiş kaydıyla değiştirir. */
  const change = (id, mutate) => {
    if (!find(id)) return
    get().commit((board) => {
      mutate(
        board.items.find((item) => item.id === id),
        board,
      )
    })
  }

  return {
    selectedId: /** @type {string | null} */ (null),

    select(id) {
      set({ selectedId: id })
    },

    updateItem(id, patch) {
      change(id, (item) => Object.assign(item, patch))
    },

    setPhotoStyle(id, style) {
      change(id, (item, board) => {
        item.st = style
        board.pst = style
      })
    },

    rotateItem(id, delta) {
      if (find(id)?.lock) return
      change(id, (item) => {
        item.r = normalizeAngle((item.r || 0) + delta)
      })
    },

    toggleDone(id) {
      const item = find(id)
      if (!item) return
      useUiStore.setState({ freshStamp: item.done ? null : id })
      change(id, (entry) => {
        if (entry.done) delete entry.done
        else entry.done = toYmd(new Date())
      })
    },

    toggleLock(id) {
      change(id, (item) => {
        if (item.lock) delete item.lock
        else item.lock = true
      })
    },

    moveItemLayer(id, op) {
      change(id, (_, board) => {
        moveLayer(board.items, id, op)
        board.top = board.items.length
      })
    },

    duplicateItem(id) {
      const source = find(id)
      if (!source) return
      const copyId = createId()
      get().commit((board) => {
        const copy = structuredClone(source)
        delete copy.lock
        Object.assign(copy, {
          id: copyId,
          x: +clamp(source.x + COPY_OFFSET, -15, 95).toFixed(2),
          y: +clamp(source.y + COPY_OFFSET, -15, 95).toFixed(2),
          z: ++board.top,
        })
        board.items.push(copy)
      })
      set({ selectedId: copyId })
    },

    removeItem(id) {
      const item = find(id)
      if (!item || item.lock) return
      get().commit((board) => {
        board.items = board.items.filter((entry) => entry.id !== id)
      })
      set({ selectedId: null })
    },
  }
}
