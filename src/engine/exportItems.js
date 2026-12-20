// @ts-check
/**
 * Tek bir ögeyi tuvale çizer (prototipteki `drawItem` / `textLines`). Ölçüler ekrandaki
 * DOM ögesinden okunur; seçim çerçevesi ve tutamaçlar çizilmez.
 */
import { EXPORT_COLORS as C, SHADOWS, shadowColor } from '../data/exportStyle.js'
import { INK, TEXT_STYLES } from '../data/textStyles.js'
import { clamp } from './gestures.js'
import { hexColor, tornPoints } from './text.js'

/** @param {string} src @returns {Promise<HTMLImageElement>} */
export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('img'))
    image.src = src
  })
}

function shadow(g, unit, [dy, blur, alpha]) {
  g.shadowColor = shadowColor(alpha)
  g.shadowOffsetX = 0
  g.shadowOffsetY = dy * unit
  g.shadowBlur = blur * unit
}

function noShadow(g) {
  g.shadowColor = 'transparent'
  g.shadowBlur = 0
  g.shadowOffsetY = 0
}

/** Ekrandaki satır kırılımlarını karakter karakter ölçer. */
function textLines(element, text, zoom) {
  const previous = element.style.transform
  element.style.transform = 'none'
  const origin = element.getBoundingClientRect()
  const lines = []
  const range = document.createRange()
  const walker = document.createTreeWalker(text, NodeFilter.SHOW_TEXT)
  let node
  let line = null
  while ((node = walker.nextNode())) {
    const data = node.nodeValue || ''
    for (let i = 0; i < data.length; i += 1) {
      if (data[i] === '\n') {
        line = null
        continue
      }
      range.setStart(node, i)
      range.setEnd(node, i + 1)
      const rect = range.getClientRects()[0]
      if (!rect) continue
      if (!line || Math.abs(rect.top - line.top) > rect.height * 0.5) {
        line = {
          text: '',
          x: (rect.left - origin.left) / zoom,
          y: (rect.top - origin.top) / zoom,
          top: rect.top,
        }
        lines.push(line)
      }
      line.text += data[i]
    }
  }
  element.style.transform = previous
  return lines.map((l) => ({ ...l, text: l.text.replace(/\s+$/, '') })).filter((l) => l.text)
}

function drawTape(g, tape, width, k) {
  const tw = tape.offsetWidth * k
  const th = tape.offsetHeight * k
  g.save()
  g.translate(width / 2, tape.offsetTop * k + th / 2)
  g.rotate((-3 * Math.PI) / 180)
  g.shadowColor = C.tapeShadow
  g.shadowOffsetY = k
  g.shadowBlur = 2 * k
  g.fillStyle = C.tapeLight
  g.fillRect(-tw / 2, -th / 2, tw, th)
  noShadow(g)
  g.fillStyle = C.tapeDark
  for (let x = 6 * k; x < tw; x += 12 * k) {
    g.fillRect(-tw / 2 + x, -th / 2, Math.min(6 * k, tw - x), th)
  }
  g.restore()
}

function drawPhoto(g, { item, element, width, height, k, unit }) {
  const image = element.querySelector('img')
  shadow(g, unit, SHADOWS.photo)
  if (item.st !== 'tape') {
    g.fillStyle = getComputedStyle(element).backgroundColor
    g.fillRect(0, 0, width, height)
    noShadow(g)
  }
  if (image?.complete && image.naturalWidth) {
    g.drawImage(
      image,
      image.offsetLeft * k,
      image.offsetTop * k,
      image.offsetWidth * k,
      image.offsetHeight * k,
    )
  }
  noShadow(g)
  const tape = element.querySelector('[data-tape]')
  if (tape) drawTape(g, tape, width, k)
}

function gradient(g, points, stops) {
  const fill = g.createLinearGradient(...points)
  stops.forEach(([at, color]) => fill.addColorStop(at, color))
  g.fillStyle = fill
}

