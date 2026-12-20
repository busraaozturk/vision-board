// @ts-check
import { useEffect } from 'react'

const KEYBOARD_DELAY_MS = 350

/** Yazarken mobil alt çubuğu gizler ve klavye açılınca metni görünür alana kaydırır. */
export function useTypingViewport(ref, active) {
  useEffect(() => {
    if (!active) return undefined
    const keepVisible = () => {
      const node = ref.current
      if (!node) return
      const viewport = window.visualViewport
      const top = viewport?.offsetTop ?? 0
      const bottom = viewport ? viewport.offsetTop + viewport.height : window.innerHeight
      const rect = node.getBoundingClientRect()
      if (rect.bottom > bottom - 16 || rect.top < top + 8) {
        node.scrollIntoView({ block: 'center', inline: 'nearest' })
      }
    }
    document.body.classList.add('typing')
    const timer = setTimeout(keepVisible, KEYBOARD_DELAY_MS)
    window.visualViewport?.addEventListener('resize', keepVisible)
    return () => {
      clearTimeout(timer)
      window.visualViewport?.removeEventListener('resize', keepVisible)
      document.body.classList.remove('typing')
    }
  }, [ref, active])
}
