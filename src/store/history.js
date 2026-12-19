// @ts-check

/** Bir geçmiş yığınındaki en fazla kayıt sayısı (prototipteki `hist`/`fut` dizileriyle aynı sınır). */
export const HISTORY_LIMIT = 80

/**
 * Geri al / ileri al için saf bir geçmiş yapısı. Prototipteki `hist`/`fut` JSON metin yığınlarıyla
 * birebir aynı mantık: her commit öncesi mevcut durumun JSON anlık görüntüsü `past`'e eklenir,
 * `future` temizlenir; `undo`/`redo` bu yığınlar arasında anlık görüntü taşır.
 * @returns {{past: string[], future: string[]}}
 */
export function createHistory() {
  return { past: [], future: [] }
}

/**
 * `snapshot`'ı geçmişe ekler ve ileri al yığınını temizler (yeni bir dal açıldığı için).
 * @param {{past: string[], future: string[]}} history
 * @param {string} snapshot JSON.stringify edilmiş durum
 * @returns {{past: string[], future: string[]}}
 */
export function pushSnapshot(history, snapshot) {
  const past = [...history.past, snapshot].slice(-HISTORY_LIMIT)
  return { past, future: [] }
}

/**
 * Geri alır: `past`'in son kaydını çıkarır, `current`'ı `future`'a koyar.
 * Geçmiş boşsa `null` döner (değişiklik yok).
 * @param {{past: string[], future: string[]}} history
 * @param {string} current JSON.stringify edilmiş mevcut durum
 * @returns {{history: {past: string[], future: string[]}, snapshot: string} | null}
 */
export function undo(history, current) {
  if (history.past.length === 0) return null
  const past = history.past.slice(0, -1)
  const snapshot = history.past[history.past.length - 1]
  const future = [...history.future, current]
  return { history: { past, future }, snapshot }
}

/**
 * İleri alır: `future`'ın son kaydını çıkarır, `current`'ı `past`'e koyar.
 * İleri al yığını boşsa `null` döner (değişiklik yok).
 * @param {{past: string[], future: string[]}} history
 * @param {string} current JSON.stringify edilmiş mevcut durum
 * @returns {{history: {past: string[], future: string[]}, snapshot: string} | null}
 */
export function redo(history, current) {
  if (history.future.length === 0) return null
  const future = history.future.slice(0, -1)
  const snapshot = history.future[history.future.length - 1]
  const past = [...history.past, current]
  return { history: { past, future }, snapshot }
}
