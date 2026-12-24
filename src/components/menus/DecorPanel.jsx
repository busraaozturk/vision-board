// @ts-check
/** "Süsle" paneli: 5 kategori. Masaüstünde alt çubuğun üstünde, mobilde alt panel. */
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { DECOR, DECOR_CATEGORIES, decorSource } from '../../data/decor/index.js'
import { strings } from '../../data/strings.js'
import { playSound } from '../../engine/sounds.js'
import { useBoardStore } from '../../store/boardStore.js'
import styles from './DecorPanel.module.css'
import { useIsSheet } from './useIsSheet.js'

/** @type {Record<string, 'tape' | 'pin' | 'peel' | 'rustle'>} */
const CATEGORY_SOUNDS = {
  tape: 'tape',
  acc: 'pin',
  sticker: 'peel',
  doodle: 'rustle',
  emoji: 'peel',
}

/** @param {{ onClose: () => void }} props */
export default function DecorPanel({ onClose }) {
  const t = strings.decor
  const [category, setCategory] = useState(DECOR_CATEGORIES[0])
  const ref = useRef(/** @type {HTMLDivElement | null} */ (null))
  const isSheet = useIsSheet()

  useEffect(() => {
    const down = (event) => {
      if (ref.current?.contains(event.target)) return
      if (!event.target.closest?.('[data-decor-toggle]')) onClose()
    }
    const key = (event) => event.key === 'Escape' && onClose()
    document.addEventListener('pointerdown', down)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('pointerdown', down)
      document.removeEventListener('keydown', key)
    }
  }, [onClose])

  const panel = (
    <div
      ref={ref}
      className={`${styles.panel} ${isSheet ? styles.sheet : ''}`}
      role="dialog"
      aria-label={t.panel}
      data-dock
    >
      <div className={styles.tabs}>
        {DECOR_CATEGORIES.map((key) => (
          <button
            key={key}
            type="button"
            className={key === category ? styles.on : ''}
            aria-pressed={key === category}
            onClick={(event) => {
              setCategory(key)
              event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center' })
            }}
          >
            {t.categories[key]}
          </button>
        ))}
      </div>
      <div className={styles.grid}>
        {Object.entries(DECOR)
          .filter(([, decor]) => decor.cat === category)
          .map(([key]) => (
            <button
              key={key}
              type="button"
              aria-label={t.names[key]}
              onClick={() => {
                playSound(CATEGORY_SOUNDS[DECOR[key].cat])
                useBoardStore.getState().addDecor(key)
                onClose()
              }}
            >
              <span className={styles.preview}>
                <img src={decorSource(key)} alt="" />
              </span>
              <span>{t.names[key]}</span>
            </button>
          ))}
      </div>
    </div>
  )

  return isSheet ? createPortal(panel, document.body) : panel
}
