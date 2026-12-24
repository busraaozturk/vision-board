import { describe, expect, it } from 'vitest'
import { buildIcs, googleCalendarUrl } from '../../src/engine/calendar.js'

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
