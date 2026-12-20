// @ts-check
/** Tek sayfalık PDF: JPEG görseli, verilen kâğıt boyutunu tam kaplar (kütüphanesiz). */

const POINTS_PER_MM = 72 / 25.4

/**
 * @param {Uint8Array} jpeg JPEG dosyasının baytları
 * @param {{width: number, height: number, mm: number[]}} paper Görsel pikseli ve sayfa ölçüsü
 * @returns {Uint8Array<ArrayBuffer>}
 */
export function buildPdf(jpeg, { width, height, mm }) {
  const [pageW, pageH] = mm.map((value) => (value * POINTS_PER_MM).toFixed(2))
  const encoder = new TextEncoder()
  const chunks = []
  const offsets = []
  let length = 0

  const push = (part) => {
    const bytes = typeof part === 'string' ? encoder.encode(part) : part
    chunks.push(bytes)
    length += bytes.length
  }
  const object = (...parts) => {
    offsets.push(length)
    push(`${offsets.length} 0 obj\n`)
    parts.forEach(push)
    push('\nendobj\n')
  }

  const draw = `q ${pageW} 0 0 ${pageH} 0 0 cm /Im0 Do Q`
  push('%PDF-1.4\n')
  object('<< /Type /Catalog /Pages 2 0 R >>')
  object('<< /Type /Pages /Kids [3 0 R] /Count 1 >>')
  object(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] `,
    '/Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>',
  )
  object(
    `<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} `,
    `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>`,
    '\nstream\n',
    jpeg,
    '\nendstream',
  )
  object(`<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`)

  const xref = length
  push(`xref\n0 ${offsets.length + 1}\n0000000000 65535 f \n`)
  offsets.forEach((offset) => push(`${String(offset).padStart(10, '0')} 00000 n \n`))
  push(`trailer\n<< /Size ${offsets.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`)

  const file = new Uint8Array(length)
  let at = 0
  for (const chunk of chunks) {
    file.set(chunk, at)
    at += chunk.length
  }
  return file
}
