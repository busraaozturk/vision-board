// @ts-check
/** Prototipten birebir aktarılan süs çizimleri (kendi çizimlerimiz). */
export function tapeD(w, h) {
  const n = 8,
    L = [],
    R = []
  for (let i = 0; i <= n; i++) {
    const y = ((h * i) / n).toFixed(1)
    L.push(`${i % 2 ? 1 : 6} ${y}`)
    R.unshift(`${w - (i % 2 ? 6 : 1)} ${y}`)
  }
  return 'M' + L.join(' L') + ' L' + R.join(' L') + 'Z'
}
export const TD = tapeD(300, 60)
export function stk(inner, ow) {
  return `<g fill="#fff" stroke="#fff" stroke-width="${ow || 9}" stroke-linejoin="round" stroke-linecap="round">${inner.replace(/ (fill|stroke|stroke-width|stroke-opacity|fill-opacity)="[^"]*"/g, '')}</g>${inner}`
}
export function spark(x, y, r) {
  return `M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z`
}
export function sunRays() {
  let d = ''
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6,
      b = 0.16
    const p = (r, t) => `${(60 + r * Math.cos(t)).toFixed(1)} ${(60 + r * Math.sin(t)).toFixed(1)}`
    d += `M${p(33, a - b)} L${p(54, a)} L${p(33, a + b)}Z`
  }
  return d
}
export function ring(cx, cy, r1, r2) {
  return `M${cx - r2} ${cy} A${r2} ${r2} 0 0 1 ${cx + r2} ${cy} L${cx + r1} ${cy} A${r1} ${r1} 0 0 0 ${cx - r1} ${cy}Z`
}
export function starPts(cx, cy, R, r) {
  let p = []
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5,
      q = i % 2 ? r : R
    p.push(`${(cx + q * Math.cos(a)).toFixed(1)},${(cy + q * Math.sin(a)).toFixed(1)}`)
  }
  return p.join(' ')
}
export const DOOD = (d, c, w) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w || 3.2}" stroke-linecap="round" stroke-linejoin="round"/>`
export function mixC(c, t, p) {
  const a = parseInt(c.slice(1), 16),
    b = parseInt(t.slice(1), 16),
    f = (x, y) => Math.round(x + (y - x) * p)
  return (
    '#' +
    [f(a >> 16, b >> 16), f((a >> 8) & 255, (b >> 8) & 255), f(a & 255, b & 255)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
  )
}
export const LIT = (c, p) => mixC(c, '#ffffff', p),
  DK = (c, p) => mixC(c, '#000000', p)
