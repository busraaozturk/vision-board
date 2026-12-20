// @ts-check
/** Alt çubuktaki gizli dosya girişini açar. Tarayıcı bunu yalnızca kullanıcı hareketi içinde kabul eder. */

/** @type {HTMLInputElement | null} */
let input = null
/** @type {string | null} */
let slotId = null

/** @param {HTMLInputElement | null} node */
export function registerPhotoInput(node) {
  input = node
}

/** @param {string | null} [target] Doldurulacak fotoğraf yeri */
export function openPhotoPicker(target = null) {
  slotId = target
  input?.click()
}

export function takePickerTarget() {
  const target = slotId
  slotId = null
  return target
}
