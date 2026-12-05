/* =========================================================
   ELARA - İÇERİK VERİLERİ (elara-veri.js)

   Sitedeki ürünler, slider ve duyurular bu dosyada tutulur.
   Sayfalar içeriği buradan okuyup ekrana basar (elara.js).

   Neden böyle yaptık?
   - Aynı içerik birden çok sayfada kullanılıyor (örneğin
     duyurular hem ana sayfada hem Duyurular sayfasında).
     Tek bir yerde tutunca bir değişiklik her yere yansır.
   - Admin panelindeki formlar, buradaki alanların birebir
     karşılığıdır. Gerçek bir sistemde admin paneli bu verileri
     bir veritabanına kaydeder; sunucu kodu yazmadığımız için
     veriyi bu dosyada tutuyoruz.
   ========================================================= */


/* ---------------------------------------------------------
   ÜRÜNLER
   kategori: giyim | dis-giyim | canta | ayakkabi
   grup:     ana sayfadaki filtre için
             "new-arrivals" = Yeni Gelenler, "hot-sales" = İndirimdekiler
   vitrin:   true ise ana sayfada da gösterilir
   --------------------------------------------------------- */
var ELARA_KATEGORILER = {
    "giyim": "Giyim",
    "dis-giyim": "Dış Giyim",
    "canta": "Çanta",
    "ayakkabi": "Ayakkabı"
};

