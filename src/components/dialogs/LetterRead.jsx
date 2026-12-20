// @ts-check
import { strings } from '../../data/strings.js'
import { formatDate } from '../../engine/stamp.js'
import { useLetterStore } from '../../store/letterStore.js'
import styles from './Letter.module.css'

export default function LetterRead() {
  const t = strings.letter
  const letter = useLetterStore((state) => state.letter)
  if (!letter) return null

  return (
    <>
      <div className={`${styles.envelope} ${styles.opening}`} aria-hidden="true">
        <span className={styles.wax}>v</span>
      </div>
      <h2 id="letter-title" className={styles.heading}>
        {t.openTitle}
      </h2>
      <article className={styles.paper}>
        <p>{t.writtenOn(formatDate(new Date(letter.created)))}</p>
        <div>{letter.text}</div>
      </article>
      <div className={styles.actions}>
        <button
          type="button"
          className="primaryButton"
          data-autofocus
          onClick={() => useLetterStore.getState().close()}
        >
          {t.close}
        </button>
      </div>
    </>
  )
}
