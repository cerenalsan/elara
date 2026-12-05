/* =========================================================
   ELARA - SAYFA İŞLEVLERİ (elara.js)

   elara-veri.js dosyasındaki içerikleri okuyup sayfaya basar.
   Her fonksiyon, sayfada kendi alanı (id'si) varsa çalışır;
   yoksa hiçbir şey yapmaz. Böylece aynı dosyayı tüm sayfalara
   ekleyebiliyoruz.

   ÖNEMLİ: Bu dosya main.js'ten ÖNCE yüklenmeli. Çünkü main.js
   (şablonun kendi kodu) slider'ı, ürün filtresini ve arka plan
   görsellerini sayfa yüklenirken hazırlıyor; bizim ürettiğimiz
   HTML o anda sayfada hazır olmalı.
   ========================================================= */


/* ---------- Yardımcı fonksiyonlar ---------- */

// 1299.9 -> "₺1.299,90"
function elaraFiyat(sayi) {
    return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(sayi);
}

// "2026-11-20" -> "20 Kasım 2026"
function elaraTarih(tarihMetni) {
    var t = new Date(tarihMetni + 'T00:00:00');
    return t.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
}

// Ürünü id'sine göre bul
function elaraUrunBul(id) {
    for (var i = 0; i < ELARA_URUNLER.length; i++) {
        if (ELARA_URUNLER[i].id === id) return ELARA_URUNLER[i];
    }
    return null;
}

// Duyuruları en yeniden en eskiye sırala (dizinin kopyası üzerinde)
function elaraSiraliDuyurular() {
    return ELARA_DUYURULAR.slice().sort(function (a, b) {
        return b.tarih.localeCompare(a.tarih);
    });
}

// 1-5 arası puanı yıldızlara çevir
function elaraYildizlar(puan) {
    var html = '';
    for (var i = 1; i <= 5; i++) {
        html += '<i class="fa ' + (i <= puan ? 'fa-star' : 'fa-star-o') + '"></i>';
    }
    return html;
}

// Ek dosya türüne göre ikon
var ELARA_EK_IKON = { pdf: 'fa-file-pdf-o', word: 'fa-file-word-o', resim: 'fa-file-image-o' };


/* ---------- 1. SLIDER (ana sayfa) ---------- */
// Solda yazı, sağda ürün görseli. Slaytın kendine ait bir görseli
// (gorsel) varsa o, yoksa bağlı ürünün ilk görseli kullanılır.
function elaraSliderOlustur() {
    var alan = document.getElementById('elara-slider');
    if (!alan) return;

    var html = '';
    ELARA_SLIDER.forEach(function (s) {
        var urun = elaraUrunBul(s.urunId);
        var link = 'shop-details.html?id=' + s.urunId;
        var gorsel = s.gorsel || urun.gorseller[0];
        html +=
            '<div class="hero__items elara-hero">' +
            '  <div class="container"><div class="row align-items-center">' +
            '    <div class="col-lg-6 col-md-7">' +
            '      <div class="hero__text">' +
            '        <h6>' + s.ustBaslik + '</h6>' +
            '        <h2><a href="' + link + '" class="elara-hero-link">' + s.baslik + '</a></h2>' +
            '        <p>' + s.metin + '</p>' +
            '        <p class="elara-hero-fiyat">' + elaraFiyat(urun.fiyat) + '</p>' +
            '        <a href="' + link + '" class="primary-btn">Ürünü İncele <span class="arrow_right"></span></a>' +
            '      </div>' +
            '    </div>' +
            '    <div class="col-lg-6 col-md-5">' +
            '      <a href="' + link + '" class="elara-hero-gorsel" aria-label="' + s.baslik + '">' +
            '        <span class="elara-hero-daire" role="img" aria-label="' + urun.ad + '" style="background-image: url(' + gorsel + '); background-color: ' + (s.zemin || '#ffffff') + '"></span>' +
            '      </a>' +
            '    </div>' +
            '  </div></div>' +
            '</div>';
    });
    alan.innerHTML = html;
}


/* ---------- 2. ÜRÜN KARTLARI (ana sayfa) ---------- */
// sutun: kartın genişliği (ana sayfada 4'lü, ürünler sayfasında 3'lü dizilir)
function elaraUrunKarti(u, sutun) {
    sutun = sutun || 'col-lg-3 col-md-6 col-sm-6';
    var link = 'shop-details.html?id=' + u.id;
    var etiket = u.etiket ? '<span class="label">' + u.etiket + '</span>' : '';
    var eski = u.eskiFiyat ? ' <span class="elara-eski-fiyat">' + elaraFiyat(u.eskiFiyat) + '</span>' : '';
    return '' +
        '<div class="' + sutun + ' mix ' + u.grup + '">' +
        '  <div class="product__item' + (u.eskiFiyat ? ' sale' : '') + '">' +
        '    <a href="' + link + '" aria-label="' + u.ad + '"><div class="product__item__pic set-bg" data-setbg="' + u.gorseller[0] + '">' + etiket + '</div></a>' +
        '    <div class="product__item__text">' +
        '      <h6><a href="' + link + '" class="elara-urun-adi">' + u.ad + '</a></h6>' +
        '      <a href="' + link + '" class="add-cart">Ürünü İncele</a>' +
        '      <div class="rating">' + elaraYildizlar(u.puan) + '</div>' +
        '      <h5>' + elaraFiyat(u.fiyat) + eski + '</h5>' +
        '    </div>' +
        '  </div>' +
        '</div>';
}

function elaraUrunleriOlustur() {
    var alan = document.getElementById('elara-urunler');
    if (!alan) return;
    // Ana sayfada tüm ürünler gösterilir; "öne çıkan" (vitrin) ürünler en başta yer alır
    var sirali = ELARA_URUNLER.filter(function (u) { return u.vitrin; })
        .concat(ELARA_URUNLER.filter(function (u) { return !u.vitrin; }));
    alan.innerHTML = sirali.map(function (u) { return elaraUrunKarti(u); }).join('');
}


/* ---------- 3. DUYURULAR ---------- */

