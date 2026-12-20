// @ts-check

/** Arayüzde kullanıcıya görünen tüm metinler (Türkçe). bkz. CLAUDE.md → Kod stili. */
export const strings = {
  topBar: {
    logo: 'vision.',
    editTitle: 'Pano adını düzenle',
    undo: 'Geri al',
    redo: 'İleri al',
    preview: 'Ön izle',
    download: 'İndir',
    status: {
      idle: 'Hazır',
      loading: 'Yükleniyor…',
      saving: 'Kaydediliyor…',
      saved: 'Kaydedildi',
      error: 'Kaydedilemedi',
    },
  },
  boardBar: {
    background: 'Zemin',
    size: 'Pano boyutu',
    writeLetter: 'Geleceğe mektup yaz',
    backgroundNames: {
      paper: 'Kâğıt',
      navy: 'Lacivert',
      charcoal: 'Kömür',
      white: 'Beyaz',
      blush: 'Pudra',
      coral: 'Mercan',
      lilac: 'Lila',
    },
    /** @type {[string, string][]} */
    ratios: [
      ['16/9', '16:9 Yatay'],
      ['9/16', '9:16 Dikey'],
      ['1/1', '1:1 Kare'],
      ['1179/2556', 'Kilit ekranı · iPhone'],
      ['1080/2400', 'Kilit ekranı · Android'],
    ],
  },
  dock: {
    addPhoto: 'Fotoğraf',
    addText: 'Metin',
    addDecor: 'Süsle',
    arrange: 'Düzenle',
    more: 'Diğer işlemler',
  },
  footer: {
    caption: 'Fotoğrafları panoya sürükleyebilirsin.',
    shortcuts: 'Kısayollar',
  },
  item: {
    rotate: 'Döndür',
    resize: 'Boyutlandır',
  },
  photoMenu: {
    label: 'Fotoğraf',
    /** @type {[string, string][]} */
    styles: [
      ['classic', 'Klasik'],
      ['polaroid', 'Polaroid'],
      ['tape', 'Bantlı'],
    ],
    rotateLeft: 'Sola döndür',
    rotateRight: 'Sağa döndür',
    layer: 'Katman',
    layerTitle: 'Katman sırası',
    /** @type {['top' | 'up' | 'down' | 'bottom', string][]} */
    layers: [
      ['top', 'En öne'],
      ['up', 'Öne getir'],
      ['down', 'Arkaya gönder'],
      ['bottom', 'En arkaya'],
    ],
    lock: 'Kilitle',
    unlock: 'Kilidi aç',
    duplicate: 'Çoğalt',
    duplicateTitle: 'Çoğalt (Ctrl+D)',
    remove: 'Sil',
    removeTitle: 'Sil (Delete)',
    adding: (current, total) => `Fotoğraf ekleniyor ${current}/${total}`,
    failed: 'Fotoğraf eklenemedi',
  },
  zoom: {
    zoomOut: 'Uzaklaştır',
    zoomIn: 'Yakınlaştır',
    fit: 'Ekrana sığdır',
  },
}
