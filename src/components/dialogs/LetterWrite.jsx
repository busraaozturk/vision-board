// @ts-check
import { useState } from 'react'
import { strings } from '../../data/strings.js'
import { openDates } from '../../engine/letter.js'
import { playSound } from '../../engine/sounds.js'
import { formatDate } from '../../engine/stamp.js'
import { useLetterStore } from '../../store/letterStore.js'
import { useUiStore } from '../../store/uiStore.js'
import styles from './Letter.module.css'

export default function LetterWrite() {
  const t = strings.letter
  const [text, setText] = useState('')
  const [option, setOption] = useState(/** @type {'year' | 'end'} */ ('end'))
  const dates = openDates()

  async function seal() {
    if (await useLetterStore.getState().seal(text.trim(), option)) playSound('stamp')
    else useUiStore.getState().showNotice(t.saveFailed)
  }

  return (
    <>
      <h2 id="letter-title" className={styles.heading}>
        {t.title}
      </h2>
      <p className={styles.intro}>{t.intro}</p>
      <textarea
        className={styles.field}
        maxLength={5000}
        placeholder={t.placeholder}
        aria-label={t.field}
        data-autofocus
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <div className={styles.options} role="radiogroup" aria-label={t.optionsLabel}>
        {
          /** @type {const} */ (['year', 'end']).map((key) => (
            <button
              key={key}
              type="button"
              role="radio"
              aria-checked={option === key}
              className={option === key ? styles.on : ''}
              onClick={() => setOption(key)}
            >
              {t[key]}
              <small>{formatDate(dates[key])}</small>
            </button>
          ))
        }
      </div>
      <div className={styles.actions}>
        <button
          type="button"
          className="outlineButton"
          onClick={() => useLetterStore.getState().close()}
        >
          {t.cancel}
        </button>
        <button type="button" className="primaryButton" disabled={!text.trim()} onClick={seal}>
          {t.seal}
        </button>
      </div>
      <p className={styles.note}>{t.note}</p>
    </>
  )
}
