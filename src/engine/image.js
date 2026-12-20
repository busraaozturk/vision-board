// @ts-check

/** @param {string} src @returns {Promise<HTMLImageElement>} */
export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('img'))
    image.src = src
  })
}
