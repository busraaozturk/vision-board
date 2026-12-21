// @ts-check
import { useRef } from 'react'
import { useBoardStore } from '../../store/boardStore.js'
import { useUiStore } from '../../store/uiStore.js'
import { ratioToNumber } from '../../engine/ratio.js'
import { backgroundStyle } from '../../engine/textures.js'
import styles from './Board.module.css'
import BoardItem from './BoardItem.jsx'
import LockGuide from './LockGuide.jsx'
import { useOutsideDeselect } from './useOutsideDeselect.js'
import { usePhotoDrop } from './usePhotoDrop.js'
import { useViewportGestures } from './useViewportGestures.js'

export default function Board() {
  const bg = useBoardStore((state) => state.board.bg)
  const r = useBoardStore((state) => state.board.r)
  const items = useBoardStore((state) => state.board.items)
  const isPaper = bg === 'paper'
  const arranging = useUiStore((state) => state.arranging)
  const ref = useRef(/** @type {HTMLDivElement | null} */ (null))

  const dragging = usePhotoDrop(ref)
  useOutsideDeselect()
  useViewportGestures(ref)

  return (
    <div
      ref={ref}
      data-testid="board"
      data-arranging={arranging || undefined}
      className={`${styles.board} ${isPaper ? 'paper' : ''} ${dragging ? styles.drop : ''}`}
      style={{ '--ratio': ratioToNumber(r), ...(isPaper ? undefined : backgroundStyle(bg)) }}
    >
      {items.map((item) => (
        <BoardItem key={item.id} item={item} />
      ))}
      <LockGuide ratio={r} background={bg} />
      <div className={styles.guideX} data-guide="x" hidden />
      <div className={styles.guideY} data-guide="y" hidden />
    </div>
  )
}
