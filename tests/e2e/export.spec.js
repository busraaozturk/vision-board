// @ts-check
import fs from 'node:fs'
import { expect, test } from '@playwright/test'

const openPanel = (page) => page.getByRole('button', { name: 'İndir', exact: true }).click()
const panel = (page) => page.getByRole('dialog', { name: 'İndir' })

async function download(page) {
  const event = page.waitForEvent('download')
  await panel(page).getByRole('button', { name: 'Görseli indir' }).click()
  const file = await event
  return { name: file.suggestedFilename(), data: fs.readFileSync(await file.path()) }
}

/** PNG başlığından genişlik ve yükseklik. */
const pngSize = (data) => [data.readUInt32BE(16), data.readUInt32BE(20)]

/** İndirilen görseldeki bir noktanın rengi (oran olarak konum). */
const pixel = (page, data, x, y) =>
  page.evaluate(
    async ({ base64, x, y }) => {
      const image = new Image()
      image.src = `data:image/png;base64,${base64}`
      await image.decode()
      const canvas = document.createElement('canvas')
      canvas.width = image.width
      canvas.height = image.height
      const context = canvas.getContext('2d')
      context.drawImage(image, 0, 0)
      return [...context.getImageData(image.width * x, image.height * y, 1, 1).data.slice(0, 3)]
    },
    { base64: data.toString('base64'), x, y },
  )

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('Kaydedildi')).toBeVisible()
})

test('PNG ve JPG seçilen çözünürlükte iner', async ({ page }) => {
  await openPanel(page)
  await expect(panel(page)).toContainText('2400 × 2400 piksel')
  const png = await download(page)
  expect(png.name).toBe('2027 panom 2400x2400.png')
  expect(pngSize(png.data)).toEqual([2400, 2400])
  await expect(panel(page)).toContainText('İndirildi.')

  await panel(page).getByRole('button', { name: 'JPG' }).click()
  await panel(page).getByRole('button', { name: '1x' }).click()
  const jpg = await download(page)
  expect(jpg.name).toBe('2027 panom 1200x1200.jpg')
  expect(jpg.data.subarray(0, 2).toString('hex')).toBe('ffd8')
})

test('kilit ekranında cihaz boyutu kullanılır, çözünürlük gizlenir', async ({ page }) => {
  await page.getByRole('button', { name: '1:1 Kare' }).click()
  await page.getByRole('button', { name: 'Kilit ekranı · iPhone' }).click()
  await openPanel(page)
  await expect(panel(page)).toContainText('iPhone kilit ekranı için tam boyut')
  await expect(panel(page).getByRole('button', { name: '2x' })).toHaveCount(0)
  expect(pngSize((await download(page)).data)).toEqual([1179, 2556])
})

test('öge görselde yerinde çizilir; yakınlaştırma sonucu değiştirmez', async ({ page }) => {
  await page.getByRole('button', { name: 'Metin', exact: true }).click()
  await expect(page.locator('[data-text]')).toBeFocused()
  await page.keyboard.press('Escape')
  const board = await page.getByTestId('board').boundingBox()
  const note = await page.locator('[data-item-id]').boundingBox()
  // Post-it'in yazısız alt bölümü.
  const x = (note.x + note.width / 2 - board.x) / board.width
  const y = (note.y + note.height * 0.82 - board.y) / board.height

  await openPanel(page)
  const normal = await download(page)
  const [red, green, blue] = await pixel(page, normal.data, x, y)
  expect(red).toBeGreaterThan(240)
  expect(green).toBeGreaterThan(220)
  expect(blue).toBeLessThan(190)

  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'Yakınlaştır' }).click()
  await openPanel(page)
  const zoomed = await download(page)
  const colors = await pixel(page, zoomed.data, x, y)
  expect(Math.abs(colors[2] - blue)).toBeLessThan(8)
})

test('indirilemeyen ortamda görsel pencerede gösterilir', async ({ page }) => {
  await page.evaluate(() => delete HTMLAnchorElement.prototype.download)
  await openPanel(page)
  await panel(page).getByRole('button', { name: 'Görseli indir' }).click()
  const preview = page.getByRole('dialog', { name: 'Panonun görseli' })
  await expect(preview.getByRole('img')).toBeVisible()
  await preview.getByRole('button', { name: 'Kapat' }).click()
  await expect(preview).toBeHidden()
})

test('görsel üretilemezse hata gösterilir', async ({ page }) => {
  await page.evaluate(() => {
    HTMLCanvasElement.prototype.toBlob = (callback) => callback(null)
  })
  await openPanel(page)
  await panel(page).getByRole('button', { name: 'Görseli indir' }).click()
  await expect(panel(page)).toContainText('Görsel oluşturulamadı')
})

test('mobilde indirme penceresi alttan açılır', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await openPanel(page)
  await expect
    .poll(async () => {
      const box = await panel(page).boundingBox()
      return Math.abs(box.y + box.height - 844)
    })
    .toBeLessThan(2)
})
