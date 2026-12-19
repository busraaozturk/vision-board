// @ts-check

/**
 * Bir zeminin açık mı koyu mu olduğunu söyler (prototipteki `isLight()` ile birebir aynı).
 * Metin/ipucu rengi gibi kontrast gerektiren yerlerde kullanılır.
 * @param {string} bg 'paper' ya da '#rrggbb'
 * @returns {boolean}
 */
export function isLightBackground(bg) {
  if (bg === 'paper') return true
  const n = Number.parseInt(bg.slice(1), 16)
  return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 160
}
