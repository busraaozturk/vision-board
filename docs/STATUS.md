# Proje durumu

> Her çalışma oturumunun sonunda bu dosyayı güncelle. En üstteki "Sıradaki adım" her zaman doğru olmalı.

## Sıradaki adım
**Adım 10 — Yayın** sürüyor. Kalan: (1) Vercel bağlantısı (proje sahibi yapar), (2) yayın adresinde kontrol ve gerçek cihaz testi (iPhone Safari, Android Chrome), (3) `v1.0.0` etiketi. İsteğe bağlı: alan adı, gizlilik metnine iletişim adresi.

## Adımlar
| Adım | Konu | Durum |
|---|---|---|
| — | Prototip (tek HTML dosyası) | ✅ Tamamlandı (19 Aralık 2026) |
| 0 | Proje klasörü ve GitHub | ✅ Tamamlandı (19 Aralık 2026) |
| 1a | Klasör yapısı | ✅ Tamamlandı (19 Aralık 2026) |
| 1 | İskelet (Vite + React) | ✅ Tamamlandı (19 Aralık 2026) |
| 2 | Tasarım sistemi ve arayüz iskeleti | ✅ Tamamlandı (19 Aralık 2026) |
| 3 | Veri, geçmiş, kayıt | ✅ Tamamlandı (19 Aralık 2026) |
| 4 | Fotoğraf ögesi ve hareket motoru | ✅ Tamamlandı (20 Aralık 2026) |
| 5 | Metin, süs, fotoğraf yeri | ✅ Tamamlandı (20 Aralık 2026) |
| 6 | Yakınlaştırma, dokunmatik, klavye | ✅ Tamamlandı (20 Aralık 2026) |
| 7 | Dışa aktarma | ✅ Tamamlandı (20 Aralık 2026) |
| 8 | Ürün özellikleri | ✅ Tamamlandı (20 Aralık 2026) |
| 9 | Kalite ve PWA | ✅ Tamamlandı (20 Aralık 2026; cihaz testi Adım 10'a ertelendi) |
| 10 | Yayın | ⏳ Hazırlık bitti; Vercel bağlantısı bekliyor |

Durum işaretleri: ⬜ başlamadı · ⏳ sırada / sürüyor · ✅ bitti · ⚠️ sorun var

## Kararlar
- 19.12.2026 — Dil: JavaScript (TypeScript yok; JSDoc + `// @ts-check`). Neden: geliştirici TypeScript bilmiyor.
- 19.12.2026 — Arayüz: React + Vite. Durum: Zustand.
- 19.12.2026 — İlk sürüm: sunucusuz, hesapsız; kayıt yalnızca tarayıcıda (IndexedDB).
- 19.12.2026 — Pano çizimi DOM tabanlı kalacak (canvas kütüphanesi yok); indirme özel canvas çizicisiyle.
- 19.12.2026 — Yayın: Vercel. Depo: GitHub (private).
- 19.12.2026 — Vercel yayına en son bağlanacak (Adım 10'da, alan adı ve üretim ortamıyla birlikte). Neden: önizleme adresi erken adımlarda faydalı değil; her dal/PR için otomatik önizleme zaten GitHub bağlantısı kurulduğunda devreye girecek, bağlantıyı en sona bırakmak gereksiz bir ara adımı önlüyor.
- 19.12.2026 — ~~Test: Playwright Adım 9'da eklenecek.~~ (20.12.2026 kararıyla değişti.)
- 20.12.2026 — Playwright (`@playwright/test`) Adım 3'te öne çekildi; her adımda `npm run e2e` geçmeli ve arayüz değişiklikleri ekran görüntüsüyle prototiple karşılaştırılmalı. Neden: görsel ve yenileme sonrası davranış birim testle doğrulanamıyor. Kapsamlı masaüstü/mobil senaryolar yine Adım 9'da.
- 19.12.2026 — Varsayılan oran `1/1` (prototipin kod geri dönüş değeri `16/9`). Adım 2 kararı.
- 19.12.2026 — Varsayılan pano adı `2027 panom` (prototipin kod geri dönüş değeri `Panom`; prototipteki örnek veride `2027 panom` görünüyor). Adım 3 düzeltmesi.
- 20.12.2026 — Seçili öge ve öge ekle/güncelle/sil işlemleri (PLAN Adım 3) Adım 4'e bırakıldı. Neden: henüz panoda öge yok; API ilk kullanan bileşenle birlikte yazılacak.
- 20.12.2026 — Paylaşılan arayüz sınıfları `tokens.css`'ten `src/styles/shared.css`'e ayrıldı (250 satır kuralı); zemin renkleri `strings.js`'ten `src/data/backgrounds.js`'e taşındı.
- 19.12.2026 — Stil: CSS Modules (`*.module.css`) + `src/styles/tokens.css`; Tailwind kullanılmayacak. Neden: CLAUDE.md'deki "renkleri koda gömme, tokens.css değişkenlerini kullan" kuralıyla doğrudan uyumlu, Tailwind ek bir soyutlama/öğrenme yükü katar.
- 19.12.2026 — Arayüz fontu için Fontsource paketi `@fontsource/geist-sans` seçildi (aile adı "Geist Sans"). Neden: prototip Google Fonts CDN'den "Geist" adıyla çekiyor ama bunu yerelde self-host eden resmi Fontsource paketinin adı `@fontsource/geist-sans`; CLAUDE.md'nin "Google Fonts CDN kullanma" kuralı gereği en yakın resmi self-host paketi bu. Diğer 6 font (DM Serif Display, DM Sans, Playfair Display, Caveat, Patrick Hand, Courier Prime) prototiple birebir aynı isimle kuruldu, latin-ext alt kümesi dahil (Geist Sans'ta ayrı bir latin-ext dosyası yok; tek "latin" alt kümesi Türkçe karakterleri de kapsıyor).
- 19.12.2026 — Kalıcı kayıt yalnızca IndexedDB (`idb` paketi) üzerinden yapılacak; prototipteki localStorage yedeği (IndexedDB tamamen kullanılamazsa devreye giren ikinci katman) taşınmadı. Neden: CLAUDE.md'nin teknoloji listesi yalnızca IndexedDB'yi belirtiyor; modern tarayıcılarda IndexedDB pratikte her zaman var, ekstra yedek katman gereksiz karmaşıklık katar.
- 19.12.2026 — Pano içindeki boş-pano ipucu metni (prototipte `#empty`) gösterilmeyecek. Neden: Prototipte bu metin sonradan gelen bir CSS kuralıyla (`display:none!important`) her zaman gizli kalıyor — JS açmaya çalışsa da kazanamıyor; yani gerçek prototipte bu metin hiç görünmüyor, yalnızca dock altındaki "Fotoğrafları panoya sürükleyebilirsin." yazısı görünüyor. Kullanıcıya soruldu, prototipe birebir uyma (gizleme) seçildi.
- 19.12.2026 — `vision-board` klasöründe bağımsız bir git deposu başlatıldı (ilk commit: "adım-0: proje klasörü ve prototip"). Not: `~/Desktop/vision-board` kullanıcının ev dizini (`/Users/busraozturk`) altında ve o dizinin kendisi de ayrı, ilgisiz bir git deposu (`origin` → `busraaozturk/30DaysJavascript`, yerelden 30 commit geride) — bu iç içe durum normal ve vision-board deposunu etkilemiyor, ama ev dizinindeki o dış depoda asla geniş kapsamlı `git add` çalıştırılmamalı (içinde `.ssh/`, `.aspnet/`, `.nuget/` gibi izlenmeyen klasörler var).

- 20.12.2026 — Süs SVG'leri `<img>` içinde data URL olarak çizilir (prototipte HTML olarak ekleniyordu). Neden: `innerHTML`/`dangerouslySetInnerHTML` gerekmez, degrade/filtre kimlikleri ögeler arasında çakışmaz, Adım 7'de tuvale doğrudan çizilebilir. Çizimler `src/data/decor/` altında.
- 20.12.2026 — Renk/opaklık sürüklenirken değer store'da `preview` olarak tutulur, bırakınca tek geçmiş kaydı düşer. "Sürüklemede React durumu güncellenmez" kuralı taşıma/döndürme/ölçekleme için geçerli kalır.
- 20.12.2026 — Yakınlaştırma değeri React/Zustand dışında, `components/board/zoomController.js` içinde tutulur ve DOM'a doğrudan yazılır. Neden: iki parmak hareketinde React durumu güncellenmemeli. Yakınlaştırma prototipteki gibi kaydedilmez.
- 20.12.2026 — İndirme, tarayıcının dosya indirmesiyle (`a[download]`) yapılır. Prototipteki `downloads` yeteneği yalnızca Claude ortamında vardı; onun yokluğunda gösterilen görsel penceresi artık tarayıcı indirme desteklemiyorsa açılır.
- 20.12.2026 — Damga görsele `engine/exportStamp.js` ile çizilir; ölçüler ekrandaki damgadan okunur.
- 20.12.2026 — Pano verisi olmayan arayüz durumu (açık pencere, ön izleme, ses/kılavuz tercihi, geçici uyarı) `store/uiStore.js`'te, mektup `store/letterStore.js`'te tutulur.
- 20.12.2026 — Mektupta prototipteki localStorage yedeği korundu (pano kaydından farklı olarak): mektup kaybı geri getirilemez.
- 20.12.2026 — Şablon yerleşimleri ve küçük resimleri prototipten betikle birebir aktarıldı (`data/templates/`, `components/dialogs/thumbs/`). Üretilen `MonthsThumb.jsx` 250 satırı biraz aşıyor; yalnızca çizim olduğu için bölünmedi.
- 20.12.2026 — PWA: `vite-plugin-pwa` + `workbox-build`, `workbox-window`. Yeni sürüm açık sekmeler kapanınca devreye girer (yazarken sayfa yenilenmez). Simgeler kendi çizimimiz (`scripts/make-icons.mjs`).
- 20.12.2026 — Erişilebilirlik denetimi için geliştirme bağımlılığı `@axe-core/playwright`. Pano içeriği (rengi kullanıcı seçer) denetim dışında.
- 20.12.2026 — `npm run e2e` artık derlemeyi de yapar: çevrimdışı testleri (`tests/pwa/`) derlenmiş sürümde çalışır.
- 20.12.2026 — Viewport etiketi prototiple eşitlendi (`viewport-fit=cover`, `interactive-widget=resizes-content`); eksikliği çentikli telefonlarda güvenli alanları etkisiz bırakıyordu.
- 20.12.2026 — Kullanıcı onayıyla prototipten bilinçli erişilebilirlik farkları: (1) ikincil metin rengi `#7d7076` → `#72666c` (WCAG AA kontrastı; şablonların kendi yazı renkleri değişmedi); (2) `maximum-scale=1` kaldırıldı (sayfa yakınlaştırılabilir); (3) odak bir düğme ya da bağlantıdayken Enter seçili metni düzenlemeye açmaz.
- 20.12.2026 — Gizlilik metni ve KVKK notu uygulama içinde (⋯ → Gizlilik); prototipte yoktur. Hukuki danışmanlıkla gözden geçirilmedi, iletişim adresi içermiyor.
- 20.12.2026 — Analitik eklenmedi (isteğe bağlıydı).
- 20.12.2026 — `vercel.json`: güvenlik başlıkları ve `assets/` için uzun süreli önbellek. İçerik güvenlik politikası (CSP) eklenmedi. Node sürümü `24.x`.

## Bilinen sorunlar (yeni)
- Safari, uzun süre açılmayan sitelerin verilerini silebilir; ana ekrana eklenmeyen kullanımda pano ve mektup kaybolabilir (gizlilik metninde uyarı var).
- Gerçek telefonda hiç test yapılmadı (20.12.2026'da Adım 10'a ertelendi); ana ekrana kurulum ve çevrimdışı çalışma yayın adresinde denenmeli.
- iOS Simülatörü için Xcode kurulu değil; Playwright WebKit de kurulu değil. Safari hiç denenmedi.
- `npm audit`: geliştirme bağımlılıklarında (Workbox → `glob`/`minimatch`) 4 orta düzey uyarı; yayınlanan koda girmiyor (`npm audit --omit=dev` temiz).
- Sesler yalnızca kodda doğrulandı; kulakla dinlenip prototiple karşılaştırılmadı.
- İndirme yalnızca Chromium'da denendi. iPhone Safari (özellikle ana ekrana eklenmiş hâlde) ve Firefox denenmedi.
- İki parmak hareketi yalnızca Chromium'da taklit olayla denendi; iPhone Safari ve gerçek cihaz denenmedi.
- Metin yazarken mobil klavye davranışı gerçek cihazda denenmedi.
- Dokunmatik hareketler gerçek cihazda denenmedi (e2e yalnızca fareyle).
- `jsdom@31`, Node için `^22.22.2 || ^24.15.0 || >=26.0.0` istiyor; geliştirici makinesinde Node v24.14.0 var. `npm install` sırasında zararsız bir `EBADENGINE` uyarısı çıkıyor; testler şimdilik sorunsuz çalışıyor. Node güncellenirse uyarı kalkar.
- `// @ts-check` dosyalarda var ama tip denetimi yalnızca editörde çalışır (otomatik bir denetim komutu yok).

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
- 19.12.2026 — `adim-2-arayuz` → `main`'e birleştirildi ve gönderildi (Adım 3'ün BoardBar'a ihtiyacı olduğu için önce bu tamamlandı).
- 19.12.2026 — Adım 3: `adim-3-store` dalında veri/geçmiş/kayıt katmanı kuruldu. `zustand` ve `idb` eklendi. `src/store/`: `defaultState.js` (boş pano, prototipin JS geri dönüş değeriyle uyumlu — `r:'1/1'` hariç, bkz. Adım 2 kararı), `migrate.js` (prototipteki `migrate()` + `v` sürüm geçişinin birebir taşınmış hâli: eski `c` alanlı metin ögelerini günceller, z sırasını normalize eder — dizi sırası değişmez, yalnızca `z` değerleri yeniden numaralanır, tıpkı prototipte olduğu gibi), `history.js` (saf geri al/ileri al, JSON anlık görüntü yığınları, en fazla 80 kayıt — prototipteki `hist`/`fut`/`pushHist` ile birebir), `persist.js` (IndexedDB: `kv`/`img` depoları, 400ms gecikmeli otomatik kayıt + anında `flush`, başarısızlıkta 2sn arayla en fazla 2 yeniden deneme, kullanılmayan görsel temizliği), `id.js` (prototipteki `uid()`), `boardStore.js` (Zustand: `commit(mutator)` — prototipteki `commit(fn)` düzeni; `setBackground`, `setRatio`, `undo`, `redo`, `init`). `src/engine/color.js` (`isLightBackground`) ve `src/engine/ratio.js` (`ratioToNumber`) ortak yardımcılar olarak çıkarıldı. `BoardBar` artık gerçek zemin (7 renk) ve pano boyutu (5 oran) açılır menüleriyle çalışıyor; `TopBar`'ın geri al/ileri al düğmeleri ve durum göstergesi (Yükleniyor…/Kaydediliyor…/Kaydedildi/Kaydedilemedi) mağazaya bağlandı. Kullanıcıdan onay alınarak boş-pano ipucu metni kaldırıldı (bkz. Kararlar). 11 yeni test dosyası/41 test toplamda geçti (`npm test`), `npm run lint` ve `npm run build` temiz. **Prototipten bilinçli farklar:** (1) localStorage yedeği yok (bkz. Kararlar). (2) Boş-pano ipucu metni gizlendi (bkz. Kararlar — bu aslında prototipin KENDİ gerçek davranışıyla birebir aynı, "fark" değil düzeltme). (3) `createDefaultState().top` değeri `0` (prototipin yazılı geri dönüş değeri `1`'dir, ama `migrate()` her zaman `top`'u öge sayısına göre yeniden hesapladığından gerçek/gözlemlenen değer her zaman `0`'dır — biz bu gerçek davranışı doğrudan yansıttık).
- 20.12.2026 — Adım 3 kapatıldı: belgeler ve kodla tutarsızlıklar giderildi (bkz. Kararlar), Playwright duman testleri eklendi, `adim-3-store` → `main`'e birleştirildi.
- 20.12.2026 — `adim-3-gorsel`: prototiple görsel farklar giderildi (pano üstü çubuk pano kenarlarına hizalı, mektup simgesi bordo, ≤900px'te kayıt durumu yalnızca simge). Logo farkının nedeni bir hataydı: Fontsource `latin-ext-*.css` dosyaları `unicode-range` olmadan yalnızca ek harfleri içeriyor, temel latin harfleri yedek fonta düşüyordu (Geist dışındaki 6 font). Ağırlık dosyalarına (`400.css` vb.) geçildi. Ayrıca genel stiller artık bileşen stillerinden önce içe aktarılıyor. `main`'e birleştirildi.
- 20.12.2026 — Adım 4 (`adim-4-fotograf`): fotoğraf yükleme (çoklu, sürükle-bırak, 2000px WebP, IndexedDB blob), taşı/döndür/ölçekle (`engine/gestures.js`), hizalama çizgileri (`engine/snap.js`), katman (`engine/layers.js`), klasik/polaroid/bantlı stiller ve fotoğraf menüsü (masaüstünde yüzen, mobilde alt panel). Store'a seçim ve öge işlemleri eklendi (`itemActions.js`, `photoActions.js`). Adım 3'ten eksik kalan "sayfa gizlenince anında kayıt" bağlandı. IndexedDB açılamazsa fotoğraf prototipteki gibi 900px data URL olarak eklenir. `main`'e birleştirildi.
- 20.12.2026 — Adım 5 (`adim-5-metin-sus`): metin (4 stil, yerinde düzenleme, yazı tipi/boyut/kalın/hizalama/renk), 24 süs ve Süsle paneli, fotoğraf yeri (dokununca galeri, bırakınca dolar). Öge menüsü tek bileşende toplandı (`ItemMenu`). `main`'e birleştirildi.
- 20.12.2026 — Adım 6 (`adim-6-zoom`): yakınlaştırma (%50–%300, düğmeler, Ctrl+tekerlek, iki parmak), sığdır, boş alanı sürükleyerek kaydırma, ikinci parmakla sürükleme iptali, klavye kısayolları ve Kısayollar paneli; yatay telefon da mobil yerleşimi kullanır. `main`'e birleştirildi.
- 20.12.2026 — Adım 7 (`adim-7-disa-aktarma`): PNG/JPG, 1x/2x/3x ve kilit ekranı boyutları (`engine/export.js`, `engine/exportItems.js`), indirme penceresi ve hata durumları. Aynı pano prototipte ve uygulamada indirilip karşılaştırıldı (2400×2400, belirgin farklı piksel yok). Adım 5'ten kalan hata düzeltildi: yeni metin boş açılıyor ve yazmadan çıkınca siliniyordu. `main`'e birleştirildi.
- 20.12.2026 — Adım 8 (`adim-8-urun`): 6 şablon ve şablon penceresi, "Gerçekleşti" damgası/sayacı/görsele çizimi, "Gelecekteki bana" mektubu, sesler, kilit ekranı kılavuzu, tek dokunuşla düzenleme, ön izleme, ⋯ menüsü, panoyu temizleme ve pano adını düzenleme. Masaüstü, mobil ve indirilen görsel prototiple karşılaştırıldı. Önceki adımdan kalan bir fark düzeltildi: boyut düğmesindeki simge her oranda kare görünüyordu. `main`'e birleştirildi.
- 20.12.2026 — Adım 9 (`adim-9-kalite`): PWA (manifest, simgeler, çevrimdışı), axe erişilebilirlik testleri (10 ekran, masaüstü ve mobil), küçük kalan dokunma alanları 44px yapıldı, dokunmatik mobil senaryolar, 40 ögeli sürükleme ölçümü (4 kat yavaşlatılmış işlemci, headless Chromium: kare ortancası 16,7 ms). `public/` içindeki README'ler `docs/ASSETS.md`'ye taşındı.
- 20.12.2026 — Adım 10 (`adim-10-yayin`): gizlilik penceresi, `vercel.json`, sürüm 1.0.0.
- 20.12.2026 — `tests/e2e/journey.spec.js`: boş panodan şablona, fotoğrafa, damgaya, mektuba, indirmeye ve yenilemeye kadar tek kullanıcı yolculuğu.
- 20.12.2026 — 701–999 px genişlikte alt çubuk, Kısayollar ve yakınlaştırmanın üstüne biniyordu (prototipte de böyle). Kullanıcı onayıyla bilinçli fark: bu aralıkta çubuk üstte, yan düğmeler altında. Uygulama Chrome’da da elle denendi.
- 20.12.2026 — Kullanıcı isteğiyle yeni özellik (prototipte yok): A4 ve A3 pano boyutları (dikey/yatay), PNG/JPG/PDF indirme. A4 300 dpi; A3 iPhone tuval sınırı nedeniyle yaklaşık 293 dpi (`data/paperSizes.js`). PDF kütüphanesiz üretilir (`engine/pdf.js`, tek sayfa JPEG). A3 üretimi gerçek telefonda denenmedi.
- 20.12.2026 — Kullanıcı isteğiyle A5 (dikey/yatay), tablet (2048×2732) ve masaüstü (2560×1600, 2560×1440) duvar kâğıdı boyutları eklendi; boyut menüsü “Genel”, “Duvar kâğıdı”, “Baskı” olarak gruplandı.
- 21.12.2026 — Kullanıcı isteğiyle zemin seçenekleri genişletildi (prototipte 7 zemin vardı; hiçbiri çıkarılmadı, kâğıt dokusu "Dokular" grubuna taşındı): 21 renk ve 8 doku (keten, kraft, beton, noktalı, kareli, çizgili, suluboya, karatahta). Dokular `engine/textures.js` içinde sabit tohumla tuvalde üretilir, telifsizdir; zemin `tex:<kimlik>` olarak saklanır (eski kayıtlar etkilenmez). Renk ve dokuların üzerine gelince ya da odaklanınca isim anında görünür (`data-tip`). Karatahta gibi koyu dokularda şablonun sabit koyu metin rengi okunaksız kalabilir (laciverte de olduğu gibi).
- 21.12.2026 — Kullanıcı isteğiyle ilk açılış bilgi şeridi (`StorageNotice`): verilerin yalnızca bu tarayıcıda saklandığını, tarayıcı kapatılınca kaybolmadığını ama tarayıcı verisi temizlenirse ya da başka cihaz/tarayıcı kullanılırsa görünmeyeceğini söyler. "Anladım" ile kapanır, tercih localStorage `vision-notice` anahtarında tutulur. Talep "kapatınca gider" şeklindeydi; IndexedDB kayıtları tarayıcı kapanınca silinmediği için metin doğru haliyle yazıldı. Playwright projelerinde şerit varsayılan olarak kapalı başlar (`storageState`), ayrı test `notice.spec.js`.
- 21.12.2026 — Kullanıcı isteğiyle bilgi mesajı üstte sabit şerit yerine ilk açılışta çıkan pencereye (popup) çevrildi (`dialogs/StorageNotice.jsx`); "Anladım", Esc ya da arka plana tıklamak kapatır ve tercih hatırlanır. Üst çubuk eski haline döndü.
- 23.12.2026 — Mektup penceresi mail + takvim hatırlatması akışına göre tasarlandı (`docs/LETTER_MAIL.md`): mektup şimdi mail olarak gider, `.ics` eki ile açılış gününe alarmlı etkinlik düşer. Arayüz, `engine/calendar.js` (ics + Google Takvim bağlantısı) ve `engine/letterMail.js` hazır; **sunucu fonksiyonu, alan adı ve gönderme servisi henüz yok**, e-posta seçeneği `VITE_LETTER_MAIL_URL` tanımlı değilse gizli. Takvim düğmeleri sunucusuzdur ve hemen çalışır. CLAUDE.md "sunucu yok" kuralı için esnetme kararı, sunucu parçası yazılırken ayrıca onaylanacak.
- 23.12.2026 — Mektupta açılış gününü kullanıcı kendisi seçebilir ("Tarihi ben seçeyim": yarından 10 yıl sonrasına kadar, `engine/letter.js` → `isValidOpenDate`). Mail bölümü geliştirme ortamında her zaman görünür (tasarımı görmek için; servis bağlı değilse gönderim hata verir ve arayüz söyler); canlıda yalnızca `VITE_LETTER_MAIL_URL` tanımlıysa görünür.
