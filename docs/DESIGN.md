# Tasarım sistemi

## Renk paleti
| Ad | HEX | Kullanım |
|---|---|---|
| Bordo (ana) | `#681D32` | Logo, birincil düğmeler (İndir, Fotoğraf), seçili menü öğeleri, Ön izle çerçevesi |
| Vişne (vurgu) | `#7A1F3C` | Seçim çerçevesi, tutamaçlar, hizalama çizgileri, odak halkası |
| Çalışma alanı | `#F3EFF0` | Pano çevresindeki zemin |
| Beyaz | `#FFFFFF` | Üst menü, araç çubukları, paneller, açılır menüler |
| Metin | `#291F24` | Tüm arayüz yazıları |
| İkincil metin | `#7D7076` | Açıklamalar, durum metni |
| Çizgi | `#E7E0E3` | İnce kenarlıklar, ayraçlar |
| Hover yüzeyi | `#F7F3F4` | Düğme üzerine gelme |
| Seçili zemin | `#F8EEF1` | Seçili/aktif menü öğesi zemini |
| Silme | `#B42318` | Sil, temizle |
| Damga mürekkebi | `#A3213F` | "Gerçekleşti" damgası |
| Kâğıt pano | `#FAF8F5` + doku | Varsayılan pano zemini |

Uygulama **her zaman açık temada** çalışır (cihaz karanlık modda olsa bile).

## Yazı tipleri
| Kullanım | Font |
|---|---|
| Logo ("vision."), başlıklar | DM Serif Display (italik logo) |
| Arayüz | Geist (400/500/600; Fontsource adı `Geist Sans`) |
| Notlar — Sade | DM Sans |
| Notlar — Zarif | Playfair Display |
| Notlar — El yazısı | Caveat |
| Notlar — Kalem | Patrick Hand |
| Notlar — Daktilo, damga | Courier Prime |
Tümü Türkçe karakterleri destekler (latin-ext). Fontsource ile yerelde sunulur.

## Biçim dili
- Köşe yuvarlaklığı: düğmeler 10px, paneller 12–14px, pano 3px, modaller 16px
- Gölge (panel): `0 1px 2px rgb(41 31 36/.06), 0 6px 20px rgb(41 31 36/.07)`
- Gölge (açılır menü): `0 12px 32px rgb(41 31 36/.14)`
- İnce 1px kenarlıklar, ölçülü boşluklar
- Dokunma alanı en az 44×44px; dokunmatikte tutamaçlar 44px görünmez alan, küçük görünür nokta
- Hareketler 0.3–0.55s, `cubic-bezier(.2,.8,.2,1)`; `prefers-reduced-motion`'da kapalı

## Yerleşim
- Üst menü: sol — logo | pano adı (kalem simgesi) | kayıt durumu (✓ Kaydedildi); sağ — geri al, ileri al, Ön izle (çerçeveli), İndir (dolu)
- Pano üstü: Zemin ve boyut açılır menüleri (pano sol kenarına hizalı); sağda sayaç ve "Geleceğe mektup yaz"
- Pano: ortada, sığabileceği en büyük boyutta
- Alt orta: yüzen araç çubuğu (Fotoğraf, Metin, Süsle, Düzenle, ⋯) + "Fotoğrafları panoya sürükleyebilirsin."
- Sol alt: Kısayollar · Sağ alt: − %100 + ve sığdır
- Mobil (≤700px veya yatay telefon): alt çubuk sabit, menüler alttan açılan panel, kısayollar ve zoom kutusu gizli
