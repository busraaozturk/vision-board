// @ts-check
import { useEffect, useState } from 'react'
import { useBoardStore } from '../../store/boardStore.js'

const hasFiles = (event) => event.dataTransfer?.types.includes('Files')

/**
 * Sayfanın herhangi bir yerine bırakılan fotoğrafları ekler; panonun üstüne bırakılırsa o noktaya.
 * @param {import('react').RefObject<HTMLElement | null>} boardRef
 * @returns {boolean} Dosya sürükleniyor mu
 */
export function usePhotoDrop(boardRef) {
  const [dragging, setDragging] = useState(false)

  useEffect(() => {
    let depth = 0
    const enter = (event) => {
      if (!hasFiles(event)) return
      depth += 1
      setDragging(true)
    }
    const leave = () => {
      depth -= 1
      if (depth > 0) return
      depth = 0
      setDragging(false)
    }
    const over = (event) => {
      if (hasFiles(event)) event.preventDefault()
    }
    const drop = (event) => {
      if (!hasFiles(event)) return
      event.preventDefault()
      depth = 0
      setDragging(false)
      const rect = boardRef.current?.getBoundingClientRect()
      const { clientX: cx, clientY: cy } = event
      const inside =
        rect && cx >= rect.left && cx <= rect.right && cy >= rect.top && cy <= rect.bottom
      const at = inside
        ? { x: ((cx - rect.left) / rect.width) * 100, y: ((cy - rect.top) / rect.height) * 100 }
        : null
      const slot = document
        .elementsFromPoint(cx, cy)
        .map((element) => element.closest('[data-item-type="ph"]'))
        .find(Boolean)
      useBoardStore
        .getState()
        .addPhotos(event.dataTransfer.files, at, slot?.getAttribute('data-item-id'))
    }

    const listeners = { dragenter: enter, dragleave: leave, dragover: over, drop }
    Object.entries(listeners).forEach(([type, fn]) => document.addEventListener(type, fn))
    return () =>
      Object.entries(listeners).forEach(([type, fn]) => document.removeEventListener(type, fn))
  }, [boardRef])

  return dragging
}
