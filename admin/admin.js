/* =========================================================
   ELARA YÖNETİM PANELİ - admin.js

   Sunucu kodu yazmadan içerik yönetimi:
   - Formlardan girilen veriler tarayıcının localStorage
     hafızasına JSON olarak kaydedilir.
   - Site (js/elara-veri.js) açılırken bu hafızaya bakar; kayıt
     varsa varsayılan verilerin yerine onu kullanır.
   - Gerçek bir projede kaydetme işlemi bir sunucuya (API)
     gönderilir ve veritabanına yazılır. Mantık aynıdır.

   Her bölüm, sayfada kendi alanı varsa çalışır.
   ========================================================= */


/* ---------- Ortak yardımcılar ---------- */

// Veriyi localStorage'a kaydet. Hafıza dolarsa (çok büyük dosya) uyar.
function admKaydet(anahtar, veri) {
    try {
        localStorage.setItem(anahtar, JSON.stringify(veri));
        return true;
    } catch (hata) {
        elaraBildirim('Kaydedilemedi: tarayıcı hafızası dolu. Daha küçük dosyalar deneyin.');
        return false;
    }
}

function admBugun() {
    var t = new Date();
    return t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
}

function admYeniId(dizi) {
    return dizi.reduce(function (en, x) { return Math.max(en, x.id); }, 0) + 1;
}

// Kullanıcının yazdığı metni HTML'e güvenle koymak için (< > gibi karakterleri etkisizleştirir)
function admTemiz(metin) {
    var d = document.createElement('div');
    d.textContent = metin == null ? '' : String(metin);
    return d.innerHTML;
}

// Panelden eklenen görselleri küçültüp sıkıştırır (hafızaya sığsın diye)
function admGorselOku(dosya, enFazla) {
    enFazla = enFazla || 800;
    return new Promise(function (coz, reddet) {
        var okuyucu = new FileReader();
        okuyucu.onload = function () {
            var img = new Image();
            img.onload = function () {
                var oran = Math.min(1, enFazla / Math.max(img.width, img.height));
                var tuval = document.createElement('canvas');
                tuval.width = Math.round(img.width * oran);
                tuval.height = Math.round(img.height * oran);
                var ctx = tuval.getContext('2d');
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, tuval.width, tuval.height);
                ctx.drawImage(img, 0, 0, tuval.width, tuval.height);
                coz(tuval.toDataURL('image/jpeg', 0.82));
            };
            img.onerror = reddet;
            img.src = okuyucu.result;
        };
        okuyucu.onerror = reddet;
        okuyucu.readAsDataURL(dosya);
    });
}

// PDF / Word dosyasını olduğu gibi okur
function admDosyaOku(dosya) {
    return new Promise(function (coz, reddet) {
        var okuyucu = new FileReader();
        okuyucu.onload = function () { coz(okuyucu.result); };
        okuyucu.onerror = reddet;
        okuyucu.readAsDataURL(dosya);
    });
}

var ADM_EK_SINIR_MB = 1.5;

