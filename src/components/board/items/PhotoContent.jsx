// @ts-check
import { useBoardStore } from '../../../store/boardStore.js'
import styles from '../BoardItem.module.css'

/** @param {{ item: any }} props */
export default function PhotoContent({ item }) {
  const url = useBoardStore((state) =>
    item.src?.startsWith('idb:') ? state.imageUrls[item.src.slice(4)] : item.src,
  )
  return url ? <img className={styles.image} src={url} alt="" draggable={false} /> : null
}
