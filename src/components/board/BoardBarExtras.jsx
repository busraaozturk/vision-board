// @ts-check
import { LOCK_SCREENS } from '../../data/lockScreens.js'
import { strings } from '../../data/strings.js'
import { countDone } from '../../engine/stamp.js'
import { useBoardStore } from '../../store/boardStore.js'
import { useUiStore } from '../../store/uiStore.js'
import { PhoneIcon } from '../common/icons.jsx'
import styles from './BoardBar.module.css'

/** Yalnızca kilit ekranı oranlarında görünen kılavuz anahtarı. */
export function GuideToggle() {
  const ratio = useBoardStore((state) => state.board.r)
  const guide = useUiStore((state) => state.guide)
  if (!LOCK_SCREENS[ratio]) return null
  return (
    <button
      type="button"
      className={`pill ${guide ? styles.guideOn : ''}`}
      aria-pressed={guide}
      title={strings.lockGuide.title}
      onClick={() => useUiStore.getState().toggleGuide()}
    >
      <PhoneIcon />
      {strings.lockGuide.button}
    </button>
  )
}

export function DoneCounter() {
  const items = useBoardStore((state) => state.board.items)
  const { done, total } = countDone(items)
  if (!done) return null
  return <span className={styles.counter}>{strings.stamp.counter(done, total)}</span>
}
