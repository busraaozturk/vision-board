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
  const store = useBoardStore.getState()
  const selected = store.board.items.find((item) => item.id === store.selectedId)
  // Boş bir fotoğraf yeri seçiliyse ilk görsel onu doldurur (sürükle-bırak ve düğmeyle aynı).
  store.addPhotos(images, null, selected?.t === 'ph' ? selected.id : null)
}

export function usePasteImage() {
  useEffect(() => {
    document.addEventListener('paste', handlePaste)
    return () => document.removeEventListener('paste', handlePaste)
  }, [])
}
