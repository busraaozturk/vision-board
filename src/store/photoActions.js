// @ts-check
/** Fotoğraf yükleme: küçült → WebP → IndexedDB `img` deposu → tek geçmiş kaydıyla panoya ekle. */
import {
  FALLBACK_PHOTO_SIDE,
  MAX_PHOTO_SIDE,
  photoPlacement,
  shrinkImage,
} from '../engine/photo.js'
import { fillSlot } from '../engine/newItems.js'
import { playSound } from '../engine/sounds.js'
import { ratioToNumber } from '../engine/ratio.js'
import { createId } from './id.js'

const WEBP_QUALITY = 0.9
const JPEG_QUALITY = 0.82

/** @param {Function} set @param {Function} get @param {() => import('idb').IDBPDatabase | null} getDb */
export function createPhotoActions(set, get, getDb) {
  /** Kalıcı kayıt varsa blob olarak saklar; yoksa data URL (prototipteki gibi). */
  async function storePhoto(file) {
    const db = getDb()
    const canvas = await shrinkImage(file, db ? MAX_PHOTO_SIDE : FALLBACK_PHOTO_SIDE)
    const aspect = canvas.height / canvas.width
    if (!db) return { src: canvas.toDataURL('image/jpeg', JPEG_QUALITY), aspect }

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', WEBP_QUALITY))
    if (!blob) throw new Error('blob')
    const key = `i${createId()}${createId()}`
    await db.put('img', blob, key)
    set((state) => ({ imageUrls: { ...state.imageUrls, [key]: URL.createObjectURL(blob) } }))
    return { src: `idb:${key}`, aspect }
  }

  return {
    /** @type {Record<string, string>} IndexedDB anahtarı → nesne URL'si */
    imageUrls: {},
    /** Yükleme sürerken `{current, total}`. */
    photoProgress: /** @type {{current: number, total: number} | null} */ (null),
    photoError: false,

    /**
     * @param {FileList | File[]} fileList
     * @param {{x: number, y: number} | null} [at]
     * @param {string | null} [slotId] Doldurulacak fotoğraf yeri
     */
    async addPhotos(fileList, at = null, slotId = null) {
      const files = [...fileList].filter((file) => file.type.startsWith('image/'))
      if (!files.length || get().photoProgress) return

      const added = []
      for (const [index, file] of files.entries()) {
        set({ photoProgress: { current: index + 1, total: files.length }, photoError: false })
        try {
          const { src, aspect } = await storePhoto(file)
          added.push({ src, aspect, index })
        } catch {
          // Bozuk/desteklenmeyen dosya atlanır; hiçbiri eklenemezse aşağıda hata gösterilir.
        }
      }
      set({ photoProgress: null, photoError: added.length === 0 })
      if (!added.length) return

      let lastId = null
      get().commit((board) => {
        const boardRatio = ratioToNumber(board.r)
        for (const { src, aspect, index } of added) {
          lastId = createId()
          const slot = board.items.find((item) => item.id === slotId && item.t === 'ph')
          if (slot && index === added[0].index) {
            board.items = board.items.filter((item) => item !== slot)
            board.items.push({ id: lastId, src, ...fillSlot(slot, aspect) })
            continue
          }
          const place = photoPlacement({
            count: files.length,
            index,
            aspect,
            boardRatio,
            at,
          })
          board.items.push({
            id: lastId,
            t: 'img',
            st: board.pst || 'polaroid',
            src,
            ...place,
            z: ++board.top,
          })
        }
      })
      set({ selectedId: lastId })
      playSound('rustle')
    },
  }
}
