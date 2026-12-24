// @ts-check
import { readFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'

/** mailto açılışını ve panoya yazılanı yakalar (gerçek mail uygulaması açılmaz). */
async function captureMail(page, { clipboard = 'ok' } = {}) {
  await page.addInitScript((mode) => {
    const original = HTMLAnchorElement.prototype.click
    HTMLAnchorElement.prototype.click = function () {
      if (this.href.startsWith('mailto:')) {
        window.__mailtos = [...(window.__mailtos || []), this.href]
        return
      }
      return original.call(this)
    }
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (text) => {
          if (mode === 'fail') throw new Error('denied')
          window.__clip = text
        },
      },
    })
  }, clipboard)
}

const mailtos = (page) => page.evaluate(() => window.__mailtos || [])

async function openWriter(page) {
  await page.goto('/')
  await page.getByRole('button', { name: 'Geleceğe mektup yaz' }).click()
  await page.getByRole('textbox', { name: 'Mektubun' }).fill('Sevgili ben, başardın.')
}

test('e-posta seçeneği adres ve rıza olmadan mühürletmez', async ({ page }) => {
  await openWriter(page)
  const dialog = page.getByRole('dialog')
  await expect(dialog.getByRole('button', { name: 'Mühürle', exact: true })).toBeEnabled()

  await dialog.getByLabel('Mektubu e-postama da gönder').check()
  const seal = dialog.getByRole('button', { name: 'Mühürle ve gönder' })
  await expect(seal).toBeDisabled()

  await dialog.getByRole('textbox', { name: 'E-posta adresin' }).fill('ayse@eposta')
  await expect(dialog.getByRole('alert')).toHaveText('Geçerli bir e-posta adresi yaz.')
  await dialog.getByRole('textbox', { name: 'E-posta adresin' }).fill('ayse@eposta.com')
  await expect(seal).toBeDisabled()
  await dialog.getByLabel(/anlıyorum/).check()
  await expect(seal).toBeEnabled()
})

async function fillMail(dialog) {
  await dialog.getByLabel('Mektubu e-postama da gönder').check()
  await dialog.getByRole('textbox', { name: 'E-posta adresin' }).fill('ayse@eposta.com')
  await dialog.getByLabel(/anlıyorum/).check()
}

test('mühürleyince mail uygulaması mailto ile açılır, adres kaydedilmez ve takvim dosyası inebilir', async ({
  page,
}) => {
  await captureMail(page)
  await openWriter(page)
  const dialog = page.getByRole('dialog')
  await fillMail(dialog)
  await dialog.getByRole('button', { name: 'Mühürle ve gönder' }).click()

  await expect(dialog.getByText('Mail uygulaman açıldı; göndermeyi unutma.')).toBeVisible()
  const [href] = await mailtos(page)
  const url = new URL(href)
  expect(url.protocol).toBe('mailto:')
  expect(decodeURIComponent(url.pathname)).toBe('ayse@eposta.com')
  expect(url.searchParams.get('subject')).toBe('Geleceğe mektubun')
  const body = url.searchParams.get('body')
  expect(body).toContain('Sevgili ben, başardın.')
  expect(body).toMatch(/Açılış tarihi: \d+ \p{L}+ \d{4}/u)
  expect(body).toContain('açılış gününe kadar açma')
  expect(href).toContain('%0D%0A')

  const saved = await page.evaluate(
    () =>
      new Promise((resolve) => {
        const open = indexedDB.open('vision-board')
        open.onsuccess = () => {
          const get = open.result.transaction('kv').objectStore('kv').get('letter')
          get.onsuccess = () => resolve(JSON.stringify(get.result))
        }
      }),
  )
  expect(saved).not.toContain('ayse@eposta.com')
  expect(saved).toContain('Sevgili ben')

  await dialog.getByRole('button', { name: 'Tekrar aç' }).click()
  expect(await mailtos(page)).toHaveLength(2)

  const download = page.waitForEvent('download')
  await dialog.getByRole('button', { name: 'Takvime ekle' }).click()
  const file = await download
  expect(file.suggestedFilename()).toBe('vision-gelecege-mektup.ics')
  expect(await readFile(await file.path(), 'utf8')).toContain('maili oku')
})

