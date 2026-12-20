// @ts-check
import { LOCK_SCREENS } from '../../data/lockScreens.js'
import { isLightBackground } from '../../engine/color.js'
import { useUiStore } from '../../store/uiStore.js'
import styles from './LockGuide.module.css'

/** Kilit ekranında saat ve tuşların geleceği yerler; görsele çizilmez. */
export default function LockGuide({ ratio, background }) {
  const guide = useUiStore((state) => state.guide)
  const screen = LOCK_SCREENS[ratio]
  if (!screen || !guide) return null
  const now = new Date()
  const date = `${now.toLocaleDateString('tr-TR', { weekday: 'long' })} ${now.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })}`
  const time = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`
  const android = ratio === '1080/2400'

  return (
    <div
      className={`${styles.guide} ${isLightBackground(background) ? styles.light : ''} ${android ? styles.android : ''}`}
      data-testid="lock-guide"
      aria-hidden="true"
    >
      <div className={styles.clock}>
        <span>{date}</span>
        <b>{time}</b>
      </div>
      {!android && (
        <>
          <span className={`${styles.round} ${styles.left}`} />
          <span className={`${styles.round} ${styles.right}`} />
        </>
      )}
      <span className={styles.homeBar} />
    </div>
  )
}
