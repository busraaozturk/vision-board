// @ts-check
import { useEffect, useRef } from 'react'
import { strings } from '../../data/strings.js'
import { useBoardStore } from '../../store/boardStore.js'
import styles from './TopBar.module.css'

/** Pano adı yerinde düzenlenir; odak çıkınca tek geçmiş kaydıyla saklanır. */
export default function TitleEditor() {
  const title = useBoardStore((state) => state.board.title)
  const ref = useRef(/** @type {HTMLHeadingElement | null} */ (null))

  useEffect(() => {
    const node = ref.current
    if (node && document.activeElement !== node) node.textContent = title
  }, [title])

  function edit() {
    const node = ref.current
    if (!node) return
    node.focus()
    window.getSelection()?.selectAllChildren(node)
  }

  function save() {
    const node = /** @type {HTMLHeadingElement} */ (ref.current)
    const next = node.textContent?.trim() || strings.title.fallback
    node.textContent = next
    useBoardStore.getState().setTitle(next)
  }

  return (
    <div className={styles.titleGroup}>
      <h1
        ref={ref}
        className={styles.title}
        contentEditable
        suppressContentEditableWarning
        spellCheck={false}
        aria-label={strings.title.field}
        onBlur={save}
        onKeyDown={(event) => {
          if (event.key !== 'Enter') return
          event.preventDefault()
          event.currentTarget.blur()
        }}
      />
      <button
        type="button"
        className={`iconButton ${styles.titleEdit}`}
        aria-label={strings.topBar.editTitle}
        title={strings.topBar.editTitle}
        onClick={edit}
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
          <path d="M4 20h4L19 9l-4-4L4 16z" />
          <path d="m13.5 6.5 4 4" />
        </svg>
      </button>
    </div>
  )
}
