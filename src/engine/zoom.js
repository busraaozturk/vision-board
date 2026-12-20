// @ts-check
/** Yakınlaştırma hesapları (prototipteki `setZoom` / iki parmak). */
import { clamp } from './gestures.js'

export const MIN_ZOOM = 0.5
export const MAX_ZOOM = 3
export const ZOOM_STEP = 1.25
const FIT_SNAP = 0.03
const WHEEL_SPEED = 0.0025

/** %50–%300 arasına kıstırır; %100'e çok yakınsa tam oturtur. @param {number} zoom */
export function normalizeZoom(zoom) {
  const value = clamp(Math.round(zoom * 100) / 100, MIN_ZOOM, MAX_ZOOM)
  return Math.abs(value - 1) < FIT_SNAP ? 1 : value
}

/** Ctrl+tekerlek çarpanı. @param {number} zoom @param {number} deltaY */
export const wheelZoom = (zoom, deltaY) => zoom * Math.exp(-deltaY * WHEEL_SPEED)

/** İki parmağın orta noktası ve aralığı. @param {{x: number, y: number}[]} points */
export function pinchInfo([a, b]) {
  return {
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2,
    distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
  }
}
