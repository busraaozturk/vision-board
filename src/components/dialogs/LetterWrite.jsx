// @ts-check
import { useState } from 'react'
import { strings } from '../../data/strings.js'
import { dateLimits, isValidOpenDate, openDates } from '../../engine/letter.js'
import { mailReady } from '../../engine/letterMail.js'
import { playSound } from '../../engine/sounds.js'
import { formatDate, fromYmd, toYmd } from '../../engine/stamp.js'
import { useLetterStore } from '../../store/letterStore.js'
import { useUiStore } from '../../store/uiStore.js'
import styles from './Letter.module.css'
import LetterMailField from './LetterMailField.jsx'

export default function LetterWrite() {
  const t = strings.letter
  const [text, setText] = useState('')
  const [option, setOption] = useState(/** @type {'year' | 'end' | 'custom'} */ ('end'))
  const [custom, setCustom] = useState('')
  const [time, setTime] = useState('')
  const [mail, setMail] = useState({ on: false, email: '', consent: false })
  const dates = openDates()
  const sendMail = mail.on
  const limits = dateLimits()
  const customValid = isValidOpenDate(custom, new Date(), time)
  const customInvalid = option === 'custom' && (custom !== '' || time !== '') && !customValid
  const dateReady = option !== 'custom' || customValid

  /** Formdaki `openAt` alanının değeri: hazır gün ya da seçilen tarih. */
  const openAtValue = option === 'custom' ? custom : toYmd(dates[option])
  const canSubmit = Boolean(text.trim()) && dateReady && mailReady(mail)

  /** @param {import('react').FormEvent<HTMLFormElement>} event */
  async function submit(event) {
    event.preventDefault()
    if (!canSubmit) return
    const form = new FormData(event.currentTarget)
    const store = useLetterStore.getState()
    if (!(await store.seal(text.trim(), option, custom, time))) {
      useUiStore.getState().showNotice(t.saveFailed)
      return
    }
    playSound('stamp')
    if (!sendMail) return
    // Mektup önce cihaza mühürlendi; şimdi kullanıcının mail uygulaması açılır.
    await store.openMail(String(form.get('email')))
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <h2 id="letter-title" className={styles.heading}>
        {t.title}
      </h2>
      <p className={styles.intro}>{t.intro}</p>
      <textarea
        className={styles.field}
        maxLength={5000}
        placeholder={t.placeholder}
        aria-label={t.field}
        name="message"
        required
        data-autofocus
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <input type="hidden" name="openAt" value={openAtValue} />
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
            {customValid
              ? `${formatDate(fromYmd(custom))}${time ? `, ${time}` : ''}`
              : t.customHint}
          </small>
        </button>
      </div>
      {option === 'custom' && (
        <div className={styles.datePick}>
          <label htmlFor="letter-date">{t.customDate}</label>
          <input
            id="letter-date"
            name="customDate"
            type="date"
            className={styles.mailInput}
            min={limits.min}
            max={limits.max}
            value={custom}
            aria-invalid={customInvalid}
            onChange={(event) => setCustom(event.target.value)}
          />
          <label htmlFor="letter-time">{t.customTime}</label>
          <input
            id="letter-time"
            name="openTime"
            type="time"
            className={styles.mailInput}
            value={time}
            onChange={(event) => setTime(event.target.value)}
          />
          <small className={styles.timeHint}>{t.customTimeHint}</small>
          {customInvalid && (
            <p className={styles.mailError} role="alert">
              {t.customInvalid}
            </p>
          )}
        </div>
      )}
      <LetterMailField value={mail} onChange={setMail} />
      <div className={styles.actions}>
        <button
          type="button"
          className="outlineButton"
          onClick={() => useLetterStore.getState().close()}
        >
          {t.cancel}
        </button>
        <button type="submit" className="primaryButton" disabled={!canSubmit}>
          {sendMail ? t.mail.sealAndSend : t.seal}
        </button>
      </div>
      {!sendMail && <p className={styles.note}>{t.note}</p>}
    </form>
  )
}
