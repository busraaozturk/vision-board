// @ts-check
import { expect, test } from '@playwright/test'

/** Panoya (ya da `selector`e) pano içeriğinde bir PNG bulunan yapıştırma olayı gönderir. */
async function paste(page, selector = 'body') {
  await page.evaluate((target) => {
    const canvas = document.createElement('canvas')
    canvas.width = 120
    canvas.height = 80
    const g = canvas.getContext('2d')
    g.fillStyle = '#7a1f3c'
    g.fillRect(0, 0, 120, 80)
    return new Promise((resolve) =>
      canvas.toBlob((blob) => {
        const data = new DataTransfer()
        data.items.add(new File([blob], 'kopya.png', { type: 'image/png' }))
        const node = document.querySelector(target)
        node.dispatchEvent(
          new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }),
        )
        resolve(undefined)
      }, 'image/png'),
    )
  }, selector)
}

const photos = (page) => page.locator('[data-item-id] img[src^="blob:"]')

test('kopyalanan görsel panoya yapıştırılınca fotoğraf olarak eklenir ve kaydedilir', async ({
  page,
}) => {
  await page.goto('/')
  await expect(photos(page)).toHaveCount(0)
  await paste(page)
  await expect(photos(page)).toHaveCount(1)
  await expect(page.getByRole('status')).toHaveText('Kaydedildi')
  await page.reload()
  await expect(photos(page)).toHaveCount(1)
})

test('seçili boş fotoğraf yeri yapıştırılan görselle dolar', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Diğer işlemler' }).click()
  await page.getByRole('button', { name: 'Şablondan başla' }).click()
  await page
    .getByRole('dialog')
    .getByRole('button', { name: /Yılın kelimesi/ })
    .click()
  const slots = page.locator('[data-item-id]').filter({ hasText: 'Fotoğraf ekle' })
  const before = await slots.count()
  await slots.first().click()
  await paste(page)
  await expect(photos(page)).toHaveCount(1)
  await expect(slots).toHaveCount(before - 1)
})

test('yazı alanına yapıştırma fotoğraf eklemez', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => {
    const field = document.createElement('textarea')
    field.id = 'deneme-alani'
    document.body.append(field)
  })
  await paste(page, '#deneme-alani')
  await expect(photos(page)).toHaveCount(0)
})
