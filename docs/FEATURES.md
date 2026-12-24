# Özellik listesi (prototip v1)

Taşıma sırasında hiçbir madde kaybolmamalı. Ayrıntılı davranış için `prototype/vision-board-prototype.html` dosyasına bak.

## Veri modeli
Pano durumu (`S`):
```js
{
  title: '2027 panom',        // pano adı
  bg: 'paper' | '#rrggbb',    // zemin
  r: '16/9' | '9/16' | '1/1' | '1179/2556' | '1080/2400', // oran
  v: 2, top: 14, ts: 1797..., // sürüm, en büyük z, son kayıt zamanı
  pst: 'polaroid', tst: 'postit', // son kullanılan fotoğraf / metin stili
  items: [ /* ögeler */ ]
}
```
Ortak öge alanları: `id, t, x, y, w, r (derece), z, lock?, done? ('YYYY-MM-DD')`
- `t:'img'` → `src ('idb:<anahtar>' | data:), st ('classic'|'polaroid'|'tape')`
- `t:'txt'` → `ts ('plain'|'hand'|'postit'|'torn'), text, font ('dm'|'pf'|'cv'|'ph'|'cp'), fs (cqw), b (kalın), al ('left'|'center'|'right'), col, bgc`
- `t:'deco'` → `k (süs anahtarı), col, op (0.2–1)`
- `t:'ph'` → fotoğraf yeri: `st, ar (yükseklik/genişlik)`

IndexedDB: veritabanı `vision-board`, depolar `kv` (`state`; eski sürümlerden kalan `letter` kaydı artık okunmaz) ve `img` (fotoğraf blob'ları).
localStorage: `vision-sound`, `vision-lsg` tercihleri.

## Pano
- Oranlar: 16:9 Yatay, 9:16 Dikey, 1:1 Kare, Kilit ekranı · iPhone (1179×2556), Kilit ekranı · Android (1080×2400)
- Zeminler: Kâğıt (dokulu), Lacivert, Kömür, Beyaz, Pudra, Mercan, Lila
- Kilit ekranı kılavuzu: saat/tarih alanı, fener/kamera tuşları, ana ekran çizgisi (aç/kapa, dışa aktarılmaz)
- Yakınlaştırma %50–%300, sığdır, Ctrl+tekerlek, iki parmak; yakınken boş alanı sürükleyerek kaydırma

## Ögeler
- **Fotoğraf:** çoklu yükleme, sürükle-bırak (bırakılan noktaya), 2000px'e küçültme, WebP; stiller klasik/polaroid/bantlı
- **Metin:** 4 stil, 5 font, boyut ±, kalın, hizalama, yazı rengi, not rengi; çift tıkla / seçiliyken dokun / Enter ile düzenle; boş kalırsa silinir
- **Süsler (24):** Bantlar (kâğıt, kraft, şeffaf [WebP]; washi düz/çizgili/puantiyeli [SVG]), Pano aksesuarları (raptiye, ataş, mandal, kıskaç, mıknatıs, etiket), El çizimleri (ok, yıldız, kalp, daire, alt çizgi, parıltı), Stickerlar (güneş, çiçek, ay, yaprak, gökkuşağı, yıldız); renk + opaklık
- **Fotoğraf yeri:** dokununca galeri; seçilen fotoğraf aynı yere/açıya/stile, çerçeveye sığacak şekilde oturur; sürükle-bırakla da doldurulur; dışa aktarılmaz
- Ortak: taşı, döndür (tutamaç), orantılı boyutlandır (4 köşe + 4 kenar tutamağı; karşı köşe/kenar ortası sabit), katman (en öne/öne/arkaya/en arkaya), kilitle, çoğalt, sil
- Hizalama çizgileri: pano merkezi/kenarları ve diğer ögeler (Alt ile kapat)

## Düzenleme
- Geri al / ileri al (80 adım); sürükleme, renk seçimi, metin düzenleme tek kayıt
- Boş alana tıklayınca seçim kalkar
- Bağlamsal menüler: Fotoğraf, Metin, Süs (masaüstünde ögenin üstünde yüzen, mobilde alttan panel)
- Tek dokunuşla düzenle: Dağınık kolaj, Izgara, Merkez odaklı (kilitli ögeler sabit, üstündeki süsler ögeyle taşınır, kilit ekranında güvenli alanlar)

## Klavye kısayolları
Ctrl/Cmd+Z geri al · Ctrl/Cmd+Shift+Z veya Ctrl+Y ileri al · Ctrl/Cmd+D çoğalt · Delete/Backspace sil · Enter metni düzenle · Esc seçim/pencere kapat · Ctrl/Cmd + / − / 0 yakınlaştırma. Metin yazarken kısayollar devre dışı.

## Ürün özellikleri
- **Gerçekleşti damgası:** fotoğraf/metin üzerine eğik, mürekkep dokulu "GERÇEKLEŞTİ · TARİH"; sayaç "3/8 gerçekleşti"
- **Gelecekteki bana mektubu:** yaz → açılış günü seç (bir yıl sonra / yıl sonu) → mühürle → geri sayım → günü gelince zarf açılma animasyonuyla okunur; silinebilir
- **Şablonlar (6):** Yılın kelimesi, Hayatın altı alanı, Kilit ekranı, Gideceğim yerler, Mood board, 12 ay — ⋯ menüsü → Şablondan başla; dolu panoda onay ister
- **Sesler:** bant, raptiye, sticker, kâğıt, damga, bırakma (Web Audio ile üretilir; aç/kapa)
- **Ön izleme:** tüm kontroller gizli, yalnızca pano
- **Kayıt durumu:** Kaydediliyor / Kaydedildi (saat ipucunda) / Kaydedilemedi

## Dışa aktarma
- PNG / JPG; 1x=1200px uzun kenar, 2x, 3x; kilit ekranında cihaz tam boyutu
- Tuvale yeniden çizim: kâğıt dokusu, gölgeler, opaklık, metin satırları, damga dokusu, SVG ve WebP süsler
- `downloads` yoksa görsel pencerede gösterilir (sağ tık / basılı tut ile kaydet)

## Mobil ve dokunmatik
- ≤700px veya yatay telefonda: sabit alt çubuk, alttan paneller, kısayol ve zoom kutusu gizli
- 44px dokunma alanları; iki parmak her zaman pano yakınlaştırır, sürükleme sırasında ikinci parmak öge işlemini iptal eder
- Klavye açılınca not görünür alana kaydırılır
