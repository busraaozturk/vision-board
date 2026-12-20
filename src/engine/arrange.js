// @ts-check
/**
 * Tek dokunuşla düzenle: dağınık kolaj, ızgara, merkez odaklı (prototipteki `arrange`).
 * Kilitli ögeler yerinde kalır; bir fotoğraf/metnin üstündeki süs onunla birlikte taşınır.
 */
import { clamp } from './gestures.js'

const GAP = 3
const CENTER_TRIES = 12

const round = (value) => +value.toFixed(2)
const tilt = (random, amount) => +(random() * 2 * amount - amount).toFixed(1)

/** Kilit ekranında saat ve tuş alanları boş bırakılır. */
const margins = (isLock) =>
  isLock ? { top: 25, bottom: 13, side: 7 } : { top: 6, bottom: 6, side: 6 }

function center(order, hero, { boardRatio: ar, aspect, heightOf, space, random }) {
  const rest = order.filter((item) => item !== hero)
  const count = rest.length
  const wide = ar >= 1
  const cx = 50
  const cy = space.top + (100 - space.top - space.bottom) / 2
  let heroW = Math.min(wide ? 34 : 56, (wide ? 46 : 30) / (aspect(hero) * ar))
  let otherW = Math.min(wide ? 18 : 28, ((wide ? 18 : 28) * 8) / Math.max(8, count))
  const fit = (item, width) => Math.min(width, (wide ? 26 : 15) / (aspect(item) * ar))
  let rx = 0
  let ry = 0
  for (let attempt = 0; attempt < CENTER_TRIES; attempt += 1) {
    const otherH = count ? Math.max(...rest.map((item) => heightOf(item, fit(item, otherW)))) : 0
    rx = heroW / 2 + GAP + otherW / 2
    ry = heightOf(hero, heroW) / 2 + GAP * ar + otherH / 2
    const fitsX = cx + rx + otherW / 2 <= 100 - space.side * 0.5
    const fitsY =
      cy + ry + otherH / 2 <= 100 - space.bottom * 0.5 && cy - ry - otherH / 2 >= space.top * 0.5
    if (!count || (fitsX && fitsY)) break
    heroW *= 0.9
    otherW *= 0.93
  }
  const targets = new Map([
    [hero, { w: heroW, x: cx - heroW / 2, y: cy - heightOf(hero, heroW) / 2, r: 0 }],
  ])
  rest.forEach((item, index) => {
    const angle = -Math.PI / 2 + ((index + 0.5) * 2 * Math.PI) / count
    const w = fit(item, otherW)
    const h = heightOf(item, w)
    targets.set(item, {
      w,
      x: clamp(cx + rx * Math.cos(angle) - w / 2, 1, 99 - w),
      y: clamp(cy + ry * Math.sin(angle) - h / 2, 1, 99 - h),
      r: tilt(random, 5),
    })
  })
  return targets
}

function cells(order, mode, { boardRatio: ar, aspect, heightOf, space, random }) {
  const count = order.length
  let best = null
  for (let cols = 1; cols <= count; cols += 1) {
    const rows = Math.ceil(count / cols)
    const cw = (100 - 2 * space.side - (cols - 1) * GAP) / cols
    const ch = (100 - space.top - space.bottom - (rows - 1) * GAP * ar) / rows
    if (cw <= 0 || ch <= 0) continue
    let area = 0
    for (const item of order) {
      const w = Math.min(cw, ch / (aspect(item) * ar))
      area += w * w * aspect(item)
    }
    if (!best || area > best.area) best = { cols, cw, ch, area }
  }
  const { cols, cw, ch } = /** @type {NonNullable<typeof best>} */ (best)
  const loose = mode === 'collage'
  const fill = loose ? 1.1 : 0.94
  return new Map(
    order.map((item, index) => {
      const row = Math.floor(index / cols)
      const inRow = Math.min(cols, count - row * cols)
      const start = (100 - (inRow * cw + (inRow - 1) * GAP)) / 2
      const w = Math.min(cw * fill, (ch * fill) / (aspect(item) * ar))
      let x = start + (index % cols) * (cw + GAP) + (cw - w) / 2
      let y = space.top + row * (ch + GAP * ar) + (ch - heightOf(item, w)) / 2
      if (loose) {
        x += (random() * 0.18 - 0.09) * cw
        y += (random() * 0.16 - 0.08) * ch
      }
      const target = {
        w,
        x: clamp(x, -2, 102 - w),
        y: clamp(y, -2, 100 - heightOf(item, w) + 2),
        r: loose ? tilt(random, 6) : 0,
      }
      return [item, target]
    }),
  )
}

/**
 * @param {Object} options
 * @param {any[]} options.items Panodaki tüm ögeler
 * @param {'collage' | 'grid' | 'center'} options.mode
 * @param {number} options.boardRatio Pano genişliği / yüksekliği
 * @param {boolean} options.isLock Kilit ekranı oranı mı
 * @param {(item: any) => number} options.aspect Ögenin ekrandaki yüksekliği / genişliği
 * @param {string | null} [options.selectedId]
 * @param {() => number} [options.random]
 * @returns {Map<string, object> | null} Kimlik → değişiklik; düzenlenecek öge yoksa `null`
 */
export function arrange({
  items,
  mode,
  boardRatio,
  isLock,
  aspect,
  selectedId = null,
  random = Math.random,
}) {
  const main = items.filter((item) => item.t !== 'deco' && !item.lock)
  if (!main.length) return null
  const heightOf = (item, width) => width * aspect(item) * boardRatio

  // Fotoğraf ya da metnin üstünde duran süsler onunla birlikte taşınır.
  const attached = []
  for (const decor of items.filter((item) => item.t === 'deco' && !item.lock)) {
    const height = decor.w * aspect(decor) * boardRatio
    const x = decor.x + decor.w / 2
    const y = decor.y + height / 2
    let host = null
    for (const item of main) {
      const inside =
        x >= item.x && x <= item.x + item.w && y >= item.y && y <= item.y + heightOf(item, item.w)
      if (inside && (!host || item.z > host.z)) host = item
    }
    if (!host) continue
    attached.push({
      decor,
      host,
      height,
      dx: x - (host.x + host.w / 2),
      dy: y - (host.y + heightOf(host, host.w) / 2),
    })
  }

  const order = [...main].sort((a, b) => Math.round(a.y / 12) - Math.round(b.y / 12) || a.x - b.x)
  const context = { boardRatio, aspect, heightOf, space: margins(isLock), random }
  let targets
  if (mode === 'center') {
    const size = (item) => item.w * item.w * aspect(item)
    const hero =
      main.find((item) => item.id === selectedId) ||
      order.reduce((largest, item) => (size(item) > size(largest) ? item : largest), order[0])
    targets = center(order, hero, context)
  } else {
    targets = cells(order, mode, context)
  }

  const patches = new Map()
  for (const [item, target] of targets) {
    const patch = { x: round(target.x), y: round(target.y), w: round(target.w), r: target.r }
    if (item.t === 'txt' && item.fs) patch.fs = round(item.fs * (target.w / item.w))
    patches.set(item.id, patch)
  }
  for (const { decor, host, height, dx, dy } of attached) {
    const patch = patches.get(host.id)
    const k = patch.w / host.w
    const x = patch.x + patch.w / 2 + dx * k - decor.w / 2
    const y = patch.y + heightOf(host, patch.w) / 2 + dy * k - height / 2
    patches.set(decor.id, { x: round(x), y: round(y) })
  }
  return patches
}
