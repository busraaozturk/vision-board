// @ts-check
/** Prototipten birebir aktarılan şablon yerleşimleri. Adlar `strings.templates` içindedir. */
export default {
  travel: {
    r: '9/16',
    bg: 'paper',
    items: () => {
      const P = [
        [8, 12, 44, -4, 'pin', '#c8342b'],
        [50, 31, 42, 5, 'pin', '#2f5d8a'],
        [6, 50.5, 42, -3, 'washi', '#9cc59a'],
        [50, 70, 42, 4, 'pin', '#681d32'],
      ]
      const L = [
        ['Lizbon', 56, 19, 32, 3],
        ['Kyoto', 9, 39.5, 32, -3],
        ['Kapadokya', 53, 58.5, 36, 2],
        ['Reykjavik', 9, 78.5, 34, -2],
      ]
      const out = [
        {
          t: 'txt',
          ts: 'torn',
          text: '2027 rotam',
          font: 'cp',
          fs: 4.6,
          b: true,
          al: 'center',
          col: '#291f24',
          bgc: '#fffdf7',
          x: 27,
          y: 3.2,
          w: 46,
          r: -2,
        },
        { t: 'deco', k: 'tag', col: '#c4996a', op: 1, x: 78, y: 1.5, w: 9, r: 12 },
      ]
      P.forEach(([x, y, w, r, dk, dc]) => {
        out.push({ t: 'ph', st: 'polaroid', ar: 0.88, x, y, w, r })
        if (dk === 'pin')
          out.push({
            t: 'deco',
            k: 'pin',
            col: dc,
            op: 1,
            x: x + w / 2 - 3,
            y: y - 1.2,
            w: 6,
            r: 0,
          })
        else
          out.push({
            t: 'deco',
            k: 'washi',
            col: dc,
            op: 1,
            x: x + w / 2 - 9,
            y: y - 1.6,
            w: 18,
            r: r * 2,
          })
      })
      L.forEach(([text, x, y, w, r]) =>
        out.push({
          t: 'txt',
          ts: 'torn',
          text,
          font: 'cv',
          fs: 4.4,
          b: true,
          al: 'center',
          col: '#291f24',
          bgc: '#fffdf7',
          x,
          y,
          w,
          r,
        }),
      )
      out.push({ t: 'deco', k: 'arrow', col: '#7a1f3c', op: 0.85, x: 56, y: 24.8, w: 20, r: 28 })
      out.push({ t: 'deco', k: 'arrow', col: '#7a1f3c', op: 0.85, x: 26, y: 44.2, w: 20, r: 152 })
      out.push({ t: 'deco', k: 'arrow', col: '#7a1f3c', op: 0.85, x: 58, y: 63.5, w: 20, r: 28 })
      return out
    },
  },
  mood: {
    r: '16/9',
    bg: 'paper',
    items: () => {
      const P = [
        [4, 9, 19, 0.8, -4, 'classic'],
        [25, 5, 14, 1.25, 3, 'tape'],
        [42, 11, 21, 0.74, -2, 'polaroid'],
        [67, 6, 15, 1.2, 5, 'classic'],
        [85, 30, 12, 1.3, -3, 'polaroid'],
        [5, 53, 17, 1.1, 3, 'polaroid'],
        [52, 54, 18, 0.86, -5, 'tape'],
        [73, 58, 19, 0.78, 4, 'classic'],
      ]
      const out = P.map(([x, y, w, ar, r, st]) => ({ t: 'ph', st, ar, x, y, w, r }))
      out.push(
        { t: 'deco', k: 'kraft', op: 1, x: 8.5, y: 6.2, w: 11, r: -12 },
        { t: 'deco', k: 'kraft', op: 1, x: 70.5, y: 3.4, w: 9, r: 10 },
        { t: 'deco', k: 'masking', op: 1, x: 8.5, y: 50.5, w: 10, r: -8 },
        { t: 'deco', k: 'kraft', op: 1, x: 78, y: 55.6, w: 10, r: -6 },
        { t: 'deco', k: 'clear', op: 1, x: 87, y: 27.6, w: 8, r: 6 },
      )
      out.push({
        t: 'txt',
        ts: 'hand',
        text: 'hissettiren şeyler',
        font: 'cv',
        fs: 4.4,
        b: true,
        al: 'left',
        col: '#5d4c54',
        x: 23,
        y: 61,
        w: 33,
        r: -3,
      })
      out.push({ t: 'deco', k: 'arrow', col: '#7a1f3c', op: 0.85, x: 33, y: 49, w: 13, r: -38 })
      out.push({
        t: 'txt',
        ts: 'torn',
        text: 'MOOD · 2027',
        font: 'cp',
        fs: 1.9,
        b: true,
        al: 'center',
        col: '#291f24',
        bgc: '#fffdf7',
        x: 26,
        y: 80,
        w: 21,
        r: 2,
      })
      out.push({ t: 'deco', k: 'sparks', col: '#b8862b', op: 1, x: 44.5, y: 74, w: 4.5, r: 0 })
      return out
    },
  },
  months: {
    r: '16/9',
    bg: 'paper',
    items: () => {
      const M = [
        'Ocak',
        'Şubat',
        'Mart',
        'Nisan',
        'Mayıs',
        'Haziran',
        'Temmuz',
        'Ağustos',
        'Eylül',
        'Ekim',
        'Kasım',
        'Aralık',
      ]
      const C = [
        '#8fb3d9',
        '#8fb3d9',
        '#9cc59a',
        '#9cc59a',
        '#9cc59a',
        '#f2c46d',
        '#f2c46d',
        '#f2c46d',
        '#e9a07a',
        '#e9a07a',
        '#e9a07a',
        '#8fb3d9',
      ]
      const out = [
        {
          t: 'txt',
          ts: 'plain',
          text: '2027 · Her ay bir kare',
          font: 'pf',
          fs: 2.9,
          b: true,
          al: 'center',
          col: '#291f24',
          x: 20,
          y: 2.6,
          w: 60,
          r: 0,
        },
      ]
      const cw = (100 - 8 - 10) / 6
      M.forEach((m, i) => {
        const col = i % 6,
          row = Math.floor(i / 6),
          cx = 4 + col * (cw + 2),
          x = +(cx + (cw - 12) / 2).toFixed(2),
          y = row ? 54 : 12,
          r = [-2, 1.5, -1, 2, -1.5, 1][col] * (row ? -1 : 1)
        out.push({ t: 'ph', st: 'classic', ar: 0.9, x, y, w: 12, r })
        out.push({
          t: 'deco',
          k: 'washi',
          col: C[i],
          op: 1,
          x: +(x + 2.5).toFixed(2),
          y: y - 1.4,
          w: 7,
          r: r * 3 - 3,
        })
        out.push({
          t: 'txt',
          ts: 'hand',
          text: m,
          font: 'cv',
          fs: 2.6,
          b: true,
          al: 'center',
          col: '#291f24',
          x: +cx.toFixed(2),
          y: y + 22.2,
          w: +cw.toFixed(2),
          r: 0,
        })
        out.push({
          t: 'txt',
          ts: 'plain',
          text: 'bu ay…',
          font: 'dm',
          fs: 1.25,
          b: false,
          al: 'center',
          col: '#7d7076',
          x: +cx.toFixed(2),
          y: y + 27.4,
          w: +cw.toFixed(2),
          r: 0,
        })
      })
      out.push({ t: 'deco', k: 'sparks', col: '#b8862b', op: 1, x: 77.5, y: 2, w: 3.6, r: 0 })
      return out
    },
  },
}
