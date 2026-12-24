// @ts-check
/** Mektubu kullanıcının kendi mail uygulamasıyla (`mailto:`) göndermek: adres denetimi ve bağlantı kurma. Hiçbir şey sunucuya gitmez. */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Tam `mailto:` bağlantısı bu uzunluğu aşarsa mektup panoya kopyalanır (bazı mail uygulamaları ve tarayıcılar uzun bağlantıları keser). */
export const MAILTO_LIMIT = 1800

/** @param {string} value */
export const isValidEmail = (value) => value.length <= 254 && EMAIL.test(value.trim())

/** @typedef {{ on: boolean, email: string, consent: boolean }} MailChoice */

/** Mail seçeneğiyle mühürlemek için gereken her şey tamam mı (seçenek kapalıysa her zaman). */
export const mailReady = (/** @type {MailChoice} */ mail) =>
  !mail.on || (isValidEmail(mail.email) && mail.consent)

/** Satır sonlarını mail uygulamalarının beklediği CRLF'ye çevirir. */
const crlf = (/** @type {string} */ value) => value.replace(/\r\n|\r|\n/g, '\r\n')

/**
 * Mailin gövdesi: mektup + açılış tarihi (ve saati) + "açılış gününe kadar açma" notu.
 * @param {string} text
 * @param {string} openLine "Açılış tarihi: …" satırı
 * @param {string} note
 */
export const mailBody = (text, openLine, note) => crlf(`${text}\n\n${openLine}\n${note}`)

/**
 * `mailto:` bağlantısı; konu ve gövde `encodeURIComponent` ile kodlanır (satır sonu `%0D%0A`).
 * @param {string} email
 * @param {string} subject
 * @param {string} body
 */
export const buildMailto = (email, subject, body) =>
  `mailto:${email.trim()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

/**
 * Mail bağlantısını kurar. Tam bağlantı çok uzunsa gövde kısa metinle değişir ve mektup
 * (`copy`) panoya kopyalanmak üzere ayrıca döner.
 * @param {{ email: string, subject: string, body: string, shortBody: string }} parts
 * @returns {{ href: string, copy: string | null }}
 */
export function composeMail({ email, subject, body, shortBody }) {
  const full = buildMailto(email, subject, body)
  if (full.length <= MAILTO_LIMIT) return { href: full, copy: null }
  return { href: buildMailto(email, subject, crlf(shortBody)), copy: body }
}

/**
 * Bağlantıyı bir `<a>` tıklamasıyla açar (sayfadan ayrılmaz; mail uygulaması açılır).
 * @param {string} href
 */
export function openMailto(href) {
  const link = document.createElement('a')
  link.href = href
  link.rel = 'noopener'
  link.style.display = 'none'
  document.body.append(link)
  link.click()
  link.remove()
}

/**
 * Metni panoya kopyalar; olmazsa `false`.
 * @param {string} value
 * @returns {Promise<boolean>}
 */
export async function copyToClipboard(value) {
  try {
    await navigator.clipboard.writeText(value)
    return true
  } catch {
    return false
  }
}
