# src/store

Panonun tek doğruluk kaynağı olan Zustand store'u (`boardStore`) burada yaşar: pano durumu (`S`), seçili öge, yakınlaştırma gibi UI durumu ve IndexedDB ile senkronizasyon. Kendi küçük geçmiş (undo/redo, 80 adım) katmanı da buraya ait; sürükleme/döndürme/ölçekleme gibi hareketler sırasında store GÜNCELLENMEZ, yalnızca hareket bitince tek kayıt düşülür.

Bileşenler pano verisini her zaman buradan okur, asla kendi kopyasını tutmaz.
