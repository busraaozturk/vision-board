// @ts-check
/** Panoyu tuvale yeniden çizip PNG/JPG üretir (ekran görüntüsü değildir). */
import { EXPORT_COLORS as C } from '../data/exportStyle.js'
import { LOCK_SCREENS } from '../data/lockScreens.js'
import { drawItem } from './exportItems.js'
import { loadImage } from './image.js'
import { ratioToNumber } from './ratio.js'

const LONG_SIDE = 1200
const JPEG_QUALITY = 0.92

/**
 * 1x = 1200px uzun kenar; kilit ekranında ölçekten bağımsız cihaz boyutu.
 * @param {string} ratio @param {number} scale @returns {[number, number]}
 */
export function exportSize(ratio, scale) {
  const lock = LOCK_SCREENS[ratio]
  if (lock) return [lock.width, lock.height]
  const value = ratioToNumber(ratio)
  return value >= 1
    ? [LONG_SIDE * scale, Math.round(LONG_SIDE / value) * scale]
    : [Math.round(LONG_SIDE * value) * scale, LONG_SIDE * scale]
}

/** @param {string} title @param {[number, number]} size @param {string} format */
export function exportFileName(title, [width, height], format) {
  const base =
    (title || '')
      .replace(/[^\p{L}\p{N} _-]+/gu, '')
      .trim()
      .replace(/\s+/g, ' ') || 'vision board'
  return `${base} ${width}x${height}.${format}`
}

async function drawBackground(g, background, width, height, k, paperTexture) {
  if (background !== 'paper') {
    g.fillStyle = background
    g.fillRect(0, 0, width, height)
    return
  }
  g.fillStyle = C.paper
  g.fillRect(0, 0, width, height)
  if (paperTexture) {
    const pattern = g.createPattern(await loadImage(paperTexture), 'repeat')
    pattern?.setTransform(new DOMMatrix().scale(k))
    if (pattern) g.fillStyle = pattern
    g.fillRect(0, 0, width, height)
  }
  const glow = (cx, cy, radius, color) => {
    g.save()
    g.scale(width, height)
    const fill = g.createRadialGradient(cx, cy, 0, cx, cy, radius)
    fill.addColorStop(0, color)
    fill.addColorStop(0.6, color.replace(/[\d.]+\)$/, '0)'))
    g.fillStyle = fill
    g.fillRect(0, 0, 1, 1)
    g.restore()
  }
  glow(0.25, 0.2, 1.1, C.paperLight)
  glow(0.85, 0.9, 1.24, C.paperShade)
}

/** Yazı tipleri yüklenmeden çizilirse yedek tip basılır. */
async function loadFonts(element) {
  if (!document.fonts) return
  const fonts = [...element.querySelectorAll('[data-text]')].map((text) => {
    const style = getComputedStyle(text)
    return `${style.fontWeight} 20px ${style.fontFamily}`
  })
  try {
    await Promise.all([...new Set(fonts)].map((font) => document.fonts.load(font, 'Aa ğüşıöçİ')))
    await document.fonts.ready
  } catch {
    // Yazı tipi yüklenemese de görsel üretilir.
  }
}

/**
 * @param {Object} options
 * @param {import('../store/types.js').BoardState} options.board
 * @param {HTMLElement} options.element Ekrandaki pano
 * @param {number} options.zoom
 * @param {string} options.paperTexture Kâğıt dokusu adresi (yoksa boş)
 * @param {'png' | 'jpg'} options.format
 * @param {number} options.scale
 * @param {string} [options.grain] Damga dokusu adresi
 * @returns {Promise<Blob>}
 */
export async function renderImage({ board, element, zoom, paperTexture, grain, format, scale }) {
  const [width, height] = exportSize(board.r, scale)
  const boardWidth = element.clientWidth
  if (!boardWidth) throw new Error('board')
  const k = width / boardWidth
  const unit = width / 100
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const g = canvas.getContext('2d')
  if (!g) throw new Error('canvas')

  await loadFonts(element)
  await drawBackground(g, board.bg, width, height, k, paperTexture)
  // Boş fotoğraf yerleri çizilmez (`drawItem` yalnızca fotoğraf, metin ve süsü tanır).
  for (const item of [...board.items].sort((a, b) => a.z - b.z)) {
    const node = /** @type {HTMLElement | null} */ (
      element.querySelector(`[data-item-id="${item.id}"]`)
    )
    if (node) await drawItem(g, { item, element: node, k, unit, zoom, grain })
  }

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('blob'))),
      format === 'jpg' ? 'image/jpeg' : 'image/png',
      JPEG_QUALITY,
    )
  })
}
