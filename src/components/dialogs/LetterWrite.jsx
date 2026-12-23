// @ts-check
import { useState } from 'react'
import { strings } from '../../data/strings.js'
import { buildIcs } from '../../engine/calendar.js'
import { dateLimits, isValidOpenDate, openDates } from '../../engine/letter.js'
import { mailEndpoint, mailReady, maskEmail, sendLetterMail } from '../../engine/letterMail.js'
import { playSound } from '../../engine/sounds.js'
import { formatDate, fromYmd } from '../../engine/stamp.js'
import { useLetterStore } from '../../store/letterStore.js'
import { useUiStore } from '../../store/uiStore.js'
import styles from './Letter.module.css'
import LetterMailField from './LetterMailField.jsx'

export default function LetterWrite() {
  const t = strings.letter
  const [text, setText] = useState('')
  const [option, setOption] = useState(/** @type {'year' | 'end' | 'custom'} */ ('end'))
  const [custom, setCustom] = useState('')
  const [mail, setMail] = useState({ on: false, email: '', consent: false })
  const dates = openDates()
  const mailUrl = mailEndpoint()
  const sendMail = Boolean(mailUrl) && mail.on
  const limits = dateLimits()
  const customInvalid = option === 'custom' && custom !== '' && !isValidOpenDate(custom)
  const dateReady = option !== 'custom' || isValidOpenDate(custom)

  async function seal() {
    const store = useLetterStore.getState()
    if (!(await store.seal(text.trim(), option, custom))) {
      useUiStore.getState().showNotice(t.saveFailed)
      return
    }
    playSound('stamp')
    if (!sendMail) return
    // Mektup önce cihaza kaydedilir; mail gitmezse de kaybolmaz.
    const { openAt } = useLetterStore.getState().letter
    const ics = buildIcs({ title: t.calendar.title, details: t.calendar.detailsMail }, { openAt })
    const sent = await sendLetterMail(mailUrl, {
      email: mail.email,
      text: text.trim(),
      openAt,
      ics,
    })
    if (sent) await useLetterStore.getState().markMailed(maskEmail(mail.email))
    else useLetterStore.setState({ mailStatus: 'failed' })
  }

  return (
    <>
      <h2 id="letter-title" className={styles.heading}>
        {t.title}
      </h2>
      <p className={styles.intro}>{t.intro}</p>
      <textarea
        className={styles.field}
        maxLength={5000}
        placeholder={t.placeholder}
        aria-label={t.field}
        data-autofocus
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <div className={styles.options} role="radiogroup" aria-label={t.optionsLabel}>
        {
          /** @type {const} */ (['year', 'end']).map((key) => (
            <button
              key={key}
              type="button"
              role="radio"
              aria-checked={option === key}
              className={option === key ? styles.on : ''}
              onClick={() => setOption(key)}
            >
              {t[key]}
              <small>{formatDate(dates[key])}</small>
            </button>
          ))
        }
        <button
          type="button"
          role="radio"
          aria-checked={option === 'custom'}
          className={`${styles.wide} ${option === 'custom' ? styles.on : ''}`}
          onClick={() => setOption('custom')}
        >
          {t.custom}
          <small>
            {custom && isValidOpenDate(custom) ? formatDate(fromYmd(custom)) : t.customHint}
          </small>
        </button>
      </div>
      {option === 'custom' && (
        <div className={styles.datePick}>
          <label htmlFor="letter-date">{t.customDate}</label>
          <input
            id="letter-date"
            type="date"
            className={styles.mailInput}
            min={limits.min}
            max={limits.max}
            value={custom}
            aria-invalid={customInvalid}
            onChange={(event) => setCustom(event.target.value)}
          />
          {customInvalid && (
            <p className={styles.mailError} role="alert">
              {t.customInvalid}
            </p>
          )}
        </div>
      )}
      {mailUrl && <LetterMailField value={mail} onChange={setMail} />}
      <div className={styles.actions}>
        <button
          type="button"
          className="outlineButton"
          onClick={() => useLetterStore.getState().close()}
        >
          {t.cancel}
        </button>
        <button
          type="button"
          className="primaryButton"
          disabled={!text.trim() || !dateReady || !mailReady(mail)}
          onClick={seal}
        >
          {sendMail ? t.mail.sealAndSend : t.seal}
        </button>
      </div>
      {!sendMail && <p className={styles.note}>{t.note}</p>}
    </>
  )
}
