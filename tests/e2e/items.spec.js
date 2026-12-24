// @ts-check
import { expect, test } from '@playwright/test'

const items = (page) => page.locator('[data-item-id]')
const textMenu = (page) => page.getByRole('toolbar', { name: 'Metin' })
const decorMenu = (page) => page.getByRole('toolbar', { name: 'Süs' })
const note = (page) => page.locator('[data-item-type="txt"] [data-text]')
const undo = (page) => page.getByRole('button', { name: 'Geri al' })

async function addText(page, value) {
  await page.getByRole('button', { name: 'Metin', exact: true }).click()
  await expect(note(page)).toBeFocused()
  await page.keyboard.type(value)
}

/** Boş alana tıklayıp düzenlemeyi ve seçimi bitirir. */
const clickOutside = (page) => page.mouse.click(5, 300)

async function addDecor(page, category, name) {
  await page.getByRole('button', { name: 'Süsle' }).click()
  const panel = page.getByRole('dialog', { name: 'Süsle' })
  await panel.getByRole('button', { name: category }).click()
  await panel.getByRole('button', { name, exact: true }).click()
}

/** Kayıtlı panoya boş bir fotoğraf yeri koyup sayfayı yeniler. */
async function seedSlot(page) {
  await page.evaluate(
    () =>
      new Promise((resolve) => {
        const open = indexedDB.open('vision-board')
        open.onsuccess = () => {
          const tx = open.result.transaction('kv', 'readwrite')
          const slot = { id: 'slot1', t: 'ph', st: 'polaroid', ar: 1, x: 30, y: 30, w: 30 }
          const board = { title: 't', bg: 'paper', r: '1/1', v: 2, top: 1, ts: 0 }
          tx.objectStore('kv').put({ ...board, items: [{ ...slot, r: 0, z: 1 }] }, 'state')
          tx.oncomplete = resolve
        }
      }),
  )
  await page.reload()
  await expect(page.locator('[data-item-type="ph"]')).toBeVisible()
}

const png = (page) =>
  page.evaluate(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 400
    canvas.height = 300
    return canvas.toDataURL('image/png').split(',')[1]
  })

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('Kaydedildi')).toBeVisible()
})

test('metin ekle, yaz, dokunarak yeniden düzenle, boşaltınca silinir', async ({ page }) => {
  await addText(page, 'Japonya gezisi')
  await clickOutside(page)
  await expect(note(page)).toHaveText('Japonya gezisi')

  await expect(page.getByText('Kaydedildi')).toBeVisible()
  await page.reload()
  await expect(note(page)).toHaveText('Japonya gezisi')

  await items(page).click() // seçer
  await expect(note(page)).not.toBeFocused()
  await items(page).click() // seçiliyken dokunmak düzenler
  await expect(note(page)).toBeFocused()
  await page.keyboard.press('ControlOrMeta+a')
  await page.keyboard.press('Backspace')
  await clickOutside(page)
  await expect(items(page)).toHaveCount(0)

  await undo(page).click()
  await expect(note(page)).toHaveText('Japonya gezisi')
})

test('yeni metin "Yeni hedef" yazısıyla açılır ve yazmadan çıkınca kalır', async ({ page }) => {
  await page.getByRole('button', { name: 'Metin', exact: true }).click()
  await expect(note(page)).toBeFocused()
  await expect(note(page)).toHaveText('Yeni hedef')
  await clickOutside(page)
  await expect(note(page)).toHaveText('Yeni hedef')
})

test('metin menüsü: stil, yazı tipi, boyut, hizalama; ölçekleme yazıyı büyütür', async ({
  page,
}) => {
  await addText(page, 'Merhaba')
  await clickOutside(page)
  await items(page).click()

  await textMenu(page).getByLabel('Metin stili').selectOption('torn')
  await expect(items(page)).toHaveCSS('filter', /drop-shadow/)
  await expect(textMenu(page).getByLabel('Yazı tipi')).toHaveValue('ph')
  // Post-it kalın açılır; stil değişince kalınlık korunur.
  await expect(note(page)).toHaveCSS('font-weight', '700')
  await textMenu(page).getByRole('button', { name: 'Kalın' }).click()
  await expect(note(page)).toHaveCSS('font-weight', '400')
  await textMenu(page).getByRole('button', { name: 'Hizalama' }).click()
  await expect(note(page)).toHaveCSS('text-align', 'right')

  const size = () => note(page).evaluate((el) => parseFloat(getComputedStyle(el).fontSize))
  const before = await size()
  const handle = await items(page).locator('[data-handle="scale"]').boundingBox()
  await page.mouse.move(handle.x + handle.width / 2, handle.y + handle.height / 2)
  await page.mouse.down()
  await page.mouse.move(handle.x + 80, handle.y + 60, { steps: 5 })
  await page.mouse.up()
  expect(await size()).toBeGreaterThan(before * 1.2)
})

