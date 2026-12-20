# Yol haritası — prototipten canlıya

Her adımın sonunda uygulama çalışır durumda olmalı. Her adım ayrı bir dalda yapılır, bitince `main`'e birleştirilir ve `docs/STATUS.md` güncellenir.

Aşağıdaki "Claude Code'a ver" metinlerini olduğu gibi kopyalayıp Claude Code'a görev olarak verebilirsin.

---

## Adım 0 — Proje klasörü ve GitHub
**Amaç:** Klasör git deposu olur ve GitHub'a bağlanır.
- `git init`, ilk commit (bu dosyalar + prototip)
- GitHub'da **özel (private)** `vision-board` deposu oluştur ve gönder

**Claude Code'a ver:**
> CLAUDE.md ve docs/STATUS.md dosyalarını oku. Bu klasörde git deposu başlat, .gitignore'u kontrol et ve ilk commit'i "adım-0: proje klasörü ve prototip" mesajıyla yap. Ardından `gh` CLI ile GitHub hesabımda **private** "vision-board" adlı bir depo oluştur ve main dalını gönder. gh kurulu ya da giriş yapılmış değilse bana adım adım nasıl yapacağımı söyle. Bitince docs/STATUS.md'yi güncelle.

**Kabul ölçütü:** GitHub'da özel depo var, `main` dalında bu dosyalar duruyor.

---

## Adım 1 — İskelet
- Vite + React (JavaScript) kurulumu; ESLint, Prettier, Vitest, Playwright
- Boş sayfa + `npm run dev`, `npm run build`, `npm test`, `npm run lint` komutları

**Claude Code'a ver:**
> docs/PLAN.md'deki Adım 1'i uygula. Vite + React (JavaScript, TypeScript değil) projesi kur; ESLint, Prettier, Vitest ve Playwright'ı ekle; package.json'a dev/build/test/lint/e2e komutlarını koy. src/ klasör yapısını CLAUDE.md ve docs/FEATURES.md'ye göre boş dosyalarla oluştur. Bitince STATUS'u güncelle ve commit et.

**Kabul:** Boş sayfa yerelde açılıyor, testler (boş da olsa) çalışıyor.

---

## Adım 2 — Tasarım sistemi ve arayüz iskeleti
- `tokens.css` (docs/DESIGN.md), Fontsource fontları
- TopBar (logo, pano adı, kayıt durumu, geri/ileri, Ön izle, İndir — şimdilik işlevsiz)
- BoardBar (Zemin, boyut), boş pano ortada ve sığdırılmış, Dock (Fotoğraf, Metin, Süsle, Düzenle, ⋯), Kısayollar (sol alt), yakınlaştırma (sağ alt)
- Mobil yerleşim (≤700px)

**Kabul:** Prototiple yan yana açıldığında boş hali görsel olarak aynı.

---

## Adım 3 — Veri, geçmiş, kayıt
- `boardStore` (Zustand): durum, seçili öge, öge ekle/güncelle/sil
- `history`: geri al / ileri al (en fazla 80 adım), sürekli işlemler tek kayıt
- `persist`: IndexedDB'ye 400ms gecikmeli otomatik kayıt, sayfa gizlenince anında kayıt, açılışta geri yükleme, kullanılmayan görselleri temizleme
- Prototipin veri modeliyle uyumlu (eski kayıtları okuyabilmeli)
- Zemin ve boyut menüleri çalışır

**Kabul:** Zemin/oran değiştir, sayfayı yenile → korunuyor. Birim testleri: geçmiş, kayıt.

---

## Adım 4 — Fotoğraf ögesi ve hareket motoru
- Fotoğraf yükleme (çoklu, sürükle-bırak, küçültme + WebP), IndexedDB'de blob
- `engine/gestures.js`: taşı, döndür (tutamaç, 0° yakalama, Shift=15°), orantılı ölçekle
- `engine/snap.js`: merkez/kenar/diğer ögelere hizalama çizgileri (Alt kapatır)
- Fotoğraf stilleri: klasik, polaroid, bantlı; bağlamsal fotoğraf menüsü

**Kabul:** Prototipteki fotoğraf davranışı birebir. Testler: snap ve gesture hesapları.

---

## Adım 5 — Metin, süs, fotoğraf yeri ögeleri
- Metin: 4 stil (sade, el yazısı, post-it, yırtık kâğıt), yerinde düzenleme, font/boyut/renk/kalınlık/hizalama
- Süsler: 24 öge (4 kategori), renk/opaklık; Süsle paneli
- Fotoğraf yeri (placeholder) ögesi
- Ortak: katman (en öne/öne/arkaya/en arkaya), kilit, çoğalt, sil

---

## Adım 6 — Yakınlaştırma, dokunmatik, klavye
- Zoom (butonlar, Ctrl+tekerlek, iki parmak), sığdır, kaydırma
- Mobil alttan açılan paneller, klavye açıkken düzen
- Klavye kısayolları (docs/FEATURES.md)

---

## Adım 7 — Dışa aktarma
- `engine/export.js`: PNG/JPG, 1x/2x/3x, kilit ekranı tam boyutları
- Kâğıt dokusu, gölgeler, opaklık, metin satırları, damga, SVG/WebP süsler
- İndirme penceresi ve hata durumları

**Kabul:** Prototipten ve yeni uygulamadan alınan çıktılar karşılaştırma testinde benzer.

---

## Adım 8 — Ürün özellikleri
- 6 şablon ve şablon penceresi
- "Gerçekleşti" damgası ve sayaç
- "Gelecekteki bana" mektubu (mühür, geri sayım, açılış)
- Sesler (aç/kapa)
- Kilit ekranı kılavuzu
- Tek dokunuşla düzenle (kolaj, ızgara, merkez)
- Ön izleme modu

---

## Adım 9 — Kalite ve PWA
- Playwright senaryoları (masaüstü + mobil)
- Gerçek cihaz testi (iPhone Safari, Android Chrome)
- PWA: simge, manifest, çevrimdışı
- Performans: 30+ öge ile akıcı sürükleme
- Erişilebilirlik denetimi

---

## Adım 10 — Yayın
- Vercel'e bağlantı (önizleme adresi) ve üretim ortamı, alan adı
- Gizlilik metni (veriler yalnızca cihazda), KVKK notu
- Çerezsiz analitik (ör. Plausible) — isteğe bağlı
- Gerçek cihaz testi (Adım 9'dan ertelendi): iPhone Safari ve Android Chrome, yayın adresi duyurulmadan önce
- Sürüm 1.0 etiketi

---

## Sonraki sürümler (şimdilik yapma)
- Hesap + cihazlar arası senkronizasyon (Supabase)
- Mektup için açılış günü e-postası (sunucu gerekir)
- Yıl sonu özeti animasyonu
- Capacitor ile App Store / Google Play
