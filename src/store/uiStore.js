// @ts-check
/** Pano verisi olmayan arayüz durumu: açık pencereler, tercihler, geçici bildirim. */
import { create } from 'zustand'
import { setSoundEnabled, soundEnabled } from '../engine/sounds.js'

const GUIDE_KEY = 'vision-lsg'
const NOTICE_MS = 2200
const ARRANGE_MS = 650

function guideEnabled() {
  try {
    return localStorage.getItem(GUIDE_KEY) !== 'off'
  } catch {
    return true
  }
}

let noticeTimer
let arrangeTimer

export const useUiStore = create((set, get) => ({
  /** Az önce basılan damga (canlandırma için). */
  freshStamp: /** @type {string | null} */ (null),
  /** Açık pencere. */
  dialog: /** @type {'templates' | 'clear' | 'privacy' | null} */ (null),
  previewing: false,
  arranging: false,
  notice: /** @type {string | null} */ (null),
  sound: soundEnabled(),
  guide: guideEnabled(),

  openDialog: (dialog) => set({ dialog }),
  closeDialog: () => set({ dialog: null }),

  toggleSound() {
    const sound = !get().sound
    setSoundEnabled(sound)
    set({ sound })
  },

  toggleGuide() {
    const guide = !get().guide
    try {
      localStorage.setItem(GUIDE_KEY, guide ? 'on' : 'off')
    } catch {
      // Tercih saklanamazsa yalnızca bu oturumda geçerli olur.
    }
    set({ guide })
  },

  /** Üst menüde kısa süre görünen uyarı. */
  showNotice(notice) {
    clearTimeout(noticeTimer)
    set({ notice })
    noticeTimer = setTimeout(() => set({ notice: null }), NOTICE_MS)
  },

  /** Düzenleme sırasında ögeler yumuşakça yerine kayar. */
  startArranging() {
    clearTimeout(arrangeTimer)
    set({ arranging: true })
    arrangeTimer = setTimeout(() => set({ arranging: false }), ARRANGE_MS)
  },
}))
