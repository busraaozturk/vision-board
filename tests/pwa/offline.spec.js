// @ts-check
import { expect, test } from '@playwright/test'

test('manifest ve simgeler eksiksiz', async ({ page, request }) => {
  await page.goto('/')
  const href = await page.locator('link[rel="manifest"]').getAttribute('href')
  const manifest = await (await request.get(href ?? '')).json()
  expect(manifest).toMatchObject({ name: 'vision.', display: 'standalone', start_url: '/' })
  expect(manifest.icons.map((i) => i.sizes)).toEqual(['192x192', '512x512', '512x512'])
  for (const icon of manifest.icons) {
    const response = await request.get(`/${icon.src}`)
    expect(response.headers()['content-type']).toBe('image/png')
  }
})

test('ilk açılıştan sonra çevrimdışı çalışır ve pano korunur', async ({ page, context }) => {
  await page.goto('/')
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready
  })
  await page.getByRole('button', { name: 'Süsle' }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'Kraft bant' }).click()
  await expect(page.getByRole('status')).toHaveText('Kaydedildi')

  await context.setOffline(true)
  await page.reload()
  await expect(page.locator('[data-item-id]')).toHaveCount(1)
  await expect
    .poll(() => page.locator('[data-item-id] img').evaluate((img) => img.naturalWidth))
    .toBeGreaterThan(0)
  const fontLoaded = await page.evaluate(async () => {
    const faces = await document.fonts.load('400 20px "Courier Prime"', 'Şığ')
    return faces.length > 0
  })
  expect(fontLoaded).toBe(true)
})
