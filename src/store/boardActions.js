// @ts-check
/** Panonun tamamını etkileyen işlemler: başlık, temizleme, şablon, toplu yerleştirme. */
import { TEMPLATES } from '../data/templates/index.js'
import { createId } from './id.js'

export function createBoardActions(set, get) {
  return {
    setTitle(title) {
      if (title === get().board.title) return
      get().commit((board) => {
        board.title = title
      })
    },

    clearBoard() {
      get().commit((board) => {
        board.items = []
      })
      set({ selectedId: null })
    },

    applyTemplate(key) {
      const template = TEMPLATES[key]
      if (!template) return
      get().commit((board) => {
        board.r = template.r
        board.bg = template.bg
        board.items = template
          .items()
          .map((item, index) => ({ id: createId(), z: index + 1, ...item }))
        board.top = board.items.length
      })
      set({ selectedId: null })
    },

    /** @param {Map<string, object>} patches Kimlik → değişiklik; tek geçmiş kaydı düşer. */
    applyPatches(patches) {
      get().commit((board) => {
        for (const item of board.items) Object.assign(item, patches.get(item.id))
      })
    },
  }
}