// Tek bir duyuru satırı (tıklanınca modal açılır)
function elaraDuyuruSatiri(d) {
    var t = new Date(d.tarih + 'T00:00:00');
    var ekIkonlari = d.ekler.map(function (e) {
        return '<i class="fa ' + ELARA_EK_IKON[e.tur] + '" title="' + e.ad + '"></i>';
    }).join(' ');
    return '' +
        '<li>' +
        '  <button type="button" class="elara-duyuru" data-duyuru-id="' + d.id + '">' +
        '    <span class="elara-duyuru__tarih">' +
        '      <strong>' + t.getDate() + '</strong>' +
        '      <small>' + t.toLocaleDateString('tr-TR', { month: 'short' }) + '</small>' +
        '    </span>' +
        '    <span class="elara-duyuru__govde">' +
        '      <span class="elara-duyuru__tur elara-tur-' + d.tur.toLowerCase().replace('ı', 'i') + '">' + d.tur + '</span>' +
        '      <span class="elara-duyuru__baslik">' + d.baslik + '</span>' +
        '      <span class="elara-duyuru__ozet">' + d.ozet + '</span>' +
        '    </span>' +
        '    <span class="elara-duyuru__ekler">' + ekIkonlari + '</span>' +
        '  </button>' +
        '</li>';
}

function elaraDuyurulariOlustur() {
    var sirali = elaraSiraliDuyurular();

    // Ana sayfa: sadece en yeni 5 duyuru
    var anaSayfa = document.getElementById('elara-duyurular');
    if (anaSayfa) {
        anaSayfa.innerHTML = sirali.slice(0, 5).map(elaraDuyuruSatiri).join('');
    }

    // Duyurular sayfası: tüm duyurular (en yeniden en eskiye)
    var tumu = document.getElementById('elara-tum-duyurular');
    if (tumu) {
        tumu.innerHTML = sirali.map(elaraDuyuruSatiri).join('');
    }
}

// Duyuruya tıklanınca ayrıntıları modal pencerede göster
function elaraDuyuruModalAc(id) {
    var d = ELARA_DUYURULAR.filter(function (x) { return x.id === id; })[0];
    if (!d) return;

    var turEtiketi = document.getElementById('duyuruModalTur');
    turEtiketi.textContent = d.tur;
    turEtiketi.className = 'elara-duyuru__tur elara-tur-' + d.tur.toLowerCase().replace('ı', 'i');
    document.getElementById('duyuruModalBaslik').textContent = d.baslik;
    document.getElementById('duyuruModalTarih').textContent = elaraTarih(d.tarih);
    document.getElementById('duyuruModalIcerik').textContent = d.icerik;

    var ekAlani = document.getElementById('duyuruModalEkler');
    if (d.ekler.length === 0) {
        ekAlani.innerHTML = '';
    } else {
        ekAlani.innerHTML = '<h6>Ekler</h6>' + d.ekler.map(function (e) {
            // Panelden yüklenen dosyalar "data:" adresiyle saklanır; tarayıcılar bunları
            // yeni sekmede açmaz, bu yüzden indirme linki olarak veriyoruz.
            var hedef = e.dosya.indexOf('data:') === 0 ? ' download="' + e.ad + '"' : ' target="_blank" rel="noopener"';
            return '<a href="' + e.dosya + '"' + hedef + ' class="elara-ek">' +
                '<i class="fa ' + ELARA_EK_IKON[e.tur] + '"></i> ' + e.ad + '</a>';
        }).join('');
    }

    $('#duyuruModal').modal('show');   // Bootstrap'in modal fonksiyonu
}


/* ---------- 4. ÜRÜNLER SAYFASI (shop.html) ---------- */

// Linkteki parametreyi oku: shop.html?kategori=canta -> "canta"
function elaraParametre(ad) {
    return new URLSearchParams(window.location.search).get(ad);
}

