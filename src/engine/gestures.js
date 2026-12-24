// @ts-check
/** Taşı / döndür / ölçekle hesapları. Prototipteki `pointerdown` → `apply()` mantığının saf hâli. */

export const DRAG_THRESHOLD_PX = 4
const ZERO_SNAP_DEG = 2.5
const ROTATE_STEP_DEG = 15
const MIN_POS = -15
const MAX_POS = 95
export const MIN_W = 5
export const MAX_W = 95

/** @param {number} value @param {number} min @param {number} max */
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

/** Açıyı (-180, 180] aralığına indirger. @param {number} deg */
export const normalizeAngle = (deg) => ((((deg + 180) % 360) + 360) % 360) - 180

const round = (value, digits = 2) => +value.toFixed(digits)

/** @param {number} x @param {number} y Yüzde konumu pano sınırlarına kıstırır. */
export function clampPosition(x, y) {
  return { x: round(clamp(x, MIN_POS, MAX_POS)), y: round(clamp(y, MIN_POS, MAX_POS)) }
}

/**
 * Döndürme: 0°'ye yakınsa yakalar, Shift ile 15° adımlar.
 * @param {number} startRotation Derece
 * @param {number} startAngle Başlangıçta merkez→işaretçi açısı (radyan)
 * @param {number} angle Şimdiki açı (radyan)
 * @param {boolean} stepped
 */
export function rotationFor(startRotation, startAngle, angle, stepped) {
  let deg = normalizeAngle(startRotation + ((angle - startAngle) * 180) / Math.PI)
  if (stepped) deg = Math.round(deg / ROTATE_STEP_DEG) * ROTATE_STEP_DEG
  else if (Math.abs(deg) < ZERO_SNAP_DEG) deg = 0
  return round(deg, 1)
}

/**
 * Merkezi sabit tutan orantılı ölçekleme.
 * @param {{x: number, y: number, w: number}} start Yüzde
 * @param {number} distanceRatio Merkeze uzaklık / başlangıç uzaklığı
 * @param {number} boardRatio Pano genişliği / yüksekliği
 * @param {number} heightRatio Öge yüksekliği / genişliği
 */
export function scaleFor(start, distanceRatio, boardRatio, heightRatio) {
  const w = round(clamp(start.w * distanceRatio, MIN_W, MAX_W))
  const half = (start.w - w) / 2
  return { w, x: round(start.x + half), y: round(start.y + half * boardRatio * heightRatio) }
}
