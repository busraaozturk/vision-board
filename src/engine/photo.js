// @ts-check
/** Fotoğraf küçültme ve panoya yerleştirme (prototipteki `shrink` / `addImages`). */
import { clamp } from './gestures.js'

export const MAX_PHOTO_SIDE = 2000
export const FALLBACK_PHOTO_SIDE = 900

/** @param {number} width @param {number} height @param {number} max */
export function fitWithin(width, height, max) {
  const k = Math.min(1, max / Math.max(width, height))
  return { width: Math.round(width * k), height: Math.round(height * k) }
}

/** @param {File} file @param {number} max @returns {Promise<HTMLCanvasElement>} */
export function shrinkImage(file, max) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const image = new Image()
    image.onload = () => {
      const size = fitWithin(image.width, image.height, max)
      const canvas = document.createElement('canvas')
      canvas.width = size.width
      canvas.height = size.height
      canvas.getContext('2d')?.drawImage(image, 0, 0, size.width, size.height)
      URL.revokeObjectURL(url)
      resolve(canvas)
    }
    image.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('image'))
    }
    image.src = url
  })
}

/**
 * Yeni fotoğrafın genişliği/konumu/açısı.
 * @param {Object} options
 * @param {number} options.count Birlikte eklenen dosya sayısı
 * @param {number} options.index
 * @param {number} options.aspect Fotoğraf yüksekliği / genişliği
 * @param {number} options.boardRatio Pano genişliği / yüksekliği
 * @param {{x: number, y: number} | null} [options.at] Bırakılan nokta (yüzde)
 * @param {() => number} [options.random]
 */
export function photoPlacement({ count, index, aspect, boardRatio, at, random = Math.random }) {
  const w = count > 4 ? 18 : count > 1 ? 22 : 28
  const h = w * aspect * boardRatio
  const between = (a, b) => a + random() * (b - a)
  const x = at ? at.x - w / 2 + index * 3 : between(5, 95 - w)
  const y = at ? at.y - h / 2 + index * 3 : between(5, Math.max(6, 95 - h))
  return {
    w,
    x: +clamp(x, -5, 100 - w).toFixed(1),
    y: +clamp(y, -5, 95).toFixed(1),
    r: +between(-4, 4).toFixed(1),
  }
}
