// @ts-check
import { readFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'

const button = (page, name) => page.getByRole('button', { name, exact: true })

async function choose(page, ratio) {
  await page
    .getByRole('button', { name: /Kare|Dikey|Yatay|Kilit/ })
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
