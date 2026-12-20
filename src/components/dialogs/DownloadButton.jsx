// @ts-check
/** Üst menüdeki "İndir" düğmesi ve açtığı pencere. */
import { useEffect, useRef, useState } from 'react'
import { strings } from '../../data/strings.js'
import { canDownload, createImage, saveFile } from './downloadImage.js'
import styles from './ExportPanel.module.css'
import ExportPanel from './ExportPanel.jsx'
import ImagePreview from './ImagePreview.jsx'

/** @param {{ className: string }} props */
export default function DownloadButton({ className }) {
  const t = strings.export
  const [open, setOpen] = useState(false)
  const [settings, setSettings] = useState(
    /** @type {{format: 'png' | 'jpg' | 'pdf', scale: number}} */ ({ format: 'png', scale: 2 }),
  )
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState(/** @type {{text: string, error?: boolean}|null} */ (null))
  const [preview, setPreview] = useState(/** @type {Blob | null} */ (null))
  const button = useRef(/** @type {HTMLButtonElement | null} */ (null))
  const panel = useRef(/** @type {HTMLDivElement | null} */ (null))

  useEffect(() => {
    if (!open) return undefined
    const down = (event) => {
      if (panel.current?.contains(event.target) || button.current?.contains(event.target)) return
      setOpen(false)
    }
    const key = (event) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', down)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('pointerdown', down)
      document.removeEventListener('keydown', key)
    }
  }, [open])

  async function download() {
    setBusy(true)
    setMessage({ text: t.working })
    try {
      const { blob, name } = await createImage(settings.format, settings.scale)
      if (canDownload()) {
        saveFile(blob, name)
        setMessage({ text: t.done })
      } else {
        setMessage(null)
        setOpen(false)
        setPreview(blob)
      }
    } catch {
      setMessage({ text: t.failed, error: true })
    }
    setBusy(false)
  }

  return (
    <div className={styles.anchor}>
      <button
        ref={button}
        type="button"
        className={className}
        aria-label={strings.topBar.download}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          if (!busy) setMessage(null)
          setOpen(!open)
        }}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
        </svg>
        <span>{strings.topBar.download}</span>
      </button>
      {open && (
        <ExportPanel
          panelRef={panel}
          settings={settings}
          onChange={setSettings}
          busy={busy}
          message={message}
          onDownload={download}
        />
      )}
      {preview && <ImagePreview blob={preview} onClose={() => setPreview(null)} />}
    </div>
  )
}
