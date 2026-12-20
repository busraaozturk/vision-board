// @ts-check
import { memo } from 'react'
import { strings } from '../../data/strings.js'
import { useBoardStore } from '../../store/boardStore.js'
import styles from './BoardItem.module.css'
import { useItemGesture } from './useItemGesture.js'

const PHOTO_STYLES = ['classic', 'polaroid', 'tape']

/** @param {{ item: any }} props Şimdilik yalnızca fotoğraf ögesi çizilir. */
function BoardItem({ item }) {
  const selected = useBoardStore((state) => state.selectedId === item.id)
  const url = useBoardStore((state) =>
    item.src?.startsWith('idb:') ? state.imageUrls[item.src.slice(4)] : item.src,
  )
  const onPointerDown = useItemGesture(item)
  const style = PHOTO_STYLES.includes(item.st) ? item.st : 'polaroid'

  return (
    <div
      className={`${styles.item} ${styles[style]}`}
      data-item-id={item.id}
      data-selected={selected || undefined}
      data-locked={item.lock || undefined}
      style={{
        left: `${item.x}%`,
        top: `${item.y}%`,
        width: `${item.w}%`,
        zIndex: item.z,
        transform: `rotate(${item.r || 0}deg)`,
      }}
      onPointerDown={onPointerDown}
    >
      {url && <img className={styles.image} src={url} alt="" draggable={false} />}
      {style === 'tape' && <span className={styles.tapeStrip} />}
      <span
        className={`${styles.handle} ${styles.rotate}`}
        data-handle="rotate"
        title={strings.item.rotate}
      />
      <span
        className={`${styles.handle} ${styles.scale}`}
        data-handle="scale"
        title={strings.item.resize}
      />
    </div>
  )
}

export default memo(BoardItem)
