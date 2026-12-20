// @ts-check
/** Metin/süs ekleme, yerinde metin düzenleme ve renk/opaklık önizlemesi. */
import { DECOR } from '../data/decor/index.js'
import { strings } from '../data/strings.js'
import { decorItem, textItem } from '../engine/newItems.js'
import { applyTextStyle } from '../engine/text.js'
import { createId } from './id.js'

/** @param {Function} set @param {Function} get */
export function createTextActions(set, get) {
  let beforeEdit = ''

  /** Ögeyi en üste ekler ve seçer. */
  function add(create) {
    const id = createId()
    get().commit((board) => {
      board.items.push({ id, ...create(board), z: ++board.top })
    })
    set({ selectedId: id })
    return id
  }

  const findIn = (board, id) => board.items.find((item) => item.id === id)

  return {
    /** Düzenlenen metin; `all` ise tüm yazı seçili açılır. */
    editing: /** @type {{id: string, all: boolean} | null} */ (null),
    /** Renk/opaklık sürüklenirken uygulanan, henüz kaydedilmemiş değer. */
    preview: /** @type {{id: string, patch: object} | null} */ (null),

    addText() {
      get().startEdit(
        add((board) => textItem(board, strings.textMenu.newText)),
        true,
      )
    },

    addDecor(key) {
      add(() => decorItem(key, DECOR[key]))
    },

    setTextStyle(id, style) {
      get().commit((board) => {
        applyTextStyle(findIn(board, id), style, board.bg)
        board.tst = style
      })
    },

    startEdit(id, all = false) {
      if (!findIn(get().board, id)) return
      beforeEdit = JSON.stringify(get().board)
      set({ editing: { id, all }, selectedId: id })
    },

    typeText(id, text) {
      get().applyUnrecorded((board) => {
        const item = findIn(board, id)
        if (item) item.text = text
      })
    },

    /** Düzenlemeyi tek geçmiş kaydıyla bitirir; boş kalan metin silinir. */
    endEdit(id, rawText) {
      if (get().editing?.id !== id) return
      set({ editing: null })
      if (!findIn(get().board, id)) return
      const text = rawText.replace(/\n+$/, '')
      get().applyUnrecorded((board) => {
        if (text.trim()) findIn(board, id).text = text
        else board.items = board.items.filter((item) => item.id !== id)
      })
      if (!text.trim() && get().selectedId === id) set({ selectedId: null })
      get().record(beforeEdit)
    },

    previewItem(id, patch) {
      const current = get().preview
      set({ preview: { id, patch: current?.id === id ? { ...current.patch, ...patch } : patch } })
    },

    commitPreview() {
      const { preview } = get()
      if (!preview) return
      set({ preview: null })
      get().updateItem(preview.id, preview.patch)
    },
  }
}
