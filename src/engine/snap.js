// @ts-check
/** Hizalama çizgileri: pano merkezi/kenarları ve diğer ögelerin kenar/merkezleri (yüzde). */

export const SNAP_DISTANCE_PX = 7

/** @typedef {{x: number, y: number, w: number, h: number}} Rect */

/** @param {Rect[]} others @returns {{x: number[], y: number[]}} */
export function snapTargets(others) {
  const x = [0, 50, 100]
  const y = [0, 50, 100]
  for (const o of others) {
    x.push(o.x, o.x + o.w / 2, o.x + o.w)
    y.push(o.y, o.y + o.h / 2, o.y + o.h)
  }
  return { x, y }
}

/**
 * Tek eksende en yakın hizayı bulur (başlangıç, orta, bitiş noktaları denenir).
 * @param {number} pos @param {number} size @param {number[]} targets @param {number} threshold
 * @returns {{delta: number, target: number} | null}
 */
export function snapAxis(pos, size, targets, threshold) {
  let best = null
  for (const target of targets) {
    for (const offset of [0, size / 2, size]) {
      const delta = target - (pos + offset)
      if (Math.abs(delta) < threshold && (!best || Math.abs(delta) < Math.abs(best.delta))) {
        best = { delta, target }
      }
    }
  }
  return best
}

/**
 * @param {Rect} rect @param {{x: number[], y: number[]}} targets
 * @param {{x: number, y: number}} threshold Yüzde
 */
export function snapRect(rect, targets, threshold) {
  const bx = snapAxis(rect.x, rect.w, targets.x, threshold.x)
  const by = snapAxis(rect.y, rect.h, targets.y, threshold.y)
  return {
    x: rect.x + (bx?.delta ?? 0),
    y: rect.y + (by?.delta ?? 0),
    guideX: bx?.target ?? null,
    guideY: by?.target ?? null,
  }
}
