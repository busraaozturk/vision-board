// @ts-check
import { readFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'

async function openWriter(page) {
  await page.goto('/')
  await page.getByRole('button', { name: 'Geleceğe mektup yaz' }).click()
  await page.getByRole('textbox', { name: 'Mektubun' }).fill('Sevgili ben, başardın.')
}

test('tarihi kendin seçebilirsin; geçersiz gün mühürletmez', async ({ page }) => {
  await openWriter(page)
  const dialog = page.getByRole('dialog')
  await dialog.getByRole('radio', { name: /Tarihi ben seçeyim/ }).click()
  const seal = dialog.getByRole('button', { name: 'Mühürle', exact: true })
  await expect(seal).toBeDisabled()

  await dialog.getByLabel('Açılış tarihi').fill('2020-01-01')
  await expect(dialog.getByRole('alert')).toContainText('10 yıl')
  await expect(seal).toBeDisabled()

  const year = new Date().getFullYear() + 2
  await dialog.getByLabel('Açılış tarihi').fill(`${year}-03-15`)
  await expect(seal).toBeEnabled()
  await seal.click()
  await expect(dialog.getByText('Açılış tarihi: 15 Mart ' + year)).toBeVisible()
  await expect(dialog.getByText(`15 Mart ${year} günü sabah 09:00’da alarm çalar.`)).toBeVisible()
})

test('yazma ekranı gerçek bir formdur: mektup ve tarih alanları adlıdır', async ({ page }) => {
  await openWriter(page)
  const form = page.getByRole('dialog').locator('form')
  await expect(form).toHaveCount(1)
  await expect(form.locator('textarea[name="message"]')).toHaveValue('Sevgili ben, başardın.')
  await expect(form.locator('input[name="openAt"]')).toHaveValue(/^\d{4}-12-31$/)
  await form.getByRole('radio', { name: /Tarihi ben seçeyim/ }).click()
  await form.locator('input[name="customDate"]').fill('2030-06-01')
  await expect(form.locator('input[name="openAt"]')).toHaveValue('2030-06-01')
  await expect(page.getByRole('dialog').getByText(/e-posta/i)).toHaveCount(0)
})

test('Enter ile gönderilen form yalnızca geçerliyken mühürler; takvim dosyası inebilir', async ({
  page,
}) => {
  await openWriter(page)
  const dialog = page.getByRole('dialog')
  await dialog.getByRole('radio', { name: /Tarihi ben seçeyim/ }).click()
  const date = dialog.getByLabel('Açılış tarihi')
  await date.fill('2020-01-01')
  await date.press('Enter')
  await expect(dialog.getByRole('heading', { name: 'Gelecekteki bana' })).toBeVisible()

  await dialog.getByRole('radio', { name: /Yıl sonunda/ }).click()
  await dialog.getByRole('button', { name: 'Mühürle', exact: true }).click()
  await expect(dialog.getByRole('heading', { name: 'Mektubun mühürlendi' })).toBeVisible()

  const download = page.waitForEvent('download')
  await dialog.getByRole('button', { name: 'Takvime ekle' }).click()
  const file = await download
  expect(file.suggestedFilename()).toBe('vision-gelecege-mektup.ics')
  expect(await readFile(await file.path(), 'utf8')).toContain(
    'Geçmişteki senden bir mektup seni bekliyor',
  )
})

test('bugünü ve saati seç: mektup o saatte kendiliğinden açılır ve alarm o saate kurulur', async ({
  page,
}) => {
  await page.clock.install({ time: new Date(2027, 5, 10, 14, 0, 0) })
  await openWriter(page)
  const dialog = page.getByRole('dialog')
  await dialog.getByRole('radio', { name: /Tarihi ben seçeyim/ }).click()
  await dialog.getByLabel('Açılış tarihi').fill('2027-06-10')
  const seal = dialog.getByRole('button', { name: 'Mühürle', exact: true })
  await expect(seal).toBeDisabled()

  await dialog.getByLabel('Saat (isteğe bağlı)').fill('13:00')
  await expect(dialog.getByRole('alert')).toContainText('geçmemiş')
  await expect(seal).toBeDisabled()

  await dialog.getByLabel('Saat (isteğe bağlı)').fill('14:30')
  await expect(seal).toBeEnabled()
  await seal.click()
  await expect(dialog.getByText('Bugün 14:30’te açılacak')).toBeVisible()
  await expect(dialog.getByText('10 Haziran 2027 günü saat 14:30’te alarm çalar.')).toBeVisible()

  const download = page.waitForEvent('download')
  await dialog.getByRole('button', { name: 'Takvime ekle' }).click()
  const ics = await readFile(await (await download).path(), 'utf8')
  expect(ics).toContain('DTSTART:20270610T143000')
  expect(ics).toContain('TRIGGER:PT0S')

  await dialog.getByRole('button', { name: 'Tamam' }).click()
  await page.clock.fastForward('31:00')
  await expect(page.getByRole('heading', { name: 'Geçmişteki senden' })).toBeVisible()
})
