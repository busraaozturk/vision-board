// @ts-check
/** Açılış gününü kullanıcının takvimine ekleyen dosya (.ics) ve bağlantı. Sunucu gerekmez. */

const CRLF = '\r\n'
const FOLD_AT = 74
/** Tüm gün etkinliğinde alarm, günün başlangıcından bu kadar sonra çalar. */
const ALARM_AFTER = 'PT9H'

/** @param {string} text */
const escapeText = (text) =>
  text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n')

/** RFC 5545: uzun satırlar 75 bayt sınırında katlanır (burada karakter sayısıyla, güvenli payla). */
function fold(line) {
  const parts = []
  let rest = line
  while (rest.length > FOLD_AT) {
    parts.push(rest.slice(0, FOLD_AT))
    rest = ` ${rest.slice(FOLD_AT)}`
  }
  parts.push(rest)
  return parts.join(CRLF)
}

/** @param {string} ymd 'YYYY-MM-DD' @param {number} [plusDays] */
function compactDate(ymd, plusDays = 0) {
  const [year, month, day] = ymd.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day + plusDays))
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}`
}

const EVENT_MINUTES = 30

/** 'YYYY-MM-DD' + 'HH:MM' → 'YYYYMMDDTHHMM00' (yerel saat); `plusMinutes` ileri alır. */
function compactDateTime(ymd, time, plusMinutes = 0) {
  const [year, month, day] = ymd.split('-').map(Number)
  const [hour, minute] = time.split(':').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day, hour, minute + plusMinutes))
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}00`
}

/**
 * @param {{ title: string, details: string }} text
 * @param {{ openAt: string, openTime?: string, uid?: string, now?: Date }} options
 * @returns {string}
 */
export function buildIcs(
  { title, details },
  { openAt, openTime = '', uid = crypto.randomUUID(), now = new Date() },
) {
  const stamp = `${now.toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//vision.//Gelecege mektup//TR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}@vision`,
    `DTSTAMP:${stamp}`,
    ...(openTime
      ? [
          `DTSTART:${compactDateTime(openAt, openTime)}`,
          `DTEND:${compactDateTime(openAt, openTime, EVENT_MINUTES)}`,
        ]
      : [
          `DTSTART;VALUE=DATE:${compactDate(openAt)}`,
          `DTEND;VALUE=DATE:${compactDate(openAt, 1)}`,
        ]),
    `SUMMARY:${escapeText(title)}`,
    `DESCRIPTION:${escapeText(details)}`,
    'TRANSP:TRANSPARENT',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeText(title)}`,
    `TRIGGER:${openTime ? 'PT0S' : ALARM_AFTER}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return lines.map(fold).join(CRLF) + CRLF
}

/**
 * Google Takvim'de hazır doldurulmuş etkinlik adresi (tüm gün).
 * @param {{ title: string, details: string }} text @param {string} openAt @param {string} [openTime]
 */
export function googleCalendarUrl({ title, details }, openAt, openTime = '') {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    details,
    dates: openTime
      ? `${compactDateTime(openAt, openTime)}/${compactDateTime(openAt, openTime, EVENT_MINUTES)}`
      : `${compactDate(openAt)}/${compactDate(openAt, 1)}`,
  })
  return `https://calendar.google.com/calendar/render?${params}`
}
