// @ts-check
import { INK, TEXT_STYLES, hasNoteColor } from '../../data/textStyles.js'
import { strings } from '../../data/strings.js'
import { hexColor, nextAlign, stepFontSize } from '../../engine/text.js'
import { useBoardStore } from '../../store/boardStore.js'
import { AlignIcon } from './icons.jsx'
import styles from './ItemMenu.module.css'
import LiveInput from './LiveInput.jsx'

export default function TextControls({ item }) {
  const t = strings.textMenu
  const preview = useBoardStore((state) =>
    state.preview?.id === item.id ? state.preview.patch : null,
  )
  const current = { ...item, ...preview }
  const { setTextStyle, updateItem, previewItem } = useBoardStore.getState()
  const update = (patch) => updateItem(item.id, patch)
  const note = hasNoteColor(item.ts)

  return (
    <>
      <select
        aria-label={t.style}
        value={TEXT_STYLES[item.ts] ? item.ts : 'plain'}
        onChange={(event) => setTextStyle(item.id, event.target.value)}
      >
        {t.styles.map(([value, name]) => (
          <option key={value} value={value}>
            {name}
          </option>
        ))}
      </select>
      <select
        aria-label={t.font}
        value={t.fonts.some(([key]) => key === item.font) ? item.font : 'dm'}
        onChange={(event) => update({ font: event.target.value })}
      >
        {t.fonts.map(([value, name]) => (
          <option key={value} value={value}>
            {name}
          </option>
        ))}
      </select>
      <span className={styles.separator} />
      <button
        type="button"
        aria-label={t.smaller}
        title={t.smallerTitle}
        onClick={() => update({ fs: stepFontSize(item.fs, -1) })}
      >
        A−
      </button>
      <button
        type="button"
        aria-label={t.larger}
        title={t.largerTitle}
        onClick={() => update({ fs: stepFontSize(item.fs, 1) })}
      >
        A+
      </button>
      <button
        type="button"
        className={item.b ? styles.on : ''}
        aria-label={t.bold}
        aria-pressed={Boolean(item.b)}
        title={t.bold}
        onClick={() => update({ b: !item.b })}
      >
        <b>{t.boldSymbol}</b>
      </button>
      <button
        type="button"
        aria-label={t.align}
        title={t.align}
        onClick={() => update({ al: nextAlign(item.al) })}
      >
        <AlignIcon align={item.al || 'left'} />
      </button>
      <span className={styles.separator} />
      <label className={styles.field} title={t.textColor}>
        {t.textColorShort}
        <LiveInput
          type="color"
          aria-label={t.textColor}
          value={hexColor(current.col) || INK}
          onPreview={(col) => previewItem(item.id, { col })}
        />
      </label>
      {note && (
        <label className={styles.field} title={t.noteColor}>
          {t.noteColorShort}
          <LiveInput
            type="color"
            aria-label={t.noteColor}
            value={hexColor(current.bgc) || TEXT_STYLES[item.ts].bgc}
            onPreview={(bgc) => previewItem(item.id, { bgc })}
          />
        </label>
      )}
    </>
  )
}
