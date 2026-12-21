// @ts-check
import { useState } from 'react'
import { BACKGROUND_GROUPS } from '../../data/backgrounds.js'
import { backgroundStyle } from '../../engine/textures.js'
import { strings } from '../../data/strings.js'
import { useBoardStore } from '../../store/boardStore.js'
import { useOutsideClose } from '../common/useOutsideClose.js'
import styles from './BoardBar.module.css'
import { DoneCounter, GuideToggle, LetterButton } from './BoardBarExtras.jsx'

export default function BoardBar() {
  const t = strings.boardBar
  const bg = useBoardStore((state) => state.board.bg)
  const r = useBoardStore((state) => state.board.r)
  const setBackground = useBoardStore((state) => state.setBackground)
  const setRatio = useBoardStore((state) => state.setRatio)
  const [openMenu, setOpenMenu] = useState(/** @type {'bg' | 'ratio' | null} */ (null))
  const closeMenu = () => setOpenMenu(null)
  const menuRef = useOutsideClose(openMenu !== null, closeMenu)

  const ratios = t.ratioGroups.flatMap(([, options]) => options)
  const ratioLabel = ratios.find(([value]) => value === r)?.[1] ?? r

  return (
    <div className={styles.boardBar} ref={menuRef} data-chrome>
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
            style={bg === 'paper' ? undefined : backgroundStyle(bg)}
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
          <div className={`popover ${styles.swatchPanel}`}>
            {BACKGROUND_GROUPS.map(({ group, options }) => (
              <div key={group} role="group" aria-label={t.backgroundGroups[group]}>
                <p className={styles.groupTitle}>{t.backgroundGroups[group]}</p>
                <div className={styles.swatchGrid}>
                  {options.map(({ id, value }) => (
                    <button
                      key={value}
                      type="button"
                      className={`colorSwatch ${value === bg ? 'on' : ''} ${value === 'paper' ? 'paper' : ''}`}
                      style={value === 'paper' ? undefined : backgroundStyle(value)}
                      data-tip={t.backgroundNames[id]}
                      aria-label={t.backgroundNames[id]}
                      aria-pressed={value === bg}
                      onClick={() => {
                        setBackground(value)
                        closeMenu()
                      }}
                    />
                  ))}
                </div>
              </div>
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
            {t.ratioGroups.map(([group, options]) => (
              <div key={group} role="group" aria-label={group} className={styles.group}>
                <p>{group}</p>
                {options.map(([value, name]) => (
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
            ))}
          </div>
        )}
      </div>
      <GuideToggle />
      <DoneCounter />
      <LetterButton />
    </div>
  )
}
