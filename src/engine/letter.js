// @ts-check
/** "Gelecekteki bana" mektubunun tarih hesapları (prototipteki `ltDates`, `ltDue`, `ltDays`). */
import { fromYmd, toYmd } from './stamp.js'

const DAY_MS = 86_400_000
const NOVEMBER = 10

const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate())

/** Bir yıl sonrası ya da yıl sonu; kasımdan sonra "yıl sonu" gelecek yıldır. */
export function openDates(now = new Date()) {
  const today = startOfDay(now)
  const endYear = today.getMonth() >= NOVEMBER ? today.getFullYear() + 1 : today.getFullYear()
  return {
    year: new Date(today.getFullYear() + 1, today.getMonth(), today.getDate()),
    end: new Date(endYear, 11, 31),
  }
}

const MAX_YEARS = 10

/** Seçilebilecek ilk gün (yarın) ve son gün (10 yıl sonrası), 'YYYY-MM-DD'. */
export function dateLimits(now = new Date()) {
  const today = startOfDay(now)
  return {
    min: toYmd(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1)),
    max: toYmd(new Date(today.getFullYear() + MAX_YEARS, today.getMonth(), today.getDate())),
  }
}

/** Kullanıcının kendi seçtiği gün geçerli mi: gerçek bir tarih, yarından önce değil, 10 yıldan uzak değil. */
export function isValidOpenDate(value, now = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = fromYmd(value)
  if (Number.isNaN(date.getTime()) || toYmd(date) !== value) return false
  const { min, max } = dateLimits(now)
  return value >= min && value <= max
}

/**
 * @param {string} text
 * @param {'year' | 'end' | 'custom'} option
 * @param {Date} [now]
 * @param {string} [custom] 'custom' seçildiyse 'YYYY-MM-DD'
 */
export function sealLetter(text, option, now = new Date(), custom = '') {
  const openAt = option === 'custom' ? custom : toYmd(openDates(now)[option])
  return { text, created: now.getTime(), openAt, opened: 0 }
}

/** @param {{openAt: string}} letter */
export const isDue = (letter, now = new Date()) => startOfDay(now) >= fromYmd(letter.openAt)

/** @param {{openAt: string}} letter */
export function daysLeft(letter, now = new Date()) {
  const diff = fromYmd(letter.openAt).getTime() - startOfDay(now).getTime()
  return Math.max(0, Math.round(diff / DAY_MS))
}
