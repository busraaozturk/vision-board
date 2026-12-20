// @ts-check
/** Prototipten birebir aktarılan süs çizimleri (kendi çizimlerimiz). */
import { stk, sunRays, ring, starPts } from './shapes.js'

export default {
  sun: {
    cat: 'sticker',
    vb: '0 0 120 120',
    w: 9,
    sh: 'sh',
    col: '#f2b441',
    svg: (c) =>
      stk(
        `<path d="${sunRays()}" fill="${c}"/><circle cx="60" cy="60" r="28" fill="${c}"/><circle cx="52" cy="52" r="9" fill="#fff" fill-opacity=".3"/>`,
        10,
      ),
  },
  flower: {
    cat: 'sticker',
    vb: '0 0 120 120',
    w: 9,
    sh: 'sh',
    col: '#f4a6b7',
    svg: (c) =>
      stk(
        [0, 60, 120, 180, 240, 300]
          .map(
            (a) =>
              `<ellipse cx="60" cy="33" rx="15" ry="24" transform="rotate(${a} 60 60)" fill="${c}"/>`,
          )
          .join('') + `<circle cx="60" cy="60" r="15" fill="#f6c453"/>`,
        10,
      ),
  },
  moon: {
    cat: 'sticker',
    vb: '0 0 100 100',
    w: 8,
    sh: 'sh',
    col: '#f3d27a',
    svg: (c) => stk(`<path d="M60 10A40 40 0 1 0 90 72A32 32 0 1 1 60 10Z" fill="${c}"/>`, 10),
  },
  leaf: {
    cat: 'sticker',
    vb: '0 0 100 120',
    w: 7,
    sh: 'sh',
    col: '#8fb07a',
    svg: (c) =>
      stk(
        `<path d="M50 112C10 82 12 30 50 8C88 30 90 82 50 112Z" fill="${c}"/><path d="M50 106V22M50 50L34 36M50 70L66 54M50 88L36 76" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.4" stroke-linecap="round"/>`,
        10,
      ),
  },
  rainbow: {
    cat: 'sticker',
    vb: '0 0 140 80',
    w: 11,
    sh: 'sh',
    svg: () =>
      stk(
        `<path d="${ring(70, 74, 52, 64)}" fill="#e98b7a"/><path d="${ring(70, 74, 40, 52)}" fill="#f2c46d"/><path d="${ring(70, 74, 28, 40)}" fill="#9cc59a"/><path d="${ring(70, 74, 16, 28)}" fill="#8fb3d9"/>`,
        10,
      ),
  },
  badge: {
    cat: 'sticker',
    vb: '0 0 110 110',
    w: 8,
    sh: 'sh',
    col: '#ff8c5a',
    svg: (c) =>
      stk(
        `<polygon points="${starPts(55, 58, 44, 20)}" fill="${c}" stroke="${c}" stroke-width="8" stroke-linejoin="round"/>`,
        18,
      ),
  },
}
