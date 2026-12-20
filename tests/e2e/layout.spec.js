// @ts-check
/** Dar masaüstü pencerelerinde alt çubuk, Kısayollar ve yakınlaştırma üst üste binmez. */
import { expect, test } from '@playwright/test'

const overlaps = (a, b) =>
  a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height

for (const width of [701, 757, 900, 1000, 1050, 1100, 1200, 1280]) {
  test(`${width}px genişlikte alt bölüm çakışmaz`, async ({ page }) => {
    await page.setViewportSize({ width, height: 735 })
    await page.goto('/')
    await expect(page.getByRole('status')).toHaveText('Kaydedildi')
    const box = async (locator) => {
      const found = await locator.boundingBox()
      if (!found) throw new Error('öge görünmüyor')
      return found
    }
    const dock = await box(page.locator('[data-dock]'))
    for (const name of ['Kısayollar', 'Uzaklaştır', 'Yakınlaştır', 'Ekrana sığdır']) {
      const other = await box(page.getByRole('button', { name, exact: true }))
      expect(overlaps(dock, other), name).toBe(false)
    }
    const board = await box(page.getByTestId('board'))
    expect(board.height).toBeGreaterThan(300)
  })
}
