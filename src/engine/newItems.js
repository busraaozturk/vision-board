// @ts-check
/** Yeni metin/süs ögeleri ve fotoğraf yerinin doldurulması (prototipteki `addText`, `addDeco`, `addImages`). */
import {
  DEFAULT_TEXT_STYLE,
  INK,
  PAPER_WHITE,
  TEXT_STYLES,
  hasNoteColor,
} from '../data/textStyles.js'
import { isLightBackground } from './color.js'
import { clamp } from './gestures.js'

const between = (random, a, b) => a + random() * (b - a)

/** Kimlik ve z dışındaki alanlar. */
export function textItem(board, text, random = Math.random) {
  const ts = TEXT_STYLES[board.tst] ? board.tst : DEFAULT_TEXT_STYLE
  const style = TEXT_STYLES[ts]
  return {
    t: 'txt',
    ts,
    text,
    font: style.font,
    fs: style.fs,
    b: style.b,
    al: ts === 'plain' ? 'left' : 'center',
    col: hasNoteColor(ts) || isLightBackground(board.bg) ? INK : PAPER_WHITE,
    bgc: style.bgc,
    w: style.w,
    x: +between(random, 20, 80 - style.w).toFixed(1),
    y: +between(random, 20, 60).toFixed(1),
    r: +between(random, -3, 3).toFixed(1),
  }
}

/** @param {string} key @param {{cat: string, w: number, col?: string}} decor */
export function decorItem(key, decor, random = Math.random) {
  const { w } = decor
  const tilt = decor.cat === 'tape' ? 14 : 6
  return {
    t: 'deco',
    k: key,
    col: decor.col || null,
    op: 1,
    w,
    x: +clamp(50 - w / 2 + between(random, -14, 14), 0, 100 - w).toFixed(1),
    y: +between(random, 25, 60).toFixed(1),
    r: +between(random, -tilt, tilt).toFixed(1),
  }
}

/**
 * Fotoğraf yerini, aynı konum/açı/stildeki ve çerçeveye sığan bir fotoğrafla değiştirir.
 * @param {any} slot @param {number} aspect Fotoğraf yüksekliği / genişliği
 */
export function fillSlot(slot, aspect) {
  const frame = +slot.ar || 1
  const w = aspect > frame ? +((slot.w * frame) / aspect).toFixed(2) : slot.w
  return {
    t: 'img',
    st: slot.st || 'polaroid',
    x: +(slot.x + (slot.w - w) / 2).toFixed(2),
    y: slot.y,
    w,
    r: slot.r || 0,
    z: slot.z,
  }
}