var ELARA_URUNLER = [    {
        id: 1,
        ad: "Haki Kuşaklı Yün Kaban",
        kategori: "dis-giyim",
        fiyat: 4299.90,
        eskiFiyat: null,
        etiket: "Yeni",
        grup: "new-arrivals",
        vitrin: true,
        puan: 5,
        gorseller: ["img/urunler/haki-kaban.jpg", "img/urunler/haki-kaban-detay.jpg"],
        aciklama: "Yün karışımlı kumaşı ve oversize kesimiyle kışın en şık katmanı. Kuşağıyla belden bağlanarak silüeti tamamlar, geniş yakası rüzgâra karşı korur.",
        ozellikler: {
            "Kumaş": "%60 Yün, %40 Polyester",
            "Renk": "Haki",
            "Bedenler": "XS, S, M, L",
            "Bakım": "Kuru temizleme"
        }
    },
    {
        id: 2,
        ad: "Bej Dik Yaka Kaban",
        kategori: "dis-giyim",
        fiyat: 3999.90,
        eskiFiyat: 4799.90,
        etiket: "İndirim",
        grup: "hot-sales",
        vitrin: true,
        puan: 5,
        gorseller: ["img/urunler/bej-kaban.jpg", "img/urunler/bej-kaban-detay.jpg"],
        aciklama: "Dik yakası ve düğmeli kapanışıyla minimal ve zamansız bir kaban. Kısa boyu sayesinde pantolon ve eteklerle kolayca kombinlenir.",
        ozellikler: {
            "Kumaş": "%50 Yün, %50 Polyester",
            "Renk": "Bej",
            "Bedenler": "S, M, L",
            "Bakım": "Kuru temizleme"
        }
    },
    {
        id: 3,
        ad: "Kürk Detaylı Bomber Ceket",
        kategori: "dis-giyim",
        fiyat: 3499.90,
        eskiFiyat: null,
        etiket: null,
        grup: "new-arrivals",
        vitrin: false,
        puan: 4,
        gorseller: ["img/urunler/kurklu-ceket.jpg", "img/urunler/kurklu-ceket-detay.jpg"],
        aciklama: "Suni kürk astarlı ve yakalı bomber ceket. Su itici dış yüzeyiyle soğuk ve yağmurlu günlerde hem sıcak tutar hem tarz katar.",
        ozellikler: {
            "Kumaş": "%100 Polyester, suni kürk astar",
            "Renk": "Camel",
            "Bedenler": "S, M, L, XL",
            "Bakım": "30°C'de hassas yıkama"
        }
    },
    {
        id: 4,
        ad: "Krem Şişme Ceket",
        kategori: "dis-giyim",
        fiyat: 2799.90,
        eskiFiyat: 3299.90,
        etiket: "İndirim",
        grup: "hot-sales",
        vitrin: false,
        puan: 4,
        gorseller: ["img/urunler/krem-ceket.jpg", "img/urunler/krem-ceket-detay.jpg"],
        aciklama: "Hafif dolgulu, gömlek yakalı kısa şişme ceket. Krem rengi ve yumuşak dokusuyla kış kombinlerine aydınlık bir dokunuş.",
        ozellikler: {
            "Kumaş": "%100 Naylon, elyaf dolgu",
            "Renk": "Krem",
            "Bedenler": "XS, S, M, L",
            "Bakım": "30°C'de yıkama"
        }
    },
    {
        id: 5,
        ad: "Bağlamalı Triko Elbise",
        kategori: "giyim",
        fiyat: 1899.90,
        eskiFiyat: null,
        etiket: "Yeni",
        grup: "new-arrivals",
        vitrin: true,
        puan: 5,
        gorseller: ["img/urunler/kahve-elbise.jpg", "img/urunler/kahve-elbise-detay.jpg"],
        aciklama: "Boğazlı yakası, ispanyol kolları ve yandan bağlamalı detayıyla zarif bir triko elbise. Davetlerde de günlük hayatta da şık.",
        ozellikler: {
            "Kumaş": "%70 Viskon, %30 Polyamid",
            "Renk": "Kahve",
            "Bedenler": "XS, S, M, L",
            "Bakım": "30°C'de hassas yıkama"
        }
    },
    {
        id: 6,
        ad: "Mini Kot Etek",
        kategori: "giyim",
        fiyat: 899.90,
        eskiFiyat: null,
        etiket: null,
        grup: "new-arrivals",
        vitrin: false,
        puan: 4,
        gorseller: ["img/urunler/kot-etek.jpg", "img/urunler/kot-etek-detay.jpg"],
        aciklama: "Açık yıkamalı, yüksek belli mini kot etek. Kazak ve botlarla kışın, tişört ve sneaker ile yazın kullanılabilir.",
        ozellikler: {
            "Kumaş": "%100 Pamuk Denim",
            "Renk": "Açık Mavi",
            "Bedenler": "34 - 42",
            "Bakım": "30°C'de ters yıkama"
        }
    },
    {
        id: 7,
        ad: "Açık Mavi Bol Paça Jean",
        kategori: "giyim",
        fiyat: 1299.90,
        eskiFiyat: 1599.90,
        etiket: "İndirim",
        grup: "hot-sales",
        vitrin: true,
        puan: 4,
        gorseller: ["img/urunler/kot-pantolon.jpg", "img/urunler/kot-pantolon-detay.jpg"],
        aciklama: "Düşük bel, bol paça kesimli rahat jean. Vintage yıkamasıyla her kombine uyumlu, günlük kullanımın vazgeçilmezi.",
        ozellikler: {
            "Kumaş": "%100 Pamuk Denim",
            "Renk": "Açık Mavi",
            "Bedenler": "34 - 42",
            "Bakım": "30°C'de ters yıkama"
        }
    },
    {
        id: 8,
        ad: "Bej Pileli Kumaş Pantolon",
        kategori: "giyim",
        fiyat: 1199.90,
        eskiFiyat: null,
        etiket: null,
        grup: "new-arrivals",
        vitrin: false,
        puan: 5,
        gorseller: ["img/urunler/bej-pantolon.jpg", "img/urunler/bej-pantolon-detay.jpg"],
        aciklama: "Yüksek bel, önden pileli ve geniş paça kumaş pantolon. Ofiste ceketle, hafta sonu kazakla şık bir görünüm sunar.",
        ozellikler: {
            "Kumaş": "%65 Polyester, %35 Viskon",
            "Renk": "Bej",
            "Bedenler": "34 - 42",
            "Bakım": "30°C'de yıkama, ılık ütü"
        }
    },
    {
        id: 9,
        ad: "Krem Örme Hırka",
        kategori: "giyim",
        fiyat: 1099.90,
        eskiFiyat: null,
        etiket: "Yeni",
        grup: "new-arrivals",
        vitrin: true,
        puan: 5,
        gorseller: ["img/urunler/krem-hirka.jpg", "img/urunler/krem-hirka-detay.jpg"],
        aciklama: "Yumuşak dokulu, ince düğmeli ve vücuda oturan örme hırka. Tek başına ya da elbiselerin üzerine katman olarak giyilebilir.",
        ozellikler: {
            "Kumaş": "%60 Pamuk, %40 Akrilik",
            "Renk": "Krem",
            "Bedenler": "S, M, L",
            "Bakım": "30°C'de yıkama, sererek kurutun"
        }
    },
    {
        id: 10,
        ad: "Haki Şal Yaka Kazak",
        kategori: "giyim",
        fiyat: 1399.90,
        eskiFiyat: 1699.90,
        etiket: "İndirim",
        grup: "hot-sales",
        vitrin: false,
        puan: 4,
        gorseller: ["img/urunler/haki-kazak.jpg", "img/urunler/haki-kazak-detay.jpg"],
        aciklama: "Omuzdan dökülen şal yaka detayıyla sıra dışı bir triko kazak. Haki rengi kış gardırobuna doğal bir sıcaklık katar.",
        ozellikler: {
            "Kumaş": "%50 Yün, %50 Akrilik",
            "Renk": "Haki",
            "Bedenler": "S, M, L",
            "Bakım": "Elde yıkama"
        }
    },
    {
        id: 11,
        ad: "Bordo Deri Hobo Çanta",
        kategori: "canta",
        fiyat: 2499.90,
        eskiFiyat: null,
        etiket: "Yeni",
        grup: "new-arrivals",
        vitrin: true,
        puan: 5,
        gorseller: ["img/urunler/bordo-canta.jpg", "img/urunler/bordo-canta-detay.jpg"],
        aciklama: "Yumuşak deri dokusu ve yarım ay formuyla sezonun öne çıkan çantası. Geniş iç hacmiyle günlük ihtiyaçlarınızı rahatça taşır.",
        ozellikler: {
            "Malzeme": "Hakiki Deri",
            "Renk": "Bordo",
            "Ölçüler": "38 x 28 x 10 cm",
            "Bakım": "Deri bakım kremi ile silin"
        }
    },
    {
        id: 12,
        ad: "Kahve Süet Omuz Çantası",
        kategori: "canta",
        fiyat: 2199.90,
        eskiFiyat: null,
        etiket: null,
        grup: "new-arrivals",
        vitrin: false,
        puan: 4,
        gorseller: ["img/urunler/kahve-omuz-canta.jpg", "img/urunler/kahve-omuz-canta-detay.jpg"],
        aciklama: "Süet görünümlü yüzeyi ve altın renkli tokasıyla şık bir omuz çantası. Ayarlanabilir sapıyla gün boyu konforlu kullanım.",
        ozellikler: {
            "Malzeme": "Süet görünümlü suni deri",
            "Renk": "Kahve",
            "Ölçüler": "30 x 22 x 9 cm",
            "Bakım": "Kuru fırça ile temizleyin"
        }
    },
    {
        id: 13,
        ad: "Süet Tote Çanta",
        kategori: "canta",
        fiyat: 1699.90,
        eskiFiyat: 1999.90,
        etiket: "İndirim",
        grup: "hot-sales",
        vitrin: false,
        puan: 4,
        gorseller: ["img/urunler/suet-tote-canta.jpg", "img/urunler/suet-tote-canta-detay.jpg"],
        aciklama: "Geniş ve yapılandırılmış formuyla laptop ve belgeleri rahatça taşıyabileceğiniz süet tote çanta. İş ve okul için ideal.",
        ozellikler: {
            "Malzeme": "Süet",
            "Renk": "Koyu Kahve",
            "Ölçüler": "40 x 26 x 14 cm",
            "Bakım": "Kuru fırça ile temizleyin"
        }
    },
    {
        id: 14,
        ad: "Yeşil Kroko Omuz Çantası",
        kategori: "canta",
        fiyat: 1899.90,
        eskiFiyat: null,
        etiket: null,
        grup: "new-arrivals",
        vitrin: false,
        puan: 5,
        gorseller: ["img/urunler/yesil-kroko-canta.jpg", "img/urunler/yesil-kroko-canta-detay.jpg"],
        aciklama: "Kroko desenli yüzeyi ve heykelsi altın tokasıyla dikkat çeken bir omuz çantası. Sade kombinleri tek başına öne çıkarır.",
        ozellikler: {
            "Malzeme": "Kroko desenli suni deri",
            "Renk": "Haki Yeşil",
            "Ölçüler": "28 x 18 x 8 cm",
            "Bakım": "Nemli bezle silin"
        }
    },
    {
        id: 15,
        ad: "Süet Körüklü Çizme",
        kategori: "ayakkabi",
        fiyat: 3299.90,
        eskiFiyat: null,
        etiket: "Yeni",
        grup: "new-arrivals",
        vitrin: true,
        puan: 5,
        gorseller: ["img/urunler/suet-cizme.jpg", "img/urunler/suet-cizme-detay.jpg"],
        aciklama: "Diz altı boyu, körüklü konçu ve ince topuğuyla zarif bir süet çizme. Elbise ve eteklerle kış şıklığının tamamlayıcısı.",
        ozellikler: {
            "Malzeme": "Süet",
            "Renk": "Koyu Kahve",
            "Numaralar": "36 - 40",
            "Topuk": "9 cm"
        }
    },
    {
        id: 16,
        ad: "Deri Topuklu Bot",
        kategori: "ayakkabi",
        fiyat: 2699.90,
        eskiFiyat: null,
        etiket: null,
        grup: "new-arrivals",
        vitrin: false,
        puan: 4,
        gorseller: ["img/urunler/bordo-bot.jpg", "img/urunler/bordo-bot-detay.jpg"],
        aciklama: "Sivri burunlu, kalın topuklu deri bilek botu. Pantolon ve jean ile her gün rahatça giyilebilecek klasik bir model.",
        ozellikler: {
            "Malzeme": "Hakiki Deri",
            "Renk": "Bordo",
            "Numaralar": "36 - 41",
            "Topuk": "7 cm"
        }
    },
    {
        id: 19,
        ad: "Kahverengi Kruvaze Triko Bluz",
        kategori: "giyim",
        fiyat: 1299.90,
        eskiFiyat: null,
        etiket: "Yeni",
        grup: "new-arrivals",
        vitrin: true,
        puan: 5,
        gorseller: ["img/urunler/kahve-kruvaze-bluz.jpg", "img/urunler/kahve-kruvaze-bluz-detay.jpg"],
        aciklama: "Kruvaze yakası ve belde toplanan drapesiyle vücudu saran yumuşak triko bluz. Balon kollarıyla hem rahat hem şık.",
        ozellikler: {
            "Kumaş": "%70 Viskon, %30 Poliamid",
            "Renk": "Kahverengi",
            "Bedenler": "XS, S, M, L",
            "Bakım": "30°C'de hassas yıkama"
        }
    },
    {
        id: 21,
        ad: "Bej Katlamalı Süet Çizme",
        kategori: "ayakkabi",
        fiyat: 3599.90,
        eskiFiyat: 4299.90,
        etiket: "İndirim",
        grup: "hot-sales",
        vitrin: false,
        puan: 4,
        gorseller: ["img/urunler/bej-katlamali-cizme.jpg", "img/urunler/bej-katlamali-cizme-detay.jpg"],
        aciklama: "Katlanmış geniş süet konçu ve deri burun detayıyla sezonun dikkat çeken modeli. Etek ve elbiselerle mükemmel uyum sağlar.",
        ozellikler: {
            "Malzeme": "Süet, deri burun",
            "Renk": "Bej",
            "Numaralar": "36 - 40",
            "Topuk": "7 cm"
        }
    },
    {
        id: 23,
        ad: "Antrasit Cepli İspanyol Paça Pantolon",
        kategori: "giyim",
        fiyat: 1599.90,
        eskiFiyat: null,
        etiket: null,
        grup: "new-arrivals",
        vitrin: false,
        puan: 5,
        gorseller: ["img/urunler/antrasit-ispanyol-pantolon.jpg", "img/urunler/antrasit-ispanyol-pantolon-detay.jpg"],
        aciklama: "Yüksek bel, önde iki kare cep ve geniş İspanyol paçası. 70'ler esintili, bacak boyunu uzun gösteren bir kesim.",
        ozellikler: {
            "Kumaş": "%98 Pamuk, %2 Elastan",
            "Renk": "Antrasit",
            "Bedenler": "34, 36, 38, 40",
            "Bakım": "30°C'de yıkama"
        }
    },
    {
        id: 24,
        ad: "Gri Tokalı Çizgili Bol Pantolon",
        kategori: "giyim",
        fiyat: 1799.90,
        eskiFiyat: 2199.90,
        etiket: "İndirim",
        grup: "hot-sales",
        vitrin: true,
        puan: 5,
        gorseller: ["img/urunler/gri-cizgili-pantolon.jpg", "img/urunler/gri-cizgili-pantolon-detay.jpg"],
        aciklama: "İnce çizgili kumaşı, belindeki çift toka detayı ve bol paçasıyla ofisten akşama uzanan şık bir pantolon.",
        ozellikler: {
            "Kumaş": "%65 Polyester, %35 Viskon",
            "Renk": "Gri",
            "Bedenler": "XS, S, M, L",
            "Bakım": "Kuru temizleme önerilir"
        }
    },
    {
        id: 25,
        ad: "Ekru Yüksek Bel Flare Pantolon",
        kategori: "giyim",
        fiyat: 899.90,
        eskiFiyat: null,
        etiket: null,
        grup: "new-arrivals",
        vitrin: false,
        puan: 4,
        gorseller: ["img/urunler/ekru-flare-pantolon.jpg", "img/urunler/ekru-flare-pantolon-detay.jpg"],
        aciklama: "Esnek dikişsiz kumaşı ve yüksek beliyle gün boyu rahatlık. Flare paçası spor ve şık kombinlere uyum sağlar.",
        ozellikler: {
            "Kumaş": "%92 Poliamid, %8 Elastan",
            "Renk": "Ekru",
            "Bedenler": "XS, S, M, L",
            "Bakım": "30°C'de yıkama"
        }
    },
    {
        id: 26,
        ad: "Koyu Mavi Flare Jean",
        kategori: "giyim",
        fiyat: 1399.90,
        eskiFiyat: 1699.90,
        etiket: "İndirim",
        grup: "hot-sales",
        vitrin: false,
        puan: 5,
        gorseller: ["img/urunler/lacivert-flare-jean.jpg", "img/urunler/lacivert-flare-jean-detay.jpg"],
        aciklama: "Kontrast dikişli, yüksek belli koyu mavi jean. İspanyol paçası her ayakkabıyla dengeli bir silüet oluşturur.",
        ozellikler: {
            "Kumaş": "%99 Pamuk, %1 Elastan",
            "Renk": "Koyu Mavi",
            "Bedenler": "34, 36, 38, 40",
            "Bakım": "Ters çevirerek 30°C'de yıkama"
        }
    },
    {
        id: 27,
        ad: "Bordo Asimetrik Yaka Mini Elbise",
        kategori: "giyim",
        fiyat: 2199.90,
        eskiFiyat: null,
        etiket: "Yeni",
        grup: "new-arrivals",
        vitrin: true,
        puan: 5,
        gorseller: ["img/urunler/bordo-asimetrik-elbise.jpg", "img/urunler/bordo-asimetrik-elbise-detay.jpg"],
        aciklama: "Asimetrik omuz yakası ve hacimli kollarıyla davetlerin yıldızı. Belden oturan kesimiyle zarif bir mini elbise.",
        ozellikler: {
            "Kumaş": "%100 Yün karışımı",
            "Renk": "Bordo",
            "Bedenler": "XS, S, M",
            "Bakım": "Kuru temizleme"
        }
    },
    {
        id: 28,
        ad: "Gül Kurusu Deri Omuz Çantası",
        kategori: "canta",
        fiyat: 3899.90,
        eskiFiyat: null,
        etiket: null,
        grup: "new-arrivals",
        vitrin: false,
        puan: 5,
        gorseller: ["img/urunler/gul-deri-canta.jpg", "img/urunler/gul-deri-canta-detay.jpg"],
        aciklama: "Yumuşak deri gövdesi, büzgülü yanları ve tokalı askılarıyla romantik bir omuz çantası. Günlük ihtiyaçlara geniş iç hacim.",
        ozellikler: {
            "Malzeme": "Hakiki deri",
            "Renk": "Gül Kurusu",
            "Ölçüler": "34 x 18 x 12 cm",
            "Kapanış": "Fermuar"
        }
    },
    {
        id: 29,
        ad: "Siyah Kemer Detaylı Omuz Çantası",
        kategori: "canta",
        fiyat: 3499.90,
        eskiFiyat: null,
        etiket: "Yeni",
        grup: "new-arrivals",
        vitrin: false,
        puan: 5,
        gorseller: ["img/urunler/siyah-kemerli-canta.jpg", "img/urunler/siyah-kemerli-canta-detay.jpg"],
        aciklama: "Gövdeyi saran kemer ve metal toka detayıyla heykelsi bir tasarım. Siyah deri, her kombine güçlü bir son dokunuş katar.",
        ozellikler: {
            "Malzeme": "Deri",
            "Renk": "Siyah",
            "Ölçüler": "28 x 20 x 10 cm",
            "Kapanış": "Mıknatıs"
        }
    },
    {
        id: 30,
        ad: "Kahverengi Tokalı Baget Çanta",
        kategori: "canta",
        fiyat: 2799.90,
        eskiFiyat: 3299.90,
        etiket: "İndirim",
        grup: "hot-sales",
        vitrin: false,
        puan: 4,
        gorseller: ["img/urunler/kahve-baget-canta.jpg", "img/urunler/kahve-baget-canta-detay.jpg"],
        aciklama: "Altın renkli toka kapanışı ve yıpranmış deri görünümüyle vintage ruhlu bir baget çanta. Koltuk altında taşınır.",
        ozellikler: {
            "Malzeme": "Deri",
            "Renk": "Kahverengi",
            "Ölçüler": "26 x 14 x 7 cm",
            "Kapanış": "Kapaklı, toka"
        }
    },
    {
        id: 31,
        ad: "Haki V Yaka Fitilli Bluz",
        kategori: "giyim",
        fiyat: 999.90,
        eskiFiyat: null,
        etiket: null,
        grup: "new-arrivals",
        vitrin: false,
        puan: 4,
        gorseller: ["img/urunler/haki-vyaka-bluz.jpg", "img/urunler/haki-vyaka-bluz-detay.jpg"],
        aciklama: "Derin V yakası, büzgülü beli ve geniş kollarıyla rahat ama iddialı bir bluz. Fitilli dokusu yumuşak bir his verir.",
        ozellikler: {
            "Kumaş": "%95 Viskon, %5 Elastan",
            "Renk": "Haki",
            "Bedenler": "XS, S, M, L",
            "Bakım": "30°C'de hassas yıkama"
        }
    },
    {
        id: 32,
        ad: "Bordo Deri Bomber Ceket",
        kategori: "dis-giyim",
        fiyat: 4499.90,
        eskiFiyat: null,
        etiket: "Yeni",
        grup: "new-arrivals",
        vitrin: true,
        puan: 5,
        gorseller: ["img/urunler/bordo-deri-ceket.jpg", "img/urunler/bordo-deri-ceket-detay.jpg"],
        aciklama: "Dik yakası, beli lastikli yapısı ve parlak bordo deri dokusuyla sezonun vazgeçilmez ceketi. Jean ve elbiselerle uyumlu.",
        ozellikler: {
            "Kumaş": "Suni deri, %100 Polyester astar",
            "Renk": "Bordo",
            "Bedenler": "XS, S, M, L",
            "Bakım": "Nemli bezle silinir"
        }
    }
];


