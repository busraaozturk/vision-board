// @ts-check
import { strings } from '../../data/strings.js'
import { useBoardStore } from '../../store/boardStore.js'
import { openPhotoPicker } from '../board/photoPicker.js'
import styles from './ItemMenu.module.css'

/** Fotoğraf stilleri; boş fotoğraf yerinde ayrıca galeri düğmesi. */
export default function PhotoControls({ item }) {
  const style = item.st || 'polaroid'
  return (
    <>
      {item.t === 'ph' && (
        <button type="button" className={styles.pick} onClick={() => openPhotoPicker(item.id)}>
          {strings.slot.pick}
        </button>
      )}
      {strings.photoMenu.styles.map(([value, name]) => (
        <button
          key={value}
          type="button"
          className={style === value ? styles.on : ''}
          aria-pressed={style === value}
          onClick={() => useBoardStore.getState().setPhotoStyle(item.id, value)}
        >
          {name}
        </button>
      ))}
    </>
  )
}
