// @ts-check

/**
 * Hiç kayıt yokken (ilk açılış) kullanılan boş pano durumu.
 * Alanlar prototipin veri modeliyle birebir uyumludur (bkz. docs/FEATURES.md → Veri modeli),
 * tek kasıtlı fark `r` (oran): prototipin JS geri dönüş değeri '16/9' yerine '1/1' kullanılıyor
 * (Adım 2 kararı — bkz. docs/STATUS.md → Kararlar).
 * `top: 0` — prototipteki gibi `migrateState` her zaman `top`'u öge sayısına göre yeniden
 * hesaplar, boş panoda bu her zaman 0'a eşitlenir.
 * @returns {import('./types.js').BoardState}
 */
export function createDefaultState() {
  return {
    title: 'Panom',
    bg: 'paper',
    r: '1/1',
    v: 2,
    top: 0,
    ts: 0,
    items: [],
  }
}