// İletişim formundan gelen örnek şikayet/öneri mesajları (sunucu olmadığı için sabit)
var ADM_ORNEK_MESAJLAR = [
    { id: 1, tur: 'Şikayet', ad: 'Ayşe Demir', eposta: 'ayse.demir@ornek.com', tarih: '2026-11-23', baslik: 'Siparişim geç teslim edildi', icerik: '18 Kasım\'da verdiğim sipariş 5 gün sonra elime ulaştı. Sitede 1-3 iş günü yazıyor. Kampanya döneminde de olsa bilgilendirme yapılmasını beklerdim.' },
    { id: 2, tur: 'Öneri', ad: 'Burcu Yıldız', eposta: 'burcu.y@ornek.com', tarih: '2026-11-22', baslik: 'Beden tablosu eklenmeli', icerik: 'Ürün sayfalarında santimetre cinsinden bir beden tablosu olursa online alışverişte doğru bedeni seçmek çok daha kolay olur.' },
    { id: 3, tur: 'Teşekkür', ad: 'Selin Aydın', eposta: 'selin.aydin@ornek.com', tarih: '2026-11-20', baslik: 'Kadıköy mağazası çok güzel', icerik: 'Yeni açılan Kadıköy mağazanızdaki satış danışmanınız Merve Hanım\'a ilgisi için çok teşekkür ederim.' },
    { id: 4, tur: 'Şikayet', ad: 'Elif Koç', eposta: 'elif.koc@ornek.com', tarih: '2026-11-17', baslik: 'İade ücretim yatmadı', icerik: '10 gün önce iade ettiğim kabanın ücreti hâlâ kartıma yansımadı. Kontrol edebilir misiniz?' },
    { id: 5, tur: 'Öneri', ad: 'Zeynep Kurt', eposta: 'zeynep.kurt@ornek.com', tarih: '2026-11-12', baslik: 'Mobil uygulama', icerik: 'Bir mobil uygulamanız olsa kampanyalardan anında haberdar olabilirdik.' }
];   // PDF ve Word için en fazla dosya boyutu


/* ---------- Ortak arayüz: mobil menü, dosya alanları, çıkış ---------- */
(function () {
    var ac = document.querySelector('.adm-menu-ac');
    var yan = document.querySelector('.adm-yan');
    if (ac && yan) {
        ac.addEventListener('click', function () { yan.classList.toggle('acik'); });
    }

    // Dosya seçilince seçilen dosyaların adını listele
    document.querySelectorAll('.adm-yukle input[type="file"]').forEach(function (giris) {
        var kutu = giris.closest('.adm-yukle');
        var liste = kutu.querySelector('.adm-yukle__liste');
        giris.addEventListener('change', function () {
            if (!liste) return;
            var ikon = kutu.getAttribute('data-ikon') || 'fa-file-o';
            liste.innerHTML = Array.prototype.map.call(giris.files, function (f) {
                return '<li><i class="fa ' + ikon + '"></i> ' + admTemiz(f.name) +
                    ' <small>(' + (f.size / 1024 / 1024).toFixed(2) + ' MB)</small></li>';
            }).join('');
        });
        ['dragenter', 'dragover'].forEach(function (o) { kutu.addEventListener(o, function () { kutu.classList.add('surukle'); }); });
        ['dragleave', 'drop'].forEach(function (o) { kutu.addEventListener(o, function () { kutu.classList.remove('surukle'); }); });
    });

    admRozetGuncelle();
})();

// Okunmamış mesaj sayısını sol menüdeki rozette göster
function admRozetGuncelle() {
    var rozet = document.getElementById('adm-mesaj-rozet');
    if (!rozet) return;
    var n = admMesajlar().filter(function (m) { return !m.okundu; }).length;
    rozet.textContent = n;
    rozet.style.display = n ? '' : 'none';
}


/* =========================================================
   1. GİRİŞ (admin/index.html)
   Sunucu olmadığı için gerçek bir şifre kontrolü yapılamaz.
   Form sadece alanların dolu olup olmadığını kontrol eder.
   ========================================================= */
(function () {
    var form = document.getElementById('adm-giris-form');
    if (!form) return;
    form.addEventListener('submit', function (olay) {
        olay.preventDefault();
        var k = document.getElementById('g-kullanici').value.trim();
        var s = document.getElementById('g-sifre').value;
        var hata = document.getElementById('g-hata');
        if (!k || !s) {
            hata.textContent = 'Kullanıcı adı ve şifre boş bırakılamaz.';
            hata.style.display = 'block';
            return;
        }
        window.location.href = 'panel.html';
    });
})();


/* =========================================================
   2. MESAJLAR (Şikayet ve Öneri formundan gelenler)
   Sunucu olmadığı için iletişim formu e-posta ile gönderilir;
   burada temsilcinin gelen kutusunu temsil eden örnek mesajlar var.
   ========================================================= */


