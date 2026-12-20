// @ts-check
import { readFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'

const button = (page, name) => page.getByRole('button', { name, exact: true })

async function choose(page, ratio) {
  await page
    .getByRole('button', { name: /Kare|Dikey|Yatay|Kilit|Masaüstü/ })
    .first()
    .click()
  await button(page, ratio).click()
}

async function download(page, format) {
  await button(page, format).click()
  const waiting = page.waitForEvent('download')
  await page.getByRole('button', { name: /^(Görseli|PDF) indir$/ }).click()
  const file = await waiting
  return { name: file.suggestedFilename(), data: await readFile(await file.path()) }
}

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('status')).toHaveText('Kaydedildi')
  await button(page, 'Metin').click()
  await page.keyboard.type('A4 denemesi')
  await page.mouse.click(5, 300)
})

test('A4 dikey: PNG 300 dpi, PDF tam A4 sayfa', async ({ page }) => {
  await choose(page, 'A4 Dikey')
  await button(page, 'İndir').click()
  await expect(page.getByText('A4 · 210 × 297 mm')).toBeVisible()
  const png = await download(page, 'PNG')
  expect([png.data.readUInt32BE(16), png.data.readUInt32BE(20)]).toEqual([2480, 3508])
  const pdf = await download(page, 'PDF')
  expect(pdf.name).toMatch(/\.pdf$/)
  expect(pdf.data.subarray(0, 5).toString()).toBe('%PDF-')
  expect(pdf.data.toString('latin1')).toContain('/MediaBox [0 0 595.28 841.89]')
})

test('A3 yatay PDF indirilir; kâğıt dışı boyutta PDF sunulmaz', async ({ page }) => {
  await choose(page, 'A3 Yatay')
  await button(page, 'İndir').click()
  const pdf = await download(page, 'PDF')
  expect(pdf.data.toString('latin1')).toContain('/MediaBox [0 0 1190.55 841.89]')
  await page.mouse.click(5, 300)
  await choose(page, '1:1 Kare')
  await button(page, 'İndir').click()
  await expect(button(page, 'PDF')).toHaveCount(0)
  await expect(button(page, 'PNG')).toHaveAttribute('aria-pressed', 'true')
})

test('A5 PDF, tablet ve masaüstü duvar kâğıtları tam boyutta iner', async ({ page }) => {
  for (const [name, size] of [
    ['Tablet Dikey', [2048, 2732]],
    ['Masaüstü · 16:10', [2560, 1600]],
    ['A5 Dikey', [1748, 2480]],
  ]) {
    await choose(page, String(name))
    await button(page, 'İndir').click()
    const png = await download(page, 'PNG')
    expect([png.data.readUInt32BE(16), png.data.readUInt32BE(20)]).toEqual(size)
    await page.mouse.click(5, 300)
  }
  await button(page, 'İndir').click()
  const pdf = await download(page, 'PDF')
  expect(pdf.data.toString('latin1')).toContain('/MediaBox [0 0 419.53 595.28]')
})

test('telefonda boyut menüsü ekrandan taşmaz', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 700 })
  await page.getByRole('button', { name: /Kare/ }).click()
  const box = await page.locator('[aria-label="Pano boyutu"], .popover.list').first().boundingBox()
  expect(box?.x).toBeGreaterThanOrEqual(0)
  expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(360)
})