test('50 süsün hepsi çizilir', async ({ page }) => {
  await page.getByRole('button', { name: 'Süsle' }).click()
  const panel = page.getByRole('dialog', { name: 'Süsle' })
  let total = 0
  for (const category of [
    'Bantlar',
    'Pano aksesuarları',
    'El çizimleri',
    'Stickerlar',
    'Emojiler',
  ]) {
    await panel.getByRole('button', { name: category }).click()
    const images = panel.locator('img')
    total += await images.count()
    await expect
      .poll(() => images.evaluateAll((list) => list.every((img) => img.naturalWidth > 0)))
      .toBe(true)
  }
  expect(total).toBe(50)
  await page.keyboard.press('Escape')
  await expect(panel).toBeHidden()
})

test('süs: renk ve opaklık tek geçmiş kaydıdır', async ({ page }) => {
  await addDecor(page, 'Bantlar', 'Washi düz')
  const image = items(page).locator('img')
  const source = await image.getAttribute('src')

  await decorMenu(page).getByLabel('Renk').fill('#112233')
  await expect(image).not.toHaveAttribute('src', source)
  await decorMenu(page).getByLabel('Opaklık').fill('40')
  await expect(image).toHaveCSS('opacity', '0.4')

  await undo(page).click()
  await expect(image).toHaveCSS('opacity', '1')
  await undo(page).click()
  await expect(image).toHaveAttribute('src', source)
})

test('fotoğraf yeri: dokununca galeri açılır ve fotoğraf yerine oturur', async ({ page }) => {
  await seedSlot(page)
  const slot = await items(page).boundingBox()
  const chooser = page.waitForEvent('filechooser')
  await items(page).click()
  await (
    await chooser
  ).setFiles({
    name: 'a.png',
    mimeType: 'image/png',
    buffer: Buffer.from(await png(page), 'base64'),
  })

  await expect(page.locator('[data-item-type="img"] img')).toBeVisible()
  await expect(items(page)).toHaveCount(1)
  const filled = await items(page).boundingBox()
  expect(Math.abs(filled.x - slot.x)).toBeLessThan(2)
  expect(Math.abs(filled.width - slot.width)).toBeLessThan(2)
})

test('fotoğraf yerine bırakılan dosya onu doldurur', async ({ page }) => {
  await seedSlot(page)
  const box = await items(page).boundingBox()
  await page.evaluate(
    async ({ x, y, data }) => {
      const blob = await (await fetch(`data:image/png;base64,${data}`)).blob()
      const dataTransfer = new DataTransfer()
      dataTransfer.items.add(new File([blob], 'a.png', { type: 'image/png' }))
      document.body.dispatchEvent(
        new DragEvent('drop', { bubbles: true, clientX: x, clientY: y, dataTransfer }),
      )
    },
    { x: box.x + box.width / 2, y: box.y + box.height / 2, data: await png(page) },
  )
  await expect(page.locator('[data-item-type="img"]')).toBeVisible()
  await expect(items(page)).toHaveCount(1)
})

test('mobilde süs paneli alttan açılır; yazarken alt çubuk gizlenir', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByRole('button', { name: 'Süsle' }).click()
  const box = await page.getByRole('dialog', { name: 'Süsle' }).boundingBox()
  expect(Math.abs(box.y + box.height - 844)).toBeLessThan(2)
  expect(box.width).toBeGreaterThan(385)
  await page.keyboard.press('Escape')

  await addText(page, 'a')
  await expect(page.getByRole('button', { name: 'Süsle' })).toBeHidden()
})

test('odak düğmedeyken Enter düğmeye basar, metni düzenlemeye açmaz', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('status')).toHaveText('Kaydedildi')
  await addText(page, 'Merhaba')
  await page.keyboard.press('Escape')
  await note(page).click()
  await textMenu(page).getByRole('button', { name: 'Çoğalt' }).focus()
  await page.keyboard.press('Enter')
  await expect(note(page)).toHaveCount(2)
})
