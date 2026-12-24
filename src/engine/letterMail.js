// @ts-check
/** Mektubu Formspree ile e-postaya gönderme: adres denetimi ve istek. Cihazda adresin yalnızca maskesi tutulur. */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Formspree formu (herkese açık bir adrestir, gizli değil). Başka bir servis için `VITE_LETTER_MAIL_URL`. */
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mbgypqvl'

/** Mail servisinin adresi. */
export const mailEndpoint = () => import.meta.env?.VITE_LETTER_MAIL_URL || FORMSPREE_ENDPOINT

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

/** Mailin konusu (Formspree `_subject` alanı). */
const SUBJECT = 'Geleceğe mektubun'

/**
 * Formspree'ye JSON gönderir (`email` alanı yanıt adresi ve otomatik yanıt alıcısıdır; `_gotcha`
 * botlar için boş bırakılan tuzak alandır).
 * @param {string} url
 * @param {{ email: string, text: string, openAt: string, openTime?: string, gotcha?: string }} payload
 * @param {typeof fetch} [request]
 * @returns {Promise<boolean>}
 */
export async function sendLetterMail(
  url,
  { email, text, openAt, openTime = '', gotcha = '' },
  request = fetch,
) {
  try {
    const response = await request(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        email: email.trim(),
        message: text,
        openAt,
        openTime,
        _subject: SUBJECT,
        _gotcha: gotcha,
      }),
    })
    return response.ok
  } catch {
    return false
  }
}
