// @ts-check
/** Prototipten birebir aktarılan şablon yerleşimleri. Adlar `strings.templates` içindedir. */
export default {
  word: {
    r: '1/1',
    bg: 'paper',
    items: () => [
      { t: 'ph', st: 'polaroid', ar: 1.05, x: 6, y: 7, w: 25, r: -5 },
      { t: 'ph', st: 'tape', ar: 1.3, x: 69, y: 6, w: 24, r: 4 },
      { t: 'ph', st: 'classic', ar: 0.72, x: 37, y: 66, w: 27, r: -2 },
      { t: 'deco', k: 'washi', col: '#e9a8a0', op: 1, x: 10.5, y: 4.2, w: 16, r: -9 },
      { t: 'deco', k: 'pin', col: '#681d32', op: 1, x: 47.8, y: 63.4, w: 4.6, r: 0 },
      {
        t: 'txt',
        ts: 'plain',
        text: 'YILIN KELİMESİ',
        font: 'dm',
        fs: 1.9,
        b: true,
        al: 'center',
        col: '#7d7076',
        x: 32,
        y: 29.5,
        w: 36,
        r: 0,
      },
      {
        t: 'txt',
        ts: 'plain',
        text: 'SAKİN',
        font: 'pf',
        fs: 12.5,
        b: true,
        al: 'center',
        col: '#291f24',
        x: 17,
        y: 33,
        w: 66,
        r: 0,
      },
      { t: 'deco', k: 'wave', col: '#7a1f3c', op: 0.9, x: 36, y: 49.2, w: 28, r: -1 },
      {
        t: 'txt',
        ts: 'hand',
        text: "2027'de böyle hissetmek istiyorum",
        font: 'cv',
        fs: 3.6,
        b: false,
        al: 'center',
        col: '#5d4c54',
        x: 22,
        y: 55.5,
        w: 56,
        r: -1,
      },
      { t: 'deco', k: 'sparks', col: '#b8862b', op: 1, x: 79, y: 36, w: 8, r: 0 },
    ],
  },
  six: {
    r: '16/9',
    bg: 'paper',
    items: () => {
      const A = [
        ['SAĞLIK', 'Bedenim için\nbir hedef', '#d9f0cf', 'tape', 'washi', '#9cc59a'],
        ['KARİYER', 'Ulaşmak\nistediğim yer', '#cfe3f7', 'polaroid', 'pin', '#2f5d8a'],
        ['İLİŞKİLER', 'Yanımda olmasını\nistediklerim', '#ffd9cc', 'classic', 'stripes', '#e9a8a0'],
        ['SEYAHAT', 'Gitmek\nistediğim yer', '#fff1a1', 'polaroid', 'pin', '#c8342b'],
        ['ÖĞRENME', 'Öğrenmek\nistediğim şey', '#e6e0ff', 'tape', 'kraft', null],
        ['PARA', 'Biriktirmek\nistediğim', '#fde3bd', 'classic', 'magnet', '#e7b13f'],
      ]
      const out = [
        {
          t: 'txt',
          ts: 'plain',
          text: 'Hayatımın altı alanı',
          font: 'pf',
          fs: 3.1,
          b: true,
          al: 'center',
          col: '#291f24',
          x: 25,
          y: 3,
          w: 50,
          r: 0,
        },
        { t: 'deco', k: 'sparks', col: '#b8862b', op: 1, x: 73, y: 2.5, w: 4.2, r: 0 },
      ]
      A.forEach(([h, q, pc, st, dk, dc], i) => {
        const cx = 6 + (i % 3) * 32,
          ry = i < 3 ? 14 : 56,
          pr = [-3, 2, -2, 3, -2, 2][i],
          nr = [4, -3, 3, -4, 3, -3][i]
        out.push({ t: 'ph', st, ar: 1, x: cx + 1, y: ry, w: 15, r: pr })
        if (dk === 'pin' || dk === 'magnet')
          out.push({
            t: 'deco',
            k: dk,
            col: dc,
            op: 1,
            x: cx + 1 + 7.5 - (dk === 'pin' ? 2.3 : 2.5),
            y: ry - 1.6,
            w: dk === 'pin' ? 4.6 : 5,
            r: 0,
          })
        else
          out.push({
            t: 'deco',
            k: dk,
            col: dc,
            op: 1,
            x: cx + 1 + 7.5 - 6,
            y: ry - 2.6,
            w: 12,
            r: pr * 2 - 4,
          })
        out.push({
          t: 'txt',
          ts: 'postit',
          text: h + '\n' + q,
          font: 'cv',
          fs: 1.75,
          b: true,
          al: 'center',
          col: '#291f24',
          bgc: pc,
          x: cx + 12,
          y: ry + 12,
          w: 14,
          r: nr,
        })
      })
      return out
    },
  },
  lock: {
    r: '1179/2556',
    bg: 'paper',
    items: () => [
      {
        t: 'txt',
        ts: 'hand',
        text: 'Her gün biraz daha cesur',
        font: 'cv',
        fs: 6.4,
        b: true,
        al: 'center',
        col: '#5d4c54',
        x: 6,
        y: 24.2,
        w: 88,
        r: -1.5,
      },
      { t: 'ph', st: 'polaroid', ar: 1.12, x: 22, y: 31.5, w: 56, r: -2 },
      { t: 'deco', k: 'washi', col: '#e9a8a0', op: 1, x: 38, y: 30.2, w: 24, r: -5 },
      { t: 'ph', st: 'classic', ar: 1.05, x: 7, y: 62.5, w: 38, r: -5 },
      { t: 'ph', st: 'tape', ar: 1.2, x: 55, y: 61.5, w: 38, r: 4 },
      { t: 'deco', k: 'pin', col: '#681d32', op: 1, x: 22.8, y: 61.4, w: 7, r: 0 },
      { t: 'deco', k: 'sparks', col: '#b8862b', op: 1, x: 82, y: 21.6, w: 10, r: 0 },
    ],
  },
}
