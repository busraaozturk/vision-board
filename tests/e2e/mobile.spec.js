// @ts-check
/** Telefon boyutunda, gerçek dokunma olaylarıyla (CDP) temel akışlar. */
import { expect, test } from '@playwright/test'

test.use({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true })

const item = (page) => page.locator('[data-item-id]').first()
const style = (page, name) => item(page).evaluate((n, key) => n.style[key], name)

async function center(locator) {
  const box = await locator.boundingBox()
  if (!box) throw new Error('öge görünmüyor')
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
}

/** Her adımda parmakların yeni yerini veren dokunma hareketi. */
async function touch(page, frames) {
  const session = await page.context().newCDPSession(page)
  const send = (type, points) =>
    session.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: points.map((point, id) => ({ ...point, id })),
    })
  await send('touchStart', frames[0])
  for (const points of frames.slice(1)) await send('touchMove', points)
  await send('touchEnd', [])
}

const line = (from, to, steps = 8) =>
  Array.from({ length: steps + 1 }, (_, i) => ({
    x: from.x + ((to.x - from.x) * i) / steps,
    y: from.y + ((to.y - from.y) * i) / steps,
  }))

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('status')).toHaveText('Kaydedildi')
  await page.getByRole('button', { name: 'Süsle' }).tap()
  await page.getByRole('dialog').getByRole('button', { name: 'Kraft bant' }).tap()
  await expect(item(page)).toBeVisible()
})

test('öge parmakla taşınır ve tek geri alma ile döner', async ({ page }) => {
  const before = await style(page, 'left')
  const from = await center(item(page))
  await touch(
    page,
    line(from, { x: from.x - 60, y: from.y + 70 }).map((p) => [p]),
  )
  await expect.poll(() => style(page, 'left')).not.toBe(before)
  await page.getByRole('button', { name: 'Geri al' }).tap()
  await expect.poll(() => style(page, 'left')).toBe(before)
})

test('iki parmak ögeyi değil panoyu yakınlaştırır', async ({ page }) => {
  const itemWidth = await style(page, 'width')
  const boardWidth = async () => (await page.getByTestId('board').boundingBox())?.width ?? 0
  const before = await boardWidth()
  const c = await center(item(page))
  const left = line({ x: c.x - 25, y: c.y }, { x: c.x - 80, y: c.y })
  const right = line({ x: c.x + 25, y: c.y }, { x: c.x + 80, y: c.y })
  await touch(
    page,
    left.map((p, i) => [p, right[i]]),
  )
  await expect.poll(boardWidth).toBeGreaterThan(before * 1.5)
  expect(await style(page, 'width')).toBe(itemWidth)
})

test('öge menüsü alttan açılır ve alt çubuk gizlenir', async ({ page }) => {
  const menu = page.getByRole('toolbar')
  await expect(menu).toBeVisible()
  const box = await menu.boundingBox()
  expect((box?.y ?? 0) + (box?.height ?? 0)).toBeGreaterThan(770)
  await expect(page.getByRole('button', { name: 'Metin', exact: true })).toBeHidden()
})

test('açılır menüler dışarı dokunma ve Esc ile kapanır', async ({ page }) => {
  await page.touchscreen.tap(20, 200)
  for (const name of ['Diğer işlemler', 'Düzenle']) {
    const button = page.getByRole('button', { name, exact: true })
    await button.tap()
    await expect(button).toHaveAttribute('aria-expanded', 'true')
    await page.touchscreen.tap(20, 200)
    await expect(button).toHaveAttribute('aria-expanded', 'false')
    await button.tap()
    await page.keyboard.press('Escape')
    await expect(button).toHaveAttribute('aria-expanded', 'false')
  }
})