/* ---------------------------------------------------------
   SLIDER (Ana sayfa)
   Her slayt bir ürüne bağlıdır (urunId). Slayta tıklanınca
   o ürünün detay sayfasına gidilir. "gorsel" verilmişse
   img/slider klasöründeki kare görsel, verilmemişse ürünün
   kendi görseli kullanılır.
   --------------------------------------------------------- */
var ELARA_SLIDER = [
    {
        urunId: 2,
        gorsel: "img/slider/bej-kaban.jpg",   // slider'a özel, ürün ortalanmış kare görsel
        zemin: "#ede9e6",    // görselin zemin rengi (daire bu renge boyanır)
        ustBaslik: "Kış Koleksiyonu 2026",
        baslik: "Bej Dik Yaka Kaban",
        metin: "Dik yakası ve minimal kesimiyle zamansız bir kaban: pantolon ve eteklerle soğuk günlerin en şık katmanı."
    },
    {
        urunId: 11,
        gorsel: "img/slider/bordo-canta.jpg",   // slider'a özel, ürün ortalanmış kare görsel
        zemin: "#efefef",    // görselin zemin rengi (daire bu renge boyanır)
        ustBaslik: "Sezonun Çantası",
        baslik: "Bordo Deri Hobo Çanta",
        metin: "Yumuşak deri ve yarım ay formu: gün boyu yanınızda taşıyacağınız zamansız bir tasarım."
    },
    {
        urunId: 19,
        gorsel: "img/slider/kahve-kruvaze-bluz.jpg",   // slider'a özel, ürün ortalanmış kare görsel
        zemin: "#f4f2f3",    // görselin zemin rengi (daire bu renge boyanır)
        ustBaslik: "Yeni Gelenler",
        baslik: "Kahverengi Kruvaze Triko Bluz",
        metin: "Kruvaze yakası ve belde toplanan drapesiyle vücudu saran yumuşak bir triko: sezonun en sıcak dokunuşu."
    }
];


