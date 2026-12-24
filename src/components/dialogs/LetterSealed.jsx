// @ts-check
import { useState } from 'react'
import { copyToClipboard } from '../../engine/letterMail.js'
import { strings } from '../../data/strings.js'
import { daysLeft } from '../../engine/letter.js'
import { formatDate, fromYmd } from '../../engine/stamp.js'
import { useLetterStore } from '../../store/letterStore.js'
import styles from './Letter.module.css'
import LetterCalendar from './LetterCalendar.jsx'

/** Geri sayım yazısı: bugün saatle açılacaksa saat, yarınsa "yarın", değilse gün sayısı. */
function countdown(t, letter, days) {
  if (days === 0 && letter.openTime) return t.todayAt(letter.openTime)
  return days === 1 ? t.tomorrow : t.daysLeft(days)
}

export default function LetterSealed() {
  const t = strings.letter
  const letter = useLetterStore((state) => state.letter)
  const mailStatus = useLetterStore((state) => state.mailStatus)
  const mailTo = useLetterStore((state) => state.mailTo)
  const [confirming, setConfirming] = useState(false)
  const [copied, setCopied] = useState(/** @type {boolean | null} */ (null))
  if (!letter) return null
  const days = daysLeft(letter)
  const m = t.mail

  async function copyLetter() {
    setCopied(await copyToClipboard(useLetterStore.getState().mailText()))
  }

  return (
    <>
      <div className={styles.envelope} aria-hidden="true">
        <span className={styles.wax}>v</span>
      </div>
      <h2 id="letter-title" className={styles.heading}>
        {t.sealedTitle}
      </h2>
      <p className={styles.intro}>
        {t.openDate(formatDate(fromYmd(letter.openAt)), letter.openTime)}
      </p>
      <p className={styles.countdown}>{countdown(t, letter, days)}</p>
      {mailStatus === 'opened' && (
        <p className={styles.mailStatus} role="status">
          {m.opened}
        </p>
      )}
      {mailStatus === 'failed' && (
        <p className={`${styles.mailStatus} ${styles.mailError}`} role="alert">
          {m.failed}
        </p>
      )}
      {mailTo && (
        <div className={styles.calendarButtons}>
          <button
            type="button"
            className="outlineButton"
            onClick={() => useLetterStore.getState().openMail(mailTo)}
          >
            {m.reopen}
          </button>
          <button type="button" className="outlineButton" onClick={copyLetter}>
            {m.copy}
          </button>
        </div>
      )}
      {copied !== null && (
        <p className={styles.mailStatus} role="status">
          {copied ? m.copied : m.copyFailed}
        </p>
      )}
      <LetterCalendar
        openAt={letter.openAt}
        openTime={letter.openTime}
        mailed={mailStatus === 'opened'}
      />
      <div className={styles.actions}>
        <button type="button" className={styles.delete} onClick={() => setConfirming(true)}>
          {t.delete}
        </button>
        <button
          type="button"
          className="primaryButton"
          data-autofocus
          onClick={() => useLetterStore.getState().close()}
        >
          {t.ok}
        </button>
      </div>
      {confirming && (
        <div className={styles.confirm}>
          {t.deleteConfirm}
          <button
            type="button"
            className="outlineButton"
            autoFocus
            onClick={() => setConfirming(false)}
          >
            {t.cancel}
          </button>
          <button
            type="button"
            className={`primaryButton ${styles.danger}`}
            onClick={() => useLetterStore.getState().remove()}
          >
            {t.deleteYes}
          </button>
        </div>
      )}
    </>
  )
}
