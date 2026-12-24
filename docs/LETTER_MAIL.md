# Geleceğe mektup: e-posta ve takvim hatırlatması

Durum: **Formspree ile bağlı** (`https://formspree.io/f/mbgypqvl`, `src/engine/letterMail.js`). Sunucu, alan adı ya da veritabanı yok; yeni kütüphane eklenmedi (düz `fetch`). Başka bir servis kullanmak için `VITE_LETTER_MAIL_URL` ortam değişkeni adresi geçersiz kılar.

## Akış
1. Kullanıcı mektubu yazar, açılış gününü seçer (hazır iki gün ya da kendi seçtiği: bugünden 10 yıla kadar, isteğe bağlı saatle; saatsiz seçimde en erken yarın), isterse "Mektubu e-postama da gönder"i işaretler (adres + açık rıza şart).
2. Mektup **önce cihaza** kaydedilir (mühürlenir). Sonra Formspree'ye `POST` edilir. Mail gitmezse mektup kaybolmaz; kullanıcıya söylenir.
3. Mektup kaydına adresin yalnızca maskesi yazılır (`a***@eposta.com`).
4. Mühürlenmiş ekranda "Takvime ekle" (.ics, tüm gün, 09:00 alarmlı) ve "Google Takvim" bağlantısı vardır; bunlar sunucusuz çalışır ve mail seçeneğinden bağımsızdır. Alarm: "Geleceğe mektubun var … gelen kutunda 'Geleceğe mektubun' konulu maili oku".

## Form yapısı
Yazma ekranı bir `<form>`dur (`onSubmit`, `noValidate`). Adlı alanlar: `message`, `openAt` (gizli; hazır gün ya da seçilen tarih), `customDate`, `sendByEmail`, `email`, `consent`, `_gotcha` (bot tuzağı). Gönderim `FormData` okunarak `fetch` ile yapılır.

## Gönderilen alanlar (JSON)
`email`, `message` (mektup), `openAt` (YYYY-MM-DD), `openTime` (HH:MM ya da boş), `_subject` ("Geleceğe mektubun"), `_gotcha` (boş bot tuzağı).

## Önemli sınırlar (Formspree'nin doğası)
- **Formspree formu gönderimleri *form sahibine* (yönetici hesabı) iletir.** Yazanın kendi adresine mail gitmesi için Formspree panelinde **Autoresponse** (otomatik yanıt) açık olmalı; bu özelliğin hangi pakette olduğu doğrulanmadı. Açık değilse kullanıcıya mail gitmez, yalnızca sana düşer.
- Mektuplar Formspree'de ve yönetici gelen kutusunda **saklanır ve okunabilir**. Gizlilik penceresi ve rıza metni bunu açıkça söyler; "bizde saklanmaz" denmez.
- Formspree ileri tarihli gönderim yapmaz: mail **hemen** gider, hatırlatmayı kullanıcının takvimi yapar.
- `.ics` eki Formspree ile gönderilmez (dosya eki ücretli/çok parçalı gönderim ister); bunun yerine takvim düğmeleri uygulamadadır. Otomatik yanıt metninde açılış tarihi ve "maili oku" notu Formspree panelinde yazılmalıdır.
- Gönderim sayısı ve bot koruması Formspree paketinin sınırlarına bağlıdır; panelden reCAPTCHA/Honeypot ayarları kontrol edilmeli.

## Yayına almadan önce
- Formspree panelinde: Autoresponse'u aç, metnini yaz ("Geleceğe mektubun var… açılış gününde bu maili oku"), kendi adresine gerçek bir deneme yap (Gmail ve Apple Mail).
- KVKK aydınlatma metni (yönetici, mektupları görebildiği için).
