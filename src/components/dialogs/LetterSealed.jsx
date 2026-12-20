// @ts-check
import { useState } from 'react'
import { strings } from '../../data/strings.js'
import { daysLeft } from '../../engine/letter.js'
import { formatDate, fromYmd } from '../../engine/stamp.js'
import { useLetterStore } from '../../store/letterStore.js'
import styles from './Letter.module.css'

export default function LetterSealed() {
  const t = strings.letter
  const letter = useLetterStore((state) => state.letter)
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
      <p className={styles.intro}>{t.openDate(formatDate(fromYmd(letter.openAt)))}</p>
      <p className={styles.countdown}>{days === 1 ? t.tomorrow : t.daysLeft(days)}</p>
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
