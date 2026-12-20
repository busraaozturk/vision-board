import { describe, expect, it } from 'vitest'
import { exportFileName, exportSize } from '../../src/engine/export.js'

describe('dışa aktarma boyutu ve dosya adı', () => {
  it('uzun kenar 1200px × ölçek, kilit ekranında cihaz boyutu', () => {
    expect(exportSize('16/9', 1)).toEqual([1200, 675])
    expect(exportSize('9/16', 2)).toEqual([1350, 2400])
    expect(exportSize('1/1', 3)).toEqual([3600, 3600])
    expect(exportSize('1179/2556', 3)).toEqual([1179, 2556])
    expect(exportSize('1080/2400', 1)).toEqual([1080, 2400])
  })

  it('dosya adından geçersiz karakterleri temizler', () => {
    expect(exportFileName('2027  panom: İş/aşk!', [10, 20], 'jpg')).toBe(
      '2027 panom İşaşk 10x20.jpg',
    )
    expect(exportFileName('!!!', [1, 1], 'png')).toBe('vision board 1x1.png')
  })
})
