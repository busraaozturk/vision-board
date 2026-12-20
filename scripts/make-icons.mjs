// @ts-check
/* global document */
/**
 * Uygulama simgelerini üretir (kendi çizimimiz: bordo zemin üstünde "v." yazısı, DM Serif Display /
 * OFL). Simge değişirse: `node scripts/make-icons.mjs`.
 */
import { readFileSync } from 'node:fs'
import { chromium } from '@playwright/test'

const font = readFileSync(
  'node_modules/@fontsource/dm-serif-display/files/dm-serif-display-latin-400-italic.woff2',
).toString('base64')

const ICONS = [
  { file: 'icon-192.png', size: 192, radius: 0.22 },
  { file: 'icon-512.png', size: 512, radius: 0.22 },
  // Maskable ve iOS simgeleri köşeleri kendileri keser: zemin tam dolu olmalı.
  { file: 'icon-maskable-512.png', size: 512, radius: 0 },
  { file: 'apple-touch-icon.png', size: 180, radius: 0 },
  { file: 'favicon-48.png', size: 48, radius: 0.22 },
]

const browser = await chromium.launch()
const page = await browser.newPage()
for (const { file, size, radius } of ICONS) {
  await page.setViewportSize({ width: size, height: size })
  await page.setContent(`
    <style>
      @font-face { font-family: logo; src: url(data:font/woff2;base64,${font}); font-style: italic; }
      body { margin: 0; background: transparent; }
      div { width: ${size}px; height: ${size}px; border-radius: ${size * radius}px; background: #681d32;
        display: grid; place-items: center; color: #faf8f5; font: italic ${size * 0.62}px/1 logo; }
      span { transform: translateY(-6%); }
    </style>
    <div><span>v.</span></div>`)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: `public/icons/${file}`, omitBackground: true })
}
await browser.close()