/* ---------------------------------------------------------
   DUYURULAR / FIRSATLAR / KAMPANYALAR
   tarih: YYYY-AA-GG biçiminde (sıralama bu alana göre yapılır)
   tur: Kampanya | Duyuru | Fırsat
   ekler: duyuruya eklenmiş dosyalar (pdf, word, resim)
   --------------------------------------------------------- */
var ELARA_DUYURULAR = [
    {
        id: 1,
        tarih: "2026-11-20",
        tur: "Kampanya",
        baslik: "Efsane Kasım: Dış Giyimde %30 İndirim",
        ozet: "30 Kasım'a kadar tüm kaban ve ceketlerde sepette %30 indirim sizi bekliyor.",
        icerik: "Efsane Kasım kampanyamız başladı! 30 Kasım 2026 tarihine kadar tüm kaban ve ceket modellerinde sepette %30 indirim uygulanıyor. Kampanya online mağazamızda ve tüm Elara mağazalarında geçerlidir. İndirim diğer kampanyalarla birleştirilemez. Detaylı kampanya koşullarını ekteki PDF dosyasında bulabilirsiniz.",
        ekler: [
            { tur: "pdf", ad: "Kampanya Koşulları", dosya: "dosyalar/kampanya-kosullari.pdf" },
            { tur: "resim", ad: "Kampanya Afişi", dosya: "img/urunler/haki-kaban.jpg" }
        ]
    },
    {
        id: 2,
        tarih: "2026-11-12",
        tur: "Duyuru",
        baslik: "Kadıköy Mağazamız Açıldı",
        ozet: "Elara ailesinin yeni üyesi Kadıköy mağazamız kapılarını açtı.",
        icerik: "İstanbul Kadıköy Bahariye Caddesi'ndeki yeni mağazamız 12 Kasım itibarıyla hizmetinizde. Açılışa özel ilk hafta boyunca mağazada yapılan tüm alışverişlerde hediye fular kampanyası geçerlidir. Mağaza çalışma saatlerini ekteki belgede bulabilirsiniz.",
        ekler: [
            { tur: "word", ad: "Mağaza Çalışma Saatleri", dosya: "dosyalar/magaza-calisma-saatleri.docx" }
        ]
    },
    {
        id: 3,
        tarih: "2026-11-03",
        tur: "Fırsat",
        baslik: "2 Al 1 Öde: Kazak ve Hırkalarda",
        ozet: "Kazak ve hırka modellerinde ikinci ürün bizden.",
        icerik: "Kazak ve hırka modellerinden iki adet aldığınızda, düşük fiyatlı olan ürün ücretsiz. Fırsat stoklarla sınırlıdır ve online mağazada geçerlidir.",
        ekler: []
    },
    {
        id: 4,
        tarih: "2026-10-25",
        tur: "Duyuru",
        baslik: "Kış Koleksiyonu Yayında",
        ozet: "2026-2027 kış koleksiyonumuz online mağazada ve mağazalarımızda.",
        icerik: "Haki, kahve ve krem tonlarının hâkim olduğu yeni kış koleksiyonumuz satışa sunuldu. Yün kabanlar, örme hırkalar ve süet çizmeler koleksiyonun öne çıkan parçaları arasında. Koleksiyon kataloğunu ekte inceleyebilirsiniz.",
        ekler: [
            { tur: "pdf", ad: "Kış Koleksiyonu Kataloğu", dosya: "dosyalar/kampanya-kosullari.pdf" },
            { tur: "resim", ad: "Koleksiyon Görseli", dosya: "img/urunler/krem-hirka.jpg" }
        ]
    },
    {
        id: 5,
        tarih: "2026-10-14",
        tur: "Kampanya",
        baslik: "Öğrencilere Özel %15 İndirim",
        ozet: "Öğrenci belgesini gösteren üniversite öğrencilerine tüm ürünlerde %15 indirim.",
        icerik: "Geçerli öğrenci belgesine sahip tüm üniversite öğrencileri, Elara mağazalarında ve online mağazada (öğrenci e-posta adresiyle üye olarak) tüm ürünlerde %15 indirimden yararlanabilir.",
        ekler: []
    },
    {
        id: 6,
        tarih: "2026-09-30",
        tur: "Duyuru",
        baslik: "Kargo Süreçlerimiz Yenilendi",
        ozet: "Siparişleriniz artık 24 saat içinde kargoya teslim ediliyor.",
        icerik: "Yeni depomuzun devreye girmesiyle birlikte saat 15.00'e kadar verilen siparişler aynı gün kargoya teslim ediliyor. 750 TL ve üzeri siparişlerde kargo ücretsizdir.",
        ekler: []
    },
    {
        id: 7,
        tarih: "2026-09-15",
        tur: "Fırsat",
        baslik: "Ayakkabıda Sezon Sonu Fırsatı",
        ozet: "Seçili ayakkabı modellerinde %40'a varan indirim.",
        icerik: "Seçili bot ve çizme modellerinde %40'a varan indirimler başladı. Fırsat stoklarla sınırlıdır.",
        ekler: [
            { tur: "resim", ad: "Fırsat Ürünleri", dosya: "img/urunler/bej-katlamali-cizme.jpg" }
        ]
    }
];


