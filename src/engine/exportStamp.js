// @ts-check
/** Damgayı tuvale çizer (prototipteki `drawStamp`). Ölçüler ekrandaki damgadan okunur. */
import { EXPORT_COLORS } from '../data/exportStyle.js'
import { loadImage } from './image.js'

const FONT = '"Courier Prime",ui-monospace,monospace'

export async function drawStamp(g, stamp, width, height, k, grain) {
  const size = parseFloat(getComputedStyle(stamp).fontSize) * k
  const sw = stamp.offsetWidth * k
  const sh = stamp.offsetHeight * k
  const pad = Math.ceil(size * 0.3)
  const canvas = document.createElement('canvas')
  canvas.width = Math.ceil(sw + pad * 2)
  canvas.height = Math.ceil(sh + pad * 2)
  const o = /** @type {CanvasRenderingContext2D} */ (canvas.getContext('2d'))
  o.translate(pad, pad)
  o.strokeStyle = o.fillStyle = EXPORT_COLORS.stampInk
  const frame = (x, y, w, h, radius) => {
    o.beginPath()
    if (o.roundRect) o.roundRect(x, y, w, h, radius)
    else o.rect(x, y, w, h)
  }
  const line = size * 0.09
  o.lineWidth = line
  frame(line / 2, line / 2, sw - line, sh - line, size * 0.22)
  o.stroke()
  o.lineWidth = size * 0.04
  const inset = line + size * 0.16
  frame(inset, inset, sw - 2 * inset, sh - 2 * inset, size * 0.14)
  o.stroke()

  o.textAlign = 'center'
  o.textBaseline = 'alphabetic'
  const [label, date] = [stamp.firstChild?.textContent || '', stamp.querySelector('small')]
  o.letterSpacing = `${size * 0.06}px`
  o.font = `700 ${size}px ${FONT}`
  const top = line + size * 0.32
  o.fillText(label, sw / 2, top + (o.measureText(label).fontBoundingBoxAscent || size * 0.8))
  const small = size * 0.58
  o.letterSpacing = `${small * 0.1}px`
  o.font = `700 ${small}px ${FONT}`
  const ascent = o.measureText('A').fontBoundingBoxAscent || small * 0.8
  o.fillText(date?.textContent || '', sw / 2, top + size * 1.05 + small * 0.18 + ascent)

  if (grain) {
    const pattern = o.createPattern(await loadImage(grain), 'repeat')
    if (pattern) {
      pattern.setTransform(new DOMMatrix().scale((90 * k) / 96))
      o.setTransform(1, 0, 0, 1, 0, 0)
      o.globalCompositeOperation = 'destination-in'
      o.fillStyle = pattern
      o.fillRect(0, 0, canvas.width, canvas.height)
    }
  }
  g.save()
  g.translate(width / 2, height / 2)
  g.rotate((-12 * Math.PI) / 180)
  g.globalAlpha = 0.9
  g.drawImage(canvas, -sw / 2 - pad, -sh / 2 - pad)
  g.restore()
}
