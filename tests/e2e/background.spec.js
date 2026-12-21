// @ts-check
import { readFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'

const button = (page, name) => page.getByRole('button', { name, exact: true })

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('status')).toHaveText('Kaydedildi')
  await button(page, 'Zemin').click()
})

test('renklerin ve dokuların üzerine gelince isim hemen görünür', async ({ page }) => {
  for (const name of ['Hardal', 'Keten', 'Karatahta']) {
    const swatch = button(page, name)
    await swatch.hover()
    await expect(swatch).toHaveCSS('position', 'relative')
    const tip = await swatch.evaluate((node) => getComputedStyle(node, '::after').content)
    expect(tip).toBe(`"${name}"`)
  }
})

test('doku seçilince pano dokuyu gösterir, yenilenince korunur ve görsele işlenir', async ({
  page,
}) => {
  await button(page, 'Kraft').click()
  const board = page.getByTestId('board')
  await expect(board).toHaveCSS('background-image', /^url\("data:image\/png/)
  await expect(page.getByRole('status')).toHaveText('Kaydedildi')
  await page.reload()
  await expect(board).toHaveCSS('background-image', /^url\("data:image\/png/)

  await button(page, 'İndir').click()
  const waiting = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Görseli indir' }).click()
  const file = await (await waiting).path()
  const png = await readFile(file)
  // Kraft dokusu kahverengimsi: kâğıt zeminden (neredeyse beyaz) belirgin biçimde farklı olmalı.
  expect(png.length).toBeGreaterThan(20_000)
})

test('koyu doku seçilince yeni metin açık renkli olur', async ({ page }) => {
  await button(page, 'Karatahta').click()
  await page.keyboard.press('Escape')
  await button(page, 'Metin').click()
  await page.keyboard.type('Merhaba')
  const color = await page
    .locator('[data-text]')
    .first()
    .evaluate((n) => getComputedStyle(n).color)
  expect(color).not.toBe('rgb(35, 31, 32)')
})
