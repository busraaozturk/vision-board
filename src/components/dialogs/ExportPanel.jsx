// @ts-check
/** İndirme seçenekleri: biçim, çözünürlük ve durum mesajı. */
import { createPortal } from 'react-dom'
import { LOCK_SCREENS } from '../../data/lockScreens.js'
import { PAPER_SIZES } from '../../data/paperSizes.js'
import { WALLPAPERS } from '../../data/wallpapers.js'
import { strings } from '../../data/strings.js'
import { exportSize } from '../../engine/export.js'
import { useBoardStore } from '../../store/boardStore.js'
import { useIsSheet } from '../menus/useIsSheet.js'
import { usableFormat } from './downloadImage.js'
import styles from './ExportPanel.module.css'

const FORMATS = ['png', 'jpg']
const PAPER_FORMATS = ['png', 'jpg', 'pdf']
const SCALES = [1, 2, 3]

function Choice({ label, options, value, text, onChange }) {
  return (
    <div className={styles.row}>
      {label}
      <div className={styles.segment} role="group" aria-label={label}>
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className={option === value ? styles.on : ''}
            aria-pressed={option === value}
            onClick={() => onChange(option)}
          >
            {text(option)}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function ExportPanel({ panelRef, settings, onChange, busy, message, onDownload }) {
  const t = strings.export
  const ratio = useBoardStore((state) => state.board.r)
  const isSheet = useIsSheet()
  const [width, height] = exportSize(ratio, settings.scale)
  const isLock = Boolean(LOCK_SCREENS[ratio])
  const paper = PAPER_SIZES[ratio]
  const isWallpaper = Boolean(WALLPAPERS[ratio])
  const format = usableFormat(settings.format, ratio)
  let info = t.info(width, height)
  if (isLock) info = t.lockInfo(width, height, t.lockNames[ratio])
  if (isWallpaper) info = t.wallpaperInfo(width, height)
  if (paper) info = t.paperInfo(paper.name, paper.mm)

  const panel = (
    <div
      ref={panelRef}
      className={`${styles.panel} ${isSheet ? styles.sheet : ''}`}
      role="dialog"
      aria-label={t.title}
    >
      <Choice
        label={t.format}
        options={paper ? PAPER_FORMATS : FORMATS}
        value={format}
        text={(format) => format.toUpperCase()}
        onChange={(format) => onChange({ ...settings, format })}
      />
      {!isLock && !isWallpaper && !paper && (
        <Choice
          label={t.resolution}
          options={SCALES}
          value={settings.scale}
          text={(scale) => `${scale}x`}
          onChange={(scale) => onChange({ ...settings, scale })}
        />
      )}
      <p className={styles.info}>{info}</p>
      <button
        type="button"
        className={`primaryButton ${styles.go}`}
        disabled={busy}
        onClick={onDownload}
      >
        {busy ? t.busy : format === 'pdf' ? t.goPdf : t.go}
      </button>
      <p className={`${styles.message} ${message?.error ? styles.error : ''}`} role="status">
        {message?.text}
      </p>
    </div>
  )

  return isSheet ? createPortal(panel, document.body) : panel
}
