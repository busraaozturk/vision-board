// @ts-check
/** Baştan sona tek yolculuk: boş panodan indirilen görsele ve yenilemeden sonrasına. */
import { readFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'

/** Depoya görsel eklemeden tarayıcıda üretilen fotoğraf. */
async function photo(page) {
  const base64 = await page.evaluate(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 640
    canvas.height = 480
    const g = /** @type {CanvasRenderingContext2D} */ (canvas.getContext('2d'))
    g.fillStyle = '#2f5d8a'
    g.fillRect(0, 0, 640, 480)
    return canvas.toDataURL('image/png').split(',')[1]
  })
  return { name: 'foto.png', mimeType: 'image/png', buffer: Buffer.from(base64, 'base64') }
}

test('pano oluşturulur, süslenir, indirilir ve yenilemede aynen kalır', async ({ page }) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))

  const items = page.locator('[data-item-id]')
  const photos = page.locator('[data-item-type="img"]')
  const slots = page.locator('[data-item-type="ph"]')
  const button = (name) => page.getByRole('button', { name, exact: true })
  const saved = () => expect(page.getByRole('status')).toHaveText('Kaydedildi')
  const positions = () =>
    items.evaluateAll((nodes) => nodes.map((n) => `${n.style.left},${n.style.top}`))
  /** Alt çubuğun yanındaki boşluk: seçimi ve açık menüleri kapatır. */
  const clickAway = () => page.mouse.click(5, 300)

  await test.step('boş pano açılır ve adlandırılır', async () => {
    await page.goto('/')
    await saved()
    await expect(items).toHaveCount(0)
    await button('Pano adını düzenle').click()
    await page.keyboard.type('Büyük Yıl')
    await page.keyboard.press('Enter')
  })

  await test.step('şablon seçilir ve bir fotoğraf yeri doldurulur', async () => {
    await button('Diğer işlemler').click()
    await button('Şablondan başla').click()
    await page.getByRole('dialog').getByRole('button', { name: 'Yılın kelimesi' }).click()
    await expect(slots).toHaveCount(3)
    const chooser = page.waitForEvent('filechooser')
    await slots.first().click()
    await (await chooser).setFiles(await photo(page))
    await expect(photos).toHaveCount(1)
    await expect(slots).toHaveCount(2)
  })

  await test.step('yazı ve süs eklenir, süs sürüklenir', async () => {
    await clickAway()
    await button('Metin').click()
    await page.keyboard.type('Bu yıl benim yılım')
    await clickAway()
    await expect(page.getByText('Bu yıl benim yılım')).toBeVisible()

    await button('Süsle').click()
    const panel = page.getByRole('dialog', { name: 'Süsle' })
    await panel.getByRole('button', { name: 'Stickerlar' }).click()
    await panel.getByRole('button', { name: 'Güneş' }).click()
    const sticker = items.last()
    const before = await sticker.getAttribute('style')
    const box = await sticker.boundingBox()
    if (!box) throw new Error('süs görünmüyor')
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
    await page.mouse.down()
    await page.mouse.move(box.x + 160, box.y + 120, { steps: 8 })
    await page.mouse.up()
    await expect.poll(() => sticker.getAttribute('style')).not.toBe(before)
    await clickAway()
  })

  await test.step('fotoğraf "Gerçekleşti" olarak damgalanır', async () => {
    await photos.click()
    await button('Gerçekleşti').click()
    await expect(photos.locator('[data-stamp]')).toContainText('GERÇEKLEŞTİ')
    await expect(page.getByText(/^1\/\d+ gerçekleşti$/)).toBeVisible()
    await clickAway()
  })

  await test.step('pano tek dokunuşla düzenlenir ve geri alınır', async () => {
    const before = await positions()
    await button('Düzenle').click()
    await page.getByRole('button', { name: 'Izgara' }).click()
    await expect.poll(positions).not.toEqual(before)
    await button('Geri al').click()
    await expect.poll(positions).toEqual(before)
  })

  await test.step('zemin değişir ve geleceğe mektup mühürlenir', async () => {
    await button('Zemin').click()
    await button('Pudra').click()

    await button('Geleceğe mektup yaz').click()
    const dialog = page.getByRole('dialog')
    await dialog.getByRole('textbox', { name: 'Mektubun' }).fill('Sevgili ben, başardın mı?')
    await dialog.getByRole('button', { name: 'Mühürle' }).click()
    await expect(dialog.getByText('Mektubun mühürlendi')).toBeVisible()
    await dialog.getByRole('button', { name: 'Tamam' }).click()
  })

  await test.step('ön izlemede yalnızca pano kalır', async () => {
    await button('Ön izle').click()
    await expect(button('Metin')).toBeHidden()
    await page.keyboard.press('Escape')
    await expect(button('Metin')).toBeVisible()
  })

  await test.step('PNG indirilir', async () => {
    await button('İndir').click()
    const download = page.waitForEvent('download')
    await button('Görseli indir').click()
    const file = await download
    expect(file.suggestedFilename()).toMatch(/\.png$/)
    const data = await readFile(await file.path())
    expect(data.subarray(1, 4).toString()).toBe('PNG')
    // IHDR: genişlik ve yükseklik; kare pano, 2x.
    expect([data.readUInt32BE(16), data.readUInt32BE(20)]).toEqual([2400, 2400])
    expect(data.length).toBeGreaterThan(100_000)
    await page.keyboard.press('Escape')
    await clickAway()
  })

  await test.step('yenileyince her şey yerinde', async () => {
    await saved()
    const count = await items.count()
    const before = await positions()
    const background = await page.getByTestId('board').getAttribute('style')
    await page.reload()
    await saved()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Büyük Yıl')
    await expect(items).toHaveCount(count)
    expect(await positions()).toEqual(before)
    expect(await page.getByTestId('board').getAttribute('style')).toBe(background)
    await expect(photos.locator('img')).toBeVisible()
    await expect(photos.locator('[data-stamp]')).toBeVisible()
    await expect(page.getByRole('button', { name: /gün sonra açılacak/ })).toBeVisible()
  })

  expect(errors).toEqual([])
})
