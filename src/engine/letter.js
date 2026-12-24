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

/** Seçilebilecek ilk gün (bugün) ve son gün (10 yıl sonrası), 'YYYY-MM-DD'. */
export function dateLimits(now = new Date()) {
  const today = startOfDay(now)
  return {
    min: toYmd(today),
    max: toYmd(new Date(today.getFullYear() + MAX_YEARS, today.getMonth(), today.getDate())),
  }
}

/** @param {string} value 'HH:MM' */
const isTime = (value) => /^([01]\d|2[0-3]):[0-5]\d$/.test(value)

/** Gün ve (varsa) saatten açılış anı; saat yoksa o günün başlangıcı. */
export function openMoment(openAt, openTime = '') {
  const day = fromYmd(openAt)
  if (!isTime(openTime)) return day
  const [hour, minute] = openTime.split(':').map(Number)
  return new Date(day.getFullYear(), day.getMonth(), day.getDate(), hour, minute)
}

/**
 * Kullanıcının kendi seçtiği gün (ve isteğe bağlı saat) geçerli mi: gerçek bir tarih, bugünden
 * önce değil, 10 yıldan uzak değil; saat verildiyse ve gün bugünse saat henüz gelmemiş olmalı.
 */
export function isValidOpenDate(value, now = new Date(), time = '') {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = fromYmd(value)
  if (Number.isNaN(date.getTime()) || toYmd(date) !== value) return false
  const { min, max } = dateLimits(now)
  if (value < min || value > max) return false
  if (time === '') return value > min
  if (!isTime(time)) return false
  return openMoment(value, time).getTime() > now.getTime()
}

/**
 * @param {string} text
 * @param {'year' | 'end' | 'custom'} option
 * @param {Date} [now]
 * @param {string} [custom] 'custom' seçildiyse 'YYYY-MM-DD'
 * @param {string} [time] 'custom' seçildiyse isteğe bağlı 'HH:MM'
 */
export function sealLetter(text, option, now = new Date(), custom = '', time = '') {
  const openAt = option === 'custom' ? custom : toYmd(openDates(now)[option])
  const openTime = option === 'custom' && isTime(time) ? time : ''
  return { text, created: now.getTime(), openAt, openTime, opened: 0 }
}

/** @param {{openAt: string, openTime?: string}} letter */
export const isDue = (letter, now = new Date()) =>
  now.getTime() >= openMoment(letter.openAt, letter.openTime).getTime()

/** @param {{openAt: string}} letter */
export function daysLeft(letter, now = new Date()) {
  const diff = fromYmd(letter.openAt).getTime() - startOfDay(now).getTime()
  return Math.max(0, Math.round(diff / DAY_MS))
}
