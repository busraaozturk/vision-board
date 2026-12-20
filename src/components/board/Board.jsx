// @ts-check
import { useRef } from 'react'
import { useBoardStore } from '../../store/boardStore.js'
import { ratioToNumber } from '../../engine/ratio.js'
import styles from './Board.module.css'
import BoardItem from './BoardItem.jsx'
import { useOutsideDeselect } from './useOutsideDeselect.js'
import { usePhotoDrop } from './usePhotoDrop.js'
import { useViewportGestures } from './useViewportGestures.js'

export default function Board() {
  const bg = useBoardStore((state) => state.board.bg)
  const r = useBoardStore((state) => state.board.r)
  const items = useBoardStore((state) => state.board.items)
  const isPaper = bg === 'paper'
  const ref = useRef(/** @type {HTMLDivElement | null} */ (null))

  const dragging = usePhotoDrop(ref)
  useOutsideDeselect()
  useViewportGestures(ref)

  return (
    <div
      ref={ref}
      data-testid="board"
      className={`${styles.board} ${isPaper ? 'paper' : ''} ${dragging ? styles.drop : ''}`}
      style={{ '--ratio': ratioToNumber(r), background: isPaper ? undefined : bg }}
    >
      {items.map((item) => (
        <BoardItem key={item.id} item={item} />
      ))}
      <div className={styles.guideX} data-guide="x" hidden />
      <div className={styles.guideY} data-guide="y" hidden />
    </div>
  )
}
