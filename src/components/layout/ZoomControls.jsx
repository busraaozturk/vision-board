// @ts-check
import { useEffect, useRef } from 'react'
import { MAX_ZOOM, MIN_ZOOM, ZOOM_STEP } from '../../engine/zoom.js'
import { fitZoom, getZoom, subscribeZoom, zoomBy } from '../board/zoomController.js'
import { strings } from '../../data/strings.js'
import styles from './ZoomControls.module.css'

export default function ZoomControls() {
  const t = strings.zoom
  const percent = useRef(/** @type {HTMLSpanElement | null} */ (null))
  const out = useRef(/** @type {HTMLButtonElement | null} */ (null))
  const into = useRef(/** @type {HTMLButtonElement | null} */ (null))

  // İki parmak hareketinde her karede React çizmesin diye DOM'a yazılır.
  useEffect(
    () =>
      subscribeZoom(() => {
        const zoom = getZoom()
        if (percent.current) percent.current.textContent = `${Math.round(zoom * 100)}%`
        if (out.current) out.current.disabled = zoom <= MIN_ZOOM
        if (into.current) into.current.disabled = zoom >= MAX_ZOOM
      }),
    [],
  )

  return (
    <div className={styles.zoomControls}>
      <div className={styles.buttons}>
        <button
          type="button"
          className={styles.button}
          title={t.zoomOut}
          aria-label={t.zoomOut}
          ref={out}
          onClick={() => zoomBy(1 / ZOOM_STEP)}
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
            <path d="M5 12h14" />
          </svg>
        </button>
        <span ref={percent} className={styles.percent} aria-live="polite">
          100%
        </span>
        <button
          type="button"
          className={styles.button}
          title={t.zoomIn}
          aria-label={t.zoomIn}
          ref={into}
          onClick={() => zoomBy(ZOOM_STEP)}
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
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </div>
      <button
        type="button"
        className={styles.fitButton}
        title={t.fit}
        aria-label={t.fit}
        onClick={fitZoom}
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
          <path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4" />
        </svg>
      </button>
    </div>
  )
}
