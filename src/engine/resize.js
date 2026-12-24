// @ts-check
/**
 * Kenar ve köşe tutamaklarıyla orantılı boyutlandırma (saf hesap, React'siz).
 *
 * Tasarım: tutulan tutamağın KARŞI köşesi (köşe tutamağı) ya da KARŞI kenarın orta noktası
 * (kenar tutamağı) ekranda sabit kalır; öge döndürülmüş olsa da. Oran bozulmadığı için kenar
 * tutamağında öbür eksen, sabit noktadan geçen eksene göre simetrik büyür/küçülür.
 * Veri modeli değişmez: yalnızca `x`, `y`, `w` (ve yazıda `fs`) üretilir.
 */
import { MAX_W, MIN_W, clamp } from './gestures.js'

/** Tutamak yönleri: kuzey/güney/doğu/batı ve bileşimleri. */
export const RESIZE_DIRS = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w']

const round = (value, digits = 2) => +value.toFixed(digits)

/** @param {string} dir 'nw' | 'n' | ... Yönün yatay/dikey bileşeni (-1, 0, 1). */
export function dirVector(dir) {
  return {
    hx: dir.includes('e') ? 1 : dir.includes('w') ? -1 : 0,
    hy: dir.includes('s') ? 1 : dir.includes('n') ? -1 : 0,
  }
}

/**
 * @param {{
 *   item: {x: number, y: number, w: number, r?: number, fs?: number},
 *   heightPct: number,
 *   dir: string,
 *   delta: {x: number, y: number},
 *   board: {width: number, height: number},
 *   nextHeightPct?: number,
 * }} args
 *   `heightPct`: ögenin yüksekliği, pano yüksekliğinin yüzdesi. `delta`: işaretçinin
 *   hareketin başından beri ekran pikseli cinsinden yer değiştirmesi. `board`: ekran pikseli.
 *   `nextHeightPct`: yeni genişlikte DOM'dan ölçülen yükseklik (yüzde); verilmezse oran
 *   korunur varsayılır. Çerçeve boşluğu (cqw) olan fotoğrafta ve satır karan yazıda tam sabitlik için.
 * @returns {{x: number, y: number, w: number, fs?: number}}
 */
export function resizeFromHandle({ item, heightPct, dir, delta, board, nextHeightPct }) {
  const { hx, hy } = dirVector(dir)
  const width = (item.w / 100) * board.width
  const height = (heightPct / 100) * board.height
  const angle = ((item.r || 0) * Math.PI) / 180
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  // Tutamaktan sabit noktaya vektör (ögenin kendi eksenlerinde) ve işaretçi hareketi (ters döndürülmüş).
  const ux = hx * width
  const uy = hy * height
  const dx = delta.x * cos + delta.y * sin
  const dy = -delta.x * sin + delta.y * cos
  const scale = 1 + (dx * ux + dy * uy) / (ux * ux + uy * uy)
  const nextW = clamp(item.w * scale, MIN_W, MAX_W)
  const grow = nextW / item.w - 1
  const nextWidth = width * (1 + grow)
  const nextHeight =
    nextHeightPct === undefined ? height * (1 + grow) : (nextHeightPct / 100) * board.height
  // Merkez, sabit noktadan tutamağa doğru kayar: boyut farkının yarısı (kendi eksenlerinde).
  const shiftX = (hx * (nextWidth - width)) / 2
  const shiftY = (hy * (nextHeight - height)) / 2
  const centerX = (item.x / 100) * board.width + width / 2 + shiftX * cos - shiftY * sin
  const centerY = (item.y / 100) * board.height + height / 2 + shiftX * sin + shiftY * cos
  const result = {
    x: round(((centerX - nextWidth / 2) / board.width) * 100),
    y: round(((centerY - nextHeight / 2) / board.height) * 100),
    w: round(nextW),
  }
  if (typeof item.fs === 'number') return { ...result, fs: round(item.fs * (1 + grow)) }
  return result
}