function elaraMagazaOlustur() {
    var alan = document.getElementById('elara-magaza');
    if (!alan) return;

    var kategori = elaraParametre('kategori');
    var fiyat = elaraParametre('fiyat');        // "1500-2500" biçiminde
    var etiket = elaraParametre('etiket');      // "yeni" veya "indirim"
    var ara = (elaraParametre('ara') || '').trim();

    // Kategori listesi (ürün sayılarıyla birlikte)
    var liste = '<li><a href="./shop.html"' + (!kategori ? ' class="aktif"' : '') + '>Tüm Ürünler (' + ELARA_URUNLER.length + ')</a></li>';
    Object.keys(ELARA_KATEGORILER).forEach(function (k) {
        var sayi = ELARA_URUNLER.filter(function (u) { return u.kategori === k; }).length;
        liste += '<li><a href="./shop.html?kategori=' + k + '"' + (kategori === k ? ' class="aktif"' : '') + '>' +
            ELARA_KATEGORILER[k] + ' (' + sayi + ')</a></li>';
    });
    document.getElementById('elara-kategori-listesi').innerHTML = liste;

    // ---- Filtreleri birleştirme ----
    // Kenar çubuğundaki her link, şu anki filtreleri koruyup sadece kendi
    // filtresini ekler. Seçili olan bir filtreye tekrar tıklanınca kaldırılır.
    // Örn. ?kategori=canta iken "0-1500" -> ?kategori=canta&fiyat=0-1500
    var simdiki = new URLSearchParams(window.location.search);
    document.querySelectorAll('.shop__sidebar a[href^="./shop.html"]').forEach(function (a) {
        var linkParam = new URLSearchParams(a.getAttribute('href').split('?')[1] || '');
        var yeni = new URLSearchParams(simdiki.toString());
        var secili = true;
        if ([...linkParam.keys()].length === 0) {           // "Tüm Ürünler": sadece kategoriyi kaldır
            secili = !kategori;
            yeni.delete('kategori');
        } else {
            linkParam.forEach(function (deger, anahtar) {
                if (simdiki.get(anahtar) !== deger) secili = false;
            });
            linkParam.forEach(function (deger, anahtar) {
                if (secili) yeni.delete(anahtar);           // seçiliyse kaldır
                else yeni.set(anahtar, deger);              // değilse ekle / değiştir
            });
        }
        a.classList.toggle('aktif', secili);
        var qs = yeni.toString();
        a.setAttribute('href', './shop.html' + (qs ? '?' + qs : ''));
        if (secili && [...linkParam.keys()].length) a.setAttribute('title', 'Bu filtreyi kaldır');
    });

    // Arama yapılırken diğer filtreler de korunur
    var aramaFormu = document.querySelector('.shop__sidebar__search form');
    ['kategori', 'fiyat', 'etiket'].forEach(function (k) {
        if (simdiki.get(k)) {
            var gizli = document.createElement('input');
            gizli.type = 'hidden'; gizli.name = k; gizli.value = simdiki.get(k);
            aramaFormu.appendChild(gizli);
        }
    });
    if (ara) document.getElementById('elara-ara').value = ara;

    // Seçili filtreleri göster + "Filtreleri Temizle"
    var etiketler = [];
    if (kategori && ELARA_KATEGORILER[kategori]) etiketler.push(ELARA_KATEGORILER[kategori]);
    if (fiyat) {
        var fa = document.querySelector('#elara-fiyat-listesi a[data-fiyat="' + fiyat + '"]');
        etiketler.push(fa ? fa.textContent : fiyat + ' ₺');
    }
    if (etiket === 'yeni') etiketler.push('Yeni Gelenler');
    if (etiket === 'indirim') etiketler.push('İndirimdekiler');
    if (ara) etiketler.push('“' + ara + '”');
    if (etiketler.length) {
        var kutu = document.createElement('div');
        kutu.className = 'elara-secili-filtreler';
        kutu.innerHTML = etiketler.map(function (e) { return '<span>' + e + '</span>'; }).join('') +
            '<a href="./shop.html">Filtreleri Temizle</a>';
        var arama = document.querySelector('.shop__sidebar__search');
        arama.parentNode.insertBefore(kutu, arama.nextSibling);
    }

    // Filtreleri uygula
    var sonuc = ELARA_URUNLER.filter(function (u) {
        if (kategori && u.kategori !== kategori) return false;
        if (fiyat) {
            var aralik = fiyat.split('-');
            if (u.fiyat < Number(aralik[0]) || u.fiyat > Number(aralik[1])) return false;
        }
        if (etiket === 'yeni' && u.etiket !== 'Yeni') return false;
        if (etiket === 'indirim' && !u.eskiFiyat) return false;
        if (ara && u.ad.toLocaleLowerCase('tr').indexOf(ara.toLocaleLowerCase('tr')) === -1) return false;
        return true;
    });

    // Sayfa başlığı ve yol
    var baslik = 'Ürünlerimiz';
    if (kategori && ELARA_KATEGORILER[kategori]) baslik = ELARA_KATEGORILER[kategori];
    else if (etiket === 'yeni') baslik = 'Yeni Gelenler';
    else if (etiket === 'indirim') baslik = 'İndirimdekiler';
    else if (ara) baslik = '"' + ara + '" için sonuçlar';
    document.getElementById('elara-magaza-baslik').textContent = baslik;
    document.getElementById('elara-magaza-yol').textContent = baslik;
    if (baslik !== 'Ürünlerimiz') document.title = baslik + ' | Elara';

    // Ürünleri seçilen sıraya göre diz
    function ciz() {
        var sira = document.getElementById('elara-siralama').value;
        var dizi = sonuc.slice();
        if (sira === 'artan') dizi.sort(function (a, b) { return a.fiyat - b.fiyat; });
        if (sira === 'azalan') dizi.sort(function (a, b) { return b.fiyat - a.fiyat; });
        if (sira === 'isim') dizi.sort(function (a, b) { return a.ad.localeCompare(b.ad, 'tr'); });

        if (dizi.length === 0) {
            alan.innerHTML = '<div class="col-12 text-center elara-bos"><h5>Bu filtrelere uygun ürün bulunamadı.</h5>' +
                '<a href="./shop.html" class="primary-btn">Tüm Ürünleri Gör</a></div>';
        } else {
            alan.innerHTML = dizi.map(function (u) { return elaraUrunKarti(u, 'col-lg-4 col-md-6 col-sm-6'); }).join('');
            // Arka plan görsellerini uygula (main.js bunu sadece sayfa ilk açılışta yapıyor)
            alan.querySelectorAll('.set-bg').forEach(function (el) {
                el.style.backgroundImage = 'url(' + el.getAttribute('data-setbg') + ')';
            });
        }
        document.getElementById('elara-sonuc-sayisi').textContent =
            ELARA_URUNLER.length + ' üründen ' + dizi.length + ' tanesi gösteriliyor';
    }
    ciz();

    // Sıralama değişince yeniden çiz. Şablon <select>'i "nice-select" ile
    // süslüyor; değişiklik olayını jQuery üzerinden dinliyoruz.
    $(document).on('change', '#elara-siralama', ciz);
}


/* ---------- 5. ÜRÜN DETAY SAYFASI (shop-details.html) ---------- */

// "XS, S, M" -> ["XS","S","M"];  "36 - 41" -> [36,37,...,41];  "34 - 42" (beden) -> [34,36,...,42]
function elaraSecenekler(metin, adim) {
    var aralik = metin.match(/^(\d+)\s*-\s*(\d+)$/);
    if (aralik) {
        var dizi = [];
        for (var i = Number(aralik[1]); i <= Number(aralik[2]); i += adim) dizi.push(String(i));
        return dizi;
    }
    return metin.split(',').map(function (x) { return x.trim(); });
}

