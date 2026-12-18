// Turizm Durağının Verileri 
const DURAKLAR = {
  "eko-turizm": {
    baslik: "Eko-Turizm (Kamp Alanı)",
    gorsel: "images/eco_tourism.jpeg",
    motivasyon:
      "Doğanın kucağına iz bırakmadan adım attığın için teşekkür ederiz! Beton yapılar yerine gökyüzünü, yapay ışıklar yerine yıldızları seçerek doğayla uyumlu bir mola verdin ve çevre tahribatını azalttın.",
    etkiler: [
      "Kalıcı yapı ve betonlaşma baskısı önlenerek doğal habitat korundu.",
      "Tek kullanımlık plastikler yerine yeniden kullanılabilir kamp ekipmanlarıyla atık sıfırlandı.",
      "Güneş enerjili aydınlatmalarla fosil yakıt tüketimi engellendi."
    ],
    sdg: [
      "Amaç 12: Sorumlu Üretim ve Tüketim",
      "Amaç 15: Karasal Yaşam"
    ]
  },

  "kiyi-turizmi": {
    baslik: "Kıyı Turizmi (Korunan Sahil)",
    gorsel: "images/coastal_tourism.jpeg",
    motivasyon:
      "Denizin ve kıyının ritmine saygı duyduğun için teşekkür ederiz! Ahşap yürüyüş yollarını kullanarak kumulları ve deniz canlılarının yuvalarını korudun; arkanda atık bırakmayarak mavi ekosisteme nefes oldun.",
    etkiler: [
      "Yükseltilmiş ahşap yollar sayesinde kıyı bitki örtüsü ve kumullar ezilmekten kurtarıldı.",
      "Sıfır atık duyarlılığıyla denizlerin plastik ve mikroplastik kirliliği önlendi.",
      "Engelli dostu ahşap yürüyüş yollarıyla herkesin kıyıya eşit ve güvenli erişimi sağlandı.",
      "Kürek ve kano gibi motorsuz aktivitelerle su altı gürültüsü ve yakıt kirliliği engellendi."
    ],
    sdg: [
      "Amaç 10: Eşitsizliklerin Azaltılması"
      "Amaç 14: Sudaki Yaşam",
      "Amaç 12: Sorumlu Üretim ve Tüketim"
    ]
  },

  "kulturel-turizm": {
    baslik: "Kültürel Turizm (Antik Kent & Miras)",
    gorsel: "images/cultural_tourism.jpeg",
    motivasyon:
      "Tarihi mirasımıza ve yerel kültüre saygıyla yaklaştığın için teşekkür ederiz! Koruma sınırlarına uyarak geçmişin izlerini gelecek nesillere aktarmaya katkı sağladın.",
    etkiler: [
      "Belirlenen gezi rotaları sayesinde antik taş dokusu ve tarihi kalıntılar aşınmadan korundu.",
      "Uzak taşımacılık yerine yerel ürünler tercih edilerek karbon ayak izi düşürüldü.",
      "Engelli dostu ahşap yürüyüş yollarıyla herkesin eşit ve güvenli erişimi sağlandı.",
      "Kültürel miras bilinciyle sürdürülebilir topluluk kalkınması desteklendi."
    ],
    sdg: [
      "Amaç 10: Eşitsizliklerin Azaltılması",
      "Amaç 11: Sürdürülebilir Şehirler ve Topluluklar"

    ]
  },

  "macera-turizmi": {
    baslik: "Macera Turizmi (Doğa Parkuru & Zipline)",
    gorsel: "images/adventure_tourism.jpeg",
    motivasyon:
      "Doğanın kurallarına uyarak heyecanı deneyimlediğin için teşekkür ederiz! İşaretli patikalardan sapmayarak yaban hayatını korudun ve motorlu araçlar yerine kendi enerjinle keşfederek karbon salımını sıfırda tuttun.",
    etkiler: [
      "Asma köprü ve işaretli patikalar kullanılarak toprak sıkışması ve erozyon önlendi.",
      "Motorlu arazi araçları yerine yürüyüş ve zipline ile hava ve gürültü kirliliği engellendi.",
      "Engelsiz köprü ve yürüyüş yollarıyla doğa deneyimine eşit katılım desteklendi.",
      "Yaban hayatının doğal yaşam koridorlarına zarar verilmeden doğa gözlemi yapıldı."
    ],
    sdg: [
      "Amaç 10: Eşitsizliklerin Azaltılması"
      "Amaç 15: Karasal Yaşam",
      "Amaç 3: Sağlık ve Kaliteli Yaşam"
    ]
  },

  "yenilenebilir-enerji": {
    baslik: "Yenilenebilir Enerji (Değirmen & Rüzgar Türbinleri)",
    gorsel: "images/renewable_energy.jpeg",
    motivasyon:
      "Doğanın tükenmeyen gücünü keşfettiğin için teşekkür ederiz! Suyun akışından ve rüzgarın enerjisinden elde edilen temiz elektrikle fosil yakıtlara alternatif sürdürülebilir bir geleceğe tanıklık ettin.",
    etkiler: [
      "Su değirmeni ve rüzgar türbinleriyle sıfır karbon salınımlı temiz enerji üretimi sağlandı.",
      "Akarsu ekosistemine zarar vermeyen doğa dostu enerji dönüşümü desteklendi.",
      "Fosil yakıt bağımlılığı azaltılarak iklim değişikliğiyle mücadeleye katkı sunuldu."
    ],
    sdg: [
      "Amaç 7: Erişilebilir ve Temiz Enerji",
      
    ]
  },

  "surdurulebilir-otel": {
    baslik: "Sürdürülebilir Otel (Kompost & Atık Su Arıtma)",
    gorsel: "images/sustainable_hotel.jpeg",
    motivasyon:
      "Döngüsel ve doğa dostu bir konaklama modelini incelediğin için teşekkür ederiz! Organik atıkların kompostla toprağa döndüğü, atık suların bitkisel arıtmayla kazanıldığı sıfır atık bir ekosisteme ortak oldun.",
    etkiler: [
      "Kompost Alanı: Mutfak ve bahçe atıkları doğal gübreye dönüştürülerek çöp yükü sıfırlandı.",
      "Ekim Alanı: Otel bahçesinde üretilen gıdalarla nakliye kaynaklı karbon salımı azaltıldı.",
      "Atık Su Arıtma: Atık sular arıtılarak sulamada yeniden kullanıldı."
    ],
    sdg: [
      "Amaç 12: Sorumlu Üretim ve Tüketim",
      "Amaç 6: Temiz Su ve Sanitasyon",
      "Amaç 11: Sürdürülebilir Şehirler ve Topluluklar"
    ]
  }
};

