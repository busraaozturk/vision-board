// @ts-check
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import styles from './Modal.module.css'

/**
 * Ortada açılan pencere: Esc ve arka plana tıklamak kapatır, odak içeride kalır.
 * @param {{ labelledBy: string, onClose: () => void, className?: string, children: any }} props
 */
export default function Modal({ labelledBy, onClose, className = '', children }) {
  const card = useRef(/** @type {HTMLDivElement | null} */ (null))

  useEffect(() => {
    const previous = /** @type {HTMLElement | null} */ (document.activeElement)
    const target = card.current?.querySelector('[data-autofocus]') ?? card.current
    ;/** @type {HTMLElement} */ (target)?.focus()
    return () => previous?.focus?.()
  }, [])

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.stopPropagation()
      onClose()
      return
    }
    if (event.key !== 'Tab' || !card.current) return
    const fields = [...card.current.querySelectorAll('button:not(:disabled), textarea')]
    const first = /** @type {HTMLElement} */ (fields[0])
    const last = /** @type {HTMLElement} */ (fields.at(-1))
    const edge = event.shiftKey ? first : last
    if (document.activeElement !== edge) return
    event.preventDefault()
    ;(event.shiftKey ? last : first).focus()
  }

  return createPortal(
    <div
      className={styles.backdrop}
      onPointerDown={(event) => event.target === event.currentTarget && onClose()}
      onKeyDown={handleKeyDown}
    >
      <div
        ref={card}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        className={`${styles.card} ${className}`}
      >
        {children}
      </div>
    </div>,
    document.body,
  )
}
