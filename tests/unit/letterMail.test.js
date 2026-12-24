import { describe, expect, it, vi } from 'vitest'
import { buildIcs, googleCalendarUrl } from '../../src/engine/calendar.js'
import {
  isValidEmail,
  mailEndpoint,
  mailReady,
  maskEmail,
  sendLetterMail,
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

describe('e-posta', () => {
  it('adresi doğrular ve maskeler', () => {
    expect(isValidEmail('ayse@eposta.com')).toBe(true)
    expect(isValidEmail('ayse@eposta')).toBe(false)
    expect(isValidEmail('a yse@eposta.com')).toBe(false)
    expect(maskEmail(' ayse@eposta.com ')).toBe('a***@eposta.com')
  })

  it('seçenek açıksa adres ve rıza şarttır', () => {
    expect(mailReady({ on: false, email: '', consent: false })).toBe(true)
    expect(mailReady({ on: true, email: 'a@b.co', consent: false })).toBe(false)
    expect(mailReady({ on: true, email: 'a@b.co', consent: true })).toBe(true)
  })

  it('sunucu başarılı yanıt verirse true, hata ya da ağ kopmasında false döner', async () => {
    const payload = { email: ' a@b.co ', text: 'mektup', openAt: '2027-12-31', gotcha: 'bot' }
    const ok = vi.fn().mockResolvedValue({ ok: true })
    expect(await sendLetterMail('/api', payload, ok)).toBe(true)
    const sent = JSON.parse(ok.mock.calls[0][1].body)
    expect(sent).toMatchObject({
      email: 'a@b.co',
      message: 'mektup',
      openAt: '2027-12-31',
      _gotcha: 'bot',
    })
    expect(ok.mock.calls[0][1].headers.Accept).toBe('application/json')
    expect(await sendLetterMail('/api', payload, vi.fn().mockResolvedValue({ ok: false }))).toBe(
      false,
    )
    expect(await sendLetterMail('/api', payload, vi.fn().mockRejectedValue(new Error('x')))).toBe(
      false,
    )
  })

  it('adres tanımlı değilse Formspree formu kullanılır', () => {
    expect(mailEndpoint()).toBe('https://formspree.io/f/mbgypqvl')
  })
})
