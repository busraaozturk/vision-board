// @ts-check
/** İlk açılışta çıkan, verilerin yalnızca bu tarayıcıda saklandığını anlatan pencere. */
import { useState } from 'react'
import { strings } from '../../data/strings.js'
import { useUiStore } from '../../store/uiStore.js'
import Modal from '../common/Modal.jsx'
import styles from './Dialogs.module.css'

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
      // Kayıt yapılamazsa pencere yalnızca bu açılışta kapanır.
    }
    setHidden(true)
  }

  return (
    <Modal labelledBy="storage-title" onClose={dismiss} className={styles.notice}>
      <h2 id="storage-title" className={styles.heading}>
        {t.title}
      </h2>
      <p>{t.text}</p>
      <div className={styles.actions}>
        <button
          type="button"
          className="outlineButton"
          onClick={() => {
            dismiss()
            useUiStore.getState().openDialog('privacy')
          }}
        >
          {t.more}
        </button>
        <button type="button" className="primaryButton" data-autofocus onClick={dismiss}>
          {t.ok}
        </button>
      </div>
    </Modal>
  )
}
