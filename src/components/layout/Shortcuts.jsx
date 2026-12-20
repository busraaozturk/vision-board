// @ts-check
import { Fragment, useEffect, useRef, useState } from 'react'
import { strings } from '../../data/strings.js'
import styles from './Shortcuts.module.css'

export default function Shortcuts() {
  const t = strings.shortcuts
  const [open, setOpen] = useState(false)
  const ref = useRef(/** @type {HTMLDivElement | null} */ (null))

  useEffect(() => {
    if (!open) return undefined
    const down = (event) => !ref.current?.contains(event.target) && setOpen(false)
    const key = (event) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', down)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('pointerdown', down)
      document.removeEventListener('keydown', key)
    }
  }, [open])

  return (
    <div ref={ref} className={styles.shortcuts}>
      <button
        type="button"
        className={styles.button}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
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
          <circle cx="12" cy="12" r="9.5" />
          <path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6" />
          <path d="M12 17.2h.01" />
        </svg>
        {strings.footer.shortcuts}
      </button>
      {open && (
        <div className={`popover ${styles.panel}`} role="dialog" aria-label={t.title}>
          <h2>{t.title}</h2>
          <dl>
            {t.rows.map(([name, keys, after]) => (
              <Fragment key={name}>
                <dt>{name}</dt>
                <dd>
                  {keys.map((key) => (
                    <kbd key={key}>{key}</kbd>
                  ))}
                  {after}
                </dd>
              </Fragment>
            ))}
          </dl>
        </div>
      )}
    </div>
  )
}