// Sayfa yüklendiğinde çalışacak ana akış
document.addEventListener("DOMContentLoaded", () => {
  // Adres çubuğundaki '?durak=' değerini okur (Boşsa 'eko-turizm' açılır)
  const params = new URLSearchParams(window.location.search);
  const secilenAnahtar = params.get("durak");
  const aktifAnahtar = DURAKLAR[secilenAnahtar] ? secilenAnahtar : "eko-turizm";

  duragiGoster(aktifAnahtar);
  altMenuyuOlustur(aktifAnahtar);
  qrPaneliniHazirla();
});

// Seçilen durağın bilgilerini HTML'deki ilgili alanlara yazar
function duragiGoster(anahtar) {
  const veri = DURAKLAR[anahtar];

  document.getElementById("durak-baslik").textContent = veri.baslik;

  const gorselEl = document.getElementById("durak-gorsel");
  gorselEl.src = veri.gorsel;
  gorselEl.alt = veri.baslik;

  document.getElementById("durak-motivasyon").textContent = veri.motivasyon;

  // Kazanım maddelerini listeye dönüştürür
  const etkiListesi = document.getElementById("durak-etkiler");
  etkiListesi.innerHTML = veri.etkiler
    .map((madde) => `<li>${madde}</li>`)
    .join("");

  // SDG amaçlarını rozet (pill) olarak ekler
  const sdgAlani = document.getElementById("durak-sdg");
  sdgAlani.innerHTML = veri.sdg
    .map((amac) => `<span class="sdg-pill">${amac}</span>`)
    .join("");
}

// Alt kısımdaki duraklar arası hızlı geçiş butonlarını oluşturur
function altMenuyuOlustur(aktifAnahtar) {
  const menu = document.getElementById("durak-menu");

  Object.entries(DURAKLAR).forEach(([anahtar, veri]) => {
    const link = document.createElement("a");
    link.href = `?durak=${anahtar}`;
    link.className = `durak-btn ${anahtar === aktifAnahtar ? "aktif" : ""}`;
    link.textContent = veri.baslik.split(" (")[0];
    menu.appendChild(link);
  });
}

// durak için otomatik QR kod üretir
function qrPaneliniHazirla() {
  const toggleBtn = document.getElementById("qr-toggle-btn");
  const qrPanel = document.getElementById("qr-panel");
  const qrListesi = document.getElementById("qr-listesi");
  let olusturuldu = false;

  toggleBtn.addEventListener("click", () => {
    qrPanel.classList.toggle("d-none");

    // Sadece ilk tıklamada QR kodları üretir (tekrar basınca çoğaltmaz)
    if (!olusturuldu) {
      const temelUrl = window.location.origin + window.location.pathname;

      Object.entries(DURAKLAR).forEach(([anahtar, veri]) => {
        const tamLink = `${temelUrl}?durak=${anahtar}`;

        const kolon = document.createElement("div");
        kolon.className = "col-6 col-sm-4 text-center";
        kolon.innerHTML = `
          <div class="p-2 border rounded bg-light">
            <div id="qr-${anahtar}" class="d-flex justify-content-center mb-2"></div>
            <div class="small fw-semibold text-eco-dark">${veri.baslik.split(" (")[0]}</div>
          </div>
        `;
        qrListesi.appendChild(kolon);

        new QRCode(document.getElementById(`qr-${anahtar}`), {
          text: tamLink,
          width: 110,
          height: 110
        });
      });

      olusturuldu = true;
    }
  });
}
