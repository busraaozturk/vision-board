// @ts-check
import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

/** Kullanıcının pano içeriği (renk ve boyutu kendisi seçer) kontrast denetiminin dışındadır. */
async function violations(page) {
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    // İkisi de prototipten gelen, onay bekleyen farklar (bkz. docs/STATUS.md → Bilinen sorunlar):
    // `maximum-scale=1` ve ikincil gri metnin 4.1–4.3 kontrastı.
    // "A−"/"A+" bir sözcük değil simgedir; ad olarak "Yazıyı küçült/büyüt" doğrudur.
    .disableRules(['meta-viewport', 'color-contrast', 'label-content-name-mismatch'])
    .exclude('[data-testid="board"]')
    .analyze()
  return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)
}

/** Görünen düğmelerden dokunma alanı 44×44'ün altında kalanlar. */
const smallTargets = (page) =>
  page.locator('button, select, input[type="range"]').evaluateAll((nodes) =>
    nodes
      .filter((n) => n.checkVisibility() && !n.closest('[data-testid="board"]'))
      .map((n) => ({ n, box: n.getBoundingClientRect() }))
      .filter(({ box }) => box.width && (box.width < 43.5 || box.height < 43.5))
      .map(
        ({ n, box }) =>
          `${n.getAttribute('aria-label') || n.textContent} ${Math.round(box.width)}×${Math.round(box.height)}`,
      ),
  )

const openMore = async (page, name) => {
  await page.getByRole('button', { name: 'Diğer işlemler' }).click()
  // Mektup düğmesi pano çubuğunda da var; menüdeki sonda gelir.
  if (name) await page.getByRole('button', { name }).last().click()
}

const SCREENS = {
  'ana ekran': async () => {},
  'şablon penceresi': (page) => openMore(page, 'Şablondan başla'),
  'mektup penceresi': (page) => openMore(page, 'Geleceğe mektup yaz'),
  'temizleme onayı': (page) => openMore(page, 'Panoyu temizle'),
  'diğer menüsü': (page) => openMore(page),
  'düzenle menüsü': (page) => page.getByRole('button', { name: 'Düzenle', exact: true }).click(),
  'süs paneli': (page) => page.getByRole('button', { name: 'Süsle' }).click(),
  'indirme penceresi': (page) => page.getByRole('button', { name: 'İndir', exact: true }).click(),
  'zemin menüsü': (page) => page.getByRole('button', { name: 'Zemin' }).click(),
  'metin menüsü': async (page) => {
    await page.getByRole('button', { name: 'Metin', exact: true }).click()
    await page.keyboard.type('Merhaba')
    await page.keyboard.press('Escape')
  },
}

for (const viewport of [
  { width: 1280, height: 800 },
  { width: 390, height: 780 },
]) {
  test.describe(`${viewport.width}px`, () => {
    test.use({ viewport, hasTouch: viewport.width < 700 })

    for (const [name, open] of Object.entries(SCREENS)) {
      test(`erişilebilirlik: ${name}`, async ({ page }) => {
        await page.goto('/')
        await expect(page.getByRole('status')).toHaveText('Kaydedildi')
        await open(page)
        await page.waitForTimeout(400)
        expect.soft(await violations(page)).toEqual([])
        if (viewport.width < 700) expect.soft(await smallTargets(page)).toEqual([])
      })
    }
  })
}
