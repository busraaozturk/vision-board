// @ts-check
import { expect, test } from '@playwright/test'

// Bu testte tarayıcı ilk kez açıyormuş gibi başlar.
test.use({ storageState: { cookies: [], origins: [] } })

test('ilk açılışta saklama bilgisi görünür, kapatılınca bir daha çıkmaz', async ({ page }) => {
  await page.goto('/')
  const notice = page.getByRole('dialog', { name: 'Verilerin bu tarayıcıda saklanır' })
  await expect(notice).toContainText('Tarayıcıyı kapatınca kaybolmaz')

  await notice.getByRole('button', { name: 'Anladım' }).click()
  await expect(notice).toHaveCount(0)
  await page.reload()
  await expect(page.getByRole('button', { name: 'Zemin' })).toBeVisible()
  await expect(notice).toHaveCount(0)
})

test('Gizlilik ayrıntıları gizlilik penceresini açar; kapatılan mesaj geri gelmez', async ({
  page,
}) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Gizlilik ayrıntıları' }).click()
  await expect(page.getByRole('dialog', { name: 'Gizlilik' })).toBeVisible()
  await page.keyboard.press('Escape')
  await page.reload()
  await expect(page.getByRole('dialog')).toHaveCount(0)
})
