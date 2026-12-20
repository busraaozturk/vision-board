// @ts-check

/**
 * Ögenin katman sırasını değiştirir ve z değerlerini 1..n olarak yeniden numaralar.
 * @param {{id: string, z: number}[]} items Yerinde değiştirilir
 * @param {string} id
 * @param {'top' | 'up' | 'down' | 'bottom'} op
 */
export function moveLayer(items, id, op) {
  const ordered = [...items].sort((a, b) => a.z - b.z)
  const index = ordered.findIndex((item) => item.id === id)
  if (index < 0) return
  const [item] = ordered.splice(index, 1)
  const target = {
    top: ordered.length,
    bottom: 0,
    up: Math.min(ordered.length, index + 1),
    down: Math.max(0, index - 1),
  }[op]
  ordered.splice(target, 0, item)
  ordered.forEach((entry, i) => {
    entry.z = i + 1
  })
}
