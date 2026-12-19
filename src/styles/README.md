# src/styles

Tasarım sistemi değişkenleri `tokens.css` içinde tanımlanır (renkler, boşluklar, tipografi); bileşenler bu değişkenleri kullanır, renk kodunu asla doğrudan koda gömmez. Bileşene özel stiller CSS Modules (`*.module.css`) olarak ilgili bileşenin yanında değil, gerektiğinde burada da paylaşılan ortak stiller olarak tutulabilir.

Detaylar için `docs/DESIGN.md`'ye bakılmalı.
