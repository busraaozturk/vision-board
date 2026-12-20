// @ts-check
import { expect, test } from '@playwright/test'

/** 16:9 oranının ondalık karşılığı. */
const RATIO_16_9 = 16 / 9
const RATIO_TOLERANCE = 0.05

test('pano görünür ve ekranda anlamlı bir boyutu var', async ({ page }) => {
  await page.goto('/')
  const board = page.getByTestId('board')
  await expect(board).toBeVisible()

  const box = await board.boundingBox()
  expect(box).not.toBeNull()
  expect(box.width).toBeGreaterThan(200)
  expect(box.height).toBeGreaterThan(200)
})

test('16:9 seçilince pano en/boy oranı buna göre değişir', async ({ page }) => {
  await page.goto('/')
  const board = page.getByTestId('board')

  await page.getByRole('button', { name: '1:1 Kare' }).click()
  await page.getByRole('button', { name: '16:9 Yatay' }).click()

  const box = await board.boundingBox()
  expect(box).not.toBeNull()
  expect(Math.abs(box.width / box.height - RATIO_16_9)).toBeLessThan(RATIO_TOLERANCE)
})

test('zemin ve oran değişikliği sayfa yenilenince korunur', async ({ page }) => {
  await page.goto('/')
  const board = page.getByTestId('board')

  await page.getByRole('button', { name: '1:1 Kare' }).click()
  await page.getByRole('button', { name: '16:9 Yatay' }).click()

  await page.getByRole('button', { name: 'Zemin' }).click()
  await page.getByRole('button', { name: 'Lacivert' }).click()

  // Otomatik kayıt tamamlanana kadar bekle (bkz. src/store/persist.js).
  await expect(page.getByText('Kaydedildi')).toBeVisible()

  await page.reload()

  await expect(board).toHaveCSS('background-color', 'rgb(30, 42, 74)')
  const box = await board.boundingBox()
  expect(box).not.toBeNull()
  expect(Math.abs(box.width / box.height - RATIO_16_9)).toBeLessThan(RATIO_TOLERANCE)
})

test('390px mobil genişlikte pano ve alt çubuk görünür', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')

  const board = page.getByTestId('board')
  await expect(board).toBeVisible()
  const box = await board.boundingBox()
  expect(box).not.toBeNull()
  expect(box.width).toBeGreaterThan(200)
  expect(box.height).toBeGreaterThan(200)

  await expect(page.getByRole('button', { name: 'Fotoğraf' })).toBeVisible()
})

test('pano üstü çubuk pano kenarlarına hizalanır', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')

  await expect(async () => {
    const board = await page.getByTestId('board').boundingBox()
    const first = await page.getByRole('button', { name: 'Zemin' }).boundingBox()
    const last = await page.getByRole('button', { name: 'Geleceğe mektup yaz' }).boundingBox()
    expect(Math.abs(first.x - board.x)).toBeLessThan(2)
    expect(Math.abs(last.x + last.width - (board.x + board.width))).toBeLessThan(2)
  }).toPass()
})

test('logo yazı tipinin temel latin harfleri yüklenir', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)

  const loaded = await page.evaluate(() =>
    [...document.fonts].some(
      (font) =>
        font.family.includes('DM Serif Display') &&
        font.status === 'loaded' &&
        font.unicodeRange.startsWith('U+0-FF'),
    ),
  )
  expect(loaded).toBe(true)
})
