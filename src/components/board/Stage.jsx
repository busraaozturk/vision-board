// @ts-check
import PhotoMenu from '../menus/PhotoMenu.jsx'
import styles from './Stage.module.css'

export default function Stage({ children }) {
  return (
    <div className={styles.stage}>
      <div className={styles.zoomWrap}>{children}</div>
      <PhotoMenu />
    </div>
  )
}
