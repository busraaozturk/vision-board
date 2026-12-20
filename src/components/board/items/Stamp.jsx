// @ts-check
import { strings } from '../../../data/strings.js'
import { formatDate, fromYmd, stampDate } from '../../../engine/stamp.js'
import { useUiStore } from '../../../store/uiStore.js'
import styles from './Stamp.module.css'

export default function Stamp({ item }) {
  const fresh = useUiStore((state) => state.freshStamp === item.id)
  return (
    <div
      className={`${styles.stamp} ${fresh ? styles.fresh : ''}`}
      data-stamp
      role="img"
      aria-label={strings.stamp.label(formatDate(fromYmd(item.done)))}
      onAnimationEnd={() => useUiStore.setState({ freshStamp: null })}
    >
      {strings.stamp.text}
      <small>{stampDate(item.done)}</small>
    </div>
  )
}
