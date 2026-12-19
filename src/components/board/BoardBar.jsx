import { strings } from '../../data/strings.js'
import styles from './BoardBar.module.css'

export default function BoardBar() {
  const t = strings.boardBar

  return (
    <div className={styles.boardBar}>
      <button type="button" className="pill" aria-haspopup="true" aria-expanded="false">
        <span className={`${styles.swatch} paper`} />
        {t.background}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <span className="divider" />
      <button type="button" className="pill" aria-haspopup="true" aria-expanded="false">
        <span className={styles.ratioIcon} />
        <span>{t.ratioSquare}</span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <button type="button" className="pill" aria-haspopup="dialog">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
        </svg>
        <span>{t.writeLetter}</span>
      </button>
    </div>
  )
}
