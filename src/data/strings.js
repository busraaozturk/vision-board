// @ts-check

/** Arayüzde kullanıcıya görünen tüm metinler (Türkçe). bkz. CLAUDE.md → Kod stili. */
export const strings = {
  topBar: {
    logo: 'vision.',
    defaultTitle: 'Panom',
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
    /** @type {[string, string][]} */
    backgrounds: [
      ['paper', 'Kâğıt'],
      ['#1e2a4a', 'Lacivert'],
      ['#262626', 'Kömür'],
      ['#ffffff', 'Beyaz'],
      ['#f6c9c0', 'Pudra'],
      ['#ff5a36', 'Mercan'],
      ['#e6e0ff', 'Lila'],
    ],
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
  zoom: {
    zoomOut: 'Uzaklaştır',
    zoomIn: 'Yakınlaştır',
    fit: 'Ekrana sığdır',
  },
}
