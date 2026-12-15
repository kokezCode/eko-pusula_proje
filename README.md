# 🧭 Eko Pusula ile Sürdürülebilir Turizm 

**Eko Pusula**, **Turizm ve Çevre** dersi kapsamında geliştirilen fiziksel sürdürülebilir turizm maketini dijital ortamla birleştiren, **QR kod tabanlı ve mobil uyumlu (responsive)** bir web uygulamasıdır.

🔗 **Canlı Demo:** [https://kullaniciadin.github.io/eko-pusula/](https://kullaniciadin.github.io/eko-pusula/)

---

## 🎯 Projenin Amacı

Maket üzerindeki farklı turizm duraklarına yerleştirilen QR kodlar okutulduğunda ziyaretçilere;
- Bulundukları alanın çevresel etkilerini azaltmaya yönelik **motivasyon ve farkındalık mesajları**,
- Korunan doğal ve kültürel kaynaklara dair **somut kazanımlar**,
- İlgili **BM Sürdürülebilir Kalkınma Amaçları (SDG)**

tek ekran üzerinden sade ve anlaşılır bir arayüzle sunulur.

---

## 🗺️ Rotadaki Duraklar

1. **Eko-Turizm (Kamp Alanı):** Doğal habitata zarar vermeyen, sıfır atık odaklı konaklama deneyimi.
2. **Kıyı Turizmi:** Yükseltilmiş ahşap yürüyüş yolları ile kumul ve deniz ekosisteminin korunması.
3. **Kültürel Turizm:** Antik kent ve tarihi miras alanlarında kontrollü, koruma odaklı ziyaret rotası.
4. **Macera Turizmi:** Karbon salımı sıfır, işaretli parkur ve zipline deneyimi.
5. **Yenilenebilir Enerji:** Su değirmeni ve rüzgar türbinleri ile temiz enerji üretimi.
6. **Sürdürülebilir Otel:** Kompost alanı, ekolojik tarım bahçesi ve atık su arıtma döngüsü.

---

## 🛠️ Kullanılan Teknolojiler

- **HTML5 & CSS3:** Semantik sayfa yapısı ve doğa dostu özel tema değişkenleri.
- **Bootstrap 5:** Mobil öncelikli, yan yana kart yerleşimi ve responsive ızgara sistemi.
- **Vanilla JavaScript (ES6+):** URL parametreleri (`?durak=...`) ile dinamik içerik yükleme.
- **QRCode.js:** Her durak bağlantısı için tarayıcı tabanlı otomatik QR kod üretimi.

---

## 👥 Geliştiriciler
Bu proje Eko Pusula çalışma grubu tarafından Kırklareli Üniversitesi Turizm ve Çevre dersi proje çalışması olarak hazırlanmıştır.

---

## 📁 Proje Yapısı

```text
eko-pusula/
├── index.html      # Ana sayfa şablonu ve QR üretici arayüzü
├── style.css       # Özel çevreci tema ve mobil/masaüstü düzen stilleri
├── script.js       # Durak verileri, URL yönlendirme ve dinamik QR üretimi
└── images/         # Duraklara ait görsel varlıklar


