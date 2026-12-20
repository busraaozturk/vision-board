// @ts-check
import { useEffect, useRef } from 'react'

/** Açık menüden çıkınca (dışarı tıkla/Esc) kapatan küçük yardımcı davranış. */
export function useOutsideClose(isOpen, onClose) {
  const ref = useRef(/** @type {HTMLDivElement | null} */ (null))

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
