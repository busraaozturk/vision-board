import { describe, expect, it, vi } from 'vitest'
import { createPaperTexture } from '../../src/engine/paperTexture.js'

describe('createPaperTexture', () => {
  it('2d context desteklenmiyorsa null döner', () => {
    const spy = vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
    expect(createPaperTexture()).toBeNull()
    spy.mockRestore()
  })

  it('canvas destekleniyorsa PNG data URL döner', () => {
    const fakeCtx = {
      fillStyle: '',
      fillRect: vi.fn(),
      getImageData: vi.fn(() => ({ data: new Uint8ClampedArray(384 * 384 * 4) })),
      putImageData: vi.fn(),
      lineWidth: 0,
      strokeStyle: '',
      beginPath: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      stroke: vi.fn(),
    }
    const getContextSpy = vi
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockReturnValue(/** @type {any} */ (fakeCtx))
    const toDataURLSpy = vi
      .spyOn(HTMLCanvasElement.prototype, 'toDataURL')
      .mockReturnValue('data:image/png;base64,AAA')

    expect(createPaperTexture()).toBe('data:image/png;base64,AAA')
    expect(fakeCtx.fillRect).toHaveBeenCalledWith(0, 0, 384, 384)
    expect(fakeCtx.putImageData).toHaveBeenCalled()
    expect(fakeCtx.stroke).toHaveBeenCalledTimes(900)

    getContextSpy.mockRestore()
    toDataURLSpy.mockRestore()
  })
})
