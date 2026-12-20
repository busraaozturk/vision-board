// @ts-check
import { DECOR, decorSource } from '../../../data/decor/index.js'
import { clamp } from '../../../engine/gestures.js'
import { hexColor } from '../../../engine/text.js'
import styles from '../BoardItem.module.css'

/** @param {{ item: any }} props */
export default function DecorContent({ item }) {
  const decor = DECOR[item.k]
  if (!decor) return null
  return (
    <img
      className={styles.image}
      style={{ opacity: clamp(+item.op || 1, 0.2, 1) }}
      src={decorSource(item.k, hexColor(item.col) || decor.col)}
      alt=""
      draggable={false}
    />
  )
}
