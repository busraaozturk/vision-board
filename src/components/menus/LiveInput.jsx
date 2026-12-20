// @ts-check
import { useEffect, useRef } from 'react'
import { useBoardStore } from '../../store/boardStore.js'

/**
 * Renk/aralık girişi: sürüklerken önizler, bırakınca tek geçmiş kaydı düşer.
 * React'te `onChange` her `input`ta çalıştığı için bitiş yerel `change` olayından alınır.
 * @param {{ value: string | number, onPreview: (value: string) => void } & Record<string, any>} props
 */
export default function LiveInput({ value, onPreview, ...rest }) {
  const ref = useRef(/** @type {HTMLInputElement | null} */ (null))

  useEffect(() => {
    const node = ref.current
    const commit = () => useBoardStore.getState().commitPreview()
    node?.addEventListener('change', commit)
    return () => {
      node?.removeEventListener('change', commit)
      commit()
    }
  }, [])

  return (
    <input ref={ref} {...rest} value={value} onChange={(event) => onPreview(event.target.value)} />
  )
}
