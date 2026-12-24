// @ts-check
/** "Gelecekteki bana" mektubu: kayıt (`kv` → `letter`, olmazsa localStorage) ve açık görünüm. */
import { create } from 'zustand'
import { strings } from '../data/strings.js'
import { composeMail, copyToClipboard, mailBody, openMailto } from '../engine/letterMail.js'
import { formatDate, fromYmd } from '../engine/stamp.js'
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
    /** @type {{text: string, created: number, openAt: string, openTime?: string, opened: number} | null} */ (
      null
    ),
  /** Son mühürlemede mail durumu (yalnızca bu oturumda, kayıt edilmez): mail uygulaması açıldı mı. */
  mailStatus: /** @type {'opened' | 'failed' | null} */ (null),
  /** Mail seçilen adres; cihaza yazılmaz, pencere kapanınca silinir ("Tekrar aç" için). */
  mailTo: '',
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

  close: () => set({ view: null, mailStatus: null, mailTo: '' }),

  async seal(text, option, custom = '', time = '') {
    if (!text) return false
    if (option === 'custom' && !isValidOpenDate(custom, new Date(), time)) return false
    const letter = sealLetter(text, option, new Date(), custom, time)
    if (!(await write(letter))) return false
    set({ letter, view: 'sealed' })
    return true
  },

  /** Mektubun mail gövdesi: metin, açılış tarihi (ve saati) ve "açılış gününe kadar açma" notu. */
  mailText() {
    const { letter } = get()
    if (!letter) return ''
    const t = strings.letter.mail
    const openLine = strings.letter.openDate(formatDate(fromYmd(letter.openAt)), letter.openTime)
    return mailBody(letter.text, openLine, t.bodyNote)
  },

  /**
   * Kullanıcının mail uygulamasını `mailto:` ile açar. Mektup bundan önce mühürlenmiş olmalıdır.
   * Gövde çok uzunsa mektup panoya kopyalanır; kopyalama olmazsa durum `failed` olur.
   */
  async openMail(email) {
    const t = strings.letter.mail
    const { href, copy } = composeMail({
      email,
      subject: t.subject,
      body: get().mailText(),
      shortBody: t.shortBody,
    })
    set({ mailTo: email.trim() })
    if (copy !== null && !(await copyToClipboard(copy))) return set({ mailStatus: 'failed' })
    openMailto(href)
    set({ mailStatus: 'opened' })
  },

  async remove() {
    await write(null)
    set({ letter: null, view: null, mailStatus: null, mailTo: '' })
  },
}))
