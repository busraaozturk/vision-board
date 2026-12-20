// @ts-check
import { strings } from '../../data/strings.js'
import { selectCanRedo, selectCanUndo, useBoardStore } from '../../store/boardStore.js'
import styles from './TopBar.module.css'

export default function TopBar() {
  const t = strings.topBar
  const title = useBoardStore((state) => state.board.title)
  const saveStatus = useBoardStore((state) => state.saveStatus)
  const progress = useBoardStore((state) => state.photoProgress)
  const photoError = useBoardStore((state) => state.photoError)
  const statusKey = progress ? 'saving' : photoError ? 'error' : saveStatus
  const statusText = progress
    ? strings.photoMenu.adding(progress.current, progress.total)
    : photoError
      ? strings.photoMenu.failed
      : (t.status[saveStatus] ?? t.status.idle)
  const canUndo = useBoardStore(selectCanUndo)
  const canRedo = useBoardStore(selectCanRedo)
  const undo = useBoardStore((state) => state.undo)
  const redo = useBoardStore((state) => state.redo)

  return (
    <header className={styles.topBar}>
      <div className={styles.left}>
        <span className={styles.logo} aria-label="vision">
          {t.logo}
        </span>
        <span className={`divider ${styles.logoDivider}`} />
        <div className={styles.titleGroup}>
          <h1 className={styles.title}>{title}</h1>
          <button
            type="button"
            className={`iconButton ${styles.titleEdit}`}
            aria-label={t.editTitle}
            title={t.editTitle}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 20h4L19 9l-4-4L4 16z" />
              <path d="m13.5 6.5 4 4" />
            </svg>
          </button>
        </div>
        <span className={`divider ${styles.statusDivider}`} />
        <span className={styles.status} data-status={statusKey} role="status">
          {statusText}
        </span>
      </div>
      <div className={styles.right}>
        <button
          type="button"
          className="iconButton"
          title={`${t.undo} (Ctrl+Z)`}
          aria-label={t.undo}
          disabled={!canUndo}
          onClick={undo}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 14 4 9l5-5" />
            <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
          </svg>
        </button>
        <button
          type="button"
          className="iconButton"
          title={`${t.redo} (Ctrl+Shift+Z)`}
          aria-label={t.redo}
          disabled={!canRedo}
          onClick={redo}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m15 14 5-5-5-5" />
            <path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13" />
          </svg>
        </button>
        <button
          type="button"
          className={`outlineButton ${styles.labelledButton}`}
          aria-label={t.preview}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          <span>{t.preview}</span>
        </button>
        <button
          type="button"
          className={`primaryButton ${styles.labelledButton}`}
          aria-label={t.download}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
          </svg>
          <span>{t.download}</span>
        </button>
      </div>
    </header>
  )
}
