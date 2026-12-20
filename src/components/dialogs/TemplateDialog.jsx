// @ts-check
import { useState } from 'react'
import { strings } from '../../data/strings.js'
import { TEMPLATE_KEYS } from '../../data/templates/index.js'
import { playSound } from '../../engine/sounds.js'
import { useBoardStore } from '../../store/boardStore.js'
import { useUiStore } from '../../store/uiStore.js'
import { CloseIcon } from '../common/icons.jsx'
import Modal from '../common/Modal.jsx'
import styles from './Dialogs.module.css'
import LockThumb from './thumbs/LockThumb.jsx'
import MonthsThumb from './thumbs/MonthsThumb.jsx'
import MoodThumb from './thumbs/MoodThumb.jsx'
import SixThumb from './thumbs/SixThumb.jsx'
import TravelThumb from './thumbs/TravelThumb.jsx'
import WordThumb from './thumbs/WordThumb.jsx'

const THUMBS = {
  word: WordThumb,
  six: SixThumb,
  lock: LockThumb,
  travel: TravelThumb,
  mood: MoodThumb,
  months: MonthsThumb,
}

export default function TemplateDialog() {
  const t = strings.templates
  const [pending, setPending] = useState(/** @type {string | null} */ (null))
  const close = () => useUiStore.getState().closeDialog()

  function apply(key) {
    useBoardStore.getState().applyTemplate(key)
    playSound('rustle')
    close()
  }

  function choose(key) {
    if (useBoardStore.getState().board.items.length) setPending(key)
    else apply(key)
  }

  return (
    <Modal labelledBy="template-title" onClose={close} className={styles.templates}>
      <div className={styles.head}>
        <h2 id="template-title" className={styles.heading}>
          {t.title}
        </h2>
        <button
          type="button"
          className="iconButton"
          aria-label={t.close}
          title={t.close}
          onClick={close}
        >
          <CloseIcon />
        </button>
      </div>
      <p className={styles.subtitle}>{t.subtitle}</p>
      {pending ? (
        <>
          <p>{t.confirm}</p>
          <div className={styles.actions}>
            <button type="button" className="outlineButton" onClick={() => setPending(null)}>
              {t.cancel}
            </button>
            <button
              type="button"
              className="primaryButton"
              autoFocus
              onClick={() => apply(pending)}
            >
              {t.apply}
            </button>
          </div>
        </>
      ) : (
        <div className={styles.list}>
          {TEMPLATE_KEYS.map((key, index) => {
            const Thumb = THUMBS[key]
            return (
              <button
                key={key}
                type="button"
                data-autofocus={index === 0 || undefined}
                onClick={() => choose(key)}
              >
                <Thumb />
                <b>{t.names[key]}</b>
                <small>{t.descriptions[key]}</small>
              </button>
            )
          })}
        </div>
      )}
    </Modal>
  )
}
