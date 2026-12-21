// @ts-check
/** İlk açılışta, verilerin yalnızca bu tarayıcıda saklandığını anlatan kapatılabilir şerit. */
import { useState } from 'react'
import { strings } from '../../data/strings.js'
import { useUiStore } from '../../store/uiStore.js'
import styles from './StorageNotice.module.css'

const KEY = 'vision-notice'

function seen() {
  try {
    return localStorage.getItem(KEY) === 'seen'
  } catch {
    return false
  }
}

export default function StorageNotice() {
  const t = strings.storageNotice
  const [hidden, setHidden] = useState(seen)
  if (hidden) return null

  const dismiss = () => {
    try {
      localStorage.setItem(KEY, 'seen')
    } catch {
      // Kayıt yapılamazsa mesaj yalnızca bu açılışta kapanır.
    }
    setHidden(true)
  }

  return (
    <section className={styles.notice} data-chrome aria-label={t.label}>
      <p>{t.text}</p>
      <div className={styles.actions}>
        <button
          type="button"
          className={`outlineButton ${styles.button}`}
          onClick={() => useUiStore.getState().openDialog('privacy')}
        >
          {t.more}
        </button>
        <button type="button" className={`primaryButton ${styles.button}`} onClick={dismiss}>
          {t.ok}
        </button>
      </div>
    </section>
  )
}