function admMesajlar() {
    var okunan = [];
    try { okunan = JSON.parse(localStorage.getItem('elara_okunan_mesajlar') || '[]'); } catch (e) {}
    return ADM_ORNEK_MESAJLAR.map(function (m) {
        return Object.assign({}, m, { okundu: okunan.indexOf(m.id) !== -1 });
    });
}

function admMesajSatiri(m) {
    return '<button type="button" class="adm-mesaj' + (m.okundu ? '' : ' okunmamis') + '" data-mesaj-id="' + m.id + '">' +
        '<div class="adm-mesaj__ust"><span class="adm-etiket' + (m.tur === 'Şikayet' ? ' adm-etiket--yeni' : '') + '">' + m.tur + '</span>' +
        '<span>' + admTemiz(m.ad) + '</span><time>' + elaraTarih(m.tarih) + '</time></div>' +
        '<strong>' + admTemiz(m.baslik) + '</strong><p>' + admTemiz(m.icerik) + '</p></button>';
}

(function () {
    var liste = document.getElementById('adm-mesaj-listesi');
    if (!liste) return;
    function ciz() { liste.innerHTML = admMesajlar().map(admMesajSatiri).join(''); }
    ciz();
    liste.addEventListener('click', function (olay) {
        var b = olay.target.closest('[data-mesaj-id]');
        if (!b) return;
        var id = Number(b.getAttribute('data-mesaj-id'));
        var m = ADM_ORNEK_MESAJLAR.filter(function (x) { return x.id === id; })[0];
        document.getElementById('mm-tur').textContent = m.tur;
        document.getElementById('mm-baslik').textContent = m.baslik;
        document.getElementById('mm-kimden').textContent = m.ad + ' <' + m.eposta + '> · ' + elaraTarih(m.tarih);
        document.getElementById('mm-icerik').textContent = m.icerik;
        document.getElementById('mm-yanitla').href = 'mailto:' + m.eposta + '?subject=' +
            encodeURIComponent('Ynt: ' + m.baslik) + '&body=' + encodeURIComponent('Sayın ' + m.ad + ',\n\n');
        $('#adm-mesaj-modal').modal('show');
        // okundu olarak işaretle
        var okunan = [];
        try { okunan = JSON.parse(localStorage.getItem('elara_okunan_mesajlar') || '[]'); } catch (e) {}
        if (okunan.indexOf(id) === -1) { okunan.push(id); admKaydet('elara_okunan_mesajlar', okunan); }
        ciz();
        admRozetGuncelle();
    });
})();


/* =========================================================
   3. GÖSTERGE PANELİ (admin/panel.html)
   ========================================================= */
(function () {
    var ozet = document.getElementById('adm-ozet');
    if (!ozet) return;
    var okunmamis = admMesajlar().filter(function (m) { return !m.okundu; }).length;
    var kartlar = [
        ['fa-tags', ELARA_URUNLER.length, 'Ürün', 'urunler.html'],
        ['fa-bullhorn', ELARA_DUYURULAR.length, 'Duyuru', 'duyurular.html'],
        ['fa-picture-o', ELARA_SLIDER.length, 'Slider Görseli', 'slider.html'],
        ['fa-envelope', okunmamis, 'Okunmamış Mesaj', 'mesajlar.html']
    ];
    ozet.innerHTML = kartlar.map(function (k) {
        return '<div class="col-xl-3 col-md-6"><a href="' + k[3] + '" class="adm-stat"><i class="fa ' + k[0] + '"></i>' +
            '<div><strong>' + k[1] + '</strong><span>' + k[2] + '</span></div></a></div>';
    }).join('');

    document.getElementById('adm-son-duyurular').innerHTML = elaraSiraliDuyurular().slice(0, 5).map(function (d) {
        return '<tr><td>' + elaraTarih(d.tarih) + '</td><td><span class="adm-etiket">' + d.tur + '</span></td><td>' + admTemiz(d.baslik) + '</td></tr>';
    }).join('');

    document.getElementById('adm-son-mesajlar').innerHTML = admMesajlar().slice(0, 3).map(admMesajSatiri).join('');
    document.getElementById('adm-son-mesajlar').addEventListener('click', function () { window.location.href = 'mesajlar.html'; });

    // Tüm panel değişikliklerini sil, sitenin ilk hâline dön
    document.getElementById('adm-sifirla').addEventListener('click', function () {
        if (!confirm('Panelden yapılan tüm değişiklikler silinecek ve site ilk hâline dönecek. Emin misiniz?')) return;
        Object.keys(ELARA_DEPO_ANAHTARLARI).forEach(function (k) { localStorage.removeItem(ELARA_DEPO_ANAHTARLARI[k]); });
        localStorage.removeItem('elara_okunan_mesajlar');
        window.location.reload();
    });
})();


