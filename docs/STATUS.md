# Proje durumu

> Her çalışma oturumunun sonunda bu dosyayı güncelle. En üstteki "Sıradaki adım" her zaman doğru olmalı.

## Sıradaki adım
**Adım 1 — İskelet (Vite + React)** (bkz. docs/PLAN.md). Adım 0 ve Adım 1a tamamlandı.

## Adımlar
| Adım | Konu | Durum |
|---|---|---|
| — | Prototip (tek HTML dosyası) | ✅ Tamamlandı (19 Aralık 2026) |
| 0 | Proje klasörü ve GitHub | ✅ Tamamlandı (19 Aralık 2026) |
| 1a | Klasör yapısı | ✅ Tamamlandı (19 Aralık 2026) |
| 1 | İskelet (Vite + React) | ⬜ |
| 2 | Tasarım sistemi ve arayüz iskeleti | ⬜ |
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
- 19.12.2026 — `vision-board` klasöründe bağımsız bir git deposu başlatıldı (ilk commit: "adım-0: proje klasörü ve prototip"). Not: `~/Desktop/vision-board` kullanıcının ev dizini (`/Users/busraozturk`) altında ve o dizinin kendisi de ayrı, ilgisiz bir git deposu (`origin` → `busraaozturk/30DaysJavascript`, yerelden 30 commit geride) — bu iç içe durum normal ve vision-board deposunu etkilemiyor, ama ev dizinindeki o dış depoda asla geniş kapsamlı `git add` çalıştırılmamalı (içinde `.ssh/`, `.aspnet/`, `.nuget/` gibi izlenmeyen klasörler var).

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
