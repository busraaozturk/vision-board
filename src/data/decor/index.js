// @ts-check
/** 50 süsün kataloğu (24 çizim + 26 emoji). Adlar `strings.decor.names` içindedir. */
import accessories from './accessories.js'
import doodles from './doodles.js'
import emoji from './emoji.js'
import stickers from './stickers.js'
import tape from './tape.js'

/** @type {Record<string, any>} */
export const DECOR = { ...tape, ...accessories, ...doodles, ...stickers, ...emoji }

export const DECOR_CATEGORIES = ['tape', 'acc', 'doodle', 'sticker', 'emoji']

/**
 * Süsün görsel adresi. SVG'ler `<img>` içinde data URL olarak çizilir: HTML eklenmez ve
 * degrade/filtre kimlikleri ögeler arasında çakışmaz.
 * @param {string} key
 * @param {string} [color] Doğrulanmış '#rrggbb'
 */
export function decorSource(key, color) {
  const decor = DECOR[key]
  if (!decor) return ''
  if (decor.img) return `${import.meta.env.BASE_URL}decor/${decor.img}.webp`
  const body = decor.svg(color || decor.col, 'd')
  const svg = `<svg viewBox="${decor.vb}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
