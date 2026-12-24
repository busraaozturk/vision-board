// @ts-check
/**
 * Emojiler: SVG içinde Unicode karakteri (`<text>`) olarak çizilir; görsel dosyası yoktur.
 * Renk alanı (`col`) bilerek yoktur: emojiler renklendirilemez, yalnızca opaklık değişir.
 */

const FONTS = "'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif"

/** @param {string} char */
const emojiSvg = (char) =>
  `<text x="50" y="76" font-size="76" text-anchor="middle" font-family="${FONTS}">${char}</text>`

/** @type {Record<string, string>} Anahtar → emoji karakteri */
export const EMOJI_CHARS = {
  'e-heart': '\u2764\uFE0F',
  'e-star': '\u2B50',
  'e-sparkles': '\u2728',
  'e-glow': '\u{1F31F}',
  'e-party': '\u{1F389}',
  'e-balloon': '\u{1F388}',
  'e-gift': '\u{1F381}',
  'e-blossom': '\u{1F338}',
  'e-tulip': '\u{1F337}',
  'e-rainbow': '\u{1F308}',
  'e-sun': '\u2600\uFE0F',
  'e-moon': '\u{1F319}',
  'e-cloud': '\u2601\uFE0F',
  'e-fire': '\u{1F525}',
  'e-muscle': '\u{1F4AA}',
  'e-pray': '\u{1F64F}',
  'e-smile': '\u{1F60A}',
  'e-lovely': '\u{1F60D}',
  'e-partyface': '\u{1F973}',
  'e-trophy': '\u{1F3C6}',
  'e-bulb': '\u{1F4A1}',
  'e-plane': '\u2708\uFE0F',
  'e-home': '\u{1F3E0}',
  'e-money': '\u{1F4B0}',
  'e-book': '\u{1F4DA}',
  'e-coffee': '\u2615',
}

export default Object.fromEntries(
  Object.entries(EMOJI_CHARS).map(([key, char]) => [
    key,
    { cat: 'emoji', vb: '0 0 100 100', w: 9, sh: 'flat', svg: () => emojiSvg(char) },
  ]),
)
