// @ts-check
/** Dosya indirilemeyen ortamlarda görseli gösterir (sağ tık / basılı tutup kaydetmek için). */
import { useEffect, useMemo } from 'react'
import { createPortal } from 'react-dom'
import { strings } from '../../data/strings.js'
import styles from './ExportPanel.module.css'

/** @param {{ blob: Blob, onClose: () => void }} props */
export default function ImagePreview({ blob, onClose }) {
  const t = strings.export
  const url = useMemo(() => URL.createObjectURL(blob), [blob])

  useEffect(() => () => URL.revokeObjectURL(url), [url])
  useEffect(() => {
    const key = (event) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [onClose])

  return createPortal(
    <div className={styles.backdrop}>
      <div className={styles.preview} role="dialog" aria-modal="true" aria-label={t.previewAlt}>
        <img src={url} alt={t.previewAlt} />
        <p>{t.previewText}</p>
        <button type="button" autoFocus onClick={onClose}>
          {t.close}
        </button>
      </div>
    </div>,
    document.body,
  )
}
