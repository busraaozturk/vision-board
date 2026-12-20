// @ts-check
/**
 * Kâğıt boyutları: oran anahtarı → baskı pikseli. A4 300 dpi'dır. A3, iPhone Safari'nin tuval
 * sınırını (16,7 milyon piksel) aşmamak için yaklaşık 293 dpi üretilir.
 */
export const PAPER_SIZES = {
  '148/210': { name: 'A5', mm: [148, 210], width: 1748, height: 2480 },
  '210/148': { name: 'A5', mm: [210, 148], width: 2480, height: 1748 },
  '210/297': { name: 'A4', mm: [210, 297], width: 2480, height: 3508 },
  '297/210': { name: 'A4', mm: [297, 210], width: 3508, height: 2480 },
  '297/420': { name: 'A3', mm: [297, 420], width: 3420, height: 4837 },
  '420/297': { name: 'A3', mm: [420, 297], width: 4837, height: 3420 },
}
