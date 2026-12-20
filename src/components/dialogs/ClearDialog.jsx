// @ts-check
import { strings } from '../../data/strings.js'
import { useBoardStore } from '../../store/boardStore.js'
import { useUiStore } from '../../store/uiStore.js'
import Modal from '../common/Modal.jsx'
import styles from './Dialogs.module.css'

export default function ClearDialog() {
  const t = strings.clearDialog
  const close = () => useUiStore.getState().closeDialog()
  return (
    <Modal labelledBy="clear-text" onClose={close}>
      <p id="clear-text">{t.text}</p>
      <div className={styles.actions}>
        <button type="button" className="outlineButton" data-autofocus onClick={close}>
          {t.cancel}
        </button>
        <button
          type="button"
          className="primaryButton"
          onClick={() => {
            useBoardStore.getState().clearBoard()
            close()
          }}
        >
          {t.confirm}
        </button>
      </div>
    </Modal>
  )
}
