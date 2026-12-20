// @ts-check
/** Prototipten birebir aktarılan süs çizimleri (kendi çizimlerimiz). */
import { spark, DOOD } from './shapes.js'

export default {
  arrow: {
    cat: 'doodle',
    vb: '0 0 200 90',
    w: 16,
    sh: 'flat',
    col: '#1f1d1a',
    svg: (c) => DOOD('M10 72C48 24 112 10 182 42', c) + DOOD('M158 22l24 20l-27 10', c),
  },
  dstar: {
    cat: 'doodle',
    vb: '0 0 100 100',
    w: 9,
    sh: 'flat',
    col: '#1f1d1a',
    svg: (c) => DOOD('M50 9l11 29l31 2l-25 19l9 31l-27-18l-26 18l9-31l-25-19l32-2l12-28', c),
  },
  dheart: {
    cat: 'doodle',
    vb: '0 0 100 92',
    w: 9,
    sh: 'flat',
    col: '#c8361b',
    svg: (c) =>
      DOOD('M50 82C18 60 6 40 14 24C22 8 44 10 50 28C56 10 80 6 88 24C96 42 80 62 53 84', c),
  },
  loop: {
    cat: 'doodle',
    vb: '0 0 200 110',
    w: 20,
    sh: 'flat',
    col: '#c8361b',
    svg: (c) =>
      DOOD(
        'M150 18C90 2 20 20 14 52C8 88 90 104 150 92C196 82 198 34 150 22C120 14 80 16 58 24',
        c,
        2.8,
      ),
  },
  wave: {
    cat: 'doodle',
    vb: '0 0 200 40',
    w: 18,
    sh: 'flat',
    col: '#1f1d1a',
    svg: (c) => DOOD('M6 24C26 8 40 36 60 22S96 8 116 22S152 36 172 20S190 14 196 18', c),
  },
  sparks: {
    cat: 'doodle',
    vb: '0 0 100 100',
    w: 8,
    sh: 'flat',
    col: '#d39b2a',
    svg: (c) => DOOD(spark(40, 46, 24) + spark(76, 22, 11) + spark(78, 76, 8), c, 2.6),
  },
}
