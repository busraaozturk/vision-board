// @ts-check
/** Prototipten birebir aktarılan süs çizimleri (kendi çizimlerimiz). */
import { LIT, DK } from './shapes.js'

export default {
  pin: {
    cat: 'acc',
    vb: '0 0 64 64',
    w: 5.5,
    sh: 'flat',
    col: '#c8342b',
    svg: (c, i) =>
      `<defs><radialGradient id="${i}a" cx=".34" cy=".3" r=".78"><stop offset="0" stop-color="${LIT(c, 0.62)}"/><stop offset=".33" stop-color="${c}"/><stop offset=".85" stop-color="${DK(c, 0.42)}"/><stop offset="1" stop-color="${DK(c, 0.3)}"/></radialGradient><linearGradient id="${i}b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7b8188"/><stop offset=".45" stop-color="#f2f4f6"/><stop offset="1" stop-color="#5f656c"/></linearGradient><filter id="${i}f" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.4"/></filter><filter id="${i}g" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.1"/></filter></defs><path d="M30 34L47 58" stroke="#2a1a12" stroke-opacity=".32" stroke-width="2.4" stroke-linecap="round" filter="url(#${i}g)"/><ellipse cx="32" cy="32" rx="16" ry="14" fill="#2a1a12" opacity=".34" filter="url(#${i}f)"/><path d="M27 31L32 41" stroke="url(#${i}b)" stroke-width="2.2" stroke-linecap="round"/><circle cx="26" cy="25" r="16.5" fill="url(#${i}a)"/><circle cx="26" cy="25" r="16" fill="none" stroke="${DK(c, 0.45)}" stroke-opacity=".35"/><path d="M13.5 32a14.5 14.5 0 0 0 23 3.5" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="20" cy="18" rx="6" ry="3.6" transform="rotate(-32 20 18)" fill="#fff" opacity=".8" filter="url(#${i}g)"/><circle cx="18.6" cy="17.2" r="1.4" fill="#fff"/>`,
  },
  clip: {
    cat: 'acc',
    vb: '0 0 42 114',
    w: 4,
    sh: 'flat',
    col: '#a7adb4',
    svg: (c, i) => {
      const d = 'M15 40v52a7 7 0 0 0 14 0V24a10 10 0 0 0-20 0v68a13 13 0 0 0 26 0V32'
      return `<defs><filter id="${i}g" x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation="1.2"/></filter></defs><path d="${d}" transform="translate(2.4 3)" fill="none" stroke="#2a1a12" stroke-opacity=".28" stroke-width="3.2" stroke-linecap="round" filter="url(#${i}g)"/><path d="${d}" fill="none" stroke="${DK(c, 0.42)}" stroke-width="3.6" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/><path d="${d}" transform="translate(-.55 -.55)" fill="none" stroke="${LIT(c, 0.75)}" stroke-width=".9" stroke-linecap="round" stroke-opacity=".95"/>`
    },
  },
  peg: {
    cat: 'acc',
    vb: '0 0 42 132',
    w: 4.5,
    sh: 'sh',
    col: '#d4ad79',
    svg: (c, i) =>
      `<defs><filter id="${i}w" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.1 .03" numOctaves="3" seed="11" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .33  0 0 0 0 .2  0 0 0 0 .09  1.6 0 0 0 -.62" result="g"/><feComposite in="g" in2="SourceGraphic" operator="in" result="gg"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="gg"/></feMerge></filter><linearGradient id="${i}s" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".2"/><stop offset=".35" stop-color="#fff" stop-opacity=".22"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient><linearGradient id="${i}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9ecef"/><stop offset=".45" stop-color="#9aa1a8"/><stop offset="1" stop-color="#5d636a"/></linearGradient></defs><g filter="url(#${i}w)"><path d="M4 8q0-6 6-6h6q4 0 4 5v53l-2 6v58q0 6-5 6h-4q-5 0-5-6z" fill="${c}"/><path d="M22 7q0-5 4-5h6q6 0 6 6v116q0 6-5 6h-4q-5 0-5-6V66l-2-6z" fill="${DK(c, 0.06)}"/></g><path d="M4 8q0-6 6-6h6q4 0 4 5v53l-2 6v58q0 6-5 6h-4q-5 0-5-6z" fill="url(#${i}s)"/><path d="M22 7q0-5 4-5h6q6 0 6 6v116q0 6-5 6h-4q-5 0-5-6V66l-2-6z" fill="url(#${i}s)"/><path d="M20 30h2M20 98h2" stroke="${DK(c, 0.45)}" stroke-width="1.2"/><rect x="1.5" y="57" width="39" height="13" rx="5" fill="url(#${i}m)"/><path d="M3 60.5Q21 58.5 39 60.5M3 63.5Q21 61.5 39 63.5M3 66.5Q21 64.5 39 66.5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".8"/><path d="M7 57L9 40M35 57L33 40" stroke="url(#${i}m)" stroke-width="1.8" stroke-linecap="round"/>`,
  },
  binder: {
    cat: 'acc',
    vb: '0 0 84 106',
    w: 7,
    sh: 'sh',
    col: '#1f1f24',
    svg: (c, i) => {
      const h = 'M25 52L18 9Q17.5 4 23 4H61Q66.5 4 66 9L59 52'
      return `<defs><linearGradient id="${i}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${LIT(c, 0.3)}"/><stop offset=".25" stop-color="${c}"/><stop offset="1" stop-color="${DK(c, 0.35)}"/></linearGradient><linearGradient id="${i}h" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".3" stop-color="#fff" stop-opacity=".22"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><path d="${h}" fill="none" stroke="#5d636a" stroke-width="3.8" stroke-linejoin="round"/><path d="${h}" fill="none" stroke="#c3c8cd" stroke-width="2.4" stroke-linejoin="round"/><path d="${h}" transform="translate(-.5 -.5)" fill="none" stroke="#fff" stroke-width=".8" stroke-opacity=".9" stroke-linejoin="round"/><path d="M8 48H76L70 102H14Z" fill="url(#${i}b)"/><path d="M8 48H76L70 102H14Z" fill="url(#${i}h)"/><path d="M8 48H76L74.6 56H9.4Z" fill="${DK(c, 0.3)}"/><path d="M8.5 48.6H75.5" stroke="#fff" stroke-opacity=".28" stroke-width="1"/><ellipse cx="25" cy="52" rx="3" ry="1.8" fill="#0c0c0e"/><ellipse cx="59" cy="52" rx="3" ry="1.8" fill="#0c0c0e"/><path d="M14.5 101H69.5" stroke="#000" stroke-opacity=".35" stroke-width="1.4"/>`
    },
  },
  magnet: {
    cat: 'acc',
    vb: '0 0 64 66',
    w: 6,
    sh: 'sh',
    col: '#e7b13f',
    svg: (c, i) =>
      `<defs><radialGradient id="${i}a" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="${LIT(c, 0.45)}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${DK(c, 0.18)}"/></radialGradient><filter id="${i}g" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.6"/></filter></defs><circle cx="32" cy="36" r="26" fill="${DK(c, 0.38)}"/><circle cx="32" cy="32.5" r="26" fill="url(#${i}a)"/><circle cx="32" cy="32.5" r="25.4" fill="none" stroke="${DK(c, 0.35)}" stroke-opacity=".45" stroke-width="1.2"/><circle cx="32" cy="32.5" r="21" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="1"/><path d="M14 22a21 21 0 0 1 20-11" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="3.4" stroke-linecap="round" filter="url(#${i}g)"/>`,
  },
  tag: {
    cat: 'acc',
    vb: '0 -26 76 146',
    w: 7,
    sh: 'sh',
    col: '#c4996a',
    svg: (c, i) =>
      `<defs><filter id="${i}p" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .3  0 0 0 0 .2  0 0 0 0 .1  1.3 0 0 0 -.55" result="g"/><feComposite in="g" in2="SourceGraphic" operator="in" result="gg"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="gg"/></feMerge></filter><linearGradient id="${i}l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".08"/></linearGradient><filter id="${i}g" x="-60%" y="-20%" width="220%" height="140%"><feGaussianBlur stdDeviation="1.2"/></filter></defs><path d="M38 30C30 12 47 0 41-26" fill="none" stroke="#2a1a12" stroke-opacity=".25" stroke-width="2.6" transform="translate(3 3)" filter="url(#${i}g)"/><path fill-rule="evenodd" d="M14 36L28 14H48L62 36V112Q62 118 56 118H20Q14 118 14 112ZM38 26a5 5 0 1 0 0 10a5 5 0 1 0 0-10z" fill="${c}" filter="url(#${i}p)"/><path fill-rule="evenodd" d="M14 36L28 14H48L62 36V112Q62 118 56 118H20Q14 118 14 112ZM38 26a5 5 0 1 0 0 10a5 5 0 1 0 0-10z" fill="url(#${i}l)" stroke="${DK(c, 0.28)}" stroke-opacity=".45" stroke-width=".8"/><circle cx="38" cy="31" r="7.2" fill="none" stroke="#6b7178" stroke-width="3.6"/><circle cx="38" cy="31" r="7.2" fill="none" stroke="#d3d7db" stroke-width="2.2"/><path d="M33 27.5a6.5 6.5 0 0 1 7-3.5" fill="none" stroke="#fff" stroke-width="1" stroke-linecap="round"/><path d="M38 31C30 12 47 0 41-26" fill="none" stroke="#d9c8a2" stroke-width="2.6" stroke-linecap="round"/><path d="M38 31C30 12 47 0 41-26" fill="none" stroke="#a48a5c" stroke-width="2.6" stroke-dasharray="1.6 2.2"/>`,
  },
}
