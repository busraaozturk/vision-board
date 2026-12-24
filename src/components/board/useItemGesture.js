// @ts-check
import { useCallback } from 'react'
import { playSound } from '../../engine/sounds.js'
import { DRAG_THRESHOLD_PX, clampPosition, rotationFor } from '../../engine/gestures.js'
import { resizeFromHandle } from '../../engine/resize.js'
import { SNAP_DISTANCE_PX, snapRect, snapTargets } from '../../engine/snap.js'
import { useBoardStore } from '../../store/boardStore.js'
import { setActiveGesture } from './activeGesture.js'

/** Diğer ögelerin yüzde cinsinden dikdörtgenleri (yükseklik DOM'dan ölçülür). */
function otherRects(board, id) {
  const { items } = useBoardStore.getState().board
  return items.flatMap((item) => {
    const element = board.querySelector(`[data-item-id="${item.id}"]`)
    if (item.id === id || !element) return []
    const h = (element.offsetHeight / board.offsetHeight) * 100
    return [{ x: item.x, y: item.y, w: item.w, h }]
  })
}

function showGuides(board, x, y) {
  const vertical = board.querySelector('[data-guide="x"]')
  const horizontal = board.querySelector('[data-guide="y"]')
  vertical.hidden = x === null
  horizontal.hidden = y === null
  if (x !== null) vertical.style.left = `${x}%`
  if (y !== null) horizontal.style.top = `${y}%`
}

const ghostMenu = (on) =>
  document.querySelector('[data-item-menu]')?.toggleAttribute('data-ghost', on)

/**
 * Taşı / döndür / ölçekle. Hareket sırasında React durumu güncellenmez: stil doğrudan DOM'a
 * rAF ile yazılır, bırakınca store'a tek kayıt düşer (bkz. CLAUDE.md → Performans kuralı).
 * @param {any} item
 * @param {{text?: () => void, slot?: () => void}} onTap Hareketsiz dokunuş
 */
export function useItemGesture(item, onTap) {
  return useCallback(
    (/** @type {import('react').PointerEvent<HTMLElement>} */ event) => {
      if (!event.isPrimary || event.button > 0) return
      const target = /** @type {HTMLElement} */ (event.target)
      // Düzenlenen metnin içine tıklama imleci taşır.
      if (target.isContentEditable) return
      event.preventDefault()
      const { select, updateItem, selectedId } = useBoardStore.getState()
      const wasSelected = selectedId === item.id
      // preventDefault odağı yerinde bıraktığı için düzenlenen metin elle kapatılır.
      const active = /** @type {HTMLElement | null} */ (document.activeElement)
      if (active?.isContentEditable) active.blur()
      select(item.id)
      const handle = target.dataset.handle
      if (item.lock) {
        if (wasSelected && !handle && onTap.text) setTimeout(onTap.text)
        return
      }

      const element = event.currentTarget
      const board = /** @type {HTMLElement} */ (element.parentElement)
      const text = /** @type {HTMLElement | null} */ (element.querySelector('[data-text]'))
      const boardRect = board.getBoundingClientRect()
      const rect = element.getBoundingClientRect()
      const center = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
      const start = { x: event.clientX, y: event.clientY }
      const angle = Math.atan2(start.y - center.y, start.x - center.x)
      const height = (element.offsetHeight / board.offsetHeight) * 100

      // 'scale' = sağ alt köşe (eski tutamak), 'scale-n' vb. diğer yedi tutamak.
      const resizeDir =
        handle === 'scale' ? 'se' : handle?.startsWith('scale-') ? handle.slice(6) : null
      let targets = null
      let patch = null
      let last = null
      let frame = 0

      function apply() {
        frame = 0
        if (handle === 'rotate') {
          const now = Math.atan2(last.clientY - center.y, last.clientX - center.x)
          patch = { r: rotationFor(item.r || 0, angle, now, last.shiftKey) }
          element.style.transform = `rotate(${patch.r}deg)`
        } else if (resizeDir) {
          const args = {
            item,
            heightPct: height,
            dir: resizeDir,
            delta: { x: last.clientX - start.x, y: last.clientY - start.y },
            board: boardRect,
          }
          patch = resizeFromHandle(args)
          element.style.width = `${patch.w}%`
          element.style.setProperty('--item-w', String(patch.w))
          if (text) text.style.fontSize = `${patch.fs}cqw`
          // Gerçek yükseklik (çerçeve boşluğu, satır kaydırma) ölçülüp karşı nokta tam sabitlenir.
          const measured = (element.offsetHeight / board.offsetHeight) * 100
          patch = resizeFromHandle({ ...args, nextHeightPct: measured })
          element.style.left = `${patch.x}%`
          element.style.top = `${patch.y}%`
          if (!text) delete patch.fs
        } else {
          let x = item.x + ((last.clientX - start.x) / boardRect.width) * 100
          let y = item.y + ((last.clientY - start.y) / boardRect.height) * 100
          let guide = { x: null, y: null }
          if (!last.altKey) {
            const snapped = snapRect({ x, y, w: item.w, h: height }, targets, {
              x: (SNAP_DISTANCE_PX / boardRect.width) * 100,
              y: (SNAP_DISTANCE_PX / boardRect.height) * 100,
            })
            ;({ x, y } = snapped)
            guide = { x: snapped.guideX, y: snapped.guideY }
          }
          patch = clampPosition(x, y)
          element.style.left = `${patch.x}%`
          element.style.top = `${patch.y}%`
          showGuides(board, guide.x, guide.y)
        }
      }

      function move(e) {
        if (e.pointerId !== event.pointerId) return
        if (!last && Math.hypot(e.clientX - start.x, e.clientY - start.y) < DRAG_THRESHOLD_PX) {
          return
        }
        if (!last) {
          ghostMenu(true)
          targets = snapTargets(otherRects(board, item.id))
        }
        last = e
        if (!frame) frame = requestAnimationFrame(apply)
      }

      const original = element.getAttribute('style') || ''
      const originalText = text?.getAttribute('style') || ''

      function detach() {
        element.removeEventListener('pointermove', move)
        element.removeEventListener('pointerup', end)
        element.removeEventListener('pointercancel', end)
        setActiveGesture(null)
      }

      /** İkinci parmak değdi: hareket geri alınır, kayıt düşmez. */
      function cancel() {
        detach()
        cancelAnimationFrame(frame)
        element.setAttribute('style', original)
        text?.setAttribute('style', originalText)
        showGuides(board, null, null)
        ghostMenu(false)
      }

      function end(e) {
        if (e.pointerId !== event.pointerId) return
        detach()
        if (frame) {
          cancelAnimationFrame(frame)
          apply()
        }
        showGuides(board, null, null)
        ghostMenu(false)
        if (patch) {
          updateItem(item.id, patch)
          playSound('tap')
        } else if (!handle && e.type === 'pointerup') {
          if (wasSelected) onTap.text?.()
          onTap.slot?.()
        }
      }

      element.setPointerCapture?.(event.pointerId)
      element.addEventListener('pointermove', move)
      element.addEventListener('pointerup', end)
      element.addEventListener('pointercancel', end)
      setActiveGesture(cancel)
    },
    [item, onTap],
  )
}
