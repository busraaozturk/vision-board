// @ts-check
import { useLetterStore } from '../../store/letterStore.js'
import Modal from '../common/Modal.jsx'
import styles from './Letter.module.css'
import LetterRead from './LetterRead.jsx'
import LetterSealed from './LetterSealed.jsx'
import LetterWrite from './LetterWrite.jsx'

const VIEWS = { write: LetterWrite, sealed: LetterSealed, read: LetterRead }

/** "Gelecekteki bana": yazma, mühürlü ve açılmış görünümler. */
export default function LetterDialog() {
  const view = useLetterStore((state) => state.view)
  if (!view) return null
  const View = VIEWS[view]
  return (
    <Modal
      key={view}
      labelledBy="letter-title"
      onClose={() => useLetterStore.getState().close()}
      className={styles.letter}
    >
      <View />
    </Modal>
  )
}
