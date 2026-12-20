// @ts-check
/** 40 fotoğraflı panoda sürükleme akıcılığı; işlemci 4 kat yavaşlatılarak (orta telefon). */
import { expect, test } from '@playwright/test'

const COUNT = 40

async function seed(page) {
  await page.evaluate(
    (count) =>
      new Promise((resolve) => {
        const canvas = document.createElement('canvas')
        canvas.width = canvas.height = 800
        const g = /** @type {CanvasRenderingContext2D} */ (canvas.getContext('2d'))
        for (let i = 0; i < 400; i += 1) {
          g.fillStyle = `hsl(${i * 37}, 50%, 60%)`
          g.fillRect((i * 97) % 800, (i * 53) % 800, 60, 60)
        }
        const src = canvas.toDataURL('image/jpeg')
        const items = Array.from({ length: count }, (_, i) => ({
          id: `p${i}`,
          t: 'img',
          st: i % 2 ? 'polaroid' : 'classic',
          src,
          ar: 1,
          x: (i % 8) * 11.5 + 2,
          y: Math.floor(i / 8) * 17 + 4,
          w: 14,
          r: (i % 5) - 2,
          z: i + 1,
        }))
        const request = indexedDB.open('vision-board')
        request.onsuccess = () => {
          const tx = request.result.transaction('kv', 'readwrite')
          const board = { v: 2, title: 'hız', r: '1/1', bg: 'paper', items, top: count }
          tx.objectStore('kv').put(board, 'state')
          tx.oncomplete = () => resolve(null)
        }
      }),
    COUNT,
  )
}

test('40 ögeli panoda sürükleme akıcı kalır', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('status')).toHaveText('Kaydedildi')
  await seed(page)
  await page.reload()
  await expect(page.locator('[data-item-id]')).toHaveCount(COUNT)
  const session = await page.context().newCDPSession(page)
  await session.send('Emulation.setCPUThrottlingRate', { rate: 4 })

  const target = await page.locator('[data-item-id="p39"]').boundingBox()
  if (!target) throw new Error('öge görünmüyor')
  const x = target.x + target.width / 2
  const y = target.y + target.height / 2
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.evaluate(() => {
    const frames = []
    let last = performance.now()
    const tick = (now) => {
      frames.push(now - last)
      last = now
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
    Object.assign(window, { frames })
  })
  for (let i = 1; i <= 90; i += 1) await page.mouse.move(x - i * 3, y - i * 2)
  const frames = await page.evaluate(() => /** @type {any} */ (window).frames.slice(1))
  await page.mouse.up()

  const sorted = [...frames].sort((a, b) => a - b)
  const median = sorted[Math.floor(sorted.length / 2)]
  const p95 = sorted[Math.floor(sorted.length * 0.95)]
  console.log(
    `kare süresi: ortanca ${median.toFixed(1)} ms, %95 ${p95.toFixed(1)} ms, ${frames.length} kare`,
  )
  expect(median).toBeLessThan(20)
  expect(p95).toBeLessThan(50)
})
