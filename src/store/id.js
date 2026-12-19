// @ts-check

/**
 * Yeni bir öge kimliği üretir (prototipteki `uid()` ile birebir aynı biçim: 7 haneli base36).
 * @returns {string}
 */
export function createId() {
  return Math.random().toString(36).slice(2, 9)
}
