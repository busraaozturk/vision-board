# Geleceğe mektup: e-posta ve takvim hatırlatması

Durum: **arayüz hazır, sunucu parçası henüz yok.** E-posta seçeneği canlıda yalnızca `VITE_LETTER_MAIL_URL` tanımlıysa görünür (geliştirme ortamında tasarım için hep görünür); tanımlı değilse mektup penceresi eskisi gibi çalışır. Takvim düğmeleri ("Takvime ekle", "Google Takvim") sunucu gerektirmez ve her zaman çalışır.

## Akış
1. Kullanıcı mektubu yazar, açılış gününü seçer, isterse "Mektubu e-postama da gönder"i işaretler (adres + açık rıza şart).
2. Mektup **önce cihaza** kaydedilir (mühürlenir). Sonra `POST VITE_LETTER_MAIL_URL` ile mail istenir. Mail gitmezse mektup kaybolmaz; kullanıcıya söylenir.
3. Mailde mektubun metni ve `.ics` eki olur. Etkinlik açılış gününe tüm gün, 09:00 alarmlı düşer: "Geleceğe mektubun var … gelen kutunda 'Geleceğe mektubun' konulu maili oku".
4. Mektup kaydına adresin yalnızca maskesi yazılır (`a***@eposta.com`).

## Sunucunun sözleşmesi (yazılacak)
`POST` gövdesi (JSON): `{ email, text, openAt: 'YYYY-MM-DD', ics }`. Başarıda 2xx.
- Mail metni **sabit şablondur**; kullanıcıdan yalnızca `text` ve `openAt` gelir (açık röle olmasın). HTML'e kaçırarak ekle.
- `ics` istemciden gelir; sunucu eki olduğu gibi ekler (içeriği doğrula: tek `VEVENT`, boyut sınırı).
- Hiçbir şey saklanmaz: ne adres, ne mektup, ne günlük kaydında metin.
- Hız sınırı + bot koruması (ör. Turnstile) + adres başına günlük üst sınır.
- Gönderme servisi (Resend, Brevo vb.) ve gönderen alan adı (SPF/DKIM) gerekir; anahtar Vercel ortam değişkeninde durur, depoya girmez.
- `vercel.json` başlıklarında bağlantı kuralı gerekiyorsa güncellenir.

## Yayına almadan önce
- Gizlilik penceresi ve açılış bilgi penceresi güncellenmeli ("hiçbir şey sunucuya gönderilmez" artık yalnızca mail seçeneği kapalıyken doğru). Arayüzdeki "bizde saklanmaz" cümlesi sunucu gerçekten saklamadığında doğrudur.
- KVKK aydınlatma metni.
- Gerçek cihazda deneme: Gmail ve Apple Mail'de `.ics` "Takvime ekle" düğmesi.
