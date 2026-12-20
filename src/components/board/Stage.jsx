// @ts-check
import { useEffect, useRef } from 'react'
import ItemMenu from '../menus/ItemMenu.jsx'
import styles from './Stage.module.css'
import { attachZoom } from './zoomController.js'

export default function Stage({ children }) {
  const stage = useRef(/** @type {HTMLDivElement | null} */ (null))
  const wrap = useRef(/** @type {HTMLDivElement | null} */ (null))

  useEffect(() => {
    if (!stage.current || !wrap.current) return undefined
    return attachZoom(stage.current, wrap.current)
  }, [])

  return (
    <div ref={stage} className={styles.stage} data-testid="stage">
      <div ref={wrap} className={styles.zoomWrap}>
        {children}
      </div>
      <ItemMenu />
    </div>
  )
}
