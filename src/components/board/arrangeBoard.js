// @ts-check
/** Ögelerin ekrandaki ölçülerini okuyup düzenleme motorunu çalıştırır. */
import { LOCK_SCREENS } from '../../data/lockScreens.js'
import { strings } from '../../data/strings.js'
import { arrange } from '../../engine/arrange.js'
import { ratioToNumber } from '../../engine/ratio.js'
import { playSound } from '../../engine/sounds.js'
import { useBoardStore } from '../../store/boardStore.js'
import { useUiStore } from '../../store/uiStore.js'

/** @param {'collage' | 'grid' | 'center'} mode */
export function arrangeBoard(mode) {
  const active = /** @type {HTMLElement | null} */ (document.activeElement)
  if (active?.isContentEditable) active.blur()
  const { board, selectedId, applyPatches } = useBoardStore.getState()
  const aspect = (item) => {
    const node = /** @type {HTMLElement | null} */ (
      document.querySelector(`[data-item-id="${item.id}"]`)
    )
    return node?.offsetWidth ? node.offsetHeight / node.offsetWidth : 1
  }
  const patches = arrange({
    items: board.items,
    mode,
    boardRatio: ratioToNumber(board.r),
    isLock: Boolean(LOCK_SCREENS[board.r]),
    aspect,
    selectedId,
  })
  if (!patches) {
    useUiStore.getState().showNotice(strings.arrange.empty)
    return
  }
  useUiStore.getState().startArranging()
  applyPatches(patches)
  playSound('rustle')
}
