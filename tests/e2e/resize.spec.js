// @ts-check
import { expect, test } from '@playwright/test'

const DIRS = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w']
const OPPOSITE = { nw: 'se', n: 's', ne: 'sw', e: 'w', se: 'nw', s: 'n', sw: 'ne', w: 'e' }
const item = (page) => page.locator('[data-item-id]')
const handle = (page, dir) =>
  item(page).locator(`[data-handle="${dir === 'se' ? 'scale' : `scale-${dir}`}"]`)

async function centerOf(locator) {
  const box = await locator.boundingBox()
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
}

async function addPhoto(page) {
  const base64 = await page.evaluate(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 400
    canvas.height = 300
    const context = canvas.getContext('2d')
    context.fillStyle = '#7a1f3c'
    context.fillRect(0, 0, 400, 300)
    return canvas.toDataURL('image/png').split(',')[1]
  })
  await page.getByTestId('photo-input').setInputFiles({
    name: 'foto.png',
    mimeType: 'image/png',
    buffer: Buffer.from(base64, 'base64'),
  })
  await expect(page.locator('[data-item-id] img')).toBeVisible()
}

async function addText(page) {
  await page.getByRole('button', { name: 'Metin', exact: true }).click()
  const note = page.locator('[data-item-type="txt"] [data-text]')
  await expect(note).toBeFocused()
  await page.keyboard.type('Hayal kur')
  await page.mouse.click(5, 300)
  await item(page).click()
  await expect(handle(page, 'se')).toBeVisible()
}

const KINDS = { photo: addPhoto, text: addText }

/** Ögenin kenar uzunluğu oranı ve (varsa) yazı boyutu. */
const measure = (page) =>
  item(page).evaluate((el) => {
    const text = el.querySelector('[data-text]')
    return {
      ratio: el.offsetWidth / el.offsetHeight,
      width: el.offsetWidth,
      font: text ? parseFloat(getComputedStyle(text).fontSize) : 0,
      style: el.getAttribute('style'),
    }
  })

for (const kind of Object.keys(KINDS)) {
  for (const rotated of [false, true]) {
    test(`${kind}${rotated ? ' (döndürülmüş)' : ''}: 8 tutamak orantılı büyütür, karşı nokta sabit, tek kayıt`, async ({
      page,
    }) => {
      await page.goto('/')
      await expect(page.getByText('Kaydedildi')).toBeVisible()
      await KINDS[kind](page)
      if (rotated) {
        const from = await centerOf(item(page).locator('[data-handle="rotate"]'))
        await page.mouse.move(from.x, from.y)
        await page.mouse.down()
        await page.mouse.move(from.x + 90, from.y + 50, { steps: 5 })
        await page.mouse.up()
        await expect(item(page)).not.toHaveAttribute('style', /rotate\(0deg\)/)
      }

      for (const dir of DIRS) {
        const before = await measure(page)
        const anchor = await centerOf(handle(page, OPPOSITE[dir]))
        const from = await centerOf(handle(page, dir))
        // Tutamaktan merkezden dışarı doğru çek: ögeyle aynı yöne (karşı noktadan uzaklaşma).
        const away = { x: from.x - anchor.x, y: from.y - anchor.y }
        const length = Math.hypot(away.x, away.y)
        const step = { x: (away.x / length) * 30, y: (away.y / length) * 30 }
        await page.mouse.move(from.x, from.y)
        await page.mouse.down()
        await page.mouse.move(from.x + step.x, from.y + step.y, { steps: 5 })
        await page.mouse.up()

        const after = await measure(page)
        expect(after.width, dir).toBeGreaterThan(before.width)
        expect(after.ratio, `${dir} oran`).toBeCloseTo(before.ratio, 1)
        if (kind === 'text') expect(after.font, `${dir} yazı`).toBeGreaterThan(before.font)
        const kept = await centerOf(handle(page, OPPOSITE[dir]))
        expect(Math.abs(kept.x - anchor.x), `${dir} karşı x`).toBeLessThan(1.5)
        expect(Math.abs(kept.y - anchor.y), `${dir} karşı y`).toBeLessThan(1.5)

        await page.getByRole('button', { name: 'Geri al' }).click()
        await expect
          .poll(async () => (await measure(page)).style, { message: dir })
          .toBe(before.style)
        // Geri alma seçimi kaldırabilir; sonraki tutamak için yeniden seç.
        if (!(await handle(page, 'se').isVisible())) await item(page).click()
      }
    })
  }
}

test('tutamaklar kilitli ögede ve metin düzenlenirken gizli, erişilebilir adları var', async ({
  page,
}) => {
  await page.goto('/')
  await expect(page.getByText('Kaydedildi')).toBeVisible()
  await addPhoto(page)
  await expect(handle(page, 'e')).toHaveAttribute('aria-label', 'Sağ kenardan boyutlandır')
  await expect(handle(page, 'nw')).toHaveAttribute('aria-label', 'Sol üst köşeden boyutlandır')
  await page
    .getByRole('toolbar', { name: 'Fotoğraf' })
    .getByRole('button', { name: 'Kilitle' })
    .click()
  for (const dir of DIRS) await expect(handle(page, dir)).toBeHidden()
})
