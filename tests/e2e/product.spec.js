// @ts-check
import { expect, test } from '@playwright/test'

const items = (page) => page.locator('[data-item-id]')
const board = (page) => page.getByTestId('board')
const undo = (page) => page.getByRole('button', { name: 'Geri al' })
const more = async (page, name) => {
  await page.getByRole('button', { name: 'Diğer işlemler' }).click()
  await page.getByRole('button', { name }).click()
}
const applyTemplate = async (page, name) => {
  await more(page, 'Şablondan başla')
  await page.getByRole('dialog').getByRole('button', { name }).click()
}
const saved = (page) => expect(page.getByRole('status')).toHaveText('Kaydedildi')
const positions = (page) =>
  items(page).evaluateAll((nodes) => nodes.map((n) => `${n.style.left},${n.style.top}`))

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await expect(board(page)).toBeVisible()
  await expect(page.getByRole('status')).toHaveText('Kaydedildi')
})

test('altı şablonun her biri uygulanır ve tek adımda geri alınır', async ({ page }) => {
  const names = [
    'Yılın kelimesi',
    'Hayatın altı alanı',
    'Kilit ekranı',
    'Gideceğim yerler',
    'Mood board',
    '12 ay',
  ]
  await applyTemplate(page, names[0])
  await expect(items(page)).toHaveCount(10)
  for (const name of names.slice(1)) {
    await applyTemplate(page, name)
    await page.getByRole('button', { name: 'Şablonu uygula' }).click()
    await expect(items(page).first()).toBeVisible()
  }
  await undo(page).click()
  await expect(page.getByText('MOOD · 2027')).toBeVisible()
})

test('damga basılır, sayaç görünür, geri alınır', async ({ page }) => {
  await applyTemplate(page, 'Yılın kelimesi')
  await page.getByText('SAKİN').click()
  await page.getByRole('button', { name: 'Gerçekleşti' }).click()
  await expect(page.locator('[data-stamp]')).toContainText('GERÇEKLEŞTİ')
  await expect(page.getByText('1/3 gerçekleşti')).toBeVisible()
  await undo(page).click()
  await expect(page.locator('[data-stamp]')).toHaveCount(0)
})

test('düzenle menüsü ögeleri taşır ve tek geri alma ile eski yerine döner', async ({ page }) => {
  await applyTemplate(page, 'Mood board')
  const before = await positions(page)
  for (const name of ['Izgara', 'Dağınık kolaj', 'Merkez odaklı']) {
    await page.getByRole('button', { name: 'Düzenle', exact: true }).click()
    await page.getByRole('button', { name }).click()
    await expect.poll(() => positions(page)).not.toEqual(before)
    await undo(page).click()
    await expect.poll(() => positions(page)).toEqual(before)
  }
})

test('boş panoda düzenle uyarı gösterir', async ({ page }) => {
  await page.getByRole('button', { name: 'Düzenle', exact: true }).click()
  await page.getByRole('button', { name: 'Izgara' }).click()
  await expect(page.getByRole('status')).toHaveText('Düzenlenecek fotoğraf ya da metin yok')
})

test('kilit ekranı kılavuzu açılıp kapanır ve tercih saklanır', async ({ page }) => {
  await applyTemplate(page, 'Kilit ekranı')
  await expect(page.getByTestId('lock-guide')).toBeVisible()
  await page.getByRole('button', { name: 'Kılavuz' }).click()
  await expect(page.getByTestId('lock-guide')).toHaveCount(0)
  await saved(page)
  await page.reload()
  await expect(page.getByRole('button', { name: 'Kılavuz' })).toHaveAttribute(
    'aria-pressed',
    'false',
  )
})

test('ön izleme arayüzü gizler, Esc ile çıkılır', async ({ page }) => {
  await page.getByRole('button', { name: 'Ön izle', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Ön izlemeyi kapat' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Metin', exact: true })).toBeHidden()
  await expect(undo(page)).toBeHidden()
  const size = await board(page).boundingBox()
  expect(size?.height).toBeGreaterThan(300)
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Metin', exact: true })).toBeVisible()
})

test('pano adı düzenlenir, pano temizlenir ve geri gelir', async ({ page }) => {
  const title = page.getByRole('heading', { level: 1 })
  await page.getByRole('button', { name: 'Pano adını düzenle' }).click()
  await page.keyboard.type('Yeni Yılım')
  await page.keyboard.press('Enter')
  await saved(page)
  await page.reload()
  await expect(title).toHaveText('Yeni Yılım')

  await applyTemplate(page, '12 ay')
  await more(page, 'Panoyu temizle')
  await page.getByRole('button', { name: 'Sil', exact: true }).click()
  await expect(items(page)).toHaveCount(0)
  await undo(page).click()
  await expect(items(page).first()).toBeVisible()
})

test('mektup mühürlenir, yeniden açılınca kalır ve silinir', async ({ page }) => {
  await page.getByRole('button', { name: 'Geleceğe mektup yaz' }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog.getByRole('button', { name: 'Mühürle' })).toBeDisabled()
  await dialog.getByRole('textbox', { name: 'Mektubun' }).fill('Sevgili ben, <b>merhaba</b>')
  await dialog.getByRole('button', { name: 'Mühürle' }).click()
  await expect(dialog.getByText('Mektubun mühürlendi')).toBeVisible()
  await page.reload()
  await page.getByRole('button', { name: /sonra açılacak|Yarın açılacak/ }).click()
  await dialog.getByRole('button', { name: 'Mektubu sil' }).click()
  await dialog.getByRole('button', { name: 'Evet, sil' }).click()
  await expect(page.getByRole('button', { name: 'Geleceğe mektup yaz' })).toBeVisible()
})

test('günü gelen mektup kendiliğinden açılır, metin düz yazı olarak görünür', async ({ page }) => {
  await page.evaluate(
    () =>
      new Promise((resolve) => {
        const request = indexedDB.open('vision-board')
        request.onsuccess = () => {
          const tx = request.result.transaction('kv', 'readwrite')
          const letter = { text: '<b>merhaba</b>', created: 0, openAt: '2020-01-01', opened: 0 }
          tx.objectStore('kv').put(letter, 'letter')
          tx.oncomplete = () => resolve(null)
        }
      }),
  )
  await page.reload()
  await expect(page.getByRole('dialog').getByText('<b>merhaba</b>')).toBeVisible()
})

test('gizlilik metni menüden açılır ve Esc ile kapanır', async ({ page }) => {
  await more(page, 'Gizlilik')
  const dialog = page.getByRole('dialog', { name: 'Gizlilik' })
  await expect(dialog.getByText('Verilerin cihazında kalır')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
})
