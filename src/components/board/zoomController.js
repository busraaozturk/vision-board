// @ts-check
/**
 * Yakınlaştırmayı doğrudan DOM'a uygular. İki parmak hareketi sırasında React durumu
 * güncellenmesin diye değer burada tutulur; ilgilenenler `subscribeZoom` ile dinler.
 */
import { normalizeZoom, wheelZoom } from '../../engine/zoom.js'

let zoom = 1
/** @type {{stage: HTMLElement, wrap: HTMLElement, board: HTMLElement} | null} */
let view = null
/** @type {Set<() => void>} */
const listeners = new Set()

export const getZoom = () => zoom

/** @param {() => void} listener */
export function subscribeZoom(listener) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

const notify = () => listeners.forEach((listener) => listener())

function apply() {
  if (view) {
    const { stage, wrap, board } = view
    const zoomed = zoom !== 1
    board.style.transform = zoomed ? `scale(${zoom})` : ''
    wrap.style.width = zoomed ? `${board.offsetWidth * zoom}px` : ''
    wrap.style.height = zoomed ? `${board.offsetHeight * zoom}px` : ''
    // Tutamaçlar ekranda hep aynı boyutta kalır.
    const root = getComputedStyle(document.documentElement)
    const handle = root.getPropertyValue('--handle-size').trim() || '26px'
    if (zoomed) board.style.setProperty('--handle-size', `calc(${handle} / ${zoom})`)
    else board.style.removeProperty('--handle-size')
    // Pano üstü çubuk pano kenarlarına hizalanır.
    const width = Math.min(board.offsetWidth * zoom, stage.clientWidth)
    document.documentElement.style.setProperty('--board-width', `${width}px`)
  }
  notify()
}

/**
 * Ekrandaki (`x`, `y`) noktasının altındaki pano noktası yerinde kalır; verilmezse sahne merkezi.
 * @param {number} value @param {number} [x] @param {number} [y]
 */
export function setZoom(value, x, y) {
  const next = normalizeZoom(value)
  if (next === zoom || !view) return
  const { stage, board } = view
  const stageRect = stage.getBoundingClientRect()
  const ax = x ?? stageRect.left + stage.clientWidth / 2
  const ay = y ?? stageRect.top + stage.clientHeight / 2
  const before = board.getBoundingClientRect()
  const bx = (ax - before.left) / zoom
  const by = (ay - before.top) / zoom
  zoom = next
  apply()
  const after = board.getBoundingClientRect()
  stage.scrollLeft += after.left + bx * zoom - ax
  stage.scrollTop += after.top + by * zoom - ay
}

/** @param {number} factor */
export const zoomBy = (factor) => setZoom(zoom * factor)

export function fitZoom() {
  setZoom(1)
  view?.stage.scrollTo(0, 0)
}

/** @param {HTMLElement} stage @param {HTMLElement} wrap */
export function attachZoom(stage, wrap) {
  const board = /** @type {HTMLElement} */ (wrap.firstElementChild)
  view = { stage, wrap, board }

  const wheel = (/** @type {WheelEvent} */ event) => {
    if (!(event.ctrlKey || event.metaKey)) return
    event.preventDefault()
    setZoom(wheelZoom(zoom, event.deltaY), event.clientX, event.clientY)
  }
  let frame = 0
  const scroll = () => {
    frame ||= requestAnimationFrame(() => {
      frame = 0
      notify()
    })
  }
  stage.addEventListener('wheel', wheel, { passive: false })
  stage.addEventListener('scroll', scroll)

  const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(apply)
  observer?.observe(stage)
  observer?.observe(board)

  return () => {
    observer?.disconnect()
    cancelAnimationFrame(frame)
    stage.removeEventListener('wheel', wheel)
    stage.removeEventListener('scroll', scroll)
    view = null
    zoom = 1
  }
}
