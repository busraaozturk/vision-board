// @ts-check
import { setZoom } from '../board/zoomController.js'
import DownloadButton from '../dialogs/DownloadButton.jsx'
import StorageNotice from './StorageNotice.jsx'
import TitleEditor from './TitleEditor.jsx'
import { strings } from '../../data/strings.js'
import { useUiStore } from '../../store/uiStore.js'
import { selectCanRedo, selectCanUndo, useBoardStore } from '../../store/boardStore.js'
import styles from './TopBar.module.css'

export default function TopBar() {
  const t = strings.topBar
  const notice = useUiStore((state) => state.notice)
  const saveStatus = useBoardStore((state) => state.saveStatus)
  const progress = useBoardStore((state) => state.photoProgress)
  const photoError = useBoardStore((state) => state.photoError)
  const statusKey = progress ? 'saving' : notice || photoError ? 'error' : saveStatus
  const statusText = progress
    ? strings.photoMenu.adding(progress.current, progress.total)
    : photoError
      ? strings.photoMenu.failed
      : (t.status[saveStatus] ?? t.status.idle)
  const shownStatus = notice ?? statusText
  const canUndo = useBoardStore(selectCanUndo)
  const canRedo = useBoardStore(selectCanRedo)
  const undo = useBoardStore((state) => state.undo)
  const redo = useBoardStore((state) => state.redo)

  return (
    <div>
      <header className={styles.topBar} data-chrome>
        <div className={styles.left}>
          <span className={styles.logo} aria-label="vision">
            {t.logo}
          </span>
          <span className={`divider ${styles.logoDivider}`} />
          <TitleEditor />
          <span className={`divider ${styles.statusDivider}`} />
          <span className={styles.status} data-status={statusKey} role="status">
            {shownStatus}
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
            onClick={() => {
              useBoardStore.getState().select(null)
              setZoom(1)
              useUiStore.setState({ previewing: true })
            }}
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
          <DownloadButton className={`primaryButton ${styles.labelledButton}`} />
        </div>
      </header>
      <StorageNotice />
    </div>
  )
}
