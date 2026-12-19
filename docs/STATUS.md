# Proje durumu

> Her çalışma oturumunun sonunda bu dosyayı güncelle. En üstteki "Sıradaki adım" her zaman doğru olmalı.

## Sıradaki adım
**Adım 3 — Veri, geçmiş, kayıt** (bkz. docs/PLAN.md). Adım 0, 1a, 1 ve 2 tamamlandı.

## Adımlar
| Adım | Konu | Durum |
|---|---|---|
| — | Prototip (tek HTML dosyası) | ✅ Tamamlandı (19 Aralık 2026) |
| 0 | Proje klasörü ve GitHub | ✅ Tamamlandı (19 Aralık 2026) |
| 1a | Klasör yapısı | ✅ Tamamlandı (19 Aralık 2026) |
| 1 | İskelet (Vite + React) | ✅ Tamamlandı (19 Aralık 2026) |
| 2 | Tasarım sistemi ve arayüz iskeleti | ✅ Tamamlandı (19 Aralık 2026) |
| 3 | Veri, geçmiş, kayıt | ⬜ |
| 4 | Fotoğraf ögesi ve hareket motoru | ⬜ |
| 5 | Metin, süs, fotoğraf yeri | ⬜ |
| 6 | Yakınlaştırma, dokunmatik, klavye | ⬜ |
| 7 | Dışa aktarma | ⬜ |
| 8 | Ürün özellikleri | ⬜ |
| 9 | Kalite ve PWA | ⬜ |
| 10 | Yayın | ⬜ |

Durum işaretleri: ⬜ başlamadı · ⏳ sırada / sürüyor · ✅ bitti · ⚠️ sorun var

