// @ts-check
/** Pano (tasarım alanı) üzerinde sağ tık menüsü: "Yapıştır" (panodaki görseli fotoğraf olarak ekler). */
import { useEffect, useRef, useState } from 'react'
import { strings } from '../../data/strings.js'
import { useLetterStore } from '../../store/letterStore.js'
import { useUiStore } from '../../store/uiStore.js'
import styles from './PasteMenu.module.css'
import { addPastedImages, readClipboardImages } from './usePasteImage.js'

/** Yazı yazılan yerlerde tarayıcının kendi menüsü kalır. */
const NATIVE = 'input, textarea, select, [contenteditable="true"], [contenteditable=""]'
const MENU_WIDTH = 190

export default function PasteMenu() {
  const [menu, setMenu] = useState(
    /** @type {{ x: number, y: number, note: string } | null} */ (null),
  )
  const ref = useRef(/** @type {HTMLDivElement | null} */ (null))

  useEffect(() => {
    const onContextMenu = (/** @type {MouseEvent} */ event) => {
      const target = /** @type {HTMLElement | null} */ (event.target)
      if (target?.closest?.(NATIVE)) return
      if (useUiStore.getState().dialog || useLetterStore.getState().view) return
      // Yalnızca tasarım alanında (panonun üzerinde); diğer yerlerde tarayıcının menüsü kalır.
      if (!target?.closest?.('[data-testid="board"]')) return
      event.preventDefault()
      const x = Math.min(event.clientX, window.innerWidth - MENU_WIDTH - 8)
      setMenu({ x: Math.max(8, x), y: event.clientY, note: '' })
    }
    const close = (/** @type {Event} */ event) => {
      if (!ref.current?.contains(/** @type {Node} */ (event.target))) setMenu(null)
    }
    const onKey = (/** @type {KeyboardEvent} */ event) => event.key === 'Escape' && setMenu(null)
    document.addEventListener('contextmenu', onContextMenu)
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', onKey)
    window.addEventListener('blur', () => setMenu(null))
    return () => {
      document.removeEventListener('contextmenu', onContextMenu)
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    if (menu) ref.current?.querySelector('button')?.focus()
  }, [menu])

  if (!menu) return null

  async function paste() {
    const images = await readClipboardImages()
    if (images === null) return setMenu((m) => m && { ...m, note: strings.pasteMenu.denied })
    if (!images.length) return setMenu((m) => m && { ...m, note: strings.pasteMenu.empty })
    addPastedImages(images)
    setMenu(null)
  }

  return (
    <div
      ref={ref}
      role="menu"
      aria-label={strings.pasteMenu.menuLabel}
      className={styles.menu}
      style={{ left: menu.x, top: menu.y, width: MENU_WIDTH }}
    >
      <button type="button" role="menuitem" onClick={paste}>
        {strings.pasteMenu.label}
        <kbd>Ctrl V</kbd>
      </button>
      {menu.note && (
        <p role="status" className={styles.note}>
          {menu.note}
        </p>
      )}
    </div>
  )
}
