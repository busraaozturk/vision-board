// @ts-check
import { useEffect, useLayoutEffect, useRef } from 'react'
import { FONTS, INK, TEXT_STYLES, hasNoteColor } from '../../../data/textStyles.js'
import { hexColor, tornClipPath } from '../../../engine/text.js'
import { useBoardStore } from '../../../store/boardStore.js'
import styles from './TextContent.module.css'
import { useTypingViewport } from './useTypingViewport.js'

/** Metin yerinde düzenlenir; yazarken içerik DOM'a aittir, React yeniden yazmaz. */
export default function TextContent({ item }) {
  const ref = useRef(/** @type {HTMLDivElement | null} */ (null))
  const editing = useBoardStore((state) => (state.editing?.id === item.id ? state.editing : null))
  const isEditing = editing !== null

  useLayoutEffect(() => {
    const node = ref.current
    // Yeni metin doğrudan düzenlemede açılır: boş düğüme de ilk yazı yazılmalı.
    const writable = node && (!isEditing || !node.hasChildNodes())
    if (writable && node.textContent !== item.text) node.textContent = item.text
  }, [item.text, isEditing])

  useLayoutEffect(() => {
    const node = ref.current
    if (!node || !editing) return
    try {
      node.contentEditable = 'plaintext-only'
    } catch {
      node.contentEditable = 'true'
    }
    node.focus()
    const range = document.createRange()
    range.selectNodeContents(node)
    if (!editing.all) range.collapse(false)
    const selection = window.getSelection()
    selection?.removeAllRanges()
    selection?.addRange(range)
  }, [editing])

  useEffect(() => {
    if (!isEditing && ref.current) ref.current.contentEditable = 'false'
  }, [isEditing])

  useTypingViewport(ref, isEditing)

  /** Düz metin yapıştırma (`plaintext-only` olmayan tarayıcılar için). */
  function paste(event) {
    if (!isEditing) return
    event.preventDefault()
    document.execCommand('insertText', false, event.clipboardData.getData('text/plain'))
  }

  const note = hasNoteColor(item.ts)
  return (
    <div
      className={styles.note}
      style={{
        '--note-color': note ? hexColor(item.bgc) || TEXT_STYLES[item.ts].bgc : undefined,
        clipPath: item.ts === 'torn' ? tornClipPath(item.id) : undefined,
      }}
    >
      <div
        ref={ref}
        className={styles.text}
        data-text
        spellCheck={false}
        style={{
          fontSize: `${item.fs}cqw`,
          fontFamily: FONTS[item.font] || FONTS.dm,
          fontWeight: item.b ? 700 : 400,
          color: hexColor(item.col) || INK,
          textAlign: item.al || 'left',
        }}
        onInput={(event) =>
          useBoardStore.getState().typeText(item.id, event.currentTarget.innerText)
        }
        onPaste={paste}
        onBlur={(event) => useBoardStore.getState().endEdit(item.id, event.currentTarget.innerText)}
      />
    </div>
  )
}
