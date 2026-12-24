// @ts-check
import { memo, useMemo } from 'react'
import { flushSync } from 'react-dom'
import { DECOR } from '../../data/decor/index.js'
import { RESIZE_DIRS } from '../../engine/resize.js'
import { strings } from '../../data/strings.js'
import { useBoardStore } from '../../store/boardStore.js'
import styles from './BoardItem.module.css'
import DecorContent from './items/DecorContent.jsx'
import PhotoContent from './items/PhotoContent.jsx'
import SlotContent from './items/SlotContent.jsx'
import Stamp from './items/Stamp.jsx'
import TextContent from './items/TextContent.jsx'
import textStyles from './items/TextContent.module.css'
import { openPhotoPicker } from './photoPicker.js'
import { useItemGesture } from './useItemGesture.js'

const PHOTO_STYLES = ['classic', 'polaroid', 'tape']
/** Boyutlandırma tutamakları; 'se' eski tek tutamaktır (data-handle="scale"). */
const RESIZE_HANDLES = RESIZE_DIRS

const TEXT_KINDS = ['plain', 'hand', 'postit', 'torn']

/** @param {any} item Öge türüne göre kabuk sınıfları. */
function shellClass(item) {
  if (item.t === 'deco') return styles[`shadow-${DECOR[item.k]?.sh || 'flat'}`]
  if (item.t === 'txt') return textStyles[TEXT_KINDS.includes(item.ts) ? item.ts : 'plain']
  const style = styles[PHOTO_STYLES.includes(item.st) ? item.st : 'polaroid']
  return item.t === 'ph' ? `${style} ${styles.slot}` : style
}

/** @param {{ item: any }} props */
function BoardItem({ item: stored }) {
  const selected = useBoardStore((state) => state.selectedId === stored.id)
  const editing = useBoardStore((state) => state.editing?.id === stored.id)
  const preview = useBoardStore((state) =>
    state.preview?.id === stored.id ? state.preview.patch : null,
  )
  const item = useMemo(() => (preview ? { ...stored, ...preview } : stored), [stored, preview])
  const onTap = useMemo(() => {
    const edit = () => flushSync(() => useBoardStore.getState().startEdit(stored.id))
    return {
      text: stored.t === 'txt' ? edit : undefined,
      slot: stored.t === 'ph' ? () => openPhotoPicker(stored.id) : undefined,
    }
  }, [stored.id, stored.t])
  const onPointerDown = useItemGesture(stored, onTap)

  return (
    <div
      className={`${styles.item} ${shellClass(item)}`}
      data-item-id={item.id}
      data-item-type={item.t}
      data-shadow={item.t === 'deco' ? DECOR[item.k]?.sh : undefined}
      data-selected={selected || undefined}
      data-locked={item.lock || undefined}
      data-editing={editing || undefined}
      style={{
        left: `${item.x}%`,
        top: `${item.y}%`,
        width: `${item.w}%`,
        zIndex: item.z,
        transform: `rotate(${item.r || 0}deg)`,
        '--item-w': item.w,
      }}
      onPointerDown={onPointerDown}
      onDoubleClick={onTap.text}
    >
      {item.t === 'img' && <PhotoContent item={item} />}
      {item.t === 'txt' && <TextContent item={item} />}
      {item.t === 'deco' && <DecorContent item={item} />}
      {item.t === 'ph' && <SlotContent item={item} />}
      {item.done && item.t !== 'deco' && <Stamp item={item} />}
      {(item.t === 'img' || item.t === 'ph') && item.st === 'tape' && (
        <span className={styles.tapeStrip} data-tape />
      )}
      <span
        className={`${styles.handle} ${styles.rotate}`}
        data-handle="rotate"
        title={strings.item.rotate}
        aria-label={strings.item.rotate}
      />
      {RESIZE_HANDLES.map((dir) => (
        <span
          key={dir}
          className={`${styles.handle} ${styles.scale} ${styles[`dir-${dir}`]}`}
          data-handle={dir === 'se' ? 'scale' : `scale-${dir}`}
          title={strings.item.resizeFrom[dir]}
          aria-label={strings.item.resizeFrom[dir]}
        />
      ))}
    </div>
  )
}

export default memo(BoardItem)
