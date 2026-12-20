// @ts-check
import { expect, test } from '@playwright/test'

/** Tarayıcıda üretilen düz renkli PNG (depoya görsel dosyası eklemeden). */
async function addPhoto(page) {
  const base64 = await page.evaluate(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 400
    canvas.height = 300
    const context = canvas.getContext('2d')
    context.fillStyle = '#7a1f3c'
    context.fillRect(0, 0, 400, 300)
    return canvas.toDataURL('image/png').split(',')[1]
  })
  await page.getByTestId('photo-input').setInputFiles({
    name: 'foto.png',
    mimeType: 'image/png',
    buffer: Buffer.from(base64, 'base64'),
  })
  await expect(page.locator('[data-item-id] img')).toBeVisible()
}

const item = (page) => page.locator('[data-item-id]')
const menu = (page) => page.getByRole('toolbar', { name: 'Fotoğraf' })
const style = (page) => item(page).evaluate((el) => el.getAttribute('style'))

async function drag(page, from, dx, dy, key) {
  if (key) await page.keyboard.down(key)
  await page.mouse.move(from.x, from.y)
  await page.mouse.down()
  await page.mouse.move(from.x + dx, from.y + dy, { steps: 5 })
  await page.mouse.up()
  if (key) await page.keyboard.up(key)
}

async function centerOf(locator) {
  const box = await locator.boundingBox()
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
}

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('Kaydedildi')).toBeVisible()
  await addPhoto(page)
})

test('eklenen fotoğraf seçili gelir ve yenilemede korunur', async ({ page }) => {
  await expect(menu(page)).toBeVisible()
  await expect(page.getByText('Kaydedildi')).toBeVisible()
  const before = await style(page)

  await page.reload()

  await expect(page.locator('[data-item-id] img')).toBeVisible()
  expect(await style(page)).toBe(before)
})

test('taşıma tek geçmiş kaydı düşer ve pano merkezine yapışır', async ({ page }) => {
  const board = await centerOf(page.getByTestId('board'))
  const start = await centerOf(item(page))
  const before = await style(page)

  await drag(page, start, board.x + 3 - start.x, board.y + 3 - start.y)

  const end = await centerOf(item(page))
  expect(Math.abs(end.x - board.x)).toBeLessThan(1)
  expect(Math.abs(end.y - board.y)).toBeLessThan(1)
  await page.getByRole('button', { name: 'Geri al' }).click()
  await expect.poll(() => style(page)).toBe(before)
})

test('döndürme ve ölçekleme tutamaçları çalışır', async ({ page }) => {
  const rotate = await centerOf(item(page).locator('[data-handle="rotate"]'))
  await drag(page, rotate, 80, 40)
  expect(await style(page)).not.toContain('rotate(0deg)')

  const before = (await item(page).boundingBox()).width
  const scale = await centerOf(item(page).locator('[data-handle="scale"]'))
  await drag(page, scale, 60, 60)
  expect((await item(page).boundingBox()).width).toBeGreaterThan(before + 20)
})

test('menü: stil, kilit, çoğalt, sil', async ({ page }) => {
  await menu(page).getByRole('button', { name: 'Bantlı' }).click()
  await expect(menu(page).getByRole('button', { name: 'Bantlı' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )

  await menu(page).getByRole('button', { name: 'Kilitle' }).click()
  await expect(menu(page).getByRole('button', { name: 'Sil' })).toBeDisabled()
  const locked = await style(page)
  await drag(page, await centerOf(item(page)), 50, 50)
  expect(await style(page)).toBe(locked)

  await menu(page).getByRole('button', { name: 'Çoğalt' }).click()
  await expect(item(page)).toHaveCount(2)
  await menu(page).getByRole('button', { name: 'Sil' }).click()
  await expect(item(page)).toHaveCount(1)
  await expect(menu(page)).toBeHidden()
})

test('mobilde menü alttan panel olarak açılır ve alt çubuk gizlenir', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })

  // Panel, ortam sorgusu değiştikten sonra yeniden çizilir.
  await expect
    .poll(async () => {
      const box = await menu(page).boundingBox()
      return Math.abs(box.y + box.height - 844)
    })
    .toBeLessThan(2)
  await expect(page.getByRole('button', { name: 'Fotoğraf', exact: true })).toBeHidden()
})

test('panoya bırakılan dosya bırakılan noktaya eklenir', async ({ page }) => {
  const box = await page.getByTestId('board').boundingBox()
  const point = { x: box.x + box.width * 0.25, y: box.y + box.height * 0.25 }

  await page.evaluate(async ({ x, y }) => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 100
    const blob = await new Promise((resolve) => canvas.toBlob(resolve))
    const dataTransfer = new DataTransfer()
    dataTransfer.items.add(new File([blob], 'birak.png', { type: 'image/png' }))
    document.body.dispatchEvent(
      new DragEvent('drop', { bubbles: true, clientX: x, clientY: y, dataTransfer }),
    )
  }, point)

  await expect(item(page)).toHaveCount(2)
  const center = await centerOf(item(page).nth(1))
  expect(Math.abs(center.x - point.x)).toBeLessThan(6)
  expect(Math.abs(center.y - point.y)).toBeLessThan(12)
})
