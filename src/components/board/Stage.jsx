// @ts-check
import styles from './Stage.module.css'

export default function Stage({ children }) {
  return (
    <div className={styles.stage}>
      <div className={styles.zoomWrap}>{children}</div>
    </div>
  )
}