/* =========================================================
   4. DUYURULAR (admin/duyurular.html)
   Başlık, içerik ve PDF / Word / resim ekleri ile duyuru ekleme.
   ========================================================= */
(function () {
    var form = document.getElementById('adm-duyuru-form');
    if (!form) return;
    var tablo = document.getElementById('adm-duyuru-tablo');
    document.getElementById('d-tarih').value = admBugun();

    function ciz() {
        tablo.innerHTML = elaraSiraliDuyurular().map(function (d) {
            var ekler = d.ekler.map(function (e) { return '<i class="fa ' + ELARA_EK_IKON[e.tur] + '" title="' + admTemiz(e.ad) + '"></i>'; }).join(' ');
            return '<tr><td>' + elaraTarih(d.tarih) + '</td>' +
                '<td><span class="adm-etiket">' + d.tur + '</span></td>' +
                '<td><strong>' + admTemiz(d.baslik) + '</strong><br><small>' + admTemiz(d.ozet) + '</small></td>' +
                '<td style="color: var(--elara-gul); white-space: nowrap;">' + (ekler || '-') + '</td>' +
                '<td style="white-space: nowrap;"><button type="button" class="adm-btn adm-btn--sil" data-sil="' + d.id + '" aria-label="Sil"><i class="fa fa-trash-o"></i> Sil</button></td></tr>';
        }).join('');
        document.getElementById('adm-duyuru-sayi').textContent = ELARA_DUYURULAR.length + ' duyuru';
    }
    ciz();

    tablo.addEventListener('click', function (olay) {
        var b = olay.target.closest('[data-sil]');
        if (!b) return;
        var id = Number(b.getAttribute('data-sil'));
        var d = ELARA_DUYURULAR.filter(function (x) { return x.id === id; })[0];
        if (!confirm('"' + d.baslik + '" duyurusu silinsin mi?')) return;
        ELARA_DUYURULAR = ELARA_DUYURULAR.filter(function (x) { return x.id !== id; });
        admKaydet(ELARA_DEPO_ANAHTARLARI.duyurular, ELARA_DUYURULAR);
        ciz();
        elaraBildirim('Duyuru silindi.');
    });

    form.addEventListener('submit', function (olay) {
        olay.preventDefault();
        var hata = document.getElementById('d-hata');
        var baslik = document.getElementById('d-baslik').value.trim();
        var icerik = document.getElementById('d-icerik').value.trim();
        var ozet = document.getElementById('d-ozet').value.trim();
        var pdfler = Array.prototype.slice.call(document.getElementById('d-pdf').files);
        var wordler = Array.prototype.slice.call(document.getElementById('d-word').files);
        var resimler = Array.prototype.slice.call(document.getElementById('d-resim').files);

        var hatalar = [];
        if (!baslik) hatalar.push('Başlık zorunludur.');
        if (!icerik) hatalar.push('İçerik zorunludur.');
        pdfler.concat(wordler).forEach(function (f) {
            if (f.size > ADM_EK_SINIR_MB * 1024 * 1024) hatalar.push(f.name + ' çok büyük (en fazla ' + ADM_EK_SINIR_MB + ' MB).');
        });
        if (hatalar.length) { hata.innerHTML = hatalar.join('<br>'); hata.style.display = 'block'; return; }
        hata.style.display = 'none';

        // Dosyaları oku, sonra duyuruyu kaydet
        Promise.all([
            Promise.all(pdfler.map(function (f) { return admDosyaOku(f).then(function (v) { return { tur: 'pdf', ad: f.name, dosya: v }; }); })),
            Promise.all(wordler.map(function (f) { return admDosyaOku(f).then(function (v) { return { tur: 'word', ad: f.name, dosya: v }; }); })),
            Promise.all(resimler.map(function (f) { return admGorselOku(f, 1200).then(function (v) { return { tur: 'resim', ad: f.name.replace(/\.[^.]+$/, '') + '.jpg', dosya: v }; }); }))
        ]).then(function (sonuc) {
            var yeni = {
                id: admYeniId(ELARA_DUYURULAR),
                tarih: document.getElementById('d-tarih').value || admBugun(),
                tur: document.getElementById('d-tur').value,
                baslik: baslik,
                ozet: ozet || icerik.slice(0, 110) + (icerik.length > 110 ? '...' : ''),
                icerik: icerik,
                ekler: sonuc[0].concat(sonuc[1], sonuc[2])
            };
            ELARA_DUYURULAR.push(yeni);
            if (!admKaydet(ELARA_DEPO_ANAHTARLARI.duyurular, ELARA_DUYURULAR)) { ELARA_DUYURULAR.pop(); return; }
            form.reset();
            document.getElementById('d-tarih').value = admBugun();
            form.querySelectorAll('.adm-yukle__liste').forEach(function (l) { l.innerHTML = ''; });
            ciz();
            elaraBildirim('Duyuru yayınlandı. Ana sayfada ve Duyurular sayfasında görünüyor.');
        }).catch(function () {
            elaraBildirim('Dosyalar okunamadı, lütfen tekrar deneyin.');
        });
    });
})();


