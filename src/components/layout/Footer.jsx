// @ts-check
import { strings } from '../../data/strings.js'
import Dock from './Dock.jsx'
import styles from './Footer.module.css'
import Shortcuts from './Shortcuts.jsx'
import ZoomControls from './ZoomControls.jsx'

export default function Footer() {
  return (
    <div data-chrome className={styles.footer}>
      <Shortcuts />
      <div className={styles.mid}>
        <Dock />
        <p className={styles.caption}>{strings.footer.caption}</p>
      </div>
      <ZoomControls />
    </div>
  )
}
