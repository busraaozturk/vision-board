// @ts-check
import { useEffect, useRef, useState } from 'react'
import { BACKGROUNDS } from '../../data/backgrounds.js'
import { strings } from '../../data/strings.js'
import { useBoardStore } from '../../store/boardStore.js'
import styles from './BoardBar.module.css'

/** Açık menüden çıkınca (dışarı tıkla/Esc) kapatan küçük yardımcı davranış. */
function useOutsideClose(isOpen, onClose) {
  const ref = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined

    function handlePointerDown(event) {
      if (!ref.current?.contains(event.target)) onClose()
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  return ref
}

export default function BoardBar() {
  const t = strings.boardBar
  const bg = useBoardStore((state) => state.board.bg)
  const r = useBoardStore((state) => state.board.r)
  const setBackground = useBoardStore((state) => state.setBackground)
  const setRatio = useBoardStore((state) => state.setRatio)
  const [openMenu, setOpenMenu] = useState(/** @type {'bg' | 'ratio' | null} */ (null))
  const closeMenu = () => setOpenMenu(null)
  const menuRef = useOutsideClose(openMenu !== null, closeMenu)

  const ratioLabel = t.ratios.find(([value]) => value === r)?.[1] ?? r

  return (
    <div className={styles.boardBar} ref={menuRef}>
      <div className={styles.dropdown}>
        <button
          type="button"
          className="pill"
          aria-haspopup="true"
          aria-expanded={openMenu === 'bg'}
          onClick={() => setOpenMenu((menu) => (menu === 'bg' ? null : 'bg'))}
        >
          <span
            className={`${styles.swatch} ${bg === 'paper' ? 'paper' : ''}`}
            style={bg === 'paper' ? undefined : { background: bg }}
          />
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
        {openMenu === 'bg' && (
          <div className={`popover ${styles.swatchGrid}`} aria-label={t.background}>
            {BACKGROUNDS.map(({ id, value }) => (
              <button
                key={value}
                type="button"
                className={`colorSwatch ${value === bg ? 'on' : ''} ${value === 'paper' ? 'paper' : ''}`}
                style={value === 'paper' ? undefined : { background: value }}
                title={t.backgroundNames[id]}
                aria-label={t.backgroundNames[id]}
                onClick={() => {
                  setBackground(value)
                  closeMenu()
                }}
              />
            ))}
          </div>
        )}
      </div>
      <span className="divider" />
      <div className={styles.dropdown}>
        <button
          type="button"
          className="pill"
          aria-haspopup="true"
          aria-expanded={openMenu === 'ratio'}
          onClick={() => setOpenMenu((menu) => (menu === 'ratio' ? null : 'ratio'))}
        >
          <span className={styles.ratioIcon} style={{ aspectRatio: r }} />
          <span>{ratioLabel}</span>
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
        {openMenu === 'ratio' && (
          <div className={`popover list ${styles.ratioList}`} aria-label={t.size}>
            {t.ratios.map(([value, name]) => (
              <button
                key={value}
                type="button"
                className={value === r ? 'on' : ''}
                onClick={() => {
                  setRatio(value)
                  closeMenu()
                }}
              >
                <span className={styles.listRatioIcon} style={{ aspectRatio: value }} />
                {name}
              </button>
            ))}
          </div>
        )}
      </div>
      <button type="button" className={`pill ${styles.letterButton}`} aria-haspopup="dialog">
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