function drawPostit(g, color, { x, y, w, h }, unit) {
  shadow(g, unit, SHADOWS.postit)
  g.fillStyle = color
  g.fillRect(x, y, w, h)
  noShadow(g)
  gradient(
    g,
    [0, y, 0, y + h * 0.16],
    [
      [0, C.noteFold],
      [1, C.clear],
    ],
  )
  g.fillRect(x, y, w, h * 0.16)
  gradient(
    g,
    [x + w * 0.67, y, x + w * 0.33, y + h],
    [
      [0, C.noteShine],
      [0.55, C.clear],
    ],
  )
  g.fillRect(x, y, w, h)
  const cw = w * 0.16
  const ch = h * 0.16
  gradient(
    g,
    [x + w - cw / 2, y + h - ch / 2, x + w, y + h],
    [
      [0, C.noteCorner],
      [1, C.noteCornerLight],
    ],
  )
  g.beginPath()
  g.moveTo(x + w, y + h - ch)
  g.lineTo(x + w, y + h)
  g.lineTo(x + w - cw, y + h)
  g.closePath()
  g.fill()
}

function drawTorn(g, color, id, { x, y, w, h }, k, unit) {
  g.beginPath()
  tornPoints(id).forEach(([px, py], i) => {
    const point = [x + (w * px) / 100, y + (h * py) / 100]
    if (i) g.lineTo(...point)
    else g.moveTo(...point)
  })
  g.closePath()
  shadow(g, unit, SHADOWS.torn)
  g.fillStyle = color
  g.fill()
  noShadow(g)
  g.save()
  g.clip()
  g.fillStyle = C.tornGrain
  for (let line = y + 3 * k; line < y + h; line += 4 * k) g.fillRect(x, line, w, k)
  g.restore()
}

function drawText(g, { item, element, k, unit, zoom }) {
  const text = element.querySelector('[data-text]')
  const note = text.parentElement
  const box = {
    x: note.offsetLeft * k,
    y: note.offsetTop * k,
    w: note.offsetWidth * k,
    h: note.offsetHeight * k,
  }
  const color = hexColor(item.bgc) || TEXT_STYLES[item.ts]?.bgc
  if (item.ts === 'postit') drawPostit(g, color, box, unit)
  else if (item.ts === 'torn') drawTorn(g, color, item.id, box, k, unit)

  const style = getComputedStyle(text)
  const size = parseFloat(style.fontSize) * k
  g.font = `${item.b ? 700 : 400} ${size}px ${style.fontFamily}`
  g.fillStyle = hexColor(item.col) || INK
  g.textBaseline = 'alphabetic'
  g.textAlign = 'left'
  const ascent = g.measureText('Hg').fontBoundingBoxAscent || size * 0.8
  textLines(element, text, zoom).forEach((line) => {
    g.fillText(line.text, line.x * k, line.y * k + ascent)
  })
}

async function drawDecor(g, { item, element, k, unit }) {
  const image = element.querySelector('img')
  if (!image) return
  const x = image.offsetLeft * k
  const y = image.offsetTop * k
  const w = image.offsetWidth * k
  const h = image.offsetHeight * k
  let source = image
  const [head, data] = image.src.split(',')
  if (head === 'data:image/svg+xml') {
    // Hedef boyut yazılmazsa bazı tarayıcılar SVG'yi küçük çizip büyütür.
    const sized = decodeURIComponent(data).replace('<svg ', `<svg width="${w}" height="${h}" `)
    source = await loadImage(`${head},${encodeURIComponent(sized)}`)
  }
  const shell = element.dataset.shadow
  if (shell === 'tp') shadow(g, unit, SHADOWS.decorTape)
  else if (shell === 'sh') shadow(g, unit, SHADOWS.decorSticker)
  g.globalAlpha = clamp(+item.op || 1, 0.2, 1)
  g.drawImage(source, x, y, w, h)
  g.globalAlpha = 1
  noShadow(g)
}

const PAINTERS = { img: drawPhoto, txt: drawText, deco: drawDecor }

/**
 * @param {CanvasRenderingContext2D} g
 * @param {{item: any, element: HTMLElement, k: number, unit: number, zoom: number}} context
 *   `k`: tuval pikseli / ekran pikseli, `unit`: 1cqw'nin tuval karşılığı.
 */
export async function drawItem(g, context) {
  const { item, element, k } = context
  const paint = PAINTERS[item.t]
  if (!paint) return
  const x = element.offsetLeft * k
  const y = element.offsetTop * k
  const width = element.offsetWidth * k
  const height = element.offsetHeight * k
  g.save()
  g.translate(x + width / 2, y + height / 2)
  g.rotate(((item.r || 0) * Math.PI) / 180)
  g.translate(-width / 2, -height / 2)
  await paint(g, { ...context, width, height })
  g.restore()
}