function elaraDetayOlustur() {
    var alan = document.getElementById('elara-detay');
    if (!alan) return;

    var u = elaraUrunBul(Number(elaraParametre('id')));
    if (!u) {
        document.getElementById('elara-benzer-alan').style.display = 'none';
        return;   // "Ürün bulunamadı" mesajı HTML'de zaten var
    }
    document.title = u.ad + ' | Elara';

    // Yol: Ana Sayfa / Ürünlerimiz / Kategori / Ürün
    document.getElementById('elara-detay-yol').innerHTML +=
        '<a href="./shop.html?kategori=' + u.kategori + '">' + ELARA_KATEGORILER[u.kategori] + '</a>' +
        '<span>' + u.ad + '</span>';

    // Görsel galerisi: büyük görsel + küçük resimler
    var kucukler = u.gorseller.map(function (g, i) {
        return '<button type="button" class="elara-kucuk' + (i === 0 ? ' aktif' : '') + '" data-gorsel="' + g + '" ' +
            'aria-label="' + (i === 0 ? 'Ürün görseli' : 'Yakın çekim') + '">' +
            '<img src="' + g + '" alt=""></button>';
    }).join('');

    // Beden / numara seçenekleri
    var bedenAdi = u.ozellikler['Bedenler'] ? 'Beden' : (u.ozellikler['Numaralar'] ? 'Numara' : null);
    var bedenHtml = '';
    if (bedenAdi) {
        var ham = u.ozellikler['Bedenler'] || u.ozellikler['Numaralar'];
        var adim = (u.kategori === 'ayakkabi') ? 1 : 2;   // ayakkabıda 36,37..; pantolonda 34,36..
        bedenHtml = '<div class="elara-secim"><span>' + bedenAdi + ':</span>' +
            elaraSecenekler(ham, adim).map(function (b, i) {
                return '<label class="elara-secim__kutu"><input type="radio" name="beden" value="' + b + '"' + (i === 0 ? ' checked' : '') + '><span>' + b + '</span></label>';
            }).join('') + '</div>';
    }
    var renkHtml = '';
    // Her ürün tek renk: görseldeki renk gösterilir (eski kayıtlarda "Renkler" olabilir)
    var renk = u.ozellikler['Renk'] || u.ozellikler['Renkler'];
    if (renk) {
        renkHtml = '<div class="elara-secim"><span>Renk:</span>' +
            elaraSecenekler(renk.split(',')[0], 1).map(function (r, i) {
                return '<label class="elara-secim__kutu"><input type="radio" name="renk" value="' + r + '"' + (i === 0 ? ' checked' : '') + '><span>' + r + '</span></label>';
            }).join('') + '</div>';
    }

    // Özellikler tablosu
    var ozellikSatirlari = Object.keys(u.ozellikler).map(function (k) {
        return '<tr><th>' + k + '</th><td>' + u.ozellikler[k] + '</td></tr>';
    }).join('');

    var indirim = u.eskiFiyat ? Math.round((1 - u.fiyat / u.eskiFiyat) * 100) : 0;

    alan.innerHTML =
        '<div class="row">' +
        '  <div class="col-lg-6">' +
        '    <div class="elara-galeri">' +
        '      <div class="elara-galeri__buyuk">' +
        (u.etiket ? '<span class="elara-galeri__etiket">' + u.etiket + (indirim ? ' %' + indirim : '') + '</span>' : '') +
        '        <img id="elara-buyuk-gorsel" src="' + u.gorseller[0] + '" alt="' + u.ad + '">' +
        '      </div>' +
        '      <div class="elara-galeri__kucukler">' + kucukler + '</div>' +
        '    </div>' +
        '  </div>' +
        '  <div class="col-lg-6">' +
        '    <div class="product__details__text elara-detay__bilgi">' +
        '      <a href="./shop.html?kategori=' + u.kategori + '" class="elara-detay__kategori">' + ELARA_KATEGORILER[u.kategori] + '</a>' +
        '      <h1>' + u.ad + '</h1>' +
        '      <div class="rating">' + elaraYildizlar(u.puan) + '<span> ' + u.puan + '.0 / 5</span></div>' +
        '      <h3>' + elaraFiyat(u.fiyat) + (u.eskiFiyat ? ' <span>' + elaraFiyat(u.eskiFiyat) + '</span>' : '') + '</h3>' +
        '      <p>' + u.aciklama + '</p>' +
        bedenHtml + renkHtml +
        '      <div class="elara-sepet">' +
        '        <div class="elara-adet">' +
        '          <button type="button" data-adet="-1" aria-label="Azalt">−</button>' +
        '          <input type="number" id="elara-adet" value="1" min="1" max="10" aria-label="Adet">' +
        '          <button type="button" data-adet="1" aria-label="Artır">+</button>' +
        '        </div>' +
        '        <button type="button" class="primary-btn" id="elara-sepete-ekle">Sepete Ekle</button>' +
        '      </div>' +
        '      <ul class="elara-guvence">' +
        '        <li><i class="fa fa-truck"></i> 750 TL üzeri ücretsiz kargo</li>' +
        '        <li><i class="fa fa-undo"></i> 30 gün koşulsuz iade</li>' +
        '        <li><i class="fa fa-lock"></i> Güvenli ödeme</li>' +
        '      </ul>' +
        '    </div>' +
        '  </div>' +
        '</div>' +
        '<div class="row"><div class="col-lg-12">' +
        '  <div class="product__details__tab">' +
        '    <ul class="nav nav-tabs" role="tablist">' +
        '      <li class="nav-item"><a class="nav-link active" data-toggle="tab" href="#sekme-aciklama" role="tab">Ürün Açıklaması</a></li>' +
        '      <li class="nav-item"><a class="nav-link" data-toggle="tab" href="#sekme-ozellik" role="tab">Ürün Özellikleri</a></li>' +
        '      <li class="nav-item"><a class="nav-link" data-toggle="tab" href="#sekme-kargo" role="tab">Kargo &amp; İade</a></li>' +
        '    </ul>' +
        '    <div class="tab-content">' +
        '      <div class="tab-pane active" id="sekme-aciklama" role="tabpanel"><div class="product__details__tab__content">' +
        '        <p>' + u.aciklama + '</p>' +
        '        <p>Elara ürünleri, kalite kontrol süreçlerinden geçirilerek özenle paketlenir ve size ulaştırılır. Ürün renkleri, ekran ayarlarına bağlı olarak küçük farklılıklar gösterebilir.</p>' +
        '      </div></div>' +
        '      <div class="tab-pane" id="sekme-ozellik" role="tabpanel"><div class="product__details__tab__content">' +
        '        <table class="table elara-ozellik-tablosu"><tbody>' +
        '          <tr><th>Ürün Kodu</th><td>ELR-' + String(u.id).padStart(4, '0') + '</td></tr>' +
        '          <tr><th>Kategori</th><td>' + ELARA_KATEGORILER[u.kategori] + '</td></tr>' + ozellikSatirlari +
        '        </tbody></table>' +
        '      </div></div>' +
        '      <div class="tab-pane" id="sekme-kargo" role="tabpanel"><div class="product__details__tab__content">' +
        '        <p>Saat 15.00\'e kadar verilen siparişler aynı gün kargoya teslim edilir. 750 TL ve üzeri siparişlerde kargo ücretsizdir.</p>' +
        '        <p>Satın aldığınız ürünleri, teslim tarihinden itibaren 30 gün içinde, kullanılmamış ve etiketi sökülmemiş olması koşuluyla ücretsiz olarak iade edebilirsiniz.</p>' +
        '      </div></div>' +
        '    </div>' +
        '  </div>' +
        '</div></div>';

    // Küçük resme tıklayınca büyük görseli değiştir
    alan.addEventListener('click', function (olay) {
        var kucuk = olay.target.closest('.elara-kucuk');
        if (kucuk) {
            document.getElementById('elara-buyuk-gorsel').src = kucuk.getAttribute('data-gorsel');
            alan.querySelectorAll('.elara-kucuk').forEach(function (k) { k.classList.remove('aktif'); });
            kucuk.classList.add('aktif');
        }
        // Adet artır / azalt
        var adetButon = olay.target.closest('[data-adet]');
        if (adetButon) {
            var giris = document.getElementById('elara-adet');
            var yeni = Number(giris.value) + Number(adetButon.getAttribute('data-adet'));
            giris.value = Math.min(10, Math.max(1, yeni));
        }
        // Sepete ekle (sunucu olmadığı için sadece bilgi mesajı gösterilir)
        if (olay.target.closest('#elara-sepete-ekle')) {
            var beden = alan.querySelector('input[name="beden"]:checked');
            var renk = alan.querySelector('input[name="renk"]:checked');
            var adet = Number(document.getElementById('elara-adet').value) || 1;
            elaraSepeteEkle(u.id, beden ? beden.value : '', renk ? renk.value : '', adet);
            elaraBildirim(adet + ' adet ' + u.ad + (beden ? ' (' + beden.value + ')' : '') +
                ' sepete eklendi. <a href="./shopping-cart.html">Sepete git</a>');
        }
    });

    // Benzer ürünler: aynı kategoriden en fazla 4 ürün
    var benzer = ELARA_URUNLER.filter(function (x) { return x.kategori === u.kategori && x.id !== u.id; }).slice(0, 4);
    document.getElementById('elara-benzer').innerHTML = benzer.map(function (x) { return elaraUrunKarti(x); }).join('');
}