/* =========================================================
   5. ÜRÜNLER (admin/urunler.html)
   ========================================================= */
(function () {
    var form = document.getElementById('adm-urun-form');
    if (!form) return;
    var tablo = document.getElementById('adm-urun-tablo');

    // Kategori seçeneklerini veriden doldur
    document.getElementById('u-kategori').innerHTML = Object.keys(ELARA_KATEGORILER).map(function (k) {
        return '<option value="' + k + '">' + ELARA_KATEGORILER[k] + '</option>';
    }).join('');

    function ciz() {
        tablo.innerHTML = ELARA_URUNLER.map(function (u) {
            return '<tr><td><img class="adm-tablo__gorsel" src="' + (u.gorseller[0].indexOf('data:') === 0 ? '' : '../') + u.gorseller[0] + '" alt=""></td>' +
                '<td><strong>' + admTemiz(u.ad) + '</strong><br><small>ELR-' + String(u.id).padStart(4, '0') + '</small></td>' +
                '<td>' + ELARA_KATEGORILER[u.kategori] + '</td>' +
                '<td style="white-space: nowrap;">' + elaraFiyat(u.fiyat) + (u.eskiFiyat ? '<br><small><s>' + elaraFiyat(u.eskiFiyat) + '</s></small>' : '') + '</td>' +
                '<td>' + (u.etiket ? '<span class="adm-etiket' + (u.etiket === 'Yeni' ? ' adm-etiket--yeni' : '') + '">' + u.etiket + '</span>' : '-') + '</td>' +
                '<td>' + (u.vitrin ? '<i class="fa fa-check" style="color:#2e7d32" title="Ana sayfada öne çıkan"></i>' : '') + '</td>' +
                '<td style="white-space: nowrap;"><a class="adm-btn adm-btn--acik adm-btn--kucuk" href="../shop-details.html?id=' + u.id + '" target="_blank"><i class="fa fa-eye"></i></a> ' +
                '<button type="button" class="adm-btn adm-btn--sil" data-sil="' + u.id + '" aria-label="Sil"><i class="fa fa-trash-o"></i></button></td></tr>';
        }).join('');
        document.getElementById('adm-urun-sayi').textContent = ELARA_URUNLER.length + ' ürün';
    }
    ciz();

    tablo.addEventListener('click', function (olay) {
        var b = olay.target.closest('[data-sil]');
        if (!b) return;
        var id = Number(b.getAttribute('data-sil'));
        var u = elaraUrunBul(id);
        if (!confirm('"' + u.ad + '" ürünü silinsin mi?')) return;
        ELARA_URUNLER = ELARA_URUNLER.filter(function (x) { return x.id !== id; });
        // Bu ürüne bağlı slayt varsa onu da kaldır
        ELARA_SLIDER = ELARA_SLIDER.filter(function (s) { return s.urunId !== id; });
        admKaydet(ELARA_DEPO_ANAHTARLARI.urunler, ELARA_URUNLER);
        admKaydet(ELARA_DEPO_ANAHTARLARI.slider, ELARA_SLIDER);
        ciz();
        elaraBildirim('Ürün silindi.');
    });

    // Seçilen görsellerin önizlemesi
    document.getElementById('u-gorsel').addEventListener('change', function () {
        var alan = document.getElementById('u-onizleme');
        alan.innerHTML = '';
        Array.prototype.forEach.call(this.files, function (f) {
            admGorselOku(f, 200).then(function (v) { alan.innerHTML += '<img src="' + v + '" alt="">'; });
        });
    });

    form.addEventListener('submit', function (olay) {
        olay.preventDefault();
        var hata = document.getElementById('u-hata');
        var ad = document.getElementById('u-ad').value.trim();
        var fiyat = parseFloat(document.getElementById('u-fiyat').value);
        var eski = parseFloat(document.getElementById('u-eski').value);
        var dosyalar = Array.prototype.slice.call(document.getElementById('u-gorsel').files);
        var hatalar = [];
        if (!ad) hatalar.push('Ürün adı zorunludur.');
        if (!(fiyat > 0)) hatalar.push('Geçerli bir fiyat girin.');
        if (eski && eski <= fiyat) hatalar.push('Eski fiyat, satış fiyatından yüksek olmalı.');
        if (!dosyalar.length) hatalar.push('En az bir ürün görseli seçin.');
        if (hatalar.length) { hata.innerHTML = hatalar.join('<br>'); hata.style.display = 'block'; return; }
        hata.style.display = 'none';

        Promise.all(dosyalar.slice(0, 4).map(function (f) { return admGorselOku(f, 800); })).then(function (gorseller) {
            var kategori = document.getElementById('u-kategori').value;
            var ozellikler = {};
            var malzemeAdi = (kategori === 'canta' || kategori === 'ayakkabi') ? 'Malzeme' : 'Kumaş';
            var bedenAdi = kategori === 'ayakkabi' ? 'Numaralar' : (kategori === 'canta' ? 'Ölçüler' : 'Bedenler');
            if (document.getElementById('u-kumas').value.trim()) ozellikler[malzemeAdi] = document.getElementById('u-kumas').value.trim();
            if (document.getElementById('u-renkler').value.trim()) ozellikler['Renk'] = document.getElementById('u-renkler').value.trim();
            if (document.getElementById('u-bedenler').value.trim()) ozellikler[bedenAdi] = document.getElementById('u-bedenler').value.trim();
            if (document.getElementById('u-bakim').value.trim()) ozellikler['Bakım'] = document.getElementById('u-bakim').value.trim();

            var etiket = document.getElementById('u-etiket').value || (eski ? 'İndirim' : null);
            var yeni = {
                id: admYeniId(ELARA_URUNLER),
                ad: ad,
                kategori: kategori,
                fiyat: fiyat,
                eskiFiyat: eski || null,
                etiket: etiket,
                grup: eski ? 'hot-sales' : 'new-arrivals',
                vitrin: document.getElementById('u-vitrin').checked,
                puan: Number(document.getElementById('u-puan').value),
                gorseller: gorseller,
                aciklama: document.getElementById('u-aciklama').value.trim() || ad,
                ozellikler: ozellikler
            };
            ELARA_URUNLER.push(yeni);
            if (!admKaydet(ELARA_DEPO_ANAHTARLARI.urunler, ELARA_URUNLER)) { ELARA_URUNLER.pop(); return; }
            form.reset();
            document.getElementById('u-onizleme').innerHTML = '';
            ciz();
            elaraBildirim('"' + ad + '" eklendi. Ürünler sayfasında görünüyor.');
        });
    });
})();


