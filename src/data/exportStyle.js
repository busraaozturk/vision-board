// @ts-check
/**
 * İndirilen görselin gölge ve kâğıt renkleri. Tuval CSS sınıflarını okuyamadığı için burada;
 * `styles/tokens.css` ve bileşen stilleriyle birlikte güncellenmeli.
 * Gölge: [dikey kayma (cqw), bulanıklık (cqw), saydamlık].
 */
export const SHADOWS = {
  photo: [0.4, 0.8, 0.22],
  postit: [0.7, 0.8, 0.24],
  torn: [0.35, 0.5, 0.2],
  decorTape: [0.15, 0.25, 0.18],
  decorSticker: [0.35, 0.5, 0.28],
}

export const shadowColor = (alpha) => `rgba(50,35,20,${alpha})`

export const EXPORT_COLORS = {
  paper: '#faf8f5',
  paperLight: 'rgba(255,255,255,.45)',
  paperShade: 'rgba(214,204,190,.16)',
  tapeShadow: 'rgba(0,0,0,.08)',
  tapeLight: 'rgba(244,236,214,.82)',
  tapeDark: 'rgba(236,226,200,.82)',
  noteFold: 'rgba(0,0,0,.055)',
  noteShine: 'rgba(255,255,255,.28)',
  noteCorner: 'rgba(0,0,0,.05)',
  noteCornerLight: 'rgba(255,255,255,.45)',
  tornGrain: 'rgba(120,100,70,.025)',
  clear: 'rgba(0,0,0,0)',
  stampInk: '#a3213f',
}