// Ekranın altında kısa süre görünen bilgi mesajı
function elaraBildirim(metin) {
    var kutu = document.createElement('div');
    kutu.className = 'elara-bildirim';
    kutu.setAttribute('role', 'status');
    kutu.innerHTML = '<i class="fa fa-check-circle"></i> ' + metin;
    document.body.appendChild(kutu);
    setTimeout(function () { kutu.classList.add('gorunur'); }, 10);
    setTimeout(function () { kutu.classList.remove('gorunur'); }, 3000);
    setTimeout(function () { kutu.remove(); }, 3500);
}


/* ---------- Sayfa hazırlanırken çalıştır ---------- */
elaraSliderOlustur();
elaraUrunleriOlustur();
elaraDuyurulariOlustur();
elaraMagazaOlustur();
elaraDetayOlustur();

// Duyuru tıklamalarını dinle (sayfadaki tüm duyuru butonları için)
document.addEventListener('click', function (olay) {
    var buton = olay.target.closest('.elara-duyuru');
    if (buton) {
        elaraDuyuruModalAc(parseInt(buton.getAttribute('data-duyuru-id'), 10));
    }
});


/* ---------- 6. FORMLAR ---------- */
// Sunucu kodu yazmadığımız için formlar gerçekten bir yere gönderilmez.
// Form gönderilince tarayıcının zorunlu alan kontrolü (required) çalışır,
// ardından kullanıcıya formun data-mesaj özelliğindeki mesaj gösterilir.
document.addEventListener('submit', function (olay) {
    var form = olay.target.closest('.elara-form');
    if (!form || form.hasAttribute('data-ozel')) return;   // data-ozel: kendi kodu olan formlar (şikayet formu)
    olay.preventDefault();   // sayfanın yenilenmesini engelle
    elaraBildirim(form.getAttribute('data-mesaj') || 'Bilgileriniz alındı. Teşekkür ederiz.');
    form.reset();
});


/* ---------- 7. ŞİKAYET VE ÖNERİ FORMU (contact.html) ---------- */
// Form gönderilince:
//  1) Alanlar kontrol edilir (boş alan, geçersiz e-posta).
//  2) Müşteri ilişkileri temsilcisine gidecek e-posta hazırlanır:
//     Konu: "[Şikayet] Başlık", İçerik: kullanıcının yazdıkları + iletişim bilgileri.
//  3) "mailto:" linki ile kullanıcının e-posta uygulaması bu e-posta hazır olarak açılır.
(function () {
    var form = document.getElementById('elara-sikayet-formu');
    if (!form) return;

    var icerik = document.getElementById('sf-icerik');
    icerik.addEventListener('input', function () {
        document.getElementById('sf-sayac').textContent = icerik.value.length;
    });

    form.addEventListener('submit', function (olay) {
        olay.preventDefault();
        var ad = document.getElementById('sf-ad').value.trim();
        var eposta = document.getElementById('sf-eposta').value.trim();
        var baslik = document.getElementById('sf-baslik').value.trim();
        var metin = icerik.value.trim();
        var tur = form.querySelector('input[name="sf-tur"]:checked').value;
        var hata = document.getElementById('sf-hata');

        // Basit doğrulama
        var hatalar = [];
        if (!ad) hatalar.push('Adınızı yazın.');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta)) hatalar.push('Geçerli bir e-posta adresi yazın.');
        if (!baslik) hatalar.push('Bir başlık yazın.');
        if (metin.length < 10) hatalar.push('İçerik en az 10 karakter olmalı.');
        if (hatalar.length) {
            hata.innerHTML = hatalar.join('<br>');
            hata.style.display = 'block';
            return;
        }
        hata.style.display = 'none';

        // Temsilciye gidecek e-posta
        var alici = form.getAttribute('data-alici');
        var konu = '[' + tur + '] ' + baslik;
        var govde = metin + '\n\n---\nGönderen: ' + ad + '\nE-posta: ' + eposta +
            '\nTür: ' + tur + '\nTarih: ' + new Date().toLocaleString('tr-TR');
        var mailto = 'mailto:' + alici + '?subject=' + encodeURIComponent(konu) + '&body=' + encodeURIComponent(govde);

        elaraBildirim(tur + ' bildiriminiz müşteri ilişkileri temsilcimize iletilmek üzere e-posta uygulamanızda açılıyor.');
        window.location.href = mailto;
        form.reset();
        document.getElementById('sf-sayac').textContent = '0';
    });
})();


