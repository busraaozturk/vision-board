// @ts-check
import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { clamp } from '../../engine/gestures.js'
import { useIsSheet } from './useIsSheet.js'
import { subscribeZoom } from '../board/zoomController.js'

const GAP_EXTRA = 28

/** Menüyü ögenin üstüne (sığmazsa altına) yerleştirir; prototipteki `placeMenu`. */
function place(menu, id) {
  const stage = /** @type {HTMLElement} */ (menu.parentElement)
  const element = stage.querySelector(`[data-item-id="${id}"]`)
  if (!element) return
  menu.style.left = '0px'
  const r = element.getBoundingClientRect()
  const s = stage.getBoundingClientRect()
  const width = menu.offsetWidth
  const height = menu.offsetHeight
  const handle = parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue('--handle-size'),
  )
  const gap = (handle || 0) + GAP_EXTRA
  let top = r.top - s.top - height - gap
  if (top < 0) top = r.bottom - s.top + gap - 10
  if (top + height > stage.clientHeight) top = Math.max(0, r.top - s.top + 8)
  const left = clamp(
    r.left + r.width / 2 - s.left - width / 2,
    0,
    Math.max(0, stage.clientWidth - width),
  )
  menu.style.left = `${stage.scrollLeft + left}px`
  menu.style.top = `${stage.scrollTop + clamp(top, 0, Math.max(0, stage.clientHeight - height))}px`
}

/** @param {any} item @param {boolean} expanded */
export function useMenuPosition(item, expanded) {
  const isSheet = useIsSheet()
  const [menu, setMenu] = useState(/** @type {HTMLDivElement | null} */ (null))
  const ref = useCallback((node) => setMenu(node), [])

  useLayoutEffect(() => {
    if (menu && !isSheet) place(menu, item.id)
  }, [menu, isSheet, item, expanded])

  // Pano boyutu değişince veya fotoğraf yüklenince yeniden konumlandır.
  useEffect(() => {
    if (!menu || isSheet || typeof ResizeObserver === 'undefined') return undefined
    const stage = /** @type {HTMLElement} */ (menu.parentElement)
    const observer = new ResizeObserver(() => place(menu, item.id))
    observer.observe(stage)
    const element = stage.querySelector(`[data-item-id="${item.id}"]`)
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [menu, isSheet, item.id])

  // Yakınlaştırma veya kaydırma ögeyi ekranda oynatır.
  useEffect(() => {
    if (!menu || isSheet) return undefined
    return subscribeZoom(() => place(menu, item.id))
  }, [menu, isSheet, item.id])

  useEffect(() => {
    document.body.classList.add('sheet')
    return () => document.body.classList.remove('sheet')
  }, [])

  return { ref, isSheet }
}
