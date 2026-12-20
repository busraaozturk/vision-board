// @ts-check
/** Ekrandaki panodan görsel üretip tarayıcıya indirtir. */
import { exportFileName, exportSize, renderImage } from '../../engine/export.js'
import { useBoardStore } from '../../store/boardStore.js'
import { getZoom } from '../board/zoomController.js'

const REVOKE_DELAY_MS = 30_000

/** Tarayıcı dosya indiremiyorsa görsel pencerede gösterilir. */
export const canDownload = () => 'download' in HTMLAnchorElement.prototype

/** @param {'png' | 'jpg'} format @param {number} scale */
export async function createImage(format, scale) {
  const active = /** @type {HTMLElement | null} */ (document.activeElement)
  if (active?.isContentEditable) active.blur()
  const { board } = useBoardStore.getState()
  const element = /** @type {HTMLElement} */ (document.querySelector('[data-testid="board"]'))
  const url = (name) =>
    document.documentElement.style.getPropertyValue(name).replace(/^url\(["']?|["']?\)$/g, '')
  const blob = await renderImage({
    board,
    element,
    zoom: getZoom(),
    paperTexture: url('--paper-texture'),
    grain: url('--grain'),
    format,
    scale,
  })
  return { blob, name: exportFileName(board.title, exportSize(board.r, scale), format) }
}

/** @param {Blob} blob @param {string} name */
export function saveFile(blob, name) {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), REVOKE_DELAY_MS)
}