/* ---------- 8. SAYILARLA ELARA (sayilarla-elara.html) ---------- */
(function () {
    var ozetAlani = document.getElementById('elara-ozet-sayilar');
    if (!ozetAlani || typeof ELARA_ISTATISTIK === 'undefined') return;
    var V = ELARA_ISTATISTIK;

    // Grafik renkleri: renk körlüğü testinden geçmiş 4'lü palet.
    // Her renk her zaman aynı anlamı taşır (1. renk Elara'nın gül rengi).
    var RENK = ['#B8487A', '#2a78d6', '#eb6834', '#1baf7a'];
    var YAZI = '#5C5C5C', IZGARA = '#efe7e4';

    /* --- 1) Üstteki büyük sayılar: ekrana gelince sayarak artar --- */
    ozetAlani.innerHTML = V.ozet.map(function (o) {
        return '<div class="col-lg-3 col-md-4 col-6">' +
            '<div class="elara-sayi-kart">' +
            '<i class="fa ' + o.ikon + '" aria-hidden="true"></i>' +
            // Türkçede yüzde işareti sayıdan önce yazılır: %97
            '<strong>' + (o.ek === '%' ? '%' : '') + '<span class="elara-sayac-deger" data-hedef="' + o.sayi + '">0</span>' +
            (o.ek === '%' ? '' : o.ek) + '</strong>' +
            '<span>' + o.etiket + '</span>' +
            '</div></div>';
    }).join('');

    function say(el) {
        var hedef = Number(el.getAttribute('data-hedef')), sure = 1500, bas = null;
        function adim(t) {
            if (!bas) bas = t;
            var oran = Math.min((t - bas) / sure, 1);
            var yumusak = 1 - Math.pow(1 - oran, 3);   // sona doğru yavaşlar
            el.textContent = Math.round(hedef * yumusak).toLocaleString('tr-TR');
            if (oran < 1) requestAnimationFrame(adim);
        }
        requestAnimationFrame(adim);
    }
    var gozcu = new IntersectionObserver(function (girdiler) {
        girdiler.forEach(function (g) {
            if (g.isIntersecting) { say(g.target); gozcu.unobserve(g.target); }
        });
    }, { threshold: 0.4 });
    document.querySelectorAll('.elara-sayac-deger').forEach(function (el) { gozcu.observe(el); });

    /* --- 2) Her grafiğin verisi tablo olarak da yazılır --- */
    function tablo(id, basliklar, satirlar) {
        var html = '<table class="table"><thead><tr>' +
            basliklar.map(function (b) { return '<th scope="col">' + b + '</th>'; }).join('') +
            '</tr></thead><tbody>' +
            satirlar.map(function (r) {
                return '<tr>' + r.map(function (h, i) {
                    return i === 0 ? '<th scope="row">' + h + '</th>' : '<td>' + h + '</td>';
                }).join('') + '</tr>';
            }).join('') + '</tbody></table>';
        document.querySelector('#' + id + '-tablo .elara-tablo__icerik').innerHTML = html;
    }
    function sayi(n) { return Number(n).toLocaleString('tr-TR'); }

    tablo('grafik-musteri', ['Yıl', 'Müşteri (bin)'],
        V.musteriYillar.etiketler.map(function (e, i) { return [e, sayi(V.musteriYillar.degerler[i])]; }));
    tablo('grafik-kategori', ['Kategori', 'Satış payı (%)'],
        V.kategoriSatis.etiketler.map(function (e, i) { return [e, '%' + V.kategoriSatis.degerler[i]]; }));
    tablo('grafik-kanal', ['Yıl', 'Mağaza (%)', 'Online (%)'],
        V.kanalDagilimi.etiketler.map(function (e, i) { return [e, '%' + V.kanalDagilimi.magaza[i], '%' + V.kanalDagilimi.online[i]]; }));
    tablo('grafik-ziyaretci', ['Mağaza', 'Ziyaretçi (bin)'],
        V.magazaZiyaretci.etiketler.map(function (e, i) { return [e, sayi(V.magazaZiyaretci.degerler[i])]; }));
    tablo('grafik-siparis', ['Ay', 'Sipariş (bin)'],
        V.aylikSiparis.etiketler.map(function (e, i) { return [e, sayi(V.aylikSiparis.degerler[i])]; }));
    tablo('grafik-memnuniyet', ['Konu', 'Memnun (%)'],
        V.memnuniyet.etiketler.map(function (e, i) { return [e, '%' + V.memnuniyet.degerler[i]]; }));

    /* --- 3) Grafikler (Chart.js) --- */
    if (typeof Chart === 'undefined') {
        // İnternet yoksa Chart.js yüklenemez: grafik alanlarını gizle, tabloları aç
        document.querySelectorAll('.elara-grafik-alan').forEach(function (a) { a.style.display = 'none'; });
        document.querySelectorAll('.elara-tablo').forEach(function (d) { d.open = true; });
        return;
    }

    // Tüm grafikler için ortak ayarlar
    Chart.defaults.font.family = '"Nunito Sans", sans-serif';
    Chart.defaults.font.size = 13;
    Chart.defaults.color = YAZI;
    Chart.defaults.plugins.tooltip.backgroundColor = '#4A3B3F';
    Chart.defaults.plugins.tooltip.padding = 10;
    Chart.defaults.plugins.tooltip.cornerRadius = 4;
    Chart.defaults.maintainAspectRatio = false;

    var eksen = {
        x: { grid: { display: false }, border: { color: IZGARA } },
        y: { grid: { color: IZGARA }, border: { display: false }, beginAtZero: true }
    };
    var tekSeri = { legend: { display: false } };   // tek seride lejant gerekmez, başlık yeterli

    // 1. Çizgi grafik: yıllara göre müşteri
    new Chart(document.getElementById('grafik-musteri'), {
        type: 'line',
        data: {
            labels: V.musteriYillar.etiketler,
            datasets: [{
                label: 'Müşteri (bin)', data: V.musteriYillar.degerler,
                borderColor: RENK[0], backgroundColor: 'rgba(184, 72, 122, 0.10)',
                borderWidth: 2, fill: true, tension: 0.3,
                pointRadius: 4, pointHoverRadius: 7, pointBackgroundColor: RENK[0],
                pointBorderColor: '#ffffff', pointBorderWidth: 2
            }]
        },
        options: {
            interaction: { mode: 'index', intersect: false },
            plugins: Object.assign({}, tekSeri, {
                tooltip: { callbacks: { label: function (c) { return ' ' + sayi(c.parsed.y) + ' bin müşteri'; } } }
            }),
            scales: eksen
        }
    });

    // 2. Halka grafik: kategori payları
    new Chart(document.getElementById('grafik-kategori'), {
        type: 'doughnut',
        data: {
            labels: V.kategoriSatis.etiketler,
            datasets: [{
                data: V.kategoriSatis.degerler, backgroundColor: RENK,
                borderColor: '#ffffff', borderWidth: 2, hoverOffset: 8
            }]
        },
        options: {
            cutout: '62%',
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        usePointStyle: true, pointStyle: 'circle', padding: 16,
                        // Lejantta değer de yazsın: renk tek başına bilgi taşımasın
                        generateLabels: function (ch) {
                            return ch.data.labels.map(function (l, i) {
                                return {
                                    text: l + '  %' + ch.data.datasets[0].data[i],
                                    fillStyle: RENK[i], strokeStyle: RENK[i], index: i,
                                    hidden: !ch.getDataVisibility(i), fontColor: YAZI
                                };
                            });
                        }
                    }
                },
                tooltip: { callbacks: { label: function (c) { return ' ' + c.label + ': %' + c.parsed; } } }
            }
        }
    });

    // 3. Yığılmış sütun grafik: mağaza / online payı (iki seri, lejantlı)
    new Chart(document.getElementById('grafik-kanal'), {
        type: 'bar',
        data: {
            labels: V.kanalDagilimi.etiketler,
            datasets: [
                { label: 'Mağaza', data: V.kanalDagilimi.magaza, backgroundColor: RENK[0], borderColor: '#ffffff', borderWidth: { top: 2 }, borderRadius: 4, maxBarThickness: 56 },
                { label: 'Online', data: V.kanalDagilimi.online, backgroundColor: RENK[1], borderColor: '#ffffff', borderWidth: { top: 2 }, borderRadius: 4, maxBarThickness: 56 }
            ]
        },
        options: {
            interaction: { mode: 'index', intersect: false },
            plugins: {
                legend: { position: 'top', align: 'end', labels: { usePointStyle: true, pointStyle: 'rectRounded' } },
                tooltip: { callbacks: { label: function (c) { return ' ' + c.dataset.label + ': %' + c.parsed.y; } } }
            },
            scales: {
                x: { stacked: true, grid: { display: false }, border: { color: IZGARA } },
                y: { stacked: true, max: 100, grid: { color: IZGARA }, border: { display: false },
                     ticks: { callback: function (v) { return '%' + v; } } }
            }
        }
    });

    // 4. Sütun grafik: mağaza ziyaretçileri
    new Chart(document.getElementById('grafik-ziyaretci'), {
        type: 'bar',
        data: {
            labels: V.magazaZiyaretci.etiketler,
            datasets: [{ label: 'Ziyaretçi (bin)', data: V.magazaZiyaretci.degerler, backgroundColor: RENK[0], borderRadius: 4, maxBarThickness: 48 }]
        },
        options: {
            plugins: Object.assign({}, tekSeri, {
                tooltip: { callbacks: { label: function (c) { return ' ' + sayi(c.parsed.y) + ' bin ziyaretçi'; } } }
            }),
            scales: eksen
        }
    });

    // 5. Sütun grafik: aylık sipariş (Kasım "Efsane Kasım" kampanyası vurgulu)
    var son = V.aylikSiparis.degerler.length - 1;
    new Chart(document.getElementById('grafik-siparis'), {
        type: 'bar',
        data: {
            labels: V.aylikSiparis.etiketler,
            datasets: [{
                label: 'Sipariş (bin)', data: V.aylikSiparis.degerler,
                backgroundColor: V.aylikSiparis.degerler.map(function (d, i) { return i === son ? RENK[0] : 'rgba(184, 72, 122, 0.45)'; }),
                borderRadius: 4, maxBarThickness: 32
            }]
        },
        options: {
            plugins: Object.assign({}, tekSeri, {
                tooltip: { callbacks: {
                    label: function (c) { return ' ' + sayi(c.parsed.y) + ' bin sipariş'; },
                    afterLabel: function (c) { return c.dataIndex === son ? ' Efsane Kasım kampanyası' : ''; }
                } }
            }),
            scales: eksen
        }
    });

    // 6. Yatay sütun grafik: memnuniyet
    new Chart(document.getElementById('grafik-memnuniyet'), {
        type: 'bar',
        data: {
            labels: V.memnuniyet.etiketler,
            datasets: [{ label: 'Memnun (%)', data: V.memnuniyet.degerler, backgroundColor: RENK[0], borderRadius: 4, maxBarThickness: 26 }]
        },
        options: {
            indexAxis: 'y',
            plugins: Object.assign({}, tekSeri, {
                tooltip: { callbacks: { label: function (c) { return ' %' + c.parsed.x + ' memnun'; } } }
            }),
            scales: {
                x: { min: 0, max: 100, grid: { color: IZGARA }, border: { display: false },
                     ticks: { callback: function (v) { return '%' + v; } } },
                y: { grid: { display: false }, border: { color: IZGARA } }
            }
        }
    });
})();


