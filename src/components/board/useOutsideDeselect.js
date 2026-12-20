// @ts-check
import { useEffect } from 'react'
import { useBoardStore } from '../../store/boardStore.js'

const KEEP_SELECTION = '[data-item-id], [data-item-menu], [data-dock]'

/** Ögelerin, menünün ve alt çubuğun dışına basılınca seçim kalkar. */
export function useOutsideDeselect() {
  useEffect(() => {
    const handle = (event) => {
      if (!event.target.closest?.(KEEP_SELECTION)) useBoardStore.getState().select(null)
    }
    document.addEventListener('pointerdown', handle)
    return () => document.removeEventListener('pointerdown', handle)
  }, [])
}