/* =========================================================
   6. SLIDER (admin/slider.html)
   ========================================================= */
(function () {
    var alan = document.getElementById('adm-slider-listesi');
    if (!alan) return;

    function urunSecenekleri(secili) {
        return ELARA_URUNLER.map(function (u) {
            return '<option value="' + u.id + '"' + (u.id === secili ? ' selected' : '') + '>' + admTemiz(u.ad) + ' (' + elaraFiyat(u.fiyat) + ')</option>';
        }).join('');
    }

    function ciz() {
        alan.innerHTML = ELARA_SLIDER.map(function (s, i) {
            var u = elaraUrunBul(s.urunId) || ELARA_URUNLER[0];
            var gorsel = u.gorseller[0].indexOf('data:') === 0 ? u.gorseller[0] : '../' + u.gorseller[0];
            return '<div class="adm-kart adm-form" data-slayt="' + i + '">' +
                '<div class="adm-kart__baslik"><h3>' + (i + 1) + '. Slayt</h3>' +
                '<button type="button" class="adm-btn adm-btn--sil" data-slayt-sil="' + i + '"><i class="fa fa-trash-o"></i> Kaldır</button></div>' +
                '<div class="row"><div class="col-md-3"><img src="' + gorsel + '" alt="" style="width:100%; max-height:220px; object-fit:contain; background:#fff;"></div>' +
                '<div class="col-md-9">' +
                '<label>Bağlı Ürün (tıklanınca bu ürünün detay sayfası açılır)</label><select class="s-urun">' + urunSecenekleri(s.urunId) + '</select>' +
                '<div class="row"><div class="col-md-6"><label>Üst Başlık</label><input type="text" class="s-ust" value="' + admTemiz(s.ustBaslik) + '"></div>' +
                '<div class="col-md-6"><label>Başlık</label><input type="text" class="s-baslik" value="' + admTemiz(s.baslik) + '"></div></div>' +
                '<label>Açıklama Metni</label><textarea class="s-metin" rows="2">' + admTemiz(s.metin) + '</textarea>' +
                '</div></div></div>';
        }).join('');
    }
    ciz();

    // Formdaki değerleri ELARA_SLIDER dizisine aktar
    function oku() {
        alan.querySelectorAll('[data-slayt]').forEach(function (k) {
            var i = Number(k.getAttribute('data-slayt'));
            var urunId = Number(k.querySelector('.s-urun').value);
            var eski = ELARA_SLIDER[i];
            ELARA_SLIDER[i] = {
                urunId: urunId,
                zemin: eski.urunId === urunId ? eski.zemin : '#ffffff',
                // ürün değişmediyse slider'a özel görsel korunur
                gorsel: eski.urunId === urunId ? eski.gorsel : undefined,
                ustBaslik: k.querySelector('.s-ust').value.trim(),
                baslik: k.querySelector('.s-baslik').value.trim(),
                metin: k.querySelector('.s-metin').value.trim()
            };
        });
    }

    alan.addEventListener('change', function (olay) {
        if (olay.target.classList.contains('s-urun')) {
            // Ürün değişince başlığı ürün adıyla doldur
            var k = olay.target.closest('[data-slayt]');
            k.querySelector('.s-baslik').value = elaraUrunBul(Number(olay.target.value)).ad;
            oku(); ciz();
        }
    });
    alan.addEventListener('click', function (olay) {
        var b = olay.target.closest('[data-slayt-sil]');
        if (!b) return;
        if (ELARA_SLIDER.length <= 3) { elaraBildirim('Slider\'da en az 3 slayt olmalı.'); return; }
        oku();
        ELARA_SLIDER.splice(Number(b.getAttribute('data-slayt-sil')), 1);
        ciz();
    });
    document.getElementById('adm-slayt-ekle').addEventListener('click', function () {
        oku();
        var u = ELARA_URUNLER[0];
        ELARA_SLIDER.push({ urunId: u.id, zemin: '#ffffff', ustBaslik: 'Yeni Sezon', baslik: u.ad, metin: u.aciklama.slice(0, 100) });
        ciz();
    });
    document.getElementById('adm-slider-kaydet').addEventListener('click', function () {
        oku();
        if (admKaydet(ELARA_DEPO_ANAHTARLARI.slider, ELARA_SLIDER)) elaraBildirim('Slider kaydedildi. Ana sayfada güncellendi.');
    });
})();


