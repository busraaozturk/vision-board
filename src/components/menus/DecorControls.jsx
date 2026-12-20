// @ts-check
import { DECOR } from '../../data/decor/index.js'
import { strings } from '../../data/strings.js'
import { clamp } from '../../engine/gestures.js'
import { hexColor } from '../../engine/text.js'
import { useBoardStore } from '../../store/boardStore.js'
import styles from './ItemMenu.module.css'
import LiveInput from './LiveInput.jsx'

/** Süs rengi (renklendirilebilenlerde) ve opaklık. */
export default function DecorControls({ item }) {
  const t = strings.decor
  const preview = useBoardStore((state) =>
    state.preview?.id === item.id ? state.preview.patch : null,
  )
  const current = { ...item, ...preview }
  const color = DECOR[item.k]?.col
  const { previewItem } = useBoardStore.getState()

  return (
    <>
      {color && (
        <label className={styles.field} title={t.color}>
          {t.color}
          <LiveInput
            type="color"
            aria-label={t.color}
            value={hexColor(current.col) || color}
            onPreview={(col) => previewItem(item.id, { col })}
          />
        </label>
      )}
      <label className={styles.field} title={t.opacity}>
        {t.opacity}
        <LiveInput
          type="range"
          min="20"
          max="100"
          step="5"
          aria-label={t.opacity}
          value={Math.round(clamp(+current.op || 1, 0.2, 1) * 100)}
          onPreview={(value) => previewItem(item.id, { op: +value / 100 })}
        />
      </label>
    </>
  )
}
