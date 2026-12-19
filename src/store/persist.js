// @ts-check
import { openDB } from 'idb'
import { migrateState } from './migrate.js'

export const DB_NAME = 'vision-board'
export const SAVE_DEBOUNCE_MS = 400
const SAVE_RETRY_MS = 2000
const MAX_SAVE_RETRIES = 3

/** @returns {Promise<import('idb').IDBPDatabase>} */
export function openBoardDb() {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv')
      if (!db.objectStoreNames.contains('img')) db.createObjectStore('img')
    },
  })
}

/**
 * Kayıtlı pano durumunu okur ve güncel veri modeline göç ettirir. Kayıt yoksa/bozuksa
 * varsayılan boş pano döner (bkz. migrateState).
 * @param {import('idb').IDBPDatabase} db
 * @returns {Promise<import('./types.js').BoardState>}
 */
export async function loadState(db) {
  const raw = await db.get('kv', 'state')
  return migrateState(raw)
}

/**
 * Panoda referans verilmeyen (`idb:<anahtar>` olmayan) görsel blob'larını `img` deposundan siler.
 * @param {import('idb').IDBPDatabase} db
 * @param {import('./types.js').BoardState} state
 */
export async function cleanupUnusedImages(db, state) {
  const used = new Set(
    state.items
      .map((item) => /** @type {{ src?: string }} */ (item).src)
      .filter((src) => typeof src === 'string' && src.startsWith('idb:'))
      .map((src) => /** @type {string} */ (src).slice(4)),
  )
  const keys = await db.getAllKeys('img')
  await Promise.all(
    keys
      .filter((key) => !used.has(/** @type {string} */ (key)))
      .map((key) => db.delete('img', key)),
  )
}

/**
 * 400ms gecikmeli otomatik kayıt + sayfa gizlenince anında kayıt (`flush`) sağlayan yardımcı.
 * Prototipteki `save()`/`flush()` ile aynı davranış (başarısızlıkta 3 denemeye kadar 2sn'de bir tekrar).
 * @param {import('idb').IDBPDatabase} db
 * @param {(status: 'saving' | 'saved' | 'error') => void} [onStatusChange]
 */
export function createAutoSave(db, onStatusChange) {
  /** @type {ReturnType<typeof setTimeout> | null} */
  let timer = null
  let failCount = 0

  async function flush(state) {
    if (timer) clearTimeout(timer)
    timer = null
    const snapshot = JSON.parse(JSON.stringify(state))
    try {
      await db.put('kv', snapshot, 'state')
      failCount = 0
      onStatusChange?.('saved')
    } catch {
      failCount += 1
      onStatusChange?.('error')
      if (failCount < MAX_SAVE_RETRIES) {
        timer = setTimeout(() => flush(state), SAVE_RETRY_MS)
      }
    }
  }

  function schedule(state) {
    onStatusChange?.('saving')
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => flush(state), SAVE_DEBOUNCE_MS)
  }

  function cancel() {
    if (timer) clearTimeout(timer)
    timer = null
  }

  return { schedule, flush, cancel }
}
