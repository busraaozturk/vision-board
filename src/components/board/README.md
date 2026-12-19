# src/components/board

Panonun kendisi ve üzerindeki ögeler: fotoğraf, metin, süs ve fotoğraf yeri bileşenleri, seçim tutamaçları, hizalama çizgileri ve kilit ekranı kılavuzu. Koordinatlar yüzdeliktir (`x`, `y`, `w` pano boyutuna göre); hareket sırasında `ref` üzerinden doğrudan DOM stiline uygulanır, React durumu hareket bitene kadar güncellenmez.

Bu bileşenler veriyi yalnızca `boardStore`'dan okur.
