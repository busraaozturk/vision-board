// @ts-check
/** Panoya Ctrl/Cmd+V ile yapıştırılan görseli fotoğraf olarak ekler (ör. tarayıcıda "Görseli kopyala"). */
import { useEffect } from 'react'
import { useBoardStore } from '../../store/boardStore.js'
import { useLetterStore } from '../../store/letterStore.js'
import { useUiStore } from '../../store/uiStore.js'

/** Yazı yazılan yerlerde yapıştırma o alana aittir. */
const TYPING = 'input, textarea, select, [contenteditable="true"], [contenteditable=""]'

/** @param {DataTransfer | null} data @returns {File[]} */
export function imagesFrom(data) {
  if (!data) return []
  const fromItems = [...data.items]
    .filter((item) => item.kind === 'file' && item.type.startsWith('image/'))
    .map((item) => item.getAsFile())
    .filter((file) => file !== null)
  const files = fromItems.length ? fromItems : [...data.files]
  return files.filter((file) => file.type.startsWith('image/'))
}

function handlePaste(/** @type {ClipboardEvent} */ event) {
  const target = /** @type {HTMLElement | null} */ (event.target)
  if (target?.closest?.(TYPING)) return
  if (useUiStore.getState().dialog || useLetterStore.getState().view) return
  const images = imagesFrom(event.clipboardData)
  if (!images.length) return
  event.preventDefault()
  addPastedImages(images)
}

/** Görselleri panoya ekler; boş bir fotoğraf yeri seçiliyse ilk görsel onu doldurur (sürükle-bırak ve düğmeyle aynı). */
export function addPastedImages(/** @type {File[]} */ images) {
  const store = useBoardStore.getState()
  const selected = store.board.items.find((item) => item.id === store.selectedId)
  store.addPhotos(images, null, selected?.t === 'ph' ? selected.id : null)
}

/** Panodaki görselleri okur (sağ tık → Yapıştır). İzin verilmezse ya da görsel yoksa `null`/boş döner. */
export async function readClipboardImages() {
  try {
    const entries = await navigator.clipboard.read()
    /** @type {File[]} */
    const files = []
    for (const entry of entries) {
      const type = entry.types.find((name) => name.startsWith('image/'))
      if (!type) continue
      const blob = await entry.getType(type)
      files.push(new File([blob], 'yapistirilan', { type }))
    }
    return files
  } catch {
    return null
  }
}

export function usePasteImage() {
  useEffect(() => {
    document.addEventListener('paste', handlePaste)
    return () => document.removeEventListener('paste', handlePaste)
  }, [])
}
