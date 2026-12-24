# Geleceğe mektup: mailto ile e-posta ve takvim hatırlatması

Durum: **mailto ile çalışır** (`src/engine/letterMail.js`). Sunucu, servis, alan adı ya da kütüphane yok; hiçbir veri sunucuya gitmez. (Formspree bırakıldı: ücretsiz pakette yazana otomatik yanıt yok, mektuplar yönetici hesabına düşüyordu.)

## Akış
1. Kullanıcı mektubu yazar, açılış gününü seçer, "Mektubu e-postama da gönder"i işaretler; kendi adresini yazar ve onay kutusunu işaretler.
2. "Mühürle ve gönder": mektup **önce cihaza mühürlenir** (`seal`), sonra `openMail` kullanıcının mail uygulamasını açar.
3. Gönder tuşuna kullanıcı basar. Mailin gerçekten gönderilip gönderilmediği **bilinemez**; arayüz yalnızca "Mail uygulaman açıldı; göndermeyi unutma." der.

## Bağlantı biçimi
`mailto:<adres>?subject=<konu>&body=<gövde>`; konu "Geleceğe mektubun", konu ve gövde `encodeURIComponent` ile kodlanır, satır sonu CRLF (`%0D%0A`). Gövde: mektup metni, boş satır, "Açılış tarihi: 15 Mart 2028[, 14:30]", "Bu mektubu açılış gününe kadar açma." Bağlantı gizli bir `<a>` tıklamasıyla açılır (`openMailto`).

## Uzun mektup
Tam bağlantı 1800 karakteri (`MAILTO_LIMIT`) aşarsa gövde "Mektubun panoya kopyalandı, buraya yapıştır." olur ve tam metin `navigator.clipboard.writeText` ile panoya kopyalanır. Kopyalama olmazsa mail açılmaz, durum `failed` olur ve hata gösterilir. Sınır, bazı mail uygulamalarının ve tarayıcıların uzun `mailto` bağlantılarını kesmesi yüzündendir.

## Durum ve gizlilik
- `letterStore.mailStatus` (`opened` | `failed`) ve `mailTo` (adres) yalnızca bellekte tutulur, **kayda yazılmaz**; pencere kapanınca silinir. Böylece cihazda adresin maskesi bile saklanmaz (`letter.mail` kaldırıldı).
- Mühürlenmiş ekranda "Tekrar aç" (aynı mailto'yu yeniden açar) ve "Mektubu panoya kopyala" (mail uygulaması olmayan cihazlar için) düğmeleri vardır.
- "Takvime ekle" (.ics) ve "Google Takvim" bağlantıları mail seçeneğinden bağımsızdır. Mail açıldıysa alarm metni "kendine gönderdiğin maili oku" der.

## Sınırlar
- Mail uygulaması tanımlı olmayan cihazlarda `mailto` hiçbir şey yapmayabilir; bu yüzden panoya kopyalama düğmesi vardır.
- Mail hemen gönderilir (kullanıcı basarsa); ileri tarihli gönderim yoktur, hatırlatmayı kullanıcının takvimi yapar.
