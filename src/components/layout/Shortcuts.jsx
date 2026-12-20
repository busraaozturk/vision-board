// @ts-check
import { strings } from '../../data/strings.js'
import styles from './Shortcuts.module.css'

export default function Shortcuts() {
  return (
    <div className={styles.shortcuts}>
      <button type="button" className={styles.button} aria-haspopup="true" aria-expanded="false">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9.5" />
          <path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6" />
          <path d="M12 17.2h.01" />
        </svg>
        {strings.footer.shortcuts}
      </button>
    </div>
  )
}
