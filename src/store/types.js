// @ts-check

/**
 * Pano veri modeli JSDoc tipleri. bkz. docs/FEATURES.md → Veri modeli.
 * Bu dosya yalnızca tip tanımları içindir; çalışma zamanında bir şey dışa aktarmaz.
 *
 * @typedef {Object} BoardState
 * @property {string} title Pano adı
 * @property {string} bg Zemin: 'paper', '#rrggbb' ya da 'tex:<kimlik>'
 * @property {string} r Oran, ör. '16/9' | '9/16' | '1/1' | '1179/2556' | '1080/2400'
 * @property {number} v Veri modeli sürümü
 * @property {number} top En büyük z-index
 * @property {number} ts Son kayıt zamanı (ms)
 * @property {string} [pst] Son kullanılan fotoğraf stili
 * @property {string} [tst] Son kullanılan metin stili
 * @property {BoardItem[]} items Pano ögeleri
 *
 * @typedef {Object} BoardItem
 * @property {string} id
 * @property {'img'|'txt'|'deco'|'ph'} t
 * @property {number} x Yüzde (pano genişliğine göre)
 * @property {number} y Yüzde (pano yüksekliğine göre)
 * @property {number} w Yüzde (pano genişliğine göre)
 * @property {number} r Derece
 * @property {number} z
 * @property {boolean} [lock]
 * @property {string} [done] 'YYYY-MM-DD'
 */

export {}
