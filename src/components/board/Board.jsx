// @ts-check
import { useEffect, useRef } from 'react'
import { useBoardStore } from '../../store/boardStore.js'
import { ratioToNumber } from '../../engine/ratio.js'
import styles from './Board.module.css'
import BoardItem from './BoardItem.jsx'
import { useOutsideDeselect } from './useOutsideDeselect.js'
import { usePhotoDrop } from './usePhotoDrop.js'

export default function Board() {
  const bg = useBoardStore((state) => state.board.bg)
  const r = useBoardStore((state) => state.board.r)
  const items = useBoardStore((state) => state.board.items)
  const isPaper = bg === 'paper'
  const ref = useRef(/** @type {HTMLDivElement | null} */ (null))

  const dragging = usePhotoDrop(ref)
  useOutsideDeselect()

  // Pano üstü çubuk pano kenarlarına hizalanır (prototipteki gibi); genişlik React durumu olmadan CSS değişkenine yazılır.
  useEffect(() => {
    const board = ref.current
    if (!board || typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(() => {
      document.documentElement.style.setProperty('--board-width', `${board.offsetWidth}px`)
    })
    observer.observe(board)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-testid="board"
      className={`${styles.board} ${isPaper ? 'paper' : ''} ${dragging ? styles.drop : ''}`}
      style={{ '--ratio': ratioToNumber(r), background: isPaper ? undefined : bg }}
    >
      {items.map((item) => (item.t === 'img' ? <BoardItem key={item.id} item={item} /> : null))}
      <div className={styles.guideX} data-guide="x" hidden />
      <div className={styles.guideY} data-guide="y" hidden />
    </div>
  )
}
