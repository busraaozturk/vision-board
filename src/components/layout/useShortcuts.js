// @ts-check
/** Klavye kısayolları (prototipteki `keydown`). Metin yazarken yalnızca Esc çalışır. */
import { useEffect } from 'react'
import { flushSync } from 'react-dom'
import { ZOOM_STEP } from '../../engine/zoom.js'
import { useBoardStore } from '../../store/boardStore.js'
import { useLetterStore } from '../../store/letterStore.js'
import { useUiStore } from '../../store/uiStore.js'
import { fitZoom, zoomBy } from '../board/zoomController.js'

const FIELDS = /^(INPUT|SELECT|TEXTAREA)$/

function handleKey(/** @type {KeyboardEvent} */ event) {
  const active = /** @type {HTMLElement | null} */ (document.activeElement)
  const editable = Boolean(active?.isContentEditable)
  const store = useBoardStore.getState()
  // Açık pencere kendi Esc davranışını yönetir; arkadaki pano kısayollardan etkilenmez.
  if (useUiStore.getState().dialog || useLetterStore.getState().view) return
  if (event.key === 'Escape') {
    useUiStore.setState({ previewing: false })
    if (editable) active?.blur()
    else store.select(null)
    return
  }
  if (editable || FIELDS.test(active?.tagName || '')) return

  const mod = event.ctrlKey || event.metaKey
  const key = event.key.toLowerCase()
  const id = store.selectedId
  const item = store.board.items.find((entry) => entry.id === id)
  const run = (action) => {
    event.preventDefault()
    action()
  }

  if (mod) {
    if (key === 'z') run(event.shiftKey ? store.redo : store.undo)
    else if (key === 'y') run(store.redo)
    else if (key === 'd') run(() => item && store.duplicateItem(item.id))
    else if (key === '=' || key === '+') run(() => zoomBy(ZOOM_STEP))
    else if (key === '-') run(() => zoomBy(1 / ZOOM_STEP))
    else if (key === '0') run(fitZoom)
  } else if ((event.key === 'Delete' || event.key === 'Backspace') && item && !item.lock) {
    run(() => store.removeItem(item.id))
  } else if (event.key === 'Enter' && item?.t === 'txt' && !active?.closest('button, a[href]')) {
    // Odak bir düğmedeyse Enter o düğmeye aittir.
    run(() => flushSync(() => store.startEdit(item.id)))
  }
}

export function useShortcuts() {
  useEffect(() => {
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [])
}
