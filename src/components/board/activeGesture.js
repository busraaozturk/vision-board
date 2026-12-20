// @ts-check
/** Süren öge hareketi; ikinci parmak değince iptal edilir. */

/** @type {(() => void) | null} */
let cancel = null

/** @param {(() => void) | null} next */
export function setActiveGesture(next) {
  cancel = next
}

export function cancelActiveGesture() {
  cancel?.()
  cancel = null
}
