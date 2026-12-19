// @ts-check

/**
 * Kâğıt pano zemini için gürültü dokusu üretir (prototipteki `paperTile()` ile birebir aynı algoritma).
 * React'ten bağımsız, saf bir motor fonksiyonudur; tarayıcıda bir `<canvas>` ile dokuyu çizip
 * PNG data URL olarak döner. `document` yoksa (ör. sunucu tarafı/test ortamı) `null` döner.
 * @returns {string | null}
 */
export function createPaperTexture() {
  if (typeof document === 'undefined') return null

  const size = 384
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  ctx.fillStyle = '#faf8f5'
  ctx.fillRect(0, 0, size, size)

  const imageData = ctx.getImageData(0, 0, size, size)
  const pixels = imageData.data
  for (let i = 0; i < pixels.length; i += 4) {
    const noise = (Math.random() + Math.random() + Math.random() - 1.5) * 7
    pixels[i] += noise
    pixels[i + 1] += noise * 0.97
    pixels[i + 2] += noise * 0.92
  }
  ctx.putImageData(imageData, 0, 0)

  ctx.lineWidth = 0.6
  for (let i = 0; i < 900; i++) {
    const x = Math.random() * size
    const y = Math.random() * size
    const angle = Math.random() * Math.PI
    const length = 2 + Math.random() * 7
    ctx.strokeStyle = Math.random() < 0.5 ? 'rgba(120,100,70,.05)' : 'rgba(255,255,255,.12)'
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length)
    ctx.stroke()
  }

  return canvas.toDataURL('image/png')
}