/* ---------- 9. SEPET VE ÖDEME ---------- */
// Sepet, tarayıcının localStorage hafızasında şu biçimde tutulur:
// [ { id: 5, beden: "M", renk: "Kahve", adet: 2 }, ... ]
var ELARA_KARGO_UCRETI = 59.90;
var ELARA_UCRETSIZ_KARGO_SINIRI = 750;
var ELARA_KUPONLAR = { 'ELARA10': 10 };   // kod: indirim yüzdesi

function elaraSepetOku() {
    try {
        var sepet = JSON.parse(localStorage.getItem('elara_sepet') || '[]');
        // Silinmiş ürünler sepette kalmasın
        return sepet.filter(function (k) { return elaraUrunBul(k.id); });
    } catch (e) { return []; }
}

function elaraSepetYaz(sepet) {
    try { localStorage.setItem('elara_sepet', JSON.stringify(sepet)); } catch (e) {}
    elaraSepetRozeti();
}

function elaraSepeteEkle(id, beden, renk, adet) {
    var sepet = elaraSepetOku();
    var var_olan = sepet.filter(function (k) { return k.id === id && k.beden === beden && k.renk === renk; })[0];
    if (var_olan) var_olan.adet = Math.min(10, var_olan.adet + adet);
    else sepet.push({ id: id, beden: beden, renk: renk, adet: adet });
    elaraSepetYaz(sepet);
}

// Ara toplam, indirim, kargo ve genel toplamı hesapla
function elaraSepetHesap(sepet) {
    var ara = sepet.reduce(function (t, k) { return t + elaraUrunBul(k.id).fiyat * k.adet; }, 0);
    var kupon = '';
    try { kupon = localStorage.getItem('elara_kupon') || ''; } catch (e) {}
    var indirimYuzde = ELARA_KUPONLAR[kupon] || 0;
    var indirim = ara * indirimYuzde / 100;
    var kargo = (ara === 0 || ara >= ELARA_UCRETSIZ_KARGO_SINIRI) ? 0 : ELARA_KARGO_UCRETI;
    return { ara: ara, kupon: indirimYuzde ? kupon : '', indirim: indirim, kargo: kargo, toplam: ara - indirim + kargo };
}

// Header'daki sepet sayısı ve tutarı (tüm sayfalarda)
function elaraSepetRozeti() {
    var sepet = elaraSepetOku();
    var adet = sepet.reduce(function (t, k) { return t + k.adet; }, 0);
    var tutar = elaraSepetHesap(sepet).ara;
    document.querySelectorAll('a[href="./shopping-cart.html"] span').forEach(function (el) { el.textContent = adet; });
    document.querySelectorAll('.header__nav__option .price, .offcanvas__nav__option .price').forEach(function (el) {
        el.textContent = elaraFiyat(tutar);
    });
}
elaraSepetRozeti();

