// @ts-check
import { expect, test } from '@playwright/test'

const photos = (page) => page.locator('[data-item-id] img[src^="blob:"]')

/** `navigator.clipboard.read` yerine bir PNG (ya da hiçbir şey / hata) döndürür. */
async function stubClipboard(page, mode) {
  await page.addInitScript((m) => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        read: async () => {
          if (m === 'denied') throw new DOMException('izin yok', 'NotAllowedError')
          if (m === 'empty')
            return [{ types: ['text/plain'], getType: async () => new Blob(['x']) }]
          const canvas = document.createElement('canvas')
          canvas.width = 60
          canvas.height = 40
          const blob = await new Promise((r) => canvas.toBlob(r, 'image/png'))
          return [{ types: ['image/png'], getType: async () => blob }]
        },
        writeText: async () => {},
      },
    })
  }, mode)
}

test('panoda sağ tık → Yapıştır panodaki görseli ekler', async ({ page }) => {
  await stubClipboard(page, 'image')
  await page.goto('/')
  await page.getByTestId('board').click({ button: 'right', position: { x: 100, y: 100 } })
  const menu = page.getByRole('menu', { name: 'Pano menüsü' })
  await expect(menu).toBeVisible()
  await menu.getByRole('menuitem', { name: /Yapıştır/ }).click()
  await expect(menu).toBeHidden()
  await expect(photos(page)).toHaveCount(1)
})

test('panoda görsel yoksa ya da izin verilmezse menüde açıklama çıkar', async ({ page }) => {
  await stubClipboard(page, 'empty')
  await page.goto('/')
  await page.getByTestId('board').click({ button: 'right', position: { x: 100, y: 100 } })
  await page.getByRole('menuitem', { name: /Yapıştır/ }).click()
  await expect(
    page.getByRole('status').filter({ hasText: 'yapıştırılacak görsel yok' }),
  ).toBeVisible()
  await expect(photos(page)).toHaveCount(0)
  await page.keyboard.press('Escape')
  await expect(page.getByRole('menu', { name: 'Pano menüsü' })).toBeHidden()
})

test('izin verilmezse Ctrl+V önerilir', async ({ page }) => {
  await stubClipboard(page, 'denied')
  await page.goto('/')
  await page.getByTestId('board').click({ button: 'right', position: { x: 100, y: 100 } })
  await page.getByRole('menuitem', { name: /Yapıştır/ }).click()
  await expect(page.getByText('Ctrl+V dene')).toBeVisible()
})

test('pano dışında (çevrede, üst çubukta) tarayıcının kendi menüsü kalır', async ({ page }) => {
  await page.goto('/')
  await page.locator('header').click({ button: 'right', position: { x: 400, y: 10 } })
  await expect(page.getByRole('menu', { name: 'Pano menüsü' })).toBeHidden()
  const stage = await page.getByTestId('stage').boundingBox()
  await page.mouse.click(stage.x + 8, stage.y + 8, { button: 'right' })
  await expect(page.getByRole('menu', { name: 'Pano menüsü' })).toBeHidden()
})

test('yazı alanında tarayıcının kendi sağ tık menüsü kalır', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => {
    const field = document.createElement('textarea')
    field.id = 'deneme-alani'
    field.style.cssText = 'position:fixed;left:10px;top:10px;width:200px;height:80px;z-index:99'
    document.body.append(field)
  })
  await page.locator('#deneme-alani').click({ button: 'right' })
  await expect(page.getByRole('menu', { name: 'Pano menüsü' })).toBeHidden()
})
