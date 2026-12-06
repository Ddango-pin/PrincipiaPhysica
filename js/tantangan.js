/**
 * Principia Physica - Lab Tantangan Fisika Terpandu
 * Desain: Clean Scientific Editorial UI (Bebas Emoji, SVG Native)
 * Mendukung: Kinematika, Dinamika, Termodinamika, Mekanika Fluida, Optik, Listrik.
 */

(() => {
  // Penyimpanan Misi Selesai di localStorage (kompatibel dengan data lama)
  const STORAGE_KEY = "principia_misi_progres";
  function ambilProgres() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || JSON.parse(localStorage.getItem("fisikalab_misi_progres")) || {};
    } catch {
      return {};
    }
  }
  function simpanProgres(misiId) {
    const p = ambilProgres();
    p[misiId] = true;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    } catch {}
  }

  // Ikon SVG Minimalis
  const SVG = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20 6L9 17l-5-5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01" stroke-linecap="round"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 21h5v-5"/></svg>',
    verify: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>'
  };

  // --- BANK DATA MISI SELURUH BAB ---
  const DATA_MISI = {
    // 1. KINEMATIKA GERAK
    gerak: {
      glbb: [
        {
          id: "gerak_glbb_1",
          judul: "Tantangan 1: Kecepatan Akhir Mobil",
          instruksi: "Sesuaikan kecepatan awal (v₀) dan percepatan (a) agar setelah durasi 4 detik (T = 4 s), kecepatan akhir mobil terukur tepat 24,0 m/s.",
          targetLabel: "Kecepatan Akhir (v)",
          targetVal: 24.0,
          satuan: "m/s",
          toleransi: 0.5,
          clue: "Gunakan persamaan GLBB kecepatan: v = v₀ + a · t. Contoh kombinasi: v₀ = 8 m/s dan a = 4 m/s².",
          hitung: (P) => {
            const v0 = Number(P.v0 ?? 0);
            const a = Number(P.a ?? 0);
            const t = Number(P.T ?? 4);
            return v0 + a * t;
          }
        },
        {
          id: "gerak_glbb_2",
          judul: "Tantangan 2: Jarak Tempuh 80 Meter",
          instruksi: "Atur parameter GLBB agar jarak perpindahan yang ditempuh mobil tepat bernilai 80,0 meter.",
          targetLabel: "Jarak Tempuh (s)",
          targetVal: 80.0,
          satuan: "m",
          toleransi: 2.0,
          clue: "Gunakan persamaan perpindahan: s = v₀·t + ½·a·t². Sesuaikan nilai v₀ dan a hingga s mendekati 80 m.",
          hitung: (P) => {
            const v0 = Number(P.v0 ?? 0);
            const a = Number(P.a ?? 0);
            const t = Number(P.T ?? 4);
            return v0 * t + 0.5 * a * t * t;
          }
        }
      ],
      gjb: [
        {
          id: "gerak_gjb_1",
          judul: "Tantangan 1: Durasi Jatuh Bebas 3 Detik",
          instruksi: "Tentukan ketinggian awal (h) agar objek jatuh menyentuh permukaan tanah tepat dalam waktu 3,0 detik (g = 9,8 m/s²).",
          targetLabel: "Waktu Jatuh (t)",
          targetVal: 3.0,
          satuan: "s",
          toleransi: 0.1,
          clue: "Persamaan GJB: t = √(2h / g). Untuk t = 3,0 s, h = ½ · 9,8 · 3² ≈ 44,1 meter.",
          hitung: (P) => {
            const h = Number(P.h ?? 20);
            const g = Number(P.g ?? 9.8);
            return Math.sqrt((2 * h) / g);
          }
        },
        {
          id: "gerak_gjb_2",
          judul: "Tantangan 2: Kecepatan Tumbukan Tanah 28 m/s",
          instruksi: "Atur ketinggian awal (h) agar kelajuan benda sesaat sebelum menyentuh tanah tepat mencapai 28,0 m/s.",
          targetLabel: "Kecepatan Akhir (v)",
          targetVal: 28.0,
          satuan: "m/s",
          toleransi: 0.8,
          clue: "Rumus kecepatan tumbuk: v = √(2 · g · h). Nilai v = 28 m/s dicapai pada ketinggian h ≈ 40 meter.",
          hitung: (P) => {
            const h = Number(P.h ?? 20);
            const g = Number(P.g ?? 9.8);
            return Math.sqrt(2 * g * h);
          }
        }
      ],
      gva: [
        {
          id: "gerak_gva_1",
          judul: "Tantangan 1: Ketinggian Maksimum 32 Meter",
          instruksi: "Atur kelajuan lemparan vertikal ke atas (v₀) agar bola mencapai titik puncak pada ketinggian 32,0 meter.",
          targetLabel: "Tinggi Maksimum (h_maks)",
          targetVal: 32.0,
          satuan: "m",
          toleransi: 1.2,
          clue: "Puncak GVA dicapai saat vy = 0: h_maks = h₀ + v₀² / (2g). Untuk h_maks = 32 m, atur v₀ ≈ 25 m/s.",
          hitung: (P) => {
            const v0 = Number(P.v0 ?? 15);
            const g = Number(P.g ?? 9.8);
            const h0 = Number(P.h0 ?? 0);
            return h0 + (v0 * v0) / (2 * g);
          }
        }
      ],
      parabola: [
        {
          id: "gerak_parabola_1",
          judul: "Tantangan 1: Jangkauan Proyektil 60 Meter",
          instruksi: "Atur sudut elevasi (θ) dan kelajuan awal (v₀) agar lintasan proyektil mendarat tepat pada jarak horizontal 60,0 meter.",
          targetLabel: "Jarak Horizontal (x_maks)",
          targetVal: 60.0,
          satuan: "m",
          toleransi: 1.5,
          clue: "Jangkauan terjauh: x_maks = (v₀² · sin(2θ)) / g. Contoh: sudut 45° dengan v₀ sekitar 24,2 m/s.",
          hitung: (P) => {
            const v0 = Number(P.v0 ?? 20);
            const g = Number(P.g ?? 9.8);
            const deg = Number(P.sudut ?? 45);
            const rad = (deg * Math.PI) / 180;
            return (v0 * v0 * Math.sin(2 * rad)) / g;
          }
        },
        {
          id: "gerak_parabola_2",
          judul: "Tantangan 2: Titik Puncak Lintasan 20 Meter",
          instruksi: "Atur parameter tembakan agar puncak lintasan peluru berada tepat pada koordinat vertikal 20,0 meter.",
          targetLabel: "Ketinggian Puncak (y_maks)",
          targetVal: 20.0,
          satuan: "m",
          toleransi: 0.8,
          clue: "Tinggi maksimum lintasan: y_maks = (v₀² · sin²θ) / (2g).",
          hitung: (P) => {
            const v0 = Number(P.v0 ?? 20);
            const g = Number(P.g ?? 9.8);
            const deg = Number(P.sudut ?? 45);
            const rad = (deg * Math.PI) / 180;
            const vy = v0 * Math.sin(rad);
            return (vy * vy) / (2 * g);
          }
        }
      ]
    },

    // 2. DINAMIKA GERAK
    dinamika: {
      newton1: [
        {
          id: "dinamika_n1_1",
          judul: "Tantangan 1: Kondisi Kesetimbangan Dinamis",
          instruksi: "Atur gaya F = 0 N sehingga resultan gaya bernilai nol dan balok meluncur dengan kecepatan konstan (inersia murni).",
          targetLabel: "Percepatan Balok (a)",
          targetVal: 0.0,
          satuan: "m/s²",
          toleransi: 0.05,
          clue: "Hukum I Newton: Jika resultan gaya ΣF = 0, maka percepatan benda a = 0 m/s².",
          hitung: (dP) => {
            const F = Number(dP.F ?? 0);
            const m = Number(dP.m ?? 2);
            return Math.abs(F / (m || 1));
          }
        }
      ],
      newton2: [
        {
          id: "dinamika_n2_1",
          judul: "Tantangan 1: Percepatan Balok 4,0 m/s²",
          instruksi: "Atur gaya dorong F dan massa balok m agar percepatan linier yang dihasilkan bernilai tepat 4,0 m/s².",
          targetLabel: "Percepatan (a)",
          targetVal: 4.0,
          satuan: "m/s²",
          toleransi: 0.15,
          clue: "Hukum II Newton: a = F / m. Contoh: F = 16 N pada massa m = 4 kg, atau F = 8 N pada m = 2 kg.",
          hitung: (dP) => {
            const F = Number(dP.F ?? 10);
            const m = Number(dP.m ?? 2);
            return F / (m || 1);
          }
        },
        {
          id: "dinamika_n2_2",
          judul: "Tantangan 2: Kecepatan Akhir 18 m/s",
          instruksi: "Atur gaya F dan massa m agar pada akhir waktu dorong (t = T), kecepatan balok dari keadaan diam mencapai 18,0 m/s.",
          targetLabel: "Kecepatan Akhir (v)",
          targetVal: 18.0,
          satuan: "m/s",
          toleransi: 0.6,
          clue: "Kecepatan akhir dari keadaan diam: v = a · T = (F / m) · T.",
          hitung: (dP) => {
            const F = Number(dP.F ?? 10);
            const m = Number(dP.m ?? 2);
            const T = Number(dP.T ?? 3);
            return (F / (m || 1)) * T;
          }
        }
      ],
      newton3: [
        {
          id: "dinamika_n3_1",
          judul: "Tantangan 1: Gaya Kontak Pasangan Balok 12 N",
          instruksi: "Dua balok berdampingan didorong gaya horizontal F. Tentukan parameter agar gaya kontak aksi-reaksi antara kedua balok tepat 12,0 Newton.",
          targetLabel: "Gaya Kontak (F_kontak)",
          targetVal: 12.0,
          satuan: "N",
          toleransi: 0.5,
          clue: "Percepatan total a = F / (m₁ + m₂). Gaya kontak yang mendorong balok kedua adalah F_kontak = m₂ · a.",
          hitung: (dP) => {
            const F = Number(dP.F ?? 20);
            const m1 = Number(dP.m1 ?? 2);
            const m2 = Number(dP.m2 ?? 3);
            const a = F / (m1 + m2 || 1);
            return m2 * a;
          }
        }
      ],
      gesekan: [
        {
          id: "dinamika_gesek_1",
          judul: "Tantangan 1: Percepatan Bidang Miring Kasar 2,5 m/s²",
          instruksi: "Atur sudut kemiringan (θ) dan koefisien gesek kinetik (μ) agar balok meluncur dengan percepatan tepat 2,5 m/s².",
          targetLabel: "Percepatan Luncur (a)",
          targetVal: 2.5,
          satuan: "m/s²",
          toleransi: 0.2,
          clue: "Percepatan bidang miring kasar: a = g · (sin θ - μ · cos θ). Gunakan konstanta g = 9,8 m/s².",
          hitung: (dP) => {
            const deg = Number(dP.sudut ?? 30);
            const mu = Number(dP.mu ?? 0.1);
            const rad = (deg * Math.PI) / 180;
            const a = 9.8 * (Math.sin(rad) - mu * Math.cos(rad));
            return Math.max(0, a);
          }
        }
      ],
      katrol: [
        {
          id: "dinamika_katrol_1",
          judul: "Tantangan 1: Percepatan Sistem Katrol 3,0 m/s²",
          instruksi: "Tentukan massa beban gantung m₁ dan m₂ agar percepatan gerak kedua beban bernilai tepat 3,0 m/s².",
          targetLabel: "Percepatan Sistem (a)",
          targetVal: 3.0,
          satuan: "m/s²",
          toleransi: 0.2,
          clue: "Percepatan pesawat Atwood: a = g · |m₁ - m₂| / (m₁ + m₂).",
          hitung: (dP) => {
            const m1 = Number(dP.m1 ?? 2);
            const m2 = Number(dP.m2 ?? 3);
            return (9.8 * Math.abs(m1 - m2)) / (m1 + m2 || 1);
          }
        }
      ],
      tumbukan: [
        {
          id: "dinamika_tumbukan_1",
          judul: "Tantangan 1: Kecepatan Pantul Bola 1 Sebesar -4 m/s",
          instruksi: "Atur massa dan kecepatan awal kedua bola agar setelah tumbukan lenting sempurna (e = 1), kecepatan bola 1 berbalik menjadi -4,0 m/s.",
          targetLabel: "Kecepatan Akhir Bola 1 (v'₁)",
          targetVal: -4.0,
          satuan: "m/s",
          toleransi: 0.4,
          clue: "Kekekalan momentum lenting sempurna: v'₁ = ((m₁ - m₂)·v₁ + 2m₂·v₂) / (m₁ + m₂).",
          hitung: (dP) => {
            const m1 = Number(dP.m1 ?? 1);
            const v1 = Number(dP.v1 ?? 5);
            const m2 = Number(dP.m2 ?? 2);
            const v2 = Number(dP.v2 ?? -2);
            const e = Number(dP.e ?? 1);
            return ((m1 - e * m2) * v1 + (1 + e) * m2 * v2) / (m1 + m2 || 1);
          }
        }
      ]
    },

    // 3. TERMODINAMIKA
    termodinamika: {
      suhu_kalor: [
        {
          id: "termo_kalor_1",
          judul: "Tantangan 1: Kesetimbangan Termal 45,0°C",
          instruksi: "Campurkan zat cair panas dan dingin. Atur massa (m₁, m₂) dan suhu awal (t₁, t₂) agar suhu akhir campuran tepat mencapai 45,0°C.",
          targetLabel: "Suhu Campuran (T_c)",
          targetVal: 45.0,
          satuan: "°C",
          toleransi: 0.8,
          clue: "Asas Black untuk kalor jenis setara: T_c = (m₁·t₁ + m₂·t₂) / (m₁ + m₂).",
          hitung: (tP) => {
            const m1 = Number(tP.m1 ?? 0.5);
            const t1 = Number(tP.t1 ?? 80);
            const m2 = Number(tP.m2 ?? 0.5);
            const t2 = Number(tP.t2 ?? 20);
            return (m1 * t1 + m2 * t2) / (m1 + m2 || 1);
          }
        }
      ],
      hukum_termo: [
        {
          id: "termo_h1_1",
          judul: "Tantangan 1: Kenaikan Energi Dalam 400 J",
          instruksi: "Atur kalor yang diserap sistem (Q) dan usaha mekanik luar (W) agar perubahan energi dalam gas tepat bernilai ΔU = 400,0 Joule.",
          targetLabel: "Energi Dalam (ΔU)",
          targetVal: 400.0,
          satuan: "J",
          toleransi: 15.0,
          clue: "Hukum I Termodinamika: ΔU = Q - W. Contoh: Q = 900 J dan W = 500 J.",
          hitung: (tP) => {
            const Q = Number(tP.Q ?? 500);
            const W = Number(tP.W ?? 200);
            return Q - W;
          }
        }
      ],
      gas_ideal: [
        {
          id: "termo_gas_1",
          judul: "Tantangan 1: Kapasitas Usaha P·V = 600 J",
          instruksi: "Atur tekanan awal (P₁) dan volume awal (V₁) gas agar nilai perkalian P₁ · V₁ menghasilkan tepat 600,0 Joule.",
          targetLabel: "Hasil Kali (P₁ · V₁)",
          targetVal: 600.0,
          satuan: "J",
          toleransi: 20.0,
          clue: "Persamaan gas ideal: P · V = n · R · T. Coba kombinasi P₁ = 300 kPa dan V₁ = 2 L (300 × 2 = 600).",
          hitung: (tP) => {
            const P1 = Number(tP.P1 ?? 200);
            const V1 = Number(tP.V1 ?? 2);
            return P1 * V1;
          }
        }
      ],
      carnot: [
        {
          id: "termo_carnot_1",
          judul: "Tantangan 1: Efisiensi Mesin Carnot 50%",
          instruksi: "Tentukan suhu reservoir tinggi (T_H) dan reservoir rendah (T_C) agar efisiensi termal mesin Carnot tepat 50,0%.",
          targetLabel: "Efisiensi Mesin (η)",
          targetVal: 50.0,
          satuan: "%",
          toleransi: 1.0,
          clue: "Efisiensi Carnot: η = (1 - T_C / T_H) · 100%. Untuk 50%, suhu T_H harus dua kali lipat T_C (contoh: 600 K dan 300 K).",
          hitung: (tP) => {
            const Th = Number(tP.Th ?? 600);
            const Tc = Number(tP.Tc ?? 300);
            return (1 - Tc / (Th || 1)) * 100;
          }
        },
        {
          id: "termo_carnot_2",
          judul: "Tantangan 2: Efisiensi Maksimum 70%",
          instruksi: "Tingkatkan efisiensi mesin Carnot hingga tepat mencapai efisiensi tinggi 70,0%.",
          targetLabel: "Efisiensi Mesin (η)",
          targetVal: 70.0,
          satuan: "%",
          toleransi: 1.0,
          clue: "Agar η = 70%, rasio T_C / T_H harus bernilai 0,30. Misalnya T_H = 1000 K dan T_C = 300 K.",
          hitung: (tP) => {
            const Th = Number(tP.Th ?? 800);
            const Tc = Number(tP.Tc ?? 300);
            return (1 - Tc / (Th || 1)) * 100;
          }
        }
      ]
    },

    // 4. MEKANIKA FLUIDA
    fluida: {
      hidrostatis: [
        {
          id: "fluida_hidro_1",
          judul: "Tantangan 1: Tekanan Hidrostatis 40 kPa",
          instruksi: "Atur kedalaman sensor (h) dan massa jenis cairan (ρ) agar tekanan hidrostatis murni fluida terukur tepat 40,0 kPa (40.000 Pa).",
          targetLabel: "Tekanan Hidrostatis (P_h)",
          targetVal: 40.0,
          satuan: "kPa",
          toleransi: 1.5,
          clue: "Rumus: P_h = (ρ · g · h) / 1000. Untuk air tawar (ρ = 1000 kg/m³, g = 9,8 m/s²), kedalaman h ≈ 4,08 meter.",
          hitung: (P) => {
            const h = Number(P.h ?? 2);
            const rho = Number(P.rho ?? 1000);
            return (rho * 9.8 * h) / 1000;
          }
        },
        {
          id: "fluida_hidro_2",
          judul: "Tantangan 2: Tekanan Mutlak Total 150 kPa",
          instruksi: "Atur kedalaman (h) dan tekanan atmosfer luar (P₀) agar tekanan total pada sensor terbaca tepat 150,0 kPa.",
          targetLabel: "Tekanan Total (P_tot)",
          targetVal: 150.0,
          satuan: "kPa",
          toleransi: 2.5,
          clue: "Tekanan mutlak: P_tot = P₀ + (ρ · g · h) / 1000.",
          hitung: (P) => {
            const h = Number(P.h ?? 2);
            const rho = Number(P.rho ?? 1000);
            const P0 = Number(P.P0 ?? 101.3);
            return P0 + (rho * 9.8 * h) / 1000;
          }
        }
      ],
      pascal: [
        {
          id: "fluida_pascal_1",
          judul: "Tantangan 1: Gaya Angkat Dongkrak 8.000 N",
          instruksi: "Atur gaya tekan F₁ dan diameter piston (d₁, d₂) agar gaya angkat hidrolik pada penampang 2 mencapai tepat 8.000 Newton.",
          targetLabel: "Gaya Angkat (F₂)",
          targetVal: 8000.0,
          satuan: "N",
          toleransi: 200.0,
          clue: "Hukum Pascal: F₂ = F₁ · (d₂ / d₁)². Rasio kuadrat diameter menentukan pelipatan gaya angkat.",
          hitung: (P) => {
            const F1 = Number(P.F1 ?? 200);
            const d1 = Number(P.d1 ?? 5);
            const d2 = Number(P.d2 ?? 25);
            return F1 * Math.pow(d2 / (d1 || 1), 2);
          }
        }
      ],
      archimedes: [
        {
          id: "fluida_archi_1",
          judul: "Tantangan 1: Terapung 70% Volume Tercelup",
          instruksi: "Tentukan massa jenis benda (ρ_b) terhadap fluida air (ρ_f = 1000 kg/m³) agar benda mengapung dengan tepat 70,0% bagian tercelup.",
          targetLabel: "Fraksi Tercelup (V_c / V)",
          targetVal: 70.0,
          satuan: "%",
          toleransi: 2.0,
          clue: "Keseimbangan benda terapung: V_c / V = (ρ_b / ρ_f) · 100%. Untuk 70%, gunakan ρ_b = 700 kg/m³.",
          hitung: (P) => {
            const rho_b = Number(P.rho_b ?? 600);
            const rho_f = Number(P.rho_f ?? 1000);
            return Math.min(100, (rho_b / (rho_f || 1)) * 100);
          }
        },
        {
          id: "fluida_archi_2",
          judul: "Tantangan 2: Gaya Apung Archimedes 50 N",
          instruksi: "Atur volume benda (V) dan kerapatan cairan agar gaya apung ke atas bernilai tepat F_a = 50,0 Newton.",
          targetLabel: "Gaya Apung (F_a)",
          targetVal: 50.0,
          satuan: "N",
          toleransi: 2.0,
          clue: "Prinsip Archimedes: F_a = ρ_f · g · V_tercelup.",
          hitung: (P) => {
            const rho_b = Number(P.rho_b ?? 600);
            const rho_f = Number(P.rho_f ?? 1000);
            const V = Number(P.V ?? 0.008);
            const fraksi = Math.min(1, rho_b / (rho_f || 1));
            return rho_f * 9.8 * (V * fraksi);
          }
        }
      ],
      kontinuitas: [
        {
          id: "fluida_kontinu_1",
          judul: "Tantangan 1: Kelajuan Aliran Pipa Sempit 6,0 m/s",
          instruksi: "Air mengalir pada pipa dengan penampang berbeda. Atur diameter (d₁, d₂) dan laju masuk (v₁) agar laju keluar tepat 6,0 m/s.",
          targetLabel: "Kecepatan Pipa 2 (v₂)",
          targetVal: 6.0,
          satuan: "m/s",
          toleransi: 0.25,
          clue: "Persamaan Kontinuitas: v₂ = v₁ · (d₁ / d₂)². Sempitkan diameter d₂ untuk menaikkan laju cairan.",
          hitung: (P) => {
            const d1 = Number(P.d1 ?? 10);
            const d2 = Number(P.d2 ?? 6);
            const v1 = Number(P.v1 ?? 2);
            return v1 * Math.pow(d1 / (d2 || 1), 2);
          }
        }
      ],
      bernoulli: [
        {
          id: "fluida_bernoulli_1",
          judul: "Tantangan 1: Beda Ketinggian Manometer 15 cm",
          instruksi: "Atur laju fluida v₁ dan penyempitan pipa agar perbedaan tinggi kolom cairan venturi menunjukkan tepat Δh = 15,0 cm.",
          targetLabel: "Beda Tinggi Manometer (Δh)",
          targetVal: 15.0,
          satuan: "cm",
          toleransi: 1.2,
          clue: "Asas Bernoulli pada Venturimeter: Beda ketinggian kolom manometer Δh = (v₂² - v₁²) / (2g).",
          hitung: (P) => {
            const d1 = Number(P.d1 ?? 10);
            const d2 = Number(P.d2 ?? 5);
            const v1 = Number(P.v1 ?? 1.5);
            const v2 = v1 * Math.pow(d1 / (d2 || 1), 2);
            const dhMeter = Math.max(0, (v2 * v2 - v1 * v1) / (2 * 9.8));
            return dhMeter * 100;
          }
        }
      ]
    },

    // 5. OPTIK GEOMETRI & FISIS
    optik: {
      cermin: [
        {
          id: "optik_cermin_1",
          judul: "Tantangan 1: Jarak Bayangan Nyata 30 cm",
          instruksi: "Cermin cekung memiliki fokus f = 15,0 cm. Atur jarak benda (s) agar menghasilkan bayangan tepat pada jarak s' = 30,0 cm.",
          targetLabel: "Jarak Bayangan (s')",
          targetVal: 30.0,
          satuan: "cm",
          toleransi: 1.0,
          clue: "Persamaan cermin: 1/f = 1/s + 1/s'. Jika s' = 30 cm dan f = 15 cm, maka posisi benda s = 30 cm.",
          hitung: (P) => {
            const s = Number(P.s ?? 20);
            const f = Number(P.f ?? 15);
            if (s === f) return 999;
            return (s * f) / (s - f);
          }
        },
        {
          id: "optik_cermin_2",
          judul: "Tantangan 2: Perbesaran Linier 2,0 Kali",
          instruksi: "Atur posisi benda (s) agar perbesaran bayangan yang terbentuk bernilai tepat M = 2,0 kali.",
          targetLabel: "Perbesaran (M)",
          targetVal: 2.0,
          satuan: "x",
          toleransi: 0.1,
          clue: "Perbesaran bayangan cermin: M = |s' / s|.",
          hitung: (P) => {
            const s = Number(P.s ?? 20);
            const f = Number(P.f ?? 15);
            if (s === f) return 999;
            const sp = (s * f) / (s - f);
            return Math.abs(sp / (s || 1));
          }
        }
      ],
      lensa: [
        {
          id: "optik_lensa_1",
          judul: "Tantangan 1: Bayangan Lensa pada Jarak 60 cm",
          instruksi: "Lensa cembung memiliki fokus f = 20,0 cm. Atur posisi benda (s) agar bayangan nyata jatuh tepat pada jarak s' = 60,0 cm.",
          targetLabel: "Jarak Bayangan (s')",
          targetVal: 60.0,
          satuan: "cm",
          toleransi: 1.5,
          clue: "Persamaan lensa tipis: 1/s' = 1/f - 1/s. Nilai s' = 60 cm dan f = 20 cm dicapai saat s = 30 cm.",
          hitung: (P) => {
            const s = Number(P.s ?? 30);
            const f = Number(P.f ?? 20);
            if (s === f) return 999;
            return (s * f) / (s - f);
          }
        }
      ],
      alat_optik: [
        {
          id: "optik_lup_1",
          judul: "Tantangan 1: Perbesaran Sudut Lup 5,0 Kali",
          instruksi: "Atur fokus lensa lup (f_alat) agar perbesaran sudut untuk mata berakomodasi maksimum (Sn = 25 cm) tepat M = 5,0 kali.",
          targetLabel: "Perbesaran Lup (M)",
          targetVal: 5.0,
          satuan: "x",
          toleransi: 0.2,
          clue: "Perbesaran lup mata berakomodasi: M = (Sn / f) + 1. Nilai M = 5 didapat dengan f = 25 / 4 = 6,25 cm.",
          hitung: (P) => {
            const sn = Number(P.sn ?? 25);
            const f = Number(P.f_alat ?? 6.25);
            return sn / (f || 1) + 1;
          }
        }
      ],
      difraksi: [
        {
          id: "optik_difraksi_1",
          judul: "Tantangan 1: Jarak Antar-Pola Terang 4,0 mm",
          instruksi: "Atur panjang gelombang (λ), celah (d), dan jarak layar (L) agar jarak terang pusat ke terang ke-1 tepat 4,0 mm.",
          targetLabel: "Jarak Garis (y)",
          targetVal: 4.0,
          satuan: "mm",
          toleransi: 0.25,
          clue: "Pola interferensi celah ganda: y = (λ · L) / d. Perbesar L atau perkecil d untuk memperlebar jarak garis.",
          hitung: (P) => {
            const lam = Number(P.lam ?? 500);
            const d = Number(P.d ?? 0.2);
            const L = Number(P.L ?? 1.5);
            return (lam * 1e-3 * L) / (d || 1);
          }
        }
      ],
      polarisasi: [
        {
          id: "optik_polarisasi_1",
          judul: "Tantangan 1: Intensitas Tereduksi Separuh 50%",
          instruksi: "Hukum Malus: Atur sudut orientasi polarisator (θ) agar intensitas cahaya yang lolos tepat 50,0% dari intensitas awal.",
          targetLabel: "Transmisi (I / I₀)",
          targetVal: 50.0,
          satuan: "%",
          toleransi: 2.0,
          clue: "Hukum Malus: I = I₀ · cos²(θ). Transmisi 50% tercapai saat cos(θ) = 1/√2, yaitu pada sudut θ = 45°.",
          hitung: (P) => {
            const deg = Number(P.theta ?? 0);
            const rad = (deg * Math.PI) / 180;
            return Math.pow(Math.cos(rad), 2) * 100;
          }
        }
      ]
    },

    // 6. LISTRIK STATIS & DINAMIS
    listrik: {
      coulomb: [
        {
          id: "listrik_coulomb_1",
          judul: "Tantangan 1: Gaya Elektrostatik Coulomb 4,0 N",
          instruksi: "Dua muatan listrik sejenis berinteraksi. Atur nilai muatan (q₁, q₂) dan jarak (r) agar gaya elektrostatik terukur tepat 4,0 Newton.",
          targetLabel: "Gaya Coulomb (F)",
          targetVal: 4.0,
          satuan: "N",
          toleransi: 0.25,
          clue: "Hukum Coulomb: F = k · (|q₁ · q₂|) / r². Dekatkan jarak r atau perbesar nilai muatan.",
          hitung: (P) => {
            const q1 = Number(P.q1 ?? 2) * 1e-6;
            const q2 = Number(P.q2 ?? 2) * 1e-6;
            const r = Number(P.r ?? 0.1);
            const k = 8.99e9;
            return (k * Math.abs(q1 * q2)) / Math.pow(r || 0.01, 2);
          }
        }
      ],
      kapasitor: [
        {
          id: "listrik_kapasitor_1",
          judul: "Tantangan 1: Kapasitansi Keping Sejajar 25,0 pF",
          instruksi: "Atur luas keping (A) dan jarak celah (d) agar kapasitansi kapasitor bernilai tepat 25,0 pikoFarad (pF).",
          targetLabel: "Kapasitansi (C)",
          targetVal: 25.0,
          satuan: "pF",
          toleransi: 1.5,
          clue: "Kapasitor keping sejajar: C = ε₀ · (A / d). Luas keping sebanding langsung dengan kapasitansi.",
          hitung: (P) => {
            const A = Number(P.A ?? 100) * 1e-4;
            const d = Number(P.d ?? 2) * 1e-3;
            const eps0 = 8.854e-12;
            const C = (eps0 * A) / (d || 0.001);
            return C * 1e12;
          }
        },
        {
          id: "listrik_kapasitor_2",
          judul: "Tantangan 2: Energi Medan Listrik 100 nJ",
          instruksi: "Atur tegangan sumber (V) dan kapasitansi keping agar energi yang tersimpan mencapai tepat W = 100,0 nanoJoule (nJ).",
          targetLabel: "Energi Tersimpan (W)",
          targetVal: 100.0,
          satuan: "nJ",
          toleransi: 6.0,
          clue: "Energi elektrostatik: W = ½ · C · V².",
          hitung: (P) => {
            const A = Number(P.A ?? 100) * 1e-4;
            const d = Number(P.d ?? 2) * 1e-3;
            const V = Number(P.V ?? 10);
            const eps0 = 8.854e-12;
            const C = (eps0 * A) / (d || 0.001);
            const W = 0.5 * C * V * V;
            return W * 1e9;
          }
        }
      ],
      ohm: [
        {
          id: "listrik_ohm_1",
          judul: "Tantangan 1: Kuat Arus Rangkaian 2,50 A",
          instruksi: "Atur tegangan sumber (V) dan nilai resistansi resistor (R) agar kuat arus listrik pada rangkaian tepat 2,50 Ampere.",
          targetLabel: "Kuat Arus (I)",
          targetVal: 2.5,
          satuan: "A",
          toleransi: 0.1,
          clue: "Hukum Ohm: I = V / R. Contoh kombinasi: V = 15 Volt pada R = 6 Ohm (15 / 6 = 2,5 A).",
          hitung: (P) => {
            const V = Number(P.V ?? 12);
            const R = Number(P.R ?? 10);
            return V / (R || 1);
          }
        },
        {
          id: "listrik_ohm_2",
          judul: "Tantangan 2: Kuat Arus Rendah 0,50 A",
          instruksi: "Atur parameter tegangan dan hambatan agar arus yang terukur stabil pada nilai 0,50 Ampere.",
          targetLabel: "Kuat Arus (I)",
          targetVal: 0.5,
          satuan: "A",
          toleransi: 0.05,
          clue: "Perkecil tegangan V atau perbesar nilai hambatan R (contoh: V = 10 Volt dan R = 20 Ohm).",
          hitung: (P) => {
            const V = Number(P.V ?? 12);
            const R = Number(P.R ?? 10);
            return V / (R || 1);
          }
        }
      ],
      kirchhoff: [
        {
          id: "listrik_kirchhoff_1",
          judul: "Tantangan 1: Tegangan Jatuh Resistor R₁ Sebesar 6,0 V",
          instruksi: "Pada rangkaian pembagi tegangan seri, atur R₁, R₂, dan tegangan total Vs agar tegangan jatuh pada R₁ tepat 6,0 Volt.",
          targetLabel: "Tegangan R₁ (V₁)",
          targetVal: 6.0,
          satuan: "V",
          toleransi: 0.25,
          clue: "Prinsip pembagi tegangan seri: V₁ = Vs · R₁ / (R₁ + R₂).",
          hitung: (P) => {
            const r1 = Number(P.r1 ?? 10);
            const r2 = Number(P.r2 ?? 10);
            const vs = Number(P.vs ?? 12);
            return vs * (r1 / (r1 + r2 || 1));
          }
        }
      ],
      daya: [
        {
          id: "listrik_daya_1",
          judul: "Tantangan 1: Konsumsi Daya Beban 48,0 Watt",
          instruksi: "Atur tegangan sumber (V) dan arus (I) agar daya listrik yang diserap lampu tepat mencapai 48,0 Watt.",
          targetLabel: "Daya Listrik (P)",
          targetVal: 48.0,
          satuan: "W",
          toleransi: 1.5,
          clue: "Rumus daya listrik: P = V · I. Contoh kombinasi: V = 12 Volt dan I = 4 Ampere (12 × 4 = 48 W).",
          hitung: (P) => {
            const V = Number(P.V ?? 12);
            const I = Number(P.I ?? 2);
            return V * I;
          }
        }
      ]
    },

    // 7. MEKANIKA BENDA TEGAR
    tegar: {
      torsi: [
        {
          id: "tegar_torsi_1",
          judul: "Tantangan 1: Torsi Pengungkit 45 N·m",
          instruksi: "Sesuaikan besar gaya (F), panjang lengan momen (r), dan sudut kemiringan (θ) agar total momen gaya yang memutar batang terukur tepat 45,0 N·m.",
          targetLabel: "Besar Torsi (τ)",
          targetVal: 45.0,
          satuan: "N·m",
          toleransi: 0.8,
          clue: "Gunakan rumus τ = F · r · sin θ. Misalnya saat dorongan tegak lurus θ = 90° (sin 90° = 1), gunakan kombinasi F = 45 N dan r = 1,0 m.",
          hitung: (P) => {
            const F = Number(P.F ?? 30);
            const r = Number(P.r ?? 1.0);
            const th = Number(P.theta ?? 90);
            return F * r * Math.sin(th * Math.PI / 180);
          }
        }
      ],
      momen_inersia: [
        {
          id: "tegar_inersia_1",
          judul: "Tantangan 2: Roda Flywheel 0,32 kg·m²",
          instruksi: "Atur massa silinder (M = 4,0 kg), jari-jari (R), dan faktor bentuk k = 0,5 (Silinder pejal) agar momen inersia rotasi terukur tepat 0,32 kg·m².",
          targetLabel: "Momen Inersia (I)",
          targetVal: 0.32,
          satuan: "kg·m²",
          toleransi: 0.015,
          clue: "Rumus: I = k · M · R². Untuk silinder pejal (k = 0,5) bermassa 4 kg: I = 0,5 · 4 · R² = 2 · R². Maka carilah R = √(0,32 / 2) = 0,40 m.",
          hitung: (P) => {
            const M = Number(P.M ?? 2.0);
            const R = Number(P.R ?? 0.4);
            const k = Number(P.k ?? 0.5);
            return k * M * (R ** 2);
          }
        }
      ],
      titik_berat: [
        {
          id: "tegar_pm_1",
          judul: "Tantangan 3: Keseimbangan Nol Torsi",
          instruksi: "Tentukan posisi beban pertama (x₁) jika m₁ = 2,0 kg, m₂ = 4,0 kg, dan x₂ = 1,0 m agar titik berat sistem berada tepat di titik tengah poros acuan (X_pm = 0,00 m).",
          targetLabel: "Posisi Titik Berat (X_pm)",
          targetVal: 0.0,
          satuan: "m",
          toleransi: 0.05,
          clue: "Syarat X_pm = 0: m₁ · x₁ + m₂ · x₂ = 0 ⟹ 2 · x₁ + 4 · (1,0) = 0 ⟹ x₁ = -2,0 m.",
          hitung: (P) => {
            const m1 = Number(P.m1 ?? 2);
            const x1 = Number(P.x1 ?? -1.2);
            const m2 = Number(P.m2 ?? 4);
            const x2 = Number(P.x2 ?? 1);
            return (m1 * x1 + m2 * x2) / (m1 + m2);
          }
        }
      ],
      dinamika_rotasi: [
        {
          id: "tegar_glinding_1",
          judul: "Tantangan 4: Percepatan Menggelinding 3,57 m/s²",
          instruksi: "Pilih faktor bentuk bola pejal (k = 0,40) dan atur sudut kemiringan bidang miring (θ = 30°) agar percepatan linier pusat massa terukur tepat 3,57 m/s².",
          targetLabel: "Percepatan Linier (a)",
          targetVal: 3.57,
          satuan: "m/s²",
          toleransi: 0.05,
          clue: "Gunakan percepatan tanpa slip a = (g · sin θ) / (1 + k). Untuk g = 10, θ = 30° (sin 30° = 0,5), dan k = 0,4: a = 5 / 1,4 ≈ 3,57 m/s².",
          hitung: (P) => {
            const th = Number(P.theta ?? 30);
            const k = Number(P.k ?? 0.5);
            const g = 10;
            return (g * Math.sin(th * Math.PI / 180)) / (1 + k);
          }
        }
      ],
      keseimbangan: [
        {
          id: "tegar_tangga_1",
          judul: "Tantangan 5: Koefisien Gesek Tangga Kritis",
          instruksi: "Sesuaikan sudut kemiringan tangga (θ) dan posisi pemanjat agar koefisien gesekan statis minimum yang dibutuhkan bernilai tepat μ_min = 0,375.",
          targetLabel: "Koefisien Gesek Statis (μ_min)",
          targetVal: 0.375,
          satuan: "",
          toleransi: 0.015,
          clue: "Pada tangga homogen tanpa orang luar (Mo = 0 kg), μ_min = 1 / (2 · tan θ). Untuk θ = 53° (tan 53° ≈ 4/3), μ_min = 3/8 = 0,375.",
          hitung: (P) => {
            const th = Number(P.theta ?? 53);
            const Mt = Number(P.Mt ?? 20);
            const Mo = Number(P.Mo ?? 0);
            const pos = Number(P.pos ?? 0.5);
            const rad = th * Math.PI / 180;
            const tanTh = Math.tan(rad);
            const Wt = Mt * 10;
            const Wo = Mo * 10;
            const Wtot = Wt + Wo;
            if (Wtot <= 0 || tanTh <= 0.001) return 0;
            const NB = (0.5 * Wt + pos * Wo) / tanTh;
            return NB / Wtot;
          }
        }
      ]
    },
    // 8. GELOMBANG & BUNYI
    gelombang: {
      berjalan: [
        {
          id: "gelombang_berjalan_1",
          judul: "Tantangan 1: Cepat Rambat Gelombang 12,0 m/s",
          instruksi: "Atur frekuensi getar (f) dan panjang gelombang (λ) sehingga cepat rambat perambatan energi terukur tepat 12,0 m/s.",
          targetLabel: "Cepat Rambat (v)",
          targetVal: 12.0,
          satuan: "m/s",
          toleransi: 0.2,
          clue: "Rumus cepat rambat: v = λ · f. Cobalah kombinasi f = 3,0 Hz dan λ = 4,0 m, atau f = 4,0 Hz dan λ = 3,0 m.",
          hitung: (P) => {
            const f = Number(P.f ?? 2.0);
            const lam = Number(P.lam ?? 2.0);
            return lam * f;
          }
        }
      ],
      stasioner: [
        {
          id: "gelombang_stasioner_1",
          judul: "Tantangan 2: Resonansi Dawai λ = 2,00 m",
          instruksi: "Pada dawai sepanjang L = 3,0 m dengan ujung terikat (ujung = 0), pilih jumlah segmen harmonik (n) agar panjang gelombang yang terbentuk tepat 2,00 m.",
          targetLabel: "Panjang Gelombang (λ)",
          targetVal: 2.0,
          satuan: "m",
          toleransi: 0.05,
          clue: "Pada dawai ujung terikat: L = n · (λ/2) → λ = 2L / n. Untuk L = 3,0 m dan λ = 2,0 m, maka n = 2L / λ = 6 / 2 = 3.",
          hitung: (P) => {
            const n = Math.round(Number(P.n ?? 2));
            const L = Number(P.L ?? 3.0);
            const ujung = Number(P.ujung ?? 0);
            if (ujung >= 0.5) {
              return (4.0 * L) / (2 * n - 1);
            }
            return (2.0 * L) / n;
          }
        }
      ],
      resonansi: [
        {
          id: "gelombang_resonansi_1",
          judul: "Tantangan 3: Nada Pipa Organa Terbuka 346 Hz",
          instruksi: "Pilih Pipa Organa Terbuka (tipe = 1) pada nada dasar (n = 0), atur panjang pipa L = 0,50 m pada suhu T = 25°C agar frekuensi resonansi mencapai 346,0 Hz.",
          targetLabel: "Frekuensi Resonansi (f_n)",
          targetVal: 346.0,
          satuan: "Hz",
          toleransi: 5.0,
          clue: "Laju bunyi pada 25°C: v = 331 + 0,6(25) = 346 m/s. Pipa terbuka nada dasar: f₀ = v / (2L) = 346 / (2 · 0,5) = 346 Hz.",
          hitung: (P) => {
            const tipe = Math.round(Number(P.tipe ?? 1));
            const n = Math.round(Number(P.n ?? 0));
            const L = Number(P.L ?? 1.0);
            const T = Number(P.T ?? 25);
            const v = tipe === 0 ? 240.0 : (331.0 + 0.6 * T);
            if (tipe === 2) {
              return (2 * n + 1) * v / (4.0 * L);
            }
            return (n + 1) * v / (2.0 * L);
          }
        }
      ],
      doppler: [
        {
          id: "gelombang_doppler_1",
          judul: "Tantangan 4: Sirene Ambulans Mendekat 720 Hz",
          instruksi: "Dengan frekuensi sirene fs = 600 Hz dan pendengar diam (vp = 0), atur kecepatan ambulans mendekat (mode = 0) agar frekuensi yang terdengar tepat 720 Hz.",
          targetLabel: "Frekuensi Teramati (f_p)",
          targetVal: 720.0,
          satuan: "Hz",
          toleransi: 5.0,
          clue: "Rumus Doppler: fp = fs · v / (v − vs). Dengan v = 340 m/s: 720 = 600 · 340 / (340 − vs) → 340 − vs = 283,3 → vs ≈ 56,7 m/s (pilih vs = 56 m/s atau sesuaikan).",
          hitung: (P) => {
            const vs = Number(P.vs ?? 20);
            const vp = Number(P.vp ?? 0);
            const fs = Number(P.fs ?? 600);
            const mode = Math.round(Number(P.mode ?? 0));
            const v = 340.0;
            let v_eff_p = v, v_eff_s = v;
            if (mode === 0) {
              v_eff_p = v + vp;
              v_eff_s = v - vs;
            } else if (mode === 1) {
              v_eff_p = v - vp;
              v_eff_s = v + vs;
            } else {
              v_eff_p = v - vp;
              v_eff_s = v - vs;
            }
            if (v_eff_s <= 0) v_eff_s = 1.0;
            return fs * (v_eff_p / v_eff_s);
          }
        }
      ],
      intensitas: [
        {
          id: "gelombang_intensitas_1",
          judul: "Tantangan 5: Taraf Intensitas Ambang Bising 80 dB",
          instruksi: "Atur daya sumber bunyi (P), jarak pengamat (r), atau jumlah sumber (N) sehingga taraf intensitas total tepat 80,0 dB.",
          targetLabel: "Taraf Intensitas Total (TI)",
          targetVal: 80.0,
          satuan: "dB",
          toleransi: 0.8,
          clue: "Target TI = 80 dB setara intensitas I = 10⁻⁴ W/m². Karena I = P / (4πr²), pada r = 5,0 m (luas bola 4π(25) ≈ 314 m²), daya akustik yang dibutuhkan adalah P ≈ 0,031 W untuk 1 sumber, atau gunakan kelipatan N sumber.",
          hitung: (P) => {
            const P_watt = Number(P.P ?? 2.0);
            const r = Number(P.r ?? 5.0);
            const N = Math.max(1, Math.round(Number(P.N ?? 1)));
            const luas = 4.0 * Math.PI * (r ** 2);
            const I1 = P_watt / (luas > 0 ? luas : 1.0);
            const Itot = I1 * N;
            return 10.0 * Math.log10(Math.max(1e-15, Itot / 1e-12));
          }
        }
      ]
    },
    // 9. USAHA & ENERGI
    usaha: {
      usaha_gaya: [
        {
          id: "usaha_gaya_1",
          judul: "Tantangan 1: Target Usaha Total 720 J",
          instruksi: "Atur gaya tarik F = 100 N, sudut θ = 37° (cos 37° ≈ 0,8), massa m = 5 kg di lantai kasar μ_k = 0,2, dan atur perpindahan (s) agar usaha total mencapai tepat 720,0 J.",
          targetLabel: "Usaha Total (W_total)",
          targetVal: 720.0,
          satuan: "J",
          toleransi: 8.0,
          clue: "N = 50 − 100·sin 37° ≈ 50 − 60 → 0 N! Karena F_y ≥ mg, gaya normal = 0 dan f_k = 0 N. Maka W_total = (F cos 37°)·s ≈ 80·s. Agar W = 720 J, atur s = 9 m!",
          hitung: (P) => {
            const F = Number(P.F ?? 80);
            const theta = Number(P.theta ?? 37);
            const s = Number(P.s ?? 10);
            const m = Number(P.m ?? 5);
            const mu = Number(P.mu ?? 0.1);
            const rad = (theta * Math.PI) / 180;
            const Fx = F * Math.cos(rad);
            const Fy = F * Math.sin(rad);
            const N = Math.max(0, m * 10 - Fy);
            const fk = mu * N;
            return (Fx - fk) * s;
          }
        }
      ],
      energi_kinetik: [
        {
          id: "usaha_ek_1",
          judul: "Tantangan 2: Kecepatan Akhir 10,0 m/s",
          instruksi: "Dengan massa m = 4 kg dan kelajuan awal v₀ = 4 m/s, atur gaya penggerak F dan lintasan s agar energi kinetik akhir bernilai tepat 200,0 J (v = 10 m/s).",
          targetLabel: "Energi Kinetik Akhir (Ek)",
          targetVal: 200.0,
          satuan: "J",
          toleransi: 2.0,
          clue: "Ek₀ = ½·4·16 = 32 J. Target Ek = 200 J berarti perlu W_net = F·s = 168 J! Coba atur F = 14 N dan s = 12 m (14 × 12 = 168 J).",
          hitung: (P) => {
            const m = Number(P.m ?? 4);
            const v0 = Number(P.v0 ?? 4);
            const F = Number(P.F ?? 24);
            const s = Number(P.s ?? 12);
            const Ek0 = 0.5 * m * v0 * v0;
            return Math.max(0, Ek0 + F * s);
          }
        }
      ],
      energi_potensial: [
        {
          id: "usaha_ep_1",
          judul: "Tantangan 3: Simpan Energi Pegas 45,0 J",
          instruksi: "Ubah sistem ke mode Pegas (mode = 1), lalu atur konstanta k dan simpangan x agar energi potensial elastis pegas tepat 45,0 J.",
          targetLabel: "Energi Potensial (Ep)",
          targetVal: 45.0,
          satuan: "J",
          toleransi: 0.5,
          clue: "Rumus Ep_p = ½·k·x². Pilih mode = 1, lalu atur k = 250 N/m dan x = 0,60 m (½·250·0,36 = 45 J) atau k = 400 N/m dan x = 0,47 m.",
          hitung: (P) => {
            const mode = Math.round(Number(P.mode ?? 0));
            const m = Number(P.m ?? 4);
            const h = Number(P.h ?? 15);
            const k = Number(P.k ?? 200);
            const x = Number(P.x ?? 0.4);
            return mode >= 1 ? 0.5 * k * x * x : m * 10 * h;
          }
        }
      ],
      kekekalan_energi: [
        {
          id: "usaha_em_1",
          judul: "Tantangan 4: Laju di Bukit Kedua 12,0 m/s",
          instruksi: "Pada lintasan licin (μ = 0), atur h₁ = 20 m, v₁ = 0 m/s, dan sesuaikan ketinggian titik uji h₂ agar peluncur melewati titik h₂ dengan kelajuan tepat 12,0 m/s.",
          targetLabel: "Kelajuan Uji (v₂)",
          targetVal: 12.0,
          satuan: "m/s",
          toleransi: 0.4,
          clue: "Dari kekekalan energi: v₂ = √(2g(h₁ − h₂)). Agar v₂ = 12 m/s, perlu 20·(h₁ − h₂) = 144 → h₁ − h₂ = 7,2 m. Dengan h₁ = 20 m, atur h₂ = 13 m (memberi 11,83 m/s, masuk toleransi!) atau h₁ = 22 m dan h₂ = 15 m.",
          hitung: (P) => {
            const m = Number(P.m ?? 2);
            const h1 = Number(P.h1 ?? 20);
            const v1 = Number(P.v1 ?? 0);
            const h2 = Number(P.h2 ?? 8);
            const mu = Number(P.mu ?? 0);
            const Em1 = m * 10 * h1 + 0.5 * m * v1 * v1;
            const len = Math.max(4, (h1 + h2) * 1.6);
            const E_th = Math.min(Em1, mu * m * 10 * 0.72 * len);
            const Ek2 = Math.max(0, Em1 - E_th - m * 10 * h2);
            return m > 0 ? Math.sqrt((2 * Ek2) / m) : 0;
          }
        }
      ],
      daya_efisiensi: [
        {
          id: "usaha_daya_1",
          judul: "Tantangan 5: Efisiensi Derek 80,0%",
          instruksi: "Dengan beban m = 100 kg, tinggi h = 12 m, dan daya masuk motor P_in = 2500 W, atur waktu angkat (Δt) sehingga efisiensi mesin tepat 80,0%.",
          targetLabel: "Efisiensi Mesin (η)",
          targetVal: 80.0,
          satuan: "%",
          toleransi: 0.8,
          clue: "W_out = 100·10·12 = 12.000 J. Agar η = 80% dari P_in = 2500 W, maka P_out = 0,8 × 2500 = 2000 W. Waktu Δt = W_out / P_out = 12.000 / 2000 = 6,0 s!",
          hitung: (P) => {
            const m = Number(P.m ?? 100);
            const h = Number(P.h ?? 12);
            const t = Number(P.t ?? 6);
            const Pin = Number(P.P_in ?? 2500);
            const Pout = t > 0 ? (m * 10 * h) / t : 0;
            return Pin > 0 ? Math.min(100, (Pout / Pin) * 100) : 0;
          }
        }
      ]
    }
  };

  // State Pelacak Bab Aktif
  const stateMisi = {
    gerak: 0,
    dinamika: 0,
    termodinamika: 0,
    fluida: 0,
    optik: 0,
    listrik: 0,
    tegar: 0,
    gelombang: 0,
    usaha: 0
  };

  function ambilParamsBab(babId) {
    try {
      if (babId === "gerak") return window.P || {};
      if (babId === "dinamika") return window.dP || {};
      if (babId === "termodinamika") return window.tP || {};
      if (babId === "fluida") return window.P_FLUIDA || {};
      if (babId === "optik") return window.P_OPTIK || {};
      if (babId === "listrik") return window.P_LISTRIK || {};
      if (babId === "tegar") return window.P_TEGAR || {};
      if (babId === "gelombang") return window.P_GELOMBANG || {};
      if (babId === "usaha") return window.P_USAHA || {};
    } catch {
      return {};
    }
    return {};
  }

  function ambilSubAktif(babId) {
    try {
      if (babId === "gerak") return window.subAktif || "glbb";
      if (babId === "dinamika") return window.dSubAktif || "newton1";
      if (babId === "termodinamika") return window.tSubAktif || "suhu_kalor";
      if (babId === "fluida") return window.flSubAktif || "hidrostatis";
      if (babId === "optik") return window.oSubAktif || "cermin";
      if (babId === "listrik") return window.lSubAktif || "coulomb";
      if (babId === "tegar") return window.tgSubAktif || "torsi";
      if (babId === "gelombang") return window.glSubAktif || "berjalan";
      if (babId === "usaha") return window.usSubAktif || "usaha_gaya";
    } catch {
      return "";
    }
    return "";
  }

  function formatAngka(v, d = 1) {
    if (isNaN(v) || v === null || v === undefined) return "0,0";
    return Number(v).toFixed(d).replace(".", ",");
  }

  // --- RENDER & UPDATE UI TANTANGAN ---
  function renderTantanganBab(babId) {
    const wadah = document.getElementById("panelTantangan_" + babId);
    if (!wadah) return;

    const sub = ambilSubAktif(babId);
    const bankBab = DATA_MISI[babId] || {};
    const daftarMisi = bankBab[sub] || [];

    if (!daftarMisi || daftarMisi.length === 0) {
      wadah.innerHTML = "";
      wadah.style.display = "none";
      return;
    }
    wadah.style.display = "block";

    let idxMisi = stateMisi[babId] || 0;
    if (idxMisi >= daftarMisi.length) {
      idxMisi = 0;
      stateMisi[babId] = 0;
    }

    const misi = daftarMisi[idxMisi];
    const progresData = ambilProgres();
    const sudahSelesai = !!progresData[misi.id];

    // Bangun HTML Panel Bebas Emoji
    wadah.innerHTML = `
      <div class="panel-tantangan">
        <div class="tantangan-header">
          <div class="tantangan-meta">
            <span class="tantangan-kategori">Eksperimen Terpandu</span>
            <span class="tantangan-status-pill ${sudahSelesai ? "sukses" : "belum"}" id="badgeStatus_${babId}">
              <span class="status-dot"></span>
              <span class="status-teks">${sudahSelesai ? "Tercapai" : "Belum Sesuai"}</span>
            </span>
          </div>

          <div class="tantangan-tabs" role="tablist">
            ${daftarMisi.map((m, i) => `
              <button type="button" class="tab-btn ${i === idxMisi ? "aktif" : ""} ${progresData[m.id] ? "selesai-badge" : ""}" data-idx="${i}">
                ${progresData[m.id] ? '<span class="tab-indicator"></span>' : ""}
                Tantangan ${i + 1}
              </button>
            `).join("")}
          </div>
        </div>

        <div class="tantangan-body">
          <h3 class="tantangan-judul">${misi.judul}</h3>
          <p class="tantangan-deskripsi">${misi.instruksi}</p>

          <div class="tantangan-grid-nilai">
            <div class="nilai-kolom">
              <span class="nilai-label">Target Teori</span>
              <span class="nilai-angka target">${misi.targetLabel} = ${formatAngka(misi.targetVal)} ${misi.satuan}</span>
            </div>
            <div class="nilai-kolom">
              <span class="nilai-label">Hasil Simulasi</span>
              <span class="nilai-angka current" id="liveVal_${babId}">Menghitung...</span>
            </div>
          </div>

          <div class="tantangan-bar" title="Kesesuaian dengan toleransi">
            <div class="tantangan-bar-fill" id="barFill_${babId}" style="width: 0%"></div>
          </div>

          <div class="tantangan-petunjuk" id="clueBox_${babId}" style="display: none;">
            <span class="petunjuk-tag">Petunjuk Rumus:</span>
            <span>${misi.clue}</span>
          </div>
        </div>

        <div class="tantangan-actions">
          <button type="button" class="btn-aksi utama" id="btnUji_${babId}">
            ${SVG.verify}
            <span>Verifikasi Nilai</span>
          </button>
          <button type="button" class="btn-aksi sekunder" id="btnClue_${babId}">
            ${SVG.info}
            <span>Petunjuk Rumus</span>
          </button>
          <button type="button" class="btn-aksi sekunder" id="btnResetMisi_${babId}" title="Atur ulang status penyelesaian tantangan ini">
            ${SVG.refresh}
            <span>Atur Ulang</span>
          </button>
        </div>
      </div>
    `;

    // Pasang Event Listeners
    // 1. Tab Navigasi Misi
    wadah.querySelectorAll(".tab-btn").forEach(btn => {
      btn.onclick = () => {
        stateMisi[babId] = Number(btn.dataset.idx);
        renderTantanganBab(babId);
        updateLiveNilai(babId);
      };
    });

    // 2. Tombol Petunjuk Clue
    const btnClue = wadah.querySelector("#btnClue_" + babId);
    const clueBox = wadah.querySelector("#clueBox_" + babId);
    if (btnClue && clueBox) {
      btnClue.onclick = () => {
        const isHidden = clueBox.style.display === "none";
        clueBox.style.display = isHidden ? "block" : "none";
        btnClue.querySelector("span").textContent = isHidden ? "Tutup Petunjuk" : "Petunjuk Rumus";
      };
    }

    // 3. Tombol Reset Misi
    const btnReset = wadah.querySelector("#btnResetMisi_" + babId);
    if (btnReset) {
      btnReset.onclick = () => {
        const p = ambilProgres();
        delete p[misi.id];
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch {}
        renderTantanganBab(babId);
        updateLiveNilai(babId);
      };
    }

    // 4. Tombol Verifikasi
    const btnUji = wadah.querySelector("#btnUji_" + babId);
    if (btnUji) {
      btnUji.onclick = () => {
        evaluasiMisi(babId, true);
      };
    }

    updateLiveNilai(babId);
  }

  // Update nilai live berdasarkan parameter slider
  function updateLiveNilai(babId) {
    const sub = ambilSubAktif(babId);
    const bankBab = DATA_MISI[babId] || {};
    const daftarMisi = bankBab[sub] || [];
    const idxMisi = stateMisi[babId] || 0;
    const misi = daftarMisi[idxMisi];
    if (!misi) return;

    const elVal = document.getElementById("liveVal_" + babId);
    const elBar = document.getElementById("barFill_" + babId);
    const pill = document.getElementById("badgeStatus_" + babId);
    if (!elVal || !elBar) return;

    const params = ambilParamsBab(babId);
    let hasil = 0;
    try {
      hasil = misi.hitung(params);
    } catch {
      hasil = 0;
    }

    const selisih = Math.abs(hasil - misi.targetVal);
    const cocok = selisih <= misi.toleransi;

    elVal.textContent = `${misi.targetLabel} = ${formatAngka(hasil)} ${misi.satuan}`;
    elVal.classList.toggle("cocok", cocok);

    // Hitung persentase bar
    let pct = 0;
    if (misi.targetVal !== 0) {
      const err = Math.min(1, selisih / (Math.abs(misi.targetVal) * 0.8));
      pct = Math.round((1 - err) * 100);
    } else {
      pct = cocok ? 100 : Math.max(0, 100 - selisih * 20);
    }
    elBar.style.width = Math.max(6, Math.min(100, pct)) + "%";

    if (cocok) {
      elBar.style.background = "#10b981";
    } else if (pct > 70) {
      elBar.style.background = "#f59e0b";
    } else {
      elBar.style.background = "var(--accent, #6c8ef5)";
    }

    if (pill && !pill.classList.contains("sukses")) {
      const statusText = pill.querySelector(".status-teks");
      if (cocok) {
        pill.className = "tantangan-status-pill hampir";
        if (statusText) statusText.textContent = "Tepat (Siap Verifikasi)";
      } else if (pct > 75) {
        pill.className = "tantangan-status-pill hampir";
        if (statusText) statusText.textContent = "Mendekati";
      } else {
        pill.className = "tantangan-status-pill belum";
        if (statusText) statusText.textContent = "Belum Sesuai";
      }
    }
  }

  // Evaluasi dan beri feedback kepada pengguna
  function evaluasiMisi(babId, klikManual = false) {
    const sub = ambilSubAktif(babId);
    const bankBab = DATA_MISI[babId] || {};
    const daftarMisi = bankBab[sub] || [];
    const idxMisi = stateMisi[babId] || 0;
    const misi = daftarMisi[idxMisi];
    if (!misi) return;

    const params = ambilParamsBab(babId);
    const hasil = misi.hitung(params);
    const selisih = Math.abs(hasil - misi.targetVal);
    const cocok = selisih <= misi.toleransi;

    const pill = document.getElementById("badgeStatus_" + babId);
    const btnUji = document.getElementById("btnUji_" + babId);

    if (cocok) {
      const progresLama = ambilProgres();
      const baruSelesai = !progresLama[misi.id];
      simpanProgres(misi.id);
      if (baruSelesai && window.PrincipiaBadges && typeof window.PrincipiaBadges.recordTantangan === "function") {
        window.PrincipiaBadges.recordTantangan();
      }
      if (pill) {
        pill.className = "tantangan-status-pill sukses";
        const statusText = pill.querySelector(".status-teks");
        if (statusText) statusText.textContent = "Tercapai";
      }
      if (btnUji) {
        btnUji.classList.add("selesai");
        btnUji.innerHTML = `${SVG.check} <span>Target Terverifikasi</span>`;
      }

      // Tandai tab dengan indikator titik hijau
      const wadah = document.getElementById("panelTantangan_" + babId);
      if (wadah) {
        const btnAktif = wadah.querySelector(`.tab-btn[data-idx="${idxMisi}"]`);
        if (btnAktif && !btnAktif.classList.contains("selesai-badge")) {
          btnAktif.classList.add("selesai-badge");
          btnAktif.insertAdjacentHTML("afterbegin", '<span class="tab-indicator"></span>');
        }
      }

      if (klikManual) {
        tampilkanToastClean("Target berhasil diselesaikan dengan presisi.", "sukses");
      }
    } else {
      if (klikManual) {
        const arah = hasil < misi.targetVal ? "lebih rendah" : "lebih tinggi";
        tampilkanToastClean(`Hasil saat ini (${formatAngka(hasil)} ${misi.satuan}) masih ${arah} dari target (${formatAngka(misi.targetVal)} ${misi.satuan}).`, "info");
      }
    }
  }

  // Toast feedback bersih tanpa emoji
  function tampilkanToastClean(pesan, tipe = "sukses") {
    let toast = document.getElementById("toastTantangan");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "toastTantangan";
      document.body.appendChild(toast);
    }
    toast.className = tipe === "sukses" ? "toast-sukses" : "toast-info";
    const iconSvg = tipe === "sukses" ? SVG.check : SVG.info;
    toast.innerHTML = `${iconSvg} <span>${pesan}</span>`;
    toast.style.transform = "translateY(0)";
    toast.style.opacity = "1";

    setTimeout(() => {
      toast.style.transform = "translateY(60px)";
      toast.style.opacity = "0";
    }, 4000);
  }

  // --- INISIALISASI & INTEGRASI GLOBAL ---
  const DAFTAR_BAB_ID = ["gerak", "dinamika", "termodinamika", "fluida", "optik", "listrik", "tegar", "gelombang", "usaha"];

  function inisialisasiWadahTantangan() {
    DAFTAR_BAB_ID.forEach(babId => {
      let wadah = document.getElementById("panelTantangan_" + babId);
      if (!wadah) {
        const formSelector = {
          gerak: "#param",
          dinamika: "#dParam",
          termodinamika: "#tParam",
          fluida: "#paramFluida",
          optik: "#oParam",
          listrik: "#lParam",
          tegar: "#paramTegar",
          gelombang: "#paramGelombang",
          usaha: "#paramUsaha"
        }[babId];

        const formEl = document.querySelector(formSelector);
        if (formEl && formEl.parentNode) {
          wadah = document.createElement("div");
          wadah.id = "panelTantangan_" + babId;
          formEl.parentNode.insertBefore(wadah, formEl);
        }
      }

      if (wadah) {
        renderTantanganBab(babId);
      }
    });

    document.addEventListener("input", (e) => {
      if (e.target && e.target.type === "range") {
        const h = location.hash.replace("#", "") || "gerak";
        if (DAFTAR_BAB_ID.includes(h)) {
          updateLiveNilai(h);
        }
      }
    });

    document.addEventListener("click", (e) => {
      const btnSub = e.target.closest(".subbab-btn");
      if (btnSub) {
        setTimeout(() => {
          const h = location.hash.replace("#", "") || "gerak";
          if (DAFTAR_BAB_ID.includes(h)) {
            renderTantanganBab(h);
          }
        }, 80);
      }
    });

    window.addEventListener("hashchange", () => {
      const h = location.hash.replace("#", "");
      if (DAFTAR_BAB_ID.includes(h)) {
        setTimeout(() => {
          renderTantanganBab(h);
        }, 100);
      }
    });
  }

  window.LabTantanganFisika = {
    render: renderTantanganBab,
    update: updateLiveNilai,
    evaluasi: evaluasiMisi,
    data: DATA_MISI
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inisialisasiWadahTantangan);
  } else {
    setTimeout(inisialisasiWadahTantangan, 150);
  }
})();