// Sepet sayfası (shopping-cart.html)
(function () {
    var satirlar = document.getElementById('elara-sepet-satirlar');
    if (!satirlar) return;

    function ciz() {
        var sepet = elaraSepetOku();
        document.getElementById('elara-sepet-dolu').style.display = sepet.length ? '' : 'none';
        document.getElementById('elara-sepet-bos').style.display = sepet.length ? 'none' : '';
        if (!sepet.length) return;

        satirlar.innerHTML = sepet.map(function (k, i) {
            var u = elaraUrunBul(k.id);
            var secim = [k.beden, k.renk].filter(Boolean).join(' · ');
            return '<tr>' +
                '<td class="product__cart__item"><div class="product__cart__item__pic">' +
                '<a href="shop-details.html?id=' + u.id + '"><img src="' + u.gorseller[0] + '" alt="' + u.ad + '"></a></div>' +
                '<div class="product__cart__item__text"><h6><a href="shop-details.html?id=' + u.id + '">' + u.ad + '</a></h6>' +
                (secim ? '<small>' + secim + '</small>' : '') + '<h5>' + elaraFiyat(u.fiyat) + '</h5></div></td>' +
                '<td class="quantity__item"><div class="elara-adet">' +
                '<button type="button" data-sepet-adet="-1" data-i="' + i + '" aria-label="Azalt">−</button>' +
                '<input type="number" value="' + k.adet + '" readonly aria-label="Adet">' +
                '<button type="button" data-sepet-adet="1" data-i="' + i + '" aria-label="Artır">+</button></div></td>' +
                '<td class="cart__price">' + elaraFiyat(u.fiyat * k.adet) + '</td>' +
                '<td class="cart__close"><button type="button" data-sepet-sil="' + i + '" aria-label="Ürünü sepetten çıkar"><i class="fa fa-close"></i></button></td>' +
                '</tr>';
        }).join('');

        var h = elaraSepetHesap(sepet);
        var kalan = ELARA_UCRETSIZ_KARGO_SINIRI - h.ara;
        document.getElementById('elara-sepet-ozet').innerHTML =
            '<h6>Sipariş Özeti</h6><ul>' +
            '<li>Ara Toplam <span>' + elaraFiyat(h.ara) + '</span></li>' +
            (h.indirim ? '<li>İndirim (' + h.kupon + ') <span>-' + elaraFiyat(h.indirim) + '</span></li>' : '') +
            '<li>Kargo <span>' + (h.kargo ? elaraFiyat(h.kargo) : 'Ücretsiz') + '</span></li>' +
            '<li class="elara-genel-toplam">Toplam <span>' + elaraFiyat(h.toplam) + '</span></li></ul>' +
            (kalan > 0 ? '<p class="elara-kargo-not"><i class="fa fa-truck"></i> Ücretsiz kargo için ' + elaraFiyat(kalan) + ' daha ekleyin.</p>' : '') +
            '<a href="./checkout.html" class="primary-btn">Ödemeye Geç</a>';
    }
    ciz();

    satirlar.addEventListener('click', function (olay) {
        var sepet = elaraSepetOku();
        var adetB = olay.target.closest('[data-sepet-adet]');
        var silB = olay.target.closest('[data-sepet-sil]');
        if (adetB) {
            var k = sepet[Number(adetB.getAttribute('data-i'))];
            k.adet = Math.min(10, Math.max(1, k.adet + Number(adetB.getAttribute('data-sepet-adet'))));
        } else if (silB) {
            sepet.splice(Number(silB.getAttribute('data-sepet-sil')), 1);
        } else return;
        elaraSepetYaz(sepet);
        ciz();
    });

    document.getElementById('elara-sepet-bosalt').addEventListener('click', function (olay) {
        olay.preventDefault();
        if (!confirm('Sepetteki tüm ürünler çıkarılsın mı?')) return;
        elaraSepetYaz([]);
        ciz();
    });

    document.getElementById('elara-kupon-form').addEventListener('submit', function (olay) {
        olay.preventDefault();
        var kod = document.getElementById('elara-kupon').value.trim().toLocaleUpperCase('en');
        if (ELARA_KUPONLAR[kod]) {
            try { localStorage.setItem('elara_kupon', kod); } catch (e) {}
            elaraBildirim(kod + ' kodu uygulandı: %' + ELARA_KUPONLAR[kod] + ' indirim.');
            ciz();
        } else {
            elaraBildirim('Geçersiz indirim kodu.');
        }
    });
})();

// Ödeme sayfası (checkout.html)
(function () {
    var form = document.getElementById('elara-odeme-form');
    if (!form) return;
    var sepet = elaraSepetOku();
    if (!sepet.length) {
        document.getElementById('elara-odeme-alani').style.display = 'none';
        document.getElementById('elara-odeme-bos').style.display = '';
        return;
    }
    var h = elaraSepetHesap(sepet);
    document.getElementById('elara-odeme-urunler').innerHTML = sepet.map(function (k, i) {
        var u = elaraUrunBul(k.id);
        return '<li>' + String(i + 1).padStart(2, '0') + '. ' + u.ad + ' × ' + k.adet + ' <span>' + elaraFiyat(u.fiyat * k.adet) + '</span></li>';
    }).join('');
    document.getElementById('elara-odeme-toplam').innerHTML =
        '<li>Ara Toplam <span>' + elaraFiyat(h.ara) + '</span></li>' +
        (h.indirim ? '<li>İndirim (' + h.kupon + ') <span>-' + elaraFiyat(h.indirim) + '</span></li>' : '') +
        '<li>Kargo <span>' + (h.kargo ? elaraFiyat(h.kargo) : 'Ücretsiz') + '</span></li>' +
        '<li>Toplam <span>' + elaraFiyat(h.toplam) + '</span></li>';

    form.addEventListener('submit', function (olay) {
        olay.preventDefault();
        var hata = document.getElementById('odeme-hata');
        var eksik = Array.prototype.filter.call(form.querySelectorAll('input[required]'), function (g) { return !g.value.trim(); });
        var mesajlar = [];
        if (eksik.length) mesajlar.push('Lütfen yıldızlı (*) alanların hepsini doldurun.');
        var eposta = document.getElementById('o-eposta').value.trim();
        if (eposta && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta)) mesajlar.push('Geçerli bir e-posta adresi yazın.');
        if (!document.getElementById('o-sozlesme').checked) mesajlar.push('Mesafeli satış sözleşmesini onaylamalısınız.');
        if (mesajlar.length) {
            hata.innerHTML = mesajlar.join('<br>');
            hata.style.display = 'block';
            if (eksik[0]) eksik[0].focus();
            window.scrollTo({ top: hata.getBoundingClientRect().top + window.scrollY - 160, behavior: 'smooth' });
            return;
        }
        document.getElementById('elara-siparis-no').textContent = 'ELR-' + Date.now().toString().slice(-8);
        document.getElementById('elara-odeme-alani').style.display = 'none';
        document.getElementById('elara-odeme-tamam').style.display = '';
        elaraSepetYaz([]);
        try { localStorage.removeItem('elara_kupon'); } catch (e) {}
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
})();