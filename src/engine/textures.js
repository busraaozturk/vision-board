// @ts-check
/**
 * Pano zemin dokuları: kendi ürettiğimiz, telifsiz, tarayıcıda çizilen küçük döşemeler.
 * Zemin `'tex:<kimlik>'` olarak saklanır. Aynı döşeme hem ekranda hem dışa aktarmada kullanılır.
 * Döşemeler sabit tohumla çizilir: her açılışta ve her görselde aynı görünür.
 */

/**
 * @typedef {Object} Texture
 * @property {string} id
 * @property {string} base Döşeme yüklenemezse de görünen taban renk
 * @property {boolean} light Açık zemin mi (yazı ve kılavuz rengi için)
 * @property {number} size Döşemenin piksel kenarı
 * @property {'repeat' | 'cover'} fit Tekrarlanır ya da tüm panoya gerilir
 */

/** @type {Texture[]} */
export const TEXTURES = [
  { id: 'linen', base: '#ece4d4', light: true, size: 160, fit: 'repeat' },
  { id: 'kraft', base: '#c9a77c', light: true, size: 256, fit: 'repeat' },
  { id: 'concrete', base: '#bdbab5', light: true, size: 256, fit: 'repeat' },
  { id: 'dots', base: '#faf8f5', light: true, size: 24, fit: 'repeat' },
  { id: 'grid', base: '#faf8f5', light: true, size: 28, fit: 'repeat' },
  { id: 'ruled', base: '#fffdf9', light: true, size: 32, fit: 'repeat' },
  { id: 'watercolor', base: '#fbf6ef', light: true, size: 512, fit: 'cover' },
  { id: 'chalkboard', base: '#2c3b36', light: false, size: 256, fit: 'repeat' },
]

const PREFIX = 'tex:'

/** @param {string} bg */
export const isTexture = (bg) => bg.startsWith(PREFIX)

/** @param {string} bg @returns {Texture | undefined} */
export const findTexture = (bg) =>
  isTexture(bg) ? TEXTURES.find((texture) => texture.id === bg.slice(PREFIX.length)) : undefined

/** Küçük, tohumlu rastgele sayı üreteci (mulberry32). */
function seeded(seed) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function addNoise(g, size, amount, random) {
  const image = g.getImageData(0, 0, size, size)
  for (let i = 0; i < image.data.length; i += 4) {
    const noise = (random() + random() + random() - 1.5) * amount
    image.data[i] += noise
    image.data[i + 1] += noise
    image.data[i + 2] += noise
  }
  g.putImageData(image, 0, 0)
}

/** Kenara taşan lekeler karşı kenardan da devam eder: döşeme dikişsiz tekrarlanır. */
function wrapped(size, x, y, draw) {
  for (const dx of [-1, 0, 1]) for (const dy of [-1, 0, 1]) draw(x + dx * size, y + dy * size)
}

function blotches(g, size, random, count, [minRadius, maxRadius], colors) {
  for (let i = 0; i < count; i += 1) {
    const radius = minRadius + random() * (maxRadius - minRadius)
    const color = colors[Math.floor(random() * colors.length)]
    wrapped(size, random() * size, random() * size, (x, y) => {
      const fill = g.createRadialGradient(x, y, 0, x, y, radius)
      fill.addColorStop(0, color)
      fill.addColorStop(1, color.replace(/[\d.]+\)$/, '0)'))
      g.fillStyle = fill
      g.fillRect(x - radius, y - radius, radius * 2, radius * 2)
    })
  }
}

const PAINTERS = {
  linen(g, size, random) {
    for (let i = 0; i < size; i += 2) {
      g.fillStyle = `rgba(110,90,60,${0.03 + random() * 0.07})`
      g.fillRect(i, 0, 1, size)
      g.fillStyle = `rgba(110,90,60,${0.03 + random() * 0.07})`
      g.fillRect(0, i, size, 1)
      g.fillStyle = `rgba(255,255,255,${0.05 + random() * 0.1})`
      g.fillRect(i + 1, 0, 1, size)
    }
    addNoise(g, size, 6, random)
  },
  kraft(g, size, random) {
    addNoise(g, size, 16, random)
    g.lineWidth = 0.7
    for (let i = 0; i < 520; i += 1) {
      const angle = random() * Math.PI
      const length = 5 + random() * 16
      g.strokeStyle = random() < 0.5 ? 'rgba(90,60,30,.16)' : 'rgba(255,235,200,.2)'
      wrapped(size, random() * size, random() * size, (x, y) => {
        g.beginPath()
        g.moveTo(x, y)
        g.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length)
        g.stroke()
      })
    }
  },
  concrete(g, size, random) {
    blotches(g, size, random, 46, [20, 70], ['rgba(70,68,64,.1)', 'rgba(255,255,250,.12)'])
    addNoise(g, size, 22, random)
  },
  dots(g, size) {
    g.fillStyle = 'rgba(125,112,118,.45)'
    g.beginPath()
    g.arc(size / 2, size / 2, 1.4, 0, Math.PI * 2)
    g.fill()
  },
  grid(g, size) {
    g.fillStyle = 'rgba(125,112,118,.22)'
    g.fillRect(0, 0, size, 1)
    g.fillRect(0, 0, 1, size)
  },
  ruled(g, size) {
    g.fillStyle = 'rgba(96,128,170,.32)'
    g.fillRect(0, size - 1, size, 1)
  },
  watercolor(g, size, random) {
    blotches(
      g,
      size,
      random,
      9,
      [size * 0.22, size * 0.42],
      [
        'rgba(244,184,184,.5)',
        'rgba(255,214,170,.5)',
        'rgba(170,205,235,.5)',
        'rgba(200,190,235,.45)',
      ],
    )
    addNoise(g, size, 4, random)
  },
  chalkboard(g, size, random) {
    blotches(g, size, random, 14, [30, 90], ['rgba(255,255,255,.04)', 'rgba(255,255,255,.025)'])
    addNoise(g, size, 9, random)
  },
}

/** @type {Map<string, string | null>} */
const tiles = new Map()

/** Döşemenin PNG adresi; tuval yoksa (test ortamı) `null`. Sonuç saklanır. */
export function textureTile(id) {
  if (tiles.has(id)) return tiles.get(id) ?? null
  const texture = TEXTURES.find((entry) => entry.id === id)
  let url = null
  if (texture && typeof document !== 'undefined') {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = texture.size
    const g = canvas.getContext('2d')
    if (g) {
      g.fillStyle = texture.base
      g.fillRect(0, 0, texture.size, texture.size)
      PAINTERS[id](
        g,
        texture.size,
        seeded([...id].reduce((sum, c) => sum * 31 + c.charCodeAt(0), 7)),
      )
      url = canvas.toDataURL('image/png')
    }
  }
  tiles.set(id, url)
  return url
}

/**
 * Renk ve doku zeminleri için CSS (kâğıt ayrıdır: `.paper` sınıfı).
 * @param {string} bg
 * @returns {import('react').CSSProperties}
 */
export function backgroundStyle(bg) {
  const texture = findTexture(bg)
  if (!texture) return { background: bg }
  const tile = textureTile(texture.id)
  if (!tile) return { background: texture.base }
  return {
    backgroundColor: texture.base,
    backgroundImage: `url(${tile})`,
    backgroundSize: texture.fit === 'cover' ? '100% 100%' : `${texture.size}px`,
    backgroundRepeat: texture.fit === 'cover' ? 'no-repeat' : 'repeat',
  }
}
