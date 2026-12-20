# CLAUDE.md — Vision Board projesi için çalışma kuralları

Bu dosya, bu klasörde çalışan her yapay zekâ ajanı (Claude Code dahil) ve geliştirici için kuralları tanımlar. Her oturumun başında bu dosyayı, ardından `docs/STATUS.md` dosyasını oku.

## Proje nedir?
"vision." — tarayıcıda çalışan, dijital bir vision board (hayal panosu) uygulaması. Kullanıcı fotoğraf, metin ve dekoratif ögelerle pano oluşturur, düzenler, PNG/JPG olarak indirir. Ayrıca "Gelecekteki bana" mektubu, "Gerçekleşti" damgası, kilit ekranı modu, şablonlar ve tek dokunuşla düzenleme özellikleri vardır.

Çalışan prototip: `prototype/vision-board-prototype.html` (tek dosya, saf HTML/CSS/JS).
**Bu dosya referanstır; davranış, görünüm ve metinler için doğruluk kaynağı odur.** Prototipi değiştirme; yeni kodu `src/` altında yaz.

## Hedef
Prototipi, bakımı kolay, test edilebilir ve canlıya alınabilir bir React projesine **özellik kaybı olmadan** taşımak. Yol haritası: `docs/PLAN.md`. Özellik listesi: `docs/FEATURES.md`. Tasarım sistemi: `docs/DESIGN.md`.

## Teknoloji yığını (değiştirme)
- **React + JavaScript** (TypeScript KULLANMA). Tip güvenliği için JSDoc yorumları ve dosya başında `// @ts-check`.
- **Vite** (geliştirme ve derleme)
- **Zustand** (durum yönetimi) + kendi küçük geçmiş (undo/redo) katmanımız
- **idb** (IndexedDB) — yerel kayıt. Sunucu, hesap, bulut senkronizasyonu YOK (ilk sürüm).
- **Fontsource** — yazı tipleri yerelde (Google Fonts CDN kullanma)
- **vite-plugin-pwa** — kurulabilir uygulama
- **Vitest + React Testing Library** (birim), **Playwright** (uçtan uca)
- **ESLint + Prettier**
- Yayın: **Vercel** (bağlantı Adım 10'da yapılacak; sonrasında GitHub'a gönderimde otomatik)

Yeni bir kütüphane eklemeden önce gerekçesini `docs/STATUS.md` içindeki "Kararlar" bölümüne yaz.

## Mimari kuralları
1. **Motor React'ten bağımsızdır.** `src/engine/` altındaki dosyalar (gestures, snap, arrange, export, sounds) saf JavaScript'tir; React import etmez, test edilebilir saf fonksiyonlar sunar.
2. **Performans kuralı:** Sürükleme / döndürme / ölçekleme / iki parmakla yakınlaştırma sırasında React durumu GÜNCELLENMEZ. Hareket `ref` üzerinden doğrudan DOM stiline uygulanır (`requestAnimationFrame` ile). Hareket bitince sonuç tek seferde store'a yazılır ve geçmişe TEK kayıt düşer.
3. **Tek doğruluk kaynağı:** Pano verisi yalnızca `boardStore` içindedir. Bileşenler veriyi store'dan okur.
4. **Koordinatlar yüzdedir:** Öge `x`, `w` → pano genişliğinin %'si; `y` → pano yüksekliğinin %'si; yazı boyutu `fs` → `cqw` (pano genişliği). Pano `container-type: inline-size` kullanır. Prototipteki veri modelini birebir koru (bkz. `docs/FEATURES.md` → Veri modeli) ki eski kayıtlar yüklenebilsin.
5. **Dışa aktarma ekran görüntüsü değildir:** `engine/export.js` panoyu tuvale (canvas) yeniden çizer; seçim çerçeveleri, tutamaçlar, kılavuzlar ve boş fotoğraf yerleri çizilmez.
6. **Kullanıcı verisi asla HTML olarak eklenmez** (`innerHTML` ile kullanıcı metni yok; React zaten kaçırır, `dangerouslySetInnerHTML` kullanma).

## Kod stili
- Fonksiyon bileşenleri ve hook'lar; sınıf bileşeni yok.
- Dosya adları: bileşenler `PascalCase.jsx`, diğerleri `camelCase.js`.
- Bir dosya tek iş yapar; ~250 satırı geçen dosyayı böl.
- CSS: `src/styles/tokens.css` içindeki değişkenleri kullan; renkleri koda gömme. Bileşen stilleri CSS Modules (`*.module.css`).
- Arayüz metinleri **Türkçe**; metinleri `src/data/strings.js` içinde topla.
- Kod içindeki tüm adlar (değişken, fonksiyon, CSS sınıfı, dosya) İngilizce; kullanıcıya görünen metinler Türkçe ve `src/data/strings.js` içinde.
- Erişilebilirlik: dokunma alanları en az 44×44 px, görünür odak halkası, `aria-label`lar, `prefers-reduced-motion` desteği.

## Çalışma akışı (her görevde uy)
1. `docs/STATUS.md` → "Sıradaki adım"ı oku. Yalnızca o adım üzerinde çalış.
2. Prototipteki ilgili davranışı incele, sonra uygula.
3. İlgili testleri yaz/güncelle; `npm run lint` ve `npm test` geçmeden adımı bitmiş sayma. Her adımda `npm run e2e` de geçmeli; arayüzü etkileyen her değişiklikten sonra Playwright ile ekran görüntüsü alıp prototiple karşılaştır.
4. `docs/STATUS.md` dosyasını güncelle: tamamlananlar, kararlar, bilinen sorunlar, sıradaki adım.
5. Anlamlı, Türkçe commit mesajı: `adım-3: boardStore ve geçmiş eklendi` gibi. Doğrudan `main`'e değil, adım dalına (`adim-3-store`) commit et; adım bitince birleştir.
6. Kapsam dışı fikirleri uygulama; `docs/STATUS.md` → "Fikirler" bölümüne yaz.

## Yasaklar
- Ev dizinindeki (`/Users/busraozturk`) ayrı git deposunda `git add` çalıştırma; bu proje kendi deposunda yönetilir.
- TypeScript, sunucu, veritabanı, kullanıcı hesabı ekleme (ilk sürümde).
- Prototipteki bir özelliği sessizce çıkarma veya davranışını değiştirme. Değişiklik gerekiyorsa önce sor.
- `.env`, anahtar, token veya kişisel veri commit etme.
- Telifli görsel, font veya ikon ekleme (yalnızca açık lisanslı ya da kendi çizimimiz).
