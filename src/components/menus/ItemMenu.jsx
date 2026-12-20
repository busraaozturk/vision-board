// @ts-check
/** Seçili ögenin bağlamsal menüsü: türe özel denetimler + ortak işlemler. */
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { strings } from '../../data/strings.js'
import { playSound } from '../../engine/sounds.js'
import { useBoardStore } from '../../store/boardStore.js'
import DecorControls from './DecorControls.jsx'
import { LockIcon, StampIcon } from './icons.jsx'
import styles from './ItemMenu.module.css'
import PhotoControls from './PhotoControls.jsx'
import TextControls from './TextControls.jsx'
import { useMenuPosition } from './useMenuPosition.js'

const ROTATE_STEP = 15

const KINDS = {
  img: { Controls: PhotoControls, label: strings.photoMenu.label },
  ph: { Controls: PhotoControls, label: strings.photoMenu.label },
  txt: { Controls: TextControls, label: strings.textMenu.label },
  deco: { Controls: DecorControls, label: strings.decor.label },
}

export default function ItemMenu() {
  const item = useBoardStore((state) =>
    state.board.items.find((entry) => entry.id === state.selectedId),
  )
  if (!item || !KINDS[item.t]) return null
  // `key`: seçim değişince katman satırı kapanır.
  return <Menu key={item.id} item={item} />
}

/** @param {{ item: any }} props */
function Menu({ item }) {
  const t = strings.photoMenu
  const [layersOpen, setLayersOpen] = useState(false)
  const editing = useBoardStore((state) => state.editing?.id === item.id)
  const { rotateItem, moveItemLayer, toggleLock, toggleDone, duplicateItem, removeItem } =
    useBoardStore.getState()
  const { ref, isSheet } = useMenuPosition(item, layersOpen)
  const lockLabel = item.lock ? t.unlock : t.lock
  const { Controls, label } = KINDS[item.t]

  const menu = (
    <div
      ref={ref}
      className={`${styles.menu} ${isSheet ? styles.sheet : ''}`}
      data-item-menu
      data-ghost={editing || undefined}
      role="toolbar"
      aria-label={label}
    >
      <Controls item={item} />
      <span className={styles.separator} />
      <button
        type="button"
        aria-label={t.rotateLeft}
        title={t.rotateLeft}
        disabled={item.lock}
        onClick={() => rotateItem(item.id, -ROTATE_STEP)}
      >
        ↺
      </button>
      <button
        type="button"
        aria-label={t.rotateRight}
        title={t.rotateRight}
        disabled={item.lock}
        onClick={() => rotateItem(item.id, ROTATE_STEP)}
      >
        ↻
      </button>
      <span className={styles.separator} />
      {(item.t === 'img' || item.t === 'txt') && (
        <button
          type="button"
          className={`${styles.done} ${item.done ? styles.on : ''}`}
          aria-pressed={Boolean(item.done)}
          title={item.done ? strings.stamp.remove : strings.stamp.add}
          onClick={() => {
            if (!item.done) playSound('stamp')
            toggleDone(item.id)
          }}
        >
          <StampIcon />
          <span>{strings.stamp.button}</span>
        </button>
      )}
      <button
        type="button"
        className={layersOpen ? styles.on : ''}
        aria-expanded={layersOpen}
        title={t.layerTitle}
        onClick={() => setLayersOpen((open) => !open)}
      >
        {t.layer}
      </button>
      <button
        type="button"
        className={item.lock ? styles.on : ''}
        aria-label={lockLabel}
        title={lockLabel}
        onClick={() => toggleLock(item.id)}
      >
        <LockIcon />
      </button>
      <button type="button" title={t.duplicateTitle} onClick={() => duplicateItem(item.id)}>
        {t.duplicate}
      </button>
      <button
        type="button"
        className={styles.remove}
        title={t.removeTitle}
        disabled={item.lock}
        onClick={() => {
          playSound('rustle')
          removeItem(item.id)
        }}
      >
        {t.remove}
      </button>
      {layersOpen && (
        <div className={styles.layerRow}>
          {t.layers.map(([op, name]) => (
            <button key={op} type="button" onClick={() => moveItemLayer(item.id, op)}>
              {name}
            </button>
          ))}
        </div>
      )}
    </div>
  )

  return isSheet ? createPortal(menu, document.body) : menu
}
