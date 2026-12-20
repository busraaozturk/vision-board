// @ts-check
import { strings } from '../../data/strings.js'
import { useUiStore } from '../../store/uiStore.js'
import Modal from '../common/Modal.jsx'
import styles from './Dialogs.module.css'

export default function PrivacyDialog() {
  const t = strings.privacy
  const close = () => useUiStore.getState().closeDialog()
  return (
    <Modal labelledBy="privacy-title" onClose={close} className={styles.privacy}>
      <h2 id="privacy-title" className={styles.heading}>
        {t.title}
      </h2>
      {t.sections.map(([heading, text]) => (
        <section key={heading}>
          <h3>{heading}</h3>
          <p>{text}</p>
        </section>
      ))}
      <div className={styles.actions}>
        <button type="button" className="primaryButton" data-autofocus onClick={close}>
          {t.close}
        </button>
      </div>
    </Modal>
  )
}