## Kararlar
- 19.12.2026 — Dil: JavaScript (TypeScript yok; JSDoc + `// @ts-check`). Neden: geliştirici TypeScript bilmiyor.
- 19.12.2026 — Arayüz: React + Vite. Durum: Zustand.
- 19.12.2026 — İlk sürüm: sunucusuz, hesapsız; kayıt yalnızca tarayıcıda (IndexedDB).
- 19.12.2026 — Pano çizimi DOM tabanlı kalacak (canvas kütüphanesi yok); indirme özel canvas çizicisiyle.
- 19.12.2026 — Yayın: Vercel. Depo: GitHub (private).
- 19.12.2026 — Vercel yayına en son bağlanacak (Adım 10'da, alan adı ve üretim ortamıyla birlikte). Neden: önizleme adresi erken adımlarda faydalı değil; her dal/PR için otomatik önizleme zaten GitHub bağlantısı kurulduğunda devreye girecek, bağlantıyı en sona bırakmak gereksiz bir ara adımı önlüyor.
- 19.12.2026 — Test: Playwright şimdilik kurulmayacak, Adım 9'da eklenecek (PWA ve kalite adımıyla birlikte). Neden: iskelet adımında birim test (Vitest) yeterli; uçtan uca testler ürün özellikleri oturduktan sonra daha anlamlı.
- 19.12.2026 — Stil: CSS Modules (`*.module.css`) + `src/styles/tokens.css`; Tailwind kullanılmayacak. Neden: CLAUDE.md'deki "renkleri koda gömme, tokens.css değişkenlerini kullan" kuralıyla doğrudan uyumlu, Tailwind ek bir soyutlama/öğrenme yükü katar.
- 19.12.2026 — Arayüz fontu için Fontsource paketi `@fontsource/geist-sans` seçildi (aile adı "Geist Sans"). Neden: prototip Google Fonts CDN'den "Geist" adıyla çekiyor ama bunu yerelde self-host eden resmi Fontsource paketinin adı `@fontsource/geist-sans`; CLAUDE.md'nin "Google Fonts CDN kullanma" kuralı gereği en yakın resmi self-host paketi bu. Diğer 6 font (DM Serif Display, DM Sans, Playfair Display, Caveat, Patrick Hand, Courier Prime) prototiple birebir aynı isimle kuruldu, latin-ext alt kümesi dahil (Geist Sans'ta ayrı bir latin-ext dosyası yok; tek "latin" alt kümesi Türkçe karakterleri de kapsıyor).
- 19.12.2026 — `vision-board` klasöründe bağımsız bir git deposu başlatıldı (ilk commit: "adım-0: proje klasörü ve prototip"). Not: `~/Desktop/vision-board` kullanıcının ev dizini (`/Users/busraozturk`) altında ve o dizinin kendisi de ayrı, ilgisiz bir git deposu (`origin` → `busraaozturk/30DaysJavascript`, yerelden 30 commit geride) — bu iç içe durum normal ve vision-board deposunu etkilemiyor, ama ev dizinindeki o dış depoda asla geniş kapsamlı `git add` çalıştırılmamalı (içinde `.ssh/`, `.aspnet/`, `.nuget/` gibi izlenmeyen klasörler var).

## Bilinen sorunlar (yeni)
- `jsdom@31`, Node için `^22.22.2 || ^24.15.0 || >=26.0.0` istiyor; geliştirici makinesinde Node v24.14.0 var. `npm install` sırasında zararsız bir `EBADENGINE` uyarısı çıkıyor; testler şimdilik sorunsuz çalışıyor. Node güncellenirse uyarı kalkar.

## Bilinen sorunlar (prototipten devralınan)
- Boş fotoğraf yerini tutan raptiye, indirilen görselde boşlukta kalıyor.
- İki parmakla yakınlaştırırken ilk parmak bir ögeye değerse o öge seçili kalıyor.
- "Gerçekleşti" damgasının tarihi elle seçilemiyor (her zaman bugün).
- Mektup yalnızca tarayıcıda saklanıyor; açılış günü bildirim gönderilemiyor.

## Fikirler (kapsam dışı — sonra değerlendir)
- Yıl sonu özeti animasyonu
- Kartın arka yüzü ("neden / ilk adım")
- Fotoğraf filtreleri
- "İpe asılı anılar" şablonu (ip süsü gerektirir)
- Fotoğraflardan renk paleti önerisi

## Oturum günlüğü
- 19.12.2026 — Proje klasörü oluşturuldu; CLAUDE.md, PLAN, STATUS, FEATURES, DESIGN yazıldı; prototip eklendi.
- 19.12.2026 — `vision-board` klasöründe git deposu başlatıldı, ilk commit yapıldı. `gh` CLI kurulu olmadığından, kullanıcı GitHub web arayüzünden private "vision-board" deposunu manuel oluşturdu; `origin` (https://github.com/busraaozturk/vision-board.git) eklenip `main` dalı push edildi.
- 19.12.2026 — Adım 1a: `adim-1a-klasorler` dalında kod yazılmadan klasör yapısı (public/decor, public/icons, src/store, src/engine, src/components/{layout,board,menus,dialogs}, src/data, src/styles, tests/unit, tests/e2e) oluşturuldu, her klasöre açıklayıcı README.md eklendi. Prototipteki üç bant görseli (masking, kraft, clear) base64'ten çözülüp `public/decor/*.webp` olarak kaydedildi.
- 19.12.2026 — `adim-1a-klasorler` → `main`'e birleştirildi ve gönderildi.
- 19.12.2026 — Adım 1: `adim-1-iskelet` dalında Vite + React (JavaScript) kuruldu (React 19, Vite 8), mevcut klasör yapısı korundu. ESLint 9 (flat config, eslint-plugin-react/react-hooks/react-refresh + eslint-config-prettier) ve Prettier eklendi; Vitest + React Testing Library + jsdom kuruldu, `tests/unit/App.test.jsx` ile boş `App` için duman testi yazıldı. `src/main.jsx` ve `src/App.jsx` boş bir sayfa gösteriyor; `src/styles/tokens.css` DESIGN.md'deki renk/köşe/hareket değişkenleriyle oluşturuldu. `package.json`'a `dev`, `build`, `test`, `lint`, `format` komutları eklendi; hepsi çalıştırılıp doğrulandı (`npm run dev` boş sayfayı açıyor). `.prettierignore`'a `*.md`, `docs`, `prototype` eklendi — Prettier'ın CLAUDE.md/docs ve prototipi (CLAUDE.md gereği değiştirilmemesi gereken dosya) yeniden biçimlendirmesini/hata vermesini önlemek için. `jsdom@31` için küçük bir Node sürüm uyarısı var (bkz. Bilinen sorunlar) ama testler/derleme sorunsuz çalışıyor.
- 19.12.2026 — `adim-1-iskelet` → `main`'e birleştirildi ve gönderildi. Ardından: Vercel bağlantısı Adım 1'den çıkarılıp Adım 10'a taşındı (PLAN.md + STATUS.md); CLAUDE.md → Kod stili'ne "kod içindeki tüm adlar İngilizce, kullanıcı metinleri Türkçe ve strings.js'de" kuralı eklendi; `App.module.css`'teki `.sayfa` sınıfı `.page` olarak düzeltildi.
- 19.12.2026 — Adım 2: `adim-2-arayuz` dalında prototipin statik arayüz iskeleti kuruldu. `src/styles/tokens.css` DESIGN.md'nin tamamıyla tamamlandı (font aileleri, gölgeler, boşluk skalası, pill/popover/buton/divider/paper gibi paylaşılan yardımcı sınıflar — prototipin global `button`/`.pill`/`.pop`/`.paper` CSS'inin CSS Modules dünyasındaki karşılığı). 7 Fontsource paketi kuruldu (latin-ext dahil) ve `src/styles/fonts.css`'te içe aktarıldı. `src/engine/paperTexture.js`: prototipteki `paperTile()` canvas gürültü algoritmasının birebir taşınmış hâli (birim testli, `tests/unit/paperTexture.test.js`). Bileşenler: `TopBar`, `BoardBar`, `Stage`+`Board` (boş, kâğıt dokulu, ortada+sığdırılmış, 1:1), `Dock`, `Shortcuts`, `ZoomControls`, `Footer` — hepsi `App.jsx`'te birleştirildi; düğmeler işlevsiz ama görünüm/hover/odak halkaları tam. Metinler `src/data/strings.js`'e taşındı. Mobil yerleşim (≤700px): Dock sabit alt çubuğa geçiyor, üst menü sadeleşiyor (düzenle ikonu, durum metni, buton etiketleri gizleniyor), Kısayollar/Yakınlaştırma/alt yazı gizleniyor. `npm run lint`, `npm test` (3/3, 2 dosya) ve `npm run build` sorunsuz geçti; ekran görüntüsü karşılaştırması için bu ortamda tarayıcı bulunmadığından karşılaştırma CSS değer değer (kod seviyesinde) yapıldı. **Prototipten bilinçli farklar:** (1) Arayüz fontu paket adı "Geist Sans" (bkz. Kararlar). (2) Üst menü tek kademeli (700px) mobil kırılım kullanıyor; prototipin ara 900px kademesi (sadece durum metninin daralması) uygulanmadı, 700px altında durum göstergesi tamamen gizleniyor. (3) Fotoğraf/Metin/Süs bağlamsal araç çubukları, İndir/Ön izle pencereleri, Zemin/Boyut/Süsle/Düzenle/⋯/Kısayollar açılır panelleri, şablon ve mektup pencereleri henüz **içerik olarak** yok — yalnızca tetikleyici düğmeler var; bunlar seçim/pano durumuna bağlı olduğu için Adım 3 ve sonrasında (store geldikçe) eklenecek. (4) Kilit ekranı kılavuzu düğmesi ve "X/Y gerçekleşti" sayacı hiç render edilmiyor (prototipte DOM'da `hidden` durur); boş/1:1 panoda zaten görünmüyorlar, anlamlı hale geldiklerinde (Adım 8) eklenecekler.
