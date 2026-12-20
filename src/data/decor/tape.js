// @ts-check
/** Prototipten birebir aktarılan süs çizimleri (kendi çizimlerimiz). */
import { TD } from './shapes.js'

export default {
  masking: { cat: 'tape', img: 'masking', ar: 150 / 640, w: 22, sh: 'tp' },
  kraft: { cat: 'tape', img: 'kraft', ar: 150 / 640, w: 22, sh: 'tp' },
  clear: { cat: 'tape', img: 'clear', ar: 150 / 640, w: 22, sh: 'flat' },
  washi: {
    cat: 'tape',
    vb: '0 0 300 60',
    w: 22,
    sh: 'tp',
    col: '#e9a8a0',
    svg: (c, i) =>
      `<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".06"/></linearGradient></defs><path d="${TD}" fill="${c}" fill-opacity=".9"/><path d="${TD}" fill="url(#${i})"/>`,
  },
  stripes: {
    cat: 'tape',
    vb: '0 0 300 60',
    w: 22,
    sh: 'tp',
    col: '#8fb3d9',
    svg: (c, i) =>
      `<defs><pattern id="${i}" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="${c}"/><rect width="6" height="14" fill="#fff" fill-opacity=".55"/></pattern></defs><path d="${TD}" fill="url(#${i})" fill-opacity=".9"/>`,
  },
  dots: {
    cat: 'tape',
    vb: '0 0 300 60',
    w: 22,
    sh: 'tp',
    col: '#9cc59a',
    svg: (c, i) =>
      `<defs><pattern id="${i}" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="${c}"/><circle cx="8" cy="8" r="2.6" fill="#fff" fill-opacity=".8"/></pattern></defs><path d="${TD}" fill="url(#${i})" fill-opacity=".9"/>`,
  },
}
