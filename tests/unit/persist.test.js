import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createDefaultState } from '../../src/store/defaultState.js'

vi.mock('idb', () => ({ openDB: vi.fn() }))

const { openDB } = await import('idb')
const { SAVE_DEBOUNCE_MS, cleanupUnusedImages, createAutoSave, loadState, openBoardDb } =
  await import('../../src/store/persist.js')

describe('openBoardDb', () => {
  it("'kv' ve 'img' depoları yoksa oluşturur", async () => {
    const db = {
      objectStoreNames: { contains: () => false },
      createObjectStore: vi.fn(),
    }
    vi.mocked(openDB).mockImplementation(async (_name, _version, { upgrade }) => {
      upgrade(db)
      return 'the-db'
    })

    const result = await openBoardDb()

    expect(result).toBe('the-db')
    expect(db.createObjectStore).toHaveBeenCalledWith('kv')
    expect(db.createObjectStore).toHaveBeenCalledWith('img')
  })
})

describe('loadState', () => {
  it('kv.state okur ve migrateState ile göç ettirir', async () => {
    const db = { get: vi.fn().mockResolvedValue(undefined) }
    const state = await loadState(db)
    expect(db.get).toHaveBeenCalledWith('kv', 'state')
    expect(state).toEqual(createDefaultState())
  })
})

describe('cleanupUnusedImages', () => {
  it('kullanılmayan görsel anahtarlarını siler, kullanılanı korur', async () => {
    const db = {
      getAllKeys: vi.fn().mockResolvedValue(['used1', 'orphan1', 'orphan2']),
      delete: vi.fn().mockResolvedValue(undefined),
    }
    const state = {
      ...createDefaultState(),
      items: [{ id: 'a', t: 'img', src: 'idb:used1' }],
    }

    await cleanupUnusedImages(db, state)

    expect(db.delete).toHaveBeenCalledWith('img', 'orphan1')
    expect(db.delete).toHaveBeenCalledWith('img', 'orphan2')
    expect(db.delete).not.toHaveBeenCalledWith('img', 'used1')
  })
})

describe('createAutoSave', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it(`schedule sonrası ${SAVE_DEBOUNCE_MS}ms gecikmeyle kaydeder ve durum bildirir`, async () => {
    const db = { put: vi.fn().mockResolvedValue(undefined) }
    const statuses = []
    const autoSave = createAutoSave(db, (status) => statuses.push(status))

    autoSave.schedule(createDefaultState())
    expect(statuses).toEqual(['saving'])
    expect(db.put).not.toHaveBeenCalled()

    await vi.advanceTimersByTimeAsync(SAVE_DEBOUNCE_MS)

    expect(db.put).toHaveBeenCalledTimes(1)
    expect(db.put).toHaveBeenCalledWith(
      'kv',
      expect.objectContaining({ title: '2027 panom' }),
      'state',
    )
    expect(statuses).toEqual(['saving', 'saved'])
  })

  it('art arda schedule çağrıları tek kayda iner (debounce)', async () => {
    const db = { put: vi.fn().mockResolvedValue(undefined) }
    const autoSave = createAutoSave(db)

    autoSave.schedule(createDefaultState())
    await vi.advanceTimersByTimeAsync(SAVE_DEBOUNCE_MS / 2)
    autoSave.schedule(createDefaultState())
    await vi.advanceTimersByTimeAsync(SAVE_DEBOUNCE_MS)

    expect(db.put).toHaveBeenCalledTimes(1)
  })

  it('kayıt başarısız olursa hata bildirir ve en fazla 2 kez daha dener', async () => {
    const db = { put: vi.fn().mockRejectedValue(new Error('kapasite dolu')) }
    const statuses = []
    const autoSave = createAutoSave(db, (status) => statuses.push(status))

    autoSave.schedule(createDefaultState())
    await vi.advanceTimersByTimeAsync(SAVE_DEBOUNCE_MS)
    await vi.advanceTimersByTimeAsync(2000)
    await vi.advanceTimersByTimeAsync(2000)
    await vi.advanceTimersByTimeAsync(2000)

    expect(db.put).toHaveBeenCalledTimes(3)
    expect(statuses.filter((s) => s === 'error')).toHaveLength(3)
  })

  it('flush zamanlanmış kaydı hemen çalıştırır', async () => {
    const db = { put: vi.fn().mockResolvedValue(undefined) }
    const autoSave = createAutoSave(db)

    await autoSave.flush(createDefaultState())

    expect(db.put).toHaveBeenCalledTimes(1)
  })
})
