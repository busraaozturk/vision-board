// @ts-check
/** Mektubu e-postaya gönderme: adres denetimi ve istek. Mektup saklanmaz; adresin yalnızca maskesi tutulur. */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const DEFAULT_ENDPOINT = '/api/letter-mail'

/**
 * Mail servisinin adresi. Canlıda yalnızca `VITE_LETTER_MAIL_URL` tanımlıysa vardır (yoksa e-posta
 * seçeneği gizlenir). Geliştirme ortamında seçenek tasarımı görmek için hep görünür; servis
 * bağlı değilse gönderim başarısız olur ve arayüz bunu söyler.
 */
export const mailEndpoint = () =>
  import.meta.env?.VITE_LETTER_MAIL_URL || (import.meta.env?.DEV ? DEFAULT_ENDPOINT : '')

/** @param {string} value */
export const isValidEmail = (value) => value.length <= 254 && EMAIL.test(value.trim())

/** @typedef {{ on: boolean, email: string, consent: boolean }} MailChoice */

/** Mail seçeneğiyle mühürlemek için gereken her şey tamam mı (seçenek kapalıysa her zaman). */
export const mailReady = (/** @type {MailChoice} */ mail) =>
  !mail.on || (isValidEmail(mail.email) && mail.consent)

/** 'ayse@gmail.com' → 'a***@gmail.com' */
export function maskEmail(value) {
  const [name, domain] = value.trim().split('@')
  return `${name[0]}***@${domain}`
}

/**
 * @param {string} url
 * @param {{ email: string, text: string, openAt: string, ics: string }} payload
 * @param {typeof fetch} [request]
 * @returns {Promise<boolean>}
 */
export async function sendLetterMail(url, payload, request = fetch) {
  try {
    const response = await request(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, email: payload.email.trim() }),
    })
    return response.ok
  } catch {
    return false
  }
}
