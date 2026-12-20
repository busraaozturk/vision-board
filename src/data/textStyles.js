// @ts-check
/** Metin stilleri ve yazı tipleri (prototipteki `TST` / `FONTS`). Adlar `strings.textMenu` içindedir. */

/** Varsayılan yazı rengi ve koyu zeminde kullanılan açık renk (pano verisine yazılır). */
export const INK = '#1f1d1a'
export const PAPER_WHITE = '#ffffff'

/** @type {Record<string, {font: string, fs: number, b: boolean, w: number, bgc?: string}>} */
export const TEXT_STYLES = {
  plain: { font: 'dm', fs: 3.2, b: false, w: 30 },
  hand: { font: 'cv', fs: 4.2, b: false, w: 28 },
  postit: { font: 'cv', fs: 3, b: true, w: 18, bgc: '#fff1a1' },
  torn: { font: 'ph', fs: 2.6, b: false, w: 28, bgc: '#fffdf7' },
}

export const DEFAULT_TEXT_STYLE = 'postit'

/** @type {Record<string, string>} */
export const FONTS = {
  dm: 'var(--font-note-plain)',
  pf: 'var(--font-note-elegant)',
  cv: 'var(--font-note-hand)',
  ph: 'var(--font-note-pen)',
  cp: 'var(--font-note-mono)',
}

/** @param {string} style */
export const hasNoteColor = (style) => style === 'postit' || style === 'torn'