/* ---------------------------------------------------------
   SAYILARLA ELARA (istatistik sayfası)
   Kocaeli Üniversitesi'nin "Rakamlarla KOÜ" sayfası örnek
   alınarak hazırlanmıştır. Veriler kurgusaldır.
   --------------------------------------------------------- */
var ELARA_ISTATISTIK = {
    // Sayfanın üstündeki büyük sayılar
    ozet: [
        { ikon: "fa-shopping-bag", sayi: 4, ek: "", etiket: "Mağaza" },
        { ikon: "fa-map-marker", sayi: 3, ek: "", etiket: "Şehir" },
        { ikon: "fa-users", sayi: 86, ek: "", etiket: "Çalışan" },
        { ikon: "fa-tags", sayi: 1200, ek: "+", etiket: "Ürün Çeşidi" },
        { ikon: "fa-heart", sayi: 48000, ek: "+", etiket: "Mutlu Müşteri" },
        { ikon: "fa-truck", sayi: 62500, ek: "", etiket: "Online Sipariş (2026)" },
        { ikon: "fa-globe", sayi: 81, ek: "", etiket: "İle Gönderim" },
        { ikon: "fa-smile-o", sayi: 97, ek: "%", etiket: "Müşteri Memnuniyeti" }
    ],

    // Grafik 1: Yıllara göre toplam müşteri sayısı (bin kişi)
    musteriYillar: {
        etiketler: ["2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
        degerler: [1.2, 3.1, 7.8, 13.5, 21.0, 29.4, 38.7, 48.0]
    },

    // Grafik 2: Kategorilere göre satış dağılımı (%)
    kategoriSatis: {
        etiketler: ["Dış Giyim", "Giyim", "Ayakkabı", "Çanta"],
        degerler: [34, 31, 20, 15]
    },

    // Grafik 3: Satış kanalı dağılımı (%)
    kanalDagilimi: {
        etiketler: ["2021", "2022", "2023", "2024", "2025", "2026"],
        magaza: [82, 74, 68, 61, 55, 49],
        online: [18, 26, 32, 39, 45, 51]
    },

    // Grafik 4: Mağazalara göre 2026 ziyaretçi sayısı (bin kişi)
    magazaZiyaretci: {
        etiketler: ["Nişantaşı", "Ankara Çankaya", "İzmir Alsancak", "Kadıköy"],
        degerler: [142, 96, 71, 38]
    },

    // Grafik 5: 2026 aylık online sipariş sayısı (bin adet)
    aylikSiparis: {
        etiketler: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas"],
        degerler: [4.1, 3.8, 4.6, 5.2, 5.0, 4.4, 4.9, 4.7, 5.6, 6.3, 8.9]
    },

    // Grafik 6: Müşteri memnuniyeti anketi (% memnun)
    memnuniyet: {
        etiketler: ["Ürün kalitesi", "Müşteri hizmetleri", "Kargo hızı", "İade süreci", "Fiyat / performans"],
        degerler: [96, 94, 92, 90, 88]
    }
};


/* ---------------------------------------------------------
   YÖNETİM PANELİ KÖPRÜSÜ
   Admin panelinde (admin/) yapılan değişiklikler tarayıcının
   localStorage hafızasına kaydedilir. Burada, kayıtlı bir
   değişiklik varsa yukarıdaki varsayılan verilerin yerine o
   kullanılır. Böylece panelden eklenen duyuru/ürün sitede görünür.

   Not: localStorage sadece o tarayıcıya özeldir. Gerçek bir
   sistemde bu veriler sunucudaki bir veritabanında tutulur.
   --------------------------------------------------------- */
var ELARA_DEPO_ANAHTARLARI = {
    urunler: 'elara_urunler',
    duyurular: 'elara_duyurular',
    slider: 'elara_slider',
    istatistikOzet: 'elara_istatistik_ozet'
};

(function () {
    try {
        var u = localStorage.getItem(ELARA_DEPO_ANAHTARLARI.urunler);
        var d = localStorage.getItem(ELARA_DEPO_ANAHTARLARI.duyurular);
        var s = localStorage.getItem(ELARA_DEPO_ANAHTARLARI.slider);
        var o = localStorage.getItem(ELARA_DEPO_ANAHTARLARI.istatistikOzet);
        if (u) ELARA_URUNLER = JSON.parse(u);
        if (d) ELARA_DUYURULAR = JSON.parse(d);
        if (s) ELARA_SLIDER = JSON.parse(s);
        if (o) ELARA_ISTATISTIK.ozet = JSON.parse(o);
    } catch (hata) {
        // localStorage kapalıysa ya da veri bozuksa varsayılan veriler kullanılır
    }
})();