// @ts-check
import { useCallback, useState } from 'react'
import { useOutsideClose } from '../common/useOutsideClose.js'
import dock from './Dock.module.css'
import styles from './DockPopover.module.css'

/**
 * Alt çubuk düğmesi ve üstünde (mobilde alttan) açılan menüsü.
 * @param {{ button: any, label: string, className?: string, buttonClass?: string,
 *   children: (close: () => void) => any }} props
 */
export default function DockPopover({ button, label, className = '', buttonClass = '', children }) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const ref = useOutsideClose(open, close)

  return (
    <div ref={ref} className={styles.anchor}>
      <button
        type="button"
        className={`${dock.dockButton} ${buttonClass}`}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={label}
        title={label}
        onClick={() => setOpen(!open)}
      >
        {button}
      </button>
      {open && <div className={`popover ${styles.menu} ${className}`}>{children(close)}</div>}
    </div>
  )
}
