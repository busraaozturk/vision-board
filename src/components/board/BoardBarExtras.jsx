// @ts-check
import { LOCK_SCREENS } from '../../data/lockScreens.js'
import { strings } from '../../data/strings.js'
import { daysLeft, isDue } from '../../engine/letter.js'
import { countDone, formatDate, fromYmd } from '../../engine/stamp.js'
import { useBoardStore } from '../../store/boardStore.js'
import { useLetterStore } from '../../store/letterStore.js'
import { useUiStore } from '../../store/uiStore.js'
import { MailIcon, PhoneIcon } from '../common/icons.jsx'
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

/** Mektubun durumuna göre yazısı değişen düğme. */
export function LetterButton() {
  const t = strings.letter
  const letter = useLetterStore((state) => state.letter)
  let label = t.write
  let title = t.writeHint
  let state = ''
  if (letter && isDue(letter)) {
    label = title = letter.opened ? t.read : t.ready
    state = styles.due
  } else if (letter) {
    const days = daysLeft(letter)
    label =
      days === 0 && letter.openTime
        ? t.todayAt(letter.openTime)
        : days === 1
          ? t.tomorrow
          : t.inDays(days)
    title = t.openDate(formatDate(fromYmd(letter.openAt)), letter.openTime)
    state = styles.sealed
  }
  return (
    <button
      type="button"
      className={`pill ${styles.letterButton} ${state}`}
      aria-haspopup="dialog"
      aria-label={label}
      title={title}
      onClick={() => useLetterStore.getState().open()}
    >
      <MailIcon />
      <span>{label}</span>
    </button>
  )
}
