// @ts-check
import { useState } from 'react'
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
  const [confirming, setConfirming] = useState(false)
  if (!letter) return null
  const days = daysLeft(letter)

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
      {letter.mail && <p className={styles.mailStatus}>{t.mail.sent(letter.mail)}</p>}
      {mailStatus === 'failed' && (
        <p className={`${styles.mailStatus} ${styles.mailError}`} role="alert">
          {t.mail.failed}
        </p>
      )}
      <LetterCalendar
        openAt={letter.openAt}
        openTime={letter.openTime}
        mailed={Boolean(letter.mail)}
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
