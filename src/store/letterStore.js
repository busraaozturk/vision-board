// @ts-check
/** "Gelecekteki bana" mektubu: kayıt (`kv` → `letter`, olmazsa localStorage) ve açık görünüm. */
import { create } from 'zustand'
import { isDue, isValidOpenDate, sealLetter } from '../engine/letter.js'
import { getBoardDb } from './boardStore.js'

const FALLBACK_KEY = 'vision-letter'

async function read() {
  try {
    const db = getBoardDb()
    if (db) return (await db.get('kv', 'letter')) || null
  } catch {
    // Veritabanı okunamazsa yedek kayda bakılır.
  }
  try {
    return JSON.parse(localStorage.getItem(FALLBACK_KEY) || 'null')
  } catch {
    return null
  }
}

async function write(letter) {
  try {
    const db = getBoardDb()
    if (db) {
      if (letter) await db.put('kv', letter, 'letter')
      else await db.delete('kv', 'letter')
      return true
    }
  } catch {
    // Aşağıdaki yedek kayıt denenir.
  }
  try {
    if (letter) localStorage.setItem(FALLBACK_KEY, JSON.stringify(letter))
    else localStorage.removeItem(FALLBACK_KEY)
    return true
  } catch {
    return false
  }
}

export const useLetterStore = create((set, get) => ({
  letter:
    /** @type {{text: string, created: number, openAt: string, openTime?: string, opened: number, mail?: string} | null} */ (
      null
    ),
  /** Son mühürlemede mail durumu (yalnızca bu oturumda, kayıt edilmez). */
  mailStatus: /** @type {'sent' | 'failed' | null} */ (null),
  view: /** @type {'write' | 'sealed' | 'read' | null} */ (null),

  async load() {
    set({ letter: await read() })
    get().check()
  },

  /** Günü gelmiş ve henüz açılmamış mektup kendiliğinden açılır. */
  check() {
    const { letter, view } = get()
    if (!letter) return
    set({ letter: { ...letter } })
    if (!view && !letter.opened && isDue(letter)) get().open()
  },

  open() {
    const { letter } = get()
    if (!letter) return set({ view: 'write' })
    if (!isDue(letter)) return set({ view: 'sealed' })
    if (!letter.opened) {
      const opened = { ...letter, opened: Date.now() }
      set({ letter: opened })
      write(opened)
    }
    set({ view: 'read' })
  },

  close: () => set({ view: null, mailStatus: null }),

  async seal(text, option, custom = '', time = '') {
    if (!text) return false
    if (option === 'custom' && !isValidOpenDate(custom, new Date(), time)) return false
    const letter = sealLetter(text, option, new Date(), custom, time)
    if (!(await write(letter))) return false
    set({ letter, view: 'sealed' })
    return true
  },

  /** Mail gitti: adresin yalnızca maskesi mektup kaydına yazılır. */
  async markMailed(masked) {
    const letter = { ...get().letter, mail: masked }
    set({ letter, mailStatus: 'sent' })
    await write(letter)
  },

  async remove() {
    await write(null)
    set({ letter: null, view: null, mailStatus: null })
  },
}))
