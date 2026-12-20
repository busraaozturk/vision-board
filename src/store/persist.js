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
 * Panodaki fotoğrafların blob'larını nesne URL'lerine çevirir.
 * @param {import('idb').IDBPDatabase} db
 * @param {import('./types.js').BoardState} state
 * @returns {Promise<Record<string, string>>}
 */
export async function loadImageUrls(db, state) {
  /** @type {Record<string, string>} */
  const urls = {}
  for (const item of state.items) {
    const src = /** @type {{ src?: string }} */ (item).src
    if (!src?.startsWith('idb:')) continue
    const key = src.slice(4)
    if (urls[key]) continue
    const blob = await db.get('img', key)
    if (blob) urls[key] = URL.createObjectURL(blob)
  }
  return urls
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

  let pending = null

  async function flush(state) {
    if (timer) clearTimeout(timer)
    timer = null
    pending = null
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
    pending = state
    timer = setTimeout(() => flush(state), SAVE_DEBOUNCE_MS)
  }

  function cancel() {
    if (timer) clearTimeout(timer)
    timer = null
    pending = null
  }

  function flushPending() {
    if (pending) flush(pending)
  }

  return { schedule, flush, flushPending, cancel }
}
