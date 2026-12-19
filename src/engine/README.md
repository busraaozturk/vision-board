# src/engine

React'ten tamamen bağımsız, saf JavaScript fonksiyonlar: dokunma/fare hareketleri (gestures), hizalama ve yapışma (snap), tek dokunuşla düzenleme (arrange: dağınık kolaj/ızgara/merkez odaklı), dışa aktarma için canvas'a yeniden çizim (export) ve Web Audio ile üretilen sesler (sounds). Bu dosyalar React import etmez, böylece kolayca birim test edilebilir (`tests/unit`).

Dışa aktarma bir ekran görüntüsü değildir; seçim çerçeveleri, tutamaçlar ve boş fotoğraf yerleri burada çizilmez.
