// @ts-check
import { expect, test } from '@playwright/test'

const items = (page) => page.locator('[data-item-id]')
const board = (page) => page.getByTestId('board')
const stage = (page) => page.getByTestId('stage')
const width = async (locator) => (await locator.boundingBox()).width
const scroll = (page) => stage(page).evaluate((el) => [el.scrollLeft, el.scrollTop])
const mod = 'ControlOrMeta'

/** Ortaya yakın bir süs ekler (seçili gelir). */
async function addSticker(page) {
  await page.getByRole('button', { name: 'Süsle' }).click()
  const panel = page.getByRole('dialog', { name: 'Süsle' })
  await panel.getByRole('button', { name: 'Stickerlar' }).click()
  await panel.getByRole('button', { name: 'Güneş' }).click()
  await expect(items(page)).toHaveCount(1)
}

async function centerOf(locator) {
  const box = await locator.boundingBox()
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
}

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('Kaydedildi')).toBeVisible()
})

test('düğmeler yakınlaştırır, sınırda pasifleşir, sığdır geri döndürür', async ({ page }) => {
  const start = await width(board(page))
  await page.getByRole('button', { name: 'Yakınlaştır' }).click()
  await expect(page.getByText('125%')).toBeVisible()
  expect(await width(board(page))).toBeCloseTo(start * 1.25, 0)

  for (let i = 0; i < 5; i += 1) {
    await page.getByRole('button', { name: 'Yakınlaştır' }).click({ force: true })
  }
  await expect(page.getByText('300%')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Yakınlaştır' })).toBeDisabled()

  await page.getByRole('button', { name: 'Ekrana sığdır' }).click()
  await expect(page.getByText('100%')).toBeVisible()
  expect(await width(board(page))).toBeCloseTo(start, 0)
})

test('Ctrl+tekerlek yakınlaştırır, boş alanı sürüklemek kaydırır', async ({ page }) => {
  const middle = await centerOf(board(page))
  await page.mouse.move(middle.x, middle.y)
  await page.keyboard.down('Control')
  await page.mouse.wheel(0, -400)
  await page.keyboard.up('Control')
  await expect(page.getByText('272%')).toBeVisible()

  const before = await scroll(page)
  await page.mouse.down()
  await page.mouse.move(middle.x - 20, middle.y - 40, { steps: 4 })
  await page.mouse.up()
  const after = await scroll(page)
  expect(after[0] - before[0]).toBeCloseTo(20, -1)
  expect(after[1] - before[1]).toBeCloseTo(40, -1)
})

test('yakınken sürükleme imleci izler ve tutamaç aynı boyda kalır', async ({ page }) => {
  await addSticker(page)
  const handle = items(page).locator('[data-handle="scale"]')
  const size = await width(handle)
  await page.keyboard.press(`${mod}+=`)
  await expect(page.getByText('125%')).toBeVisible()
  expect(await width(handle)).toBeCloseTo(size, 0)

  const from = await centerOf(items(page))
  await page.keyboard.down('Alt')
  await page.mouse.move(from.x, from.y)
  await page.mouse.down()
  await page.mouse.move(from.x + 50, from.y + 30, { steps: 4 })
  await page.mouse.up()
  await page.keyboard.up('Alt')
  const to = await centerOf(items(page))
  expect(to.x - from.x).toBeCloseTo(50, 0)
  expect(to.y - from.y).toBeCloseTo(30, 0)
})

test('kısayollar: çoğalt, sil, geri/ileri al, Esc, Enter', async ({ page }) => {
  await addSticker(page)
  await page.keyboard.press(`${mod}+d`)
  await expect(items(page)).toHaveCount(2)
  await page.keyboard.press('Delete')
  await expect(items(page)).toHaveCount(1)
  await page.keyboard.press(`${mod}+z`)
  await expect(items(page)).toHaveCount(2)
  await page.keyboard.press(`${mod}+Shift+z`)
  await expect(items(page)).toHaveCount(1)
  await page.keyboard.press(`${mod}+z`)
  await page.keyboard.press(`${mod}+y`)
  await expect(items(page)).toHaveCount(1)

  await page.getByRole('button', { name: 'Metin', exact: true }).click()
  const note = page.locator('[data-text]')
  await expect(note).toBeFocused()
  // Yazarken kısayollar çalışmaz.
  await page.keyboard.press('Backspace')
  await page.keyboard.type('Ada')
  await expect(items(page)).toHaveCount(2)
  await page.keyboard.press('Escape')
  await expect(note).not.toBeFocused()
  await page.keyboard.press('Enter')
  await expect(note).toBeFocused()
  await page.keyboard.press('Escape')
  await page.keyboard.press('Escape')
  await expect(page.locator('[data-selected]')).toHaveCount(0)
})

test('Kısayollar paneli açılır ve Esc ile kapanır', async ({ page }) => {
  await page.getByRole('button', { name: 'Kısayollar' }).click()
  const panel = page.getByRole('dialog', { name: 'Klavye kısayolları' })
  await expect(panel).toContainText('Ekrana sığdır')
  await page.keyboard.press('Escape')
  await expect(panel).toBeHidden()
})

test('yatay telefonda mobil yerleşim kullanılır', async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 844, height: 390 },
    hasTouch: true,
    isMobile: true,
  })
  const page = await context.newPage()
  await page.goto('/')
  await expect(page.getByRole('button', { name: 'Süsle' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Kısayollar' })).toBeHidden()
  await expect(page.getByRole('button', { name: 'Ekrana sığdır' })).toBeHidden()
  await context.close()
})

test.describe('dokunmatik', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })

  /** Gerçek dokunma olayları (Playwright'ta çoklu dokunuş yalnızca CDP ile). */
  async function touchSession(page) {
    const client = await page.context().newCDPSession(page)
    return (type, ...points) =>
      client.send('Input.dispatchTouchEvent', {
        type,
        touchPoints: points.map(([x, y], id) => ({ x, y, id })),
      })
  }

  test('iki parmak yakınlaştırır', async ({ page }) => {
    const touch = await touchSession(page)
    const { x, y } = await centerOf(board(page))
    const start = await width(board(page))
    await touch('touchStart', [x - 40, y])
    await touch('touchStart', [x - 40, y], [x + 40, y])
    await touch('touchMove', [x - 60, y], [x + 60, y])
    await touch('touchMove', [x - 80, y], [x + 80, y])
    await touch('touchEnd')
    await expect.poll(() => width(board(page))).toBeCloseTo(start * 2, -1)
  })

  test('ikinci parmak öge sürüklemesini iptal eder', async ({ page }) => {
    await addSticker(page)
    const before = await items(page).getAttribute('style')
    const touch = await touchSession(page)
    const { x, y } = await centerOf(items(page))
    await touch('touchStart', [x, y])
    await touch('touchMove', [x + 40, y + 30])
    await expect.poll(() => items(page).getAttribute('style')).not.toBe(before)
    await touch('touchStart', [x + 40, y + 30], [x + 100, y + 90])
    await expect.poll(() => items(page).getAttribute('style')).toBe(before)
    await touch('touchEnd')
    await expect(items(page)).toHaveAttribute('style', before)
  })
})
