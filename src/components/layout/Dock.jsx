// @ts-check
import { useState } from 'react'
import { flushSync } from 'react-dom'
import { strings } from '../../data/strings.js'
import { useBoardStore } from '../../store/boardStore.js'
import { openPhotoPicker, registerPhotoInput, takePickerTarget } from '../board/photoPicker.js'
import DecorPanel from '../menus/DecorPanel.jsx'
import styles from './Dock.module.css'

export default function Dock() {
  const t = strings.dock
  const [decorOpen, setDecorOpen] = useState(false)
  const addPhotos = useBoardStore((state) => state.addPhotos)
  const busy = useBoardStore((state) => state.photoProgress !== null)

  return (
    <div className={styles.dock} data-dock>
      <input
        ref={registerPhotoInput}
        type="file"
        accept="image/*"
        multiple
        hidden
        data-testid="photo-input"
        onChange={(event) => {
          const slotId = takePickerTarget()
          if (event.target.files) addPhotos([...event.target.files], null, slotId)
          event.target.value = ''
        }}
      />
      <button
        type="button"
        className={`${styles.dockButton} ${styles.primary}`}
        disabled={busy}
        onClick={() => openPhotoPicker()}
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
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="9" cy="10" r="2" />
          <path d="m21 17-5-5-9 8" />
        </svg>
        <span>{t.addPhoto}</span>
      </button>
      <span className="divider" />
      <button
        type="button"
        className={styles.dockButton}
        // flushSync: mobil klavye yalnızca dokunuş içinde verilen odakta açılır.
        onClick={() => flushSync(() => useBoardStore.getState().addText())}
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
          <path d="M5 6V4h14v2M12 4v16M9 20h6" />
        </svg>
        <span>{t.addText}</span>
      </button>
      <span className="divider" />
      <button
        type="button"
        className={styles.dockButton}
        aria-expanded={decorOpen}
        data-decor-toggle
        onClick={() => {
          if (!decorOpen) useBoardStore.getState().select(null)
          setDecorOpen(!decorOpen)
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
          <path d="M12 3.5 14 10l6.5 2-6.5 2-2 6.5-2-6.5L3.5 12 10 10z" />
        </svg>
        <span>{t.addDecor}</span>
      </button>
      <span className="divider" />
      <button
        type="button"
        className={styles.dockButton}
        aria-haspopup="true"
        aria-expanded="false"
        title={t.arrange}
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
          <path d="m4 20 11-11" />
          <path d="m13 7 2-2 4 4-2 2z" fill="currentColor" fillOpacity=".15" />
          <path d="M8 4v3M6.5 5.5h3M19 14v3M17.5 15.5h3" />
        </svg>
        <span>{t.arrange}</span>
      </button>
      <span className="divider" />
      <button
        type="button"
        className={`${styles.dockButton} ${styles.moreButton}`}
        aria-haspopup="true"
        aria-expanded="false"
        aria-label={t.more}
        title={t.more}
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
          <circle cx="5" cy="12" r="1.3" fill="currentColor" />
          <circle cx="12" cy="12" r="1.3" fill="currentColor" />
          <circle cx="19" cy="12" r="1.3" fill="currentColor" />
        </svg>
      </button>
      {decorOpen && <DecorPanel onClose={() => setDecorOpen(false)} />}
    </div>
  )
}
