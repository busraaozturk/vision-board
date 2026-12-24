import { describe, expect, it, vi } from 'vitest'
import { buildIcs, googleCalendarUrl } from '../../src/engine/calendar.js'
import {
  MAILTO_LIMIT,
  buildMailto,
  composeMail,
  copyToClipboard,
  isValidEmail,
  mailBody,
  mailReady,
} from '../../src/engine/letterMail.js'

const text = { title: 'Geleceğe mektubun var', details: 'Bir, iki; üç\nsatır' }

describe('takvim dosyası', () => {
  const ics = buildIcs(text, {
    openAt: '2027-12-31',
    uid: 'x',
    now: new Date('2026-12-23T10:00:00Z'),
  })

  it('tüm gün etkinliği ve 09:00 alarmı içerir', () => {
    expect(ics).toContain('DTSTART;VALUE=DATE:20271231')
    expect(ics).toContain('DTEND;VALUE=DATE:20280101')
    expect(ics).toContain('TRIGGER:PT9H')
    expect(ics).toContain('DTSTAMP:20261223T100000Z')
  })

  it('özel karakterleri kaçırır ve satırları CRLF ile bitirir', () => {
    expect(ics).toContain('DESCRIPTION:Bir\\, iki\\; üç\\nsatır')
    expect(ics.split('\r\n').length).toBeGreaterThan(10)
    expect(ics.endsWith('END:VCALENDAR\r\n')).toBe(true)
  })

  it('uzun satırları katlar', () => {
    const long = buildIcs(
      { title: 't', details: 'a'.repeat(200) },
      { openAt: '2027-01-01', uid: 'y' },
    )
    long.split('\r\n').forEach((line) => expect(line.length).toBeLessThanOrEqual(75))
  })

  it('saatli etkinlik yerel saatle başlar, 30 dakika sürer ve başlangıçta çalar', () => {
    const timed = buildIcs(text, { openAt: '2027-12-31', openTime: '23:45', uid: 'z' })
    expect(timed).toContain('DTSTART:20271231T234500')
    expect(timed).toContain('DTEND:20280101T001500')
    expect(timed).toContain('TRIGGER:PT0S')
    expect(timed).not.toContain('VALUE=DATE')
    const url = new URL(googleCalendarUrl(text, '2027-12-31', '23:45'))
    expect(url.searchParams.get('dates')).toBe('20271231T234500/20280101T001500')
  })

  it('Google Takvim adresi tarihi ve başlığı taşır', () => {
    const url = new URL(googleCalendarUrl(text, '2027-12-31'))
    expect(url.searchParams.get('dates')).toBe('20271231/20280101')
    expect(url.searchParams.get('text')).toBe(text.title)
  })
})

describe('e-posta (mailto)', () => {
  const body = mailBody('Sevgili ben,\nbaşardın & güldün', 'Açılış tarihi: 15 Mart 2028', 'Açma.')

  it('adresi doğrular', () => {
    expect(isValidEmail('ayse@eposta.com')).toBe(true)
    expect(isValidEmail('ayse@eposta')).toBe(false)
    expect(isValidEmail('a yse@eposta.com')).toBe(false)
  })

  it('seçenek açıksa adres ve rıza şarttır', () => {
    expect(mailReady({ on: false, email: '', consent: false })).toBe(true)
    expect(mailReady({ on: true, email: 'a@b.co', consent: false })).toBe(false)
    expect(mailReady({ on: true, email: 'a@b.co', consent: true })).toBe(true)
  })

  it('gövde mektubu, tarihi ve notu CRLF satırlarıyla taşır', () => {
    expect(body).toBe(
      'Sevgili ben,\r\nbaşardın & güldün\r\n\r\nAçılış tarihi: 15 Mart 2028\r\nAçma.',
    )
  })

  it('mailto bağlantısı kodlanmıştır ve alıcı, konu, gövde geri okunur', () => {
    const href = buildMailto(' ayse@eposta.com ', 'Geleceğe mektubun', body)
    expect(href.startsWith('mailto:ayse@eposta.com?subject=')).toBe(true)
    expect(href).toContain('%0D%0A')
    expect(href).toContain('%26')
    const url = new URL(href)
    expect(url.searchParams.get('subject')).toBe('Geleceğe mektubun')
    expect(url.searchParams.get('body')).toBe(body)
  })

  it('kısa mektupta tam gövde kullanılır, panoya kopyalanmaz', () => {
    const result = composeMail({ email: 'a@b.co', subject: 's', body, shortBody: 'kısa' })
    expect(result.copy).toBeNull()
    expect(result.href).toContain(encodeURIComponent('Sevgili ben,'))
  })

  it('uzun mektupta gövde kısalır ve tam metin kopyalanacak olarak döner', () => {
    const long = mailBody('a'.repeat(3000), 'Açılış tarihi: x', 'Açma.')
    const result = composeMail({
      email: 'a@b.co',
      subject: 's',
      body: long,
      shortBody: 'Mektubun panoya kopyalandı, buraya yapıştır.',
    })
    expect(result.copy).toBe(long)
    expect(result.href.length).toBeLessThan(MAILTO_LIMIT)
    expect(new URL(result.href).searchParams.get('body')).toBe(
      'Mektubun panoya kopyalandı, buraya yapıştır.',
    )
  })

  it('sınırda kalan bağlantı kısalmaz', () => {
    const exact = composeMail({
      email: 'a@b.co',
      subject: 's',
      body: 'x'.repeat(1700),
      shortBody: 'k',
    })
    expect(exact.copy).toBeNull()
  })

  it('panoya kopyalama başarısını ve hatasını bildirir', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    expect(await copyToClipboard('mektup')).toBe(true)
    expect(writeText).toHaveBeenCalledWith('mektup')
    writeText.mockRejectedValue(new Error('x'))
    expect(await copyToClipboard('mektup')).toBe(false)
    vi.unstubAllGlobals()
  })
})
