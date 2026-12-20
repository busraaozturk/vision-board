// @ts-check
import { useSyncExternalStore } from 'react'

/** Dar ekran veya yatay telefon: menüler alt panel olarak açılır. */
const SHEET_QUERY = '(max-width: 700px), (max-height: 500px) and (pointer: coarse)'

const media = () => window.matchMedia?.(SHEET_QUERY)

function subscribe(onChange) {
  const list = media()
  list?.addEventListener('change', onChange)
  return () => list?.removeEventListener('change', onChange)
}

export function useIsSheet() {
  return useSyncExternalStore(subscribe, () => media()?.matches ?? false)
}
