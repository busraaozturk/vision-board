// @ts-check
import { strings } from '../../../data/strings.js'
import styles from './SlotContent.module.css'

/** Boş fotoğraf yeri. @param {{ item: any }} props */
export default function SlotContent({ item }) {
  return (
    <div className={styles.slot} style={{ aspectRatio: `1 / ${+item.ar || 1}` }}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="9" cy="10" r="2" />
        <path d="m21 17-5-5-9 8" />
      </svg>
      <span>{strings.slot.addPhoto}</span>
    </div>
  )
}
