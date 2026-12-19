// @ts-check

/**
 * '16/9' gibi bir oran metnini ondalık sayıya çevirir (prototipteki `ratio()` ile birebir aynı).
 * @param {string} r
 * @returns {number}
 */
export function ratioToNumber(r) {
  const [a, b] = r.split('/').map(Number)
  return a / b
}
