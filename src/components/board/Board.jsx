import { strings } from '../../data/strings.js'
import styles from './Board.module.css'

export default function Board() {
  return (
    <div className={`${styles.board} paper`} style={{ '--ratio': '1' }}>
      <p className={styles.empty}>{strings.board.emptyHint}</p>
    </div>
  )
}
