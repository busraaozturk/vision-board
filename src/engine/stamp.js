// @ts-check
/** "Gerçekleşti" damgası: tarih biçimi, mürekkep dokusu ve sayaç. */

/** @param {Date} date Yerel takvim günü, 'YYYY-MM-DD' */
export const toYmd = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

/** @param {string} value 'YYYY-MM-DD' */
export function fromYmd(value) {
  const [year, month, day] = String(value).split('-').map(Number)
  return new Date(year, month - 1, day)
}

/** @param {Date} date Ör. "19 Aralık 2026" */
export const formatDate = (date) =>
  date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })

/** @param {string} value Damgadaki büyük harfli tarih */
export const stampDate = (value) => formatDate(fromYmd(value)).toLocaleUpperCase('tr-TR')

/** Sayaç yalnızca fotoğraf ve metinleri sayar. */
export function countDone(items) {
  const goals = items.filter((item) => item.t === 'img' || item.t === 'txt')
  return { done: goals.filter((item) => item.done).length, total: goals.length }
}

const SIZE = 96

/** Damgayı mürekkep gibi aşındıran maske dokusu; tuval yoksa boş döner. */
export function createGrainTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = SIZE
  const g = canvas.getContext('2d')
  if (!g) return ''
  const data = g.createImageData(SIZE, SIZE)
  for (let i = 0; i < SIZE * SIZE; i += 1) {
    const r = Math.random()
    data.data[i * 4 + 3] = r < 0.06 ? 0 : r < 0.14 ? 120 : 225 + Math.random() * 30
  }
  g.putImageData(data, 0, 0)
  g.globalCompositeOperation = 'destination-out'
  for (let i = 0; i < 14; i += 1) {
    g.fillStyle = `rgba(0,0,0,${0.25 + Math.random() * 0.5})`
    g.beginPath()
    g.ellipse(
      Math.random() * SIZE,
      Math.random() * SIZE,
      1 + Math.random() * 4,
      0.6 + Math.random() * 1.6,
      Math.random() * 3,
      0,
      7,
    )
    g.fill()
  }
  return canvas.toDataURL('image/png')
}