test('uzun mektup panoya kopyalanır, mail kısa gövdeyle açılır', async ({ page }) => {
  await captureMail(page)
  await openWriter(page)
  const dialog = page.getByRole('dialog')
  const long = 'Uzun mektup. '.repeat(250)
  await dialog.getByRole('textbox', { name: 'Mektubun' }).fill(long)
  await fillMail(dialog)
  await dialog.getByRole('button', { name: 'Mühürle ve gönder' }).click()

  await expect(dialog.getByText('Mail uygulaman açıldı; göndermeyi unutma.')).toBeVisible()
  const [href] = await mailtos(page)
  expect(href.length).toBeLessThan(1800)
  expect(new URL(href).searchParams.get('body')).toBe(
    'Mektubun panoya kopyalandı, buraya yapıştır.',
  )
  const clip = await page.evaluate(() => window.__clip)
  expect(clip).toContain('Uzun mektup.')
  expect(clip).toContain('Açılış tarihi')

  await dialog.getByRole('button', { name: 'Mektubu panoya kopyala' }).click()
  await expect(dialog.getByText('Mektup panoya kopyalandı.')).toBeVisible()
})

test('uzun mektup kopyalanamazsa mail açılmaz, hata söylenir ve mektup yine mühürlüdür', async ({
  page,
}) => {
  await captureMail(page, { clipboard: 'fail' })
  await openWriter(page)
  const dialog = page.getByRole('dialog')
  await dialog.getByRole('textbox', { name: 'Mektubun' }).fill('Uzun mektup. '.repeat(250))
  await fillMail(dialog)
  await dialog.getByRole('button', { name: 'Mühürle ve gönder' }).click()

  await expect(dialog.getByRole('alert')).toContainText('panoya kopyalanamadı')
  await expect(dialog.getByRole('heading', { name: 'Mektubun mühürlendi' })).toBeVisible()
  expect(await mailtos(page)).toHaveLength(0)
  await expect(dialog.getByRole('link', { name: 'Google Takvim' })).toHaveAttribute(
    'href',
    /calendar\.google\.com/,
  )
})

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

test('yazma ekranı gerçek bir formdur: mektup, e-posta ve tarih alanları adlıdır', async ({
  page,
}) => {
  await openWriter(page)
  const form = page.getByRole('dialog').locator('form')
  await expect(form).toHaveCount(1)
  await expect(form.locator('textarea[name="message"]')).toHaveValue('Sevgili ben, başardın.')
  await expect(form.locator('input[name="openAt"]')).toHaveValue(/^\d{4}-12-31$/)

  await form.getByRole('radio', { name: /Tarihi ben seçeyim/ }).click()
  await form.locator('input[name="customDate"]').fill('2030-06-01')
  await expect(form.locator('input[name="openAt"]')).toHaveValue('2030-06-01')

  await form.getByLabel('Mektubu e-postama da gönder').check()
  await expect(form.locator('input[name="email"]')).toHaveAttribute('type', 'email')
  await expect(form.locator('input[name="consent"]')).toHaveAttribute('type', 'checkbox')
})

test('Enter ile gönderilen form yalnızca geçerliyken mühürler', async ({ page }) => {
  await captureMail(page)
  await openWriter(page)
  const dialog = page.getByRole('dialog')
  await dialog.getByLabel('Mektubu e-postama da gönder').check()
  const email = dialog.getByRole('textbox', { name: 'E-posta adresin' })
  await email.fill('ayse@eposta.com')
  await email.press('Enter')
  await expect(dialog.getByRole('heading', { name: 'Gelecekteki bana' })).toBeVisible()
  expect(await mailtos(page)).toHaveLength(0)

  await dialog.getByLabel(/anlıyorum/).check()
  await email.press('Enter')
  await expect(dialog.getByRole('heading', { name: 'Mektubun mühürlendi' })).toBeVisible()
  expect(await mailtos(page)).toHaveLength(1)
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