/* =========================================================
   7. İSTATİSTİKLER (admin/istatistikler.html)
   ========================================================= */
(function () {
    var tablo = document.getElementById('adm-istatistik-tablo');
    if (!tablo) return;
    tablo.innerHTML = ELARA_ISTATISTIK.ozet.map(function (o, i) {
        return '<tr><td><i class="fa ' + o.ikon + '" style="color: var(--elara-gul); font-size: 18px;"></i></td>' +
            '<td><input type="text" class="i-etiket" data-i="' + i + '" value="' + admTemiz(o.etiket) + '" aria-label="Etiket"></td>' +
            '<td><input type="number" class="i-sayi" data-i="' + i + '" value="' + o.sayi + '" min="0" aria-label="Değer"></td>' +
            '<td><select class="i-ek" data-i="' + i + '" aria-label="Ek">' +
            ['', '+', '%'].map(function (e) { return '<option value="' + e + '"' + (o.ek === e ? ' selected' : '') + '>' + (e || 'yok') + '</option>'; }).join('') +
            '</select></td></tr>';
    }).join('');
    document.getElementById('adm-istatistik-kaydet').addEventListener('click', function () {
        ELARA_ISTATISTIK.ozet.forEach(function (o, i) {
            o.etiket = tablo.querySelector('.i-etiket[data-i="' + i + '"]').value.trim() || o.etiket;
            o.sayi = Number(tablo.querySelector('.i-sayi[data-i="' + i + '"]').value) || 0;
            o.ek = tablo.querySelector('.i-ek[data-i="' + i + '"]').value;
        });
        if (admKaydet(ELARA_DEPO_ANAHTARLARI.istatistikOzet, ELARA_ISTATISTIK.ozet)) elaraBildirim('Rakamlar kaydedildi. Sayılarla Elara sayfasında güncellendi.');
    });
})();


/* =========================================================
   8. SAYFA İÇERİKLERİ (admin/sayfalar.html)
   Hakkımızda, Misyon-Vizyon ve iletişim bilgileri formları.
   Bu sayfalar HTML'e doğrudan yazıldığı için bu formlar
   arayüz tasarımıdır; kaydet butonu bilgi mesajı gösterir.
   ========================================================= */
document.querySelectorAll('.adm-demo-form').forEach(function (form) {
    form.addEventListener('submit', function (olay) {
        olay.preventDefault();
        var bos = Array.prototype.filter.call(form.querySelectorAll('[required]'), function (g) { return !g.value.trim(); });
        if (bos.length) { bos[0].focus(); elaraBildirim('Lütfen zorunlu (*) alanları doldurun.'); return; }
        elaraBildirim((form.getAttribute('data-ad') || 'İçerik') + ' kaydedildi.');
        if (form.querySelector('[required]')) form.reset();
    });
});