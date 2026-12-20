// @ts-check
import { useBoardStore } from '../../store/boardStore.js'
import { ratioToNumber } from '../../engine/ratio.js'
import styles from './Board.module.css'

export default function Board() {
  const bg = useBoardStore((state) => state.board.bg)
  const r = useBoardStore((state) => state.board.r)
  const isPaper = bg === 'paper'

  return (
    <div
      data-testid="board"
      className={`${styles.board} ${isPaper ? 'paper' : ''}`}
      style={{ '--ratio': ratioToNumber(r), background: isPaper ? undefined : bg }}
    />
  )
}
