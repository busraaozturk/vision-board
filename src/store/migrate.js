// @ts-check
import { isLightBackground } from '../engine/color.js'
import { createDefaultState } from './defaultState.js'

const INK = '#1f1d1a'

/** @param {string} value @returns {string | null} */
function hex(value) {
  return /^#[0-9a-f]{6}$/i.test(value || '') ? value : null
}

/** @param {import('./types.js').BoardItem} item @returns {number} */
function legacyZ(item) {
  // @ts-expect-error eski kayıtlardaki geçiş alanı (`lay`), güncel tipte yok
  return item.t === 'deco' && item.lay !== 'back' ? 100000 + item.z : item.z
}

/**
 * Prototipteki `migrate()` ile birebir aynı: eski metin ögelerini (`c` alanlı, `ts`'siz) güncel
 * stile taşır ve z-sırasını normalize eder. Items boşsa etkisizdir.
 * @param {import('./types.js').BoardState} state
 */
function migrateItems(state) {
  const light = isLightBackground(state.bg)
  for (const item of state.items) {
    // @ts-expect-error eski kayıtlardaki geçiş alanı (`c`), güncel tipte yok
    if (item.t !== 'txt' || item.ts) continue
    // @ts-expect-error eski kayıtlardaki geçiş alanı (`c`), güncel tipte yok
    const legacyColor = item.c
    item.ts = legacyColor === 'none' ? 'hand' : 'postit'
    if (legacyColor !== 'none') item.bgc = hex(legacyColor) || '#fff1a1'
    item.font = 'cv'
    item.b = true
    item.al = 'center'
    item.col = legacyColor === 'none' && !light ? '#ffffff' : INK
    delete item.c
  }

  const ordered = [...state.items].sort((a, b) => legacyZ(a) - legacyZ(b))
  ordered.forEach((item, index) => {
    item.z = index + 1
    delete item.lay
  })
  state.top = ordered.length
}

/**
 * Yüklenen ham veriyi güncel `BoardState`'e dönüştürür. `raw` geçersiz/eksikse (ilk açılış,
 * bozuk kayıt) varsayılan boş pano döner. Eski sürüm (`v` yok) kayıtlar prototipteki gibi
 * zemin 'paper'a zorlanıp `v:2`'ye yükseltilir, ardından öge/z-sırası normalize edilir.
 * @param {unknown} raw
 * @returns {import('./types.js').BoardState}
 */
export function migrateState(raw) {
  const isValid = raw && typeof raw === 'object' && Array.isArray(/** @type {any} */ (raw).items)
  const state = isValid
    ? /** @type {import('./types.js').BoardState} */ (raw)
    : createDefaultState()

  if (!state.v) {
    state.bg = 'paper'
    state.v = 2
  }

  migrateItems(state)
  return state
}
