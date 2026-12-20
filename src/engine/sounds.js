// @ts-check
/** Web Audio ile üretilen çok hafif sesler (prototipteki `SFX`). Ses dosyası yoktur. */

const STORAGE_KEY = 'vision-sound'

let context = null
let master = null
const noiseBuffers = {}

export function soundEnabled() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== 'off'
  } catch {
    return true
  }
}

export function setSoundEnabled(on) {
  try {
    localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off')
  } catch {
    // Tercih saklanamazsa yalnızca bu oturumda varsayılan kalır.
  }
}

/** Ses bağlamını açar; mobil tarayıcılar bunu kullanıcı hareketi içinde ister. */
export function unlockSound() {
  try {
    if (!context) {
      const Context = window.AudioContext || /** @type {any} */ (window).webkitAudioContext
      if (!Context) return null
      context = new Context()
      master = context.createGain()
      master.gain.value = 0.55
      master.connect(context.destination)
    }
    if (context.state === 'suspended') context.resume()
    return context
  } catch {
    return null
  }
}

function noiseBuffer(a, seconds) {
  const key = Math.round(seconds * 100)
  if (noiseBuffers[key]) return noiseBuffers[key]
  const length = Math.max(1, Math.floor(a.sampleRate * seconds))
  const buffer = a.createBuffer(1, length, a.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1
  return (noiseBuffers[key] = buffer)
}

/** Süzülmüş gürültü: kâğıt, bant, vuruş. */
function noise(a, t, o) {
  const source = a.createBufferSource()
  source.buffer = noiseBuffer(a, o.d)
  const filter = a.createBiquadFilter()
  filter.type = o.type || 'bandpass'
  filter.frequency.setValueAtTime(o.f, t)
  if (o.f2) filter.frequency.exponentialRampToValueAtTime(o.f2, t + o.d)
  filter.Q.value = o.q || 1
  const gain = a.createGain()
  gain.gain.setValueAtTime(0, t)
  gain.gain.linearRampToValueAtTime(o.v, t + (o.attack || 0.004))
  gain.gain.exponentialRampToValueAtTime(0.0001, t + o.d)
  source.connect(filter)
  filter.connect(gain)
  gain.connect(master)
  source.start(t)
  source.stop(t + o.d + 0.02)
}

function tone(a, t, o) {
  const source = a.createOscillator()
  source.frequency.setValueAtTime(o.f, t)
  if (o.f2) source.frequency.exponentialRampToValueAtTime(o.f2, t + o.d)
  const gain = a.createGain()
  gain.gain.setValueAtTime(0, t)
  gain.gain.linearRampToValueAtTime(o.v, t + 0.004)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + o.d)
  source.connect(gain)
  gain.connect(master)
  source.start(t)
  source.stop(t + o.d + 0.02)
}

const SOUNDS = {
  tape: (a, t) => {
    for (let i = 0; i < 16; i += 1) {
      noise(a, t + i * 0.017 + Math.random() * 0.007, {
        d: 0.028,
        f: 2200 + Math.random() * 2800,
        q: 2.4,
        v: 0.035 + Math.random() * 0.03,
      })
    }
    noise(a, t, { d: 0.3, f: 2600, f2: 1400, q: 0.7, v: 0.022 })
  },
  pin: (a, t) => {
    noise(a, t, { d: 0.035, type: 'highpass', f: 3200, v: 0.06 })
    tone(a, t + 0.006, { f: 190, f2: 85, d: 0.09, v: 0.1 })
  },
  rustle: (a, t) => {
    for (let i = 0; i < 5; i += 1) {
      noise(a, t + i * 0.042 + Math.random() * 0.01, {
        d: 0.085,
        f: 1700 + Math.random() * 1900,
        q: 0.6,
        v: 0.018 + Math.random() * 0.016,
        attack: 0.012,
      })
    }
  },
  peel: (a, t) => noise(a, t, { d: 0.2, f: 1100, f2: 4200, q: 1.4, v: 0.035, attack: 0.03 }),
  stamp: (a, t) => {
    tone(a, t, { f: 125, f2: 52, d: 0.17, v: 0.2 })
    noise(a, t, { d: 0.07, type: 'lowpass', f: 850, v: 0.1 })
  },
  tap: (a, t) => noise(a, t, { d: 0.045, type: 'lowpass', f: 1300, v: 0.035 }),
}

/** @param {'tape'|'pin'|'rustle'|'peel'|'stamp'|'tap'} name */
export function playSound(name) {
  if (!soundEnabled()) return
  try {
    const a = unlockSound()
    if (a) SOUNDS[name]?.(a, a.currentTime + 0.01)
  } catch {
    // Ses çalınamazsa işlem sessizce sürer.
  }
}
