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

/** @param {string} text @param {'year' | 'end'} option */
export function sealLetter(text, option, now = new Date()) {
  return { text, created: now.getTime(), openAt: toYmd(openDates(now)[option]), opened: 0 }
}

/** @param {{openAt: string}} letter */
export const isDue = (letter, now = new Date()) => startOfDay(now) >= fromYmd(letter.openAt)

/** @param {{openAt: string}} letter */
export function daysLeft(letter, now = new Date()) {
  const diff = fromYmd(letter.openAt).getTime() - startOfDay(now).getTime()
  return Math.max(0, Math.round(diff / DAY_MS))
}
