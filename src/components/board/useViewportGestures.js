// @ts-check
/** Panoda iki parmakla yakınlaştırma ve yakınken boş alanı sürükleyerek kaydırma. */
import { useEffect } from 'react'
import { pinchInfo } from '../../engine/zoom.js'
import { cancelActiveGesture } from './activeGesture.js'
import { getZoom, setZoom } from './zoomController.js'

const ghostMenu = (on) =>
  document.querySelector('[data-item-menu]')?.toggleAttribute('data-ghost', on)

/** @param {import('react').RefObject<HTMLElement | null>} boardRef */
export function useViewportGestures(boardRef) {
  useEffect(() => {
    const board = boardRef.current
    if (!board) return undefined
    const stage = () => /** @type {HTMLElement} */ (board.parentElement?.parentElement)
    /** @type {Map<number, {x: number, y: number}>} */
    const touches = new Map()
    let pinch = null
    let pan = null
    let frame = 0

    function down(event) {
      if (event.pointerType !== 'mouse') {
        touches.set(event.pointerId, { x: event.clientX, y: event.clientY })
        if (touches.size > 1) {
          // İkinci parmak öge işlemini iptal eder; olay ögelere ulaşmaz.
          event.stopPropagation()
          event.preventDefault()
          if (touches.size > 2) return
          cancelActiveGesture()
          pan = null
          const active = /** @type {HTMLElement | null} */ (document.activeElement)
          if (active?.isContentEditable) active.blur()
          const start = pinchInfo([...touches.values()])
          pinch = { zoom: getZoom(), distance: start.distance, x: start.x, y: start.y }
          ghostMenu(true)
          return
        }
      }
      if (getZoom() > 1 && !event.target.closest('[data-item-id]')) {
        const { scrollLeft, scrollTop } = stage()
        pan = { id: event.pointerId, x: event.clientX, y: event.clientY, scrollLeft, scrollTop }
      }
    }

    function pinchFrame() {
      frame = 0
      if (!pinch || touches.size < 2) return
      const now = pinchInfo([...touches.values()])
      setZoom((pinch.zoom * now.distance) / pinch.distance, now.x, now.y)
      stage().scrollLeft -= now.x - pinch.x
      stage().scrollTop -= now.y - pinch.y
      pinch.x = now.x
      pinch.y = now.y
    }

    function move(event) {
      if (touches.has(event.pointerId)) {
        touches.set(event.pointerId, { x: event.clientX, y: event.clientY })
      }
      if (pinch) frame ||= requestAnimationFrame(pinchFrame)
      else if (pan && event.pointerId === pan.id) {
        stage().scrollLeft = pan.scrollLeft - (event.clientX - pan.x)
        stage().scrollTop = pan.scrollTop - (event.clientY - pan.y)
      }
    }

    function end(event) {
      touches.delete(event.pointerId)
      if (pinch && touches.size < 2) {
        pinch = null
        ghostMenu(false)
      }
      if (pan?.id === event.pointerId) pan = null
    }

    const prevent = (event) => event.preventDefault()
    board.addEventListener('pointerdown', down, true)
    // Safari'nin kendi sayfa yakınlaştırması.
    board.addEventListener('gesturestart', prevent)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerup', end)
    window.addEventListener('pointercancel', end)
    return () => {
      cancelAnimationFrame(frame)
      board.removeEventListener('pointerdown', down, true)
      board.removeEventListener('gesturestart', prevent)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', end)
      window.removeEventListener('pointercancel', end)
    }
  }, [boardRef])
}
