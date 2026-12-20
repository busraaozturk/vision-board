# vision.

Dijital vision board (hayal panosu) uygulaması.

## Klasör yapısı
```
CLAUDE.md                          → Yapay zekâ ajanları ve geliştiriciler için kurallar (önce bunu oku)
docs/PLAN.md                       → Adım adım yol haritası ve Claude Code görev metinleri
docs/STATUS.md                     → Güncel durum, kararlar, bilinen sorunlar
docs/FEATURES.md                   → Taşınacak tüm özelliklerin listesi ve veri modeli
docs/DESIGN.md                     → Renk paleti, yazı tipleri, yerleşim
prototype/vision-board-prototype.html → Çalışan prototip (tarayıcıda açılabilir, referans)
public/decor/                      → Bant, washi gibi hazır süs görselleri (WebP/SVG)
public/icons/                      → PWA ve arayüz ikonları
src/store/                         → boardStore (Zustand) ve geçmiş (undo/redo) katmanı
src/engine/                        → React'ten bağımsız saf motor: gestures, snap, arrange, export, sounds
src/components/layout/             → Araç çubuğu, yakınlaştırma kutusu, masaüstü/mobil yerleşim
src/components/board/              → Panonun kendisi ve üzerindeki ögeler (fotoğraf, metin, süs, fotoğraf yeri)
src/components/menus/              → Bağlamsal menüler: Fotoğraf, Metin, Süs
src/components/dialogs/            → Şablon, mektup, dışa aktarma, ayarlar pencereleri
src/data/                          → Arayüz metinleri (strings.js), süs kataloğu, şablonlar
src/styles/                        → Tasarım sistemi değişkenleri (tokens.css)
tests/unit/                        → Vitest + React Testing Library birim testleri
tests/e2e/                         → Playwright uçtan uca testleri
```

## Başlangıç
1. `prototype/vision-board-prototype.html` dosyasını tarayıcıda açarak uygulamayı gör.
2. Bu klasörü Claude Code'da aç.
3. `docs/STATUS.md` → "Sıradaki adım"a bak; ilgili görev metni `docs/PLAN.md`'de.

## Teknoloji
React + JavaScript, Vite, Zustand, IndexedDB, Fontsource, PWA (vite-plugin-pwa, Adım 9), Vitest, Playwright, Vercel.
