/* ==========================================================================
   PRINCIPIA PHYSICA - MODUL PETA KONSEP INTERAKTIF RUANG HAMPA (COSMIC MINDMAP)
   Visualisasi Luas Interkoneksi Konsep Fisika dengan Navigasi Pan & Zoom
   Aesthetic: Deep Space Vacuum / Galaksi Mekanika Klasik
   ========================================================================== */

(function () {
  'use strict';

  // 1. Data Konstelasi Peta Konsep Kinematika
  const DATA_KINEMATIKA = {
    id: 'gerak',
    judul: 'Kinematika Gerak',
    zoomLabelId: 'zoomValGerak',
    nodes: [
      {
        id: 'root',
        subId: null,
        label: 'Kinematika Gerak',
        sub: 'Studi Gerak Tanpa Penyebab',
        rumus: 'r(t) -> v(t) -> a(t)',
        badge: 'Prinsip Induk',
        wx: -420,
        wy: 0,
        warna: '#6c8ef5'
      },
      {
        id: 'glbb',
        subId: 'glbb',
        label: 'Gerak Lurus (GLBB)',
        sub: 'Percepatan Konstan',
        rumus: 'v = v₀ + a·t',
        badge: '1D Horizontal',
        wx: -80,
        wy: -190,
        warna: '#4f72dc'
      },
      {
        id: 'gjb',
        subId: 'gjb',
        label: 'Gerak Jatuh Bebas (GJB)',
        sub: 'Gravitasi Searah',
        rumus: 'v = g·t | h = ½g·t²',
        badge: 'v₀ = 0 | a = +g',
        wx: 320,
        wy: -230,
        warna: '#38a169'
      },
      {
        id: 'gva',
        subId: 'gva',
        label: 'Gerak Vertikal Atas (GVA)',
        sub: 'Perlambatan Gravitasi',
        rumus: 'v = v₀ - g·t',
        badge: 'v₀ > 0 | a = -g',
        wx: -80,
        wy: 190,
        warna: '#e53e3e'
      },
      {
        id: 'parabola',
        subId: 'parabola',
        label: 'Gerak Parabola',
        sub: 'Sintesis Dua Dimensi',
        rumus: 'GLB(X) + GLBB(Y)',
        badge: '2 Dimensi Bebas',
        wx: 340,
        wy: 170,
        warna: '#d69e2e'
      }
    ],
    edges: [
      { from: 'root', to: 'glbb', label: 'Percepatan konstan (a = tetap)' },
      { from: 'glbb', to: 'gjb', label: 'Orientasi vertikal searah gravitasi (v₀ = 0, a = +g)' },
      { from: 'glbb', to: 'gva', label: 'Dilempar vertikal melawan gravitasi (v₀ > 0, a = -g)' },
      { from: 'gva', to: 'gjb', label: 'Transisi di puncak (v = 0 -> jatuh bebas)', lengkung: -0.3 },
      { from: 'glbb', to: 'parabola', label: 'Komponen sumbu horisontal (GLB kecepatan tetap)' },
      { from: 'gva', to: 'parabola', label: 'Komponen sumbu vertikal fase naik' },
      { from: 'gjb', to: 'parabola', label: 'Komponen sumbu vertikal fase turun' }
    ],
    ulasan: {
      root: {
        judul: 'Intisari Kinematika Gerak',
        deskripsi: 'Kinematika adalah cabang mekanika klasik yang mendeskripsikan posisi, kecepatan, dan percepatan benda tanpa mempersoalkan gaya penyebabnya.',
        asal: 'Turunan kalkulus dari vektor perpindahan terhadap waktu: v = dr/dt, a = dv/dt.',
        hubungan: 'Mendasari seluruh bentuk lintasan satu dimensi (garis lurus horisontal dan vertikal) hingga sintesis lintasan kurva dua dimensi pada gerak peluru (parabola).'
      },
      glbb: {
        judul: 'Hubungan GLBB dengan Gerak Lain',
        deskripsi: 'GLBB adalah bentuk umum gerak satu dimensi dengan percepatan tetap (a = konstan). Dari rumus GLBB, seluruh gerak satu dimensi lainnya diturunkan.',
        asal: 'Berasal dari integrasi percepatan konstan a terhadap waktu t.',
        hubungan: 'Jika a diganti percepatan gravitasi bumi g dan gerak dibatasi pada sumbu vertikal, GLBB bertransformasi menjadi Gerak Jatuh Bebas (jika dilepas tanpa kecepatan awal) atau Gerak Vertikal Atas (jika diberi kecepatan awal ke atas).'
      },
      gjb: {
        judul: 'Keterkaitan Gerak Jatuh Bebas (GJB)',
        deskripsi: 'GJB adalah kasus khusus GLBB vertikal di mana benda jatuh semata-mata akibat tarikan gravitasi bumi tanpa kecepatan awal (v₀ = 0).',
        asal: 'Diturunkan langsung dari GLBB dengan menetapkan v₀ = 0 dan percepatan a = +g.',
        hubungan: 'Merupakan kelanjutan tak terpisahkan dari Gerak Vertikal Atas: saat benda di GVA mencapai titik tertinggi (v = 0), fase selanjutnya menuju tanah secara fisis identik dengan Gerak Jatuh Bebas.'
      },
      gva: {
        judul: 'Keterkaitan Gerak Vertikal Atas (GVA)',
        deskripsi: 'GVA terjadi saat benda dilempar vertikal ke atas dengan kecepatan awal v₀ > 0 melawan arah medan gravitasi bumi (a = -g).',
        asal: 'Diturunkan dari GLBB dengan percepatan bernilai negatif terhadap arah gerak mula-mula.',
        hubungan: 'Di titik puncak (h = h_max), kecepatan vertikal sesaat bernilai nol (v = 0). Titik puncak ini menjadi batas akhir GVA dan sekaligus titik awal bagi Gerak Jatuh Bebas (GJB). Pada gerak parabola, sumbu-Y mengikuti persis hukum GVA ini.'
      },
      parabola: {
        judul: 'Keterkaitan Gerak Parabola',
        deskripsi: 'Gerak parabola adalah perpaduan dua gerak independen yang berlangsung simultan pada bidang dua dimensi: sumbu horisontal (X) dan sumbu vertikal (Y).',
        asal: 'Sintesis dari GLB pada sumbu horisontal dan GLBB (GVA dan GJB) pada sumbu vertikal.',
        hubungan: 'Kecepatan horizontal (vx = v₀·cosθ) selalu konstan karena tidak ada percepatan horizontal (ax = 0). Sementara kecepatan vertikal (vy = v₀·sinθ - g·t) dipengaruhi gravitasi, identik dengan gerak vertikal atas saat naik dan jatuh bebas saat turun.'
      }
    }
  };

  // 2. Data Konstelasi Peta Konsep Dinamika Gerak
  const DATA_DINAMIKA = {
    id: 'dinamika',
    judul: 'Dinamika Gerak & Hukum Newton',
    zoomLabelId: 'zoomValDinamika',
    nodes: [
      {
        id: 'root',
        subId: null,
        label: 'Dinamika Gerak',
        sub: 'Penyebab Gerak & Gaya',
        rumus: 'F = dp/dt',
        badge: 'Prinsip Induk',
        wx: -600,
        wy: 0,
        warna: '#6c8ef5'
      },
      {
        id: 'newton1',
        subId: 'newton1',
        label: 'Hukum I Newton',
        sub: 'Prinsip Kelembaman (Inersia)',
        rumus: 'ΣF = 0 -> a = 0',
        badge: 'Kerangka Inersial',
        wx: -240,
        wy: -270,
        warna: '#4f72dc'
      },
      {
        id: 'newton2',
        subId: 'newton2',
        label: 'Hukum II Newton',
        sub: 'Hukum Fundamental Dinamika',
        rumus: 'ΣF = m·a',
        badge: 'Pondasi Sistem',
        wx: -240,
        wy: 0,
        warna: '#3182ce'
      },
      {
        id: 'newton3',
        subId: 'newton3',
        label: 'Hukum III Newton',
        sub: 'Aksi dan Reaksi',
        rumus: 'F_aksi = -F_reaksi',
        badge: 'Pasangan Interaksi',
        wx: -240,
        wy: 270,
        warna: '#805ad5'
      },
      {
        id: 'bidang_miring',
        subId: 'bidang_miring',
        label: 'Bidang Miring',
        sub: 'Uraian Komponen Gaya',
        rumus: 'a = g(sinθ - μcosθ)',
        badge: 'Aplikasi Hk II',
        wx: 160,
        wy: -270,
        warna: '#38a169'
      },
      {
        id: 'tali',
        subId: 'tali',
        label: 'Sistem Tali',
        sub: 'Gaya Tegangan Internal',
        rumus: 'a = F / (m₁ + m₂)',
        badge: 'Sistem Terhubung',
        wx: 160,
        wy: 0,
        warna: '#2b6cb0'
      },
      {
        id: 'katrol',
        subId: 'katrol',
        label: 'Katrol Atwood',
        sub: 'Diferensial Beban Gravitasi',
        rumus: 'a = (m₁-m₂)g / (m₁+m₂)',
        badge: 'Mesin Atwood',
        wx: 160,
        wy: 270,
        warna: '#b7791f'
      },
      {
        id: 'lenting_sempurna',
        subId: 'lenting_sempurna',
        label: 'Lenting Sempurna',
        sub: 'Kekekalan Momentum & Ek',
        rumus: 'e = 1 | ΔEk = 0',
        badge: 'Energi Kekal',
        wx: 580,
        wy: -270,
        warna: '#319795'
      },
      {
        id: 'lenting_sebagian',
        subId: 'lenting_sebagian',
        label: 'Lenting Sebagian',
        sub: 'Disipasi Energi Sebagian',
        rumus: '0 < e < 1 | ΔEk < 0',
        badge: 'Disipasi Kalor',
        wx: 580,
        wy: 0,
        warna: '#dd6b20'
      },
      {
        id: 'tidak_lenting',
        subId: 'tidak_lenting',
        label: 'Tidak Lenting Sama Sekali',
        sub: 'Benda Menyatu Pasca-Tumbukan',
        rumus: 'e = 0 | v₁\' = v₂\'',
        badge: 'Disipasi Maksimum',
        wx: 580,
        wy: 270,
        warna: '#e53e3e'
      }
    ],
    edges: [
      { from: 'root', to: 'newton1', label: 'Kasus setimbang statis/dinamis' },
      { from: 'root', to: 'newton2', label: 'Penyebab perubahan momentum' },
      { from: 'root', to: 'newton3', label: 'Hukum aksi-reaksi interaksi' },
      { from: 'newton1', to: 'newton2', label: 'Kondisi batas (ΣF = 0 -> a = 0)' },
      { from: 'newton2', to: 'bidang_miring', label: 'Proyeksi gaya berat ke sumbu miring' },
      { from: 'newton2', to: 'tali', label: 'Percepatan bersama dua benda terhubung' },
      { from: 'newton2', to: 'katrol', label: 'Momen selisih gaya berat beban' },
      { from: 'newton3', to: 'tali', label: 'Tegangan aksi-reaksi internal tali' },
      { from: 'newton3', to: 'katrol', label: 'Tegangan tali gantung penyeimbang' },
      { from: 'newton3', to: 'lenting_sempurna', label: 'Integral gaya kontak: ∫ F dt = Δp (Kekekalan Momentum)' },
      { from: 'lenting_sempurna', to: 'lenting_sebagian', label: 'Disipasi energi kinetik mekanik (0 < e < 1)' },
      { from: 'lenting_sebagian', to: 'tidak_lenting', label: 'Restitusi lenyap (e = 0, kedua massa menyatu)' }
    ],
    ulasan: {
      root: {
        judul: 'Intisari Dinamika Gerak',
        deskripsi: 'Dinamika adalah cabang mekanika yang mempelajari hubungan sebab-akibat antara gaya-gaya yang bekerja pada benda dengan keadaan gerak yang dihasilkannya.',
        asal: 'Dirumuskan oleh Sir Isaac Newton melalui Hukum Gerak Newton dan Hukum Gravitasi Universal.',
        hubungan: 'Menghubungkan gaya luar F dengan percepatan a (Hukum II), yang kemudian menjadi masukan utama bagi persamaan kinematika posisi dan kecepatan benda.'
      },
      newton1: {
        judul: 'Hukum I Newton (Inersia)',
        deskripsi: 'Setiap benda tetap dalam keadaan diam atau bergerak lurus beraturan kecuali jika dipaksa mengubah keadaan itu oleh gaya-gaya yang bekerja padanya.',
        asal: 'Eksperimen bidang miring Galileo Galilei tentang kecenderungan benda mempertahankan gerak.',
        hubungan: 'Menetapkan kerangka acuan inersial. Merupakan kasus khusus dari Hukum II Newton ketika resultan gaya eksternal sama dengan nol (ΣF = 0).'
      },
      newton2: {
        judul: 'Hukum II Newton (Percepatan)',
        deskripsi: 'Laju perubahan momentum benda sebanding dengan gaya netto yang bekerja padanya dan berlangsung searah dengan garis lurus kerja gaya tersebut: F = m·a.',
        asal: 'Generalisasi hubungan gaya, massa benda, dan percepatan.',
        hubungan: 'Menjadi inti pemecahan seluruh persoalan sistem mekanik: Bidang Miring, Sistem Sambungan Tali, dan Katrol Atwood semuanya dipecahkan dengan menerapkan ΣF = m·a pada diagram benda bebas.'
      },
      newton3: {
        judul: 'Hukum III Newton (Aksi - Reaksi)',
        deskripsi: 'Untuk setiap aksi selalu ada reaksi yang sama besar dan berlawanan arah. Gaya-gaya interaksi antara dua benda selalu terjadi berpasangan.',
        asal: 'Prinsip simetri interaksi mekanik alam semesta.',
        hubungan: 'Menjelaskan timbulnya tegangan tali pada sistem terhubung dan gaya normal bidang. Saat dua benda bertumbukan, pasangan gaya aksi-reaksi yang berlangsung selama waktu kontak melahirkan HUKUM KEKEKALAN MOMENTUM.'
      },
      bidang_miring: {
        judul: 'Aplikasi Hukum II: Bidang Miring',
        deskripsi: 'Menerapkan Hukum II Newton pada benda yang berada di atas bidang bersudut θ dengan menguraikan gaya berat mg ke sumbu sejajar dan tegak lurus bidang.',
        asal: 'Proyeksi vektor gaya berat w = mg sinθ (sejajar) dan w = mg cosθ (tegak lurus).',
        hubungan: 'Gaya tekan normal N = mg cosθ menentukan besar gaya gesek maksimum f_s = μ_s·N atau f_k = μ_k·N. Mengurangi percepatan jatuh bebas g menjadi g·sinθ.'
      },
      tali: {
        judul: 'Aplikasi Hukum II & III: Sistem Sambungan Tali',
        deskripsi: 'Dua atau lebih balok dihubungkan seutas tali dan ditarik gaya luar F. Tegangan tali T bertindak sebagai gaya aksi-reaksi internal.',
        asal: 'Analisis diagram benda bebas gabungan dan terpisah.',
        hubungan: 'Percepatan kedua benda seragam karena panjang tali tetap (a = F / (m₁ + m₂)). Tegangan tali internal tidak mempengaruhi percepatan total sistem gabungan.'
      },
      katrol: {
        judul: 'Aplikasi Hukum II & III: Katrol Atwood',
        deskripsi: 'Dua massa m₁ dan m₂ digantungkan pada tali tak bermassa yang melewati katrol licin tanpa gesekan.',
        asal: 'Perpaduan gaya berat kedua benda yang berlawanan arah putar pada katrol.',
        hubungan: 'Selisih gaya berat (m₁ - m₂)g menjadi gaya pendorong netto, menggerakkan massa total (m₁ + m₂). Merupakan demonstrasi klasik percepatan terkendali di laboratorium fisika.'
      },
      lenting_sempurna: {
        judul: 'Keterkaitan Tumbukan Lenting Sempurna',
        deskripsi: 'Tumbukan di mana tidak ada energi mekanik yang terbuang menjadi panas, bunyi, atau deformasi permanen bentuk benda.',
        asal: 'Lahir dari integrasi gaya kontak Hukum III Newton (Kekekalan Momentum) ditambah kondisi elastisitas sempurna (Kekekalan Energi Kinetik).',
        hubungan: 'Memiliki koefisien restitusi maksimum e = 1. Menjadi batas acuan ideal untuk analisis tumbukan lenting sebagian dan tidak lenting.'
      },
      lenting_sebagian: {
        judul: 'Keterkaitan Tumbukan Lenting Sebagian',
        deskripsi: 'Kasus tumbukan yang paling umum di dunia nyata: momentum total sistem tetap kekal, namun sebagian energi kinetik berubah menjadi kalor, bunyi, dan deformasi.',
        asal: 'Kekekalan momentum tetap berlaku karena gaya interaksi murni internal, namun koefisien restitusi tereduksi (0 < e < 1).',
        hubungan: 'Terletak di antara elastisitas sempurna (e = 1) dan kondisi tidak lenting sama sekali (e = 0). Kecepatan relatif menjauh lebih kecil dibanding kecepatan relatif mendekat.'
      },
      tidak_lenting: {
        judul: 'Keterkaitan Tumbukan Tidak Lenting Sama Sekali',
        deskripsi: 'Tumbukan di mana kedua benda menempel dan bergerak bersama dengan kecepatan akhir yang sama persis setelah bertumbukan.',
        asal: 'Koefisien restitusi bernilai nol (e = 0) karena deformasi maksimum tanpa pemulihan bentuk.',
        hubungan: 'Disipasi energi kinetik mekanik mencapai nilai paling maksimal yang diizinkan oleh hukum kekekalan momentum. Hubungan akhir v₁\' = v₂\' = (m₁v₁ + m₂v₂) / (m₁ + m₂).'
      }
    }
  };


  // 3. Data Konstelasi Peta Konsep Termodinamika
  const DATA_TERMODINAMIKA = {
    id: 'termodinamika',
    judul: 'Termodinamika & Teori Kinetik Gas',
    zoomLabelId: 'zoomValTermo',
    nodes: [
      {
        id: 'root',
        subId: null,
        label: 'Termodinamika',
        sub: 'Studi Kalor, Energi & Usaha',
        rumus: 'ΔU = Q − W',
        badge: 'Prinsip Induk',
        wx: -560,
        wy: 0,
        warna: '#748ab3'
      },
      {
        id: 'suhu_kalor',
        subId: 'suhu_kalor',
        label: 'Suhu & Kalor',
        sub: 'Asas Black & Keseimbangan',
        rumus: 'Q = m·c·ΔT',
        badge: 'Termometri',
        wx: -180,
        wy: -220,
        warna: '#4f72dc'
      },
      {
        id: 'hukum_termo',
        subId: 'hukum_termo',
        label: 'Hukum Termodinamika',
        sub: 'Hukum 0, 1, 2, 3 Termo',
        rumus: 'ΔU = Q − W | ΔS >= 0',
        badge: 'Kekekalan Energi',
        wx: -180,
        wy: 200,
        warna: '#e53e3e'
      },
      {
        id: 'gas_ideal',
        subId: 'gas_ideal',
        label: 'Teori Kinetik Gas',
        sub: '4 Proses Piston Silinder',
        rumus: 'P·V = n·R·T',
        badge: 'Isobarik/Isokhorik/dll',
        wx: 190,
        wy: -170,
        warna: '#38a169'
      },
      {
        id: 'mesin_carnot',
        subId: 'mesin_carnot',
        label: 'Mesin Carnot',
        sub: 'Siklus Reversibel 4 Tahap',
        rumus: 'η = 1 − Tc/Th',
        badge: 'Efisiensi Ideal',
        wx: 190,
        wy: 190,
        warna: '#d69e2e'
      },
      {
        id: 'penerapan_termo',
        subId: 'penerapan_termo',
        label: 'Penerapan Nyata',
        sub: 'Mesin Pendingin & PLTU',
        rumus: 'COP = Qc / Win',
        badge: 'Aplikasi Siklus',
        wx: 570,
        wy: 0,
        warna: '#319795'
      }
    ],
    edges: [
      { from: 'root', to: 'suhu_kalor', label: 'Fondasi termal makroskopis' },
      { from: 'root', to: 'hukum_termo', label: 'Prinsip kekekalan energi dasar' },
      { from: 'suhu_kalor', to: 'hukum_termo', label: 'Hukum Ke-0: Kesetimbangan Termal' },
      { from: 'hukum_termo', to: 'gas_ideal', label: 'Usaha ekspansi gas (W = P·ΔV)' },
      { from: 'gas_ideal', to: 'mesin_carnot', label: 'Perpaduan Isotermis & Adiabatik' },
      { from: 'hukum_termo', to: 'mesin_carnot', label: 'Hukum Ke-2: Pembatasan efisiensi kalor' },
      { from: 'mesin_carnot', to: 'penerapan_termo', label: 'Siklus terbalik (Kulkas) & Siklus uap (PLTU)' }
    ],
    ulasan: {
      root: {
        judul: 'Intisari Termodinamika',
        deskripsi: 'Termodinamika adalah cabang fisika yang mempelajari hubungan antara kalor, usaha, suhu, dan perubahan energi dalam sistem partikel berskala besar.',
        asal: 'Lahir dari penelitian mesin uap pada abad ke-18 dan ke-19 oleh Sadi Carnot, Joule, Clausius, dan Kelvin.',
        hubungan: 'Menghubungkan sifat mikroskopis molekul gas (teori kinetik) dengan besaran makroskopis terukur seperti tekanan, volume, dan temperatur.'
      },
      suhu_kalor: {
        judul: 'Suhu, Kalor & Keseimbangan Termal',
        deskripsi: 'Suhu adalah ukuran derajat panas dinginnya suatu benda, sedangkan kalor adalah energi termal yang berpindah akibat adanya perbedaan suhu.',
        asal: 'Asas Black (Joseph Black): kalor yang dilepas oleh zat yang bersuhu tinggi sama dengan kalor yang diserap oleh zat bersuhu rendah (Q_lepas = Q_terima).',
        hubungan: 'Mendasari Hukum Ke-0 Termodinamika: jika dua sistem berada dalam keseimbangan termal dengan sistem ketiga, maka keduanya berada dalam keseimbangan termal satu sama lain.'
      },
      hukum_termo: {
        judul: 'Hukum-Hukum Termodinamika',
        deskripsi: 'Hukum 1 menyatakan kekekalan energi (ΔU = Q − W). Hukum 2 menyatakan bahwa kalor tidak dapat mengalir spontan dari benda dingin ke benda panas tanpa kerja luar, dan entropi alam semesta selalu meningkat.',
        asal: 'Eksperimen kesetaraan mekanik-kalor oleh James Prescott Joule dan formulasi entropi oleh Rudolf Clausius.',
        hubungan: 'Membatasi efisiensi seluruh konverter energi di alam: tidak mungkin ada mesin yang mengubah seluruh kalor menjadi kerja (Perpetual Motion Machine of the Second Kind).'
      },
      gas_ideal: {
        judul: 'Teori Kinetik Gas & 4 Proses Termal',
        deskripsi: 'Menjelaskan perilaku gas dalam silinder piston melalui 4 proses dasar: Isobarik (P tetap), Isokhorik (V tetap, W = 0), Isotermis (T tetap, ΔU = 0), dan Adiabatik (Q = 0, W = −ΔU).',
        asal: 'Persamaan keadaan gas ideal P·V = n·R·T dan model tumbukan elastis molekul gas.',
        hubungan: 'Keempat proses ini menjadi bata pembangun dari siklus termodinamika lengkap (Carnot, Otto, Diesel, Rankine).'
      },
      mesin_carnot: {
        judul: 'Mesin Carnot & Siklus Reversibel',
        deskripsi: 'Siklus teoretis ideal 4 langkah (2 ekspansi isotermis-adiabatik dan 2 kompresi isotermis-adiabatik) yang menetapkan batas atas efisiensi termal tertinggi yang mungkin dicapai mesin kalor.',
        asal: 'Dianalisis oleh insinyur Prancis Nicolas Léonard Sadi Carnot pada tahun 1824.',
        hubungan: 'Efisiensi hanya bergantung pada suhu tandon panas Th dan tandon dingin Tc: η = 1 − (Tc / Th). Menjadi tolok ukur efisiensi mesin mobil dan pembangkit listrik modern.'
      },
      penerapan_termo: {
        judul: 'Penerapan Nyata: Kulkas & Pembangkit Uap',
        deskripsi: 'Prinsip termodinamika diterapkan pada mesin pendingin kulkas/AC (memompa kalor keluar dengan masukan kerja kompresor) dan turbin pembangkit listrik tenaga uap PLTU (siklus Rankine).',
        asal: 'Penerapan langsung dari siklus termal bolak-balik (siklus pendingin terbalik) dan siklus pemanasan uap air bertekanan tinggi.',
        hubungan: 'Menunjukkan bagaimana hukum abstrak termodinamika menggerakkan 80% pasokan listrik dunia dan menjaga rantai pasok makanan/kesehatan modern.'
      }
    }
  };


  // 4. Data Konstelasi Peta Konsep Optik Geometri & Fisis
  const DATA_OPTIK = {
    id: 'optik',
    judul: 'Optik Geometri & Fisis',
    zoomLabelId: 'zoomValOptik',
    nodes: [
      {
        id: 'root',
        subId: null,
        label: 'Optik & Cahaya',
        sub: 'Studi Sifat & Perambatan Cahaya',
        rumus: 'c = 3×10⁸ m/s | v = λ·f',
        badge: 'Prinsip Induk',
        wx: -560,
        wy: 0,
        warna: '#5e6cae'
      },
      {
        id: 'cermin',
        subId: 'cermin',
        label: 'Pemantulan & Cermin',
        sub: 'Cermin Datar, Cekung, Cembung',
        rumus: '1/f = 1/s + 1/s′',
        badge: 'Hukum Esbach',
        wx: -180,
        wy: -220,
        warna: '#38bdf8'
      },
      {
        id: 'lensa',
        subId: 'lensa',
        label: 'Pembiasan & Lensa Tipis',
        sub: 'Hukum Snellius & Kuat Lensa',
        rumus: 'n₁·sin θ₁ = n₂·sin θ₂ | P = 100/f',
        badge: 'Dioptri (P)',
        wx: -180,
        wy: 200,
        warna: '#3b82f6'
      },
      {
        id: 'alat_optik',
        subId: 'alat_optik',
        label: 'Alat-Alat Optik',
        sub: 'Mata, Lup, Mikroskop & Teleskop',
        rumus: 'M_lup = sn/f + 1 | M_tot = Mob·Mok',
        badge: 'Instrumen Visual',
        wx: 190,
        wy: 190,
        warna: '#a855f7'
      },
      {
        id: 'optik_fisis',
        subId: 'optik_fisis',
        label: 'Optik Fisis & Difraksi',
        sub: 'Dispersi, Celah Ganda & Kisi',
        rumus: 'd·sin θ = m·λ | Δy = λ·L/d',
        badge: 'Interferensi Young',
        wx: 190,
        wy: -170,
        warna: '#10b981'
      },
      {
        id: 'polarisasi',
        subId: 'polarisasi',
        label: 'Polarisasi Cahaya',
        sub: 'Gelombang Transversal & Malus',
        rumus: 'I = I₀·cos²θ | tan θ_B = n₂/n₁',
        badge: 'Filter Polaroid',
        wx: 570,
        wy: 0,
        warna: '#f59e0b'
      }
    ],
    edges: [
      { from: 'root', to: 'cermin', label: 'Pemantulan specular berkas cahaya' },
      { from: 'root', to: 'lensa', label: 'Pembiasan antar-dua medium transparan' },
      { from: 'cermin', to: 'lensa', label: 'Hubungan persamaan fokus Gauss (1/f = 1/s + 1/s′)' },
      { from: 'lensa', to: 'alat_optik', label: 'Aplikasi pembentukan bayangan nyata & maya' },
      { from: 'root', to: 'optik_fisis', label: 'Sifat cahaya sebagai gelombang elektromagnetik' },
      { from: 'optik_fisis', to: 'polarisasi', label: 'Bukti osilasi medan listrik transversal' },
      { from: 'lensa', to: 'polarisasi', label: 'Polarisasi bias kembar & sudut Brewster' }
    ],
    ulasan: {
      root: {
        judul: 'Intisari Optik & Cahaya',
        deskripsi: 'Optik adalah cabang ilmu fisika yang mempelajari sifat, kelajuan, perambatan, dan interaksi cahaya dengan materi. Meliputi optik geometri (pendekatan berkas sinar lurus) dan optik fisis (pendekatan gelombang elektromagnetik).',
        asal: 'Dikembangkan sejak era Ibnu al-Haitsam (Alhazen), Isaac Newton, Christiaan Huygens, hingga James Clerk Maxwell.',
        hubungan: 'Menjadi jembatan antara mekanika gelombang klasik dengan fisika kuantum modern (foton dan dualisme cahaya).'
      },
      cermin: {
        judul: 'Pemantulan Cahaya & Cermin Lengkung',
        deskripsi: 'Cahaya yang menabrak batas medium memantul dengan sudut datang sama dengan sudut pantul (θ_i = θ_r). Pada cermin lengkung, bayangan dihitung melalui rumus Gauss 1/f = 1/s + 1/s′ dan dalil nomor ruang Esbach.',
        asal: 'Hukum Pemantulan Snellius-Descartes dan geometri cermin lengkung Archimedes.',
        hubungan: 'Cermin cekung mengumpulkan sinar (konvergen) seperti reflektor lampu sorot, sedangkan cermin cembung menyebarkan sinar (divergen) memperluas pandangan spion.'
      },
      lensa: {
        judul: 'Pembiasan Cahaya & Lensa Tipis',
        deskripsi: 'Pembelokan berkas cahaya akibat perubahan kelajuan saat melintasi batas dua medium berbeda indeks bias (n₁ sin θ₁ = n₂ sin θ₂). Lensa cembung memfokuskan cahaya, sedangkan lensa cekung menyebarkan cahaya.',
        asal: 'Formulasi Hukum Snellius dan persamaan pembuat lensa tipis (Lensmaker Formula).',
        hubungan: 'Mendasari seluruh sistem rekayasa lensa fotografi, pembiasan atmosfer, serat optik komunikasi, dan lensa mata manusia.'
      },
      alat_optik: {
        judul: 'Alat-Alat Optik & Instrumen Visual',
        deskripsi: 'Pemanfaatan kombinasi lensa dan cermin untuk memperbesar sudut penglihatan mata terhadap benda mikro (mikroskop), benda antariksa (teropong bintang), atau mengoreksi anomali refraksi mata (kacamata rabun).',
        asal: 'Ditemukannya mikroskop oleh Zacharias Janssen / Antonie van Leeuwenhoek dan teleskop oleh Hans Lippershey / Galileo Galilei.',
        hubungan: 'Memperluas batas persepsi penglihatan manusia dari skala seluler mikroskopis hingga galaksi kosmik yang berjarak jutaan tahun cahaya.'
      },
      optik_fisis: {
        judul: 'Optik Fisis: Interferensi & Difraksi',
        deskripsi: 'Membuktikan bahwa cahaya adalah gelombang elektromagnetik melalui penguraian spektrum prisma (dispersi), pembelokan pada celah sempit (difraksi kisi), dan penguatan/pelemahan gelombang (interferensi Thomas Young).',
        asal: 'Eksperimen celah ganda Thomas Young (1801) dan teori difraksi gelombang Fresnel-Fraunhofer.',
        hubungan: 'Menjadi fondasi spektroskopi astronomi untuk mendeteksi komposisi kimia bintang dan teknologi kristalografi sinar-X.'
      },
      polarisasi: {
        judul: 'Polarisasi Cahaya & Hukum Malus',
        deskripsi: 'Penyerapan arah getar medan listrik sehingga gelombang cahaya hanya bergetar pada satu bidang polarisasi tunggal. Membuktikan secara mutlak bahwa cahaya merupakan gelombang transversal (bukan longitudinal).',
        asal: 'Ditemukan oleh Étienne-Louis Malus (1808) dan David Brewster (1815).',
        hubungan: 'Diaplikasikan pada filter kacamata polaroid anti-silau, layar monitor LCD kristal cair, mikroskopi mineralogi, dan komunikasi optik.'
      }
    }
  };

  // 3d. Konstelasi Peta Konsep Listrik Statis & Dinamis
  const DATA_LISTRIK = {
    id: 'listrik',
    judul: 'Listrik Statis & Dinamis',
    zoomLabelId: 'zoomValListrik',
    nodes: [
      {
        id: 'root',
        subId: null,
        label: 'Listrik & Elektromagnetik',
        sub: 'Muatan, Medan & Aliran Elektron',
        rumus: 'Q = N·e | F = q·E | V = I·R',
        badge: 'Prinsip Induk',
        wx: -560,
        wy: 0,
        warna: '#5274ab'
      },
      {
        id: 'listrik_statis',
        subId: 'listrik_statis',
        label: 'Gaya Coulomb & Medan Listrik',
        sub: 'Hukum Coulomb & Potensial Elektrostatik',
        rumus: 'F = k·q₁·q₂/r² | E = F/q',
        badge: 'Hukum Coulomb',
        wx: -180,
        wy: -220,
        warna: '#3b82f6'
      },
      {
        id: 'kapasitor',
        subId: 'kapasitor',
        label: 'Kapasitor & Energi Listrik',
        sub: 'Keping Sejajar & Dielektrik',
        rumus: 'C = ε₀·A/d | W = ½·C·V²',
        badge: 'Kapasitansi (F)',
        wx: -180,
        wy: 200,
        warna: '#8b5cf6'
      },
      {
        id: 'hukum_ohm',
        subId: 'hukum_ohm',
        label: 'Arus Listrik & Hukum Ohm',
        sub: 'Hukum Ohm & Hambatan Kawat',
        rumus: 'V = I·R | R = ρ·L/A',
        badge: 'Hukum Ohm (Ω)',
        wx: 190,
        wy: -170,
        warna: '#10b981'
      },
      {
        id: 'rangkaian',
        subId: 'rangkaian',
        label: 'Rangkaian Resistor & Kirchhoff',
        sub: 'Seri-Paralel, KCL & KVL',
        rumus: 'ΣI = 0 | ΣE + Σ(I·R) = 0',
        badge: 'Hukum Kirchhoff',
        wx: 190,
        wy: 190,
        warna: '#f59e0b'
      },
      {
        id: 'daya_listrik',
        subId: 'daya_listrik',
        label: 'Daya & Energi Listrik',
        sub: 'Disipasi Joule & Tagihan PLN',
        rumus: 'P = V·I = I²·R | W = P·t',
        badge: 'Watt & kWh',
        wx: 570,
        wy: 0,
        warna: '#ef4444'
      }
    ],
    edges: [
      { from: 'root', to: 'listrik_statis', label: 'Interaksi elektrostatik muatan diam' },
      { from: 'root', to: 'hukum_ohm', label: 'Aliran muatan netto akibat gaya medan listrik' },
      { from: 'listrik_statis', to: 'kapasitor', label: 'Penyimpanan muatan dan medan listrik seragam' },
      { from: 'kapasitor', to: 'hukum_ohm', label: 'Pelepasan muatan kapasitor menjadi arus transien' },
      { from: 'hukum_ohm', to: 'rangkaian', label: 'Kombinasi resistor dalam jaringan sirkuit' },
      { from: 'rangkaian', to: 'daya_listrik', label: 'Konsumsi daya total pada seluruh beban' },
      { from: 'hukum_ohm', to: 'daya_listrik', label: 'Disipasi kalor efek Joule (P = I²·R)' }
    ],
    ulasan: {
      root: {
        judul: 'Intisari Listrik Statis & Dinamis',
        deskripsi: 'Kelistrikan mempelajari fenomena fisika yang ditimbulkan oleh muatan listrik, baik muatan yang diam (elektrostatika) maupun muatan yang bergerak mengalir menghasilkan arus listrik (elektrodinamika).',
        poin: [
          'Muatan listrik bersifat kekal dan terkuantisasi dalam kelipatan muatan elementer elektron (e = 1,6×10⁻¹⁹ C).',
          'Muatan sejenis tolak-menolak, muatan berlainan jenis tarik-menarik sesuai Hukum Coulomb.',
          'Beda potensial (tegangan) menggerakkan elektron bebas melalui konduktor menghasilkan arus listrik (I = dq/dt).',
          'Energi listrik dapat disimpan dalam medan listrik (kapasitor) atau diubah menjadi energi kalor, gerak, dan cahaya (daya listrik).'
        ]
      },
      listrik_statis: {
        judul: 'Gaya Coulomb, Medan Listrik & Potensial',
        deskripsi: 'Elektrostatika mempelajari gaya dan medan yang ditimbulkan oleh muatan-muatan listrik yang berada dalam keadaan diam relatif.',
        poin: [
          'Hukum Coulomb: Gaya tarik atau tolak antara dua muatan titik berbanding lurus dengan hasil kali kedua muatan dan berbanding terbalik dengan kuadrat jaraknya (F = k·q₁·q₂/r²).',
          'Kuat medan listrik (E = F/q = k·q/r²) menggambarkan kerapatan garis gaya medan di sekitar muatan sumber.',
          'Potensial listrik (V = k·q/r) adalah energi potensial per satuan muatan; usaha memindahkan muatan adalah W = q·ΔV.',
          'Di dalam bola konduktor bermuatan, kuat medan listrik bernilai nol (E = 0) dan potensial listrik bernilai konstan seragam.'
        ]
      },
      kapasitor: {
        judul: 'Kapasitor & Penyimpanan Energi Elektrostatik',
        deskripsi: 'Kapasitor adalah komponen elektronika pasif yang berfungsi menyimpan muatan dan energi listrik dalam bentuk medan listrik di antara dua konduktor.',
        poin: [
          'Kapasitansi kapasitor keping sejajar: C = εᵣ·ε₀·A / d (berbanding lurus dengan luas penampang A dan permitivitas bahan dielektrik).',
          'Hubungan muatan dan beda potensial: Q = C · V.',
          'Energi elektrostatik yang tersimpan di dalam kapasitor: W = ½·C·V² = ½·Q·V = ½·Q²/C.',
          'Susunan seri membagi tegangan (1/C_s = 1/C₁ + 1/C₂), sedangkan susunan paralel membagi muatan (C_p = C₁ + C₂).'
        ]
      },
      hukum_ohm: {
        judul: 'Arus Listrik, Hukum Ohm & Resistivitas',
        deskripsi: 'Arus listrik merupakan laju aliran muatan listrik yang menembus penampang penghantar konduktor per satuan waktu.',
        poin: [
          'Kuat arus listrik didefinisikan sebagai I = Q/t, dengan arah arus konvensional searah gerak muatan positif (berlawanan arah hanyut elektron).',
          'Hukum Ohm menyatakan bahwa kuat arus berbanding lurus dengan beda potensial dan berbanding terbalik dengan hambatan kawat: I = V / R.',
          'Hambatan kawat penghantar dipengaruhi panjang, luas, dan jenis material: R = ρ · L / A.',
          'Hambatan logam meningkat linier terhadap temperatur: R = R₀(1 + α·ΔT).'
        ]
      },
      rangkaian: {
        judul: 'Rangkaian Resistor & Hukum-Hukum Kirchhoff',
        deskripsi: 'Hukum Kirchhoff menjadi fondasi utama dalam menganalisis sirkuit listrik bercabang dan majemuk yang memiliki banyak sumber tegangan dan resistor.',
        poin: [
          'Rangkaian Seri: Arus sama di setiap titik (I_total = I₁ = I₂), hambatan bertambah (R_s = R₁ + R₂), berfungsi sebagai pembagi tegangan.',
          'Rangkaian Paralel: Tegangan sama di setiap cabang (V_total = V₁ = V₂), hambatan mengecil (1/R_p = 1/R₁ + 1/R₂), berfungsi sebagai pembagi arus.',
          'Hukum I Kirchhoff (KCL): Jumlah arus yang masuk ke suatu titik percabangan sama dengan jumlah arus yang keluar (ΣI_masuk = ΣI_keluar).',
          'Hukum II Kirchhoff (KVL): Jumlah aljabar perubahan tegangan dalam satu lintasan loop tertutup sama dengan nol (ΣE + Σ(I·R) = 0).'
        ]
      },
      daya_listrik: {
        judul: 'Daya, Energi Listrik & Efek Joule',
        deskripsi: 'Energi listrik yang mengalir pada penghantar akan diubah menjadi bentuk energi lain (cahaya, kalor, kinetik) dengan laju pelepasan yang disebut daya listrik.',
        poin: [
          'Daya listrik didefinisikan sebagai laju pemakaian energi: P = W/t = V · I = I² · R = V² / R (satuan Watt).',
          'Efek Joule: Arus yang mengalir melewati konduktor berhambatan melepaskan kalor sebesar Q = I² · R · t.',
          'Energi listrik untuk tagihan PLN dihitung dalam satuan kilowatt-hour (kWh): 1 kWh = 1.000 Watt × 3.600 detik = 3,6×10⁶ Joule.',
          'Perhitungan rekening listrik bulanan: Biaya = Total kWh × Tarif Dasar Listrik PLN.'
        ]
      }
    }
  };


  // 3e. Konstelasi Peta Konsep Mekanika Fluida
  const DATA_FLUIDA = {
    id: 'fluida',
    judul: 'Mekanika Fluida',
    zoomLabelId: 'zoomValFluida',
    nodes: [
      {
        id: 'root',
        subId: null,
        label: 'Mekanika Fluida',
        sub: 'Fluida Statis & Dinamis',
        rumus: 'P = ρ·g·h | A₁v₁ = A₂v₂',
        badge: 'Prinsip Induk',
        wx: -560,
        wy: 0,
        warna: '#0284c7'
      },
      {
        id: 'hidrostatis',
        subId: 'hidrostatis',
        label: 'Tekanan Hidrostatis & Bejana U',
        sub: 'Tekanan Kolom Zat Cair & Atmosfer',
        rumus: 'P_h = ρ·g·h | P_mutlak = P₀ + ρgh',
        badge: 'Tekanan (Pa)',
        wx: -180,
        wy: -220,
        warna: '#0ea5e9'
      },
      {
        id: 'pascal',
        subId: 'pascal',
        label: 'Hukum Pascal & Hidrolik',
        sub: 'Penerusan Tekanan & Pengganda Gaya',
        rumus: 'F₁/A₁ = F₂/A₂ | KM = (d₂/d₁)²',
        badge: 'Hukum Pascal',
        wx: -180,
        wy: 200,
        warna: '#38bdf8'
      },
      {
        id: 'archimedes',
        subId: 'archimedes',
        label: 'Hukum Archimedes & Gaya Apung',
        sub: 'Terapung, Melayang & Tenggelam',
        rumus: 'F_a = ρ_f · V_bf · g',
        badge: 'Gaya Apung (N)',
        wx: 190,
        wy: -170,
        warna: '#06b6d4'
      },
      {
        id: 'kontinuitas',
        subId: 'kontinuitas',
        label: 'Persamaan Kontinuitas',
        sub: 'Kekekalan Massa & Laju Alir Debit',
        rumus: 'Q = A₁·v₁ = A₂·v₂ = konstan',
        badge: 'Debit (m³/s)',
        wx: 190,
        wy: 190,
        warna: '#14b8a6'
      },
      {
        id: 'bernoulli',
        subId: 'bernoulli',
        label: 'Asas Bernoulli & Venturi',
        sub: 'Kekekalan Energi Mekanik Fluida',
        rumus: 'P + ½ρv² + ρgh = konstan',
        badge: 'Hukum Bernoulli',
        wx: 570,
        wy: 0,
        warna: '#2563eb'
      }
    ],
    edges: [
      { from: 'root', to: 'hidrostatis', label: 'Fluida diam dipengaruhi percepatan gravitasi' },
      { from: 'root', to: 'kontinuitas', label: 'Fluida ideal mengalir tanpa gesekan viskositas' },
      { from: 'hidrostatis', to: 'pascal', label: 'Tekanan luar diteruskan seragam ke segala arah' },
      { from: 'hidrostatis', to: 'archimedes', label: 'Perbedaan tekanan atas dan bawah menghasilkan gaya angkat' },
      { from: 'kontinuitas', to: 'bernoulli', label: 'Penyempitan pipa menaikkan kelajuan dan menurunkan tekanan statis' },
      { from: 'hidrostatis', to: 'bernoulli', label: 'Beda tekanan fluida diukur via kolom manometer pipa' }
    ],
    ulasan: {
      root: {
        judul: 'Intisari Mekanika Fluida',
        deskripsi: 'Mekanika Fluida mempelajari sifat fisis cairan dan gas, baik saat berada dalam kondisi diam seimbang (Fluida Statis) maupun saat bergerak mengalir melalui saluran pipa atau ruang terbuka (Fluida Dinamis).',
        poin: [
          'Fluida adalah zat yang tidak mampu menahan tegangan geser dan dapat mengalir menyesuaikan bentuk wadahnya.',
          'Fluida statis dicirikan oleh tekanan isotropik: pada kedalaman yang sama dalam zat cair homogen yang diam, tekanan selalu bernilai sama ke segala arah.',
          'Fluida dinamis ideal dianggap inkompresibel (massa jenis konstan), non-viskos (tanpa gesekan internal), dan beraliran tunak (laminar/steady flow).',
          'Dua hukum kekekalan fundamental: Kekekalan Massa melahirkan Persamaan Kontinuitas, sedangkan Kekekalan Energi melahirkan Persamaan Bernoulli.'
        ]
      },
      hidrostatis: {
        judul: 'Tekanan Hidrostatis & Hukum Pokok Hidrostatis',
        deskripsi: 'Tekanan hidrostatis adalah tekanan yang diberikan zat cair diam terhadap dasar wadah dan setiap titik di dalamnya semata-mata akibat tarikan gravitasi terhadap massa kolom zat cair di atasnya.',
        poin: [
          'Rumus tekanan hidrostatis: P_h = ρ · g · h (hanya bergantung pada massa jenis zat cair ρ, gravitasi g, dan kedalaman h).',
          'Tekanan mutlak total di kedalaman h: P_total = P₀ + P_h, di mana P₀ adalah tekanan atmosfer di permukaan cairan (~101,3 kPa atau 1 atm).',
          'Hukum Pokok Hidrostatis: Semua titik yang berada pada bidang horisontal datar di dalam satu jenis zat cair yang homogen dan saling berhubungan memiliki tekanan hidrostatis yang sama.',
          'Penerapan pipa U: Menghitung massa jenis cairan tak dikenal dengan membandingkan selisih ketinggian kolom dua zat cair (ρ₁·h₁ = ρ₂·h₂).'
        ]
      },
      pascal: {
        judul: 'Hukum Pascal & Pengganda Gaya Hidrolik',
        deskripsi: 'Hukum Pascal menyatakan bahwa tekanan yang diberikan pada zat cair dalam ruang tertutup akan diteruskan secara merata dan tanpa berkurang ke segala arah dan ke setiap dinding bejana.',
        poin: [
          'Prinsip bejana tekan: P₁ = P₂ sehingga F₁ / A₁ = F₂ / A₂.',
          'Keuntungan Mekanis (KM): Gaya angkat berlipat ganda sebanding dengan rasio kuadrat diameter silinder piston: F₂ = F₁ · (d₂ / d₁)²',
          'Kekekalan Usaha Mekanik: W₁ = W₂ sehingga F₁ · s₁ = F₂ · s₂ (gaya angkat menjadi berlipat besar, namun jarak gerak piston besar s₂ menjadi sangat kecil).',
          'Penerapan teknologi: Rem hidrolik mobil, dongkrak hidrolik montir, kursi dokter gigi, dan mesin pengepres industri.'
        ]
      },
      archimedes: {
        judul: 'Hukum Archimedes & Gaya Apung',
        deskripsi: 'Hukum Archimedes menyatakan bahwa setiap benda yang dicelupkan sebagian atau seluruhnya ke dalam fluida akan mengalami gaya ke atas (gaya apung) yang besarnya sama dengan berat fluida yang dipindahkan oleh benda tersebut.',
        poin: [
          'Besar gaya apung: F_a = ρ_fluida · V_tercelup · g.',
          'Berat semu benda dalam zat cair terasa lebih ringan: w_semu = w_udara - F_a.',
          'Kondisi Terapung (ρ_benda < ρ_fluida): F_a = w_benda dengan fraksi volume tercelup V_bf/V = ρ_benda / ρ_fluida.',
          'Kondisi Melayang (ρ_benda = ρ_fluida): Benda seimbang di kedalaman mana pun karena berat sama persis dengan gaya apung maksimum.',
          'Kondisi Tenggelam (ρ_benda > ρ_fluida): Benda meluncur ke dasar bejana karena gaya apung maksimum tidak mampu mengimbangi gaya berat benda.',
          'Penerapan: Lambung kapal laut berongga, kapal selam dengan tangki pemberat ballast, jembatan ponton, dan balon udara panas.'
        ]
      },
      kontinuitas: {
        judul: 'Persamaan Kontinuitas & Kekekalan Debit',
        deskripsi: 'Persamaan kontinuitas menyatakan bahwa untuk fluida ideal inkompresibel, laju volume fluida yang mengalir (debit Q) bernilai konstan di setiap penampang saluran pipa tertutup.',
        poin: [
          'Debit aliran didefinisikan sebagai laju volume fluida per satuan waktu: Q = V / t = A · v (satuan m³/s atau Liter/detik).',
          'Persamaan Kontinuitas: Q₁ = Q₂ => A₁ · v₁ = A₂ · v₂.',
          'Hubungan terhadap diameter pipa lingkaran: v₂ = v₁ · (d₁ / d₂)²',
          'Implikasi fisis: Semakin sempit penampang pipa, kelajuan partikel fluida akan melonjak semakin tinggi berbanding terbalik kuadrat diameter (seperti menyempitkan ujung selang air).'
        ]
      },
      bernoulli: {
        judul: 'Asas Bernoulli & Pipa Venturimeter',
        deskripsi: 'Asas Bernoulli menyatakan bahwa pada aliran fluida ideal horisontal, kenaikan kelajuan alir fluida selalu dibarengi dengan penurunan tekanan statis cairan atau penurunan energi potensialnya.',
        poin: [
          'Persamaan umum Bernoulli: P + ½·ρ·v² + ρ·g·h = konstan di sepanjang garis alir (streamline).',
          'Pada pipa datar horisontal (h₁ = h₂): P₁ + ½·ρ·v₁² = P₂ + ½·ρ·v₂².',
          'Fenomena Venturi: Di bagian leher sempit pipa di mana v₂ > v₁, tekanan statis P₂ turun menjadi lebih kecil dari P₁ (menghasilkan selisih tinggi kolom manometer Δh = ΔP / ρ·g).',
          'Penerapan modern: Pipa venturimeter debit air, tabung pitot pengukur kecepatan pesawat, karburator kendaraan bermotor, botol semprot parfum, dan gaya angkat sayap pesawat aerodinamis.'
        ]
      }
    }
  };


  // 3f. Konstelasi Peta Konsep Mekanika Benda Tegar
  const DATA_TEGAR = {
    id: 'tegar',
    judul: 'Mekanika Benda Tegar',
    zoomLabelId: 'zoomValTegar',
    nodes: [
      {
        id: 'root',
        subId: null,
        label: 'Mekanika Benda Tegar',
        sub: 'Rotasi & Keseimbangan Benda Luas',
        rumus: 'τ = I·α | ΣF = 0, Στ = 0',
        badge: 'Prinsip Induk',
        wx: -560,
        wy: 0,
        warna: '#6366f1'
      },
      {
        id: 'torsi',
        subId: 'torsi',
        label: 'Torsi (Momen Gaya)',
        sub: 'Kecenderungan Berotasi pada Poros',
        rumus: 'τ = F · r · sin θ',
        badge: 'Torsi (N·m)',
        wx: -180,
        wy: -220,
        warna: '#818cf8'
      },
      {
        id: 'momen_inersia',
        subId: 'momen_inersia',
        label: 'Momen Inersia',
        sub: 'Kelembaman Rotasi Massa',
        rumus: 'I = Σ m·r² = k·M·R²',
        badge: 'Inersia (kg·m²)',
        wx: 220,
        wy: -220,
        warna: '#a5b4fc'
      },
      {
        id: 'titik_berat',
        subId: 'titik_berat',
        label: 'Titik Berat & Pusat Massa',
        sub: 'Pusat Gravitasi & Titik Tumpu Nol Torsi',
        rumus: 'X_pm = Σ(m·x) / Σm',
        badge: 'Posisi (m)',
        wx: -180,
        wy: 220,
        warna: '#c7d2fe'
      },
      {
        id: 'dinamika_rotasi',
        subId: 'dinamika_rotasi',
        label: 'Dinamika Rotasi & Menggelinding',
        sub: 'Gerak Menggelinding Murni Tanpa Slip',
        rumus: 'a = g·sin θ / (1 + k)',
        badge: 'Akselerasi (m/s²)',
        wx: 220,
        wy: 0,
        warna: '#4f46e5'
      },
      {
        id: 'keseimbangan',
        subId: 'keseimbangan',
        label: 'Keseimbangan Benda Tegar',
        sub: 'Statika Tangga, Penopang & Gesekan',
        rumus: 'ΣF_x = 0, ΣF_y = 0, Στ = 0',
        badge: 'Statika Benda',
        wx: 220,
        wy: 220,
        warna: '#4338ca'
      }
    ],
    edges: [
      { from: 'root', to: 'torsi', label: 'Gaya F menghasilkan kecenderungan putar momen gaya' },
      { from: 'root', to: 'titik_berat', label: 'Distribusi massa menentukan titik tangkap gaya berat resultan' },
      { from: 'torsi', to: 'momen_inersia', label: 'Torsi berbanding lurus percepatan sudut via hukum II Newton rotasi' },
      { from: 'momen_inersia', to: 'dinamika_rotasi', label: 'Faktor inersia k memperlambat laju meluncur di bidang miring' },
      { from: 'torsi', to: 'keseimbangan', label: 'Keseimbangan rotasi menuntut resultan torsi nol di sembarang titik' }
    ],
    ulasan: {
      root: {
        judul: 'Intisari Mekanika Benda Tegar',
        deskripsi: 'Mekanika Benda Tegar mempelajari dinamika sistem di mana jarak antar setiap titik partikel di dalam benda selalu konstan (tidak mengalami deformasi bentuk) saat mengalami gerak rotasi maupun translasi gabungan.',
        asal: 'Diturunkan dari Hukum II Newton untuk gerak rotasi: τ = I·α (analog dengan F = m·a). Momen inersia I = Σmᵢrᵢ² adalah integral massa terhadap kuadrat jarak ke poros putar.',
        hubungan: 'Torsi (τ) menghubungkan benda tegar dengan dinamika rotasi. Momen inersia (I) menentukan laju percepatan angular. Titik berat menentukan stabilitas statik. Keseimbangan mensyaratkan Σ F = 0 dan Στ = 0 secara bersamaan.'
      },
      torsi: {
        judul: 'Torsi (Momen Gaya) — τ',
        deskripsi: 'Torsi adalah ukuran kuantitatif dari kecenderungan suatu gaya untuk memutar benda terhadap poros engsel tertentu.',
        asal: 'τ = r × F = F · r · sin θ, dengan r adalah vektor lengan dari poros ke titik tangkap gaya dan θ adalah sudut antara r dan F. Torsi positif: berlawanan jarum jam (CCW), negatif: searah jarum jam (CW).',
        hubungan: 'Torsi adalah analog rotasi dari gaya (F). Jika resultan torsi ≠ 0, benda mengalami percepatan sudut α = τ/I (Hk. II Newton rotasi). Pada keseimbangan statis, Στ = 0 di sembarang titik poros. Torsi juga berkaitan dengan usaha rotasi: W = τ·θ.'
      },
      momen_inersia: {
        judul: 'Momen Inersia — I',
        deskripsi: 'Momen inersia adalah ukuran kelembaman rotasi suatu benda, yaitu ketahanan benda untuk mempertahankan keadaan diam atau berputarnya.',
        asal: 'I = k·M·R² di mana k adalah konstanta geometri. Silinder pejal: k = ½; Bola pejal: k = ⅖; Cincin berongga: k = 1. Teorema sumbu sejajar: I = I_pm + M·d². Energi kinetik rotasi: Ek_rot = ½·I·ω².',
        hubungan: 'Momen inersia menentukan seberapa besar torsi yang dibutuhkan untuk menghasilkan percepatan sudut tertentu (α = τ/I). Pada gerak menggelinding murni, nilai k menentukan laju percepatan: a = g·sinθ/(1+k). Benda dengan k kecil (bola pejal) lebih cepat menggelinding daripada cincin (k=1).'
      },
      titik_berat: {
        judul: 'Titik Berat & Pusat Massa — X_pm',
        deskripsi: 'Pusat massa adalah titik rata-rata tertimbang posisi massa dalam suatu benda tegar, sedangkan titik berat adalah titik tangkap resultan gaya gravitasi.',
        asal: 'X_pm = (Σmᵢxᵢ) / (Σmᵢ). Dalam medan gravitasi seragam, titik berat = pusat massa. Benda berlubang: titik berat dihitung dengan mengurangkan kontribusi bagian yang dihilangkan dari benda utuh.',
        hubungan: 'Jika benda ditumpu tepat di titik beratnya, Στ_g = 0 sehingga benda setimbang stabil. Stabilitas benda (meja, kendaraan, struktur bangunan) bergantung pada posisi titik berat relatif terhadap bidang alas tumpuan. Titik berat juga menentukan momen torsi gaya berat dalam analisis tangga bersandar dan tuas.'
      },
      dinamika_rotasi: {
        judul: 'Dinamika Menggelinding Murni Tanpa Slip',
        deskripsi: 'Gerak menggelinding murni adalah perpaduan simultan antara gerak translasi linier pusat massa dan gerak rotasi mengitari pusat massa.',
        asal: 'Syarat tanpa slip: v = ω·R dan a = α·R. Percepatan menggelinding: a = g·sinθ/(1+k). Energi mekanik total: E = Ek_translasi + Ek_rotasi = ½·M·v²·(1+k). Gaya gesek statis pada titik kontak menghasilkan torsi putar.',
        hubungan: 'Merupakan aplikasi gabungan dari momen inersia (k) dan hukum II Newton translasi & rotasi. Bola pejal (k=0,4) selalu lebih cepat daripada silinder (k=0,5) atau cincin (k=1) di bidang miring yang sama. Jika permukaan licin, benda meluncur tanpa berputar (tidak ada torsi gesek).'
      },
      keseimbangan: {
        judul: 'Keseimbangan Statis Benda Tegar',
        deskripsi: 'Suatu benda tegar berada dalam kondisi statika seimbang sempurna jika tidak bertranslasi dan tidak berotasi.',
        asal: 'Syarat I (translasi): ΣFx = 0 dan ΣFy = 0. Syarat II (rotasi): Στ = 0 di sembarang titik poros. Kedua syarat harus terpenuhi bersamaan. Titik poros dipilih strategis untuk menyederhanakan perhitungan.',
        hubungan: 'Keseimbangan statis adalah kondisi batas di mana torsi dan gaya saling meniadakan. Berkaitan erat dengan torsi (syarat Στ=0) dan titik berat (menentukan lengan momen gaya berat). Penerapan: desain jembatan, crane, atap rangka, dan analisis tangga bersandar di dinding.'
      }
    }
  };

  const DATA_GELOMBANG = {
    id: 'gelombang',
    judul: 'Gelombang & Bunyi',
    zoomLabelId: 'zoomValGelombang',
    nodes: [
      {
        id: 'root',
        subId: null,
        label: 'Gelombang & Akustik Bunyi',
        sub: 'Osilasi Mekanik & Transpor Energi',
        rumus: 'v = λ·f | f_p = f_s·(v±v_p)/(v∓v_s)',
        badge: 'Prinsip Induk',
        wx: -560,
        wy: 0,
        warna: '#06b6d4'
      },
      {
        id: 'berjalan',
        subId: 'berjalan',
        label: 'Gelombang Berjalan',
        sub: 'Osilasi Sinusoidal & Cepat Rambat',
        rumus: 'y = A · sin(ωt ∓ kx)',
        badge: 'Simpangan (m)',
        wx: -180,
        wy: -220,
        warna: '#0891b2'
      },
      {
        id: 'stasioner',
        subId: 'stasioner',
        label: 'Gelombang Stasioner',
        sub: 'Superposisi Simpul & Perut',
        rumus: 'y = 2A · sin(kx) · cos(ωt)',
        badge: 'Interferensi',
        wx: 220,
        wy: -220,
        warna: '#0ea5e9'
      },
      {
        id: 'resonansi',
        subId: 'resonansi',
        label: 'Resonansi Kolom Bunyi',
        sub: 'Dawai & Pipa Organa',
        rumus: 'f_n = (n+1)v/(2L) | (2n+1)v/(4L)',
        badge: 'Harmonik (Hz)',
        wx: -180,
        wy: 220,
        warna: '#38bdf8'
      },
      {
        id: 'doppler',
        subId: 'doppler',
        label: 'Efek Doppler',
        sub: 'Pergeseran Frekuensi Relatif',
        rumus: 'f_p = f_s · (v ± v_p) / (v ∓ v_s)',
        badge: 'Doppler (Hz)',
        wx: 220,
        wy: 0,
        warna: '#22d3ee'
      },
      {
        id: 'intensitas',
        subId: 'intensitas',
        label: 'Intensitas & Taraf Intensitas',
        sub: 'Desibel & Muka Gelombang Bola',
        rumus: 'TI = 10 · log(I / I₀) dB',
        badge: 'Taraf (dB)',
        wx: 220,
        wy: 220,
        warna: '#67e8f9'
      }
    ],
    edges: [
      { from: 'root', to: 'berjalan', label: 'Gangguan osilasi merambat mentransfer energi mekanik' },
      { from: 'berjalan', to: 'stasioner', label: 'Interferensi gelombang datang & pantul membentuk gelombang berdiri' },
      { from: 'stasioner', to: 'resonansi', label: 'Pola gelombang berdiri menentukan nada harmonik kolom organa & dawai' },
      { from: 'root', to: 'doppler', label: 'Gerak relatif sumber gelombang memampatkan panjang gelombang teramati' },
      { from: 'root', to: 'intensitas', label: 'Daya sumber menyebar membentuk muka gelombang sferis kuadrat terbalik' }
    ],
    ulasan: {
      root: {
        judul: 'Intisari Gelombang & Akustik Bunyi',
        deskripsi: 'Gelombang adalah getaran atau usikan yang merambat melalui suatu medium (atau ruang hampa untuk gelombang elektromagnetik) yang memindahkan energi dan momentum dari satu titik ke titik lain tanpa memindahkan massa medium secara permanen.',
        asal: 'Diturunkan dari persamaan diferensial gelombang (wave equation): ∂²y/∂t² = v² · ∂²y/∂x², solusinya menghasilkan fungsi sinusoidal y = A·sin(ωt ∓ kx).',
        hubungan: 'Gelombang Berjalan adalah bentuk dasar; superposisi dua gelombang berjalan berlawanan arah menghasilkan Gelombang Stasioner. Gelombang stasioner menentukan pola resonansi pada dawai dan kolom udara. Efek Doppler dan Intensitas adalah properti akustik lanjutan dari gelombang bunyi sebagai gelombang mekanik longitudinal.'
      },
      berjalan: {
        judul: 'Gelombang Berjalan Harmonis',
        deskripsi: 'Gelombang berjalan adalah gelombang yang merambat dengan amplitudo osilasi yang tetap sama di setiap posisi medium yang dilaluinya. Energi ditransfer searah rambatan tanpa perpindahan massa medium secara permanen.',
        asal: 'Persamaan umum: y(x,t) = A · sin(ωt ∓ kx + φ₀). Tanda −kx untuk rambatan ke kanan (+X), tanda +kx untuk rambatan ke kiri (−X). Bilangan gelombang k = 2π/λ, frekuensi sudut ω = 2πf.',
        hubungan: 'Dua gelombang berjalan koheren berlawanan arah yang berinterferensi menghasilkan Gelombang Stasioner. Laju rambat v = λ·f adalah konstanta yang hanya bergantung pada sifat elastisitas dan massa jenis medium, bukan amplitudo atau frekuensi.'
      },
      stasioner: {
        judul: 'Gelombang Stasioner (Gelombang Berdiri)',
        deskripsi: 'Gelombang stasioner terjadi akibat perpaduan (interferensi/superposisi) dua gelombang berjalan koheren yang memiliki amplitudo dan frekuensi sama, namun merambat dalam arah yang berlawanan.',
        asal: 'Ujung Terikat: y = 2A·sin(kx)·cos(ωt) → simpul di x = nλ/2, perut di x = (2n−1)λ/4. Ujung Bebas: y = 2A·cos(kx)·sin(ωt) → perut di x = nλ/2, simpul di x = (2n−1)λ/4.',
        hubungan: 'Pola simpul dan perut gelombang stasioner menentukan frekuensi harmonik pada resonansi dawai dan pipa organa. Jarak simpul ke simpul = ½λ; simpul ke perut terdekat = ¼λ. Amplitudo titik tertentu ditentukan faktor 2A·sin(kx) atau 2A·cos(kx).'
      },
      resonansi: {
        judul: 'Resonansi Akustik Kolom Udara & Dawai',
        deskripsi: 'Resonansi adalah peristiwa ikut bergetarnya suatu sistem fisis ketika frekuensi gaya penggetar eksternal tepat cocok dengan frekuensi alami sistem tersebut, menghasilkan penguatan amplitudo secara drastis.',
        asal: 'Dawai/Pipa Terbuka: f_n = (n+1)·v/(2L), deret 1:2:3:... Pipa Organa Tertutup: f_n = (2n+1)·v/(4L), hanya harmonik ganjil 1:3:5:... Hukum Melde: v_dawai = √(F/μ).',
        hubungan: 'Resonansi adalah aplikasi langsung dari gelombang stasioner: hanya frekuensi yang membentuk pola simpul/perut yang tepat pada batas geometri (ujung dawai terikat, ujung pipa terbuka/tertutup) yang dapat bertahan. Laju bunyi di udara: v = 331 + 0,6·T (m/s), bergantung suhu.'
      },
      doppler: {
        judul: 'Efek Doppler Bunyi',
        deskripsi: 'Efek Doppler adalah fenomena perubahan frekuensi gelombang yang terdeteksi oleh pengamat akibat adanya gerak relatif antara sumber pemancar dan pengamat pendengar.',
        asal: 'Rumus: f_p = f_s · (v ± v_p) / (v ∓ v_s). Tanda atas: pendengar/sumber mendekati (+v_p, −v_s). Tanda bawah: pendengar/sumber menjauhi (−v_p, +v_s). Mekanisme: gerak sumber memampatkan atau merenggangkan panjang gelombang efektif λ\' = (v ∓ v_s)/f_s.',
        hubungan: 'Efek Doppler adalah konsekuensi dari sifat perambatan gelombang di medium. Penerapan: sirene ambulans, radar kecepatan (Doppler radar), ultrasonografi aliran darah (USG Doppler), Redshift cahaya bintang menjauh (Efek Doppler Relativistik). Berbeda dengan intensitas, Doppler mengubah frekuensi yang diterima, bukan amplitudo.'
      },
      intensitas: {
        judul: 'Intensitas & Taraf Intensitas Akustik',
        deskripsi: 'Intensitas bunyi (I) mengukur laju energi akustik per satuan luas yang tegak lurus arah rambat (W/m²). Taraf Intensitas (TI) mengukur kenyaringan sensasi pendengaran dalam skala logaritmik desibel (dB).',
        asal: 'Hukum kuadrat terbalik: I = P/(4πr²) untuk sumber titik sferis. TI = 10·log₁₀(I/I₀) dB, dengan I₀ = 10⁻¹² W/m² (ambang dengar manusia). Perpindahan jarak: TI₂ = TI₁ − 20·log₁₀(r₂/r₁). N sumber identik: TI_total = TI₁ + 10·log₁₀(N).',
        hubungan: 'Intensitas berbanding lurus dengan kuadrat amplitudo gelombang (I ∝ A²) dan kuadrat frekuensi (I ∝ f²). Skala desibel bersifat logaritmik karena kepekaan telinga manusia juga bersifat logaritmik (Hukum Weber-Fechner). Penerapan: rekayasa akustik ruangan, keselamatan kerja (batas 85 dB), noise cancelling.'
      }
    }
  };

  // 3h. Konstelasi Peta Konsep Usaha & Energi
  const DATA_USAHA = {
    id: 'usaha',
    judul: 'Usaha & Energi',
    zoomLabelId: 'zoomValUsaha',
    nodes: [
      {
        id: 'root',
        subId: null,
        label: 'Usaha & Energi Mekanik',
        sub: 'Transfer & Konservasi Energi',
        rumus: 'W = ΔEm | Em = Ep + Ek',
        badge: 'Prinsip Induk',
        wx: -560,
        wy: 0,
        warna: '#10b981'
      },
      {
        id: 'usaha_gaya',
        subId: 'usaha_gaya',
        label: 'Usaha oleh Gaya',
        sub: 'Hasil Kali Titik Gaya & Perpindahan',
        rumus: 'W = F · s · cos θ',
        badge: 'Joule (J)',
        wx: -180,
        wy: -220,
        warna: '#059669'
      },
      {
        id: 'energi_kinetik',
        subId: 'energi_kinetik',
        label: 'Energi Kinetik',
        sub: 'Teorema Usaha–Energi',
        rumus: 'W_net = ΔEk = ½m(v₂² − v₁²)',
        badge: 'Energi Gerak',
        wx: 220,
        wy: -220,
        warna: '#34d399'
      },
      {
        id: 'energi_potensial',
        subId: 'energi_potensial',
        label: 'Energi Potensial',
        sub: 'Gravitasi & Pegas Elastis',
        rumus: 'Ep = mgh | Ep_p = ½kx²',
        badge: 'Energi Posisi',
        wx: -180,
        wy: 220,
        warna: '#14b8a6'
      },
      {
        id: 'kekekalan_energi',
        subId: 'kekekalan_energi',
        label: 'Kekekalan Energi Mekanik',
        sub: 'Sistem Konservatif & Non-Konservatif',
        rumus: 'Ep₁ + Ek₁ = Ep₂ + Ek₂',
        badge: 'Konservasi',
        wx: 220,
        wy: 0,
        warna: '#22c55e'
      },
      {
        id: 'daya_efisiensi',
        subId: 'daya_efisiensi',
        label: 'Daya & Efisiensi',
        sub: 'Laju Transfer Energi',
        rumus: 'P = W/t = F·v | η = P_out/P_in',
        badge: 'Watt (W)',
        wx: 220,
        wy: 220,
        warna: '#3b82f6'
      }
    ],
    edges: [
      { from: 'root', to: 'usaha_gaya', label: 'Usaha adalah mekanisme transfer energi melalui gaya dan perpindahan' },
      { from: 'usaha_gaya', to: 'energi_kinetik', label: 'Usaha total gaya resultan mengubah energi kinetik benda (W_net = ΔEk)' },
      { from: 'root', to: 'energi_potensial', label: 'Usaha melawan gaya konservatif tersimpan sebagai energi potensial' },
      { from: 'energi_kinetik', to: 'kekekalan_energi', label: 'Tanpa gaya disipatif, Ek dan Ep saling bertukar dengan jumlah Em tetap' },
      { from: 'energi_potensial', to: 'kekekalan_energi', label: 'Penurunan energi potensial diubah menjadi kenaikan energi kinetik' },
      { from: 'usaha_gaya', to: 'daya_efisiensi', label: 'Membagi usaha dengan selang waktu menghasilkan daya mekanik' }
    ],
    ulasan: {
      root: {
        judul: 'Intisari Usaha & Energi',
        deskripsi: 'Energi adalah kemampuan untuk melakukan usaha, sedangkan Usaha (W) adalah proses pemindahan energi ke atau dari suatu sistem akibat kerja gaya sepanjang perpindahan tertentu.',
        asal: 'Berakar dari Hukum II Newton (F = m·a) yang diintegralkan terhadap posisi: ∫F·ds = ∫m·v dv = ½mv₂² − ½mv₁².',
        hubungan: 'Konsep Usaha dan Energi menyederhanakan banyak persoalan mekanika rumit (lintasan melengkung, pegas, bandul) karena menggunakan besaran skalar yang hanya bergantung pada keadaan awal dan akhir.'
      },
      usaha_gaya: {
        judul: 'Usaha oleh Gaya & Bidang Kasar',
        deskripsi: 'Usaha bernilai positif jika komponen gaya searah perpindahan, nol jika tegak lurus perpindahan, dan negatif jika melawan gerak (seperti gaya gesek kinetik).',
        asal: 'W = F · Δr = F · s · cos θ. Untuk gaya berubah F(x), usaha sama dengan luas daerah di bawah grafik F–x: W = ∫ F(x) dx.',
        hubungan: 'Menarik benda dengan sudut elevasi θ memperkecil gaya normal (N = mg − F sin θ) sehingga gaya gesek ikut turun, namun juga mengurangi komponen gaya dorong horizontal F cos θ.'
      },
      energi_kinetik: {
        judul: 'Energi Kinetik & Teorema Usaha–Energi',
        deskripsi: 'Setiap benda bermassa m yang bergerak dengan kelajuan v memiliki energi kinetik Ek = ½mv². Teorema Usaha–Energi menyatakan usaha total sama dengan perubahan energi kinetik.',
        asal: 'W_net = ΔEk = ½m(v₂² − v₁²). Pengereman kendaraan membutuhkan usaha negatif sebesar −Ek untuk menghentikan laju hingga v₂ = 0.',
        hubungan: 'Karena Ek sebanding dengan v², menggandakan kelajuan kendaraan membuat energi kinetik dan jarak pengereman meningkat 4 kali lipat.'
      },
      energi_potensial: {
        judul: 'Energi Potensial Gravitasi & Pegas Elastis',
        deskripsi: 'Energi potensial adalah energi tersimpan akibat konfigurasi posisi di dalam medan gaya konservatif (gravitasi bumi atau regangan pegas Hooke).',
        asal: 'Gravitasi dekat permukaan bumi: Ep = m·g·h. Pegas elastis (Hukum Hooke F = kx): Ep_p = ½k·x² (luas segitiga grafik F–x).',
        hubungan: 'Gaya konservatif memenuhi F = −dEp/dx dan usahanya tidak bergantung pada bentuk lintasan, melainkan hanya selisih posisi awal dan akhir.'
      },
      kekekalan_energi: {
        judul: 'Hukum Kekekalan Energi Mekanik',
        deskripsi: 'Pada sistem terisolasi tanpa gaya gesek atau gaya disipatif non-konservatif, jumlah energi potensial dan energi kinetik selalu tetap konstan sepanjang gerak.',
        asal: 'Ep₁ + Ek₁ = Ep₂ + Ek₂. Jika terdapat gesekan luar, berlaku W_non-konservatif = ΔEm = Em₂ − Em₁ (sebagian Em berubah menjadi energi termal).',
        hubungan: 'Menggabungkan dinamika gerak di bidang lengkung, bandul, roller coaster, dan lontaran pegas ke dalam satu persamaan energi yang ringkas.'
      },
      daya_efisiensi: {
        judul: 'Daya Mekanik & Efisiensi Mesin',
        deskripsi: 'Daya (P) mengukur seberapa cepat usaha dikerjakan per satuan waktu dalam satuan Watt (J/s). Efisiensi (η) membandingkan daya keluaran berguna terhadap daya masukan.',
        asal: 'P_rata = W / Δt, dan daya sesaat P = F · v · cos θ. Efisiensi mesin η = (P_out / P_in) × 100% selalu ≤ 100% karena rugi gesekan dan panas.',
        hubungan: 'Dua mesin yang melakukan usaha sama belum tentu berdaya sama; mesin yang menyelesaikan pekerjaan lebih cepat menghasilkan daya yang lebih besar.'
      }
    }
  };

  // 4. Engine Mindmap Ruang Hampa (Cosmic Vacuum Space Engine)
  class EngineMindmap {
    constructor(canvasId, data, detailId) {
      this.canvas = document.getElementById(canvasId);
      this.data = data;
      this.detailEl = document.getElementById(detailId);
      if (!this.canvas) return;

      this.ctx = this.canvas.getContext('2d');
      this.activeNodeId = data.nodes[1].id;
      this.hoverNodeId = null;

      this.width = 0;
      this.height = 0;
      this.dpr = 1;

      // Kamera Virtual Ruang Hampa (Pan & Zoom dengan Interpolasi Halus / LERP)
      this.camera = {
        panX: 0,
        panY: 0,
        zoom: 0.85,
        targetPanX: 0,
        targetPanY: 0,
        targetZoom: 0.85,
        minZoom: 0.15,
        maxZoom: 2.2
      };

      // State Interaksi Drag Mouse
      this.isDragging = false;
      this.dragStartX = 0;
      this.dragStartY = 0;
      this.initialPanX = 0;
      this.initialPanY = 0;
      this.hasDragged = false;

      // Partikel Bintang di Ruang Hampa (Ambient Starfield)
      this.bintangRuang = [];
      this.initBintangRuang();

      // Partikel Aliran Energi Konstelasi
      this.partikelAliran = [];
      this.initPartikelAliran();

      this.animId = null;
      this.isAktif = false;
      this.aturUkuran();
      this.pusatkanTampilan(false);
      this.bindEvents();
      this.setupVisibility();
      this.tampilkanUlasan(this.activeNodeId);
    }

    setupVisibility() {
      if (typeof ResizeObserver !== 'undefined' && this.canvas) {
        this.resizeObserver = new ResizeObserver(() => {
          if (this.canvas && this.canvas.offsetParent !== null) {
            this.aturUkuran();
          }
        });
        if (this.canvas.parentElement) {
          this.resizeObserver.observe(this.canvas.parentElement);
        } else {
          this.resizeObserver.observe(this.canvas);
        }
      }

      if ('IntersectionObserver' in window) {
        this.visibilityObserver = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting && this.canvas && this.canvas.offsetParent !== null) {
              this.aturUkuran();
              this.pusatkanTampilan(false);
              this.mulaiAnimasi();
            } else {
              this.hentikanAnimasi();
            }
          });
        }, { threshold: 0.02 });
        this.visibilityObserver.observe(this.canvas);
      } else {
        if (this.canvas && this.canvas.offsetParent !== null) {
          this.mulaiAnimasi();
        }
      }
    }

    mulaiAnimasi() {
      if (this.isAktif) return;
      if (!this.canvas || this.canvas.offsetParent === null) return;
      this.isAktif = true;
      this.aturUkuran();
      this.loop();
    }

    hentikanAnimasi() {
      this.isAktif = false;
      if (this.animId) {
        cancelAnimationFrame(this.animId);
        this.animId = null;
      }
    }

    loop() {
      if (!this.isAktif) return;
      if (!this.canvas || this.canvas.offsetParent === null) {
        this.hentikanAnimasi();
        return;
      }
      this.render();
      this.animId = requestAnimationFrame(() => this.loop());
    }

    aturUkuran() {
      if (!this.canvas) return;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      const parent = this.canvas.parentElement;
      const rect = this.canvas.getBoundingClientRect();
      const parentRect = parent ? parent.getBoundingClientRect() : null;
      const newW = rect.width || (parentRect ? parentRect.width : 0) || (parent ? parent.clientWidth : 0) || 900;
      const newH = rect.height || (parentRect ? parentRect.height : 0) || (parent ? parent.clientHeight : 0) || 400;
      this.width = newW;
      this.height = newH;
      const targetW = Math.floor(newW * this.dpr);
      const targetH = Math.floor(newH * this.dpr);
      if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
        this.canvas.width = targetW;
        this.canvas.height = targetH;
      }
    }

    initBintangRuang() {
      this.bintangRuang = [];
      const JUMLAH_BINTANG = 110;
      for (let i = 0; i < JUMLAH_BINTANG; i++) {
        this.bintangRuang.push({
          wx: (Math.random() - 0.5) * 2600,
          wy: (Math.random() - 0.5) * 1800,
          radius: 0.7 + Math.random() * 1.8,
          alpha: 0.2 + Math.random() * 0.7,
          kecepatanKedip: 0.01 + Math.random() * 0.02,
          faseKedip: Math.random() * Math.PI * 2
        });
      }
    }

    initPartikelAliran() {
      this.partikelAliran = [];
      const JUMLAH = 32;
      for (let i = 0; i < JUMLAH; i++) {
        const edgeIdx = i % this.data.edges.length;
        this.partikelAliran.push({
          edgeIdx: edgeIdx,
          t: Math.random(),
          speed: 0.003 + Math.random() * 0.004,
          size: 2.2 + Math.random() * 1.8
        });
      }
    }

    // Transformasi Koordinat Dunia (World) <-> Layar (Screen)
    worldToScreen(wx, wy) {
      return {
        x: this.width / 2 + (wx + this.camera.panX) * this.camera.zoom,
        y: this.height / 2 + (wy + this.camera.panY) * this.camera.zoom
      };
    }

    screenToWorld(sx, sy) {
      return {
        wx: (sx - this.width / 2) / this.camera.zoom - this.camera.panX,
        wy: (sy - this.height / 2) / this.camera.zoom - this.camera.panY
      };
    }

    // Pusatkan seluruh peta agar pas dalam jendela (Fit to View)
    pusatkanTampilan(smooth = true) {
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (const n of this.data.nodes) {
        if (n.wx < minX) minX = n.wx;
        if (n.wx > maxX) maxX = n.wx;
        if (n.wy < minY) minY = n.wy;
        if (n.wy > maxY) maxY = n.wy;
      }

      // Tambahkan batas margin kartu simpul (w:176, h:66) adaptif untuk layar ponsel
      const padX = this.width < 500 ? 50 : 120;
      const padY = this.height < 400 ? 40 : 90;
      minX -= padX;
      maxX += padX;
      minY -= padY;
      maxY += padY;

      const spanX = maxX - minX || 1000;
      const spanY = maxY - minY || 600;

      const zoomX = this.width / spanX;
      const zoomY = this.height / spanY;
      const fitZoom = Math.max(this.camera.minZoom, Math.min(1.15, Math.min(zoomX, zoomY) * 0.92));

      const midX = (minX + maxX) / 2;
      const midY = (minY + maxY) / 2;

      if (smooth) {
        this.camera.targetZoom = fitZoom;
        this.camera.targetPanX = -midX;
        this.camera.targetPanY = -midY;
      } else {
        this.camera.zoom = fitZoom;
        this.camera.targetZoom = fitZoom;
        this.camera.panX = -midX;
        this.camera.targetPanX = -midX;
        this.camera.panY = -midY;
        this.camera.targetPanY = -midY;
      }
      this.updateZoomLabel();
      this.mulaiAnimasi();
    }

    // Fokuskan kamera ke simpul tertentu
    fokuskanKeNode(nodeId) {
      const node = this.data.nodes.find(n => n.id === nodeId);
      if (!node) return;
      this.camera.targetPanX = -node.wx;
      this.camera.targetPanY = -node.wy;
      this.mulaiAnimasi();
    }

    updateZoomLabel() {
      if (this.data.zoomLabelId) {
        const el = document.getElementById(this.data.zoomLabelId);
        if (el) {
          el.textContent = Math.round(this.camera.targetZoom * 100) + '%';
        }
      }
    }

    bindEvents() {
      // 1. Hover deteksi hanya pada elemen kanvas langsung (tidak membebani global window)
      this.canvas.addEventListener('mousemove', (e) => {
        if (this.isDragging) return;
        const rect = this.canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        if (mx < 0 || mx > this.width || my < 0 || my > this.height) return;

        const worldPos = this.screenToWorld(mx, my);
        let found = null;
        const cardW = 176;
        const cardH = 66;

        for (const node of this.data.nodes) {
          if (worldPos.wx >= node.wx - cardW / 2 && worldPos.wx <= node.wx + cardW / 2 &&
              worldPos.wy >= node.wy - cardH / 2 && worldPos.wy <= node.wy + cardH / 2) {
            found = node.id;
            break;
          }
        }

        if (this.hoverNodeId !== found) {
          this.hoverNodeId = found;
          this.canvas.style.cursor = found ? 'pointer' : 'grab';
        }
      });

      this.canvas.addEventListener('mouseleave', () => {
        if (!this.isDragging) {
          this.hoverNodeId = null;
          this.canvas.style.cursor = 'grab';
        }
      });

      // 2. Mouse Drag & Pan di Ruang Hampa (Listener global dipasang HANYA saat drag aktif)
      this.canvas.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return; // Hanya klik kiri
        const rect = this.canvas.getBoundingClientRect();
        this.dragStartX = e.clientX - rect.left;
        this.dragStartY = e.clientY - rect.top;
        this.initialPanX = this.camera.targetPanX;
        this.initialPanY = this.camera.targetPanY;
        this.isDragging = true;
        this.hasDragged = false;
        this.canvas.style.cursor = 'grabbing';
        this.mulaiAnimasi();

        const onDragMove = (ev) => {
          if (!this.isDragging) return;
          const curX = ev.clientX - rect.left;
          const curY = ev.clientY - rect.top;
          const dx = curX - this.dragStartX;
          const dy = curY - this.dragStartY;

          if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
            this.hasDragged = true;
          }

          this.camera.targetPanX = this.initialPanX + dx / this.camera.zoom;
          this.camera.targetPanY = this.initialPanY + dy / this.camera.zoom;
        };

        const onDragEnd = (ev) => {
          if (!this.isDragging) return;
          this.isDragging = false;
          window.removeEventListener('mousemove', onDragMove);
          window.removeEventListener('mouseup', onDragEnd);
          this.canvas.style.cursor = this.hoverNodeId ? 'pointer' : 'grab';

          // Jika hanya klik biasa (tanpa geser signifikan), deteksi pemilihan simpul
          if (!this.hasDragged) {
            const mx = ev.clientX - rect.left;
            const my = ev.clientY - rect.top;
            const worldPos = this.screenToWorld(mx, my);
            const cardW = 176;
            const cardH = 66;

            for (const node of this.data.nodes) {
              if (worldPos.wx >= node.wx - cardW / 2 && worldPos.wx <= node.wx + cardW / 2 &&
                  worldPos.wy >= node.wy - cardH / 2 && worldPos.wy <= node.wy + cardH / 2) {
                this.setAktif(node.id, true);
                break;
              }
            }
          }
        };

        window.addEventListener('mousemove', onDragMove, { passive: true });
        window.addEventListener('mouseup', onDragEnd, { passive: true });
      });

      // 3. Zoom dengan Roda Mouse (Zoom ke Arah Kursor Mouse)
      this.canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        this.mulaiAnimasi();
        const rect = this.canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const worldBefore = this.screenToWorld(mouseX, mouseY);
        const zoomDelta = e.deltaY < 0 ? 1.14 : 0.88;
        const nextZoom = Math.max(this.camera.minZoom, Math.min(this.camera.maxZoom, this.camera.targetZoom * zoomDelta));

        this.camera.targetZoom = nextZoom;
        // Posisikan pan agar posisi dunia di bawah kursor tetap diam
        this.camera.targetPanX = (mouseX - this.width / 2) / nextZoom - worldBefore.wx;
        this.camera.targetPanY = (mouseY - this.height / 2) / nextZoom - worldBefore.wy;

        this.updateZoomLabel();
      }, { passive: false });

      // 4. Touch Drag & Pinch Zoom untuk Perangkat Sentuh
      let touchStartDist = 0;
      let touchStartZoom = 1;
      let touchLastX = 0;
      let touchLastY = 0;

      this.canvas.addEventListener('touchstart', (e) => {
        this.mulaiAnimasi();
        if (e.touches.length === 1) {
          const t = e.touches[0];
          const rect = this.canvas.getBoundingClientRect();
          touchLastX = t.clientX - rect.left;
          touchLastY = t.clientY - rect.top;
          this.initialPanX = this.camera.targetPanX;
          this.initialPanY = this.camera.targetPanY;
          this.dragStartX = touchLastX;
          this.dragStartY = touchLastY;
          this.hasDragged = false;
        } else if (e.touches.length === 2) {
          const dx = e.touches[0].clientX - e.touches[1].clientX;
          const dy = e.touches[0].clientY - e.touches[1].clientY;
          touchStartDist = Math.hypot(dx, dy);
          touchStartZoom = this.camera.targetZoom;
        }
      }, { passive: true });

      this.canvas.addEventListener('touchmove', (e) => {
        this.mulaiAnimasi();
        if (e.touches.length === 1) {
          const t = e.touches[0];
          const rect = this.canvas.getBoundingClientRect();
          const curX = t.clientX - rect.left;
          const curY = t.clientY - rect.top;
          const dx = curX - this.dragStartX;
          const dy = curY - this.dragStartY;

          if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
            this.hasDragged = true;
          }

          this.camera.targetPanX = this.initialPanX + dx / this.camera.zoom;
          this.camera.targetPanY = this.initialPanY + dy / this.camera.zoom;
        } else if (e.touches.length === 2) {
          e.preventDefault();
          const dx = e.touches[0].clientX - e.touches[1].clientX;
          const dy = e.touches[0].clientY - e.touches[1].clientY;
          const currentDist = Math.hypot(dx, dy);
          if (touchStartDist > 0) {
            const factor = currentDist / touchStartDist;
            this.camera.targetZoom = Math.max(this.camera.minZoom, Math.min(this.camera.maxZoom, touchStartZoom * factor));
            this.updateZoomLabel();
          }
        }
      }, { passive: false });

      this.canvas.addEventListener('touchend', (e) => {
        if (e.touches.length === 0 && !this.hasDragged) {
          // Klik sentuh simpul
          const worldPos = this.screenToWorld(touchLastX, touchLastY);
          const cardW = 176;
          const cardH = 66;

          for (const node of this.data.nodes) {
            if (worldPos.wx >= node.wx - cardW / 2 && worldPos.wx <= node.wx + cardW / 2 &&
                worldPos.wy >= node.wy - cardH / 2 && worldPos.wy <= node.wy + cardH / 2) {
              this.setAktif(node.id, true);
              break;
            }
          }
        }
      });
    }

    setAktif(nodeId, picuNavigasiSubbab = false) {
      this.activeNodeId = nodeId;
      this.tampilkanUlasan(nodeId);
      this.fokuskanKeNode(nodeId);
      this.mulaiAnimasi();

      const node = this.data.nodes.find(n => n.id === nodeId);
      if (node && node.subId && picuNavigasiSubbab) {
        if (this.data.id === 'gerak' && typeof window.pilihSubBab === 'function') {
          window.pilihSubBab(node.subId);
        } else if (this.data.id === 'dinamika' && typeof window.pilihSubBabDinamika === 'function') {
          window.pilihSubBabDinamika(node.subId);
        } else if (this.data.id === 'termodinamika' && typeof window.pilihSubBabTermodinamika === 'function') {
          window.pilihSubBabTermodinamika(node.subId);
        } else if (this.data.id === 'optik' && typeof window.pilihSubBabOptik === 'function') {
          window.pilihSubBabOptik(node.subId);
        } else if (this.data.id === 'listrik' && typeof window.pilihSubBabListrik === 'function') {
          window.pilihSubBabListrik(node.subId);
        }
      }
    }

    zoomIn() {
      this.camera.targetZoom = Math.min(this.camera.maxZoom, this.camera.targetZoom * 1.25);
      this.updateZoomLabel();
      this.mulaiAnimasi();
    }

    zoomOut() {
      this.camera.targetZoom = Math.max(this.camera.minZoom, this.camera.targetZoom * 0.80);
      this.updateZoomLabel();
      this.mulaiAnimasi();
    }

    tampilkanUlasan(nodeId) {
      if (!this.detailEl) return;
      const ulasan = this.data.ulasan[nodeId] || this.data.ulasan['root'];
      const node = this.data.nodes.find(n => n.id === nodeId) || this.data.nodes[0];

      const html = `
        <div class="mindmap-ulasan-isi">
          <div class="mindmap-ulasan-header">
            <div>
              <span class="mindmap-ulasan-tag" style="border-color:${node.warna}; color:${node.warna}">${node.badge}</span>
              <h4 class="mindmap-ulasan-judul">${ulasan.judul}</h4>
            </div>
            <div class="mindmap-ulasan-rumus">
              <code>${node.rumus}</code>
            </div>
          </div>
          <p class="mindmap-ulasan-deskripsi">${ulasan.deskripsi}</p>
          <div class="mindmap-ulasan-grid">
            <div class="mindmap-ulasan-kolom">
              <strong>Asal-Usul &amp; Penurunan:</strong>
              <span>${ulasan.asal}</span>
            </div>
            <div class="mindmap-ulasan-kolom">
              <strong>Keterkaitan dengan Konsep Lain:</strong>
              <span>${ulasan.hubungan}</span>
            </div>
          </div>
        </div>
      `;
      this.detailEl.innerHTML = html;
    }

    render() {
      const ctx = this.ctx;
      const isLight = document.documentElement.getAttribute('data-tema') === 'light';

      // Interpolasi Halus (LERP) Kamera Virtual
      this.camera.panX += (this.camera.targetPanX - this.camera.panX) * 0.16;
      this.camera.panY += (this.camera.targetPanY - this.camera.panY) * 0.16;
      this.camera.zoom += (this.camera.targetZoom - this.camera.zoom) * 0.16;

      ctx.save();
      ctx.scale(this.dpr, this.dpr);
      ctx.clearRect(0, 0, this.width, this.height);

      // 1. Gambar Bintang Ruang Hampa (Cosmic Starfield)
      this.gambarBintang(ctx, isLight);

      // 2. Gambar Cincin Gravitasi Orbital / Pandu Kosmis
      this.gambarCincinKosmis(ctx, isLight);

      // 3. Gambar Garis Kurva Relasi Antar Konsep
      this.gambarRelasi(ctx, isLight);

      // 4. Gambar Partikel Aliran Energi
      this.gambarPartikelAliran(ctx, isLight);

      // 5. Gambar Label Keterkaitan pada Garis Relasi
      this.gambarLabelRelasi(ctx, isLight);

      // 6. Gambar Kartu Simpul Konsep
      this.gambarNodes(ctx, isLight);

      ctx.restore();
    }

    gambarBintang(ctx, isLight) {
      for (const b of this.bintangRuang) {
        b.faseKedip += b.kecepatanKedip;
        const kedip = Math.sin(b.faseKedip) * 0.25;
        const currentAlpha = Math.max(0.1, Math.min(1.0, b.alpha + kedip));

        const spos = this.worldToScreen(b.wx, b.wy);
        if (spos.x < -20 || spos.x > this.width + 20 || spos.y < -20 || spos.y > this.height + 20) {
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(spos.x, spos.y, b.radius * Math.max(0.6, this.camera.zoom * 0.8), 0, Math.PI * 2);
        ctx.fillStyle = isLight
          ? 'rgba(40, 70, 140, ' + (currentAlpha * 0.45).toFixed(2) + ')'
          : 'rgba(255, 255, 255, ' + (currentAlpha * 0.85).toFixed(2) + ')';
        ctx.fill();
        ctx.restore();
      }
    }

    gambarCincinKosmis(ctx, isLight) {
      const rootNode = this.data.nodes[0];
      if (!rootNode) return;
      const rScreen = this.worldToScreen(rootNode.wx, rootNode.wy);

      ctx.save();
      ctx.strokeStyle = isLight ? 'rgba(54, 96, 216, 0.08)' : 'rgba(108, 142, 245, 0.09)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 8]);

      const radii = [280, 520, 780];
      for (const rad of radii) {
        const sRad = rad * this.camera.zoom;
        ctx.beginPath();
        ctx.arc(rScreen.x, rScreen.y, sRad, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.restore();
    }

    gambarRelasi(ctx, isLight) {
      for (const edge of this.data.edges) {
        const nFrom = this.data.nodes.find(n => n.id === edge.from);
        const nTo = this.data.nodes.find(n => n.id === edge.to);
        if (!nFrom || !nTo) continue;

        const p1 = this.worldToScreen(nFrom.wx, nFrom.wy);
        const p2 = this.worldToScreen(nTo.wx, nTo.wy);

        const isActiveEdge = (this.activeNodeId === edge.from || this.activeNodeId === edge.to);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);

        const midX = (p1.x + p2.x) / 2;
        const midY = (p1.y + p2.y) / 2 + (edge.lengkung ? edge.lengkung * (p2.x - p1.x) : 0);

        ctx.quadraticCurveTo(midX, midY, p2.x, p2.y);

        if (isActiveEdge) {
          ctx.strokeStyle = isLight ? 'rgba(54, 96, 216, 0.85)' : 'rgba(108, 142, 245, 0.9)';
          ctx.lineWidth = Math.max(1.8, 2.6 * this.camera.zoom);
          ctx.shadowColor = isLight ? 'rgba(54, 96, 216, 0.35)' : 'rgba(108, 142, 245, 0.55)';
          ctx.shadowBlur = 10;
        } else {
          ctx.strokeStyle = isLight ? 'rgba(40, 60, 110, 0.18)' : 'rgba(255, 255, 255, 0.13)';
          ctx.lineWidth = Math.max(1.2, 1.6 * this.camera.zoom);
        }
        ctx.stroke();
        ctx.restore();
      }
    }

    gambarPartikelAliran(ctx, isLight) {
      for (const p of this.partikelAliran) {
        const edge = this.data.edges[p.edgeIdx];
        if (!edge) continue;

        const nFrom = this.data.nodes.find(n => n.id === edge.from);
        const nTo = this.data.nodes.find(n => n.id === edge.to);
        if (!nFrom || !nTo) continue;

        const p1 = this.worldToScreen(nFrom.wx, nFrom.wy);
        const p2 = this.worldToScreen(nTo.wx, nTo.wy);

        p.t += p.speed;
        if (p.t > 1) p.t = 0;

        const midX = (p1.x + p2.x) / 2;
        const midY = (p1.y + p2.y) / 2 + (edge.lengkung ? edge.lengkung * (p2.x - p1.x) : 0);

        const inv = 1 - p.t;
        const bx = inv * inv * p1.x + 2 * inv * p.t * midX + p.t * p.t * p2.x;
        const by = inv * inv * p1.y + 2 * inv * p.t * midY + p.t * p.t * p2.y;

        const isActiveEdge = (this.activeNodeId === edge.from || this.activeNodeId === edge.to);

        ctx.save();
        ctx.beginPath();
        ctx.arc(bx, by, Math.max(1.5, p.size * this.camera.zoom), 0, Math.PI * 2);
        ctx.fillStyle = isActiveEdge
          ? (isLight ? '#3660d8' : '#7ba2ff')
          : (isLight ? 'rgba(54, 96, 216, 0.45)' : 'rgba(255, 255, 255, 0.5)');
        ctx.fill();
        ctx.restore();
      }
    }

    gambarLabelRelasi(ctx, isLight) {
      // Sembunyikan teks relasi jika di-zoom out terlalu jauh agar tidak berantakan
      if (this.camera.zoom < 0.34) return;

      ctx.save();
      const fontSize = Math.max(8.5, Math.min(11, 10 * this.camera.zoom));
      ctx.font = '600 ' + fontSize + 'px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (const edge of this.data.edges) {
        if (!edge.label) continue;
        const nFrom = this.data.nodes.find(n => n.id === edge.from);
        const nTo = this.data.nodes.find(n => n.id === edge.to);
        if (!nFrom || !nTo) continue;

        const p1 = this.worldToScreen(nFrom.wx, nFrom.wy);
        const p2 = this.worldToScreen(nTo.wx, nTo.wy);

        const midX = (p1.x + p2.x) / 2;
        const midY = (p1.y + p2.y) / 2 + (edge.lengkung ? edge.lengkung * (p2.x - p1.x) : 0);

        const t = 0.5;
        const inv = 1 - t;
        const lx = inv * inv * p1.x + 2 * inv * t * midX + t * t * p2.x;
        const ly = inv * inv * p1.y + 2 * inv * t * midY + t * t * p2.y;

        const isActiveEdge = (this.activeNodeId === edge.from || this.activeNodeId === edge.to);
        const text = edge.label;
        const textWidth = ctx.measureText(text).width;

        ctx.fillStyle = isLight
          ? (isActiveEdge ? '#ffffff' : 'rgba(248, 250, 255, 0.95)')
          : (isActiveEdge ? '#161a26' : 'rgba(12, 15, 22, 0.92)');
        ctx.strokeStyle = isActiveEdge
          ? (isLight ? 'rgba(54, 96, 216, 0.45)' : 'rgba(108, 142, 245, 0.55)')
          : (isLight ? 'rgba(40, 60, 110, 0.14)' : 'rgba(255, 255, 255, 0.10)');
        ctx.lineWidth = 1;

        const padH = 10;
        const padV = 5;
        const rx = lx - textWidth / 2 - padH;
        const ry = ly - fontSize / 2 - padV;
        const rw = textWidth + padH * 2;
        const rh = fontSize + padV * 2;
        const rad = 6;

        ctx.beginPath();
        ctx.roundRect(rx, ry, rw, rh, rad);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isActiveEdge
          ? (isLight ? '#2043a6' : '#9bbaff')
          : (isLight ? '#5a6b82' : '#8895ad');
        ctx.fillText(text, lx, ly);
      }
      ctx.restore();
    }

    gambarNodes(ctx, isLight) {
      const baseW = 176;
      const baseH = 66;
      const w = baseW * this.camera.zoom;
      const h = baseH * this.camera.zoom;

      for (const node of this.data.nodes) {
        const pos = this.worldToScreen(node.wx, node.wy);
        const x = pos.x - w / 2;
        const y = pos.y - h / 2;
        const isAktif = (this.activeNodeId === node.id);
        const isHover = (this.hoverNodeId === node.id);

        ctx.save();

        // Efek Halo Bercahaya untuk Simpul Aktif
        if (isAktif) {
          ctx.shadowColor = node.warna;
          ctx.shadowBlur = 22 * this.camera.zoom;
        } else if (isHover) {
          ctx.shadowColor = isLight ? 'rgba(40, 60, 120, 0.18)' : 'rgba(0, 0, 0, 0.65)';
          ctx.shadowBlur = 14 * this.camera.zoom;
        }

        // Latar Belakang Kartu Simpul Kosmis
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, Math.max(4, 10 * this.camera.zoom));

        if (isLight) {
          ctx.fillStyle = isAktif ? '#ffffff' : (isHover ? '#ffffff' : 'rgba(255, 255, 255, 0.95)');
          ctx.strokeStyle = isAktif ? node.warna : (isHover ? 'rgba(54, 96, 216, 0.45)' : 'rgba(40, 60, 110, 0.16)');
        } else {
          ctx.fillStyle = isAktif ? '#181e2c' : (isHover ? '#151925' : 'rgba(18, 22, 31, 0.95)');
          ctx.strokeStyle = isAktif ? node.warna : (isHover ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.10)');
        }
        ctx.lineWidth = isAktif ? Math.max(1.8, 2.4 * this.camera.zoom) : Math.max(1, 1.2 * this.camera.zoom);
        ctx.fill();
        ctx.stroke();

        ctx.shadowBlur = 0;

        // Teks dan Label di dalam Kartu Simpul (Adaptif Zoom Ponsel)
        const zm = this.camera.zoom;
        if (zm >= 0.18) {
          if (zm >= 0.30) {
            // Badge Kategori
            const badgeSize = Math.max(7, Math.min(10, 8.5 * zm));
            ctx.font = '700 ' + badgeSize + 'px Inter, sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.fillStyle = node.warna;
            ctx.fillText(node.badge, x + Math.max(6, 12 * zm), y + Math.max(4, 9 * zm));

            // Judul Simpul Konsep
            const titleSize = Math.max(8.5, Math.min(13.5, 12 * zm));
            ctx.font = '800 ' + titleSize + 'px Inter, sans-serif';
            ctx.fillStyle = isLight ? '#121927' : '#e8ecf4';
            ctx.fillText(node.label, x + Math.max(6, 12 * zm), y + Math.max(15, 23 * zm));

            // Rumus Kunci Matematika
            if (zm >= 0.36 && node.rumus) {
              const formulaSize = Math.max(7.5, Math.min(11, 9.5 * zm));
              ctx.font = '600 ' + formulaSize + 'px ui-monospace, monospace';
              ctx.fillStyle = isLight ? '#55637a' : '#8e9ab2';
              ctx.fillText(node.rumus, x + Math.max(6, 12 * zm), y + Math.max(26, 43 * zm));
            }

            // Titik Suar Indikator Kosmis
            ctx.beginPath();
            ctx.arc(x + w - Math.max(6, 14 * zm), y + Math.max(6, 14 * zm), Math.max(2, 4.5 * zm), 0, Math.PI * 2);
            ctx.fillStyle = isAktif ? node.warna : (isLight ? '#ccd5e4' : '#333b4d');
            ctx.fill();
          } else {
            // Pada zoom rendah (0.18 s.d. 0.30) di layar ponsel, tetap render judul simpul agar tidak kosong
            const titleSize = Math.max(7.5, Math.min(11, 10 * zm));
            ctx.font = '800 ' + titleSize + 'px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = isLight ? '#121927' : '#e8ecf4';
            ctx.fillText(node.label, x + w / 2, y + h / 2);
          }
        }

        ctx.restore();
      }
    }
  }

  // 4. Inisialisasi & Pengikatan HUD Navigasi
  let mindmapGerak = null;
  let mindmapDinamika = null;
  let mindmapTermodinamika = null;
  let mindmapOptik = null;
  let mindmapListrik = null;
  let mindmapFluida = null;
  let mindmapTegar = null;
  let mindmapGelombang = null;
  let mindmapUsaha = null;

  function initMindmaps() {
    if (document.getElementById('cMindmapGerak')) {
      mindmapGerak = new EngineMindmap('cMindmapGerak', DATA_KINEMATIKA, 'mindmapGerakDetail');
      pasangHudControls('mindmapGerakPanel', mindmapGerak);
    }
    if (document.getElementById('cMindmapDinamika')) {
      mindmapDinamika = new EngineMindmap('cMindmapDinamika', DATA_DINAMIKA, 'mindmapDinamikaDetail');
      pasangHudControls('mindmapDinamikaPanel', mindmapDinamika);
    }
    if (document.getElementById('cMindmapTermodinamika')) {
      mindmapTermodinamika = new EngineMindmap('cMindmapTermodinamika', DATA_TERMODINAMIKA, 'mindmapTermodinamikaDetail');
      pasangHudControls('mindmapTermodinamikaPanel', mindmapTermodinamika);
    }
    if (document.getElementById('cMindmapOptik')) {
      mindmapOptik = new EngineMindmap('cMindmapOptik', DATA_OPTIK, 'mindmapOptikDetail');
      pasangHudControls('mindmapOptikPanel', mindmapOptik);
    }
    if (document.getElementById('cMindmapListrik')) {
      mindmapListrik = new EngineMindmap('cMindmapListrik', DATA_LISTRIK, 'mindmapListrikDetail');
      pasangHudControls('mindmapListrikPanel', mindmapListrik);
    }
    if (document.getElementById('cMindmapFluida')) {
      mindmapFluida = new EngineMindmap('cMindmapFluida', DATA_FLUIDA, 'mindmapFluidaDetail');
      pasangHudControls('mindmapFluidaPanel', mindmapFluida);
    }
    if (document.getElementById('cMindmapTegar')) {
      mindmapTegar = new EngineMindmap('cMindmapTegar', DATA_TEGAR, 'mindmapTegarDetail');
      pasangHudControls('mindmapTegarPanel', mindmapTegar);
    }
    if (document.getElementById('cMindmapGelombang')) {
      mindmapGelombang = new EngineMindmap('cMindmapGelombang', DATA_GELOMBANG, 'mindmapGelombangDetail');
      pasangHudControls('mindmapGelombangPanel', mindmapGelombang);
    }
    if (document.getElementById('cMindmapUsaha')) {
      mindmapUsaha = new EngineMindmap('cMindmapUsaha', DATA_USAHA, 'mindmapUsahaDetail');
      pasangHudControls('mindmapUsahaPanel', mindmapUsaha);
    }
  }

  function pasangHudControls(panelId, engineInstance) {
    const panel = document.getElementById(panelId);
    if (!panel || !engineInstance) return;

    panel.querySelectorAll('[data-aksi]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const aksi = btn.dataset.aksi;
        if (aksi === 'zoom-in') {
          engineInstance.zoomIn();
        } else if (aksi === 'zoom-out') {
          engineInstance.zoomOut();
        } else if (aksi === 'reset') {
          engineInstance.pusatkanTampilan(true);
        }
      });
    });

    const btnPusatHeader = panel.querySelector('.tombol-kecil');
    if (btnPusatHeader) {
      btnPusatHeader.addEventListener('click', (e) => {
        e.stopPropagation();
        engineInstance.pusatkanTampilan(true);
      });
    }
  }

  // Antarmuka Eksternal
  window.MindmapFisika = {
    pilihSubBab: function (babId, subId) {
      if (babId === 'gerak' && mindmapGerak) {
        mindmapGerak.setAktif(subId, false);
      } else if (babId === 'dinamika' && mindmapDinamika) {
        mindmapDinamika.setAktif(subId, false);
      } else if (babId === 'termodinamika' && mindmapTermodinamika) {
        mindmapTermodinamika.setAktif(subId, false);
      } else if (babId === 'optik' && mindmapOptik) {
        mindmapOptik.setAktif(subId, false);
      } else if (babId === 'listrik' && mindmapListrik) {
        mindmapListrik.setAktif(subId, false);
      } else if (babId === 'fluida' && mindmapFluida) {
        mindmapFluida.setAktif(subId, false);
      } else if (babId === 'tegar' && mindmapTegar) {
        mindmapTegar.setAktif(subId, false);
      } else if (babId === 'gelombang' && mindmapGelombang) {
        mindmapGelombang.setAktif(subId, false);
      } else if (babId === 'usaha' && mindmapUsaha) {
        mindmapUsaha.setAktif(subId, false);
      }
    },
    refresh: function () {
      const all = [mindmapGerak, mindmapDinamika, mindmapTermodinamika, mindmapOptik, mindmapListrik, mindmapFluida, mindmapTegar, mindmapGelombang, mindmapUsaha];
      all.forEach(m => {
        if (m && m.canvas && m.canvas.offsetParent !== null) {
          m.aturUkuran();
          m.pusatkanTampilan(false);
          m.mulaiAnimasi();
        } else if (m) {
          m.hentikanAnimasi();
        }
      });
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMindmaps);
  } else {
    initMindmaps();
  }

})();
