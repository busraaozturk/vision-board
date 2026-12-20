// @ts-check
/** Metin ögesi hesapları (prototipteki `setStyle`, `tornPts`, boyut ve hizalama düğmeleri). */
import { INK, PAPER_WHITE, TEXT_STYLES, hasNoteColor } from '../data/textStyles.js'
import { isLightBackground } from './color.js'
import { clamp } from './gestures.js'

const SIZE_STEP = 1.12
const MIN_FS = 0.8
const MAX_FS = 20
const TORN_STEPS = 22

/** @param {string | undefined} value @returns {string | null} */
export const hexColor = (value) => (/^#[0-9a-f]{6}$/i.test(value || '') ? value : null)

/** @param {number} fs @param {1 | -1} direction */
export function stepFontSize(fs, direction) {
  return +clamp(direction > 0 ? fs * SIZE_STEP : fs / SIZE_STEP, MIN_FS, MAX_FS).toFixed(2)
}

/** @param {string | undefined} align */
export function nextAlign(align) {
  return { left: 'center', center: 'right', right: 'left' }[align || 'left'] || 'left'
}

/** Stili değiştirir; yazı tipini ve renkleri prototipteki kurallarla uyarlar. Ögeyi değiştirir. */
export function applyTextStyle(item, style, boardBg) {
  const previous = TEXT_STYLES[item.ts]
  const next = TEXT_STYLES[style]
  if (!previous || item.font === previous.font) item.font = next.font
  if (hasNoteColor(style)) {
    const keepsColor = hexColor(item.bgc) && hasNoteColor(item.ts)
    if (!keepsColor || (previous && item.bgc === previous.bgc)) item.bgc = next.bgc
    if ((item.col || '').toLowerCase() === PAPER_WHITE) item.col = INK
  } else if (!isLightBackground(boardBg) && (item.col || INK) === INK) {
    item.col = PAPER_WHITE
  }
  item.ts = style
}

/** Yırtık kâğıdın üst/alt kenar noktaları; kimliğe göre her seferinde aynıdır. */
export function tornPoints(id) {
  let seed = 0
  for (const char of id) seed = (seed * 31 + char.charCodeAt(0)) >>> 0
  const random = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296
  const top = []
  const bottom = []
  for (let i = 0; i <= TORN_STEPS; i += 1) {
    const x = +((i / TORN_STEPS) * 100).toFixed(1)
    top.push([x, +(random() * 5).toFixed(1)])
    bottom.unshift([x, +(100 - random() * 5).toFixed(1)])
  }
  return top.concat(bottom)
}

/** @param {string} id CSS `clip-path` değeri */
export function tornClipPath(id) {
  return `polygon(${tornPoints(id)
    .map(([x, y]) => `${x}% ${y}%`)
    .join(',')})`
}
