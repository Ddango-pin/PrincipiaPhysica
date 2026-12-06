const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const fmt = (v, d = 1) => Number(v).toFixed(d).replace(".", ",");

/* ---------- Data Bab & Sub-bab ---------- */
let BAB = [
  { id: "gerak", judul: "Kinematika Gerak", kelas: "Kelas X", rumus: "v = v₀ + a·t", ringkas: "GLBB, Gerak Jatuh Bebas, Gerak Vertikal Atas, dan Gerak Parabola.", g: ["#5375b4", "#8eaee0"], siap: true },
  { id: "dinamika", judul: "Dinamika Gerak", kelas: "Kelas X", rumus: "F = m·a", ringkas: "Gaya, inersia, aksi-reaksi, dan hukum Newton.", g: ["#657da9", "#a1b8dc"], siap: true },
  { id: "termodinamika", judul: "Termodinamika", kelas: "Kelas XI", rumus: "ΔU = Q − W", ringkas: "Kalor, suhu, usaha, dan siklus Carnot.", g: ["#748ab3", "#adc3e4"], siap: true },
  { id: "fluida", judul: "Mekanika Fluida", kelas: "Kelas XI", rumus: "P = ρ·g·h | A₁v₁ = A₂v₂", ringkas: "Hidrostatis, Pascal, Archimedes, Kontinuitas, dan asas Bernoulli.", g: ["#2563eb", "#38bdf8"], siap: true },
  { id: "optik", judul: "Optik Geometri & Fisis", kelas: "Kelas XI", rumus: "1/f = 1/s + 1/s′", ringkas: "Pemantulan, pembiasan, cermin, lensa, alat optik, dan polarisasi.", g: ["#5e6cae", "#a2afea"], siap: true },
  { id: "listrik", judul: "Listrik Statis & Dinamis", kelas: "Kelas XII", rumus: "F = k·q₁q₂/r² | V = I·R", ringkas: "Hukum Coulomb, medan listrik, kapasitor, Hukum Ohm, rangkaian Kirchhoff, dan daya listrik.", g: ["#5274ab", "#96b4e0"], siap: true },
  { id: "modern", judul: "Fisika Modern", kelas: "Kelas XII", rumus: "E = h·f | E = mc²", ringkas: "Radiasi benda hitam, efek fotolistrik, model atom Bohr, dan relativitas.", g: ["#6d28d9", "#a78bfa"], siap: true },
];
let aktifBab = 0;
const panggung = $("#panggung");

// Definisi sub-bab kinematika
const SUB_BAB = {
  glbb: {
    nama: "Gerak Lurus Berubah Beraturan (GLBB)",
    deskripsi: "Gerak benda pada lintasan garis lurus dengan percepatan konstan.",
    rumus: "v = v₀ + a·t   |   x = v₀·t + ½·a·t²",
    spek: [
      { k: "v0", label: "Kecepatan awal (v₀)", sat: "m/s", min: 0, max: 30, awal: 5, step: 0.5, ket: "Kecepatan saat t = 0 (contoh: 10 m/s ≈ 36 km/jam)." },
      { k: "a", label: "Percepatan (a)", sat: "m/s²", min: -5, max: 5, awal: 2, step: 0.1, ket: "Positif = dipercepat, negatif = diperlambat (rem), 0 = GLB." },
      { k: "T", label: "Lama pengamatan (t)", sat: "detik", min: 1, max: 15, awal: 8, step: 0.5, ket: "Rentang waktu pengamatan." }
    ],
    materi: `
      <h2>Apa itu GLBB?</h2>
      <p>Benda bergerak pada <b>garis lurus</b> dan kecepatannya berubah dengan <b>laju yang sama</b> setiap detik. Laju perubahan itu disebut <b>percepatan (a)</b> dan nilainya bernilai tetap.</p>
      <h3>Arti Simbol</h3>
      <ul>
        <li><b>v₀</b>: Kecepatan awal (m/s)</li>
        <li><b>v</b>: Kecepatan pada waktu t (m/s)</li>
        <li><b>a</b>: Percepatan (m/s²); negatif berarti pengereman / perlambatan</li>
        <li><b>t</b>: Waktu tempuh (detik)</li>
        <li><b>x</b>: Posisi / jarak tempuh dari titik awal (m)</li>
      </ul>
      <h3>Tiga Rumus Utama</h3>
      <div class="rumus-box">v = v₀ + a·t<small>Kecepatan sekarang = kecepatan awal + tambahan dari percepatan.</small></div>
      <div class="rumus-box">x = v₀·t + ½·a·t²<small>Jarak tempuh. Suku t² membuat grafik posisi melengkung.</small></div>
      <div class="rumus-box">v² = v₀² + 2·a·x<small>Digunakan ketika variabel waktu (t) tidak diketahui.</small></div>
      <h3>Cara Membaca Grafik</h3>
      <ul>
        <li><b>Grafik v–t</b>: Kemiringan garis menyatakan percepatan (a); luas daerah di bawah garis menyatakan jarak tempuh (x).</li>
        <li><b>Grafik x–t</b>: Kurva kuadrat parabola. Semakin curam kurvanya, semakin cepat laju benda.</li>
      </ul>
      <h3>Eksperimen yang Bisa Dicoba</h3>
      <ul>
        <li>Setel <b>a = 0</b>. Grafik v–t akan mendatar lurus (itu adalah GLB).</li>
        <li>Setel <b>v₀ = 20</b> dan <b>a = −4</b>. Amati kapan dan di meter berapa kendaraan berhenti!</li>
      </ul>
    `
  },
  gjb: {
    nama: "Gerak Jatuh Bebas (GJB)",
    deskripsi: "Benda dilepaskan dari ketinggian tanpa kecepatan awal dan jatuh hanya dipengaruhi gravitasi bumi.",
    rumus: "v = g·t   |   h = ½·g·t²",
    spek: [
      { k: "h", label: "Ketinggian awal (h)", sat: "m", min: 5, max: 100, awal: 45, step: 1, ket: "Tinggi gedung atau tebing tempat benda dilepas." },
      { k: "g", label: "Percepatan gravitasi (g)", sat: "m/s²", min: 1.6, max: 20, awal: 9.8, step: 0.1, ket: "Gravitasi bumi standar 9,8 m/s² (Bulan ≈ 1,6 m/s²)." }
    ],
    materi: `
      <h2>Apa itu Gerak Jatuh Bebas?</h2>
      <p>Gerak jatuh bebas adalah gerak vertikal ke bawah yang dialami benda ketika dijatuhkan dari suatu ketinggian <b>tanpa kecepatan awal (v₀ = 0)</b>. Gerakan ini hanya dipengaruhi oleh percepatan gravitasi bumi (g).</p>
      <h3>Arti Simbol</h3>
      <ul>
        <li><b>h</b>: Ketinggian awal benda dari tanah (m)</li>
        <li><b>y(t)</b>: Ketinggian benda dari permukaan tanah pada saat t (m)</li>
        <li><b>g</b>: Percepatan gravitasi bumi (≈ 9,8 m/s²)</li>
        <li><b>v</b>: Kecepatan sesaat saat jatuh ke bawah (m/s)</li>
        <li><b>t_tanah</b>: Waktu yang diperlukan benda hingga tiba di tanah (detik)</li>
      </ul>
      <h3>Rumus-Rumus Penting</h3>
      <div class="rumus-box">v = g·t<small>Kecepatan jatuh bertambah sebanding dengan waktu tempuh.</small></div>
      <div class="rumus-box">y(t) = h − ½·g·t²<small>Posisi ketinggian dari permukaan tanah setiap saat.</small></div>
      <div class="rumus-box">t_tanah = √(2·h / g)<small>Waktu total untuk jatuh bebas dari ketinggian h.</small></div>
      <div class="rumus-box">v_tanah = √(2·g·h)<small>Kecepatan sesaat tepat sebelum membentur tanah.</small></div>
      <h3>Cara Membaca Grafik</h3>
      <ul>
        <li><b>Grafik y–t (Ketinggian)</b>: Melengkung turun dari posisi h ke 0 secara kuadratik karena dipercepat ke bawah.</li>
        <li><b>Grafik v–t (Kecepatan Jatuh)</b>: Garis lurus menanjak dari 0. Kemiringannya adalah nilai percepatan gravitasi (g).</li>
      </ul>
      <h3>Eksperimen yang Bisa Dicoba</h3>
      <ul>
        <li>Ubah gravitasi <b>g = 1,6 m/s²</b> (gravitasi Bulan). Lihat bagaimana apel jatuh melayang perlahan!</li>
        <li>Tingkatkan tinggi <b>h</b> menjadi 4 kali lipat (misal dari 20 m ke 80 m). Perhatikan bahwa waktu jatuh hanya bertambah 2 kali lipat karena rumus memakai akar (√h).</li>
      </ul>
    `
  },
  gva: {
    nama: "Gerak Vertikal ke Atas (GVA)",
    deskripsi: "Benda dilempar tegak lurus ke atas dengan kecepatan awal, diperlambat oleh gravitasi hingga berhenti sesaat di puncak, lalu jatuh kembali.",
    rumus: "v = v₀ − g·t   |   h_maks = v₀² / (2·g)",
    spek: [
      { k: "v0", label: "Kecepatan lempar awal (v₀)", sat: "m/s", min: 5, max: 40, awal: 20, step: 0.5, ket: "Kecepatan mula-mula saat dilempar ke atas." },
      { k: "g", label: "Percepatan gravitasi (g)", sat: "m/s²", min: 2, max: 20, awal: 9.8, step: 0.1, ket: "Gravitasi yang memperlambat laju benda saat naik." },
      { k: "h0", label: "Tinggi awal peluncuran (h₀)", sat: "m", min: 0, max: 20, awal: 0, step: 1, ket: "Ketinggian awal titik lempar dari tanah." }
    ],
    materi: `
      <h2>Apa itu Gerak Vertikal ke Atas?</h2>
      <p>Benda dilemparkan lurus ke atas dengan kecepatan awal (<b>v₀ &gt; 0</b>). Gravitasi bumi menarik benda ke bawah sehingga benda mengalami <b>perlambatan konstan (a = −g)</b>. Pada titik tertinggi, kecepatannya bernilai <b>nol (v = 0)</b> untuk sepersekian detik, lalu berbalik arah jatuh ke bawah.</p>
      <h3>Arti Simbol</h3>
      <ul>
        <li><b>v₀</b>: Kecepatan awal lemparan ke atas (m/s)</li>
        <li><b>v_y</b>: Kecepatan vertikal sesaat (m/s); positif saat naik, negatif saat turun</li>
        <li><b>g</b>: Percepatan gravitasi bumi (m/s²)</li>
        <li><b>t_puncak</b>: Waktu untuk mencapai ketinggian tertinggi (detik)</li>
        <li><b>h_maks</b>: Ketinggian maksimum yang dicapai (m)</li>
        <li><b>t_total</b>: Total waktu benda melayang di udara hingga kembali ke tanah</li>
      </ul>
      <h3>Rumus-Rumus Penting</h3>
      <div class="rumus-box">v_y(t) = v₀ − g·t<small>Kecepatan berkurang hingga bernilai 0 di titik puncak.</small></div>
      <div class="rumus-box">y(t) = h₀ + v₀·t − ½·g·t²<small>Persamaan posisi ketinggian setiap saat.</small></div>
      <div class="rumus-box">t_puncak = v₀ / g<small>Waktu yang dibutuhkan untuk mencapai titik tertinggi.</small></div>
      <div class="rumus-box">h_maks = h₀ + v₀² / (2·g)<small>Tinggi maksimum bergantung pada kuadrat kecepatan awal.</small></div>
      <h3>Cara Membaca Grafik</h3>
      <ul>
        <li><b>Grafik y–t (Ketinggian)</b>: Membentuk kurva parabola simetris. Puncak kurva adalah titik ketinggian tertinggi (h_maks) pada t_puncak.</li>
        <li><b>Grafik v_y–t (Kecepatan Vertikal)</b>: Garis lurus menurun dari +v₀, memotong sumbu waktu di titik puncak (v = 0), lalu bernilai negatif saat benda meluncur turun.</li>
      </ul>
      <h3>Eksperimen yang Bisa Dicoba</h3>
      <ul>
        <li>Coba gandakan <b>v₀</b> dari 10 m/s menjadi 20 m/s. Perhatikan bahwa tinggi maksimum naik 4 kali lipat (karena v₀ dikuadratkan)!</li>
        <li>Amati waktu naik dan waktu turun: ketika dilepas dari tanah (h₀ = 0), waktu naik persis sama dengan waktu turun!</li>
      </ul>
    `
  },
  parabola: {
    nama: "Gerak Parabola (Projectile Motion)",
    deskripsi: "Perpaduan gerak lurus beraturan (GLB) pada sumbu mendatar dan GLBB pada sumbu vertikal akibat gravitasi.",
    rumus: "x = v₀·cos(θ)·t   |   y = v₀·sin(θ)·t − ½·g·t²",
    spek: [
      { k: "v0", label: "Kecepatan awal (v₀)", sat: "m/s", min: 5, max: 50, awal: 25, step: 0.5, ket: "Kecepatan tembak mula-mula proyektil." },
      { k: "sudut", label: "Sudut elevasi (θ)", sat: "°", min: 10, max: 85, awal: 45, step: 1, ket: "Sudut elevasi terhadap tanah (45° menghasilkan jangkauan terjauh)." },
      { k: "g", label: "Percepatan gravitasi (g)", sat: "m/s²", min: 2, max: 20, awal: 9.8, step: 0.1, ket: "Gravitasi yang melengkungkan lintasan ke bawah." },
      { k: "h0", label: "Tinggi awal peluncur (h₀)", sat: "m", min: 0, max: 20, awal: 0, step: 1, ket: "Tinggi moncong peluncur dari tanah." }
    ],
    materi: `
      <h2>Apa itu Gerak Parabola?</h2>
      <p>Gerak parabola (gerak peluru) adalah gerak dua dimensi dalam bidang vertikal di mana benda dilempar dengan sudut elevasi tertentu (<b>θ</b>). Gerakan ini merupakan gabungan dua gerak independen yang saling tegak lurus:</p>
      <ul>
        <li><b>Sumbu Horizontal (X)</b>: Mengalami <b>GLB</b> karena tidak ada gaya/hambatan horizontal (kecepatan vx tetap konstan).</li>
        <li><b>Sumbu Vertikal (Y)</b>: Mengalami <b>GLBB</b> karena ditarik ke bawah oleh gaya gravitasi (vy berubah secara teratur).</li>
      </ul>
      <h3>Arti Simbol & Komponen Awal</h3>
      <ul>
        <li><b>v₀</b>: Kecepatan awal peluncuran (m/s)</li>
        <li><b>θ</b>: Sudut elevasi terhadap tanah (derajat)</li>
        <li><b>v_0x = v₀·cos(θ)</b>: Kecepatan mendatar konstan</li>
        <li><b>v_0y = v₀·sin(θ)</b>: Kecepatan awal tegak ke atas</li>
        <li><b>x_maks</b>: Jangkauan mendatar terjauh (jarak jatuh)</li>
        <li><b>y_maks</b>: Ketinggian maksimum lintasan parabola</li>
      </ul>
      <h3>Rumus-Rumus Penting</h3>
      <div class="rumus-box">x(t) = v₀·cos(θ)·t<small>Posisi mendatar bertambah secara linear (GLB).</small></div>
      <div class="rumus-box">y(t) = h₀ + v₀·sin(θ)·t − ½·g·t²<small>Posisi vertikal melengkung dipengaruhi gravitasi.</small></div>
      <div class="rumus-box">t_puncak = (v₀·sin θ) / g<small>Waktu mencapai titik tertinggi.</small></div>
      <div class="rumus-box">y_maks = h₀ + (v₀²·sin²θ) / (2·g)<small>Tinggi puncak lintasan parabola.</small></div>
      <div class="rumus-box">x_maks = (v₀²·sin 2θ) / g<small>Jarak jangkauan terjauh (saat h₀ = 0).</small></div>
      <h3>Cara Membaca Grafik</h3>
      <ul>
        <li><b>Grafik Lintasan y–x</b>: Menampilkan bentuk nyata lintasan peluru di udara. Sumbu horizontal adalah jarak tempuh x dan sumbu vertikal adalah ketinggian y.</li>
        <li><b>Grafik v_y–t</b>: Menunjukkan penurunan kecepatan vertikal dari positif (naik), nol di puncak, dan negatif (turun).</li>
      </ul>
      <h3>Eksperimen yang Bisa Dicoba</h3>
      <ul>
        <li>Uji sudut <b>θ = 45°</b>: Mengapa sudut ini menghasilkan jarak x_maks terjauh? Karena sin(2 × 45°) = sin(90°) = 1 (nilai sinus maksimum)!</li>
        <li>Bandingkan sudut komplementer, misal <b>30°</b> dan <b>60°</b>. Keduanya menghasilkan jarak horizontal yang persis sama karena sin(60°) = sin(120°)!</li>
      </ul>
    `
  }
};

let subAktif = "glbb";
const P = {}; // Menyimpan nilai parameter aktif

/* ---------- Tingkat Penguasaan Bab (untuk Card Beranda) ---------- */
const MASTERY_CACHE_KEY = "principia_penguasaan_bab_v1";
const TARGET_SOAL_MASTER = 50;

function hitungTingkatPenguasaan(benar) {
  const n = Math.max(0, Number(benar) || 0);
  const pct = Math.min(100, Math.round((n / TARGET_SOAL_MASTER) * 100));
  if (n === 0) return { tier: "belum", label: "Belum Mulai", pct: 0, benar: 0 };
  if (n < 15) return { tier: "rendah", label: "Rendah", pct, benar: n };
  if (n < 30) return { tier: "paham", label: "Paham", pct, benar: n };
  if (n < TARGET_SOAL_MASTER) return { tier: "sangat", label: "Sangat Paham", pct, benar: n };
  return { tier: "master", label: "Master", pct: 100, benar: n };
}

function bacaCachePenguasaan() {
  try {
    const d = JSON.parse(localStorage.getItem(MASTERY_CACHE_KEY) || "{}");
    return d && typeof d === "object" ? d : {};
  } catch {
    return {};
  }
}

function simpanCachePenguasaan(peta) {
  try {
    localStorage.setItem(MASTERY_CACHE_KEY, JSON.stringify(peta || {}));
  } catch {}
}

function perbaruiTampilanPenguasaanKartu(peta) {
  const data = peta || bacaCachePenguasaan();
  document.querySelectorAll(".bab-mastery-wrap[data-bab-mastery]").forEach(el => {
    const babId = el.dataset.babMastery;
    const info = hitungTingkatPenguasaan(data[babId] || 0);
    const tierEl = el.querySelector(".bab-mastery-tier");
    const barFill = el.querySelector(".bab-mastery-bar > i");
    const metaEl = el.querySelector(".bab-mastery-meta");
    if (tierEl) {
      tierEl.className = `bab-mastery-tier tier-${info.tier}`;
      tierEl.textContent = info.label;
    }
    if (barFill) {
      barFill.className = `tier-${info.tier}`;
      barFill.style.width = `${info.pct}%`;
    }
    if (metaEl) {
      metaEl.textContent = `${info.benar} / ${TARGET_SOAL_MASTER} soal benar (${info.pct}%)`;
    }
  });
}

async function muatPenguasaanBab() {
  const cache = bacaCachePenguasaan();
  perbaruiTampilanPenguasaanKartu(cache);
  try {
    const res = await fetch("/api/latihan/review");
    if (!res.ok) return;
    const data = await res.json();
    if (!Array.isArray(data.sesi)) return;
    const peta = {};
    for (const s of data.sesi) {
      if (!s.bab) continue;
      peta[s.bab] = (peta[s.bab] || 0) + Number(s.benar || 0);
    }
    simpanCachePenguasaan(peta);
    perbaruiTampilanPenguasaanKartu(peta);
  } catch {
    // Tetap gunakan cache lokal bila offline
  }
}
window.perbaruiPenguasaanBeranda = muatPenguasaanBab;

/* ---------- Membangun Halaman Beranda ---------- */
function bangunBeranda() {
  const cache = bacaCachePenguasaan();
  panggung.innerHTML = BAB.map((b, i) => {
    const info = hitungTingkatPenguasaan(cache[b.id] || 0);
    return `
    <button class="kartu" data-i="${i}" style="--g1:${b.g[0]};--g2:${b.g[1]}" aria-label="${b.judul}, ${b.kelas}. Tingkat penguasaan: ${info.label} (${info.pct}%)">
      <canvas class="kartu-bg-canvas" aria-hidden="true"></canvas>
      <span class="seni seni-mastery" aria-hidden="true">
        <span class="bab-mastery-wrap" data-bab-mastery="${b.id}">
          <span class="bab-mastery-label">Tingkat Penguasaan</span>
          <span class="bab-mastery-tier tier-${info.tier}">${info.label}</span>
          <span class="bab-mastery-bar"><i class="tier-${info.tier}" style="width:${info.pct}%"></i></span>
          <span class="bab-mastery-meta">${info.benar} / ${TARGET_SOAL_MASTER} soal benar (${info.pct}%)</span>
        </span>
      </span>
      <span class="cap">
        <strong>${b.judul}</strong>
        <span class="kelas">${b.kelas}</span>
        <span class="ket">${b.ringkas}</span>
      </span>
    </button>`;
  }).join("");
  $("#titik").innerHTML = BAB.map(() => "<i></i>").join("");
}

function aturCarousel() {
  [...panggung.children].forEach((k, i) => {
    const d = i - aktifBab, a = Math.abs(d);
    k.style.transform = `translateX(${d * 56}%) translateZ(${-a * 90}px) rotateY(${-d * 20}deg) scale(${1 - a * 0.1})`;
    k.style.webkitTransform = k.style.transform;
    k.style.zIndex = 10 - a;
    k.style.opacity = a > 3 ? 0 : 1 - a * 0.18;
    k.style.visibility = a > 3 ? "hidden" : "visible";
    k.tabIndex = a === 0 ? 0 : -1;
    k.classList.toggle("kartu-aktif-bg", a === 0);
  });
  [...$("#titik").children].forEach((p, i) => p.classList.toggle("on", i === aktifBab));
  const b = BAB[aktifBab];
  if (b) {
    $("#nm").textContent = b.judul;
    $("#kl").textContent = b.kelas + (b.siap ? " • Siap dipelajari" : " • Segera hadir");
    $("#buka").textContent = b.siap ? "Buka Bab" : "Segera Hadir";
    $("#buka").disabled = !b.siap;
    $("#pesan").textContent = "";
  }
  perbaruiLatarBab(aktifBab);
}

function geserCarousel(n) {
  aktifBab = Math.max(0, Math.min(BAB.length - 1, aktifBab + n));
  aturCarousel();
}

function bukaBab() {
  const b = BAB[aktifBab];
  if (b && b.siap) {
    location.hash = b.id;
  }
}

panggung.addEventListener("click", e => {
  const k = e.target.closest(".kartu");
  if (!k) return;
  const i = +k.dataset.i;
  if (i !== aktifBab) {
    aktifBab = i;
    aturCarousel();
  } else if (BAB[i].siap) {
    bukaBab();
  } else {
    $("#pesan").textContent = `Bab “${BAB[i].judul}” segera hadir. Nantikan ya!`;
  }
});

$("#sblm").onclick = () => geserCarousel(-1);
$("#stlh").onclick = () => geserCarousel(1);
$("#buka").onclick = bukaBab;

addEventListener("keydown", e => {
  if ($("#beranda").hidden) return;
  if (e.key === "ArrowLeft") geserCarousel(-1);
  else if (e.key === "ArrowRight") geserCarousel(1);
});

/* Touch Swipe Gesture untuk Ponsel/Layar Sentuh */
let sentuhMulaiX = 0;
let sentuhMulaiY = 0;
let sentuhBergerak = false;

panggung.addEventListener("touchstart", e => {
  if (e.touches.length === 1) {
    sentuhMulaiX = e.touches[0].clientX;
    sentuhMulaiY = e.touches[0].clientY;
    sentuhBergerak = false;
  }
}, { passive: true });

panggung.addEventListener("touchmove", e => {
  if (e.touches.length === 1) {
    const dx = e.touches[0].clientX - sentuhMulaiX;
    const dy = e.touches[0].clientY - sentuhMulaiY;
    if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) {
      sentuhBergerak = true;
    }
  }
}, { passive: true });

panggung.addEventListener("touchend", e => {
  if (sentuhBergerak && e.changedTouches.length === 1) {
    const dx = e.changedTouches[0].clientX - sentuhMulaiX;
    if (Math.abs(dx) > 40) {
      if (dx < 0) {
        geserCarousel(1);  // geser ke kiri (kartu berikutnya)
      } else {
        geserCarousel(-1); // geser ke kanan (kartu sebelumnya)
      }
    }
  }
}, { passive: true });

/* ---------- Navigasi Hash (#gerak = kinematika, #dinamika = dinamika) ---------- */
function rute() {
  const isGerak = location.hash === "#gerak";
  const isDinamika = location.hash === "#dinamika";
  const isUsaha = location.hash === "#usaha";
  const isTermo = location.hash === "#termodinamika";
  const isOptik = location.hash === "#optik";
  const isListrik = location.hash === "#listrik";
  const isFluida = location.hash === "#fluida";
  const isTegar = location.hash === "#tegar";
  const isGelombang = location.hash === "#gelombang";
  const isLatihan = location.hash === "#latihan";
  const isReview = location.hash === "#review";
  const isStatistik = location.hash === "#statistik";
  const isSandbox = location.hash === "#sandbox";
  const isPencapaian = location.hash === "#pencapaian";
  const adaBab = isGerak || isDinamika || isUsaha || isTermo || isOptik || isListrik || isFluida || isTegar || isGelombang;
  const isBukanBeranda = adaBab || isLatihan || isStatistik || isReview || isSandbox || isPencapaian;

  // Latar animasi fisika HANYA aktif di landing page (beranda) agar ringan
  if (isBukanBeranda) {
    if (AnimasiLatarBab && typeof AnimasiLatarBab.pause === "function") {
      AnimasiLatarBab.pause();
    }
  } else {
    if (AnimasiLatarBab && typeof AnimasiLatarBab.resume === "function") {
      AnimasiLatarBab.resume();
    }
  }

  $("#beranda").hidden = isBukanBeranda;
  $("#gerak").hidden = !isGerak;
  $("#dinamika").hidden = !isDinamika;
  const termoEl = $("#termodinamika");
  if (termoEl) termoEl.hidden = !isTermo;
  const optikEl = $("#optik");
  if (optikEl) optikEl.hidden = !isOptik;
  const listrikEl = $("#listrik");
  if (listrikEl) listrikEl.hidden = !isListrik;
  const fluidaEl = $("#fluida");
  if (fluidaEl) fluidaEl.hidden = !isFluida;
  const tegarEl = $("#tegar");
  if (tegarEl) tegarEl.hidden = !isTegar;
  const gelombangEl = $("#gelombang");
  if (gelombangEl) gelombangEl.hidden = !isGelombang;
  const usahaEl = $("#usaha");
  if (usahaEl) usahaEl.hidden = !isUsaha;
  const sandboxEl = $("#sandbox");
  if (sandboxEl) sandboxEl.hidden = !isSandbox;
  const pencapaianEl = $("#pencapaian");
  if (pencapaianEl) pencapaianEl.hidden = !isPencapaian;
  $("#kembali").hidden = !isBukanBeranda;

  if (isSandbox) {
    $("#judulAtas").textContent = "Mode Sandbox Fisika";
  } else if (isPencapaian) {
    $("#judulAtas").textContent = "Level & Lencana";
  } else if (isGelombang) {
    $("#judulAtas").textContent = "Gelombang & Bunyi";
  } else if (isUsaha) {
    $("#judulAtas").textContent = "Usaha & Energi";
  } else if (isTegar) {
    $("#judulAtas").textContent = "Mekanika Benda Tegar";
  } else if (isListrik) {
    $("#judulAtas").textContent = "Listrik Statis & Dinamis";
  } else if (isOptik) {
    $("#judulAtas").textContent = "Optik Geometri & Fisis";
  } else if (isTermo) {
    $("#judulAtas").textContent = "Termodinamika Fisika";
  } else if (isDinamika) {
    $("#judulAtas").textContent = "Dinamika Gerak Fisika";
  } else if (isGerak) {
    $("#judulAtas").textContent = "Kinematika Gerak Fisika";
  } else if (isFluida) {
    $("#judulAtas").textContent = "Mekanika Fluida";
  } else {
    $("#judulAtas").textContent = "Principia Physica";
  }

  let el = $("#beranda");
  if (isSandbox) el = $("#sandbox");
  else if (isPencapaian) el = $("#pencapaian");
  else if (isGelombang) el = $("#gelombang");
  else if (isUsaha) el = $("#usaha");
  else if (isTegar) el = $("#tegar");
  else if (isListrik) el = $("#listrik");
  else if (isOptik) el = $("#optik");
  else if (isTermo) el = $("#termodinamika");
  else if (isDinamika) el = $("#dinamika");
  else if (isGerak) el = $("#gerak");
  else if (isFluida) el = $("#fluida");
  if (el) {
    el.classList.remove("masuk");
    void el.offsetWidth;
    el.classList.add("masuk");
  }

  stopAnimasi();
  stopAnimasiDinamika();
  if (typeof stopAnimasiTermodinamika === "function") stopAnimasiTermodinamika();
  if (typeof stopAnimasiListrik === "function") stopAnimasiListrik();
  if (typeof stopAnimasiFluida === "function") stopAnimasiFluida();
  if (typeof stopAnimasiTegar === "function") stopAnimasiTegar();
  if (typeof stopAnimasiGelombang === "function") stopAnimasiGelombang();
  if (typeof stopAnimasiUsaha === "function") stopAnimasiUsaha();
  if (!isSandbox && window.PrincipiaSandbox && typeof window.PrincipiaSandbox.unmount === "function") {
    window.PrincipiaSandbox.unmount();
  }

  if (adaBab && window.PrincipiaBadges && typeof window.PrincipiaBadges.recordBab === "function") {
    window.PrincipiaBadges.recordBab(location.hash.slice(1));
  }

  if (isSandbox) {
    if (window.PrincipiaSandbox && typeof window.PrincipiaSandbox.mount === "function") {
      window.PrincipiaSandbox.mount();
    }
  } else if (isPencapaian) {
    if (window.PrincipiaBadges && typeof window.PrincipiaBadges.renderPage === "function") {
      window.PrincipiaBadges.renderPage();
    }
  } else if (isGerak) {
    pilihSubBab(subAktif, false);
    if (window.MindmapFisika && typeof window.MindmapFisika.refresh === "function") {
      setTimeout(() => window.MindmapFisika.refresh(), 50);
    }
  } else if (isDinamika) {
    pilihSubBabDinamika(dSubAktif, false);
    if (window.MindmapFisika && typeof window.MindmapFisika.refresh === "function") {
      setTimeout(() => window.MindmapFisika.refresh(), 50);
    }
  } else if (isTermo) {
    if (typeof pilihSubBabTermodinamika === "function") {
      pilihSubBabTermodinamika(tSubAktif, false);
    }
    if (window.MindmapFisika && typeof window.MindmapFisika.refresh === "function") {
      setTimeout(() => window.MindmapFisika.refresh(), 50);
    }
  } else if (isOptik) {
    if (typeof pilihSubBabOptik === "function") {
      pilihSubBabOptik(oSubAktif, false);
    }
    if (window.MindmapFisika && typeof window.MindmapFisika.refresh === "function") {
      setTimeout(() => window.MindmapFisika.refresh(), 50);
    }
  } else if (isListrik) {
    if (typeof pilihSubBabListrik === "function") {
      pilihSubBabListrik(lSubAktif, false);
    }
    if (typeof mulaiAnimasiListrik === "function") {
      mulaiAnimasiListrik();
    }
    if (window.MindmapFisika && typeof window.MindmapFisika.refresh === "function") {
      setTimeout(() => window.MindmapFisika.refresh(), 50);
    }
  } else if (isFluida) {
    if (typeof pilihSubBabFluida === "function") {
      pilihSubBabFluida(flSubAktif, false);
    }
    if (typeof mulaiAnimasiFluida === "function") {
      mulaiAnimasiFluida();
    }
    if (window.MindmapFisika && typeof window.MindmapFisika.refresh === "function") {
      setTimeout(() => window.MindmapFisika.refresh(), 50);
    }
  } else if (isTegar) {
    if (typeof pilihSubBabTegar === "function") {
      pilihSubBabTegar(tgSubAktif, false);
    }
    if (typeof mulaiAnimasiTegar === "function") {
      mulaiAnimasiTegar();
    }
    if (window.MindmapFisika && typeof window.MindmapFisika.refresh === "function") {
      setTimeout(() => window.MindmapFisika.refresh(), 50);
    }
  } else if (isGelombang) {
    if (typeof pilihSubBabGelombang === "function") {
      pilihSubBabGelombang(glSubAktif, false);
    }
    if (typeof mulaiAnimasiGelombang === "function") {
      mulaiAnimasiGelombang();
    }
    if (window.MindmapFisika && typeof window.MindmapFisika.refresh === "function") {
      setTimeout(() => window.MindmapFisika.refresh(), 50);
    }
  } else if (isUsaha) {
    if (typeof pilihSubBabUsaha === "function") {
      pilihSubBabUsaha(usSubAktif, false);
    }
    if (typeof mulaiAnimasiUsaha === "function") {
      mulaiAnimasiUsaha();
    }
    if (window.MindmapFisika && typeof window.MindmapFisika.refresh === "function") {
      setTimeout(() => window.MindmapFisika.refresh(), 50);
    }
  }
  window.scrollTo(0, 0);
  if (typeof perbaruiSistemGeserSubbab === "function") {
    setTimeout(perbaruiSistemGeserSubbab, 60);
  }
}

addEventListener("hashchange", rute);
$("#kembali").onclick = () => {
  location.hash = "";
  history.replaceState(null, "", location.pathname + location.search);
  rute();
};
addEventListener("keydown", e => {
addEventListener("keydown", e => { if (e.key === "Escape" && !$("#kembali").hidden) $("#kembali").click(); });
});

/* ---------- Pemilihan Sub-Bab Kinematika ---------- */
function bangunSubBabNav() {
  $$("#subbabNav .subbab-btn").forEach(btn => {
    btn.onclick = () => {
      const sub = btn.dataset.sub;
      pilihSubBab(sub);
    };
  });
}

function pilihSubBab(subId, resetNilai = true) {
  if (!SUB_BAB[subId]) subId = "glbb";
  subAktif = subId;
  const cfg = SUB_BAB[subId];

  if (window.MindmapFisika && typeof window.MindmapFisika.pilihSubBab === "function") {
    window.MindmapFisika.pilihSubBab("gerak", subId);
  }

  // Perbarui status tombol aktif
  $$("#subbabNav .subbab-btn").forEach(btn => {
    const cocok = btn.dataset.sub === subId;
    btn.classList.toggle("aktif", cocok);
    btn.setAttribute("aria-selected", cocok);
  });

  // Perbarui mini-banner sub-bab
  $("#sbJudul").textContent = cfg.nama;
  $("#sbDeskripsi").textContent = cfg.deskripsi;
  $("#sbRumus").textContent = cfg.rumus;

  // Perbarui isi panel konsep
  $("#panelKonsep").innerHTML = cfg.materi;

  // Bangun slider parameter
  bangunSliderSub(cfg.spek, resetNilai);

  stopAnimasi();
  hitungDanGambar();
}

/* ---------- Manajemen Parameter & Slider ---------- */
function bangunSliderSub(spek, resetNilai) {
  if (resetNilai) {
    spek.forEach(s => P[s.k] = s.awal);
  } else {
    spek.forEach(s => {
      if (P[s.k] === undefined) P[s.k] = s.awal;
    });
  }

  $("#slider").innerHTML = spek.map(s => `
    <div class="param">
      <div class="baris">
        <label for="p_${s.k}">${s.label}</label>
        <output id="o_${s.k}"></output>
      </div>
      <input type="range" id="p_${s.k}" min="${s.min}" max="${s.max}" step="${s.step}" value="${P[s.k]}" aria-describedby="d_${s.k}">
      <small id="d_${s.k}">${s.ket}</small>
    </div>`).join("");

  spek.forEach(s => {
    const el = $("#p_" + s.k);
    el.addEventListener("input", e => {
      P[s.k] = +e.target.value;
      stopAnimasi();
      hitungDanGambar();
    });
  });

  $("#reset").onclick = () => {
    spek.forEach(s => {
      P[s.k] = s.awal;
      const input = $("#p_" + s.k);
      if (input) input.value = s.awal;
    });
    stopAnimasi();
    hitungDanGambar();
  };
}

/* ---------- Perhitungan Fisika untuk Setiap Sub-Bab ---------- */
let Te = 8;      // Durasi total gerakan aktif
let waktu = 0;   // Waktu animasi berjalan saat ini (0 .. Te)
let animId = 0;
let lastTimestamp = 0;

function hitungDanGambar() {
  const cfg = SUB_BAB[subAktif];
  cfg.spek.forEach(s => {
    const out = $("#o_" + s.k);
    if (out) out.textContent = `${fmt(P[s.k], s.step < 1 ? 1 : 0)} ${s.sat}`;
  });

  // Hitung durasi Te berdasarkan sub-bab aktif
  if (subAktif === "glbb") {
    Te = (P.a < 0 && P.v0 > 0) ? Math.min(P.T, -P.v0 / P.a) : P.T;
  } else if (subAktif === "gjb") {
    Te = Math.sqrt(Math.max(0, 2 * P.h / P.g));
  } else if (subAktif === "gva") {
    const D = P.v0 * P.v0 + 2 * P.g * (P.h0 || 0);
    Te = (P.v0 + Math.sqrt(Math.max(0, D))) / P.g;
  } else if (subAktif === "parabola") {
    const rad = (P.sudut || 45) * Math.PI / 180;
    const vy0 = P.v0 * Math.sin(rad);
    const D = vy0 * vy0 + 2 * P.g * (P.h0 || 0);
    Te = (vy0 + Math.sqrt(Math.max(0, D))) / P.g;
  }
  Te = Math.max(Te, 0.05);
  waktu = Te; // Tampilkan posisi akhir secara default saat selesai mengatur slider

  updateAnalogi();
  gambarSemua();
}

/* ---------- Pembaruan Cerita Analogi Kehidupan Sehari-hari ---------- */
let nomorAnalogi = 0;
async function updateAnalogi() {
  const idPanggilan = ++nomorAnalogi;

  // Analogi lokal instan untuk responsivitas prima
  let htmlLokal = "";
  if (subAktif === "glbb") {
    const v = P.v0 + P.a * Te;
    const x = P.v0 * Te + 0.5 * P.a * Te * Te;
    const cerita = P.a > 0
      ? "Bayangkan <b>sepeda motor di lampu merah yang baru hijau</b>. Pengendara menarik gas sehingga kecepatannya naik secara konstan setiap detiknya."
      : P.a < 0
      ? "Bayangkan <b>mobil yang mengerem halus</b> menjelang persimpangan jalan. Kecepatannya berkurang dengan pengurangan tetap hingga berhenti."
      : "Percepatan nol, layaknya <b>mobil di jalan tol dengan cruise control</b> yang menjaga laju tetap konstan (GLB).";
    htmlLokal = `${cerita}<br><b>Hasil Hitung:</b> Kecepatan akhir v = <b>${fmt(v)} m/s</b> (≈ ${(Math.abs(v) * 3.6).toFixed(0)} km/jam); Jarak tempuh x = <b>${fmt(x)} m</b>.`;
  } else if (subAktif === "gjb") {
    const vAkhir = P.g * Te;
    htmlLokal = `Bayangkan <b>sebutir buah apel atau tetesan embun yang lepas dari dahan tinggi</b> tanpa dilempar (v₀ = 0). Gravitasi bumi menariknya semakin lama semakin cepat hingga menyentuh tanah.<br><b>Hasil Hitung:</b> Ketinggian h = <b>${fmt(P.h)} m</b>; Waktu jatuh t = <b>${fmt(Te)} detik</b>; Kecepatan sesaat sebelum mendarat v = <b>${fmt(vAkhir)} m/s</b> (≈ ${(vAkhir * 3.6).toFixed(0)} km/jam).`;
  } else if (subAktif === "gva") {
    const tp = P.v0 / P.g;
    const hmax = (P.h0 || 0) + (P.v0 * P.v0) / (2 * P.g);
    htmlLokal = `Bayangkan Anda <b>melempar bola kasti tegak lurus lurus ke langit malam</b>. Gravitasi memperlambat geraknya hingga berhenti sesaat di titik tertinggi (v = 0), lalu kembali jatuh bebas ke bumi.<br><b>Hasil Hitung:</b> Kecepatan lempar v₀ = <b>${fmt(P.v0)} m/s</b>; Waktu mencapai puncak t_puncak = <b>${fmt(tp)} detik</b>; Ketinggian maksimum h_maks = <b>${fmt(hmax)} m</b>; Total waktu di udara = <b>${fmt(Te)} detik</b>.`;
  } else if (subAktif === "parabola") {
    const rad = (P.sudut || 45) * Math.PI / 180;
    const vx0 = P.v0 * Math.cos(rad);
    const vy0 = P.v0 * Math.sin(rad);
    const tp = vy0 / P.g;
    const hmax = (P.h0 || 0) + (vy0 * vy0) / (2 * P.g);
    const xmax = vx0 * Te;
    htmlLokal = `Bayangkan <b>tendangan bebas sepak bola, tembakan meriam, atau lemparan bola basket melengkung masuk ke ring</b>. Sumbu mendatar bergerak konstan (GLB), sedangkan sumbu vertikal melengkung karena tarikan gravitasi (GLBB).<br><b>Hasil Hitung:</b> Sudut elevasi θ = <b>${fmt(P.sudut, 0)}°</b>; Kecepatan mendatar vx = <b>${fmt(vx0)} m/s</b>; Tinggi maksimum y_maks = <b>${fmt(hmax)} m</b> (pada t = ${fmt(tp)} s); Jangkauan terjauh x_maks = <b>${fmt(xmax)} m</b>; Total waktu melayang = <b>${fmt(Te)} detik</b>.`;
  }
  $("#analogi").innerHTML = htmlLokal;

  // Panggil server Python jika tersedia untuk sinkronisasi backend (debounced agar bebas lag)
  clearTimeout(updateAnalogi._timer);
  updateAnalogi._timer = setTimeout(async () => {
    try {
      let url = "";
      if (subAktif === "glbb") {
        url = `/api/glbb/analogi?v0=${P.v0}&a=${P.a}&T=${P.T}`;
      } else if (subAktif === "gjb") {
        url = `/api/gjb/analogi?h=${P.h}&g=${P.g}`;
      } else if (subAktif === "gva") {
        url = `/api/gva/analogi?v0=${P.v0}&g=${P.g}&h0=${P.h0 || 0}`;
      } else if (subAktif === "parabola") {
        url = `/api/parabola/analogi?v0=${P.v0}&sudut=${P.sudut}&g=${P.g}&h0=${P.h0 || 0}`;
      }
      if (!url) return;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (idPanggilan === nomorAnalogi && data.html) {
          $("#analogi").innerHTML = data.html;
        }
      }
    } catch (err) {
      // Tetap memakai htmlLokal yang sudah akurat
    }
  }, 250);
}

/* ---------- Setup Kanvas Canvas2D ---------- */
function siapKanvas(c) {
  const r = window.devicePixelRatio || 1;
  const w = c.clientWidth;
  const h = c.clientHeight;
  if (c.width !== Math.round(w * r) || c.height !== Math.round(h * r)) {
    c.width = Math.round(w * r);
    c.height = Math.round(h * r);
  }
  const ctx = c.getContext("2d");
  ctx.setTransform(r, 0, 0, r, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.font = '12px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  return [ctx, w, h];
}

function hitungTik(lo, hi, n) {
  const raw = (hi - lo) / n || 1;
  const p = 10 ** Math.floor(Math.log10(raw));
  const m = raw / p;
  const st = (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p;
  const a = [];
  for (let v = Math.ceil(lo / st) * st; v <= hi + 1e-9; v += st) {
    a.push(+v.toFixed(6));
  }
  return a;
}

/* ---------- PENGGAMBARAN GRAFIK FISIKA UMUM ---------- */
function gambarGrafikSatu(c, judul, yLabel, xLabel, rentangX, fY, warnaKurva, isiArea = false, putus = false, titikSekarang = null) {
  const [ctx, w, h] = siapKanvas(c);
  const L = w < 360 ? 44 : 52, R = 16, Tp = 28, B = 32;
  const pw = w - L - R, ph = h - Tp - B;

  const N = 100;
  const titikData = [];
  for (let i = 0; i <= N; i++) {
    const xVal = rentangX * (i / N);
    titikData.push({ x: xVal, y: fY(xVal) });
  }

  const ys = titikData.map(d => d.y);
  let lo = Math.min(0, ...ys);
  let hi = Math.max(0, ...ys);
  if (hi - lo < 1e-6) hi = lo + 1;
  const pad = (hi - lo) * 0.12;
  if (lo < 0) lo -= pad;
  hi += pad;

  const toPx = xVal => L + (xVal / (rentangX || 1)) * pw;
  const toPy = yVal => Tp + ph - ((yVal - lo) / (hi - lo)) * ph;

  // Grid Horizontal
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.fillStyle = "#8b93a8";
  ctx.lineWidth = 1;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";

  hitungTik(lo, hi, ph < 140 ? 3 : 4).forEach(v => {
    const py = toPy(v);
    ctx.beginPath();
    ctx.setLineDash([2, 4]);
    ctx.moveTo(L, py);
    ctx.lineTo(w - R, py);
    ctx.stroke();
    ctx.fillText(+v.toFixed(1), L - 6, py);
  });

  // Grid Vertikal (Jumlah tik adaptif terhadap lebar layar)
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  const jumlahTikX = pw < 200 ? 3 : (pw < 320 ? 4 : 5);
  hitungTik(0, rentangX, jumlahTikX).forEach(s => {
    const px = toPx(s);
    ctx.fillText(+s.toFixed(1), px, Tp + ph + 6);
  });

  // Garis Sumbu Nol
  ctx.setLineDash([]);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.20)";
  ctx.beginPath();
  ctx.moveTo(L, toPy(0));
  ctx.lineTo(w - R, toPy(0));
  ctx.stroke();

  // Label Judul dan Sumbu (Adaptif Ponsel)
  ctx.fillStyle = "#e8ecf4";
  const judulTeks = (w < 380 && judul.includes(" (")) ? judul.split(" (")[0] : judul;
  ctx.font = (w < 380 ? 'bold 10.5px' : 'bold 12px') + ' "Plus Jakarta Sans", sans-serif';
  ctx.textBaseline = "alphabetic";
  ctx.fillText(judulTeks, L + pw / 2, 18);

  ctx.fillStyle = "#8b93a8";
  ctx.font = (w < 360 ? '10px' : '11px') + ' "Plus Jakarta Sans", sans-serif';
  ctx.fillText(xLabel, L + pw / 2, h - 6);

  ctx.save();
  ctx.translate(w < 360 ? 11 : 14, Tp + ph / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = "center";
  ctx.font = (w < 360 ? '10px' : '11px') + ' "Plus Jakarta Sans", sans-serif';
  ctx.fillText(yLabel, 0, 0);
  ctx.restore();

  // Gambar Kurva
  const buatPath = () => {
    ctx.beginPath();
    titikData.forEach((d, idx) => {
      const px = toPx(d.x), py = toPy(d.y);
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
  };

  if (isiArea) {
    buatPath();
    ctx.lineTo(toPx(rentangX), toPy(0));
    ctx.lineTo(toPx(0), toPy(0));
    ctx.closePath();
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = warnaKurva;
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  buatPath();
  ctx.strokeStyle = warnaKurva;
  ctx.lineWidth = 2.8;
  ctx.setLineDash(putus ? [6, 4] : []);
  ctx.stroke();
  ctx.setLineDash([]);

  // Titik Posisi Saat Ini
  if (titikSekarang !== null) {
    const curX = titikSekarang;
    const curY = fY(curX);
    const px = toPx(curX);
    const py = toPy(curY);

    ctx.strokeStyle = "#e8b647";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(px, Tp);
    ctx.lineTo(px, Tp + ph);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#e8b647";
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

/* ---------- VISUALISASI DUNIA NYATA & DUA GRAFIK SESUAI SUB-BAB ---------- */
function gambarSemua() {
  if (subAktif === "glbb") {
    gambarSimulasiGLBB();
    gambarGrafikGLBB();
  } else if (subAktif === "gjb") {
    gambarSimulasiGJB();
    gambarGrafikGJB();
  } else if (subAktif === "gva") {
    gambarSimulasiGVA();
    gambarGrafikGVA();
  } else if (subAktif === "parabola") {
    gambarSimulasiParabola();
    gambarGrafikParabola();
  }
}

function _gambarKotakHasil(ctx, w, text, isLight) {
  if (isLight === undefined) {
    isLight = document.documentElement.getAttribute("data-tema") === "light";
  }
  const isMobile = w < 460;
  const padX = isMobile ? 10 : 14;
  const padY = isMobile ? 6 : 7;
  const lineH = isMobile ? 15 : 17;
  const maxBoxW = Math.max(120, w - 16);
  const maxTextW = maxBoxW - padX * 2;

  ctx.save();
  ctx.font = isMobile ? 'bold 11px "Plus Jakarta Sans", sans-serif' : 'bold 12px "Plus Jakarta Sans", sans-serif';

  const parts = Array.isArray(text) ? text : String(text).split(/\s+•\s+/);
  const lines = [];
  let cur = "";
  for (const p of parts) {
    const candidate = cur ? `${cur}  •  ${p}` : p;
    if (ctx.measureText(candidate).width <= maxTextW || !cur) {
      cur = candidate;
    } else {
      lines.push(cur);
      cur = p;
    }
  }
  if (cur) lines.push(cur);

  let widest = 0;
  for (const ln of lines) {
    widest = Math.max(widest, Math.min(maxTextW, ctx.measureText(ln).width));
  }
  const boxW = Math.min(maxBoxW, widest + padX * 2);
  const boxH = lines.length * lineH + padY * 2;
  const boxX = (w - boxW) / 2;
  const boxY = 8;

  ctx.fillStyle = isLight ? "rgba(255, 255, 255, 0.9)" : "rgba(15, 23, 42, 0.82)";
  ctx.strokeStyle = isLight ? "rgba(59, 130, 246, 0.30)" : "rgba(96, 165, 250, 0.32)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(boxX, boxY, boxW, boxH, 8);
  else ctx.rect(boxX, boxY, boxW, boxH);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = isLight ? "#0f172a" : "#e8ecf4";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  lines.forEach((ln, idx) => {
    const ty = boxY + padY + lineH * (idx + 0.5);
    ctx.fillText(ln, w / 2, ty, maxTextW);
  });
  ctx.restore();
}

/* ===== 1. GLBB ===== */
function V_glbb(t) { return P.v0 + P.a * t; }
function X_glbb(t) { return P.v0 * t + 0.5 * P.a * t * t; }

function gambarSimulasiGLBB() {
  const [ctx, w, h] = siapKanvas($("#cJalan"));
  const xe = X_glbb(Te);
  const lo0 = Math.min(0, xe), hi0 = Math.max(0, xe);
  const pad = Math.max((hi0 - lo0) * 0.08, 2);
  const lo = lo0 - pad, hi = hi0 + pad;
  const M = 40;
  const px = m => M + ((m - lo) / (hi - lo)) * (w - 2 * M);
  const cy = h * 0.54;

  // Latar Langit Lembut
  const skyGrad = ctx.createLinearGradient(0, 0, 0, cy - 26);
  skyGrad.addColorStop(0, "#0c1018");
  skyGrad.addColorStop(1, "#131926");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, cy - 26);

  // Lintasan Aspal Jalan
  ctx.fillStyle = "#343d50";
  ctx.beginPath();
  ctx.roundRect(0, cy - 24, w, 52, [6, 6, 0, 0]);
  ctx.fill();

  // Garis Putus-putus Marka Jalan
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  ctx.setLineDash([14, 12]);
  ctx.beginPath();
  ctx.moveTo(0, cy + 2);
  ctx.lineTo(w, cy + 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Tanah di Bawah Jalan
  ctx.fillStyle = "#1a2336";
  ctx.fillRect(0, cy + 28, w, h - (cy + 28));

  // Tanda Penggaris Jarak (Meter)
  ctx.fillStyle = "#8b93a8";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.font = '11px "Plus Jakarta Sans", sans-serif';
  hitungTik(lo, hi, 6).forEach(m => {
    ctx.fillText(+m.toFixed(1) + " m", px(m), cy + 32);
  });

  // Titik Awal (x = 0)
  ctx.strokeStyle = "#e8b647";
  ctx.fillStyle = "#b58721";
  ctx.lineWidth = 2;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(px(0), cy - 38);
  ctx.lineTo(px(0), cy + 28);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
  ctx.textBaseline = "alphabetic";
  ctx.fillText("Titik Awal (0 m)", px(0), cy - 42);

  // Garis Jejak Lintasan Mobil
  const curX = X_glbb(waktu);
  ctx.strokeStyle = "rgba(75, 140, 240, 0.4)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(px(0), cy + 14);
  ctx.lineTo(px(curX), cy + 14);
  ctx.stroke();

  // Gambar Mobil Modern Sport
  const cx = px(curX);
  const mobY = cy - 6;
  ctx.save();
  ctx.translate(cx, mobY);

  // Bayangan Mobil
  ctx.fillStyle = "rgba(20, 25, 40, 0.35)";
  ctx.beginPath();
  ctx.ellipse(0, 16, 22, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Bodi Mobil (Biru Layla)
  const gradBodi = ctx.createLinearGradient(-22, -14, 22, 10);
  gradBodi.addColorStop(0, "#5a84d4");
  gradBodi.addColorStop(1, "#3c61ab");
  ctx.fillStyle = gradBodi;
  ctx.beginPath();
  ctx.roundRect(-22, -2, 44, 16, [4, 8, 4, 4]);
  ctx.fill();

  // Kabin Mobil
  ctx.fillStyle = "#8cb2f2";
  ctx.beginPath();
  ctx.roundRect(-10, -12, 22, 12, [6, 6, 0, 0]);
  ctx.fill();

  // Roda
  ctx.fillStyle = "#1e2430";
  ctx.beginPath();
  ctx.arc(-14, 13, 6, 0, Math.PI * 2);
  ctx.arc(14, 13, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#d3e2f9";
  ctx.beginPath();
  ctx.arc(-14, 13, 2.5, 0, Math.PI * 2);
  ctx.arc(14, 13, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  // Telemetri HUD
  _gambarKotakHasil(ctx, w, `t = ${fmt(waktu)} s  •  v = ${fmt(V_glbb(waktu))} m/s  •  x = ${fmt(curX)} m`);
}

function gambarGrafikGLBB() {
  gambarGrafikSatu($("#cV"), "Grafik Kecepatan v–t (Luas = Jarak)", "Kecepatan v (m/s)", "Waktu t (detik)", Te, V_glbb, "#4a7ec9", true, false, waktu);
  gambarGrafikSatu($("#cX"), "Grafik Posisi x–t", "Posisi x (m)", "Waktu t (detik)", Te, X_glbb, "#e8b647", false, true, waktu);
}

/* ===== 2. GERAK JATUH BEBAS (GJB) ===== */
function Y_gjb(t) { return Math.max(0, P.h - 0.5 * P.g * t * t); }
function V_gjb(t) { return P.g * t; }

function gambarSimulasiGJB() {
  const [ctx, w, h] = siapKanvas($("#cJalan"));
  const hAwal = P.h;
  const tJatuh = waktu;
  const ySekarang = Y_gjb(tJatuh);
  const vSekarang = V_gjb(tJatuh);

  const tanahY = h - 28;
  const atasY = 32;
  const phGedung = tanahY - atasY;
  const toCanvasY = yM => tanahY - (yM / (hAwal || 1)) * phGedung;

  // Latar Langit
  const skyGrad = ctx.createLinearGradient(0, 0, 0, tanahY);
  skyGrad.addColorStop(0, "#0c1018");
  skyGrad.addColorStop(1, "#131926");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, tanahY);

  // Tanah Berumput
  ctx.fillStyle = "#182030";
  ctx.fillRect(0, tanahY, w, h - tanahY);
  ctx.fillStyle = "#28354f";
  ctx.fillRect(0, tanahY, w, 4);

  // Gedung / Menara di Sisi Kiri
  const lebarGedung = Math.min(110, w * 0.24);
  const gedungGrad = ctx.createLinearGradient(0, atasY, lebarGedung, tanahY);
  gedungGrad.addColorStop(0, "#7392c6");
  gedungGrad.addColorStop(1, "#5473a8");
  ctx.fillStyle = gedungGrad;
  ctx.beginPath();
  ctx.roundRect(14, atasY, lebarGedung, phGedung, [8, 8, 0, 0]);
  ctx.fill();

  // Jendela-jendela Menara
  ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
  const rows = 5, cols = 3;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const jx = 24 + c * (lebarGedung / 3.4);
      const jy = atasY + 12 + r * (phGedung / 5.8);
      ctx.fillRect(jx, jy, 12, 10);
    }
  }

  // Penggaris Skala Ketinggian di Samping Gedung
  const mistarX = lebarGedung + 36;
  ctx.strokeStyle = "rgba(90, 120, 175, 0.6)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(mistarX, atasY);
  ctx.lineTo(mistarX, tanahY);
  ctx.stroke();

  ctx.fillStyle = "#8b93a8";
  ctx.font = '10.5px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  hitungTik(0, hAwal, 5).forEach(m => {
    const py = toCanvasY(m);
    ctx.beginPath();
    ctx.moveTo(mistarX - 4, py);
    ctx.lineTo(mistarX + 4, py);
    ctx.stroke();
    ctx.fillText(`${+m.toFixed(0)} m`, mistarX + 7, py);
  });

  // Lintasan Jejak Gerak Apel (Fading Trail)
  const bolaX = mistarX + 90;
  const bolaY = toCanvasY(ySekarang);

  ctx.strokeStyle = "rgba(220, 80, 80, 0.3)";
  ctx.lineWidth = 2.5;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(bolaX, atasY);
  ctx.lineTo(bolaX, bolaY);
  ctx.stroke();
  ctx.setLineDash([]);

  // Benda Jatuh (Apel Merah Mengkilap)
  ctx.save();
  ctx.translate(bolaX, bolaY);

  // Bayangan di Tanah jika dekat
  if (tanahY - bolaY < 60) {
    const skalaBayang = Math.max(0.2, (60 - (tanahY - bolaY)) / 60);
    ctx.fillStyle = "rgba(20, 35, 60, 0.25)";
    ctx.beginPath();
    ctx.ellipse(0, tanahY - bolaY, 14 * skalaBayang, 4 * skalaBayang, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Buah Apel
  const gradApel = ctx.createRadialGradient(-3, -3, 2, 0, 0, 14);
  gradApel.addColorStop(0, "#ff6b6b");
  gradApel.addColorStop(0.7, "#d63031");
  gradApel.addColorStop(1, "#8b1111");
  ctx.fillStyle = gradApel;
  ctx.beginPath();
  ctx.arc(0, 0, 11, 0, Math.PI * 2);
  ctx.fill();

  // Tangkai Apel
  ctx.strokeStyle = "#53331b";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -9);
  ctx.quadraticCurveTo(2, -15, 6, -14);
  ctx.stroke();

  // Daun Hijau
  ctx.fillStyle = "#27ae60";
  ctx.beginPath();
  ctx.ellipse(4, -13, 4, 2, 0.6, 0, Math.PI * 2);
  ctx.fill();

  // Panah Vektor Kecepatan Jatuh (Ke Bawah)
  if (vSekarang > 0.5) {
    const panjangPanah = Math.min(50, vSekarang * 1.4);
    ctx.strokeStyle = "#e8b647";
    ctx.fillStyle = "#e8b647";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, 12);
    ctx.lineTo(0, 12 + panjangPanah);
    ctx.stroke();
    // Ujung panah
    ctx.beginPath();
    ctx.moveTo(-4, 12 + panjangPanah - 6);
    ctx.lineTo(0, 12 + panjangPanah);
    ctx.lineTo(4, 12 + panjangPanah - 6);
    ctx.fill();
  }
  ctx.restore();

  // Telemetri HUD
  _gambarKotakHasil(ctx, w, `t = ${fmt(tJatuh)} s  •  Tinggi y = ${fmt(ySekarang)} m  •  Kecepatan v = ${fmt(vSekarang)} m/s`);
}

function gambarGrafikGJB() {
  gambarGrafikSatu($("#cV"), "Grafik Ketinggian y–t (Jatuh Bebas)", "Ketinggian y (m)", "Waktu t (detik)", Te, Y_gjb, "#4a7ec9", true, false, waktu);
  gambarGrafikSatu($("#cX"), "Grafik Kecepatan v–t (v = g·t)", "Kecepatan v (m/s)", "Waktu t (detik)", Te, V_gjb, "#e8b647", false, false, waktu);
}

/* ===== 3. GERAK VERTIKAL KE ATAS (GVA) ===== */
function Y_gva(t) { return Math.max(0, (P.h0 || 0) + P.v0 * t - 0.5 * P.g * t * t); }
function Vy_gva(t) { return P.v0 - P.g * t; }

function gambarSimulasiGVA() {
  const [ctx, w, h] = siapKanvas($("#cJalan"));
  const hMax = (P.h0 || 0) + (P.v0 * P.v0) / (2 * P.g);
  const tJalan = waktu;
  const yCur = Y_gva(tJalan);
  const vyCur = Vy_gva(tJalan);

  const tanahY = h - 28;
  const atasY = 32;
  const toCanvasY = yM => tanahY - (yM / (Math.max(hMax, 1) * 1.15)) * (tanahY - atasY);

  // Latar Langit Berbintang
  const skyGrad = ctx.createLinearGradient(0, 0, 0, tanahY);
  skyGrad.addColorStop(0, "#0c1018");
  skyGrad.addColorStop(1, "#131926");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, tanahY);

  // Bintang Berkelap-kelip Halus di Langit
  ctx.fillStyle = "rgba(200, 225, 255, 0.75)";
  [[w * 0.15, atasY + 15], [w * 0.35, atasY + 30], [w * 0.65, atasY + 10], [w * 0.85, atasY + 25]].forEach(([bx, by]) => {
    ctx.beginPath();
    ctx.arc(bx, by, 1.8, 0, Math.PI * 2);
    ctx.fill();
  });

  // Permukaan Tanah
  ctx.fillStyle = "#182030";
  ctx.fillRect(0, tanahY, w, h - tanahY);
  ctx.fillStyle = "#28354f";
  ctx.fillRect(0, tanahY, w, 4);

  // Landasan Peluncur Roket
  const padX = w * 0.5;
  ctx.fillStyle = "#4a5d7c";
  ctx.beginPath();
  ctx.roundRect(padX - 28, tanahY - 8, 56, 8, 4);
  ctx.fill();

  // Garis Garis Pandu Ketinggian Maksimum (h_maks)
  const pyMax = toCanvasY(hMax);
  ctx.strokeStyle = "#e8b647";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(padX - 90, pyMax);
  ctx.lineTo(padX + 90, pyMax);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "#b58721";
  ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = "right";
  ctx.fillText(`h_maks = ${fmt(hMax)} m`, padX - 98, pyMax + 4);

  // Jejak Vertikal
  const curPy = toCanvasY(yCur);
  ctx.strokeStyle = "rgba(80, 130, 220, 0.35)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(padX, tanahY);
  ctx.lineTo(padX, curPy);
  ctx.stroke();

  // Roket / Proyektil Mini
  ctx.save();
  ctx.translate(padX, curPy);

  // Bodi Roket
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(-7, -14, 14, 24, [8, 8, 2, 2]);
  ctx.fill();

  // Ujung Roket
  ctx.fillStyle = "#e05656";
  ctx.beginPath();
  ctx.moveTo(-7, -14);
  ctx.lineTo(0, -24);
  ctx.lineTo(7, -14);
  ctx.closePath();
  ctx.fill();

  // Sayap Roket
  ctx.fillStyle = "#4a7ec9";
  ctx.beginPath();
  ctx.moveTo(-7, 2);
  ctx.lineTo(-13, 10);
  ctx.lineTo(-7, 10);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(7, 2);
  ctx.lineTo(13, 10);
  ctx.lineTo(7, 10);
  ctx.closePath();
  ctx.fill();

  // Jendela Kaca Roket
  ctx.fillStyle = "#6ec1db";
  ctx.beginPath();
  ctx.arc(0, -4, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Vektor Kecepatan Vertikal
  if (Math.abs(vyCur) > 0.5) {
    const panjang = Math.min(45, Math.abs(vyCur) * 1.5);
    const arah = vyCur > 0 ? -1 : 1; // ke atas jika v > 0, ke bawah jika v < 0
    ctx.strokeStyle = "#e8b647";
    ctx.fillStyle = "#e8b647";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(18, 0);
    ctx.lineTo(18, arah * panjang);
    ctx.stroke();
    // Ujung panah
    ctx.beginPath();
    ctx.moveTo(14, arah * panjang - arah * 6);
    ctx.lineTo(18, arah * panjang);
    ctx.lineTo(22, arah * panjang - arah * 6);
    ctx.fill();
  }
  ctx.restore();

  // Status Fase Gerak
  let statusFase = "Sedang Naik (Diperlambat)";
  if (Math.abs(vyCur) < 0.8) statusFase = "Titik Puncak (v = 0)";
  else if (vyCur < -0.8) statusFase = "Sedang Turun (Dipercepat)";

  // Telemetri HUD
  _gambarKotakHasil(ctx, w, `t = ${fmt(tJalan)} s  •  Tinggi y = ${fmt(yCur)} m  •  vy = ${fmt(vyCur)} m/s  •  ${statusFase}`);
}

function gambarGrafikGVA() {
  gambarGrafikSatu($("#cV"), "Grafik Ketinggian y–t (Parabola Vertikal)", "Ketinggian y (m)", "Waktu t (detik)", Te, Y_gva, "#4a7ec9", true, false, waktu);
  gambarGrafikSatu($("#cX"), "Grafik Kecepatan Vertikal vy–t", "Kecepatan vy (m/s)", "Waktu t (detik)", Te, Vy_gva, "#e8b647", false, false, waktu);
}

/* ===== 4. GERAK PARABOLA (PROJECTILE MOTION) ===== */
function hitungParabola(t) {
  const rad = (P.sudut || 45) * Math.PI / 180;
  const vx0 = P.v0 * Math.cos(rad);
  const vy0 = P.v0 * Math.sin(rad);
  const x = vx0 * t;
  const y = Math.max(0, (P.h0 || 0) + vy0 * t - 0.5 * P.g * t * t);
  const vx = vx0;
  const vy = vy0 - P.g * t;
  const v = Math.sqrt(vx * vx + vy * vy);
  return { x, y, vx, vy, v };
}

function gambarSimulasiParabola() {
  const [ctx, w, h] = siapKanvas($("#cJalan"));
  const rad = (P.sudut || 45) * Math.PI / 180;
  const vx0 = P.v0 * Math.cos(rad);
  const vy0 = P.v0 * Math.sin(rad);
  const hMax = (P.h0 || 0) + (vy0 * vy0) / (2 * P.g);
  const xMax = vx0 * Te;

  const tanahY = h - 28;
  const kiriX = 40;
  const kananX = w - 40;
  const pwSim = kananX - kiriX;
  const toPx = xM => kiriX + (xM / Math.max(xMax, 1)) * pwSim;
  const toPy = yM => tanahY - (yM / (Math.max(hMax, 1) * 1.25)) * (tanahY - 32);

  // Latar Langit
  const skyGrad = ctx.createLinearGradient(0, 0, 0, tanahY);
  skyGrad.addColorStop(0, "#0c1018");
  skyGrad.addColorStop(1, "#131926");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, tanahY);

  // Permukaan Tanah
  ctx.fillStyle = "#182030";
  ctx.fillRect(0, tanahY, w, h - tanahY);
  ctx.fillStyle = "#28354f";
  ctx.fillRect(0, tanahY, w, 4);

  // Gambar Lintasan Parabola Lengkap (Garis Putus-Putus Halus)
  ctx.strokeStyle = "rgba(100, 140, 210, 0.4)";
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  const N_SAMPLE = 80;
  for (let i = 0; i <= N_SAMPLE; i++) {
    const ti = Te * (i / N_SAMPLE);
    const pt = hitungParabola(ti);
    const px = toPx(pt.x), py = toPy(pt.y);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  // Titik Puncak Tertinggi (h_maks)
  const tp = vy0 / P.g;
  const ptPuncak = hitungParabola(tp);
  const pxPuncak = toPx(ptPuncak.x);
  const pyPuncak = toPy(hMax);

  ctx.strokeStyle = "#e8b647";
  ctx.lineWidth = 1.2;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(pxPuncak, tanahY);
  ctx.lineTo(pxPuncak, pyPuncak);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#b58721";
  ctx.font = 'bold 10.5px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = "center";
  ctx.fillText(`h_maks = ${fmt(hMax)} m`, pxPuncak, pyPuncak - 8);

  // Bendera Finish Titik Jatuh Terjauh
  const pxJatuh = toPx(xMax);
  ctx.strokeStyle = "#e05656";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pxJatuh, tanahY);
  ctx.lineTo(pxJatuh, tanahY - 24);
  ctx.lineTo(pxJatuh + 12, tanahY - 18);
  ctx.lineTo(pxJatuh, tanahY - 12);
  ctx.stroke();
  ctx.fillStyle = "#e05656";
  ctx.beginPath();
  ctx.moveTo(pxJatuh, tanahY - 24);
  ctx.lineTo(pxJatuh + 12, tanahY - 18);
  ctx.lineTo(pxJatuh, tanahY - 12);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#8b93a8";
  ctx.font = '10.5px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = "center";
  ctx.fillText(`x_maks = ${fmt(xMax)} m`, pxJatuh, tanahY + 18);

  // Meriam Peluncur di Kiri
  const meriamX = toPx(0);
  const meriamY = toPy(P.h0 || 0);

  ctx.save();
  ctx.translate(meriamX, meriamY);
  ctx.rotate(-rad);
  ctx.fillStyle = "#3c4d6b";
  ctx.beginPath();
  ctx.roundRect(-4, -6, 26, 12, 3);
  ctx.fill();
  ctx.restore();

  // Roda Dudukan Meriam
  ctx.fillStyle = "#657d9e";
  ctx.beginPath();
  ctx.arc(meriamX, meriamY, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2c3b54";
  ctx.beginPath();
  ctx.arc(meriamX, meriamY, 3, 0, Math.PI * 2);
  ctx.fill();

  // Posisi Proyektil Saat Ini
  const pCur = hitungParabola(waktu);
  const cx = toPx(pCur.x);
  const cy = toPy(pCur.y);

  // Jejak Bola Melayang
  ctx.strokeStyle = "rgba(75, 125, 220, 0.55)";
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) {
    const ti = waktu * (i / 40);
    const pt = hitungParabola(ti);
    const px = toPx(pt.x), py = toPy(pt.y);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  // Bola Proyektil Meriam
  ctx.save();
  ctx.translate(cx, cy);

  const gradBola = ctx.createRadialGradient(-2, -2, 1, 0, 0, 9);
  gradBola.addColorStop(0, "#ffe082");
  gradBola.addColorStop(0.5, "#4a7ec9");
  gradBola.addColorStop(1, "#233d6b");
  ctx.fillStyle = gradBola;
  ctx.beginPath();
  ctx.arc(0, 0, 8, 0, Math.PI * 2);
  ctx.fill();

  // Vektor Kecepatan (vx, vy, v)
  const skalaV = 1.2;
  // Vektor vx (cyan)
  ctx.strokeStyle = "#26a69a";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(pCur.vx * skalaV, 0);
  ctx.stroke();

  // Vektor vy (kuning)
  ctx.strokeStyle = "#e8b647";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -pCur.vy * skalaV);
  ctx.stroke();

  // Vektor Resultan v (biru)
  ctx.strokeStyle = "#3f51b5";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(pCur.vx * skalaV, -pCur.vy * skalaV);
  ctx.stroke();

  ctx.restore();

  // Telemetri HUD
  ctx.fillStyle = "#e8ecf4";
  ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(`t = ${fmt(waktu)} s  •  (x, y) = (${fmt(pCur.x)}, ${fmt(pCur.y)}) m  •  v = ${fmt(pCur.v)} m/s`, w / 2, 20);
}

function gambarGrafikParabola() {
  const rad = (P.sudut || 45) * Math.PI / 180;
  const vx0 = P.v0 * Math.cos(rad);
  const xMax = vx0 * Te;

  // Grafik 1: Lintasan Ketinggian y terhadap Jarak Horizontal x
  const fY_dariX = xM => {
    const tX = xM / (vx0 || 1);
    return hitungParabola(tX).y;
  };
  const curX = hitungParabola(waktu).x;
  gambarGrafikSatu($("#cV"), "Grafik Lintasan Nyata y–x (Ketinggian vs Jarak)", "Ketinggian y (m)", "Jarak x (meter)", xMax, fY_dariX, "#4a7ec9", true, false, curX);

  // Grafik 2: Kecepatan Vertikal vy terhadap Waktu t
  const fVy_dariT = tM => hitungParabola(tM).vy;
  gambarGrafikSatu($("#cX"), "Grafik Kecepatan Vertikal vy–t", "Kecepatan vy (m/s)", "Waktu t (detik)", Te, fVy_dariT, "#e8b647", false, false, waktu);
}

/* ---------- Observasi Resize Window (Debounced & Ringan) ---------- */
let resizeRaf = 0;
window.addEventListener("resize", () => {
  cancelAnimationFrame(resizeRaf);
  resizeRaf = requestAnimationFrame(() => {
    if ($("#gerak") && !$("#gerak").hidden) {
      gambarSemua();
    }
    if ($("#dinamika") && !$("#dinamika").hidden) {
      gambarSemuaDinamika();
    }
    if ($("#optik") && !$("#optik").hidden && typeof hitungDanGambarOptik === "function") {
      hitungDanGambarOptik(oSubAktif);
    }
    if ($("#listrik") && !$("#listrik").hidden && typeof hitungDanGambarListrik === "function") {
      hitungDanGambarListrik(lSubAktif);
    }
    if ($("#fluida") && !$("#fluida").hidden && typeof hitungDanGambarFluida === "function") {
      hitungDanGambarFluida(flSubAktif);
    }
    if ($("#tegar") && !$("#tegar").hidden && typeof hitungDanGambarTegar === "function") {
      hitungDanGambarTegar(tgSubAktif);
    }
    if ($("#gelombang") && !$("#gelombang").hidden && typeof hitungDanGambarGelombang === "function") {
      hitungDanGambarGelombang(glSubAktif);
    }
    if ($("#usaha") && !$("#usaha").hidden && typeof hitungDanGambarUsaha === "function") {
      hitungDanGambarUsaha(usSubAktif);
    }
  });
}, { passive: true });

/* ---------- Pengatur Loop Animasi Kinematika ---------- */
function stopAnimasi() {
  cancelAnimationFrame(animId);
  animId = 0;
  $("#putar").textContent = "Putar animasi";
}

function loopAnimasi(ts) {
  const speed = +($("#kec").value || 1);
  const dt = (ts - lastTimestamp) / 1000;
  lastTimestamp = ts;

  waktu = Math.min(Te, waktu + dt * speed);
  gambarSemua();

  if (waktu >= Te) {
    stopAnimasi();
  } else {
    animId = requestAnimationFrame(loopAnimasi);
  }
}

$("#putar").onclick = () => {
  if (animId) return stopAnimasi();
  if (waktu >= Te) waktu = 0;
  lastTimestamp = performance.now();
  animId = requestAnimationFrame(loopAnimasi);
  $("#putar").textContent = "Jeda";
};

$("#awal").onclick = () => {
  stopAnimasi();
  waktu = 0;
  gambarSemua();
};

addEventListener("keydown", e => {
  if (e.code === "Space" && !/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(document.activeElement.tagName)) {
    if (!$("#gerak").hidden) {
      e.preventDefault();
      $("#putar").click();
    } else if (!$("#dinamika").hidden) {
      e.preventDefault();
      $("#dPutar").click();
    }
  }
});

/* ==========================================================================
   ======================= MODUL DINAMIKA GERAK =============================
   ========================================================================== */

const SUB_BAB_DINAMIKA = {
  newton1: {
    nama: "Hukum I Newton (Inersia / Kelembaman)",
    deskripsi: "Benda yang diam akan tetap diam, dan benda yang bergerak lurus beraturan akan tetap bergerak jika resultan gaya sama dengan nol.",
    rumus: "ΣF = 0   |   a = 0   |   v = konstan",
    spek: [
      { k: "v0", label: "Kecepatan awal (v₀)", sat: "m/s", min: 0, max: 20, awal: 5, step: 0.5, ket: "Kecepatan awal (0 = diam, > 0 = bergerak GLB)." },
      { k: "m", label: "Massa benda (m)", sat: "kg", min: 1, max: 20, awal: 5, step: 0.5, ket: "Ukuran kelembaman benda mempertahankan keadaannya." },
      { k: "T", label: "Lama pengamatan (t)", sat: "detik", min: 1, max: 15, awal: 6, step: 0.5, ket: "Rentang waktu pengamatan gerak inersia." }
    ],
    materi: `
      <h2>Hukum I Newton: Hukum Kelembaman (Inersia)</h2>
      <p>Hukum I Newton menyatakan bahwa suatu benda akan mempertahankan keadaan aslinya: jika mula-mula diam ia akan <b>tetap diam</b>; dan jika sedang bergerak lurus beraturan (GLB) ia akan <b>tetap bergerak lurus dengan kelajuan tetap</b>, selama tidak ada resultan gaya luar yang mempengaruhinya.</p>
      <h3>Arti Simbol</h3>
      <ul>
        <li><b>ΣF</b>: Resultan gaya total yang bekerja pada benda (Newton, N)</li>
        <li><b>m</b>: Massa inersia benda (kg)</li>
        <li><b>a</b>: Percepatan benda (m/s²), bernilai nol saat ΣF = 0</li>
        <li><b>v₀</b>: Kecepatan awal benda (m/s)</li>
        <li><b>x</b>: Posisi / perpindahan benda (m)</li>
      </ul>
      <h3>Rumus Utama</h3>
      <div class="rumus-box">ΣF = 0<small>Syarat utama keseimbangan translasi dan kelembaman.</small></div>
      <div class="rumus-box">a = 0<small>Tidak ada percepatan sama sekali.</small></div>
      <div class="rumus-box">v = v₀ = konstan<small>Kecepatan tidak berubah terhadap waktu.</small></div>
      <div class="rumus-box">x = v₀·t<small>Posisi bertambah linear jika benda bergerak GLB.</small></div>
      <h3>Cara Membaca Grafik</h3>
      <ul>
        <li><b>Grafik x–t</b>: Garis lurus linier dengan gradien kelajuan v₀. Jika v₀ = 0, garis mendatar di posisi 0 m.</li>
        <li><b>Grafik ΣF–t</b>: Garis horizontal tepat di nilai 0 N sepanjang waktu pengamatan.</li>
      </ul>
      <h3>Eksperimen yang Bisa Dicoba</h3>
      <ul>
        <li>Setel <b>v₀ = 0</b>: Benda tetap diam sempurna di posisinya (kelembaman benda diam).</li>
        <li>Ubah <b>v₀ = 15 m/s</b>: Benda meluncur mulus tanpa perubahan laju sama sekali karena resultan gaya seimbang.</li>
      </ul>
    `
  },
  newton2: {
    nama: "Hukum II Newton (F = m·a)",
    deskripsi: "Percepatan yang dialami suatu benda berbanding lurus dengan resultan gaya yang bekerja dan berbanding terbalik dengan massanya.",
    rumus: "F = m·a   |   a = F / m   |   v = a·t",
    spek: [
      { k: "F", label: "Gaya tarik / dorong (F)", sat: "N", min: 0, max: 60, awal: 25, step: 1, ket: "Besar gaya luar konstan yang menarik balok." },
      { k: "m", label: "Massa benda (m)", sat: "kg", min: 1, max: 20, awal: 5, step: 0.5, ket: "Massa inersia balok yang ditarik gaya." },
      { k: "T", label: "Lama pengamatan (t)", sat: "detik", min: 1, max: 15, awal: 6, step: 0.5, ket: "Durasi pengamatan percepatan gerak benda." }
    ],
    materi: `
      <h2>Hukum II Newton: Dinamika Gerak Translasi</h2>
      <p>Hukum II Newton menjelaskan hubungan mendasar antara gaya, massa, dan percepatan. Gaya luar tak-seimbang akan menghasilkan percepatan pada benda ke arah yang sama dengan arah gaya tersebut. Semakin besar gayanya, semakin besar percepatannya; tetapi semakin besar massanya, semakin kecil percepatannya.</p>
      <h3>Arti Simbol</h3>
      <ul>
        <li><b>F</b>: Gaya konstan yang bekerja searah gerak (Newton, N)</li>
        <li><b>m</b>: Massa benda (kg)</li>
        <li><b>a</b>: Percepatan gerak benda (m/s²)</li>
        <li><b>v</b>: Kecepatan sesaat pada detik ke-t (m/s)</li>
        <li><b>x</b>: Jarak tempuh benda dari posisi diam (m)</li>
      </ul>
      <h3>Rumus Utama</h3>
      <div class="rumus-box">F = m·a<small>Persamaan dasar mekanika klasik dinamika Newton.</small></div>
      <div class="rumus-box">a = F / m<small>Percepatan sebanding dengan gaya dan berbanding terbalik dengan massa.</small></div>
      <div class="rumus-box">v(t) = a·t<small>Kecepatan bertambah linear dari keadaan diam.</small></div>
      <div class="rumus-box">x(t) = ½·a·t²<small>Jarak tempuh bertambah kuadratik membentuk kurva parabola.</small></div>
      <h3>Cara Membaca Grafik</h3>
      <ul>
        <li><b>Grafik v–t</b>: Garis lurus menanjak. Kemiringan garis (gradien) menunjukkan nilai percepatan a = F/m.</li>
        <li><b>Grafik x–t</b>: Kurva parabola melengkung ke atas karena percepatan tetap membuat pertambahan jarak semakin cepat.</li>
      </ul>
      <h3>Eksperimen yang Bisa Dicoba</h3>
      <ul>
        <li>Pertahankan gaya <b>F = 30 N</b>, lalu naikkan massa <b>m</b> dari 2 kg menjadi 10 kg. Amati bagaimana percepatan dan kemiringan grafik v–t mengecil secara drastis!</li>
        <li>Setel gaya <b>F = 0 N</b>: Percepatan menjadi 0 m/s², dan benda tetap diam (kembali ke kasus Hukum I Newton).</li>
      </ul>
    `
  },
  newton3: {
    nama: "Hukum III Newton (Aksi-Reaksi)",
    deskripsi: "Setiap ada gaya aksi, akan selalu timbul gaya reaksi yang sama besar, berlawanan arah, dan bekerja pada dua benda yang berbeda.",
    rumus: "F_aksi = −F_reaksi   |   |F_aksi| = |F_reaksi|",
    spek: [
      { k: "F", label: "Besar gaya dorong (F)", sat: "N", min: 5, max: 100, awal: 30, step: 5, ket: "Besar gaya aksi dan reaksi yang berlawanan arah." },
      { k: "m1", label: "Massa orang / pendorong (m₁)", sat: "kg", min: 20, max: 100, awal: 50, step: 5, ket: "Massa tubuh orang beroda yang mendorong dinding." },
      { k: "T", label: "Lama pengamatan (t)", sat: "detik", min: 1, max: 10, awal: 5, step: 0.5, ket: "Durasi waktu dorongan dan luncuran mundur orang bersepatu roda." }
    ],
    materi: `
      <h2>Hukum III Newton: Hukum Pasangan Aksi dan Reaksi</h2>
      <p>Gaya tidak pernah muncul sendirian di alam semesta. Jika benda A memberikan gaya aksi kepada benda B, maka benda B secara serentak memberikan gaya reaksi kepada benda A. Kedua gaya ini memiliki besar yang persis sama, berlawanan arah, segaris, tetapi <b>bekerja pada dua benda yang berbeda</b> sehingga tidak saling meniadakan.</p>
      <h3>Arti Simbol</h3>
      <ul>
        <li><b>F_aksi</b>: Gaya yang diberikan tangan pendorong ke dinding (+F ke kanan)</li>
        <li><b>F_reaksi</b>: Gaya dorong balik dari dinding ke tubuh pendorong (−F ke kiri)</li>
        <li><b>m₁</b>: Massa orang / benda yang mendorong (kg)</li>
        <li><b>a₁</b>: Percepatan gerak balik pada orang (m/s²)</li>
      </ul>
      <h3>Rumus Utama</h3>
      <div class="rumus-box">F_aksi = −F_reaksi<small>Besar gaya sama, tetapi arah vektornya berlawanan tanda.</small></div>
      <div class="rumus-box">|F_aksi| = |F_reaksi| = F<small>Nilai mutlak kedua gaya selalu identik.</small></div>
      <div class="rumus-box">a₁ = F / m₁<small>Percepatan luncuran balik orang bersepatu roda.</small></div>
      <div class="rumus-box">v = a₁ · t = (F / m₁) · t<small>Kecepatan luncuran mundur orang bersepatu roda pada waktu t.</small></div>
      <div class="rumus-box">x = ½ · a₁ · t² = ½ · (F / m₁) · t²<small>Jarak tempuh luncuran mundur dari dinding.</small></div>
      <h3>Cara Membaca Grafik</h3>
      <ul>
        <li><b>Grafik F_aksi–t</b>: Garis horizontal positif pada nilai +F (gaya dorong ke arah dinding).</li>
        <li><b>Grafik F_reaksi–t</b>: Garis horizontal negatif pada nilai −F, simetris sempurna terhadap sumbu nol.</li>
      </ul>
      <h3>Eksperimen yang Bisa Dicoba</h3>
      <ul>
        <li>Tingkatkan gaya dorong <b>F</b>: Perhatikan bahwa gaya aksi dan reaksi membesar bersamaan dengan nilai yang sama persis!</li>
        <li>Ubah massa <b>m₁</b>: Meskipun gaya reaksi tetap −F, orang dengan massa lebih kecil akan terpental mundur lebih cepat.</li>
      </ul>
    `
  },
  bidang_miring: {
    nama: "Bidang Miring (Dengan Gesekan)",
    deskripsi: "Analisis gerak benda menuruni lereng dengan penguraian komponen berat (mg·sin θ dan mg·cos θ) serta gaya gesekan kinetik.",
    rumus: "N = mg·cos θ   |   f = µ·N   |   a = g·(sin θ − µ·cos θ)",
    spek: [
      { k: "m", label: "Massa balok (m)", sat: "kg", min: 1, max: 20, awal: 4, step: 0.5, ket: "Massa benda yang meluncur menuruni lereng." },
      { k: "sudut", label: "Sudut kemiringan (θ)", sat: "°", min: 10, max: 75, awal: 30, step: 1, ket: "Sudut kemiringan lereng terhadap lantai mendatar." },
      { k: "mu", label: "Koefisien gesek kinetik (µ)", sat: "", min: 0, max: 0.6, awal: 0.15, step: 0.05, ket: "Tingkat kekasaran permukaan bidang (0 = licin sempurna)." },
      { k: "L", label: "Panjang lintasan (L)", sat: "m", min: 5, max: 30, awal: 15, step: 1, ket: "Jarak luncur dari puncak ke dasar lereng." }
    ],
    materi: `
      <h2>Dinamika Bidang Miring</h2>
      <p>Pada bidang miring, gaya gravitasi (berat W = mg) tidak sejajar dengan permukaan bidang. Oleh karena itu, gaya berat diuraikan menjadi dua komponen yang saling tegak lurus:</p>
      <ul>
        <li><b>Komponen Sejajar Bidang (Wx = mg·sin θ)</b>: Menarik balok ke bawah menuruni lereng.</li>
        <li><b>Komponen Tegak Lurus Bidang (Wy = mg·cos θ)</b>: Menekan permukaan lereng, diseimbangkan oleh gaya normal N.</li>
        <li><b>Gaya Gesek Kinetik (f = µ·N)</b>: Menahan gerak balok ke arah atas lereng.</li>
      </ul>
      <h3>Arti Simbol</h3>
      <ul>
        <li><b>θ</b>: Sudut kemiringan bidang terhadap bidang horizontal (derajat)</li>
        <li><b>N = mg·cos θ</b>: Gaya normal tegak lurus lereng (N)</li>
        <li><b>f = µ·N</b>: Gaya gesek kinetik (N)</li>
        <li><b>a</b>: Percepatan balok menuruni lereng (m/s²)</li>
        <li><b>L</b>: Panjang lintasan bidang miring (m)</li>
      </ul>
      <h3>Rumus Utama</h3>
      <div class="rumus-box">N = m·g·cos θ<small>Gaya normal yang menopang balok pada lereng.</small></div>
      <div class="rumus-box">f = µ·N = µ·m·g·cos θ<small>Gaya gesek kinetik yang melawan luncuran.</small></div>
      <div class="rumus-box">a = g·(sin θ − µ·cos θ)<small>Percepatan luncuran (bernilai 0 jika sin θ ≤ µ·cos θ).</small></div>
      <div class="rumus-box">t_dasar = √(2·L / a)<small>Waktu untuk mencapai dasar bidang miring.</small></div>
      <h3>Cara Membaca Grafik</h3>
      <ul>
        <li><b>Grafik v–t</b>: Kecepatan linear naik seiring waktu meluncur dengan kemiringan a.</li>
        <li><b>Grafik x–t</b>: Jarak tempuh sepanjang lereng bertambah kuadratik hingga mencapai panjang L.</li>
      </ul>
      <h3>Eksperimen yang Bisa Dicoba</h3>
      <ul>
        <li>Perbesar koefisien gesek <b>µ</b> hingga tan θ &lt; µ: Balok tidak akan meluncur (percepatan a = 0)!</li>
        <li>Tingkatkan sudut kemiringan <b>θ</b>: Percepatan bertambah drastis karena komponen penarik mg·sin θ semakin dominan.</li>
      </ul>
    `
  },
  tali: {
    nama: "Sistem Dua Benda Terhubung Tali",
    deskripsi: "Dua benda bermassa m₁ dan m₂ di atas lantai datar dihubungkan oleh seutas tali dan ditarik gaya luar F.",
    rumus: "a = F / (m₁ + m₂)   |   T = m₁·a = m₁·F / (m₁ + m₂)",
    spek: [
      { k: "m1", label: "Massa balok belakang (m₁)", sat: "kg", min: 1, max: 20, awal: 4, step: 0.5, ket: "Massa balok 1 di belakang yang ditarik tali." },
      { k: "m2", label: "Massa balok depan (m₂)", sat: "kg", min: 1, max: 20, awal: 6, step: 0.5, ket: "Massa balok 2 di depan yang ditarik langsung oleh gaya F." },
      { k: "F", label: "Gaya tarik utama (F)", sat: "N", min: 5, max: 80, awal: 30, step: 1, ket: "Gaya tarik luar horizontal." },
      { k: "T", label: "Lama pengamatan (t)", sat: "detik", min: 1, max: 10, awal: 5, step: 0.5, ket: "Durasi pengamatan gerakan sistem balok." }
    ],
    materi: `
      <h2>Sistem Benda Terhubung Tali di Lantai Datar</h2>
      <p>Ketika dua balok terhubung tali ditarik gaya horizontal pada permukaan licin, kedua balok bergerak bersama-sama dengan <b>percepatan yang sama</b>. Gaya luar F harus menggerakkan kedua massa gabungan (m₁ + m₂). Tali di antara kedua balok mengalami gaya tegang (T) yang menarik balok belakang dan menahan balok depan.</p>
      <h3>Arti Simbol</h3>
      <ul>
        <li><b>m₁</b>: Massa balok belakang (kg)</li>
        <li><b>m₂</b>: Massa balok depan yang ditarik langsung oleh gaya F (kg)</li>
        <li><b>F</b>: Gaya tarik luar horizontal (N)</li>
        <li><b>T</b>: Tegangan pada tali penghubung (N)</li>
        <li><b>a</b>: Percepatan bersama sistem kedua balok (m/s²)</li>
      </ul>
      <h3>Rumus Utama</h3>
      <div class="rumus-box">F = (m₁ + m₂)·a<small>Persamaan gerak sistem total kedua balok.</small></div>
      <div class="rumus-box">a = F / (m₁ + m₂)<small>Percepatan gerak bersama kedua balok.</small></div>
      <div class="rumus-box">T = m₁·a = m₁·F / (m₁ + m₂)<small>Tegangan tali penghubung (selalu T &lt; F).</small></div>
      <h3>Cara Membaca Grafik</h3>
      <ul>
        <li><b>Grafik a–F</b>: Hubungan linier antara percepatan dan gaya luar; kemiringan grafiknya adalah 1/(m₁+m₂).</li>
        <li><b>Grafik T–F</b>: Hubungan linier antara tegangan tali dan gaya luar; kemiringannya adalah m₁/(m₁+m₂).</li>
      </ul>
      <h3>Eksperimen yang Bisa Dicoba</h3>
      <ul>
        <li>Tukar nilai <b>m₁</b> dan <b>m₂</b>: Amati bagaimana percepatan tetap sama, tetapi tegangan tali T berubah karena T bergantung pada massa balok di belakang tali!</li>
        <li>Jika <b>m₁</b> jauh lebih kecil dari <b>m₂</b>, tegangan tali T menjadi sangat kecil dibanding gaya utama F.</li>
      </ul>
    `
  },
  katrol: {
    nama: "Katrol Tanpa Massa (Pesawat Atwood)",
    deskripsi: "Dua beban digantungkan pada kedua ujung tali tak bermassa yang melewati katrol licin tetap.",
    rumus: "a = |m₁ − m₂|·g / (m₁ + m₂)   |   T = 2·m₁·m₂·g / (m₁ + m₂)",
    spek: [
      { k: "m1", label: "Massa beban kiri (m₁)", sat: "kg", min: 1, max: 15, awal: 6, step: 0.5, ket: "Massa beban di sisi kiri katrol." },
      { k: "m2", label: "Massa beban kanan (m₂)", sat: "kg", min: 1, max: 15, awal: 4, step: 0.5, ket: "Massa beban di sisi kanan katrol." },
      { k: "h", label: "Ketinggian lintasan (h)", sat: "m", min: 2, max: 15, awal: 8, step: 0.5, ket: "Jarak vertikal perpindahan beban." },
      { k: "g", label: "Percepatan gravitasi (g)", sat: "m/s²", min: 5, max: 20, awal: 9.8, step: 0.1, ket: "Kuat medan gravitasi di sekitar katrol." }
    ],
    materi: `
      <h2>Pesawat Atwood: Sistem Katrol Sederhana</h2>
      <p>Pesawat Atwood adalah alat klasik yang ditemukan oleh George Atwood pada tahun 1784 untuk memverifikasi hukum-hukum mekanika Newton dengan percepatan konstan yang dapat diatur kecil. Gaya penggerak berasal dari <b>selisih berat kedua beban</b>, sedangkan massa yang dipercepat adalah <b>jumlah massa kedua beban</b>.</p>
      <h3>Arti Simbol</h3>
      <ul>
        <li><b>m₁</b>: Massa beban kiri (kg)</li>
        <li><b>m₂</b>: Massa beban kanan (kg)</li>
        <li><b>g</b>: Percepatan gravitasi bumi (m/s²)</li>
        <li><b>a</b>: Percepatan translasi kedua beban (m/s²)</li>
        <li><b>T</b>: Tegangan tali yang menggantungkan kedua beban (N)</li>
      </ul>
      <h3>Rumus Utama</h3>
      <div class="rumus-box">a = |m₁ − m₂|·g / (m₁ + m₂)<small>Percepatan gerak bergantung pada rasio selisih massa terhadap total massa.</small></div>
      <div class="rumus-box">T = (2·m₁·m₂·g) / (m₁ + m₂)<small>Tegangan tali di kedua sisi katrol licin tak bermassa.</small></div>
      <div class="rumus-box">t_tempuh = √(2·h / a)<small>Waktu yang dibutuhkan beban untuk menempuh jarak vertikal h.</small></div>
      <h3>Cara Membaca Grafik</h3>
      <ul>
        <li><b>Grafik a–m₁ (Percepatan vs Massa m₁)</b>: Menunjukkan kurva non-linier di mana percepatan bernilai nol saat m₁ = m₂, lalu meningkat menuju g saat m₁ jauh melampaui m₂.</li>
        <li><b>Grafik T–m₁ (Tegangan vs Massa m₁)</b>: Menampilkan peningkatan tegangan tali yang mendekati batas asimtotik 2·m₂·g.</li>
      </ul>
      <h3>Eksperimen yang Bisa Dicoba</h3>
      <ul>
        <li>Setel <b>m₁ = m₂ = 5 kg</b>: Percepatan langsung menjadi 0 m/s², kedua beban berada dalam keseimbangan statis sempurna.</li>
        <li>Buat selisih sangat kecil, misal <b>m₁ = 5,1 kg</b> dan <b>m₂ = 5,0 kg</b>: Percepatan menjadi sangat lambat (a ≈ 0,098 m/s²), memungkinkan pengamatan gerakan yang sangat lambat dan terukur teliti.</li>
      </ul>
    `
  },
  lenting_sempurna: {
    nama: "Tumbukan Lenting Sempurna (e = 1)",
    deskripsi: "Tumbukan di mana momentum total dan energi kinetik total keduanya kekal sempurna tanpa ada energi yang hilang.",
    rumus: "m₁·v₁ + m₂·v₂ = m₁·v₁′ + m₂·v₂′   |   e = 1",
    spek: [
      { k: "m1", label: "Massa bola 1 (m₁)", sat: "kg", min: 1, max: 10, awal: 2, step: 0.5, ket: "Massa bola 1 di sebelah kiri." },
      { k: "v1", label: "Kecepatan awal bola 1 (v₁)", sat: "m/s", min: -10, max: 15, awal: 6, step: 0.5, ket: "Kecepatan awal bola 1 sebelum tumbukan." },
      { k: "m2", label: "Massa bola 2 (m₂)", sat: "kg", min: 1, max: 10, awal: 3, step: 0.5, ket: "Massa bola 2 di sebelah kanan." },
      { k: "v2", label: "Kecepatan awal bola 2 (v₂)", sat: "m/s", min: -15, max: 10, awal: -4, step: 0.5, ket: "Kecepatan awal bola 2 (negatif = bergerak ke kiri)." }
    ],
    materi: `
      <h2>Tumbukan Lenting Sempurna (Elastis Sempurna)</h2>
      <p>Pada tumbukan lenting sempurna, partikel bertabrakan tanpa mengalami deformasi permanen dan tanpa menghasilkan panas atau gelombang bunyi yang menyerap energi mekanik. Oleh karena itu, berlaku dua hukum kekekalan sekaligus: <b>Hukum Kekekalan Momentum</b> dan <b>Hukum Kekekalan Energi Kinetik</b>. Nilai koefisien restitusi e = 1.</p>
      <h3>Arti Simbol</h3>
      <ul>
        <li><b>m₁, m₂</b>: Massa masing-masing bola (kg)</li>
        <li><b>v₁, v₂</b>: Kecepatan masing-masing bola sebelum tumbukan (m/s)</li>
        <li><b>v₁′, v₂′</b>: Kecepatan masing-masing bola setelah tumbukan (m/s)</li>
        <li><b>P_total</b>: Momentum total sistem kedua bola (kg·m/s)</li>
        <li><b>EK_total</b>: Energi kinetik total sistem (Joule)</li>
        <li><b>e = 1</b>: Koefisien kelentingan restitusi maksimum</li>
      </ul>
      <h3>Rumus Utama</h3>
      <div class="rumus-box">m₁·v₁ + m₂·v₂ = m₁·v₁′ + m₂·v₂′<small>Hukum kekekalan momentum total sistem.</small></div>
      <div class="rumus-box">½·m₁·v₁² + ½·m₂·v₂² = ½·m₁·v₁′² + ½·m₂·v₂′²<small>Hukum kekekalan energi kinetik total sistem.</small></div>
      <div class="rumus-box">v₁′ = ((m₁ − m₂)·v₁ + 2·m₂·v₂) / (m₁ + m₂)<small>Kecepatan akhir bola 1 setelah tabrakan.</small></div>
      <div class="rumus-box">v₂′ = ((m₂ − m₁)·v₂ + 2·m₁·v₁) / (m₁ + m₂)<small>Kecepatan akhir bola 2 setelah tabrakan.</small></div>
      <h3>Cara Membaca Grafik</h3>
      <ul>
        <li><b>Grafik Momentum Total–t</b>: Garis lurus horizontal datar konstan sebelum dan sesudah tumbukan, membuktikan kekekalan momentum secara sempurna.</li>
        <li><b>Grafik Energi Kinetik–t</b>: Garis lurus horizontal datar konstan, membuktikan tidak ada energi yang hilang selama proses benturan elastis.</li>
      </ul>
      <h3>Eksperimen yang Bisa Dicoba</h3>
      <ul>
        <li>Setel massa sama <b>m₁ = m₂ = 2 kg</b> dan <b>v₂ = 0</b>: Saat bola 1 menabrak bola 2 yang diam, bola 1 langsung berhenti total (v₁′ = 0) dan bola 2 melesat dengan kecepatan penuh v₂′ = v₁! Ini adalah prinsip ayunan pendulum Newton!</li>
      </ul>
    `
  },
  lenting_sebagian: {
    nama: "Tumbukan Lenting Sebagian (0 < e < 1)",
    deskripsi: "Momentum total tetap kekal, namun sebagian energi kinetik berkurang dan terdisipasi menjadi panas, suara, atau deformasi bentuk.",
    rumus: "e = −(v₂′ − v₁′) / (v₂ − v₁)   |   0 < e < 1",
    spek: [
      { k: "m1", label: "Massa bola 1 (m₁)", sat: "kg", min: 1, max: 10, awal: 2, step: 0.5, ket: "Massa bola 1 di sebelah kiri." },
      { k: "v1", label: "Kecepatan awal bola 1 (v₁)", sat: "m/s", min: 1, max: 15, awal: 6, step: 0.5, ket: "Kecepatan awal bola 1 mendekati bola 2." },
      { k: "m2", label: "Massa bola 2 (m₂)", sat: "kg", min: 1, max: 10, awal: 3, step: 0.5, ket: "Massa bola 2 di sebelah kanan." },
      { k: "v2", label: "Kecepatan awal bola 2 (v₂)", sat: "m/s", min: -10, max: 5, awal: -2, step: 0.5, ket: "Kecepatan awal bola 2 sebelum bertumbukan." },
      { k: "e", label: "Koefisien restitusi (e)", sat: "", min: 0.1, max: 0.9, awal: 0.6, step: 0.05, ket: "Derajat elastisitas pantulan (0 < e < 1)." }
    ],
    materi: `
      <h2>Tumbukan Lenting Sebagian</h2>
      <p>Mayoritas benturan yang kita temukan dalam kehidupan sehari-hari (seperti bola tenis memantul di lapangan atau dua kendaraan bertabrakan) merupakan tumbukan lenting sebagian. <b>Momentum total sistem tetap kekal</b>, namun energi kinetik total berkurang (<b>EK_akhir &lt; EK_awal</b>) karena sebagian energi mekanik diubah menjadi kalor gesekan molekul dan bunyi debuman.</p>
      <h3>Arti Simbol</h3>
      <ul>
        <li><b>e</b>: Koefisien restitusi kelentingan (0 &lt; e &lt; 1)</li>
        <li><b>v₂′ − v₁′</b>: Kecepatan relatif kedua bola sesudah tumbukan</li>
        <li><b>v₂ − v₁</b>: Kecepatan relatif kedua bola sebelum tumbukan</li>
        <li><b>ΔEK = EK_awal − EK_akhir</b>: Energi kinetik yang hilang / terdisipasi (Joule)</li>
      </ul>
      <h3>Rumus Utama</h3>
      <div class="rumus-box">e = −(v₂′ − v₁′) / (v₂ − v₁)<small>Definisi koefisien kelentingan restitusi Newton.</small></div>
      <div class="rumus-box">v₁′ = (m₁·v₁ + m₂·v₂ − m₂·e·(v₁ − v₂)) / (m₁ + m₂)<small>Kecepatan bola 1 setelah lenting sebagian.</small></div>
      <div class="rumus-box">v₂′ = (m₁·v₁ + m₂·v₂ + m₁·e·(v₁ − v₂)) / (m₁ + m₂)<small>Kecepatan bola 2 setelah lenting sebagian.</small></div>
      <div class="rumus-box">ΔEK = EK_awal − EK_akhir > 0<small>Besar energi mekanik yang diserap menjadi panas atau bunyi.</small></div>
      <h3>Cara Membaca Grafik</h3>
      <ul>
        <li><b>Grafik v₁′ vs e</b>: Menampilkan bagaimana kecepatan pantulan bola 1 berubah terhadap variasi nilai kelentingan e. Titik kuning menandai nilai e saat ini.</li>
        <li><b>Grafik v₂′ vs e</b>: Menampilkan bagaimana kecepatan pantulan bola 2 meningkat linear seiring pertambahan nilai koefisien kelentingan e.</li>
      </ul>
      <h3>Eksperimen yang Bisa Dicoba</h3>
      <ul>
        <li>Geser slider <b>e</b> mendekati 0,9: Pantulan kedua bola menjadi sangat lincah mirip bola elastis.</li>
        <li>Geser slider <b>e</b> mendekati 0,1: Pantulan sangat lambat dan sebagian besar energi kinetik hilang menjadi panas.</li>
      </ul>
    `
  },
  tidak_lenting: {
    nama: "Tumbukan Tidak Lenting Sama Sekali (e = 0)",
    deskripsi: "Kedua benda menempel dan bergerak bersama dengan kecepatan sama setelah tumbukan, dengan pengurangan energi kinetik maksimum.",
    rumus: "v′ = (m₁·v₁ + m₂·v₂) / (m₁ + m₂)   |   e = 0",
    spek: [
      { k: "m1", label: "Massa benda 1 (m₁)", sat: "kg", min: 1, max: 10, awal: 3, step: 0.5, ket: "Massa benda 1 pembawa momentum awal." },
      { k: "v1", label: "Kecepatan awal benda 1 (v₁)", sat: "m/s", min: 1, max: 15, awal: 8, step: 0.5, ket: "Kecepatan mula-mula benda 1 sebelum menabrak." },
      { k: "m2", label: "Massa benda 2 (m₂)", sat: "kg", min: 1, max: 10, awal: 5, step: 0.5, ket: "Massa benda 2 sasaran tumbukan." },
      { k: "v2", label: "Kecepatan awal benda 2 (v₂)", sat: "m/s", min: -10, max: 5, awal: -2, step: 0.5, ket: "Kecepatan awal benda 2 (negatif = mendekat dari kanan)." }
    ],
    materi: `
      <h2>Tumbukan Tidak Lenting Sama Sekali (Inelastis Sempurna)</h2>
      <p>Pada tumbukan tidak lenting sama sekali, kedua benda yang bertabrakan akan <b>menyatu (melekat)</b> dan bergerak bersama-sama dengan kecepatan gabungan yang identik (<b>v₁′ = v₂′ = v′</b>). Nilai koefisien restitusi e = 0. Meskipun energi kinetik yang hilang mencapai nilai maksimum, hukum kekekalan momentum tetap terpenuhi secara mutlak.</p>
      <h3>Arti Simbol</h3>
      <ul>
        <li><b>m₁, m₂</b>: Massa kedua benda sebelum bergabung (kg)</li>
        <li><b>v₁, v₂</b>: Kecepatan masing-masing benda sebelum tabrakan (m/s)</li>
        <li><b>v′</b>: Kecepatan bersama massa gabungan (m₁ + m₂) setelah tumbukan (m/s)</li>
        <li><b>e = 0</b>: Koefisien kelentingan nol (kedua benda tidak memantul)</li>
        <li><b>ΔEK</b>: Pengurangan energi kinetik maksimum yang diserap sistem (Joule)</li>
      </ul>
      <h3>Rumus Utama</h3>
      <div class="rumus-box">m₁·v₁ + m₂·v₂ = (m₁ + m₂)·v′<small>Kekekalan momentum untuk dua benda yang menyatu.</small></div>
      <div class="rumus-box">v′ = (m₁·v₁ + m₂·v₂) / (m₁ + m₂)<small>Kecepatan gerak bersama pasca benturan.</small></div>
      <div class="rumus-box">EK_akhir = ½·(m₁ + m₂)·v′²<small>Energi kinetik tersisa setelah benturan.</small></div>
      <div class="rumus-box">ΔEK = EK_awal − EK_akhir<small>Disipasi energi mekanik maksimum menjadi kalor dan deformasi.</small></div>
      <h3>Cara Membaca Grafik</h3>
      <ul>
        <li><b>Grafik Kecepatan Gabungan v′–t</b>: Menampilkan kecepatan awal kedua benda sebelum saat t_tumbukan, yang kemudian menyatu menjadi satu garis mendatar bernilai v′ setelah tumbukan.</li>
        <li><b>Grafik Energi Hilang–t</b>: Bernilai 0 sebelum tumbukan, kemudian melonjak seketika pada saat benturan menjadi ΔEK konstan yang menunjukkan energi yang terdisipasi.</li>
      </ul>
      <h3>Eksperimen yang Bisa Dicoba</h3>
      <ul>
        <li>Atur momentum awal saling berlawanan dan sama besar (misal <b>m₁ = 4 kg, v₁ = 5 m/s</b> sehingga p₁ = +20, dan <b>m₂ = 2 kg, v₂ = −10 m/s</b> sehingga p₂ = −20). Perhatikan bahwa setelah bertabrakan, kedua benda langsung diam total di tempat (v′ = 0 m/s) dan seluruh energi kinetik 100% hilang terserap!</li>
      </ul>
    `
  }
};

let dSubAktif = "newton1";
const dP = {};
let dTe = 6;
let dWaktu = 0;
let dAnimId = 0;
let dLastTimestamp = 0;

/* ---------- Helper Menggambar Panah Gaya ---------- */
function gambarPanahGaya(ctx, x1, y1, x2, y2, warna, label = "", opsi = {}) {
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return;
  const rad = Math.atan2(dy, dx);
  const headLen = Math.min(10, len * 0.35);

  ctx.save();
  ctx.strokeStyle = warna;
  ctx.fillStyle = warna;
  ctx.lineWidth = opsi.tebal || 2.4;

  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - headLen * Math.cos(rad - Math.PI / 6), y2 - headLen * Math.sin(rad - Math.PI / 6));
  ctx.lineTo(x2 - headLen * Math.cos(rad + Math.PI / 6), y2 - headLen * Math.sin(rad + Math.PI / 6));
  ctx.closePath();
  ctx.fill();

  if (label) {
    ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = opsi.warnaTeks || warna;
    ctx.textAlign = opsi.align || "center";
    ctx.textBaseline = opsi.baseline || "bottom";
    const mx = opsi.posLabel === "ujung" ? x2 + 8 * Math.cos(rad) : (x1 + x2) / 2 + (opsi.offX || 0);
    const my = opsi.posLabel === "ujung" ? y2 + 8 * Math.sin(rad) : (y1 + y2) / 2 + (opsi.offY || -6);
    ctx.fillText(label, mx, my);
  }
  ctx.restore();
}

/* ---------- Navigasi Sub-Bab Dinamika ---------- */
function bangunSubBabNavDinamika() {
  $$("#dSubbabNav .subbab-btn").forEach(btn => {
    btn.onclick = () => {
      const sub = btn.dataset.sub;
      pilihSubBabDinamika(sub);
    };
  });
}

function pilihSubBabDinamika(subId, resetNilai = true) {
  if (!SUB_BAB_DINAMIKA[subId]) subId = "newton1";
  dSubAktif = subId;
  const cfg = SUB_BAB_DINAMIKA[subId];

  if (window.MindmapFisika && typeof window.MindmapFisika.pilihSubBab === "function") {
    window.MindmapFisika.pilihSubBab("dinamika", subId);
  }

  // Perbarui status tombol aktif
  $$("#dSubbabNav .subbab-btn").forEach(btn => {
    const cocok = btn.dataset.sub === subId;
    btn.classList.toggle("aktif", cocok);
    btn.setAttribute("aria-selected", cocok);
  });

  // Perbarui mini-banner sub-bab
  $("#dSbJudul").textContent = cfg.nama;
  $("#dSbDeskripsi").textContent = cfg.deskripsi;
  $("#dSbRumus").textContent = cfg.rumus;

  // Perbarui isi panel konsep
  $("#dPanelKonsep").innerHTML = cfg.materi;

  // Bangun slider parameter
  bangunSliderDinamika(cfg.spek, resetNilai);

  stopAnimasiDinamika();
  hitungDanGambarDinamika();
}

/* ---------- Parameter & Slider Dinamika ---------- */
function bangunSliderDinamika(spek, resetNilai) {
  if (resetNilai) {
    spek.forEach(s => dP[s.k] = s.awal);
  } else {
    spek.forEach(s => {
      if (dP[s.k] === undefined) dP[s.k] = s.awal;
    });
  }

  $("#dSlider").innerHTML = spek.map(s => `
    <div class="param">
      <div class="baris">
        <label for="dp_${s.k}">${s.label}</label>
        <output id="do_${s.k}"></output>
      </div>
      <input type="range" id="dp_${s.k}" min="${s.min}" max="${s.max}" step="${s.step}" value="${dP[s.k]}" aria-describedby="dd_${s.k}">
      <small id="dd_${s.k}">${s.ket}</small>
    </div>`).join("");

  spek.forEach(s => {
    const el = $("#dp_" + s.k);
    if (el) {
      el.addEventListener("input", e => {
        dP[s.k] = +e.target.value;
        stopAnimasiDinamika();
        hitungDanGambarDinamika();
      });
    }
  });

  $("#dReset").onclick = () => {
    spek.forEach(s => {
      dP[s.k] = s.awal;
      const input = $("#dp_" + s.k);
      if (input) input.value = s.awal;
    });
    stopAnimasiDinamika();
    hitungDanGambarDinamika();
  };
}

/* ---------- Perhitungan Fisika Dinamika ---------- */
function hitungDanGambarDinamika() {
  const cfg = SUB_BAB_DINAMIKA[dSubAktif];
  cfg.spek.forEach(s => {
    const out = $("#do_" + s.k);
    if (out) out.textContent = `${fmt(dP[s.k], s.step < 1 ? (s.step < 0.1 ? 2 : 1) : 0)} ${s.sat}`;
  });

  if (dSubAktif === "newton1" || dSubAktif === "newton2" || dSubAktif === "newton3" || dSubAktif === "tali") {
    dTe = dP.T || 6;
  } else if (dSubAktif === "bidang_miring") {
    const rad = (dP.sudut || 30) * Math.PI / 180;
    const a = Math.max(0, 9.8 * (Math.sin(rad) - (dP.mu || 0) * Math.cos(rad)));
    dTe = a > 0 ? Math.sqrt(2 * (dP.L || 15) / a) : 10;
  } else if (dSubAktif === "katrol") {
    const mtot = (dP.m1 || 6) + (dP.m2 || 4);
    const a = mtot > 0 ? (Math.abs((dP.m1 || 6) - (dP.m2 || 4)) / mtot) * (dP.g || 9.8) : 0;
    dTe = a > 0 ? Math.sqrt(2 * (dP.h || 8) / a) : 10;
  } else {
    dTe = 6;
  }

  dTe = Math.max(dTe, 0.1);
  dWaktu = dTe;

  updateAnalogiDinamika();
  gambarSemuaDinamika();
}

/* ---------- Pembaruan Analogi Dinamika ---------- */
let dNomorAnalogi = 0;
async function updateAnalogiDinamika() {
  const idPanggilan = ++dNomorAnalogi;
  let htmlLokal = "";

  if (dSubAktif === "newton1") {
    const x = (dP.v0 || 0) * dTe;
    const cerita = (dP.v0 || 0) > 0
      ? "Bayangkan <b>pesawat ruang angkasa di ruang hampa antar-bintang</b> yang meluncur setelah mesin roketnya dimatikan. Karena tidak ada gesekan udara maupun tarikan gravitasi (resultan gaya nol), pesawat terus meluncur lurus dengan kelajuan tetap tanpa perlu bahan bakar lagi. Inilah hukum kelembaman (inersia): benda mempertahankan keadaannya selama resultan gaya = 0."
      : "Bayangkan <b>sebuah buku tebal yang diam di atas meja datar</b>. Gaya normal dari permukaan meja menyeimbangkan gaya gravitasi bumi secara sempurna sehingga resultan gaya sama dengan nol. Buku akan tetap diam selama tidak ada dorongan atau tarikan dari luar.";
    htmlLokal = `${cerita}<br><b>Hasil hitung:</b> Kecepatan awal v0 = <b>${fmt(dP.v0)} m/s</b>; Massa m = <b>${fmt(dP.m)} kg</b>; Resultan gaya Sigma F = <b>0 N</b>; Percepatan a = <b>0 m/s²</b>; Posisi akhir pada t = ${fmt(dTe)} s adalah x = <b>${fmt(x)} m</b>.`;
  } else if (dSubAktif === "newton2") {
    const a = (dP.F || 0) / (dP.m || 1);
    const v = a * dTe;
    const x = 0.5 * a * dTe * dTe;
    htmlLokal = `Bayangkan Anda <b>mendorong troli belanja di lorong toko</b>. Saat troli kosong (massa ringan), dorongan ringan saja sudah membuatnya melaju kencang. Namun ketika troli penuh terisi beban barang berat (massa besar), Anda harus mengerahkan tenaga jauh lebih besar untuk mendapatkan percepatan yang sama. Percepatan sebanding dengan gaya dorong dan berbanding terbalik dengan massa (F = m·a).<br><b>Hasil hitung:</b> Gaya F = <b>${fmt(dP.F, 0)} N</b>; Massa m = <b>${fmt(dP.m)} kg</b>; Percepatan a = <b>${fmt(a)} m/s²</b>; Kecepatan akhir pada t = ${fmt(dTe)} s adalah v = <b>${fmt(v)} m/s</b> (≈ ${(v * 3.6).toFixed(0)} km/jam); Jarak tempuh x = <b>${fmt(x)} m</b>.`;
  } else if (dSubAktif === "newton3") {
    const a = (dP.F || 30) / (dP.m1 || 50);
    const v = a * dTe;
    const x = 0.5 * a * dTe * dTe;
    htmlLokal = `Bayangkan Anda <b>memakai sepatu roda lalu mendorong dinding beton yang kokoh</b>. Dinding tidak bergeser sama sekali, tetapi tubuh Anda justru terdorong meluncur mundur ke belakang. Gaya dorong telapak tangan Anda ke dinding adalah gaya aksi (+F), sedangkan gaya dorong balik dari dinding ke telapak tangan Anda adalah gaya reaksi (−F). Keduanya sama besar, berlawanan arah, dan bekerja pada dua benda yang berbeda sehingga tidak saling meniadakan.<br><b>Hasil hitung:</b> Gaya aksi F_aksi = <b>+${fmt(dP.F, 0)} N</b> (ke kanan); Gaya reaksi F_reaksi = <b>−${fmt(dP.F, 0)} N</b> (ke kiri); Massa orang m = <b>${fmt(dP.m1)} kg</b>; Percepatan dorong balik a = <b>−${fmt(a)} m/s²</b> (ke kiri); Kecepatan mundur pada t = ${fmt(dTe)} s adalah v = <b>−${fmt(v)} m/s</b> (kelajuan mundur = <b>${fmt(v)} m/s</b>); Jarak tempuh mundur x = <b>${fmt(x)} m</b>.`;
  } else if (dSubAktif === "bidang_miring") {
    const rad = (dP.sudut || 30) * Math.PI / 180;
    const N = (dP.m || 4) * 9.8 * Math.cos(rad);
    const fGesek = (dP.mu || 0.15) * N;
    const a = Math.max(0, 9.8 * (Math.sin(rad) - (dP.mu || 0.15) * Math.cos(rad)));
    const vAkhir = a * dTe;
    htmlLokal = `Bayangkan sebuah <b>peti kemas barang yang meluncur turun melalui papan miring dari bak truk</b>. Gaya gravitasi diuraikan menjadi dua komponen: komponen tegak lurus bidang (mg·cos θ) yang menekan papan menghasilkan gaya normal N, dan komponen sejajar bidang (mg·sin θ) yang menarik balok turun. Gaya gesek permukaan (f = µ·N) menahan luncuran peti. Luncuran hanya terjadi jika tarikan sejajar lebih besar dari gaya gesek maksimum.<br><b>Hasil hitung:</b> Sudut kemiringan θ = <b>${fmt(dP.sudut, 0)}°</b>; Gaya Normal N = <b>${fmt(N)} N</b>; Gaya gesek f = <b>${fmt(fGesek)} N</b>; Percepatan luncur a = <b>${fmt(a)} m/s²</b>; Waktu meluncur t = <b>${fmt(dTe)} s</b>; Kecepatan di dasar v = <b>${fmt(vAkhir)} m/s</b>.`;
  } else if (dSubAktif === "tali") {
    const mtot = (dP.m1 || 4) + (dP.m2 || 6);
    const a = (dP.F || 30) / mtot;
    const T = (dP.m1 || 4) * a;
    const v = a * dTe;
    const x = 0.5 * a * dTe * dTe;
    htmlLokal = `Bayangkan <b>lokomotif mainan yang menarik gerbong belakang memakai seutas tali kawat tipis</b> di atas lantai licin tanpa gesekan. Gaya tarik luar F harus mempercepat kedua massa sekaligus (m1 + m2), sehingga percepatan sistem adalah a = F / (m1 + m2). Tali penghubung hanya perlu menarik gerbong belakang (m1), sehingga gaya tegang tali T = m1·a, yang nilainya selalu lebih kecil daripada gaya penarik total F.<br><b>Hasil hitung:</b> Massa m1 = <b>${fmt(dP.m1)} kg</b>, m2 = <b>${fmt(dP.m2)} kg</b>; Gaya tarik luar F = <b>${fmt(dP.F, 0)} N</b>; Percepatan bersama a = <b>${fmt(a)} m/s²</b>; Tegangan tali T = <b>${fmt(T)} N</b>; Kecepatan pada t = ${fmt(dTe)} s adalah v = <b>${fmt(v)} m/s</b>; Jarak tempuh x = <b>${fmt(x)} m</b>.`;
  } else if (dSubAktif === "katrol") {
    const m1 = dP.m1 || 6, m2 = dP.m2 || 4, g = dP.g || 9.8;
    const a = (Math.abs(m1 - m2) / (m1 + m2)) * g;
    const Ttali = (2 * m1 * m2 / (m1 + m2)) * g;
    const vAkhir = a * dTe;
    htmlLokal = `Bayangkan <b>timba sumur ganda atau mesin Atwood di laboratorium fisika</b>, di mana dua beban digantungkan pada kedua ujung seutas tali yang melewati katrol licin tanpa gesekan. Jika kedua beban memiliki massa sama (m1 = m2), sistem tetap seimbang. Namun ketika terdapat selisih massa, beban yang lebih berat bergerak meluncur turun karena tarikan gravitasi neto, seraya mengangkat beban yang lebih ringan naik dengan percepatan yang persis sama.<br><b>Hasil hitung:</b> Massa m1 = <b>${fmt(m1)} kg</b>, m2 = <b>${fmt(m2)} kg</b>; Percepatan gerak a = <b>${fmt(a)} m/s²</b>; Tegangan tali T = <b>${fmt(Ttali)} N</b>; Waktu menempuh lintasan h = ${fmt(dP.h || 8)} m adalah t = <b>${fmt(dTe)} s</b>; Kecepatan akhir v = <b>${fmt(vAkhir)} m/s</b>.`;
  } else if (dSubAktif === "lenting_sempurna") {
    const m1 = dP.m1 || 2, v1 = dP.v1 !== undefined ? dP.v1 : 6;
    const m2 = dP.m2 || 3, v2 = dP.v2 !== undefined ? dP.v2 : -4;
    const mtot = m1 + m2;
    const v1_aksen = ((m1 - m2) * v1 + 2 * m2 * v2) / mtot;
    const v2_aksen = ((m2 - m1) * v2 + 2 * m1 * v1) / mtot;
    const Ptot = m1 * v1 + m2 * v2;
    const EKtot = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
    htmlLokal = `Bayangkan <b>dua bola biliar baja super keras atau bola pendulum ayunan Newton</b> yang bertabrakan secara lenting sempurna di atas meja licin (koefisien restitusi e = 1). Pada peristiwa ini, tidak ada satu joule pun energi kinetik yang diubah menjadi panas, bunyi, atau deformasi permanen. Kedua bola memantul dengan mematuhi hukum kekekalan momentum dan hukum kekekalan energi kinetik secara sempurna.<br><b>Hasil hitung:</b> Kecepatan awal v1 = <b>${fmt(v1)} m/s</b>, v2 = <b>${fmt(v2)} m/s</b>; Kecepatan setelah tumbukan: v1' = <b>${fmt(v1_aksen)} m/s</b>, v2' = <b>${fmt(v2_aksen)} m/s</b>; Momentum total P = <b>${fmt(Ptot)} kg·m/s</b> (kekal); Energi kinetik total EK = <b>${fmt(EKtot)} Joule</b> (kekal penuh).`;
  } else if (dSubAktif === "lenting_sebagian") {
    const m1 = dP.m1 || 2, v1 = dP.v1 !== undefined ? dP.v1 : 6;
    const m2 = dP.m2 || 3, v2 = dP.v2 !== undefined ? dP.v2 : -2;
    const eVal = dP.e !== undefined ? dP.e : 0.6;
    const mtot = m1 + m2;
    const v1_aksen = (m1 * v1 + m2 * v2 - m2 * eVal * (v1 - v2)) / mtot;
    const v2_aksen = (m1 * v1 + m2 * v2 + m1 * eVal * (v1 - v2)) / mtot;
    const Ptot = m1 * v1 + m2 * v2;
    const ekAwal = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
    const ekAkhir = 0.5 * m1 * v1_aksen * v1_aksen + 0.5 * m2 * v2_aksen * v2_aksen;
    const ekHilang = Math.max(0, ekAwal - ekAkhir);
    htmlLokal = `Bayangkan <b>dua bola sepak atau bola tenis yang bertabrakan di udara</b>. Di alam nyata sehari-hari, hampir semua tumbukan adalah lenting sebagian (0 < e < 1). Momentum total selalu kekal, tetapi energi mekanik berkurang karena sebagian energi kinetik berubah menjadi gelombang bunyi benturan, panas lokal, dan perubahan bentuk elastis sementara.<br><b>Hasil hitung:</b> Koefisien restitusi e = <b>${fmt(eVal, 2)}</b>; Kecepatan awal v1 = <b>${fmt(v1)} m/s</b>, v2 = <b>${fmt(v2)} m/s</b>; Kecepatan setelah tumbukan: v1' = <b>${fmt(v1_aksen)} m/s</b>, v2' = <b>${fmt(v2_aksen)} m/s</b>; Momentum total P = <b>${fmt(Ptot)} kg·m/s</b> (kekal); Energi kinetik yang hilang = <b>${fmt(ekHilang)} Joule</b> (dari total ${fmt(ekAwal)} J awal).`;
  } else if (dSubAktif === "tidak_lenting") {
    const m1 = dP.m1 || 3, v1 = dP.v1 !== undefined ? dP.v1 : 8;
    const m2 = dP.m2 || 5, v2 = dP.v2 !== undefined ? dP.v2 : -2;
    const mtot = m1 + m2;
    const vGabung = (m1 * v1 + m2 * v2) / mtot;
    const Ptot = mtot * vGabung;
    const ekAwal = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
    const ekAkhir = 0.5 * mtot * vGabung * vGabung;
    const ekHilang = Math.max(0, ekAwal - ekAkhir);
    htmlLokal = `Bayangkan <b>gumpalan plastisin atau tanah liat basah yang melayang menabrak balok kayu</b> lalu menempel kuat dan keduanya meluncur bersama-sama dengan kecepatan yang sama. Ini adalah contoh tumbukan tidak lenting sama sekali (e = 0). Meskipun momentum total tetap kekal, kehilangan energi kinetik mencapai nilai paling maksimum karena diserap untuk mengubah bentuk dan menyatukan kedua massa benda.<br><b>Hasil hitung:</b> Massa total gabungan = <b>${fmt(mtot)} kg</b>; Kecepatan bersama setelah tumbukan v' = <b>${fmt(vGabung)} m/s</b>; Momentum total P = <b>${fmt(Ptot)} kg·m/s</b> (kekal); Energi kinetik awal = <b>${fmt(ekAwal)} Joule</b>; Energi kinetik akhir = <b>${fmt(ekAkhir)} Joule</b>; Energi kinetik hilang terdisipasi = <b>${fmt(ekHilang)} Joule</b>.`;
  }

  $("#dAnalogi").innerHTML = htmlLokal;

  clearTimeout(updateAnalogiDinamika._timer);
  updateAnalogiDinamika._timer = setTimeout(async () => {
    try {
      let url = "";
      if (dSubAktif === "newton1") url = `/api/dinamika/newton1/analogi?v0=${dP.v0}&m=${dP.m}&T=${dP.T}`;
      else if (dSubAktif === "newton2") url = `/api/dinamika/newton2/analogi?F=${dP.F}&m=${dP.m}&T=${dP.T}`;
      else if (dSubAktif === "newton3") url = `/api/dinamika/newton3/analogi?F=${dP.F}&m1=${dP.m1}&T=${dP.T}`;
      else if (dSubAktif === "bidang_miring") url = `/api/dinamika/bidang_miring/analogi?m=${dP.m}&sudut=${dP.sudut}&mu=${dP.mu}&L=${dP.L}`;
      else if (dSubAktif === "tali") url = `/api/dinamika/tali/analogi?m1=${dP.m1}&m2=${dP.m2}&F=${dP.F}&T=${dP.T}`;
      else if (dSubAktif === "katrol") url = `/api/dinamika/katrol/analogi?m1=${dP.m1}&m2=${dP.m2}&h=${dP.h}&g=${dP.g}`;
      else if (dSubAktif === "lenting_sempurna") url = `/api/dinamika/lenting_sempurna/analogi?m1=${dP.m1}&v1=${dP.v1}&m2=${dP.m2}&v2=${dP.v2}`;
      else if (dSubAktif === "lenting_sebagian") url = `/api/dinamika/lenting_sebagian/analogi?m1=${dP.m1}&v1=${dP.v1}&m2=${dP.m2}&v2=${dP.v2}&e=${dP.e}`;
      else if (dSubAktif === "tidak_lenting") url = `/api/dinamika/tidak_lenting/analogi?m1=${dP.m1}&v1=${dP.v1}&m2=${dP.m2}&v2=${dP.v2}`;

      if (url) {
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          if (idPanggilan === dNomorAnalogi && data.html) {
            $("#dAnalogi").innerHTML = data.html;
          }
        }
      }
    } catch (err) {
      // Tetap memakai htmlLokal
    }
  }, 250);
}

/* ---------- Pengatur Loop Animasi Dinamika ---------- */
function stopAnimasiDinamika() {
  cancelAnimationFrame(dAnimId);
  dAnimId = 0;
  if ($("#dPutar")) $("#dPutar").textContent = "Putar animasi";
}

function loopAnimasiDinamika(ts) {
  const speed = +($("#dKec").value || 1);
  const dt = (ts - dLastTimestamp) / 1000;
  dLastTimestamp = ts;

  dWaktu = Math.min(dTe, dWaktu + dt * speed);
  gambarSemuaDinamika();

  if (dWaktu >= dTe) {
    stopAnimasiDinamika();
  } else {
    dAnimId = requestAnimationFrame(loopAnimasiDinamika);
  }
}

$("#dPutar").onclick = () => {
  if (dAnimId) return stopAnimasiDinamika();
  if (dWaktu >= dTe) dWaktu = 0;
  dLastTimestamp = performance.now();
  dAnimId = requestAnimationFrame(loopAnimasiDinamika);
  $("#dPutar").textContent = "Jeda";
};

$("#dAwal").onclick = () => {
  stopAnimasiDinamika();
  dWaktu = 0;
  gambarSemuaDinamika();
};

/* ---------- Dispatch Penggambaran Dinamika ---------- */
function gambarSemuaDinamika() {
  if (dSubAktif === "newton1") {
    gambarSimulasiNewton1();
    gambarGrafikNewton1();
  } else if (dSubAktif === "newton2") {
    gambarSimulasiNewton2();
    gambarGrafikNewton2();
  } else if (dSubAktif === "newton3") {
    gambarSimulasiNewton3();
    gambarGrafikNewton3();
  } else if (dSubAktif === "bidang_miring") {
    gambarSimulasiBidangMiring();
    gambarGrafikBidangMiring();
  } else if (dSubAktif === "tali") {
    gambarSimulasiTali();
    gambarGrafikTali();
  } else if (dSubAktif === "katrol") {
    gambarSimulasiKatrol();
    gambarGrafikKatrol();
  } else if (dSubAktif === "lenting_sempurna") {
    gambarSimulasiLentingSempurna();
    gambarGrafikLentingSempurna();
  } else if (dSubAktif === "lenting_sebagian") {
    gambarSimulasiLentingSebagian();
    gambarGrafikLentingSebagian();
  } else if (dSubAktif === "tidak_lenting") {
    gambarSimulasiTidakLenting();
    gambarGrafikTidakLenting();
  }
}

/* ===== 1. HUKUM NEWTON 1 ===== */
function gambarSimulasiNewton1() {
  const [ctx, w, h] = siapKanvas($("#dCJalan"));
  const cy = h * 0.58;
  const v0 = dP.v0 || 0;
  const curX = v0 * dWaktu;
  const maxDist = Math.max(v0 * dTe, 1);
  const M = 60;
  const px = m => M + (m / maxDist) * (w - 2 * M);

  // Background
  const skyGrad = ctx.createLinearGradient(0, 0, 0, cy - 20);
  skyGrad.addColorStop(0, "#0c1018");
  skyGrad.addColorStop(1, "#131926");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, cy - 20);

  // Floor
  ctx.fillStyle = "#343d50";
  ctx.beginPath();
  ctx.roundRect(0, cy, w, 24, [4, 4, 0, 0]);
  ctx.fill();

  ctx.fillStyle = "#1a2336";
  ctx.fillRect(0, cy + 24, w, h - (cy + 24));

  // Ticks
  ctx.fillStyle = "#8b93a8";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.font = '11px "Plus Jakarta Sans", sans-serif';
  hitungTik(0, maxDist, 6).forEach(m => {
    ctx.fillText(+m.toFixed(1) + " m", px(m), cy + 28);
  });

  const bx = v0 === 0 ? w / 2 : px(curX);
  const bw = 54, bh = 40;
  const by = cy - bh;

  // Box shadow
  ctx.fillStyle = "rgba(20, 25, 40, 0.25)";
  ctx.beginPath();
  ctx.ellipse(bx, cy, bw * 0.55, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Box body
  const gradBox = ctx.createLinearGradient(bx - bw / 2, by, bx + bw / 2, by + bh);
  gradBox.addColorStop(0, "#577ec6");
  gradBox.addColorStop(1, "#36599b");
  ctx.fillStyle = gradBox;
  ctx.beginPath();
  ctx.roundRect(bx - bw / 2, by, bw, bh, 6);
  ctx.fill();
  ctx.strokeStyle = "#253e70";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Label mass on box
  ctx.fillStyle = "#ffffff";
  ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`${dP.m} kg`, bx, by + bh / 2);

  // Normal force & Weight
  gambarPanahGaya(ctx, bx, by, bx, by - 36, "#26a69a", "N = mg", { offY: -8 });
  gambarPanahGaya(ctx, bx, cy, bx, cy + 40, "#e8b647", "W = mg", { baseline: "top", offY: 6 });

  // Balanced horizontal forces (F1 = F2 = 15 N => Sigma F = 0)
  gambarPanahGaya(ctx, bx + bw / 2, by + bh / 2, bx + bw / 2 + 38, by + bh / 2, "#4a7ec9", "F1 = 15 N", { offY: -6 });
  gambarPanahGaya(ctx, bx - bw / 2, by + bh / 2, bx - bw / 2 - 38, by + bh / 2, "#4a7ec9", "F2 = 15 N", { offY: -6 });

  // Velocity vector
  if (v0 > 0) {
    gambarPanahGaya(ctx, bx, by - 48, bx + Math.min(v0 * 5 + 15, 60), by - 48, "#2e7d32", `v = ${fmt(v0)} m/s (Konstan)`, { offY: -8 });
  }

  // HUD
  ctx.fillStyle = "#e8ecf4";
  const statusStr = v0 === 0 ? "Benda Tetap Diam (v = 0)" : "Benda Meluncur GLB (v Konstan)";
  _gambarKotakHasil(ctx, w, `t = ${fmt(dWaktu)} s  •  ΣF = 0 N  •  ${statusStr}  •  x = ${fmt(curX)} m`);
}

function gambarGrafikNewton1() {
  const v0 = dP.v0 || 0;
  gambarGrafikSatu($("#dCV"), "Grafik Posisi x–t (GLB: x = v₀·t)", "Posisi x (m)", "Waktu t (detik)", dTe, t => v0 * t, "#4a7ec9", true, false, dWaktu);
  gambarGrafikSatu($("#dCX"), "Grafik Resultan Gaya ΣF–t (ΣF = 0)", "Gaya ΣF (N)", "Waktu t (detik)", dTe, () => 0, "#26a69a", false, false, dWaktu);
}

/* ===== 2. HUKUM NEWTON 2 ===== */
function gambarSimulasiNewton2() {
  const [ctx, w, h] = siapKanvas($("#dCJalan"));
  const cy = h * 0.58;
  const F = dP.F || 0;
  const m = dP.m || 1;
  const a = F / m;
  const curX = 0.5 * a * dWaktu * dWaktu;
  const curV = a * dWaktu;
  const maxX = Math.max(0.5 * a * dTe * dTe, 2);
  const M = 60;
  const px = xM => M + (xM / maxX) * (w - 2 * M);

  // Background
  const skyGrad = ctx.createLinearGradient(0, 0, 0, cy - 20);
  skyGrad.addColorStop(0, "#0c1018");
  skyGrad.addColorStop(1, "#131926");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, cy - 20);

  // Floor
  ctx.fillStyle = "#343d50";
  ctx.beginPath();
  ctx.roundRect(0, cy, w, 24, [4, 4, 0, 0]);
  ctx.fill();

  ctx.fillStyle = "#1a2336";
  ctx.fillRect(0, cy + 24, w, h - (cy + 24));

  // Ticks
  ctx.fillStyle = "#8b93a8";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.font = '11px "Plus Jakarta Sans", sans-serif';
  hitungTik(0, maxX, 6).forEach(mVal => {
    ctx.fillText(+mVal.toFixed(1) + " m", px(mVal), cy + 28);
  });

  const bx = px(curX);
  const bw = 54, bh = 40;
  const by = cy - bh;

  // Trail
  ctx.strokeStyle = "rgba(75, 140, 240, 0.35)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(px(0), cy - 2);
  ctx.lineTo(bx, cy - 2);
  ctx.stroke();

  // Shadow
  ctx.fillStyle = "rgba(20, 25, 40, 0.25)";
  ctx.beginPath();
  ctx.ellipse(bx, cy, bw * 0.55, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Box
  const gradBox = ctx.createLinearGradient(bx - bw / 2, by, bx + bw / 2, by + bh);
  gradBox.addColorStop(0, "#4a7ec9");
  gradBox.addColorStop(1, "#285196");
  ctx.fillStyle = gradBox;
  ctx.beginPath();
  ctx.roundRect(bx - bw / 2, by, bw, bh, 6);
  ctx.fill();
  ctx.strokeStyle = "#1b386b";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`${m} kg`, bx, by + bh / 2);

  // Force arrow F
  const lenF = Math.min(F * 1.5 + 10, 80);
  if (F > 0) {
    gambarPanahGaya(ctx, bx + bw / 2, by + bh / 2, bx + bw / 2 + lenF, by + bh / 2, "#e53935", `F = ${fmt(F, 0)} N`, { offY: -8 });
  }

  // Acceleration arrow a
  if (a > 0) {
    const lenA = Math.min(a * 5 + 15, 65);
    gambarPanahGaya(ctx, bx, by - 44, bx + lenA, by - 44, "#e8b647", `a = ${fmt(a)} m/s²`, { offY: -8 });
  }

  // Normal & Weight
  gambarPanahGaya(ctx, bx, by, bx, by - 32, "#26a69a", "N", { offY: -6 });
  gambarPanahGaya(ctx, bx, cy, bx, cy + 34, "#78909c", "W", { baseline: "top", offY: 6 });

  // HUD
  _gambarKotakHasil(ctx, w, `t = ${fmt(dWaktu)} s  •  F = ${fmt(F, 0)} N  •  a = ${fmt(a)} m/s²  •  v = ${fmt(curV)} m/s  •  x = ${fmt(curX)} m`);
}

function gambarGrafikNewton2() {
  const F = dP.F || 0;
  const m = dP.m || 1;
  const a = F / m;
  gambarGrafikSatu($("#dCV"), "Grafik Kecepatan v–t (Kemiringan = a = F/m)", "Kecepatan v (m/s)", "Waktu t (detik)", dTe, t => a * t, "#4a7ec9", true, false, dWaktu);
  gambarGrafikSatu($("#dCX"), "Grafik Posisi x–t (Parabola: x = ½·a·t²)", "Posisi x (m)", "Waktu t (detik)", dTe, t => 0.5 * a * t * t, "#e8b647", false, true, dWaktu);
}

/* ===== 3. HUKUM NEWTON 3 ===== */
function gambarSimulasiNewton3() {
  const [ctx, w, h] = siapKanvas($("#dCJalan"));
  const cy = h * 0.62;
  const F = dP.F || 30;
  const m1 = dP.m1 || 50;
  const a = F / m1;
  const curV = a * dWaktu;
  const curX = 0.5 * a * dWaktu * dWaktu;

  // Background
  ctx.fillStyle = "#0d1018";
  ctx.fillRect(0, 0, w, h);

  // Wall on right
  const wallW = 38;
  const wallX = w - wallW - 20;
  ctx.fillStyle = "#8d6e63";
  ctx.beginPath();
  ctx.roundRect(wallX, 40, wallW, cy - 40 + 20, 4);
  ctx.fill();

  // Brick lines
  ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
  ctx.lineWidth = 1.5;
  for (let yb = 55; yb < cy + 20; yb += 14) {
    ctx.beginPath();
    ctx.moveTo(wallX, yb);
    ctx.lineTo(wallX + wallW, yb);
    ctx.stroke();
  }

  // Floor
  ctx.fillStyle = "#343d50";
  ctx.fillRect(0, cy + 8, w, 18);
  ctx.fillStyle = "#1a2336";
  ctx.fillRect(0, cy + 26, w, h - (cy + 26));

  // Skater position
  const totalMax = 0.5 * a * Math.max(dTe, 1) * Math.max(dTe, 1);
  const skala = Math.min((wallX - 90) / Math.max(totalMax, 1), 1);
  const pxOrang = wallX - 35 - curX * skala;
  const pyOrang = cy - 44;

  // Skateboard
  ctx.fillStyle = "#37474f";
  ctx.beginPath();
  ctx.roundRect(pxOrang - 24, cy - 2, 48, 6, 2);
  ctx.fill();
  ctx.fillStyle = "#263238";
  ctx.beginPath();
  ctx.arc(pxOrang - 14, cy + 6, 4, 0, Math.PI * 2);
  ctx.arc(pxOrang + 14, cy + 6, 4, 0, Math.PI * 2);
  ctx.fill();

  // Stickman Skater
  ctx.fillStyle = "#e0e7ff";
  ctx.strokeStyle = "#3f51b5";
  ctx.lineWidth = 3.5;
  ctx.lineCap = "round";

  // Body
  ctx.beginPath();
  ctx.moveTo(pxOrang, pyOrang + 24);
  ctx.lineTo(pxOrang, pyOrang - 6);
  ctx.stroke();

  // Head
  ctx.fillStyle = "#ffd54f";
  ctx.beginPath();
  ctx.arc(pxOrang, pyOrang - 16, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#b28704";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Arms pushing towards wall
  ctx.strokeStyle = "#3f51b5";
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(pxOrang, pyOrang);
  const armReachX = Math.min(wallX, pxOrang + (pxOrang > wallX - 45 ? (wallX - pxOrang) : 22));
  ctx.lineTo(armReachX, pyOrang);
  ctx.stroke();

  // Legs
  ctx.beginPath();
  ctx.moveTo(pxOrang, pyOrang + 24);
  ctx.lineTo(pxOrang - 12, cy - 2);
  ctx.moveTo(pxOrang, pyOrang + 24);
  ctx.lineTo(pxOrang + 12, cy - 2);
  ctx.stroke();

  // Mass tag
  ctx.fillStyle = "#1a237e";
  ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = "center";
  ctx.fillText(`m = ${m1} kg`, pxOrang, pyOrang - 30);

  // Force Arrows
  const arrowY = pyOrang - 2;
  const lenF = Math.min(F * 0.7 + 15, 60);

  gambarPanahGaya(ctx, wallX - 10, arrowY - 14, wallX - 10 + lenF, arrowY - 14, "#1976d2", `F_aksi = +${fmt(F, 0)} N`, { offY: -8 });
  gambarPanahGaya(ctx, wallX - 10, arrowY + 14, wallX - 10 - lenF, arrowY + 14, "#e65100", `F_reaksi = −${fmt(F, 0)} N`, { offY: -8 });

  ctx.strokeStyle = "rgba(230, 81, 0, 0.4)";
  ctx.lineWidth = 2;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(wallX - 10, arrowY - 26);
  ctx.lineTo(wallX - 10, arrowY + 26);
  ctx.stroke();
  ctx.setLineDash([]);

  // HUD
  _gambarKotakHasil(ctx, w, `t = ${fmt(dWaktu)} s  •  |Aksi| = |Reaksi| = ${fmt(F, 0)} N  •  a = −${fmt(a)} m/s²  •  v_mundur = −${fmt(curV)} m/s`);
}

function gambarGrafikNewton3() {
  const F = dP.F || 30;
  gambarGrafikSatu($("#dCV"), "Grafik Gaya Aksi F_aksi–t (Aksi = +F)", "Gaya F_aksi (N)", "Waktu t (detik)", dTe, () => F, "#4a7ec9", true, false, dWaktu);
  gambarGrafikSatu($("#dCX"), "Grafik Gaya Reaksi F_reaksi–t (Reaksi = −F)", "Gaya F_reaksi (N)", "Waktu t (detik)", dTe, () => -F, "#e8b647", true, false, dWaktu);
}

/* ===== 4. BIDANG MIRING ===== */
function gambarSimulasiBidangMiring() {
  const [ctx, w, h] = siapKanvas($("#dCJalan"));
  const m = dP.m || 4;
  const sudut = dP.sudut || 30;
  const mu = dP.mu !== undefined ? dP.mu : 0.15;
  const L = dP.L || 15;
  const rad = sudut * Math.PI / 180;
  const g = 9.8;
  const a = Math.max(0, g * (Math.sin(rad) - mu * Math.cos(rad)));
  const curS = Math.min(L, 0.5 * a * dWaktu * dWaktu);
  const curV = a * Math.min(dWaktu, dTe);

  // Background
  ctx.fillStyle = "#0d1018";
  ctx.fillRect(0, 0, w, h);

  // Ramp geometry
  const x0 = 50, y0 = h - 45;
  const rampPixelLen = w - 160;
  const xTop = x0;
  const yTop = y0 - rampPixelLen * Math.sin(rad);
  const xBot = x0 + rampPixelLen * Math.cos(rad);
  const yBot = y0;

  // Incline wedge fill
  const wedgeGrad = ctx.createLinearGradient(xTop, yTop, xBot, yBot);
  wedgeGrad.addColorStop(0, "#c2d6f2");
  wedgeGrad.addColorStop(1, "#8baee0");
  ctx.fillStyle = wedgeGrad;
  ctx.beginPath();
  ctx.moveTo(xTop, yTop);
  ctx.lineTo(xBot, yBot);
  ctx.lineTo(xTop, yBot);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#436aa8";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Floor line
  ctx.fillStyle = "#4a5568";
  ctx.fillRect(0, yBot, w, 14);

  // Angle arc
  ctx.strokeStyle = "#e8b647";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(xBot, yBot, 42, Math.PI, Math.PI + rad);
  ctx.stroke();
  ctx.fillStyle = "#2d3748";
  ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`θ = ${sudut}°`, xBot - 62, yBot - 12);

  // Box position along slope
  const frac = L > 0 ? (curS / L) : 0;
  const curRampDist = frac * rampPixelLen;
  const bx = xTop + curRampDist * Math.cos(rad);
  const by = yTop + curRampDist * Math.sin(rad);

  const bw = 46, bh = 30;

  ctx.save();
  ctx.translate(bx, by);
  ctx.rotate(rad);

  // Box resting on ramp
  const gradBox = ctx.createLinearGradient(0, -bh, bw, 0);
  gradBox.addColorStop(0, "#5b86d6");
  gradBox.addColorStop(1, "#36599b");
  ctx.fillStyle = gradBox;
  ctx.beginPath();
  ctx.roundRect(0, -bh, bw, bh, 4);
  ctx.fill();
  ctx.strokeStyle = "#1b356b";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = "center";
  ctx.fillText(`${m} kg`, bw / 2, -bh / 2 + 3);

  // Normal Force N
  gambarPanahGaya(ctx, bw / 2, -bh, bw / 2, -bh - 38, "#26a69a", "N", { offY: -6 });

  // Friction Force f
  if (mu > 0) {
    const fLen = Math.min(mu * 60 + 10, 40);
    gambarPanahGaya(ctx, 0, -bh / 2, -fLen, -bh / 2, "#e53935", "f", { offY: -6 });
  }

  // mg sin theta
  gambarPanahGaya(ctx, bw, -bh / 2, bw + 34, -bh / 2, "#3f51b5", "mg·sin θ", { offY: -6 });

  ctx.restore();

  // Gravity W
  const cxBox = bx + (bw / 2) * Math.cos(rad) + (bh / 2) * Math.sin(rad);
  const cyBox = by + (bw / 2) * Math.sin(rad) - (bh / 2) * Math.cos(rad);
  gambarPanahGaya(ctx, cxBox, cyBox, cxBox, cyBox + 46, "#f57c00", "W = mg", { baseline: "top", offY: 6 });

  // HUD
  const N = m * g * Math.cos(rad);
  const fGesek = mu * N;
  _gambarKotakHasil(ctx, w, `t = ${fmt(dWaktu)} s  •  N = ${fmt(N)} N  •  f = ${fmt(fGesek)} N  •  a = ${fmt(a)} m/s²  •  s = ${fmt(curS)} m / ${fmt(L, 0)} m`);
}

function gambarGrafikBidangMiring() {
  const rad = (dP.sudut || 30) * Math.PI / 180;
  const a = Math.max(0, 9.8 * (Math.sin(rad) - (dP.mu || 0) * Math.cos(rad)));
  gambarGrafikSatu($("#dCV"), "Grafik Kecepatan Meluncur v–t", "Kecepatan v (m/s)", "Waktu t (detik)", dTe, t => a * t, "#4a7ec9", true, false, dWaktu);
  gambarGrafikSatu($("#dCX"), "Grafik Jarak Meluncur s–t (s = ½·a·t²)", "Jarak s (m)", "Waktu t (detik)", dTe, t => 0.5 * a * t * t, "#e8b647", false, false, dWaktu);
}

/* ===== 5. SISTEM TALI ===== */
function gambarSimulasiTali() {
  const [ctx, w, h] = siapKanvas($("#dCJalan"));
  const cy = h * 0.58;
  const m1 = dP.m1 || 4;
  const m2 = dP.m2 || 6;
  const F = dP.F || 30;
  const mtot = m1 + m2;
  const a = F / mtot;
  const T = m1 * a;
  const curX = 0.5 * a * dWaktu * dWaktu;
  const curV = a * dWaktu;
  const maxX = Math.max(0.5 * a * dTe * dTe, 2);

  // Dimensi adaptif agar tidak meluap dari kanvas ponsel
  const b1w = w < 400 ? 36 : 44, b1h = w < 400 ? 30 : 36;
  const b2w = w < 400 ? 40 : 48, b2h = w < 400 ? 32 : 38;
  const gap = w < 400 ? 42 : 55;
  const lenF = Math.min(F * 0.7 + 10, w < 400 ? 42 : 65);
  const totalRangkaian = b1w + gap + b2w + lenF;
  const M = w < 400 ? 20 : 50;
  const lintasW = Math.max(w - M - totalRangkaian - 15, 30);
  const px = xM => M + (xM / maxX) * lintasW;

  // Background
  const skyGrad = ctx.createLinearGradient(0, 0, 0, cy - 20);
  skyGrad.addColorStop(0, "#0c1018");
  skyGrad.addColorStop(1, "#131926");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, cy - 20);

  // Floor
  ctx.fillStyle = "#343d50";
  ctx.fillRect(0, cy, w, 22);
  ctx.fillStyle = "#1a2336";
  ctx.fillRect(0, cy + 22, w, h - (cy + 22));

  // Ticks adaptif jumlahnya agar angka tidak saling bertumpuk
  ctx.fillStyle = "#8b93a8";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.font = (w < 400 ? '10px' : '11px') + ' "Plus Jakarta Sans", sans-serif';
  hitungTik(0, maxX, w < 400 ? 3 : 5).forEach(mVal => {
    ctx.fillText(+mVal.toFixed(1) + " m", px(mVal), cy + 26);
  });

  const b1x = px(curX);
  const b2x = b1x + b1w + gap;

  // Connecting Rope
  ctx.strokeStyle = "#455a64";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(b1x + b1w, cy - b1h / 2);
  ctx.lineTo(b2x, cy - b2h / 2);
  ctx.stroke();

  // Label Tegangan Tali (Bersih dan tidak bertumpuk)
  const ropeMidX = (b1x + b1w + b2x) / 2;
  const ropeY = cy - Math.max(b1h, b2h) / 2;
  ctx.fillStyle = "rgba(245, 124, 0, 0.2)";
  ctx.strokeStyle = "#f57c00";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(ropeMidX - 16, ropeY - 14, 32, 16, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#ffb74d";
  ctx.font = 'bold 9.5px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("T", ropeMidX, ropeY - 6);

  // Block 1 (m1)
  ctx.fillStyle = "#5c6bc0";
  ctx.beginPath();
  ctx.roundRect(b1x, cy - b1h, b1w, b1h, 5);
  ctx.fill();
  ctx.strokeStyle = "#283593";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.font = (w < 400 ? 'bold 9px' : 'bold 10px') + ' "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`m₁=${m1}`, b1x + b1w / 2, cy - b1h / 2);

  // Block 2 (m2)
  ctx.fillStyle = "#42a5f5";
  ctx.beginPath();
  ctx.roundRect(b2x, cy - b2h, b2w, b2h, 5);
  ctx.fill();
  ctx.strokeStyle = "#1565c0";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.fillText(`m₂=${m2}`, b2x + b2w / 2, cy - b2h / 2);

  // External Force F arrow
  gambarPanahGaya(ctx, b2x + b2w, cy - b2h / 2, b2x + b2w + lenF, cy - b2h / 2, "#e53935", `F=${fmt(F, 0)}N`, { offY: -8 });

  // Acceleration arrow
  const lenA = Math.min(a * 4 + 12, w < 400 ? 38 : 55);
  const aCenterX = (b1x + b2x + b2w) / 2;
  gambarPanahGaya(ctx, aCenterX - lenA / 2, cy - (w < 400 ? 46 : 54), aCenterX + lenA / 2, cy - (w < 400 ? 46 : 54), "#e8b647", `a=${fmt(a)}`, { offY: -7 });

  // HUD Telemetri (Responsif 2 baris pada ponsel agar tidak terpotong)
  ctx.fillStyle = "#e8ecf4";
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  if (w < 480) {
    ctx.font = 'bold 10.5px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`t = ${fmt(dWaktu)} s  •  F = ${fmt(F, 0)} N  •  T = ${fmt(T)} N`, w / 2, 14);
    ctx.fillText(`a = ${fmt(a)} m/s²  •  v = ${fmt(curV)} m/s`, w / 2, 28);
  } else {
    ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`t = ${fmt(dWaktu)} s  •  F = ${fmt(F, 0)} N  •  Tegangan T = ${fmt(T)} N  •  a = ${fmt(a)} m/s²  •  v = ${fmt(curV)} m/s`, w / 2, 22);
  }
}

function gambarGrafikTali() {
  const mtot = (dP.m1 || 4) + (dP.m2 || 6);
  gambarGrafikSatu($("#dCV"), "Grafik Percepatan a–F (Linear: a = F / (m₁+m₂))", "Percepatan a (m/s²)", "Gaya Luar F (N)", 80, fVal => fVal / mtot, "#4a7ec9", true, false, dP.F);
  gambarGrafikSatu($("#dCX"), "Grafik Tegangan T–F (Linear: T = m₁·F / (m₁+m₂))", "Tegangan Tali T (N)", "Gaya Luar F (N)", 80, fVal => (dP.m1 || 4) * fVal / mtot, "#e8b647", false, false, dP.F);
}

/* ===== 6. KATROL TANPA MASSA ===== */
function gambarSimulasiKatrol() {
  const [ctx, w, h] = siapKanvas($("#dCJalan"));
  const m1 = dP.m1 || 6;
  const m2 = dP.m2 || 4;
  const hLintas = dP.h || 8;
  const g = dP.g || 9.8;
  const a = (Math.abs(m1 - m2) / (m1 + m2)) * g;
  const T = (2 * m1 * m2 / (m1 + m2)) * g;
  const curY = Math.min(hLintas, 0.5 * a * dWaktu * dWaktu);
  const curV = a * Math.min(dWaktu, dTe);

  // Background
  ctx.fillStyle = "#0d1018";
  ctx.fillRect(0, 0, w, h);

  // Ceiling and bracket
  const cx = w / 2;
  const cyPulley = 64;
  const rPulley = 30;

  ctx.fillStyle = "#455a64";
  ctx.fillRect(cx - 38, 0, 76, 12);
  ctx.strokeStyle = "#546e7a";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx, 12);
  ctx.lineTo(cx, cyPulley);
  ctx.stroke();

  // Pulley wheel
  ctx.fillStyle = "#90a4ae";
  ctx.beginPath();
  ctx.arc(cx, cyPulley, rPulley, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#37474f";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Pulley axle
  ctx.fillStyle = "#263238";
  ctx.beginPath();
  ctx.arc(cx, cyPulley, 5, 0, Math.PI * 2);
  ctx.fill();

  // Spoke rotation
  const rotAngle = (curY / hLintas) * Math.PI * 3;
  ctx.strokeStyle = "#607d8b";
  ctx.lineWidth = 2;
  for (let sp = 0; sp < 4; sp++) {
    const ang = rotAngle + sp * (Math.PI / 2);
    ctx.beginPath();
    ctx.moveTo(cx, cyPulley);
    ctx.lineTo(cx + Math.cos(ang) * (rPulley - 2), cyPulley + Math.sin(ang) * (rPulley - 2));
    ctx.stroke();
  }

  // Displacements
  const maxDisplPx = 80;
  const dyPx = hLintas > 0 ? (curY / hLintas) * maxDisplPx : 0;
  const yInit = 145;

  let y1 = yInit, y2 = yInit;
  if (m1 > m2) {
    y1 = yInit + dyPx;
    y2 = yInit - dyPx;
  } else if (m2 > m1) {
    y1 = yInit - dyPx;
    y2 = yInit + dyPx;
  }

  const x1 = cx - rPulley;
  const x2 = cx + rPulley;

  // Strings
  ctx.strokeStyle = "#37474f";
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(x1, cyPulley);
  ctx.lineTo(x1, y1);
  ctx.moveTo(x2, cyPulley);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  // Mass 1 (left)
  const bw = 46, bh = 38;
  ctx.fillStyle = "#4a7ec9";
  ctx.beginPath();
  ctx.roundRect(x1 - bw / 2, y1, bw, bh, 5);
  ctx.fill();
  ctx.strokeStyle = "#254882";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = "center";
  ctx.fillText(`m₁=${m1}kg`, x1, y1 + bh / 2 + 3);

  // Mass 2 (right)
  ctx.fillStyle = "#e8b647";
  ctx.beginPath();
  ctx.roundRect(x2 - bw / 2, y2, bw, bh, 5);
  ctx.fill();
  ctx.strokeStyle = "#99731e";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = "#2d2410";
  ctx.fillText(`m₂=${m2}kg`, x2, y2 + bh / 2 + 3);

  // Tension & Gravity arrows
  gambarPanahGaya(ctx, x1, y1, x1, y1 - 28, "#26a69a", "T", { offY: -6 });
  gambarPanahGaya(ctx, x1, y1 + bh, x1, y1 + bh + 32, "#f57c00", "W₁", { baseline: "top", offY: 6 });

  gambarPanahGaya(ctx, x2, y2, x2, y2 - 28, "#26a69a", "T", { offY: -6 });
  gambarPanahGaya(ctx, x2, y2 + bh, x2, y2 + bh + 32, "#f57c00", "W₂", { baseline: "top", offY: 6 });

  // HUD
  _gambarKotakHasil(ctx, w, `t = ${fmt(dWaktu)} s  •  a = ${fmt(a)} m/s²  •  Tegangan T = ${fmt(T)} N  •  v = ${fmt(curV)} m/s`);
}

function gambarGrafikKatrol() {
  const m2 = dP.m2 || 4;
  const g = dP.g || 9.8;
  const fA_m1 = mVal => (Math.abs(mVal - m2) / (mVal + m2)) * g;
  const fT_m1 = mVal => (2 * mVal * m2 / (mVal + m2)) * g;
  gambarGrafikSatu($("#dCV"), "Grafik Percepatan a vs Massa m₁ (Pesawat Atwood)", "Percepatan a (m/s²)", "Massa Beban m₁ (kg)", 15, fA_m1, "#4a7ec9", true, false, dP.m1);
  gambarGrafikSatu($("#dCX"), "Grafik Tegangan T vs Massa m₁", "Tegangan Tali T (N)", "Massa Beban m₁ (kg)", 15, fT_m1, "#e8b647", false, false, dP.m1);
}

/* ===== 7. TUMBUKAN LENTING SEMPURNA ===== */
function gambarSimulasiLentingSempurna() {
  const [ctx, w, h] = siapKanvas($("#dCJalan"));
  const cy = h * 0.58;
  const m1 = dP.m1 || 2;
  const v1 = dP.v1 !== undefined ? dP.v1 : 6;
  const m2 = dP.m2 || 3;
  const v2 = dP.v2 !== undefined ? dP.v2 : -4;
  const mtot = m1 + m2;
  const v1_aksen = ((m1 - m2) * v1 + 2 * m2 * v2) / mtot;
  const v2_aksen = ((m2 - m1) * v2 + 2 * m1 * v1) / mtot;

  // Background & floor
  ctx.fillStyle = "#0d1018";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#343d50";
  ctx.fillRect(0, cy + 16, w, 18);
  ctx.fillStyle = "#1a2336";
  ctx.fillRect(0, cy + 34, w, h - (cy + 34));

  const tc = dTe / 2;
  const r1 = Math.min(14 + m1 * 2.2, 30);
  const r2 = Math.min(14 + m2 * 2.2, 30);
  const cxMid = w / 2;
  const skala = Math.min((w * 0.42) / Math.max(Math.abs(v1) * tc, Math.abs(v2) * tc, 1), 16);

  let x1, x2, vCur1, vCur2;
  if (dWaktu <= tc) {
    x1 = (cxMid - r1) - v1 * (tc - dWaktu) * skala;
    x2 = (cxMid + r2) - v2 * (tc - dWaktu) * skala;
    vCur1 = v1;
    vCur2 = v2;
  } else {
    x1 = (cxMid - r1) + v1_aksen * (dWaktu - tc) * skala;
    x2 = (cxMid + r2) + v2_aksen * (dWaktu - tc) * skala;
    vCur1 = v1_aksen;
    vCur2 = v2_aksen;
  }

  // Flash ring during collision
  if (Math.abs(dWaktu - tc) < 0.25) {
    ctx.strokeStyle = "#e8b647";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cxMid, cy, 32 * (1 - Math.abs(dWaktu - tc) / 0.25), 0, Math.PI * 2);
    ctx.stroke();
  }

  // Ball 1 (blue)
  const g1 = ctx.createRadialGradient(x1 - r1 * 0.3, cy - r1 * 0.3, 2, x1, cy, r1);
  g1.addColorStop(0, "#82b1ff");
  g1.addColorStop(1, "#2962ff");
  ctx.fillStyle = g1;
  ctx.beginPath();
  ctx.arc(x1, cy, r1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = "center";
  ctx.fillText(`${m1}kg`, x1, cy + 4);

  // Ball 2 (amber)
  const g2 = ctx.createRadialGradient(x2 - r2 * 0.3, cy - r2 * 0.3, 2, x2, cy, r2);
  g2.addColorStop(0, "#ffe082");
  g2.addColorStop(1, "#ff8f00");
  ctx.fillStyle = g2;
  ctx.beginPath();
  ctx.arc(x2, cy, r2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2d2410";
  ctx.fillText(`${m2}kg`, x2, cy + 4);

  // Velocity arrows
  if (Math.abs(vCur1) > 0.1) {
    const l1 = Math.min(Math.abs(vCur1) * 3 + 12, 50) * Math.sign(vCur1);
    gambarPanahGaya(ctx, x1, cy - r1 - 10, x1 + l1, cy - r1 - 10, "#1565c0", `v₁ = ${fmt(vCur1)} m/s`, { offY: -8 });
  }
  if (Math.abs(vCur2) > 0.1) {
    const l2 = Math.min(Math.abs(vCur2) * 3 + 12, 50) * Math.sign(vCur2);
    gambarPanahGaya(ctx, x2, cy - r2 - 10, x2 + l2, cy - r2 - 10, "#e65100", `v₂ = ${fmt(vCur2)} m/s`, { offY: -8 });
  }

  // HUD
  const Ptot = m1 * v1 + m2 * v2;
  const EKtot = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
  _gambarKotakHasil(ctx, w, `t = ${fmt(dWaktu)} s  •  e = 1  •  P_total = ${fmt(Ptot)} kg·m/s (Kekal)  •  EK_total = ${fmt(EKtot)} J (Kekal)`);
}

function gambarGrafikLentingSempurna() {
  const m1 = dP.m1 || 2, v1 = dP.v1 !== undefined ? dP.v1 : 6;
  const m2 = dP.m2 || 3, v2 = dP.v2 !== undefined ? dP.v2 : -4;
  const Ptot = m1 * v1 + m2 * v2;
  const EKtot = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
  gambarGrafikSatu($("#dCV"), "Grafik Momentum Total P–t (Kekal Konstan)", "Momentum P (kg·m/s)", "Waktu t (detik)", dTe, () => Ptot, "#4a7ec9", false, false, dWaktu);
  gambarGrafikSatu($("#dCX"), "Grafik Energi Kinetik Total EK–t (Kekal Konstan)", "Energi Kinetik EK (Joule)", "Waktu t (detik)", dTe, () => EKtot, "#e8b647", true, false, dWaktu);
}

/* ===== 8. TUMBUKAN LENTING SEBAGIAN ===== */
function gambarSimulasiLentingSebagian() {
  const [ctx, w, h] = siapKanvas($("#dCJalan"));
  const cy = h * 0.58;
  const m1 = dP.m1 || 2;
  const v1 = dP.v1 !== undefined ? dP.v1 : 6;
  const m2 = dP.m2 || 3;
  const v2 = dP.v2 !== undefined ? dP.v2 : -2;
  const eVal = dP.e !== undefined ? dP.e : 0.6;
  const mtot = m1 + m2;
  const v1_aksen = (m1 * v1 + m2 * v2 - m2 * eVal * (v1 - v2)) / mtot;
  const v2_aksen = (m1 * v1 + m2 * v2 + m1 * eVal * (v1 - v2)) / mtot;

  // Floor
  ctx.fillStyle = "#0d1018";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#343d50";
  ctx.fillRect(0, cy + 16, w, 18);
  ctx.fillStyle = "#1a2336";
  ctx.fillRect(0, cy + 34, w, h - (cy + 34));

  const tc = dTe / 2;
  const r1 = Math.min(14 + m1 * 2.2, 30);
  const r2 = Math.min(14 + m2 * 2.2, 30);
  const cxMid = w / 2;
  const skala = Math.min((w * 0.42) / Math.max(Math.abs(v1) * tc, Math.abs(v2) * tc, 1), 16);

  let x1, x2, vCur1, vCur2;
  if (dWaktu <= tc) {
    x1 = (cxMid - r1) - v1 * (tc - dWaktu) * skala;
    x2 = (cxMid + r2) - v2 * (tc - dWaktu) * skala;
    vCur1 = v1;
    vCur2 = v2;
  } else {
    x1 = (cxMid - r1) + v1_aksen * (dWaktu - tc) * skala;
    x2 = (cxMid + r2) + v2_aksen * (dWaktu - tc) * skala;
    vCur1 = v1_aksen;
    vCur2 = v2_aksen;
  }

  // Deform wave
  if (Math.abs(dWaktu - tc) < 0.25) {
    ctx.strokeStyle = "#e53935";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cxMid, cy, 26 * (1 - Math.abs(dWaktu - tc) / 0.25), 0, Math.PI * 2);
    ctx.stroke();
  }

  // Balls
  const g1 = ctx.createRadialGradient(x1 - r1 * 0.3, cy - r1 * 0.3, 2, x1, cy, r1);
  g1.addColorStop(0, "#80deea");
  g1.addColorStop(1, "#00838f");
  ctx.fillStyle = g1;
  ctx.beginPath();
  ctx.arc(x1, cy, r1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = "center";
  ctx.fillText(`${m1}kg`, x1, cy + 4);

  const g2 = ctx.createRadialGradient(x2 - r2 * 0.3, cy - r2 * 0.3, 2, x2, cy, r2);
  g2.addColorStop(0, "#ffcc80");
  g2.addColorStop(1, "#ef6c00");
  ctx.fillStyle = g2;
  ctx.beginPath();
  ctx.arc(x2, cy, r2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2d2410";
  ctx.fillText(`${m2}kg`, x2, cy + 4);

  // Velocity arrows
  if (Math.abs(vCur1) > 0.1) {
    const l1 = Math.min(Math.abs(vCur1) * 3 + 12, 50) * Math.sign(vCur1);
    gambarPanahGaya(ctx, x1, cy - r1 - 10, x1 + l1, cy - r1 - 10, "#00695c", `v₁ = ${fmt(vCur1)} m/s`, { offY: -8 });
  }
  if (Math.abs(vCur2) > 0.1) {
    const l2 = Math.min(Math.abs(vCur2) * 3 + 12, 50) * Math.sign(vCur2);
    gambarPanahGaya(ctx, x2, cy - r2 - 10, x2 + l2, cy - r2 - 10, "#d84315", `v₂ = ${fmt(vCur2)} m/s`, { offY: -8 });
  }

  // HUD
  const Ptot = m1 * v1 + m2 * v2;
  const ekAwal = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
  const ekAkhir = 0.5 * m1 * v1_aksen * v1_aksen + 0.5 * m2 * v2_aksen * v2_aksen;
  const ekHilang = Math.max(0, ekAwal - ekAkhir);
  _gambarKotakHasil(ctx, w, `t = ${fmt(dWaktu)} s  •  e = ${fmt(eVal, 2)}  •  P_total = ${fmt(Ptot)} kg·m/s  •  Energi Hilang = ${fmt(ekHilang)} J`);
}

function gambarGrafikLentingSebagian() {
  const m1 = dP.m1 || 2, v1 = dP.v1 !== undefined ? dP.v1 : 6;
  const m2 = dP.m2 || 3, v2 = dP.v2 !== undefined ? dP.v2 : -2;
  const mtot = m1 + m2;
  const fV1_e = eVal => (m1 * v1 + m2 * v2 - m2 * eVal * (v1 - v2)) / mtot;
  const fV2_e = eVal => (m1 * v1 + m2 * v2 + m1 * eVal * (v1 - v2)) / mtot;
  gambarGrafikSatu($("#dCV"), "Grafik Kecepatan v₁′ vs Koefisien Restitusi e", "Kecepatan v₁′ (m/s)", "Koefisien Restitusi e", 1.0, fV1_e, "#4a7ec9", false, false, dP.e);
  gambarGrafikSatu($("#dCX"), "Grafik Kecepatan v₂′ vs Koefisien Restitusi e", "Kecepatan v₂′ (m/s)", "Koefisien Restitusi e", 1.0, fV2_e, "#e8b647", false, false, dP.e);
}

/* ===== 9. TUMBUKAN TIDAK LENTING ===== */
function gambarSimulasiTidakLenting() {
  const [ctx, w, h] = siapKanvas($("#dCJalan"));
  const cy = h * 0.58;
  const m1 = dP.m1 || 3;
  const v1 = dP.v1 !== undefined ? dP.v1 : 8;
  const m2 = dP.m2 || 5;
  const v2 = dP.v2 !== undefined ? dP.v2 : -2;
  const mtot = m1 + m2;
  const vGabung = (m1 * v1 + m2 * v2) / mtot;

  // Floor
  ctx.fillStyle = "#0d1018";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#343d50";
  ctx.fillRect(0, cy + 16, w, 18);
  ctx.fillStyle = "#1a2336";
  ctx.fillRect(0, cy + 34, w, h - (cy + 34));

  const tc = dTe / 2;
  const r1 = Math.min(14 + m1 * 2, 28);
  const r2 = Math.min(14 + m2 * 2, 28);
  const cxMid = w / 2;
  const skala = Math.min((w * 0.42) / Math.max(Math.abs(v1) * tc, Math.abs(v2) * tc, 1), 16);

  if (dWaktu <= tc) {
    const x1 = (cxMid - r1) - v1 * (tc - dWaktu) * skala;
    const x2 = (cxMid + r2) - v2 * (tc - dWaktu) * skala;

    ctx.fillStyle = "#5c6bc0";
    ctx.beginPath();
    ctx.arc(x1, cy, r1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText(`${m1}kg`, x1, cy + 4);

    ctx.fillStyle = "#ab47bc";
    ctx.beginPath();
    ctx.arc(x2, cy, r2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.fillText(`${m2}kg`, x2, cy + 4);

    if (Math.abs(v1) > 0.1) {
      const l1 = Math.min(Math.abs(v1) * 3 + 12, 50) * Math.sign(v1);
      gambarPanahGaya(ctx, x1, cy - r1 - 10, x1 + l1, cy - r1 - 10, "#3949ab", `v₁ = ${fmt(v1)} m/s`, { offY: -8 });
    }
    if (Math.abs(v2) > 0.1) {
      const l2 = Math.min(Math.abs(v2) * 3 + 12, 50) * Math.sign(v2);
      gambarPanahGaya(ctx, x2, cy - r2 - 10, x2 + l2, cy - r2 - 10, "#8e24aa", `v₂ = ${fmt(v2)} m/s`, { offY: -8 });
    }
  } else {
    const xMerge = cxMid + vGabung * (dWaktu - tc) * skala;
    const x1 = xMerge - r1;
    const x2 = xMerge + r2;

    ctx.fillStyle = "rgba(103, 58, 183, 0.25)";
    ctx.beginPath();
    ctx.roundRect(x1 - r1, cy - Math.max(r1, r2) - 3, (r1 + r2) * 2, Math.max(r1, r2) * 2 + 6, 8);
    ctx.fill();
    ctx.strokeStyle = "#512da8";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#5c6bc0";
    ctx.beginPath();
    ctx.arc(x1, cy, r1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText(`${m1}kg`, x1, cy + 4);

    ctx.fillStyle = "#ab47bc";
    ctx.beginPath();
    ctx.arc(x2, cy, r2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.fillText(`${m2}kg`, x2, cy + 4);

    if (Math.abs(vGabung) > 0.1) {
      const lG = Math.min(Math.abs(vGabung) * 4 + 14, 55) * Math.sign(vGabung);
      gambarPanahGaya(ctx, xMerge, cy - Math.max(r1, r2) - 14, xMerge + lG, cy - Math.max(r1, r2) - 14, "#4527a0", `v' = ${fmt(vGabung)} m/s`, { offY: -8 });
    }
  }

  // HUD
  const Ptot = mtot * vGabung;
  const ekAwal = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
  const ekAkhir = 0.5 * mtot * vGabung * vGabung;
  const ekHilang = Math.max(0, ekAwal - ekAkhir);
  _gambarKotakHasil(ctx, w, `t = ${fmt(dWaktu)} s  •  e = 0  •  v_gabung = ${fmt(vGabung)} m/s  •  EK Hilang = ${fmt(ekHilang)} J`);
}

function gambarGrafikTidakLenting() {
  const m1 = dP.m1 || 3, v1 = dP.v1 !== undefined ? dP.v1 : 8;
  const m2 = dP.m2 || 5, v2 = dP.v2 !== undefined ? dP.v2 : -2;
  const tc = dTe / 2;
  const mtot = m1 + m2;
  const vGabung = (m1 * v1 + m2 * v2) / mtot;
  const ekAwal = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
  const ekAkhir = 0.5 * mtot * vGabung * vGabung;
  const deltaEK = Math.max(0, ekAwal - ekAkhir);

  gambarGrafikSatu($("#dCV"), "Grafik Kecepatan Gabungan v′–t (Menyatu)", "Kecepatan v′ (m/s)", "Waktu t (detik)", dTe, tVal => (tVal < tc ? v1 : vGabung), "#4a7ec9", false, false, dWaktu);
  gambarGrafikSatu($("#dCX"), "Grafik Energi Kinetik yang Hilang ΔEK–t", "Energi Hilang ΔEK (Joule)", "Waktu t (detik)", dTe, tVal => (tVal < tc ? 0 : deltaEK), "#e8b647", true, false, dWaktu);
}

/* ---------- Inisialisasi Aplikasi ---------- */
/* ==========================================================================
   SISTEM TEMA (LIGHT / DARK) & ANIMASI FISIKA LATAR BELAKANG PANGGUNG
   ========================================================================== */

/* ---------- 1. Toggle Mode Terang & Gelap ---------- */
function inisialisasiTema() {
  const btn = $("#temaToggle");
  const moon = $("#temaToggle .ikon-bulan");
  const sun = $("#temaToggle .ikon-matahari");

  function aturTema(tema) {
    const isLight = tema === "light";
    document.documentElement.setAttribute("data-tema", isLight ? "light" : "dark");
    if (moon && sun) {
      moon.style.display = isLight ? "none" : "block";
      sun.style.display = isLight ? "block" : "none";
    }
    localStorage.setItem("fisika_tema", isLight ? "light" : "dark");
    if (!$("#gerak")?.hidden && typeof gambarSemua === "function") gambarSemua();
    if (!$("#dinamika")?.hidden && typeof gambarSemuaDinamika === "function") gambarSemuaDinamika();
    if (!$("#termodinamika")?.hidden && typeof gambarKanvasTermodinamika === "function") gambarKanvasTermodinamika(0);
    if (!$("#optik")?.hidden && typeof hitungDanGambarOptik === "function") hitungDanGambarOptik(oSubAktif);
    if (!$("#listrik")?.hidden && typeof hitungDanGambarListrik === "function") hitungDanGambarListrik(lSubAktif);
    if (!$("#fluida")?.hidden && typeof hitungDanGambarFluida === "function") hitungDanGambarFluida(fSubAktif);
    window.dispatchEvent(new Event("resize"));
  }

  if (btn) {
    btn.onclick = () => {
      const cur = document.documentElement.getAttribute("data-tema");
      aturTema(cur === "light" ? "dark" : "light");
    };
  }

  const temaAwal = localStorage.getItem("fisika_tema") || "dark";
  aturTema(temaAwal);
}

/* ---------- 2. Animasi Fisika Latar Belakang Panggung (7 Bab) ---------- */
const AnimasiLatarBab = (() => {
  const c = document.getElementById("cBabLatar");
  if (!c) return { setBab: () => {}, resume: () => {}, pause: () => {} };

  let ctx = c.getContext("2d");
  let aktifIndex = 0;
  let aktifBabId = "gerak";
  let animId = 0;
  let tGlobal = 0;
  let lastMobileTs = 0;
  let w = window.innerWidth, h = window.innerHeight;
  const isMobileLatar = () => window.innerWidth <= 640;

  const TAG_BAB = [
    "Simulasi: Kinematika & Lintasan Proyektil",
    "Simulasi: Dinamika Newton & Tumbukan Momentum",
    "Simulasi: Usaha, Energi Kinetik & Kekekalan Energi Mekanik",
    "Simulasi: Termodinamika & Teori Kinetik Gas",
    "Simulasi: Mekanika Fluida & Aliran Dinamis",
    "Simulasi: Optik Geometri & Pembiasan Spektrum",
    "Simulasi: Mekanika Benda Tegar (Rotasi, Inersia & Torsi)",
    "Simulasi: Gelombang Mekanik & Resonansi Akustik Bunyi",
    "Simulasi: Listrik Statis & Dinamis (Medan & Sirkuit)",
    "Simulasi: Fisika Modern & Model Kuantum Bohr"
  ];

  const TAG_MAP = {
    gerak: "Simulasi: Kinematika & Lintasan Proyektil",
    dinamika: "Simulasi: Dinamika Newton & Tumbukan Momentum",
    usaha: "Simulasi: Usaha, Energi Kinetik & Kekekalan Energi Mekanik",
    termodinamika: "Simulasi: Termodinamika & Teori Kinetik Gas",
    fluida: "Simulasi: Mekanika Fluida & Aliran Dinamis",
    optik: "Simulasi: Optik Geometri & Pembiasan Spektrum",
    tegar: "Simulasi: Mekanika Benda Tegar (Rotasi, Inersia & Torsi)",
    gelombang: "Simulasi: Gelombang Mekanik & Resonansi Akustik Bunyi",
    listrik: "Simulasi: Listrik Statis & Dinamis (Medan & Sirkuit)",
    modern: "Simulasi: Fisika Modern & Model Kuantum Bohr"
  };

  function updateTag(idx, babId) {
    const el = document.getElementById("panggungBgTag");
    if (!el) return;
    if (babId && TAG_MAP[babId]) el.textContent = TAG_MAP[babId];
    else if (TAG_BAB[idx]) el.textContent = TAG_BAB[idx];
  }

  function resize() {
    const r = window.devicePixelRatio || 1;
    w = window.innerWidth;
    h = window.innerHeight;
    const tw = Math.round(w * r);
    const th = Math.round(h * r);
    if (c.width !== tw || c.height !== th) {
      c.width = tw;
      c.height = th;
    }
    ctx.setTransform(r, 0, 0, r, 0, 0);
  }
  window.addEventListener("resize", () => { if (isBerjalan) resize(); }, { passive: true });

  // --- MODEL 0: KINEMATIKA (Gerak Parabola & Proyektil Gravitasi Fullscreen) ---
  const proyektilList = [];
  function initProyektil() {
    if (proyektilList.length) return;
    for (let i = 0; i < 9; i++) {
      proyektilList.push({
        x0: (w * 0.05) + ((i * (w * 0.11)) % (w * 0.85)),
        y0: 0,
        v0: 16 + (i % 4) * 4.5,
        sudut: 32 + (i * 7) % 36,
        g: 9.8,
        t: i * 0.75,
        trail: [],
        color: i % 2 === 0 ? "#6c8ef5" : "#c9a84c"
      });
    }
  }

  function renderKinematika(isLight) {
    initProyektil();
    const groundY = h - 25;

    // Garis tanah halus horizontal sepanjang layar
    ctx.strokeStyle = isLight ? "rgba(50, 75, 120, 0.12)" : "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(w, groundY);
    ctx.stroke();

    proyektilList.forEach((p, idx) => {
      p.t += 0.032;
      const rad = p.sudut * Math.PI / 180;
      const vx = p.v0 * Math.cos(rad) * (w / 130);
      const vy = p.v0 * Math.sin(rad) * (h / 68);
      const tMax = (2 * vy) / p.g;

      if (p.t > tMax) {
        p.t = 0;
        p.trail = [];
        p.x0 = (w * 0.04) + ((idx * (w * 0.12)) % (w * 0.82));
      }

      const cx = p.x0 + vx * p.t;
      const cy = groundY - (vy * p.t - 0.5 * p.g * p.t * p.t);

      p.trail.push({ x: cx, y: cy });
      if (p.trail.length > 28) p.trail.shift();

      // Gambar kurva lintasan jejak bercahaya
      if (p.trail.length > 1) {
        ctx.beginPath();
        p.trail.forEach((pt, ti) => {
          if (ti === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 2.4;
        ctx.globalAlpha = isLight ? 0.45 : 0.65;
        ctx.stroke();
        ctx.globalAlpha = 1.0;
      }

      // Bola proyektil aktif
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
      ctx.fill();

      // Vektor kecepatan panah
      const vyCur = vy - p.g * p.t;
      ctx.strokeStyle = isLight ? "#254cb8" : "#9dbdfc";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + vx * 0.16, cy - vyCur * 0.16);
      ctx.stroke();
    });
  }

  // --- MODEL 1: DINAMIKA (Bandul Newton / Momentum & Tumbukan Fullscreen) ---
  const cradleBobs = 5;
  function renderDinamika(isLight) {
    const cx = w * 0.5;
    const cyTop = Math.max(60, h * 0.12);
    const cordLength = Math.min(260, h * 0.38);
    const cradleRadius = Math.max(14, Math.min(22, w * 0.016));
    const spacing = cradleRadius * 2 + 1;
    const startX = cx - ((cradleBobs - 1) * spacing) / 2;

    const period = 2.2;
    const phase = (tGlobal % period) / period;
    let leftAngle = 0;
    let rightAngle = 0;

    if (phase < 0.25) {
      leftAngle = -Math.sin((phase / 0.25) * Math.PI) * 0.44;
    } else if (phase >= 0.5 && phase < 0.75) {
      rightAngle = Math.sin(((phase - 0.5) / 0.25) * Math.PI) * 0.44;
    }

    // Balok penyangga atas
    ctx.strokeStyle = isLight ? "rgba(40, 60, 100, 0.2)" : "rgba(255, 255, 255, 0.15)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(startX - 40, cyTop);
    ctx.lineTo(startX + (cradleBobs - 1) * spacing + 40, cyTop);
    ctx.stroke();

    for (let i = 0; i < cradleBobs; i++) {
      const originX = startX + i * spacing;
      let angle = 0;
      if (i === 0) angle = leftAngle;
      else if (i === cradleBobs - 1) angle = rightAngle;

      const bobX = originX + Math.sin(angle) * cordLength;
      const bobY = cyTop + Math.cos(angle) * cordLength;

      // Tali
      ctx.strokeStyle = isLight ? "rgba(40, 60, 100, 0.35)" : "rgba(255, 255, 255, 0.3)";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(originX, cyTop);
      ctx.lineTo(bobX, bobY);
      ctx.stroke();

      // Bola bandul
      const grad = ctx.createRadialGradient(bobX - 4, bobY - 4, 2, bobX, bobY, cradleRadius);
      if (i === 0 || i === cradleBobs - 1) {
        grad.addColorStop(0, "#c9a84c");
        grad.addColorStop(1, isLight ? "#8a6610" : "#4a3508");
      } else {
        grad.addColorStop(0, "#6c8ef5");
        grad.addColorStop(1, isLight ? "#254cb8" : "#1a2a60");
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(bobX, bobY, cradleRadius, 0, Math.PI * 2);
      ctx.fill();

      // Efek kilau bola
      ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
      ctx.beginPath();
      ctx.arc(bobX - 4, bobY - 4, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Partikel aksi-reaksi horizontal melayang di bawah
    const boxY = Math.min(h - 60, h * 0.82);
    const b1x = w * 0.32 + Math.sin(tGlobal * 2) * (w * 0.12);
    const b2x = w * 0.68 - Math.sin(tGlobal * 2) * (w * 0.12);

    ctx.fillStyle = isLight ? "#254cb8" : "#6c8ef5";
    ctx.fillRect(b1x - 18, boxY - 16, 36, 32);
    ctx.fillStyle = isLight ? "#9e7208" : "#c9a84c";
    ctx.fillRect(b2x - 18, boxY - 16, 36, 32);

    // Panah gaya aksi-reaksi
    ctx.strokeStyle = "#e53935";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(b1x + 18, boxY);
    ctx.lineTo(b1x + 54, boxY);
    ctx.stroke();

    ctx.strokeStyle = "#26a69a";
    ctx.beginPath();
    ctx.moveTo(b2x - 18, boxY);
    ctx.lineTo(b2x - 54, boxY);
    ctx.stroke();
  }

  // --- MODEL 2: TERMODINAMIKA (Teori Kinetik Gas Fullscreen) ---
  const gasAtoms = [];
  function initGas() {
    if (gasAtoms.length) return;
    for (let i = 0; i < 55; i++) {
      const speed = 1.3 + Math.random() * 3.0;
      const ang = Math.random() * Math.PI * 2;
      gasAtoms.push({
        x: 40 + Math.random() * (w - 80),
        y: 40 + Math.random() * (h - 80),
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed,
        r: 3.5 + Math.random() * 2.8,
        temp: speed
      });
    }
  }

  function renderTermodinamika(isLight) {
    initGas();
    const boxL = 15, boxR = w - 15, boxT = 15, boxB = h - 15;

    // Dinding wadah termodinamika fullscreen
    ctx.strokeStyle = isLight ? "rgba(40, 60, 100, 0.14)" : "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(boxL, boxT, boxR - boxL, boxB - boxT);

    // Gelombang termal sinusoidal halus di latar
    ctx.strokeStyle = isLight ? "rgba(210, 100, 40, 0.12)" : "rgba(255, 140, 50, 0.08)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let x = boxL; x <= boxR; x += 8) {
      const y = h * 0.5 + Math.sin(x * 0.015 + tGlobal * 1.5) * (h * 0.12);
      if (x === boxL) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Partikel gas molekul
    gasAtoms.forEach(a => {
      a.x += a.vx;
      a.y += a.vy;

      if (a.x - a.r < boxL) { a.x = boxL + a.r; a.vx = -a.vx; }
      if (a.x + a.r > boxR) { a.x = boxR - a.r; a.vx = -a.vx; }
      if (a.y - a.r < boxT) { a.y = boxT + a.r; a.vy = -a.vy; }
      if (a.y + a.r > boxB) { a.y = boxB - a.r; a.vy = -a.vy; }

      // Warna sesuai kecepatan
      const isHot = a.temp > 2.6;
      ctx.fillStyle = isHot ? (isLight ? "#b36200" : "#ff9800") : (isLight ? "#254cb8" : "#4fc3f7");

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();

      // Jejak kecepatan kecil
      ctx.strokeStyle = ctx.fillStyle;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(a.x - a.vx * 3.8, a.y - a.vy * 3.8);
      ctx.stroke();
      ctx.globalAlpha = 1.0;
    });
  }


  // --- MODEL 3: FLUIDA (Aliran Dinamis, Gelombang, Gelembung & Streamline Fullscreen) ---
  const fluidaBubbles = [];
  const fluidaStreamlines = [];
  let fluidaInit = false;

  function initFluida() {
    if (fluidaInit) return;
    fluidaInit = true;
    // Gelembung naik ke atas
    for (let i = 0; i < 40; i++) {
      fluidaBubbles.push({
        x: Math.random() * w,
        y: h + Math.random() * h,
        r: 2.5 + Math.random() * 7,
        vy: -(0.5 + Math.random() * 1.8),
        vx: (Math.random() - 0.5) * 0.5,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.3 + Math.random() * 0.5
      });
    }
    // Partikel streamline aliran horizontal
    for (let i = 0; i < 20; i++) {
      fluidaStreamlines.push({
        x: Math.random() * w,
        y: h * (0.3 + Math.random() * 0.5),
        vx: 1.2 + Math.random() * 2.0,
        trail: [],
        colorIdx: i % 4
      });
    }
  }

  function renderFluida(isLight) {
    initFluida();

    const COLORS = isLight
      ? ["#0369a1", "#0284c7", "#0ea5e9", "#38bdf8"]
      : ["#38bdf8", "#7dd3fc", "#0ea5e9", "#06b6d4"];

    // --- Gelombang sinusoidal berlapis (permukaan air) ---
    const waveY = h * 0.62;
    for (let layer = 0; layer < 3; layer++) {
      const amp = (18 - layer * 5) * (h / 600);
      const freq = 0.012 + layer * 0.006;
      const speed = (2.2 - layer * 0.5);
      const alpha = isLight ? (0.22 - layer * 0.05) : (0.28 - layer * 0.06);
      ctx.strokeStyle = isLight
        ? `rgba(2, 132, 199, ${alpha})`
        : `rgba(56, 189, 248, ${alpha})`;
      ctx.lineWidth = 2.5 - layer * 0.6;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 4) {
        const y = waveY + layer * 14 + Math.sin(x * freq - tGlobal * speed) * amp
          + Math.sin(x * freq * 1.7 + tGlobal * (speed * 0.6)) * (amp * 0.4);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // --- Streamline partikel aliran horizontal ---
    fluidaStreamlines.forEach(p => {
      p.x += p.vx;
      if (p.x > w + 20) {
        p.x = -20;
        p.trail = [];
        p.y = h * (0.25 + Math.random() * 0.55);
      }
      p.trail.push({ x: p.x, y: p.y });
      if (p.trail.length > 22) p.trail.shift();

      if (p.trail.length > 1) {
        ctx.beginPath();
        p.trail.forEach((pt, ti) => {
          if (ti === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.strokeStyle = COLORS[p.colorIdx];
        ctx.lineWidth = 1.6;
        ctx.globalAlpha = isLight ? 0.35 : 0.5;
        ctx.stroke();
        ctx.globalAlpha = 1.0;
      }

      // Titik partikel
      ctx.fillStyle = COLORS[p.colorIdx];
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.8, 0, Math.PI * 2);
      ctx.fill();
    });

    // --- Gelembung naik (bubble rising) ---
    fluidaBubbles.forEach(b => {
      b.y += b.vy;
      b.x += b.vx + Math.sin(tGlobal * 1.5 + b.phase) * 0.4;
      if (b.y + b.r < 0) {
        b.y = h + b.r + Math.random() * 60;
        b.x = Math.random() * w;
      }
      const alphaVal = isLight ? b.alpha * 0.6 : b.alpha;
      ctx.strokeStyle = isLight
        ? `rgba(2, 132, 199, ${alphaVal})`
        : `rgba(125, 211, 252, ${alphaVal})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.stroke();

      // Kilau dalam gelembung
      ctx.fillStyle = isLight
        ? `rgba(255, 255, 255, ${alphaVal * 0.4})`
        : `rgba(255, 255, 255, ${alphaVal * 0.3})`;
      ctx.beginPath();
      ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.28, 0, Math.PI * 2);
      ctx.fill();
    });

    // --- Pipa Venturimeter (penyempitan aliran tengah layar) ---
    const pipeY = h * 0.42;
    const pipeH = Math.min(50, h * 0.085);
    const neckX1 = w * 0.38, neckX2 = w * 0.62;
    const neckDrop = pipeH * 0.5;

    ctx.strokeStyle = isLight ? "rgba(3, 105, 161, 0.3)" : "rgba(14, 165, 233, 0.35)";
    ctx.lineWidth = 1.8;

    // Dinding atas pipa
    ctx.beginPath();
    ctx.moveTo(0, pipeY - pipeH);
    ctx.lineTo(neckX1, pipeY - pipeH);
    ctx.bezierCurveTo(neckX1 + 40, pipeY - pipeH, neckX2 - 40, pipeY - pipeH + neckDrop, neckX2, pipeY - pipeH + neckDrop);
    ctx.lineTo(w, pipeY - pipeH + neckDrop);
    ctx.stroke();

    // Dinding bawah pipa
    ctx.beginPath();
    ctx.moveTo(0, pipeY);
    ctx.lineTo(neckX1, pipeY);
    ctx.bezierCurveTo(neckX1 + 40, pipeY, neckX2 - 40, pipeY - neckDrop, neckX2, pipeY - neckDrop);
    ctx.lineTo(w, pipeY - neckDrop);
    ctx.stroke();

    // Partikel yang bergerak cepat di leher pipa
    const neckMidX = (neckX1 + neckX2) / 2;
    const neckMidY = pipeY - pipeH * 0.5 + neckDrop * 0.5;
    for (let j = 0; j < 5; j++) {
      const pt = (tGlobal * 0.6 + j * 0.2) % 1.0;
      const px2 = neckX1 + (neckX2 - neckX1) * pt;
      const py2 = pipeY - pipeH * 0.5 + neckDrop * pt * 0.5;
      ctx.fillStyle = isLight ? "#0ea5e9" : "#7dd3fc";
      ctx.beginPath();
      ctx.arc(px2, py2, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // --- MODEL 3: GELOMBANG (Superposisi Gelombang & Riak Fullscreen) ---
  function renderGelombang(isLight) {
    const cy = h * 0.52;
    const waveAmp = Math.min(50, h * 0.09);

    // Gelombang 1 (berjalan ke kanan)
    ctx.strokeStyle = isLight ? "rgba(54, 96, 216, 0.38)" : "rgba(108, 142, 245, 0.42)";
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 5) {
      const y = cy + Math.sin(x * 0.018 - tGlobal * 3.0) * waveAmp;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Gelombang 2 (berjalan ke kiri)
    ctx.strokeStyle = isLight ? "rgba(158, 114, 8, 0.32)" : "rgba(201, 168, 76, 0.38)";
    ctx.beginPath();
    for (let x = 0; x <= w; x += 5) {
      const y = cy + Math.sin(x * 0.018 + tGlobal * 3.0) * waveAmp;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Gelombang Superposisi Hasil (Standing Wave)
    ctx.strokeStyle = isLight ? "#254cb8" : "#8db2f8";
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 5) {
      const y1 = Math.sin(x * 0.018 - tGlobal * 3.0) * waveAmp;
      const y2 = Math.sin(x * 0.018 + tGlobal * 3.0) * waveAmp;
      const ySuper = cy + (y1 + y2) * 0.85;
      if (x === 0) ctx.moveTo(x, ySuper);
      else ctx.lineTo(x, ySuper);
    }
    ctx.stroke();

    // Node & Titik Partikel Berosilasi
    const stepX = Math.max(50, w / 16);
    for (let x = stepX / 2; x < w; x += stepX) {
      const y1 = Math.sin(x * 0.018 - tGlobal * 3.0) * waveAmp;
      const y2 = Math.sin(x * 0.018 + tGlobal * 3.0) * waveAmp;
      const py = cy + (y1 + y2) * 0.85;

      ctx.fillStyle = isLight ? "#9e7208" : "#c9a84c";
      ctx.beginPath();
      ctx.arc(x, py, 4.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // --- MODEL 4: OPTIK (Pembiasan Prisma & Dispersi Spektrum Fullscreen) ---
  function renderOptik(isLight) {
    const px = w * 0.48;
    const py = h * 0.48;
    const prismH = Math.min(220, h * 0.35);
    const prismW = Math.min(240, w * 0.22);

    // Prisma Kaca Segitiga
    ctx.strokeStyle = isLight ? "rgba(40, 70, 130, 0.45)" : "rgba(160, 200, 255, 0.55)";
    ctx.fillStyle = isLight ? "rgba(220, 235, 255, 0.25)" : "rgba(30, 50, 90, 0.2)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(px, py - prismH * 0.6);
    ctx.lineTo(px - prismW * 0.5, py + prismH * 0.4);
    ctx.lineTo(px + prismW * 0.5, py + prismH * 0.4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Sinar Datang Putih / Kuning dari ujung kiri layar
    const inStartX = 0;
    const inStartY = py + prismH * 0.15;
    const inHitX = px - prismW * 0.22;
    const inHitY = py + 8;

    ctx.strokeStyle = isLight ? "#222222" : "#ffffff";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(inStartX, inStartY);
    ctx.lineTo(inHitX, inHitY);
    ctx.stroke();

    // Spektrum Warna Pelangi (Dispersi Snellius)
    const SPEKTRUM = [
      { c: "#ff4d4d", dy: -45 }, // Merah
      { c: "#ff944d", dy: -28 }, // Jingga
      { c: "#ffd11a", dy: -12 }, // Kuning
      { c: "#33cc33", dy: 4 },   // Hijau
      { c: "#3399ff", dy: 22 },  // Biru
      { c: "#9933ff", dy: 40 }   // Ungu
    ];

    SPEKTRUM.forEach(sp => {
      const exitX = px + prismW * 0.2 + sp.dy * 0.12;
      const exitY = py + 12 + sp.dy * 0.28;
      const endX = w;
      const endY = py + sp.dy * 3.2;

      // Sinar di dalam prisma
      ctx.strokeStyle = sp.c;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(inHitX, inHitY);
      ctx.lineTo(exitX, exitY);
      ctx.stroke();

      // Sinar keluar berdispersi hingga ujung kanan layar
      ctx.strokeStyle = sp.c;
      ctx.lineWidth = 3.0;
      ctx.beginPath();
      ctx.moveTo(exitX, exitY);
      ctx.lineTo(endX, endY);
      ctx.stroke();
    });
  }

  // --- MODEL 5: LISTRIK & MAGNET (Dipol Garis Gaya Medan Fullscreen) ---
  function renderListrik(isLight) {
    const c1x = w * 0.32;
    const c2x = w * 0.68;
    const cy = h * 0.5;
    const maxSpread = Math.min(240, h * 0.36);

    // Garis Medan Listrik Melengkung
    const linesCount = 10;
    for (let i = 1; i <= linesCount; i++) {
      const spread = (i / linesCount) * maxSpread;
      ctx.strokeStyle = isLight ? "rgba(54, 96, 216, 0.26)" : "rgba(108, 142, 245, 0.32)";
      ctx.lineWidth = 1.6;

      // Lengkung atas
      ctx.beginPath();
      ctx.moveTo(c1x, cy);
      ctx.bezierCurveTo(c1x + 40, cy - spread, c2x - 40, cy - spread, c2x, cy);
      ctx.stroke();

      // Lengkung bawah
      ctx.beginPath();
      ctx.moveTo(c1x, cy);
      ctx.bezierCurveTo(c1x + 40, cy + spread, c2x - 40, cy + spread, c2x, cy);
      ctx.stroke();
    }

    // Partikel elektron mengalir di sepanjang garis
    for (let j = 0; j < 8; j++) {
      const pt = (tGlobal * 0.35 + j * 0.125) % 1.0;
      const px = c1x + (c2x - c1x) * pt;
      const pyCur = cy - Math.sin(pt * Math.PI) * (maxSpread * 0.75);

      ctx.fillStyle = isLight ? "#d97706" : "#ffd54f";
      ctx.beginPath();
      ctx.arc(px, pyCur, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Muatan Positif (+Q)
    ctx.fillStyle = isLight ? "#b45309" : "#e8b647";
    ctx.beginPath();
    ctx.arc(c1x, cy, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 18px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("+", c1x, cy);

    // Muatan Negatif (-Q)
    ctx.fillStyle = isLight ? "#254cb8" : "#4fc3f7";
    ctx.beginPath();
    ctx.arc(c2x, cy, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.fillText("-", c2x, cy);
  }

  // --- MODEL 6: FISIKA MODERN (Model Atom Bohr Kuantum Fullscreen) ---
  function renderModern(isLight) {
    const cx = w * 0.5;
    const cy = h * 0.5;

    // Orbit-orbit kuantum Bohr (n = 1, 2, 3)
    const baseR = Math.min(w, h) * 0.15;
    const orbits = [baseR, baseR * 1.85, baseR * 2.8];

    orbits.forEach((r, idx) => {
      ctx.strokeStyle = isLight ? "rgba(40, 70, 130, 0.25)" : "rgba(255, 255, 255, 0.18)";
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.ellipse(cx, cy, r, r * 0.55, -0.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Elektron mengorbit
      const speed = 2.4 / (idx + 1);
      const angle = tGlobal * speed + idx * 1.8;
      const ex = cx + Math.cos(angle) * r;
      const ey = cy + Math.sin(angle) * (r * 0.55);

      ctx.fillStyle = isLight ? "#254cb8" : "#4fc3f7";
      ctx.beginPath();
      ctx.arc(ex, ey, 5.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Inti Atom (Nukleus p+ dan n0)
    ctx.fillStyle = isLight ? "#9e7208" : "#c9a84c";
    ctx.beginPath();
    ctx.arc(cx, cy, 16, 0, Math.PI * 2);
    ctx.fill();

    // Emisi Gelombang Foton (E = h*f) melesat keluar melintasi layar
    const photonT = (tGlobal * 0.55) % 1.6;
    const px = cx + Math.cos(1.2) * (orbits[0] + photonT * (w * 0.38));
    const py = cy + Math.sin(1.2) * (orbits[0] + photonT * (w * 0.38));

    ctx.strokeStyle = isLight ? "#b45309" : "#ffb74d";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let s = -24; s <= 24; s += 2) {
      const sx = px + s;
      const sy = py + Math.sin(s * 0.4 + tGlobal * 10) * 7;
      if (s === -24) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();

    ctx.fillStyle = isLight ? "#b45309" : "#ffb74d";
    ctx.font = 'bold 12px "Inter", sans-serif';
    ctx.textAlign = "left";
    ctx.fillText("E = h·f", px + 28, py);
  }

  // --- MODEL 6: MEKANIKA BENDA TEGAR (Rotasi, Inersia & Torsi Fullscreen) ---
  function renderTegar(isLight) {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const baseR = Math.min(w, h) * 0.22;

    // Lingkaran Orbit Rotasi Luar
    ctx.strokeStyle = isLight ? "rgba(99, 102, 241, 0.22)" : "rgba(165, 180, 252, 0.16)";
    ctx.lineWidth = 1.6;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.arc(cx, cy, baseR * 1.35, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Roda Flywheel Berputar (Gigi-Gigi & Spokes)
    ctx.save();
    ctx.translate(cx, cy);
    const rotSpeed = tGlobal * 1.2;
    ctx.rotate(rotSpeed);

    // Cincin Luar Roda
    ctx.strokeStyle = isLight ? "#4f46e5" : "#818cf8";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, 0, baseR, 0, Math.PI * 2);
    ctx.stroke();

    // Roda Gigi (Gigi-Gigi Roda Luar)
    const numTeeth = 16;
    for (let i = 0; i < numTeeth; i++) {
      const a = (i * Math.PI * 2) / numTeeth;
      const tx = Math.cos(a) * (baseR + 6);
      const ty = Math.sin(a) * (baseR + 6);
      ctx.fillStyle = isLight ? "#6366f1" : "#a5b4fc";
      ctx.beginPath();
      ctx.arc(tx, ty, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Jari-Jari Roda (Spokes)
    ctx.strokeStyle = isLight ? "rgba(79, 70, 229, 0.45)" : "rgba(165, 180, 252, 0.4)";
    ctx.lineWidth = 2.2;
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * baseR, Math.sin(a) * baseR);
      ctx.stroke();
    }

    // Poros Poros Roda (Axle Hub)
    const hubGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, 22);
    hubGrad.addColorStop(0, "#f59e0b");
    hubGrad.addColorStop(1, isLight ? "#b45309" : "#78350f");
    ctx.fillStyle = hubGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Vektor Gaya Torsi Tangensial (F)
    const arrowA = -rotSpeed + Math.PI / 2;
    const ax = cx + Math.cos(arrowA) * baseR;
    const ay = cy + Math.sin(arrowA) * baseR;
    const tangX = -Math.sin(arrowA);
    const tangY = Math.cos(arrowA);

    ctx.strokeStyle = "#e11d48";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(ax + tangX * 60, ay + tangY * 60);
    ctx.stroke();

    // Kepala Panah Vektor Gaya
    const headX = ax + tangX * 60;
    const headY = ay + tangY * 60;
    const angleHead = Math.atan2(tangY, tangX);
    ctx.fillStyle = "#e11d48";
    ctx.beginPath();
    ctx.moveTo(headX, headY);
    ctx.lineTo(headX - 12 * Math.cos(angleHead - Math.PI / 6), headY - 12 * Math.sin(angleHead - Math.PI / 6));
    ctx.lineTo(headX - 12 * Math.cos(angleHead + Math.PI / 6), headY - 12 * Math.sin(angleHead + Math.PI / 6));
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#e11d48";
    ctx.font = 'bold 12px "Inter", sans-serif';
    ctx.fillText("τ = F·r·sin θ", headX + 10, headY);

    // Persamaan Inersia & Keseimbangan Melayang
    ctx.fillStyle = isLight ? "#4f46e5" : "#c7d2fe";
    ctx.font = '600 13px ui-monospace, monospace';
    ctx.textAlign = "center";
    ctx.fillText("I = k·M·R²  |  Στ = 0", cx, cy + baseR + 38);
  }

  // --- MODEL 7: GELOMBANG & BUNYI (Gelombang Mekanik, Doppler & Resonansi Akustik) ---
  function renderGelombang(isLight) {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const baseColor = isLight ? "#0891b2" : "#22d3ee";
    const accentColor = isLight ? "#0284c7" : "#38bdf8";
    const subColor = isLight ? "rgba(6, 182, 212, 0.25)" : "rgba(34, 211, 238, 0.2)";

    // 1. Gelombang Sinusoidal Berjalan Melintang
    const waveCount = 3;
    for (let wi = 0; wi < waveCount; wi++) {
      const amp = 35 + wi * 22;
      const freq = 0.008 - wi * 0.0018;
      const speed = (tGlobal * (1.8 + wi * 0.6)) * (wi % 2 === 0 ? 1 : -0.8);
      const yOffset = cy + (wi - 1) * 70;

      ctx.beginPath();
      ctx.lineWidth = 2.4 - wi * 0.4;
      ctx.strokeStyle = wi === 0 ? baseColor : (wi === 1 ? accentColor : subColor);
      if (wi === 2) ctx.setLineDash([8, 8]);
      else ctx.setLineDash([]);

      for (let x = 0; x <= w; x += 6) {
        const y = yOffset + Math.sin(x * freq + speed) * amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 2. Muka Gelombang Sferis Efek Doppler Bergerak
    const dopplerSrcX = cx + Math.sin(tGlobal * 0.8) * (w * 0.18);
    const dopplerSrcY = cy - 20;
    const numRipples = 6;
    for (let r = 1; r <= numRipples; r++) {
      const rad = ((tGlobal * 70 + r * 45) % 240);
      const progress = rad / 240;
      const op = Math.max(0, 1 - progress) * (isLight ? 0.45 : 0.6);
      const shiftX = dopplerSrcX - Math.cos(tGlobal * 0.8) * (rad * 0.45);
      
      ctx.beginPath();
      ctx.arc(shiftX, dopplerSrcY, rad, 0, Math.PI * 2);
      ctx.strokeStyle = isLight ? `rgba(8, 145, 178, ${op})` : `rgba(103, 232, 249, ${op})`;
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }

    // Sumber Bunyi Doppler (Pusat Titik Bergetar)
    ctx.beginPath();
    ctx.arc(dopplerSrcX, dopplerSrcY, 7, 0, Math.PI * 2);
    ctx.fillStyle = isLight ? "#0e7490" : "#67e8f9";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(dopplerSrcX, dopplerSrcY, 13 + Math.sin(tGlobal * 8) * 3, 0, Math.PI * 2);
    ctx.strokeStyle = isLight ? "rgba(6, 182, 212, 0.4)" : "rgba(34, 211, 238, 0.5)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // 3. Partikel Osilasi Longitudinal / Akustik Kolom Udara
    const numP = 28;
    for (let p = 0; p < numP; p++) {
      const baseX = (w / numP) * p + 15;
      const osilasiX = Math.sin(tGlobal * 3.5 + p * 0.5) * 16;
      const py = cy + 130 + Math.sin(p * 1.2) * 18;

      ctx.beginPath();
      ctx.arc(baseX + osilasiX, py, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = isLight ? "rgba(14, 116, 144, 0.6)" : "rgba(165, 243, 252, 0.75)";
      ctx.fill();
    }

    // 4. Rumus Karakteristik Bunyi
    ctx.fillStyle = isLight ? "#0e7490" : "#a5f3fc";
    ctx.font = '600 13px ui-monospace, monospace';
    ctx.textAlign = "center";
    ctx.fillText("v = λ·f  |  f_p = f_s·(v±v_p)/(v∓v_s)  |  TI = 10 log(I/I₀)", cx, cy + 185);
  }

  // --- MODEL 8: USAHA & ENERGI (Lintasan Konservasi Energi Mekanik & Pertukaran Ep-Ek) ---
  function renderUsaha(isLight) {
    const cx = w * 0.5;
    const cy = h * 0.52;
    const ampY = Math.min(88, h * 0.14);

    // 1. Lintasan Lembah-Bukit Kekekalan Energi Mekanik
    const trackLeft = w * 0.08;
    const trackRight = w * 0.92;
    const trackW = trackRight - trackLeft;
    const yAt = (u) => {
      // u in [0, 1] -> lintasan lembah ganda halus dengan puncak kiri-kanan
      return cy - ampY * Math.cos(u * Math.PI * 2.0) * 0.72 + ampY * 0.22 * Math.sin(u * Math.PI * 4.0);
    };

    ctx.beginPath();
    for (let i = 0; i <= 90; i++) {
      const u = i / 90;
      const px = trackLeft + u * trackW;
      const py = yAt(u);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = isLight ? "rgba(5, 150, 105, 0.38)" : "rgba(52, 211, 153, 0.48)";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Garis acuan lantai terendah (h = 0)
    const yBase = cy + ampY * 0.95;
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = isLight ? "rgba(15, 23, 42, 0.14)" : "rgba(148, 163, 184, 0.22)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(trackLeft, yBase);
    ctx.lineTo(trackRight, yBase);
    ctx.stroke();
    ctx.setLineDash([]);

    // 2. Beberapa Partikel Energi Meluncur Harmonik (Pertukaran Ep <-> Ek)
    for (let b = 0; b < 3; b++) {
      const u = 0.5 + 0.44 * Math.sin(tGlobal * 0.85 + b * 2.09);
      const bx = trackLeft + u * trackW;
      const by = yAt(u);
      const hRatio = Math.max(0, Math.min(1, (yBase - by) / (ampY * 1.85)));
      const kRatio = 1 - hRatio;

      // Jejak vektor kecepatan tangensial proporsional sqrt(Ek)
      const velDir = Math.cos(tGlobal * 0.85 + b * 2.09) >= 0 ? 1 : -1;
      const arrowLen = (18 + kRatio * 34) * velDir;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + arrowLen, by);
      ctx.strokeStyle = isLight ? "rgba(217, 119, 6, 0.72)" : "rgba(251, 191, 36, 0.85)";
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Aura bola energi
      const grad = ctx.createRadialGradient(bx, by, 2, bx, by, 22);
      grad.addColorStop(0, isLight ? "rgba(16, 185, 129, 0.95)" : "rgba(110, 231, 183, 0.95)");
      grad.addColorStop(1, "rgba(16, 185, 129, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(bx, by, 22, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(bx, by, 7, 0, Math.PI * 2);
      ctx.fillStyle = isLight ? "#059669" : "#34d399";
      ctx.fill();
    }

    // 3. Pegas & Bar Energi Konservatif di Sisi Bawah
    const barW = Math.min(260, w * 0.42);
    const barX = cx - barW * 0.5;
    const barY = yBase + 28;
    const fEk = 0.5 + 0.42 * Math.sin(tGlobal * 1.7);
    ctx.fillStyle = isLight ? "rgba(15,23,42,0.08)" : "rgba(255,255,255,0.08)";
    ctx.fillRect(barX, barY, barW, 8);
    ctx.fillStyle = isLight ? "#059669" : "#34d399";
    ctx.fillRect(barX, barY, barW * (1 - fEk), 8);
    ctx.fillStyle = isLight ? "#d97706" : "#fbbf24";
    ctx.fillRect(barX + barW * (1 - fEk), barY, barW * fEk, 8);

    // 4. Rumus Karakteristik Usaha & Energi
    ctx.fillStyle = isLight ? "#047857" : "#6ee7b7";
    ctx.font = '600 13px ui-monospace, monospace';
    ctx.textAlign = "center";
    ctx.fillText("W = F·s·cos θ  |  Em = Ep + Ek = Konstan  |  P = W/t", cx, barY + 34);
  }

  // --- LOOP ANIMASI UTAMA ---
  function loop(ts) {
    if (!c || !isBerjalan) {
      return;
    }

    const mobileMode = isMobileLatar();
    if (mobileMode) {
      // Batasi ~26 FPS di ponsel agar scroll & geser kartu tetap mulus tanpa lag
      if (ts && ts - lastMobileTs < 38) {
        animId = requestAnimationFrame(loop);
        return;
      }
      lastMobileTs = ts || performance.now();
    }

    tGlobal += mobileMode ? 0.024 : 0.016;
    const isLight = document.documentElement.getAttribute("data-tema") === "light";

    if (mobileMode) {
      if (c.style.display !== "none") c.style.display = "none";
      const activeCard = panggung && panggung.children[aktifIndex];
      const cardCanvas = activeCard ? activeCard.querySelector(".kartu-bg-canvas") : null;
      if (!cardCanvas) {
        animId = requestAnimationFrame(loop);
        return;
      }
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      const cw = cardCanvas.clientWidth || 260;
      const ch = cardCanvas.clientHeight || 360;
      const tw = Math.round(cw * dpr);
      const th = Math.round(ch * dpr);
      if (cardCanvas.width !== tw || cardCanvas.height !== th) {
        cardCanvas.width = tw;
        cardCanvas.height = th;
      }
      ctx = cardCanvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      w = cw;
      h = ch;
      ctx.clearRect(0, 0, w, h);
    } else {
      if (c.style.display !== "block") c.style.display = "block";
      ctx = c.getContext("2d");
      resize();
      ctx.clearRect(0, 0, w, h);
    }

    const RENDER_MAP = {
      gerak: renderKinematika,
      dinamika: renderDinamika,
      usaha: renderUsaha,
      termodinamika: renderTermodinamika,
      fluida: renderFluida,
      optik: renderOptik,
      tegar: renderTegar,
      gelombang: renderGelombang,
      listrik: renderListrik,
      modern: renderModern
    };

    const renderFns = [
      renderKinematika,
      renderDinamika,
      renderUsaha,
      renderTermodinamika,
      renderFluida,
      renderOptik,
      renderTegar,
      renderGelombang,
      renderListrik,
      renderModern
    ];

    const fn = (aktifBabId && RENDER_MAP[aktifBabId]) || renderFns[aktifIndex % renderFns.length] || renderKinematika;
    fn(isLight);

    animId = requestAnimationFrame(loop);
  }

  let isBerjalan = false;

  function resume() {
    if (isBerjalan) return;
    isBerjalan = true;
    if (!isMobileLatar()) {
      c.style.display = "block";
      resize();
    } else {
      c.style.display = "none";
    }
    cancelAnimationFrame(animId);
    animId = requestAnimationFrame(loop);
  }

  function pause() {
    isBerjalan = false;
    cancelAnimationFrame(animId);
    animId = 0;
    c.getContext("2d").clearRect(0, 0, c.width, c.height);
    c.style.display = "none";
  }

  // Inisialisasi awal tag & jalankan hanya jika saat awal berada di beranda
  updateTag(0, "gerak");
  const initialHash = location.hash;
  const initialBukanBeranda = ["#gerak", "#dinamika", "#usaha", "#termodinamika", "#fluida", "#optik", "#listrik", "#tegar", "#gelombang", "#latihan", "#review", "#statistik", "#sandbox", "#pencapaian"].includes(initialHash);
  if (!initialBukanBeranda) {
    resume();
  } else {
    c.style.display = "none";
  }

  return {
    setBab: (idx, babId) => {
      aktifIndex = idx;
      if (babId) aktifBabId = babId;
      updateTag(idx, babId);
    },
    resume,
    pause,
    get berjalan() {
      return isBerjalan;
    }
  };
})();

window.AnimasiLatarBab = AnimasiLatarBab;

// Hubungkan perubahan carousel ke latar animasi
function perbaruiLatarBab(idx) {
  if (AnimasiLatarBab && typeof AnimasiLatarBab.setBab === "function") {
    const babObj = BAB[idx];
    AnimasiLatarBab.setBab(idx, babObj ? babObj.id : undefined);
  }
}

/* ==========================================================================
   SISTEM GESER SUB-BAB & KONTROL NAVIGASI (Desktop & Mobile)
   ========================================================================== */
function inisialisasiSistemGeserSubbab() {
  const allNavs = document.querySelectorAll(".subbab-nav");

  allNavs.forEach(nav => {
    if (nav.dataset.geserInitialized) return;
    nav.dataset.geserInitialized = "true";

    // 1. Bungkus nav di dalam .subbab-scroll-wrapper jika belum
    let wrapper = nav.closest(".subbab-scroll-wrapper");
    if (!wrapper) {
      const parent = nav.parentElement;
      wrapper = document.createElement("div");
      wrapper.className = "subbab-scroll-wrapper";
      parent.insertBefore(wrapper, nav);
      wrapper.appendChild(nav);

      // 2. Buat tombol panah geser kiri & kanan
      const btnKiri = document.createElement("button");
      btnKiri.className = "subbab-geser-arrow kiri tersembunyi";
      btnKiri.setAttribute("aria-label", "Geser sub-bab ke kiri");
      btnKiri.setAttribute("title", "Geser ke kiri");
      btnKiri.setAttribute("type", "button");
      btnKiri.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>`;

      const btnKanan = document.createElement("button");
      btnKanan.className = "subbab-geser-arrow kanan";
      btnKanan.setAttribute("aria-label", "Geser sub-bab ke kanan");
      btnKanan.setAttribute("title", "Geser ke kanan");
      btnKanan.setAttribute("type", "button");
      btnKanan.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>`;

      wrapper.insertBefore(btnKiri, nav);
      wrapper.appendChild(btnKanan);

      // Handler klik panah
      btnKiri.onclick = (e) => {
        e.stopPropagation();
        nav.scrollBy({ left: -260, behavior: "smooth" });
      };
      btnKanan.onclick = (e) => {
        e.stopPropagation();
        nav.scrollBy({ left: 260, behavior: "smooth" });
      };

      nav._btnKiri = btnKiri;
      nav._btnKanan = btnKanan;
    }

    function updateArrowVisibility() {
      if (!nav._btnKiri || !nav._btnKanan) return;
      const maxScroll = nav.scrollWidth - nav.clientWidth;
      if (maxScroll <= 4) {
        nav._btnKiri.classList.add("tersembunyi");
        nav._btnKanan.classList.add("tersembunyi");
        return;
      }
      nav._btnKiri.classList.toggle("tersembunyi", nav.scrollLeft <= 5);
      nav._btnKanan.classList.toggle("tersembunyi", nav.scrollLeft >= maxScroll - 5);
    }

    nav.addEventListener("scroll", updateArrowVisibility, { passive: true });
    window.addEventListener("resize", updateArrowVisibility, { passive: true });
    nav._updateArrows = updateArrowVisibility;

    // 3. Tambahkan tombol "Sub-bab Sebelumnya" & "Sub-bab Berikutnya" di .subbab-nav-header
    const wadah = nav.closest(".subbab-nav-wadah");
    const header = wadah ? wadah.querySelector(".subbab-nav-header") : null;
    if (header && !header.querySelector(".subbab-nav-langkah")) {
      const navLangkah = document.createElement("div");
      navLangkah.className = "subbab-nav-langkah";
      navLangkah.innerHTML = `
        <button type="button" class="subbab-langkah-btn prev" title="Pindah ke sub-bab sebelumnya">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"></polyline></svg>
          <span>Sebelumnya</span>
        </button>
        <button type="button" class="subbab-langkah-btn next" title="Pindah ke sub-bab berikutnya">
          <span>Berikutnya</span>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </button>
      `;
      header.appendChild(navLangkah);

      const btnPrev = navLangkah.querySelector(".prev");
      const btnNext = navLangkah.querySelector(".next");

      function updateLangkahButtons() {
        const btns = Array.from(nav.querySelectorAll(".subbab-btn"));
        const activeIdx = btns.findIndex(b => b.classList.contains("aktif"));
        if (activeIdx === -1) return;
        btnPrev.disabled = activeIdx === 0;
        btnNext.disabled = activeIdx === btns.length - 1;
      }

      btnPrev.onclick = () => {
        const btns = Array.from(nav.querySelectorAll(".subbab-btn"));
        const activeIdx = btns.findIndex(b => b.classList.contains("aktif"));
        if (activeIdx > 0) {
          btns[activeIdx - 1].click();
        }
      };

      btnNext.onclick = () => {
        const btns = Array.from(nav.querySelectorAll(".subbab-btn"));
        const activeIdx = btns.findIndex(b => b.classList.contains("aktif"));
        if (activeIdx < btns.length - 1) {
          btns[activeIdx + 1].click();
        }
      };

      nav._updateLangkah = updateLangkahButtons;

      // Pantau perubahan class aktif pada tombol
      const observer = new MutationObserver(() => {
        updateLangkahButtons();
        updateArrowVisibility();
        const aktif = nav.querySelector(".subbab-btn.aktif");
        if (aktif) {
          aktif.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
        }
      });
      observer.observe(nav, { subtree: true, attributes: true, attributeFilter: ["class"] });
      updateLangkahButtons();
    }

    // 4. Mouse wheel horizontal scrolling
    nav.addEventListener("wheel", (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        nav.scrollLeft += e.deltaY * 0.9;
        updateArrowVisibility();
      }
    }, { passive: false });

    // 5. Drag-to-scroll dengan mouse (PC drag support - efisien & bebas lag)
    let isDown = false;
    let startX = 0;
    let scrollStart = 0;
    let hasDragged = false;

    const onNavMouseMove = (e) => {
      if (!isDown) return;
      const x = e.pageX - nav.offsetLeft;
      const walk = (x - startX) * 1.3;
      if (Math.abs(walk) > 5) {
        hasDragged = true;
      }
      nav.scrollLeft = scrollStart - walk;
      updateArrowVisibility();
    };

    const onNavMouseUp = () => {
      if (isDown) {
        isDown = false;
        window.removeEventListener("mousemove", onNavMouseMove);
        window.removeEventListener("mouseup", onNavMouseUp);
      }
    };

    nav.addEventListener("mousedown", (e) => {
      isDown = true;
      hasDragged = false;
      startX = e.pageX - nav.offsetLeft;
      scrollStart = nav.scrollLeft;
      window.addEventListener("mousemove", onNavMouseMove, { passive: true });
      window.addEventListener("mouseup", onNavMouseUp, { passive: true });
    });

    // Mencegah trigger klik tombol saat mouse dilepas setelah drag
    nav.addEventListener("click", (e) => {
      if (hasDragged) {
        e.preventDefault();
        e.stopPropagation();
        hasDragged = false;
      }
    }, true);

    // Auto-scroll ke tombol aktif pertama kali
    setTimeout(() => {
      const aktif = nav.querySelector(".subbab-btn.aktif");
      if (aktif) {
        aktif.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
      updateArrowVisibility();
    }, 100);
  });
}

function perbaruiSistemGeserSubbab() {
  document.querySelectorAll(".subbab-nav").forEach(nav => {
    if (nav._updateArrows) nav._updateArrows();
    if (nav._updateLangkah) nav._updateLangkah();
    const aktif = nav.querySelector(".subbab-btn.aktif");
    if (aktif && nav.offsetParent !== null) {
      aktif.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  });
}

window.inisialisasiSistemGeserSubbab = inisialisasiSistemGeserSubbab;
window.perbaruiSistemGeserSubbab = perbaruiSistemGeserSubbab;

async function mulaiAplikasi() {
  bangunSubBabNav();
  bangunSubBabNavDinamika();
  if (typeof bangunSubBabNavTermodinamika === "function") bangunSubBabNavTermodinamika();
  if (typeof bangunSubBabNavOptik === "function") bangunSubBabNavOptik();
  if (typeof bangunSubBabNavListrik === "function") bangunSubBabNavListrik();
  if (typeof bangunSubBabNavFluida === "function") bangunSubBabNavFluida();
  if (typeof bangunSubBabNavTegar === "function") bangunSubBabNavTegar();
  if (typeof bangunSubBabNavGelombang === "function") bangunSubBabNavGelombang();
  if (typeof bangunSubBabNavUsaha === "function") bangunSubBabNavUsaha();
  inisialisasiSistemGeserSubbab();

  try {
    const res = await fetch("/api/bab");
    if (res.ok) {
      const data = await res.json();
      BAB = data.bab;
    } else {
      throw new Error("Gagal memuat API");
    }
  } catch (err) {
    // Fallback data bab mandiri
    BAB = [
      { id: "gerak", judul: "Kinematika Gerak", kelas: "Kelas X", rumus: "v = v₀ + a·t", ringkas: "GLBB, Gerak Jatuh Bebas, Gerak Vertikal Atas, dan Gerak Parabola.", g: ["#5375b4", "#8eaee0"], siap: true },
      { id: "dinamika", judul: "Dinamika Gerak", kelas: "Kelas X", rumus: "F = m·a", ringkas: "Gaya, inersia, aksi-reaksi, dan hukum Newton.", g: ["#657da9", "#a1b8dc"], siap: true },
      { id: "usaha", judul: "Usaha & Energi", kelas: "Kelas X", rumus: "W = F·s·cos θ | Em = Ep + Ek", ringkas: "Usaha gaya, energi kinetik, potensial gravitasi & pegas, kekekalan energi mekanik, dan daya.", g: ["#059669", "#34d399"], siap: true },
      { id: "termodinamika", judul: "Termodinamika", kelas: "Kelas XI", rumus: "ΔU = Q − W", ringkas: "Kalor, suhu, usaha, dan siklus Carnot.", g: ["#748ab3", "#adc3e4"], siap: true },
      { id: "fluida", judul: "Mekanika Fluida", kelas: "Kelas XI", rumus: "P = ρ·g·h | A₁v₁ = A₂v₂", ringkas: "Fluida statis, Pascal, Archimedes, Kontinuitas, dan asas Bernoulli.", g: ["#2563eb", "#38bdf8"], siap: true },
      { id: "optik", judul: "Optik Geometri & Fisis", kelas: "Kelas XI", rumus: "1/f = 1/s + 1/s′", ringkas: "Pemantulan, pembiasan, cermin, lensa, alat optik, dan polarisasi.", g: ["#5e6cae", "#a2afea"], siap: true },
      { id: "tegar", judul: "Mekanika Benda Tegar", kelas: "Kelas XI", rumus: "τ = I·α | ΣF = 0, Στ = 0", ringkas: "Torsi, momen inersia, titik berat, dinamika rotasi, dan keseimbangan statis.", g: ["#6366f1", "#a5b4fc"], siap: true },
      { id: "gelombang", judul: "Gelombang & Bunyi", kelas: "Kelas XI", rumus: "v = λ·f | f_p = f_s·(v±v_p)/(v∓v_s)", ringkas: "Gelombang berjalan, stasioner, resonansi pipa organa & dawai, efek Doppler, dan taraf intensitas bunyi.", g: ["#06b6d4", "#67e8f9"], siap: true },
      { id: "listrik", judul: "Listrik Statis & Dinamis", kelas: "Kelas XII", rumus: "F = k·q₁q₂/r² | V = I·R", ringkas: "Hukum Coulomb, medan listrik, kapasitor, Hukum Ohm, rangkaian Kirchhoff, dan daya listrik.", g: ["#5274ab", "#96b4e0"], siap: true },
    ];
  }

  bangunBeranda();
  muatPenguasaanBab();
  aturCarousel();
  inisialisasiTema();
  rute();
}

mulaiAplikasi();


/* ==========================================================================
   MODUL BAB TERMODINAMIKA (KELAS XI)
   Konsep:
   1. Suhu, Kalor & Keseimbangan Termal (Asas Black)
   2. Hukum-Hukum Termodinamika (ΔU = Q - W)
   3. Teori Kinetik Gas & 4 Proses (Isobarik, Isokhorik, Isotermis, Adiabatik)
   4. Mesin Carnot & Siklus Termal
   5. Penerapan Termodinamika (Mesin Pendingin Kulkas / AC & Turbin Uap)
   ========================================================================== */

const SUB_BAB_TERMODINAMIKA = {
  suhu_kalor: {
    nama: "Suhu, Kalor & Keseimbangan Termal",
    badge: "Asas Black",
    rumus: "Q = m·c·ΔT | Q_lepas = Q_terima",
    deskripsi: "Perpindahan kalor antar-benda bersuhu berbeda hingga mencapai kesetimbangan termal stabil.",
    spek: [
      { k: "m1", label: "Massa benda panas (m₁)", sat: "kg", min: 0.1, max: 2.0, awal: 0.5, step: 0.1, ket: "Massa zat cair/padat panas mula-mula." },
      { k: "t1", label: "Suhu awal panas (T₁)", sat: "°C", min: 50, max: 100, awal: 80, step: 1, ket: "Suhu awal zat panas sebelum dicampur." },
      { k: "m2", label: "Massa zat dingin (m₂)", sat: "kg", min: 0.1, max: 2.0, awal: 0.5, step: 0.1, ket: "Massa zat cair/padat dingin penerima kalor." },
      { k: "t2", label: "Suhu awal dingin (T₂)", sat: "°C", min: 0, max: 40, awal: 20, step: 1, ket: "Suhu awal zat dingin sebelum dicampur." }
    ],
    materi: `
      <h2>Suhu, Kalor, dan Keseimbangan Termal</h2>
      <p><strong>Suhu</strong> adalah derajat energi kinetik rata-rata partikel dalam suatu zat, sedangkan <strong>kalor (Q)</strong> adalah energi termal yang berpindah secara spontan dari benda bersuhu lebih tinggi ke benda bersuhu lebih rendah.</p>
      
      <div class="sorot-rumus">
        <span class="label-rumus">Persamaan Kalor &amp; Asas Black</span>
        <div class="rumus-inti">Q = m · c · &Delta;T &emsp;&hArr;&emsp; Q_{lepas} = Q_{terima}</div>
        <p class="ket-rumus">m₁ · c₁ · (T₁ &minus; T_c) = m₂ · c₂ · (T_c &minus; T₂)</p>
      </div>

      <h3>Hukum Ke-Nol Termodinamika (Zeroth Law)</h3>
      <p>Jika benda A berada dalam keseimbangan termal dengan benda C, dan benda B juga berada dalam keseimbangan termal dengan benda C, maka <em>benda A dan benda B berada dalam keseimbangan termal satu sama lain</em>. Prinsip inilah yang menjadi landasan ilmiah pembuatan <strong>termometer</strong>.</p>

      <h3>Kondisi Keseimbangan Termal</h3>
      <p>Ketika dua zat bersentuhan dalam wadah terisolasi, aliran kalor akan berhenti saat kedua zat mencapai temperatur yang sama (<strong>suhu akhir campuran T_c</strong>).</p>
    `
  },

  hukum_termo: {
    nama: "Hukum-Hukum Termodinamika",
    badge: "ΔU = Q − W",
    rumus: "ΔU = Q − W | W = P·ΔV",
    deskripsi: "Prinsip kekekalan energi dan arah spontanitas aliran kalor dalam sistem termodinamika.",
    spek: [
      { k: "Q", label: "Kalor yang dialirkan (Q)", sat: "J", min: -1000, max: 2000, awal: 800, step: 50, ket: "Kalor masuk (+), kalor keluar (-)." },
      { k: "W", label: "Usaha luar sistem (W)", sat: "J", min: -800, max: 1500, awal: 300, step: 50, ket: "Ekspansi gas mendorong piston (+), kompresi (-)." },
      { k: "T0", label: "Suhu awal gas (T₀)", sat: "K", min: 250, max: 600, awal: 300, step: 10, ket: "Suhu mutlak awal gas ideal dalam silinder." }
    ],
    materi: `
      <h2>Hukum-Hukum Termodinamika</h2>
      <p>Hukum termodinamika mengatur bagaimana energi dapat diubah bentuknya dan menetapkan batasan mutlak arah transformasi energi di alam semesta.</p>
      
      <div class="sorot-rumus">
        <span class="label-rumus">Hukum I Termodinamika (Kekekalan Energi)</span>
        <div class="rumus-inti">&Delta;U = Q &minus; W</div>
        <p class="ket-rumus">&Delta;U = perubahan energi dalam (J), Q = kalor (J), W = usaha luar (J)</p>
      </div>

      <h3>Perjanjian Tanda Termodinamika</h3>
      <ul>
        <li><strong>Q bertanda positif (+)</strong> jika sistem menyerap kalor dari lingkungan.</li>
        <li><strong>Q bertanda negatif (&minus;)</strong> jika sistem melepaskan kalor ke lingkungan.</li>
        <li><strong>W bertanda positif (+)</strong> jika sistem melakukan usaha luar (gas berekspansi mendorong piston).</li>
        <li><strong>W bertanda negatif (&minus;)</strong> jika sistem menerima usaha luar dari lingkungan (gas ditekan/dikompresi).</li>
      </ul>

      <h3>Hukum II Termodinamika (Entropi &amp; Spontanitas)</h3>
      <p>Kalor tidak dapat mengalir secara spontan dari benda dingin ke benda panas tanpa adanya usaha luar. Entropi total alam semesta selalu meningkat dalam setiap proses spontan (&Delta;S &ge; 0).</p>
    `
  },

  gas_ideal: {
    nama: "Teori Kinetik & 4 Proses Gas",
    badge: "P·V = n·R·T",
    rumus: "P·V = n·R·T | 4 Proses Termodinamika",
    deskripsi: "Dinamika gerak molekul gas ideal dalam silinder piston pada proses Isobarik, Isokhorik, Isotermis, dan Adiabatik.",
    spek: [
      { k: "proses", label: "Pilihan Proses (1:Isobarik, 2:Isokhorik, 3:Isotermis, 4:Adiabatik)", sat: "", min: 1, max: 4, awal: 1, step: 1, ket: "1=Isobarik, 2=Isokhorik, 3=Isotermis, 4=Adiabatik." },
      { k: "P1", label: "Tekanan awal (P₁)", sat: "kPa", min: 50, max: 300, awal: 100, step: 10, ket: "Tekanan mula-mula gas dalam tabung silinder." },
      { k: "V1", label: "Volume awal (V₁)", sat: "L", min: 10, max: 50, awal: 20, step: 2, ket: "Volume awal ruang gas sebelum proses berlangsung." },
      { k: "T1", label: "Suhu awal gas (T₁)", sat: "K", min: 200, max: 500, awal: 300, step: 10, ket: "Suhu mutlak awal gas dalam skala Kelvin." }
    ],
    materi: `
      <h2>Teori Kinetik Gas &amp; 4 Proses Termodinamika</h2>
      <p>Gas ideal diasumsikan terdiri dari partikel-partikel bermassa yang bergerak acak dan mengalami tumbukan lenting sempurna dengan dinding wadah silinder.</p>

      <div class="sorot-rumus">
        <span class="label-rumus">Persamaan Keadaan Gas Ideal</span>
        <div class="rumus-inti">P &middot; V = n &middot; R &middot; T</div>
        <p class="ket-rumus">Energi Kinetik Rata-rata Partikel: E_k = 3/2 &middot; k &middot; T</p>
      </div>

      <h3>4 Proses Termodinamika pada Silinder Piston</h3>
      <ol>
        <li><strong>Isobarik (P = konstan)</strong>: Piston bebas bergerak naik-turun. Usaha: <code>W = P &middot; &Delta;V</code>.</li>
        <li><strong>Isokhorik (V = konstan)</strong>: Piston terkunci dengan pasak baja (<code>&Delta;V = 0</code>). Tidak ada usaha luar: <code>W = 0</code>, sehingga <code>&Delta;U = Q</code>.</li>
        <li><strong>Isotermis (T = konstan)</strong>: Suhu dijaga konstan oleh tandon termal. Karena <code>&Delta;T = 0</code>, energi dalam tetap (<code>&Delta;U = 0</code>), berlaku <code>Q = W = n·R·T·ln(V₂/V₁)</code>.</li>
        <li><strong>Adiabatik (Q = 0)</strong>: Silinder dibungkus isolator termal sempurna. Tidak ada kalor keluar/masuk. Usaha murni diambil dari energi dalam: <code>W = &minus;&Delta;U</code>.</li>
      </ol>
    `
  },

  mesin_carnot: {
    nama: "Mesin Carnot & Siklus Termal",
    badge: "η = 1 − Tc/Th",
    rumus: "η = 1 − (T_C / T_H) | W = Q_H − Q_C",
    deskripsi: "Siklus reversibel ideal paling efisien dalam mengonversi energi kalor menjadi energi mekanik terpakai.",
    spek: [
      { k: "Th", label: "Suhu reservoir panas (T_H)", sat: "K", min: 450, max: 900, awal: 600, step: 10, ket: "Suhu tandon panas pemasok energi kalor." },
      { k: "Tc", label: "Suhu reservoir dingin (T_C)", sat: "K", min: 250, max: 400, awal: 300, step: 10, ket: "Suhu tandon dingin pembuang sisa kalor." },
      { k: "Qh", label: "Kalor terserap per siklus (Q_H)", sat: "J", min: 500, max: 5000, awal: 2000, step: 100, ket: "Besar energi kalor yang diserap dari tandon panas." }
    ],
    materi: `
      <h2>Mesin Carnot &amp; Siklus Termal</h2>
      <p>Mesin Carnot adalah model teoritis mesin kalor ideal yang diajukan oleh Sadi Carnot pada tahun 1824. Siklus ini menetapkan batas efisiensi termal maksimum yang dapat dicapai oleh mesin manapun.</p>

      <div class="sorot-rumus">
        <span class="label-rumus">Efisiensi Maksimum Mesin Carnot</span>
        <div class="rumus-inti">&eta; = 1 &minus; \frac{T_C}{T_H} = \frac{W_{net}}{Q_H}</div>
        <p class="ket-rumus">W_{net} = Q_H &minus; Q_C &emsp;|&emsp; Suhu WAJIB dalam skala Kelvin (K)</p>
      </div>

      <h3>4 Tahap Siklus Carnot pada Silinder Piston</h3>
      <ol>
        <li><strong>Tahap I: Ekspansi Isotermis</strong> (A &rarr; B) pada suhu tinggi T_H; gas menyerap kalor Q_H dan piston naik.</li>
        <li><strong>Tahap II: Ekspansi Adiabatik</strong> (B &rarr; C) terisolasi; gas berekspansi lebih lanjut, suhu turun dari T_H ke T_C.</li>
        <li><strong>Tahap III: Kompresi Isotermis</strong> (C &rarr; D) pada suhu rendah T_C; piston menekan gas ke bawah sambil membuang kalor Q_C.</li>
        <li><strong>Tahap IV: Kompresi Adiabatik</strong> (D &rarr; A) terisolasi; gas ditekan kembali ke volume awal, suhu naik kembali ke T_H.</li>
      </ol>
    `
  },

  penerapan_termo: {
    nama: "Penerapan Termodinamika",
    badge: "Kulkas & PLTU",
    rumus: "COP = Q_C / W_in (Pendingin) | Siklus Uap Rankine (PLTU)",
    deskripsi: "Aplikasi nyata prinsip termodinamika pada kulkas (memompa kalor keluar) dan pembangkit listrik tenaga uap.",
    spek: [
      { k: "sistem", label: "Pilihan Sistem (1:Kulkas/AC, 2:PLTU)", sat: "", min: 1, max: 2, awal: 1, step: 1, ket: "1: Kulkas / AC (Siklus Pendingin), 2: Turbin Uap PLTU." },
      { k: "Win", label: "Daya masukan kerja (W_in)", sat: "Watt", min: 100, max: 1000, awal: 350, step: 50, ket: "Daya mekanik listrik kompresor atau pompa." },
      { k: "Tc", label: "Suhu kabin dingin (T_C)", sat: "°C", min: -15, max: 10, awal: 4, step: 1, ket: "Suhu bagian dalam ruang pendingin." },
      { k: "Th", label: "Suhu udara luar (T_H)", sat: "°C", min: 25, max: 45, awal: 32, step: 1, ket: "Suhu udara ruangan tempat kondensor membuang panas." }
    ],
    materi: `
      <h2>Penerapan Termodinamika di Dunia Nyata</h2>
      <p>Termodinamika bukan hanya teori di atas kertas, melainkan teknologi penggerak peradaban modern.</p>

      <div class="sorot-rumus">
        <span class="label-rumus">Koefisien Performa Kulkas (COP)</span>
        <div class="rumus-inti">COP = \frac{Q_C}{W_{in}} = \frac{T_C}{T_H &minus; T_C}</div>
        <p class="ket-rumus">Makin besar nilai COP, makin hemat listrik mesin pendingin tersebut.</p>
      </div>

      <h3>1. Mesin Pendingin (Kulkas &amp; AC)</h3>
      <p>Bekerja dengan prinsip <strong>Siklus Kompresi Uap</strong> (Siklus Carnot Terbalik). Refrigeran fluida bersirkulasi melalui 4 komponen utama:</p>
      <ul>
        <li><strong>Kompresor</strong>: Memampatkan fluida gas dingin menjadi gas bertekanan dan bertemperatur tinggi.</li>
        <li><strong>Kondensor (di belakang kulkas)</strong>: Melepaskan kalor Q_H ke udara sekitar sehingga fluida mengembun jadi cair.</li>
        <li><strong>Katup Ekspansi</strong>: Menurunkan tekanan secara drastis, membuat suhu cairan refrigeran anjlok beku.</li>
        <li><strong>Evaporator (di dalam kabin kulkas)</strong>: Menyerap kalor Q_C dari makanan, membuat kabin tetap dingin dan segar.</li>
      </ul>

      <h3>2. Pembangkit Listrik Tenaga Uap (PLTU)</h3>
      <p>Memanfaatkan <strong>Siklus Rankine</strong> di mana air dipanaskan di boiler hingga menjadi uap superpanas bertekanan tinggi untuk memutar bilah-bilah turbin generator penghasil listrik.</p>
    `
  }
};

/* State dan Variabel Bab Termodinamika */
let tSubAktif = "suhu_kalor";
const tP = {};
let tAnimId = null;
let tWaktu = 0;
let tSedangPutar = false;
let tKecSim = 1;

// Partikel gas kinetik untuk silinder piston
let tMolekulGas = [];
function inisialisasiMolekulGas(jumlah = 45) {
  tMolekulGas = [];
  for (let i = 0; i < jumlah; i++) {
    tMolekulGas.push({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      r: 3.5
    });
  }
}
inisialisasiMolekulGas();

// Partikel sirkulasi refrigeran untuk kulkas
let tPartikelRefrigeran = [];
function inisialisasiPartikelRefrigeran(jumlah = 36) {
  tPartikelRefrigeran = [];
  for (let i = 0; i < jumlah; i++) {
    tPartikelRefrigeran.push({
      prog: i / jumlah,
      speed: 0.0035
    });
  }
}
inisialisasiPartikelRefrigeran();

/* Navigasi Sub-Bab Termodinamika */
function bangunSubBabNavTermodinamika() {
  $$("#tSubbabNav .subbab-btn").forEach(btn => {
    btn.onclick = () => {
      const sub = btn.dataset.sub;
      pilihSubBabTermodinamika(sub);
    };
  });
}

function pilihSubBabTermodinamika(subId, resetNilai = true) {
  if (!SUB_BAB_TERMODINAMIKA[subId]) subId = "suhu_kalor";
  tSubAktif = subId;
  const cfg = SUB_BAB_TERMODINAMIKA[subId];

  if (window.MindmapFisika && typeof window.MindmapFisika.pilihSubBab === "function") {
    window.MindmapFisika.pilihSubBab("termodinamika", subId);
  }

  // Update status tombol navigasi sub-bab
  $$("#tSubbabNav .subbab-btn").forEach(btn => {
    const cocok = btn.dataset.sub === subId;
    btn.classList.toggle("aktif", cocok);
    btn.setAttribute("aria-selected", cocok);
  });

  // Update banner sub-bab
  $("#tSbJudul").textContent = cfg.nama;
  $("#tSbDeskripsi").textContent = cfg.deskripsi;
  $("#tSbRumus").textContent = cfg.rumus;

  // Update panel konsep
  $("#tPanelKonsep").innerHTML = cfg.materi;

  // Bangun slider parameter
  bangunSliderTermodinamika(cfg.spek, resetNilai);

  // Atur visibilitas wadah grafik:
  // "lalu jika konsep nya tidak terlalu butuh grafik, maka tidak usah dipakai"
  const wadahGrafik = $("#tWadahGrafik");
  if (wadahGrafik) {
    if (subId === "penerapan_termo") {
      wadahGrafik.style.display = "none";
    } else {
      wadahGrafik.style.display = "grid";
    }
  }

  stopAnimasiTermodinamika();
  hitungDanGambarTermodinamika();
}

/* Slider Parameter Termodinamika */
function bangunSliderTermodinamika(spek, resetNilai) {
  if (resetNilai) {
    spek.forEach(s => tP[s.k] = s.awal);
  } else {
    spek.forEach(s => {
      if (tP[s.k] === undefined) tP[s.k] = s.awal;
    });
  }

  $("#tSlider").innerHTML = spek.map(s => `
    <div class="param">
      <div class="baris">
        <label for="tp_${s.k}">${s.label}</label>
        <output id="to_${s.k}"></output>
      </div>
      <input type="range" id="tp_${s.k}" min="${s.min}" max="${s.max}" step="${s.step}" value="${tP[s.k]}" aria-describedby="td_${s.k}">
      <small id="td_${s.k}">${s.ket}</small>
    </div>`).join("");

  spek.forEach(s => {
    const el = $("#tp_" + s.k);
    if (el) {
      el.addEventListener("input", e => {
        tP[s.k] = +e.target.value;
        stopAnimasiTermodinamika();
        hitungDanGambarTermodinamika();
      });
    }
  });

  $("#tReset").onclick = () => {
    spek.forEach(s => {
      tP[s.k] = s.awal;
      const inp = $("#tp_" + s.k);
      if (inp) inp.value = s.awal;
    });
    stopAnimasiTermodinamika();
    hitungDanGambarTermodinamika();
  };
}

function perbaruiOutputTermodinamika() {
  const cfg = SUB_BAB_TERMODINAMIKA[tSubAktif];
  if (!cfg) return;
  cfg.spek.forEach(s => {
    const out = $("#to_" + s.k);
    if (out) {
      const val = tP[s.k];
      let formatVal = val;
      if (s.k === "proses") {
        const pNames = { 1: "Isobarik (P tetap)", 2: "Isokhorik (V tetap)", 3: "Isotermis (T tetap)", 4: "Adiabatik (Q=0)" };
        formatVal = pNames[val] || val;
      } else if (s.k === "sistem") {
        formatVal = val === 1 ? "Kulkas / AC" : "Turbin Uap PLTU";
      } else {
        formatVal = (typeof val === "number" && !Number.isInteger(val)) ? val.toFixed(1) : val;
      }
      out.textContent = `${formatVal} ${s.sat || ""}`.trim();
    }
  });
}

/* Kontrol Tombol Animasi Termodinamika */
$("#tPutar").onclick = () => {
  if (tSedangPutar) {
    stopAnimasiTermodinamika();
  } else {
    mulaiAnimasiTermodinamika();
  }
};

$("#tAwal").onclick = () => {
  stopAnimasiTermodinamika();
  tWaktu = 0;
  hitungDanGambarTermodinamika();
};

$("#tKec").onchange = e => {
  tKecSim = +e.target.value;
};

function mulaiAnimasiTermodinamika() {
  tSedangPutar = true;
  $("#tPutar").textContent = "Jeda";
  let lastTime = performance.now();

  function loop(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;
    tWaktu += dt * tKecSim;
    gambarKanvasTermodinamika(tWaktu);
    tAnimId = requestAnimationFrame(loop);
  }
  tAnimId = requestAnimationFrame(loop);
}

function stopAnimasiTermodinamika() {
  tSedangPutar = false;
  if ($("#tPutar")) $("#tPutar").textContent = "Putar animasi";
  if (tAnimId) {
    cancelAnimationFrame(tAnimId);
    tAnimId = null;
  }
}

/* Pipeline Perhitungan & Penggambaran Termodinamika */
function hitungDanGambarTermodinamika() {
  perbaruiOutputTermodinamika();
  gambarKanvasTermodinamika(tWaktu);
  muatAnalogiTermodinamika();
}

async function muatAnalogiTermodinamika() {
  const cfg = SUB_BAB_TERMODINAMIKA[tSubAktif];
  if (!cfg) return;
  const qStr = cfg.spek.map(s => `${s.k}=${encodeURIComponent(tP[s.k])}`).join("&");
  clearTimeout(muatAnalogiTermodinamika._timer);
  muatAnalogiTermodinamika._timer = setTimeout(async () => {
    try {
      const res = await fetch(`/api/termodinamika/${tSubAktif}/analogi?${qStr}`);
      if (res.ok) {
        const data = await res.json();
        $("#tAnalogi").innerHTML = data.html;
      }
    } catch (e) {
      // Fallback analogi offline
      $("#tAnalogi").innerHTML = "Sistem termodinamika menyelaraskan transfer kalor, kapasitas panas, dan usaha luar gas ideal sesuai prinsip fisika.";
    }
  }, 250);
}

function aturResolusiKanvasTermo(c) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = c.clientWidth || 400;
  const h = c.clientHeight || 260;
  if (c.width !== Math.floor(w * dpr) || c.height !== Math.floor(h * dpr)) {
    c.width = Math.floor(w * dpr);
    c.height = Math.floor(h * dpr);
  }
  const ctx = c.getContext("2d");
  ctx.resetTransform ? ctx.resetTransform() : ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.scale(dpr, dpr);
  return { ctx, w, h };
}

/* Penggambaran Kanvas Utama & Grafik Termodinamika */
function gambarKanvasTermodinamika(t) {
  const isLight = document.documentElement.getAttribute("data-tema") === "light";
  const cJalan = $("#tCJalan");
  if (!cJalan) return;

  const { ctx, w, h } = aturResolusiKanvasTermo(cJalan);
  ctx.clearRect(0, 0, w, h);

  // Background kanvas
  ctx.fillStyle = isLight ? "#f8fafc" : "#0d1117";
  ctx.fillRect(0, 0, w, h);

  if (tSubAktif === "suhu_kalor") {
    gambarSimulasiSuhuKalor(ctx, w, h, t, tP, isLight);
    gambarGrafikSuhuKalor(t, isLight);
  } else if (tSubAktif === "hukum_termo") {
    gambarSimulasiHukumTermo(ctx, w, h, t, tP, isLight);
    gambarGrafikHukumTermo(t, isLight);
  } else if (tSubAktif === "gas_ideal") {
    gambarSimulasiGasIdeal(ctx, w, h, t, tP, isLight);
    gambarGrafikGasIdeal(t, isLight);
  } else if (tSubAktif === "mesin_carnot") {
    gambarSimulasiMesinCarnot(ctx, w, h, t, tP, isLight);
    gambarGrafikMesinCarnot(t, isLight);
  } else if (tSubAktif === "penerapan_termo") {
    gambarSimulasiPenerapanTermo(ctx, w, h, t, tP, isLight);
  }
}

/* 1. Simulasi Suhu & Kalor (Keseimbangan Termal / Asas Black) */
function gambarSimulasiSuhuKalor(ctx, w, h, t, P, isLight) {
  const isSmall = w < 480;
  const m1 = P.m1 || 0.5, t1 = P.t1 || 80;
  const m2 = P.m2 || 0.5, t2 = P.t2 || 20;
  const tc = (m1 * t1 + m2 * t2) / (m1 + m2);

  // Laju pendekatan suhu ke kesetimbangan (t = 0 s.d. 6s)
  const tau = 2.5;
  const decay = Math.exp(-t / tau);
  const curT1 = tc + (t1 - tc) * decay;
  const curT2 = tc + (t2 - tc) * decay;
  const qTransferred = m1 * 4186 * (t1 - curT1);

  // Gambar Bejana Kalorimeter Terisolasi
  const boxW = Math.min(w * (isSmall ? 0.88 : 0.72), 380);
  const boxH = Math.min(h * (isSmall ? 0.52 : 0.65), 180);
  const bx = (w - boxW) / 2;
  const by = (h - boxH) / 2 + (isSmall ? 2 : 10);

  // Dinding insulasi luar
  ctx.fillStyle = isLight ? "#e2e8f0" : "#1e2430";
  ctx.strokeStyle = isLight ? "#94a3b8" : "#384252";
  ctx.lineWidth = isSmall ? 6 : 10;
  ctx.strokeRect(bx, by, boxW, boxH);
  ctx.fillRect(bx, by, boxW, boxH);

  // Wadah terbagi dua (kiri zat 1, kanan zat 2)
  const midX = bx + boxW / 2;

  // Zat 1 (Panas - Red/Orange)
  const redRatio = Math.max(0, Math.min(1, (curT1 - 20) / 80));
  ctx.fillStyle = `rgba(${Math.round(200 + 55 * redRatio)}, ${Math.round(60 * (1 - redRatio) + 40)}, 50, 0.75)`;
  ctx.fillRect(bx + 4, by + 4, boxW / 2 - 5, boxH - 8);

  // Zat 2 (Dingin - Blue/Cyan)
  const blueRatio = Math.max(0, Math.min(1, (curT2 - 20) / 80));
  ctx.fillStyle = `rgba(${Math.round(40 + 160 * blueRatio)}, ${Math.round(100 + 50 * blueRatio)}, ${Math.round(220 - 140 * blueRatio)}, 0.75)`;
  ctx.fillRect(midX + 1, by + 4, boxW / 2 - 5, boxH - 8);

  // Sekat kontak termal semi-permeabel di tengah
  ctx.strokeStyle = "#c9a84c";
  ctx.lineWidth = 2.5;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(midX, by + 4);
  ctx.lineTo(midX, by + boxH - 4);
  ctx.stroke();
  ctx.setLineDash([]);

  // Partikel kalor mengalir dari kiri ke kanan saat belum seimbang
  if (decay > 0.05) {
    const numSparks = isSmall ? 5 : 8;
    for (let i = 0; i < numSparks; i++) {
      const prog = (t * 1.5 + i / numSparks) % 1;
      const sx = bx + 25 + prog * (boxW - 50);
      const sy = by + 18 + (Math.sin(prog * 12 + i) * (isSmall ? 12 : 20) + boxH / 2 - 18);
      ctx.beginPath();
      ctx.arc(sx, sy, isSmall ? 2.5 : 3, 0, Math.PI * 2);
      ctx.fillStyle = "#ffdd40";
      ctx.shadowColor = "#ffaa00";
      ctx.shadowBlur = 6;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  // Label Suhu & Massa
  ctx.font = (isSmall ? "bold 10.5px" : "700 12px") + " Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.fillStyle = isLight ? "#111827" : "#f1f5f9";
  ctx.fillText(`Zat Panas (${m1.toFixed(1)} kg)`, bx + boxW * 0.25, by - (isSmall ? 8 : 12));
  ctx.fillText(`T₁ = ${curT1.toFixed(1)} °C`, bx + boxW * 0.25, by + boxH / 2);

  ctx.fillText(`Zat Dingin (${m2.toFixed(1)} kg)`, bx + boxW * 0.75, by - (isSmall ? 8 : 12));
  ctx.fillText(`T₂ = ${curT2.toFixed(1)} °C`, bx + boxW * 0.75, by + boxH / 2);

  // Banner status di bawah (responsif multiline pada HP agar tidak keluar kanvas)
  if (isSmall) {
    ctx.font = "600 10px Inter, sans-serif";
    ctx.fillStyle = isLight ? "#475569" : "#94a3b8";
    if (decay < 0.05) {
      ctx.fillText(`Keseimbangan: T_c = ${tc.toFixed(1)} °C`, w / 2, by + boxH + 16);
      ctx.fillText(`Q_pindah = ${(m1 * 4186 * (t1 - tc)).toFixed(0)} J`, w / 2, by + boxH + 28);
    } else {
      ctx.fillText(`Aliran Kalor -> Menuju T_c = ${tc.toFixed(1)} °C`, w / 2, by + boxH + 16);
      ctx.fillText(`Q_berpindah = ${qTransferred.toFixed(0)} J`, w / 2, by + boxH + 28);
    }
  } else {
    ctx.font = "600 11px Inter, sans-serif";
    ctx.fillStyle = isLight ? "#475569" : "#94a3b8";
    const statusTeks = decay < 0.05 
      ? `KESEIMBANGAN TERMAL TERCAPAI: T_akhir = ${tc.toFixed(1)} °C (Q_pindah = ${(m1 * 4186 * (t1 - tc)).toFixed(0)} J)`
      : `Aliran Kalor Aktif: Q_berpindah = ${qTransferred.toFixed(0)} J -> Menuju T_c = ${tc.toFixed(1)} °C`;
    ctx.fillText(statusTeks, w / 2, by + boxH + 26);
  }
}

function gambarGrafikSuhuKalor(t, isLight) {
  const cV = $("#tCV"), cX = $("#tCX");
  if (!cV || !cX) return;

  const m1 = tP.m1 || 0.5, t1 = tP.t1 || 80;
  const m2 = tP.m2 || 0.5, t2 = tP.t2 || 20;
  const tc = (m1 * t1 + m2 * t2) / (m1 + m2);

  // Grafik 1: Kurva Suhu T1 dan T2 terhadap Waktu
  const { ctx: ctx1, w: w1, h: h1 } = aturResolusiKanvasTermo(cV);
  ctx1.clearRect(0, 0, w1, h1);
  ctx1.fillStyle = isLight ? "#f8fafc" : "#0d1117";
  ctx1.fillRect(0, 0, w1, h1);

  ctx1.strokeStyle = isLight ? "#cbd5e1" : "#1e293b";
  ctx1.lineWidth = 1;
  ctx1.strokeRect(35, 15, w1 - 45, h1 - 40);

  // Kurva T1(t)
  ctx1.beginPath();
  ctx1.strokeStyle = "#ef4444";
  ctx1.lineWidth = 2;
  for (let px = 0; px <= w1 - 45; px += 2) {
    const simT = (px / (w1 - 45)) * 8;
    const temp = tc + (t1 - tc) * Math.exp(-simT / 2.5);
    const py = (h1 - 25) - (temp / 100) * (h1 - 45);
    if (px === 0) ctx1.moveTo(35 + px, py);
    else ctx1.lineTo(35 + px, py);
  }
  ctx1.stroke();

  // Kurva T2(t)
  ctx1.beginPath();
  ctx1.strokeStyle = "#3b82f6";
  ctx1.lineWidth = 2;
  for (let px = 0; px <= w1 - 45; px += 2) {
    const simT = (px / (w1 - 45)) * 8;
    const temp = tc + (t2 - tc) * Math.exp(-simT / 2.5);
    const py = (h1 - 25) - (temp / 100) * (h1 - 45);
    if (px === 0) ctx1.moveTo(35 + px, py);
    else ctx1.lineTo(35 + px, py);
  }
  ctx1.stroke();

  // Garis asimtot Tc
  ctx1.strokeStyle = "#10b981";
  ctx1.lineWidth = 1.5;
  ctx1.setLineDash([4, 4]);
  const pyTc = (h1 - 25) - (tc / 100) * (h1 - 45);
  ctx1.beginPath();
  ctx1.moveTo(35, pyTc);
  ctx1.lineTo(w1 - 10, pyTc);
  ctx1.stroke();
  ctx1.setLineDash([]);

  ctx1.font = "600 10px Inter, sans-serif";
  ctx1.fillStyle = isLight ? "#334155" : "#94a3b8";
  ctx1.textAlign = "left";
  ctx1.fillText("Suhu (°C) vs Waktu (t)", 40, 26, Math.max(60, w1 - 54));
  ctx1.textAlign = "right";
  ctx1.fillText(`T_c = ${tc.toFixed(1)}°C`, w1 - 14, pyTc - 4);
  ctx1.textAlign = "left";

  // Grafik 2: Keseimbangan Asas Black (Q_lepas = Q_terima)
  const { ctx: ctx2, w: w2, h: h2 } = aturResolusiKanvasTermo(cX);
  ctx2.clearRect(0, 0, w2, h2);
  ctx2.fillStyle = isLight ? "#f8fafc" : "#0d1117";
  ctx2.fillRect(0, 0, w2, h2);

  const qMax = m1 * 4186 * (t1 - tc);
  const curQ = qMax * (1 - Math.exp(-t / 2.5));

  ctx2.font = "700 11px Inter, sans-serif";
  ctx2.textAlign = "left";
  ctx2.fillStyle = isLight ? "#111827" : "#e2e8f0";
  ctx2.fillText("Asas Black: Q_lepas = Q_terima", 15, 22, Math.max(80, w2 - 30));

  const barW = Math.min(55, w2 * 0.2);
  const barH1 = Math.min(95, (curQ / Math.max(1, qMax)) * 85);
  const c1 = w2 * 0.3;
  const c2 = w2 * 0.7;
  const byBase = h2 - 35;

  // Bar Q lepas
  ctx2.textAlign = "center";
  ctx2.fillStyle = "#ef4444";
  ctx2.fillRect(c1 - barW / 2, byBase - barH1, barW, barH1);
  ctx2.fillText(`${curQ.toFixed(0)} J`, c1, byBase - barH1 - 6);
  ctx2.fillStyle = isLight ? "#64748b" : "#94a3b8";
  ctx2.fillText("Q Lepas", c1, byBase + 16);

  // Bar Q terima
  ctx2.fillStyle = "#3b82f6";
  ctx2.fillRect(c2 - barW / 2, byBase - barH1, barW, barH1);
  ctx2.fillStyle = isLight ? "#111827" : "#e2e8f0";
  ctx2.fillText(`${curQ.toFixed(0)} J`, c2, byBase - barH1 - 6);
  ctx2.fillStyle = isLight ? "#64748b" : "#94a3b8";
  ctx2.fillText("Q Terima", c2, byBase + 16);
  ctx2.textAlign = "left";
}

/* 2. Simulasi Hukum-Hukum Termodinamika (Silinder Piston & ΔU = Q - W) */
function gambarSimulasiHukumTermo(ctx, w, h, t, P, isLight) {
  const isSmall = w < 480;
  const Q = P.Q || 800;
  const W = P.W || 300;
  const T0 = P.T0 || 300;
  const deltaU = Q - W;
  const T_akhir = T0 + deltaU / 15; // Estimasi kenaikan suhu linier

  // Animasi transisi pergerakan piston (0 s.d. 3s)
  const prog = Math.min(t / 2.5, 1.0);
  const curW = W * prog;
  const curQ = Q * prog;
  const curDeltaU = curQ - curW;
  const curT = T0 + curDeltaU / 15;

  // Ukuran silinder piston adaptif
  const cylW = isSmall ? Math.min(96, Math.max(74, w * 0.25)) : 160;
  const cylH = isSmall ? Math.min(136, Math.max(100, h * 0.52)) : 180;
  const cx = isSmall ? cylW / 2 + 16 : w * 0.38;
  const cy = h * 0.52;

  // Posisi piston (naik jika W > 0, turun jika W < 0)
  const deltaPistonY = (curW / 1500) * (isSmall ? 38 : 55);
  const pistonY = cy - (isSmall ? 14 : 20) - deltaPistonY;

  // Badan silinder (wadah berdinding tebal)
  ctx.strokeStyle = isLight ? "#475569" : "#94a3b8";
  ctx.lineWidth = isSmall ? 4.5 : 6;
  ctx.beginPath();
  ctx.moveTo(cx - cylW / 2, cy - cylH / 2);
  ctx.lineTo(cx - cylW / 2, cy + cylH / 2);
  ctx.lineTo(cx + cylW / 2, cy + cylH / 2);
  ctx.lineTo(cx + cylW / 2, cy - cylH / 2);
  ctx.stroke();

  // Gas di dalam silinder (warna berubah sesuai temperatur)
  const tempHue = Math.max(0, Math.min(60, 240 - ((curT - 250) / 350) * 240));
  ctx.fillStyle = `hsla(${tempHue}, 80%, 50%, 0.35)`;
  ctx.fillRect(cx - cylW / 2 + 3, pistonY + 10, cylW - 6, (cy + cylH / 2) - (pistonY + 10));

  // Molekul gas bergetar dengan kelajuan sebanding temperatur
  const kecMolekul = Math.max(1, Math.sqrt(curT / 100));
  for (const mol of tMolekulGas) {
    mol.x += mol.vx * kecMolekul * 0.005;
    mol.y += mol.vy * kecMolekul * 0.005;
    if (mol.x < 0 || mol.x > 1) mol.vx *= -1;
    if (mol.y < 0 || mol.y > 1) mol.vy *= -1;

    const mx = (cx - cylW / 2 + 10) + mol.x * (cylW - 20);
    const my = (pistonY + 16) + mol.y * ((cy + cylH / 2) - (pistonY + 24));
    ctx.beginPath();
    ctx.arc(mx, my, isSmall ? Math.max(1.8, mol.r * 0.8) : mol.r, 0, Math.PI * 2);
    ctx.fillStyle = `hsl(${tempHue}, 90%, 65%)`;
    ctx.fill();
  }

  // Piston dan batang piston
  ctx.fillStyle = isLight ? "#64748b" : "#475569";
  ctx.strokeStyle = isLight ? "#1e293b" : "#e2e8f0";
  ctx.lineWidth = 2;
  ctx.fillRect(cx - cylW / 2 + 3, pistonY, cylW - 6, isSmall ? 10 : 14);
  ctx.strokeRect(cx - cylW / 2 + 3, pistonY, cylW - 6, isSmall ? 10 : 14);

  // Batang pendorong piston (tinggi adaptif agar tidak meluap ke atas)
  const rodH = Math.min(isSmall ? 35 : 50, Math.max(12, pistonY - 8));
  ctx.fillRect(cx - (isSmall ? 6 : 8), pistonY - rodH, isSmall ? 12 : 16, rodH);
  ctx.strokeRect(cx - (isSmall ? 6 : 8), pistonY - rodH, isSmall ? 12 : 16, rodH);

  // Sumber Kalor / Pembakar di Bawah Silinder (jika Q > 0)
  if (Q > 0) {
    const fCount = isSmall ? 4 : 5;
    for (let f = 0; f < fCount; f++) {
      const fx = cx - (isSmall ? 25 : 40) + f * (isSmall ? 16 : 20);
      const fy = cy + cylH / 2 + (isSmall ? 4 : 8);
      const fHeight = (isSmall ? 8 : 12) + Math.sin(t * 10 + f) * 4;
      ctx.beginPath();
      ctx.moveTo(fx - 5, fy);
      ctx.quadraticCurveTo(fx, fy + fHeight, fx + 5, fy);
      ctx.fillStyle = "#ff4500";
      ctx.fill();
    }
    ctx.font = (isSmall ? "bold 10px" : "700 11px") + " Inter, sans-serif";
    ctx.fillStyle = "#ff4500";
    ctx.fillText(isSmall ? `+Q: ${Q} J (Masuk)` : `+Q = ${Q} J (Kalor Masuk)`, cx, Math.min(h - 6, cy + cylH / 2 + (isSmall ? 22 : 32)));
  } else if (Q < 0) {
    ctx.font = (isSmall ? "bold 10px" : "700 11px") + " Inter, sans-serif";
    ctx.fillStyle = "#38bdf8";
    ctx.fillText(isSmall ? `-Q: ${Q} J (Lepas)` : `-Q = ${Q} J (Kalor Dilepas)`, cx, Math.min(h - 6, cy + cylH / 2 + (isSmall ? 18 : 25)));
  }

  // HUD Indikator Energi di Kanan Silinder (adaptif agar muat sempurna)
  const hudX = cx + cylW / 2 + (isSmall ? 12 : 40);
  const hudY = cy - (isSmall ? 40 : 50);
  const gapY = isSmall ? 17 : 22;
  const maxHudW = Math.max(40, w - hudX - 10);

  ctx.font = (isSmall ? "bold 10.5px" : "700 12px") + " Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.fillStyle = isLight ? "#111827" : "#f1f5f9";
  ctx.fillText("Hukum I: ΔU = Q − W", hudX, hudY, maxHudW);

  ctx.font = (isSmall ? "600 9.5px" : "600 11px") + " ui-monospace, monospace";
  ctx.fillStyle = "#ff6b6b";
  ctx.fillText(isSmall ? `Q  : ${curQ.toFixed(0)} J` : `Kalor Q   : ${curQ.toFixed(0)} J`, hudX, hudY + gapY, maxHudW);

  ctx.fillStyle = "#4dabf7";
  ctx.fillText(isSmall ? `W  : ${curW.toFixed(0)} J` : `Usaha W   : ${curW.toFixed(0)} J`, hudX, hudY + gapY * 2, maxHudW);

  ctx.fillStyle = curDeltaU >= 0 ? "#51cf66" : "#ffa94d";
  ctx.fillText(isSmall ? `ΔU : ${curDeltaU.toFixed(0)} J` : `Energi ΔU : ${curDeltaU.toFixed(0)} J`, hudX, hudY + gapY * 3, maxHudW);

  ctx.fillStyle = isLight ? "#334155" : "#cbd5e1";
  ctx.fillText(isSmall ? `T  : ${curT.toFixed(1)} K` : `Suhu Gas  : ${curT.toFixed(1)} K`, hudX, hudY + gapY * 4, maxHudW);
}

function gambarGrafikHukumTermo(t, isLight) {
  const cV = $("#tCV"), cX = $("#tCX");
  if (!cV || !cX) return;

  const Q = tP.Q || 800, W = tP.W || 300;
  const deltaU = Q - W;

  // Grafik 1: Neraca Kesetaraan Energi (Bar Chart Q vs ΔU + W)
  const { ctx: ctx1, w: w1, h: h1 } = aturResolusiKanvasTermo(cV);
  ctx1.clearRect(0, 0, w1, h1);
  ctx1.fillStyle = isLight ? "#f8fafc" : "#0d1117";
  ctx1.fillRect(0, 0, w1, h1);

  ctx1.font = "700 11px Inter, sans-serif";
  ctx1.textAlign = "left";
  ctx1.fillStyle = isLight ? "#111827" : "#e2e8f0";
  ctx1.fillText("Konservasi Energi: Q = ΔU + W", 15, 22, Math.max(80, w1 - 30));

  const maxVal = Math.max(1000, Math.abs(Q), Math.abs(deltaU) + Math.abs(W));
  const scale = 75 / maxVal;
  const baseY = h1 - 35;

  // Bar Q
  const bQ = Math.abs(Q) * scale;
  ctx1.textAlign = "center";
  ctx1.fillStyle = "#ff6b6b";
  ctx1.fillRect(w1 * 0.3 - 22, baseY - bQ, 44, bQ);
  ctx1.fillText(`${Q} J`, w1 * 0.3, baseY - bQ - 6);
  ctx1.fillStyle = isLight ? "#64748b" : "#94a3b8";
  ctx1.fillText("Q Input", w1 * 0.3, baseY + 16);

  // Stacked Bar ΔU + W
  const bU = Math.abs(deltaU) * scale;
  const bW = Math.abs(W) * scale;
  ctx1.fillStyle = "#51cf66";
  ctx1.fillRect(w1 * 0.7 - 22, baseY - bU, 44, bU);
  ctx1.fillStyle = "#4dabf7";
  ctx1.fillRect(w1 * 0.7 - 22, baseY - bU - bW, 44, bW);

  ctx1.fillStyle = isLight ? "#111827" : "#e2e8f0";
  ctx1.fillText(`${(deltaU + W).toFixed(0)} J`, w1 * 0.7, baseY - bU - bW - 6);
  ctx1.fillStyle = isLight ? "#64748b" : "#94a3b8";
  ctx1.fillText("ΔU + W", w1 * 0.7, baseY + 16);
  ctx1.textAlign = "left";

  // Grafik 2: Hubungan Suhu vs Waktu
  const { ctx: ctx2, w: w2, h: h2 } = aturResolusiKanvasTermo(cX);
  ctx2.clearRect(0, 0, w2, h2);
  ctx2.fillStyle = isLight ? "#f8fafc" : "#0d1117";
  ctx2.fillRect(0, 0, w2, h2);

  ctx2.font = "700 11px Inter, sans-serif";
  ctx2.fillStyle = isLight ? "#111827" : "#e2e8f0";
  ctx2.fillText("Evolusi Suhu Gas Ideal T(t)", 15, 22);

  ctx2.strokeStyle = isLight ? "#cbd5e1" : "#1e293b";
  ctx2.strokeRect(35, 30, w2 - 45, h2 - 50);

  ctx2.beginPath();
  ctx2.strokeStyle = "#c9a84c";
  ctx2.lineWidth = 2.2;
  const T0 = tP.T0 || 300;
  const T_akhir = T0 + deltaU / 15;

  for (let px = 0; px <= w2 - 45; px += 2) {
    const fraction = px / (w2 - 45);
    const temp = T0 + (T_akhir - T0) * (1 - Math.exp(-fraction * 4));
    const py = (h2 - 25) - ((temp - 200) / 450) * (h2 - 55);
    if (px === 0) ctx2.moveTo(35 + px, py);
    else ctx2.lineTo(35 + px, py);
  }
  ctx2.stroke();
}

/* 3. Simulasi Teori Kinetik Gas & 4 Proses (Isobarik, Isokhorik, Isotermis, Adiabatik) */
function gambarSimulasiGasIdeal(ctx, w, h, t, P, isLight) {
  const isSmall = w < 480;
  const proses = P.proses || 1;
  const P1 = P.P1 || 100;
  const V1 = P.V1 || 20;
  const T1 = P.T1 || 300;

  // Siklus ekspansi-kompresi sinusoidal halus
  const cycle = (Math.sin(t * 1.5) + 1) / 2;

  let curP = P1, curV = V1, curT = T1;
  let workDone = 0;

  if (proses === 1) {
    // Isobarik: P konstan, V bertambah sebanding T
    curV = V1 + cycle * 20;
    curT = T1 * (curV / V1);
    workDone = P1 * (curV - V1);
  } else if (proses === 2) {
    // Isokhorik: V konstan (piston terkunci pin!), P melonjak sebanding T
    curV = V1;
    curT = T1 * (1 + cycle * 0.8);
    curP = P1 * (curT / T1);
    workDone = 0;
  } else if (proses === 3) {
    // Isotermis: T konstan, P·V = konstan
    curV = V1 + cycle * 20;
    curP = P1 * (V1 / curV);
    curT = T1;
    workDone = P1 * V1 * Math.log(curV / V1);
  } else {
    // Adiabatik: Q = 0, P·V^1.4 = konstan, gas mendingin saat mengembang
    const gamma = 1.4;
    curV = V1 + cycle * 18;
    curP = P1 * Math.pow(V1 / curV, gamma);
    curT = T1 * Math.pow(V1 / curV, gamma - 1);
    workDone = (P1 * V1 - curP * curV) / (gamma - 1);
  }

  // Ukuran silinder adaptif untuk mobile & desktop agar proporsional dan tidak memenuhi layar
  const cylW = isSmall ? Math.min(96, Math.max(70, w * 0.25)) : 150;
  const cylH = isSmall ? Math.min(136, Math.max(98, h * 0.54)) : 190;
  const gaugeR = isSmall ? 12 : 20;
  const gaugeX = gaugeR + (isSmall ? 8 : 15);
  const cy = h * 0.52;
  const cx = gaugeX + gaugeR + (isSmall ? 8 : 25) + cylW / 2;

  // Tinggi piston sesuai volume gas
  const pistonH = (curV / 50) * (cylH - (isSmall ? 22 : 35));
  const pistonY = (cy + cylH / 2) - pistonH;

  // Isolasi termal khusus untuk adiabatik
  if (proses === 4) {
    ctx.fillStyle = "rgba(201, 168, 76, 0.25)";
    ctx.strokeStyle = "#c9a84c";
    ctx.lineWidth = isSmall ? 8 : 14;
    ctx.strokeRect(cx - cylW / 2 - (isSmall ? 4 : 8), cy - cylH / 2, cylW + (isSmall ? 8 : 16), cylH);
  }

  // Dinding Silinder
  ctx.strokeStyle = isLight ? "#334155" : "#94a3b8";
  ctx.lineWidth = isSmall ? 4.5 : 6;
  ctx.beginPath();
  ctx.moveTo(cx - cylW / 2, cy - cylH / 2);
  ctx.lineTo(cx - cylW / 2, cy + cylH / 2);
  ctx.lineTo(cx + cylW / 2, cy + cylH / 2);
  ctx.lineTo(cx + cylW / 2, cy - cylH / 2);
  ctx.stroke();

  // Ruang gas di dalam silinder
  const tempHue = Math.max(0, Math.min(220, 240 - ((curT - 180) / 350) * 240));
  ctx.fillStyle = `hsla(${tempHue}, 80%, 50%, 0.35)`;
  ctx.fillRect(cx - cylW / 2 + 3, pistonY + 10, cylW - 6, (cy + cylH / 2) - (pistonY + 10));

  // Molekul gas bergetar
  const vMol = Math.sqrt(curT / 90);
  for (const mol of tMolekulGas) {
    mol.x += mol.vx * vMol * 0.005;
    mol.y += mol.vy * vMol * 0.005;
    if (mol.x < 0 || mol.x > 1) mol.vx *= -1;
    if (mol.y < 0 || mol.y > 1) mol.vy *= -1;

    const mx = (cx - cylW / 2 + 10) + mol.x * (cylW - 20);
    const my = (pistonY + 16) + mol.y * ((cy + cylH / 2) - (pistonY + 24));
    ctx.beginPath();
    ctx.arc(mx, my, isSmall ? Math.max(1.8, mol.r * 0.8) : mol.r, 0, Math.PI * 2);
    ctx.fillStyle = `hsl(${tempHue}, 90%, 65%)`;
    ctx.fill();
  }

  // Piston
  ctx.fillStyle = isLight ? "#64748b" : "#475569";
  ctx.fillRect(cx - cylW / 2 + 3, pistonY, cylW - 6, isSmall ? 10 : 14);
  ctx.strokeRect(cx - cylW / 2 + 3, pistonY, cylW - 6, isSmall ? 10 : 14);

  // Pin Pengunci Piston Khusus Isokhorik
  if (proses === 2) {
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(cx - cylW / 2 - (isSmall ? 8 : 12), pistonY + 2, isSmall ? 12 : 18, isSmall ? 7 : 10);
    ctx.fillRect(cx + cylW / 2 - (isSmall ? 4 : 6), pistonY + 2, isSmall ? 12 : 18, isSmall ? 7 : 10);
    ctx.font = (isSmall ? "bold 8.5px" : "700 10px") + " Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("PIN PENGUNCI", cx, pistonY - (isSmall ? 8 : 14));
  } else {
    // Batang piston pendorong (proporsional agar tidak keluar atas)
    const rodH = Math.min(isSmall ? 32 : 45, Math.max(12, pistonY - 8));
    ctx.fillRect(cx - (isSmall ? 6 : 8), pistonY - rodH, isSmall ? 12 : 16, rodH);
    ctx.strokeRect(cx - (isSmall ? 6 : 8), pistonY - rodH, isSmall ? 12 : 16, rodH);
  }

  // Manometer Tekanan pada dinding silinder (terletak rapi tanpa terpotong kiri)
  const gaugeY = cy;
  ctx.beginPath();
  ctx.arc(gaugeX, gaugeY, gaugeR, 0, Math.PI * 2);
  ctx.fillStyle = isLight ? "#ffffff" : "#1e2430";
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = isSmall ? 1.5 : 2;
  ctx.fill();
  ctx.stroke();

  // Pipa penyambung manometer ke silinder
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = isSmall ? 2 : 3;
  ctx.beginPath();
  ctx.moveTo(gaugeX + gaugeR, gaugeY);
  ctx.lineTo(cx - cylW / 2, gaugeY);
  ctx.stroke();

  // Jarum Manometer
  const angleGauge = Math.PI * 0.75 + (curP / 350) * Math.PI * 1.5;
  const needleLen = gaugeR * 0.7;
  ctx.beginPath();
  ctx.moveTo(gaugeX, gaugeY);
  ctx.lineTo(gaugeX + Math.cos(angleGauge) * needleLen, gaugeY + Math.sin(angleGauge) * needleLen);
  ctx.strokeStyle = "#ef4444";
  ctx.lineWidth = isSmall ? 1.5 : 2;
  ctx.stroke();

  // HUD Variabel Keadaan Gas di kanan silinder (proporsional dengan maxWidth agar tidak pernah terpotong)
  const hudX = cx + cylW / 2 + (isSmall ? 12 : 35);
  const hudY = cy - (isSmall ? 42 : 60);
  const gapY = isSmall ? 17 : 22;
  const maxHudW = Math.max(48, w - hudX - 10);

  const pTitles = isSmall
    ? { 1: "ISOBARIK (P Tetap)", 2: "ISOKHORIK (V Tetap)", 3: "ISOTERMIS (T Tetap)", 4: "ADIABATIK (Q = 0)" }
    : { 1: "ISOBARIK (P = Tetap)", 2: "ISOKHORIK (V = Tetap)", 3: "ISOTERMIS (T = Tetap)", 4: "ADIABATIK (Q = 0)" };

  ctx.font = (isSmall ? "bold 10.5px" : "800 12px") + " Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.fillStyle = isLight ? "#111827" : "#f1f5f9";
  ctx.fillText(pTitles[proses] || "Proses Gas", hudX, hudY, maxHudW);

  ctx.font = (isSmall ? "600 9.5px" : "600 11px") + " ui-monospace, monospace";
  ctx.fillStyle = "#38bdf8";
  ctx.fillText(isSmall ? `P : ${curP.toFixed(1)} kPa` : `Tekanan P : ${curP.toFixed(1)} kPa`, hudX, hudY + gapY, maxHudW);
  ctx.fillStyle = "#a78bfa";
  ctx.fillText(isSmall ? `V : ${curV.toFixed(1)} L` : `Volume V  : ${curV.toFixed(1)} L`, hudX, hudY + gapY * 2, maxHudW);
  ctx.fillStyle = `hsl(${tempHue}, 80%, 55%)`;
  ctx.fillText(isSmall ? `T : ${curT.toFixed(1)} K` : `Suhu T    : ${curT.toFixed(1)} K`, hudX, hudY + gapY * 3, maxHudW);
  ctx.fillStyle = isLight ? "#0f766e" : "#2dd4bf";
  ctx.fillText(isSmall ? `W : ${workDone.toFixed(1)} J` : `Usaha W   : ${workDone.toFixed(1)} J`, hudX, hudY + gapY * 4, maxHudW);
}

function gambarGrafikGasIdeal(t, isLight) {
  const cV = $("#tCV"), cX = $("#tCX");
  if (!cV || !cX) return;

  const proses = tP.proses || 1;
  const P1 = tP.P1 || 100;
  const V1 = tP.V1 || 20;
  const T1 = tP.T1 || 300;

  // Diagram Indikator P - V
  const { ctx: ctx1, w: w1, h: h1 } = aturResolusiKanvasTermo(cV);
  ctx1.clearRect(0, 0, w1, h1);
  ctx1.fillStyle = isLight ? "#f8fafc" : "#0d1117";
  ctx1.fillRect(0, 0, w1, h1);

  ctx1.font = "700 11px Inter, sans-serif";
  ctx1.fillStyle = isLight ? "#111827" : "#e2e8f0";
  ctx1.fillText("Diagram Indikator Tekanan-Volume (P - V)", 15, 20);

  ctx1.strokeStyle = isLight ? "#cbd5e1" : "#1e293b";
  ctx1.strokeRect(35, 28, w1 - 45, h1 - 48);

  // Kurva P - V sesuai jenis proses
  ctx1.beginPath();
  ctx1.strokeStyle = "#38bdf8";
  ctx1.lineWidth = 2.4;

  const toScreenX = v => 35 + ((v - 10) / 40) * (w1 - 45);
  const toScreenY = p => (h1 - 20) - (p / 300) * (h1 - 48);

  if (proses === 1) {
    // Isobarik: Garis horizontal P = tetap
    ctx1.moveTo(toScreenX(V1), toScreenY(P1));
    ctx1.lineTo(toScreenX(V1 + 20), toScreenY(P1));
  } else if (proses === 2) {
    // Isokhorik: Garis vertikal V = tetap
    ctx1.moveTo(toScreenX(V1), toScreenY(P1));
    ctx1.lineTo(toScreenX(V1), toScreenY(P1 * 1.8));
  } else if (proses === 3) {
    // Isotermis: Hiperbola P = C / V
    for (let v = V1; v <= V1 + 20; v += 1) {
      const p = (P1 * V1) / v;
      if (v === V1) ctx1.moveTo(toScreenX(v), toScreenY(p));
      else ctx1.lineTo(toScreenX(v), toScreenY(p));
    }
  } else {
    // Adiabatik: Kurva lebih curam P = C / V^1.4
    for (let v = V1; v <= V1 + 18; v += 1) {
      const p = P1 * Math.pow(V1 / v, 1.4);
      if (v === V1) ctx1.moveTo(toScreenX(v), toScreenY(p));
      else ctx1.lineTo(toScreenX(v), toScreenY(p));
    }
  }
  ctx1.stroke();

  // Titik kerja dinamis bergerak di atas kurva P-V
  const cycle = (Math.sin(t * 1.5) + 1) / 2;
  let dynV = V1, dynP = P1;
  if (proses === 1) { dynV = V1 + cycle * 20; dynP = P1; }
  else if (proses === 2) { dynV = V1; dynP = P1 * (1 + cycle * 0.8); }
  else if (proses === 3) { dynV = V1 + cycle * 20; dynP = (P1 * V1) / dynV; }
  else { dynV = V1 + cycle * 18; dynP = P1 * Math.pow(V1 / dynV, 1.4); }

  ctx1.beginPath();
  ctx1.arc(toScreenX(dynV), toScreenY(dynP), 5, 0, Math.PI * 2);
  ctx1.fillStyle = "#ef4444";
  ctx1.fill();

  // Grafik 2: Hubungan V vs T
  const { ctx: ctx2, w: w2, h: h2 } = aturResolusiKanvasTermo(cX);
  ctx2.clearRect(0, 0, w2, h2);
  ctx2.fillStyle = isLight ? "#f8fafc" : "#0d1117";
  ctx2.fillRect(0, 0, w2, h2);

  ctx2.font = "700 11px Inter, sans-serif";
  ctx2.fillStyle = isLight ? "#111827" : "#e2e8f0";
  ctx2.fillText("Karakteristik Volume-Temperatur (V - T)", 15, 20);

  ctx2.strokeStyle = isLight ? "#cbd5e1" : "#1e293b";
  ctx2.strokeRect(35, 28, w2 - 45, h2 - 48);

  ctx2.beginPath();
  ctx2.strokeStyle = "#a78bfa";
  ctx2.lineWidth = 2;
  for (let px = 0; px <= w2 - 45; px += 4) {
    const frac = px / (w2 - 45);
    const py = (h2 - 20) - (frac * 0.7 + 0.15) * (h2 - 48);
    if (px === 0) ctx2.moveTo(35 + px, py);
    else ctx2.lineTo(35 + px, py);
  }
  ctx2.stroke();
}

/* 4. Simulasi Mesin Carnot & Siklus 4 Langkah */
function gambarSimulasiMesinCarnot(ctx, w, h, t, P, isLight) {
  const isSmall = w < 480;
  const Th = P.Th || 600;
  const Tc = P.Tc || 300;
  const Qh = P.Qh || 2000;
  const eta = (1 - Tc / Th) * 100;
  const Wnet = (eta / 100) * Qh;

  // Siklus 4 fase (periode = 6 detik)
  const T_PERIOD = 6.0;
  const phaseTime = (t % T_PERIOD);
  const stepIdx = Math.floor((phaseTime / T_PERIOD) * 4); // 0, 1, 2, 3
  const stepFraction = (phaseTime % (T_PERIOD / 4)) / (T_PERIOD / 4);

  const namaTahap = [
    "Tahap 1: Ekspansi Isotermis (Menyerap Q_H pada T_H)",
    "Tahap 2: Ekspansi Adiabatik (Gas Mendingin Th -> Tc)",
    "Tahap 3: Kompresi Isotermis (Membuang Q_C pada T_C)",
    "Tahap 4: Kompresi Adiabatik (Gas Memanas Kembali Tc -> Th)"
  ];
  const namaTahapShort = [
    "1. Ekspansi Isotermis",
    "2. Ekspansi Adiabatik",
    "3. Kompresi Isotermis",
    "4. Kompresi Adiabatik"
  ];

  // Posisi piston sesuai tahap Carnot
  let pistonDisp = 0;
  if (stepIdx === 0) pistonDisp = (isSmall ? 14 : 20) + stepFraction * (isSmall ? 18 : 25);
  else if (stepIdx === 1) pistonDisp = (isSmall ? 32 : 45) + stepFraction * (isSmall ? 14 : 20);
  else if (stepIdx === 2) pistonDisp = (isSmall ? 46 : 65) - stepFraction * (isSmall ? 18 : 25);
  else pistonDisp = (isSmall ? 28 : 40) - stepFraction * (isSmall ? 14 : 20);

  const cylW = isSmall ? Math.min(96, Math.max(72, w * 0.25)) : 140;
  const cylH = isSmall ? Math.min(132, Math.max(96, h * 0.48)) : 170;
  const cx = isSmall ? cylW / 2 + 16 : w * 0.35;
  const cy = h * 0.50;
  const pistonY = (cy + cylH / 2) - pistonDisp - (isSmall ? 28 : 40);

  // Alas Tandon Termal (Berubah sesuai langkah)
  const standY = cy + cylH / 2;
  const standH = isSmall ? 16 : 22;
  if (stepIdx === 0) {
    // Tandon Panas (Merah)
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(cx - cylW / 2 - 8, standY, cylW + 16, standH);
    ctx.fillStyle = "#ffffff";
    ctx.font = (isSmall ? "bold 9.5px" : "700 11px") + " Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(isSmall ? `T_H = ${Th} K` : `Tandon Panas T_H = ${Th} K`, cx, standY + (isSmall ? 11 : 15));
  } else if (stepIdx === 2) {
    // Tandon Dingin (Biru)
    ctx.fillStyle = "#3b82f6";
    ctx.fillRect(cx - cylW / 2 - 8, standY, cylW + 16, standH);
    ctx.fillStyle = "#ffffff";
    ctx.font = (isSmall ? "bold 9.5px" : "700 11px") + " Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(isSmall ? `T_C = ${Tc} K` : `Tandon Dingin T_C = ${Tc} K`, cx, standY + (isSmall ? 11 : 15));
  } else {
    // Dudukan Isolasi Termal (Kuning Emas)
    ctx.fillStyle = "#b45309";
    ctx.fillRect(cx - cylW / 2 - 8, standY, cylW + 16, standH);
    ctx.fillStyle = "#ffffff";
    ctx.font = (isSmall ? "bold 9.5px" : "700 11px") + " Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(isSmall ? "Isolator (Q=0)" : "Dudukan Isolator (Q = 0)", cx, standY + (isSmall ? 11 : 15));
  }

  // Dinding Silinder
  ctx.strokeStyle = isLight ? "#334155" : "#94a3b8";
  ctx.lineWidth = isSmall ? 4.5 : 6;
  ctx.beginPath();
  ctx.moveTo(cx - cylW / 2, cy - cylH / 2);
  ctx.lineTo(cx - cylW / 2, standY);
  ctx.lineTo(cx + cylW / 2, standY);
  ctx.lineTo(cx + cylW / 2, cy - cylH / 2);
  ctx.stroke();

  // Gas di dalam silinder
  const curT = (stepIdx === 0) ? Th : (stepIdx === 2 ? Tc : (stepIdx === 1 ? Th - (Th - Tc) * stepFraction : Tc + (Th - Tc) * stepFraction));
  const tempHue = Math.max(0, Math.min(220, 240 - ((curT - 250) / 450) * 240));
  ctx.fillStyle = `hsla(${tempHue}, 80%, 50%, 0.35)`;
  ctx.fillRect(cx - cylW / 2 + 3, pistonY + 10, cylW - 6, standY - (pistonY + 10));

  // Molekul gas bergetar
  const vMol = Math.sqrt(curT / 90);
  for (const mol of tMolekulGas) {
    mol.x += mol.vx * vMol * 0.005;
    mol.y += mol.vy * vMol * 0.005;
    if (mol.x < 0 || mol.x > 1) mol.vx *= -1;
    if (mol.y < 0 || mol.y > 1) mol.vy *= -1;

    const mx = (cx - cylW / 2 + 10) + mol.x * (cylW - 20);
    const my = (pistonY + 14) + mol.y * (standY - (pistonY + 20));
    ctx.beginPath();
    ctx.arc(mx, my, isSmall ? Math.max(1.8, mol.r * 0.8) : mol.r, 0, Math.PI * 2);
    ctx.fillStyle = `hsl(${tempHue}, 90%, 65%)`;
    ctx.fill();
  }

  // Piston
  ctx.fillStyle = isLight ? "#64748b" : "#475569";
  ctx.fillRect(cx - cylW / 2 + 3, pistonY, cylW - 6, isSmall ? 10 : 14);
  ctx.strokeRect(cx - cylW / 2 + 3, pistonY, cylW - 6, isSmall ? 10 : 14);

  // Roda Mekanik / Flywheel berputar
  const wheelX = cx;
  const wheelR = isSmall ? 18 : 26;
  const wheelY = Math.max(wheelR + 6, pistonY - (isSmall ? 38 : 55));
  const crankAngle = t * 3.5;
  ctx.beginPath();
  ctx.arc(wheelX, wheelY, wheelR, 0, Math.PI * 2);
  ctx.strokeStyle = "#c9a84c";
  ctx.lineWidth = isSmall ? 3 : 4;
  ctx.stroke();

  // Jari-jari roda
  ctx.beginPath();
  ctx.moveTo(wheelX, wheelY);
  ctx.lineTo(wheelX + Math.cos(crankAngle) * (wheelR - 2), wheelY + Math.sin(crankAngle) * (wheelR - 2));
  ctx.strokeStyle = "#c9a84c";
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Batang engkol penghubung
  ctx.beginPath();
  ctx.moveTo(cx, pistonY);
  ctx.lineTo(wheelX + Math.cos(crankAngle) * (wheelR - 4), wheelY + Math.sin(crankAngle) * (wheelR - 4));
  ctx.strokeStyle = isLight ? "#1e293b" : "#cbd5e1";
  ctx.lineWidth = isSmall ? 3 : 4;
  ctx.stroke();

  // HUD Efisiensi & Tahap Aktif
  const hudX = cx + cylW / 2 + (isSmall ? 12 : 35);
  const hudY = cy - (isSmall ? 46 : 65);
  const gapY = isSmall ? 17 : 21;
  const maxHudW = Math.max(48, w - hudX - 10);

  ctx.font = (isSmall ? "bold 10.5px" : "800 12px") + " Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.fillStyle = isLight ? "#111827" : "#f1f5f9";
  ctx.fillText("Mesin Kalor Carnot", hudX, hudY, maxHudW);

  ctx.font = (isSmall ? "bold 9.5px" : "700 11px") + " Inter, sans-serif";
  ctx.fillStyle = "#c9a84c";
  ctx.fillText(isSmall ? namaTahapShort[stepIdx] : namaTahap[stepIdx], hudX, hudY + (isSmall ? 16 : 22), maxHudW);

  ctx.font = (isSmall ? "600 9.5px" : "600 11px") + " ui-monospace, monospace";
  ctx.fillStyle = "#ef4444";
  ctx.fillText(isSmall ? `Q_H : ${Qh} J` : `Q_H (Masuk) : ${Qh} J`, hudX, hudY + (isSmall ? 16 : 22) + gapY, maxHudW);

  ctx.fillStyle = "#22c55e";
  ctx.fillText(isSmall ? `W   : ${Wnet.toFixed(1)} J` : `W_net (Kerja): ${Wnet.toFixed(1)} J`, hudX, hudY + (isSmall ? 16 : 22) + gapY * 2, maxHudW);

  ctx.fillStyle = "#3b82f6";
  ctx.fillText(isSmall ? `Q_C : ${(Qh - Wnet).toFixed(1)} J` : `Q_C (Dibuang): ${(Qh - Wnet).toFixed(1)} J`, hudX, hudY + (isSmall ? 16 : 22) + gapY * 3, maxHudW);

  ctx.fillStyle = "#eab308";
  ctx.fillText(isSmall ? `η   : ${eta.toFixed(1)}%` : `Efisiensi η : ${eta.toFixed(1)}%`, hudX, hudY + (isSmall ? 16 : 22) + gapY * 4, maxHudW);
}

function gambarGrafikMesinCarnot(t, isLight) {
  const cV = $("#tCV"), cX = $("#tCX");
  if (!cV || !cX) return;

  const Th = tP.Th || 600, Tc = tP.Tc || 300;
  const eta = (1 - Tc / Th) * 100;

  // Siklus Tertutup Carnot pada Diagram P - V
  const { ctx: ctx1, w: w1, h: h1 } = aturResolusiKanvasTermo(cV);
  ctx1.clearRect(0, 0, w1, h1);
  ctx1.fillStyle = isLight ? "#f8fafc" : "#0d1117";
  ctx1.fillRect(0, 0, w1, h1);

  ctx1.font = "700 11px Inter, sans-serif";
  ctx1.fillStyle = isLight ? "#111827" : "#e2e8f0";
  ctx1.fillText("Siklus Tertutup Carnot (P - V)", 15, 20);

  ctx1.strokeStyle = isLight ? "#cbd5e1" : "#1e293b";
  ctx1.strokeRect(35, 28, w1 - 45, h1 - 48);

  // 4 Titik Sudut Siklus Carnot
  const pA = { x: 55, y: 48 };
  const pB = { x: w1 * 0.52, y: 72 };
  const pC = { x: w1 - 25, y: h1 - 35 };
  const pD = { x: w1 * 0.45, y: h1 - 50 };

  // Area arsir siklus = Kerja Netto W_net
  ctx1.beginPath();
  ctx1.moveTo(pA.x, pA.y);
  ctx1.quadraticCurveTo((pA.x + pB.x) / 2, (pA.y + pB.y) / 2 - 4, pB.x, pB.y);
  ctx1.quadraticCurveTo((pB.x + pC.x) / 2 + 8, (pB.y + pC.y) / 2, pC.x, pC.y);
  ctx1.quadraticCurveTo((pC.x + pD.x) / 2, (pC.y + pD.y) / 2 + 4, pD.x, pD.y);
  ctx1.quadraticCurveTo((pD.x + pA.x) / 2 - 8, (pD.y + pA.y) / 2, pA.x, pA.y);
  ctx1.fillStyle = "rgba(201, 168, 76, 0.25)";
  ctx1.fill();

  ctx1.strokeStyle = "#c9a84c";
  ctx1.lineWidth = 2.4;
  ctx1.stroke();

  ctx1.font = "700 10px Inter, sans-serif";
  ctx1.fillStyle = "#c9a84c";
  ctx1.fillText("Luas Area = W_net", (pA.x + pC.x) / 2 - 30, (pA.y + pC.y) / 2);

  // Grafik 2: Dial Efisiensi Termal
  const { ctx: ctx2, w: w2, h: h2 } = aturResolusiKanvasTermo(cX);
  ctx2.clearRect(0, 0, w2, h2);
  ctx2.fillStyle = isLight ? "#f8fafc" : "#0d1117";
  ctx2.fillRect(0, 0, w2, h2);

  ctx2.font = "700 11px Inter, sans-serif";
  ctx2.fillStyle = isLight ? "#111827" : "#e2e8f0";
  ctx2.fillText("Efisiensi Termal Maksimum (η)", 15, 20);

  const dialX = w2 / 2;
  const dialY = h2 * 0.65;
  const dialR = 48;

  ctx2.beginPath();
  ctx2.arc(dialX, dialY, dialR, Math.PI, Math.PI * 2);
  ctx2.strokeStyle = isLight ? "#e2e8f0" : "#1e293b";
  ctx2.lineWidth = 12;
  ctx2.stroke();

  // Porsi busur efisiensi
  const etaAngle = Math.PI + (eta / 100) * Math.PI;
  ctx2.beginPath();
  ctx2.arc(dialX, dialY, dialR, Math.PI, etaAngle);
  ctx2.strokeStyle = "#eab308";
  ctx2.lineWidth = 12;
  ctx2.stroke();

  ctx2.font = "800 16px Inter, sans-serif";
  ctx2.fillStyle = "#eab308";
  ctx2.textAlign = "center";
  ctx2.fillText(`${eta.toFixed(1)}%`, dialX, dialY - 10);
  ctx2.font = "600 10px Inter, sans-serif";
  ctx2.fillStyle = isLight ? "#64748b" : "#94a3b8";
  ctx2.fillText(`T_H: ${Th}K | T_C: ${Tc}K`, dialX, dialY + 16);
}

/* 5. Simulasi Penerapan Termodinamika (Mesin Pendingin Kulkas / AC & Turbin Uap) */
function gambarSimulasiPenerapanTermo(ctx, w, h, t, P, isLight) {
  const isSmall = w < 480;
  const sistem = P.sistem || 1;
  const Win = P.Win || 350;
  const Tc = P.Tc || 4;
  const Th = P.Th || 32;

  if (sistem === 1) {
    // Kulkas / AC (Siklus Kompresi Uap Terbalik)
    // 4 Komponen Utama: Kompresor, Kondensor, Katup Ekspansi, Evaporator
    const padX = isSmall ? 25 : 70;
    const padY = isSmall ? 35 : 40;
    const boxW = w - padX * 2;
    const boxH = h - padY * 2;

    const pKompresor = { x: padX + boxW * 0.2, y: padY + boxH * 0.8 };
    const pKondensor = { x: padX + boxW * 0.8, y: padY + boxH * 0.8 };
    const pKatup     = { x: padX + boxW * 0.8, y: padY + boxH * 0.28 };
    const pEvaporator= { x: padX + boxW * 0.2, y: padY + boxH * 0.28 };

    // Pipa Saluran Sirkulasi
    ctx.strokeStyle = isLight ? "#94a3b8" : "#334155";
    ctx.lineWidth = isSmall ? 5 : 8;
    ctx.beginPath();
    ctx.moveTo(pKompresor.x, pKompresor.y);
    ctx.lineTo(pKondensor.x, pKondensor.y);
    ctx.lineTo(pKatup.x, pKatup.y);
    ctx.lineTo(pEvaporator.x, pEvaporator.y);
    ctx.closePath();
    ctx.stroke();

    // Aliran partikel refrigeran
    for (const p of tPartikelRefrigeran) {
      p.prog = (p.prog + p.speed) % 1;
      let px = 0, py = 0, pColor = "#38bdf8";

      if (p.prog < 0.25) {
        const f = p.prog / 0.25;
        px = pKompresor.x + (pKondensor.x - pKompresor.x) * f;
        py = pKompresor.y;
        pColor = "#ef4444";
      } else if (p.prog < 0.5) {
        const f = (p.prog - 0.25) / 0.25;
        px = pKondensor.x;
        py = pKondensor.y + (pKatup.y - pKondensor.y) * f;
        pColor = "#f97316";
      } else if (p.prog < 0.75) {
        const f = (p.prog - 0.5) / 0.25;
        px = pKatup.x + (pEvaporator.x - pKatup.x) * f;
        py = pKatup.y;
        pColor = "#06b6d4";
      } else {
        const f = (p.prog - 0.75) / 0.25;
        px = pEvaporator.x;
        py = pEvaporator.y + (pKompresor.y - pEvaporator.y) * f;
        pColor = "#3b82f6";
      }

      ctx.beginPath();
      ctx.arc(px, py, isSmall ? 3.5 : 4.5, 0, Math.PI * 2);
      ctx.fillStyle = pColor;
      ctx.fill();
    }

    const kW = isSmall ? 48 : 60, kH = isSmall ? 30 : 40;
    const kW2 = isSmall ? 54 : 70;

    // Kotak Komponen 1: Kompresor
    ctx.fillStyle = isLight ? "#1e293b" : "#0f172a";
    ctx.fillRect(pKompresor.x - kW / 2, pKompresor.y - kH / 2, kW, kH);
    ctx.strokeStyle = "#ef4444";
    ctx.lineWidth = 2;
    ctx.strokeRect(pKompresor.x - kW / 2, pKompresor.y - kH / 2, kW, kH);
    ctx.fillStyle = "#ffffff";
    ctx.font = (isSmall ? "bold 8.5px" : "700 10px") + " Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("KOMPRESOR", pKompresor.x, pKompresor.y - (isSmall ? 2 : 4));
    ctx.fillText(`+W:${Win}W`, pKompresor.x, pKompresor.y + (isSmall ? 8 : 10));

    // Kotak Komponen 2: Kondensor (Luar)
    ctx.fillStyle = isLight ? "#fee2e2" : "#450a0a";
    ctx.fillRect(pKondensor.x - kW2 / 2, pKondensor.y - kH / 2, kW2, kH);
    ctx.strokeStyle = "#f87171";
    ctx.strokeRect(pKondensor.x - kW2 / 2, pKondensor.y - kH / 2, kW2, kH);
    ctx.fillStyle = isLight ? "#991b1b" : "#fca5a5";
    ctx.fillText("KONDENSOR", pKondensor.x, pKondensor.y - (isSmall ? 2 : 4));
    ctx.fillText("Buang Q_H", pKondensor.x, pKondensor.y + (isSmall ? 8 : 10));

    // Kotak Komponen 3: Katup Ekspansi
    ctx.fillStyle = isLight ? "#f0fdf4" : "#052e16";
    ctx.fillRect(pKatup.x - kW / 2, pKatup.y - kH / 2, kW, kH);
    ctx.strokeStyle = "#4ade80";
    ctx.strokeRect(pKatup.x - kW / 2, pKatup.y - kH / 2, kW, kH);
    ctx.fillStyle = isLight ? "#166534" : "#86efac";
    ctx.fillText("KATUP", pKatup.x, pKatup.y - (isSmall ? 2 : 4));
    ctx.fillText("EKSPANSI", pKatup.x, pKatup.y + (isSmall ? 8 : 10));

    // Kotak Komponen 4: Evaporator (Kabin Kulkas)
    ctx.fillStyle = isLight ? "#e0f2fe" : "#082f49";
    ctx.fillRect(pEvaporator.x - kW2 / 2, pEvaporator.y - kH / 2, kW2, kH);
    ctx.strokeStyle = "#38bdf8";
    ctx.strokeRect(pEvaporator.x - kW2 / 2, pEvaporator.y - kH / 2, kW2, kH);
    ctx.fillStyle = isLight ? "#075985" : "#7dd3fc";
    ctx.fillText("EVAPORATOR", pEvaporator.x, pEvaporator.y - (isSmall ? 2 : 4));
    ctx.fillText("Serap Q_C", pEvaporator.x, pEvaporator.y + (isSmall ? 8 : 10));

    // Header & Performance Info di Tengah
    const Tc_K = Tc + 273.15;
    const Th_K = Th + 273.15;
    const cop = Tc_K / Math.max(1, (Th_K - Tc_K));

    ctx.textAlign = "center";
    ctx.font = (isSmall ? "bold 11px" : "800 13px") + " Inter, sans-serif";
    ctx.fillStyle = isLight ? "#0f172a" : "#f8fafc";
    ctx.fillText(isSmall ? "Siklus Kompresi Uap (Kulkas & AC)" : "Siklus Kompresi Uap Mesin Pendingin (Kulkas & AC)", w / 2, isSmall ? 16 : padY + 16);

    ctx.font = (isSmall ? "600 10px" : "600 11px") + " ui-monospace, monospace";
    ctx.fillStyle = "#38bdf8";
    ctx.fillText(isSmall ? `T_c: ${Tc}°C  |  T_h: ${Th}°C` : `Kabin Dingin T_C: ${Tc}°C | Udara Luar T_H: ${Th}°C`, w / 2, isSmall ? 32 : padY + 40);
    ctx.fillStyle = "#22c55e";
    ctx.fillText(isSmall ? `COP: ${cop.toFixed(2)}  |  Q_c: ${(cop * Win).toFixed(0)} W` : `Koefisien Performa (COP): ${cop.toFixed(2)} | Daya Serap Q_C: ${(cop * Win).toFixed(0)} Watt`, w / 2, isSmall ? 48 : padY + 58);
  } else {
    // Pembangkit Listrik Tenaga Uap (PLTU)
    ctx.font = (isSmall ? "bold 11px" : "800 13px") + " Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = isLight ? "#0f172a" : "#f8fafc";
    ctx.fillText(isSmall ? "PLTU (Siklus Rankine)" : "Pembangkit Listrik Tenaga Uap (Siklus Rankine)", w / 2, isSmall ? 22 : 35);

    // Gambar Siklus 4 Blok: Boiler, Turbin Generator, Kondensor, Pompa
    const bW = isSmall ? 64 : 80, bH = isSmall ? 36 : 50;
    const bY1 = isSmall ? 55 : 80, bY2 = h - (isSmall ? 45 : 70);
    const bX1 = w * 0.26, bX2 = w * 0.74;

    // Garis Sirkulasi Uap & Air
    ctx.strokeStyle = isLight ? "#94a3b8" : "#334155";
    ctx.lineWidth = isSmall ? 4.5 : 6;
    ctx.strokeRect(bX1, bY1 + 10, bX2 - bX1, bY2 - bY1);

    // 1. Boiler
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(bX1 - bW / 2, bY1 - 10, bW, bH);
    ctx.fillStyle = "#ffffff";
    ctx.font = (isSmall ? "bold 8.5px" : "700 10px") + " Inter, sans-serif";
    ctx.fillText("BOILER", bX1, bY1 + (isSmall ? 6 : 12));
    ctx.fillText("Kalor Masuk", bX1, bY1 + (isSmall ? 18 : 26));

    // 2. Turbin Generator
    ctx.fillStyle = "#eab308";
    ctx.fillRect(bX2 - bW / 2, bY1 - 10, bW, bH);
    ctx.fillStyle = "#ffffff";
    ctx.fillText("TURBIN", bX2, bY1 + (isSmall ? 6 : 12));
    ctx.fillText("Kerja Listrik", bX2, bY1 + (isSmall ? 18 : 26));

    // 3. Kondensor
    ctx.fillStyle = "#3b82f6";
    ctx.fillRect(bX2 - bW / 2, bY2 - 10, bW, bH);
    ctx.fillStyle = "#ffffff";
    ctx.fillText("KONDENSOR", bX2, bY2 + (isSmall ? 6 : 12));
    ctx.fillText("Pendinginan", bX2, bY2 + (isSmall ? 18 : 26));

    // 4. Pompa Tekanan Tinggi
    ctx.fillStyle = "#10b981";
    ctx.fillRect(bX1 - bW / 2, bY2 - 10, bW, bH);
    ctx.fillStyle = "#ffffff";
    ctx.fillText("POMPA", bX1, bY2 + (isSmall ? 6 : 12));
    ctx.fillText("Sirkulasi Air", bX1, bY2 + (isSmall ? 18 : 26));
  }
}

window.pilihSubBabTermodinamika = pilihSubBabTermodinamika;

window.pilihSubBab = pilihSubBab;
window.pilihSubBabDinamika = pilihSubBabDinamika;


/* ==========================================================================
   MODUL BAB OPTIK GEOMETRI & FISIS (KELAS XI)
   1. Pemantulan & Cermin Lengkung
   2. Pembiasan & Lensa Tipis
   3. Alat-Alat Optik (Mata, Lup, Mikroskop, Teleskop)
   4. Optik Fisis (Dispersi, Interferensi Young, Kisi Difraksi)
   5. Polarisasi Cahaya (Hukum Malus & Sudut Brewster)
   ========================================================================== */

const SUB_BAB_OPTIK = {
  cermin: {
    nama: "Pemantulan & Cermin Lengkung",
    badge: "1/f = 1/s + 1/s′",
    rumus: "1/f = 1/s + 1/s′ | M = |s′/s|",
    deskripsi: "Hukum pemantulan cahaya, sifat bayangan cermin datar, cermin cekung, dan cermin cembung.",
    spek: [
      { k: "s", label: "Jarak benda (s)", sat: "cm", min: 5, max: 70, awal: 30, step: 1, ket: "Jarak benda di depan permukaan cermin." },
      { k: "f", label: "Panjang fokus cermin (f)", sat: "cm", min: -40, max: 40, awal: 20, step: 1, ket: "Positif = Cermin Cekung (konvergen), Negatif = Cermin Cembung (divergen)." }
    ],
    materi: `
      <h2>Pemantulan Cahaya &amp; Cermin Lengkung</h2>
      <p>Cahaya merambat lurus dalam medium homogen. Ketika menabrak permukaan reflektif, berkas cahaya dipantulkan memenuhi <strong>Hukum Pemantulan Snellius</strong>: sudut datang (&theta;_i) sama dengan sudut pantul (&theta;_r), dan berkas datang, berkas pantul, serta garis normal berada pada satu bidang datar.</p>
      
      <div class="sorot-rumus">
        <span class="label-rumus">Persamaan Gauss &amp; Perbesaran Cermin</span>
        <div class="rumus-inti">1/f = 1/s + 1/s′ &emsp;&hArr;&emsp; M = |s′/s| = |h′/h|</div>
        <p class="ket-rumus">f = R/2 | f &gt; 0 untuk cermin cekung; f &lt; 0 untuk cermin cembung; s′ &gt; 0 nyata, s′ &lt; 0 maya</p>
      </div>

      <h3>Tiga Sinar Istimewa Cermin Cekung</h3>
      <ul>
        <li>Sinar datang sejajar sumbu utama dipantulkan melalui titik fokus (F).</li>
        <li>Sinar datang melalui titik fokus dipantulkan sejajar sumbu utama.</li>
        <li>Sinar datang melalui titik pusat kelengkungan (P = 2F) dipantulkan kembali melalui lintasan semula.</li>
      </ul>

      <h3>Hukum Penomoran Ruang Esbach</h3>
      <p>Jumlah ruang benda dan ruang bayangan selalu sama dengan 5 (<strong>R_benda + R_bayangan = 5</strong>). Benda di depan titik fokus selalu menghasilkan bayangan nyata dan terbalik, sedangkan benda di dalam fokus (antara cermin dan F) menghasilkan bayangan maya, tegak, dan diperbesar (seperti cermin rias).</p>
    `
  },

  lensa: {
    nama: "Pembiasan & Lensa Tipis",
    badge: "P = 100/f",
    rumus: "n₁·sin θ₁ = n₂·sin θ₂ | 1/f = 1/s + 1/s′",
    deskripsi: "Hukum pembiasan Snellius, indeks bias medium, pembentukan bayangan lensa cembung dan cekung.",
    spek: [
      { k: "s", label: "Jarak benda (s)", sat: "cm", min: 5, max: 70, awal: 25, step: 1, ket: "Jarak benda di depan lensa." },
      { k: "f", label: "Panjang fokus lensa (f)", sat: "cm", min: -40, max: 40, awal: 15, step: 1, ket: "Positif = Lensa Cembung (konvergen), Negatif = Lensa Cekung (divergen)." }
    ],
    materi: `
      <h2>Pembiasan Cahaya &amp; Lensa Tipis</h2>
      <p>Pembiasan adalah peristiwa pembelokan arah rambat cahaya akibat perbedaan kelajuan gelombang saat melewati batas dua medium berindeks bias beda (<strong>Hukum Snellius</strong>: <em>n₁ &sdot; sin &theta;₁ = n₂ &sdot; sin &theta;₂</em>).</p>

      <div class="sorot-rumus">
        <span class="label-rumus">Persamaan Pembiasan Lensa Tipis &amp; Daya Lensa</span>
        <div class="rumus-inti">1/f = 1/s + 1/s′ &emsp;&hArr;&emsp; P = 100/f (cm) = 1/f (m)</div>
        <p class="ket-rumus">P = kekuatan lensa (Dioptri). Lensa cembung bernilai positif (+), lensa cekung bernilai negatif (&minus;).</p>
      </div>

      <h3>Sinar Istimewa Lensa Cembung (Konvergen)</h3>
      <ul>
        <li>Sinar datang sejajar sumbu utama dibiaskan melalui titik fokus utama aktif di belakang lensa.</li>
        <li>Sinar datang melalui titik pusat optik lensa (O) diteruskan lurus tanpa pembelokan.</li>
        <li>Sinar datang melalui titik fokus depan dibiaskan sejajar sumbu utama.</li>
      </ul>

      <h3>Pemantulan Internal Total &amp; Sudut Kritis</h3>
      <p>Bila cahaya merambat dari medium lebih rapat (n₁) ke medium kurang rapat (n₂) dengan sudut datang lebih besar dari sudut kritis (<em>sin &theta;_c = n₂/n₁</em>), seluruh berkas cahaya akan dipantulkan sempurna ke dalam medium asal. Prinsip ini mendasari teknologi kabel <strong>serat optik (fiber optic)</strong> berkecepatan tinggi.</p>
    `
  },

  alat_optik: {
    nama: "Alat-Alat Optik",
    badge: "Mata, Lup & Mikroskop",
    rumus: "M_lup = sn/f + 1 | M_mikro = M_ob × M_ok",
    deskripsi: "Prinsip kerja kacamata cacat mata, lup pembesar, mikroskop dua lensa, dan teropong bintang.",
    spek: [
      { k: "alat", label: "Pilihan alat optik", sat: "", min: 1, max: 3, awal: 1, step: 1, ket: "1: Kacamata Cacat Mata, 2: Lup Pembesar, 3: Mikroskop Dua Lensa." },
      { k: "sn", label: "Jarak titik dekat mata (s_n)", sat: "cm", min: 15, max: 40, awal: 25, step: 1, ket: "Jarak baca standar mata normal emetropi (standar 25 cm)." },
      { k: "f_alat", label: "Fokus lensa alat (f)", sat: "cm", min: 2, max: 25, awal: 5, step: 0.5, ket: "Fokus lensa pembesar lup atau okuler mikroskop." }
    ],
    materi: `
      <h2>Alat-Alat Optik</h2>
      <p>Alat optik memanfaatkan prinsip pemantulan dan pembiasan cahaya untuk memperbesar sudut pandang visual mata manusia terhadap benda yang terlalu kecil atau terlalu jauh.</p>

      <div class="sorot-rumus">
        <span class="label-rumus">Rumus Perbesaran Lup &amp; Alat Optik</span>
        <div class="rumus-inti">M_{akomodasi} = s_n/f + 1 &emsp;|&emsp; M_{rileks} = s_n/f &emsp;|&emsp; M_{total} = M_{ob} &times; M_{ok}</div>
        <p class="ket-rumus">s_n = jarak baca normal (25 cm); f = panjang fokus lensa lup/okuler</p>
      </div>

      <h3>Mata &amp; Cacat Mata (Ametropi)</h3>
      <ul>
        <li><strong>Miopi (Rabun Jauh):</strong> Bayangan jatuh di depan retina karena daya lensa mata terlalu kuat atau bola mata lonjong. Ditolong dengan lensa cekung: <em>P = &minus;100/PR (cm)</em>.</li>
        <li><strong>Hipermetropi (Rabun Dekat):</strong> Bayangan jatuh di belakang retina. Ditolong lensa cembung: <em>P = 100/s_n &minus; 100/PP (cm)</em>.</li>
        <li><strong>Presbiopi (Mata Tua):</strong> Penurunan elastisitas otot siliaris lensa mata karena faktor usia, ditolong kacamata lensa rangkap (bifokal).</li>
      </ul>

      <h3>Mikroskop &amp; Teropong Bintang</h3>
      <p>Mikroskop memakai dua lensa cembung: <strong>Lensa Objektif</strong> (fokus pendek dekat benda, membentuk bayangan nyata terbalik diperbesar) dan <strong>Lensa Okuler</strong> (berfungsi sebagai lup bagi mata pengamat). Teropong bintang membiaskan cahaya benda luar angkasa dengan perbesaran <em>M = f_{ob} / f_{ok}</em> dan panjang tabung <em>d = f_{ob} + f_{ok}</em>.</p>
    `
  },

  optik_fisis: {
    nama: "Optik Fisis & Difraksi",
    badge: "d·sin θ = m·λ",
    rumus: "d·sin θ = m·λ | Δy = λ·L/d",
    deskripsi: "Dispersi prisma, interferensi celah ganda Young, kisi difraksi, dan lapisan tipis.",
    spek: [
      { k: "lam", label: "Panjang gelombang cahaya (λ)", sat: "nm", min: 400, max: 700, awal: 550, step: 10, ket: "Panjang gelombang cahaya tampak (400 nm ungu hingga 700 nm merah)." },
      { k: "d", label: "Jarak antar-celah (d)", sat: "mm", min: 0.05, max: 0.5, awal: 0.1, step: 0.01, ket: "Jarak celah Young atau konstanta lebar celah kisi." },
      { k: "L", label: "Jarak celah ke layar (L)", sat: "m", min: 0.5, max: 3.0, awal: 1.5, step: 0.1, ket: "Jarak antara bidang celah difraksi dengan layar pengamatan." }
    ],
    materi: `
      <h2>Optik Fisis: Interferensi &amp; Difraksi</h2>
      <p>Optik fisis menelaah perilaku cahaya sebagai gelombang elektromagnetik transversal. Sifat gelombang ini terbukti secara mutlak lewat fenomena dispersi, interferensi, difraksi, dan polarisasi.</p>

      <div class="sorot-rumus">
        <span class="label-rumus">Interferensi Celah Ganda Young &amp; Kisi Difraksi</span>
        <div class="rumus-inti">d &sdot; sin &theta; = m &sdot; &lambda; &emsp;&hArr;&emsp; &Delta;y = (&lambda; &sdot; L) / d</div>
        <p class="ket-rumus">m = 0, 1, 2, ... (orde terang); d = jarak celah; L = jarak layar; &Delta;y = jarak pita terang berdekatan</p>
      </div>

      <h3>Dispersi Cahaya pada Prisma</h3>
      <p>Cahaya putih polikromatik terurai menjadi spektrum warna me-ji-ku-hi-bi-ni-u saat melewati prisma kaca karena indeks bias medium kaca bervariasi bergantung pada frekuensi/panjang gelombang cahaya (cahaya merah membelok paling sedikit, cahaya ungu paling tajam).</p>

      <h3>Interferensi Lapisan Tipis</h3>
      <p>Kemilau warna-warni pada gelembung air sabun dan tumpahan minyak di atas aspal basah terjadi karena superposisi konstruktif dan destruktif antara gelombang cahaya yang dipantulkan oleh permukaan atas dan permukaan bawah lapisan tipis tersebut.</p>
    `
  },

  polarisasi: {
    nama: "Polarisasi Cahaya",
    badge: "I = I₀·cos²θ",
    rumus: "I = I₀·cos²θ | tan θ_B = n₂/n₁",
    deskripsi: "Pengurangan arah getar transversal gelombang cahaya melalui polaroid dan sudut Brewster.",
    spek: [
      { k: "I0", label: "Intensitas mula-mula (I₀)", sat: "W/m²", min: 100, max: 800, awal: 400, step: 50, ket: "Intensitas cahaya alami sebelum masuk filter polaroid." },
      { k: "theta", label: "Sudut transmisi analisator (θ)", sat: "°", min: 0, max: 90, awal: 45, step: 5, ket: "Sudut putaran antara sumbu transmisi polarisator dan analisator." }
    ],
    materi: `
      <h2>Polarisasi Cahaya</h2>
      <p>Polarisasi adalah peristiwa terserapnya sebagian atau seluruh arah getar medan listrik gelombang cahaya sehingga gelombang hanya berosilasi pada satu bidang datar tertentu. Polarisasi membuktikan bahwa <strong>cahaya adalah gelombang transversal</strong> (gelombang longitudinal tidak dapat mengalami polarisasi).</p>

      <div class="sorot-rumus">
        <span class="label-rumus">Hukum Malus &amp; Sudut Polarisasi Brewster</span>
        <div class="rumus-inti">I₂ = I₁ &sdot; cos²&theta; &emsp;&hArr;&emsp; tan &theta;_B = n₂ / n₁</div>
        <p class="ket-rumus">I₁ = I₀/2 (setelah filter pertama); &theta; = sudut antara sumbu polarisator dan analisator</p>
      </div>

      <h3>Empat Cara Polarisasi Cahaya</h3>
      <ul>
        <li><strong>Penyerapan Selektif (Filter Polaroid):</strong> Memanfaatkan kristal polimer paralel yang hanya meloloskan vektor medan listrik sejajar sumbu transmisi (seperti kacamata hitam anti-silau).</li>
        <li><strong>Pemantulan (Sudut Brewster):</strong> Cahaya pantul terpolarisasi linier sempurna saat sinar pantul tegak lurus dengan sinar bias (&theta;_p + &theta;_r = 90&deg;).</li>
        <li><strong>Pembiasan Ganda (Birefringence):</strong> Kristal kalsit memecah berkas cahaya menjadi sinar biasa (ordinary) dan sinar luar biasa (extraordinary).</li>
        <li><strong>Hamburan:</strong> Molekul udara di atmosfer menghamburkan cahaya matahari bersudut 90&deg;, menghasilkan warna biru langit yang terpolarisasi parsial.</li>
      </ul>
    `
  }
};

let oSubAktif = "cermin";
let P_OPTIK = { s: 30, f: 20, alat: 1, sn: 25, f_alat: 5, lam: 550, d: 0.1, L: 1.5, I0: 400, theta: 45 };

function bangunSubBabNavOptik() {
  const nav = $("#oSubbabNav");
  if (!nav) return;
  nav.querySelectorAll(".subbab-btn").forEach(btn => {
    btn.onclick = () => {
      const sub = btn.dataset.sub;
      if (sub && SUB_BAB_OPTIK[sub]) {
        pilihSubBabOptik(sub);
      }
    };
  });
}

function pilihSubBabOptik(subKey, triggerAnimasi = true) {
  if (!SUB_BAB_OPTIK[subKey]) subKey = "cermin";
  oSubAktif = subKey;
  const cfg = SUB_BAB_OPTIK[subKey];

  // Update pills
  const nav = $("#oSubbabNav");
  if (nav) {
    nav.querySelectorAll(".subbab-btn").forEach(b => {
      const aktif = b.dataset.sub === subKey;
      b.classList.toggle("aktif", aktif);
      b.setAttribute("aria-selected", aktif ? "true" : "false");
    });
  }

  // Update banner mini
  const jEl = $("#oSbJudul"), dEl = $("#oSbDeskripsi"), rEl = $("#oSbRumus");
  if (jEl) jEl.textContent = cfg.nama;
  if (dEl) dEl.textContent = cfg.deskripsi;
  if (rEl) rEl.textContent = cfg.rumus;

  // Render teks materi
  const pEl = $("#oPanelKonsep");
  if (pEl) pEl.innerHTML = cfg.materi;

  // Bangun slider parameter
  bangunSliderOptik(cfg.spek);

  // Gambar diagram optik
  hitungDanGambarOptik(subKey);

  // Update teks analogi
  updateAnalogiOptik(subKey);

  // Sinkronkan ke mindmap optik
  if (window.MindmapFisika && typeof window.MindmapFisika.pilihSubBab === "function") {
    window.MindmapFisika.pilihSubBab("optik", subKey);
  }
}

function bangunSliderOptik(spek) {
  const wadah = $("#oSlider");
  if (!wadah) return;
  wadah.innerHTML = "";

  (spek || []).forEach(s => {
    if (P_OPTIK[s.k] === undefined) P_OPTIK[s.k] = s.awal;
    const v = P_OPTIK[s.k];

    const d = document.createElement("div");
    d.className = "slider-wadah";
    d.innerHTML = `
      <div class="slider-info">
        <label for="o_${s.k}">${s.label}</label>
        <span class="nilai" id="o_val_${s.k}">${v} ${s.sat}</span>
      </div>
      <input type="range" id="o_${s.k}" min="${s.min}" max="${s.max}" step="${s.step}" value="${v}">
      <small>${s.ket}</small>
    `;

    const inp = d.querySelector("input");
    inp.oninput = () => {
      const val = parseFloat(inp.value);
      P_OPTIK[s.k] = val;
      const vEl = $(`#o_val_${s.k}`);
      if (vEl) vEl.textContent = `${val} ${s.sat}`;
      hitungDanGambarOptik(oSubAktif);
      updateAnalogiOptik(oSubAktif);
    };

    wadah.appendChild(d);
  });

  const btnReset = $("#oReset");
  if (btnReset) {
    btnReset.onclick = () => {
      (spek || []).forEach(s => {
        P_OPTIK[s.k] = s.awal;
        const inp = $(`#o_${s.k}`);
        if (inp) inp.value = s.awal;
        const vEl = $(`#o_val_${s.k}`);
        if (vEl) vEl.textContent = `${s.awal} ${s.sat}`;
      });
      hitungDanGambarOptik(oSubAktif);
      updateAnalogiOptik(oSubAktif);
    };
  }
}

async function updateAnalogiOptik(sub) {
  const el = $("#oAnalogi");
  if (!el) return;

  // Tampilkan kalkulasi lokal instan tanpa menunggu jaringan
  if (sub === "cermin") {
    const s = P_OPTIK.s || 30, f = P_OPTIK.f || 20;
    const sAksen = (s * f) / (s - f);
    const m = Math.abs(sAksen / s);
    el.innerHTML = `<strong>Kalkulasi Cermin Gauss:</strong> Benda pada s = ${s} cm, f = ${f} cm menghasilkan s′ = ${sAksen.toFixed(1)} cm (Perbesaran M = ${m.toFixed(2)}×).`;
  } else if (sub === "lensa") {
    const s = P_OPTIK.s || 25, f = P_OPTIK.f || 15;
    const sAksen = (s * f) / (s - f);
    const m = Math.abs(sAksen / s);
    el.innerHTML = `<strong>Kalkulasi Lensa Tipis:</strong> Benda pada s = ${s} cm, f = ${f} cm menghasilkan s′ = ${sAksen.toFixed(1)} cm (Kekuatan Lensa P = ${(100/f).toFixed(2)} Dioptri).`;
  } else if (sub === "alat_optik") {
    const sn = P_OPTIK.sn || 25, f = P_OPTIK.f_alat || 5;
    el.innerHTML = `<strong>Alat Optik Pembesar:</strong> Perbesaran lup berfokus ${f} cm pada mata normal sn = ${sn} cm menghasilkan M = ${(sn/f + 1).toFixed(1)}× (akomodasi maksimum).`;
  } else if (sub === "optik_fisis") {
    const lam = P_OPTIK.lam || 550, d = P_OPTIK.d || 0.1, L = P_OPTIK.L || 1.5;
    const dy = (lam * 1e-9 * L) / (d * 1e-3) * 1000;
    el.innerHTML = `<strong>Interferensi Celah Ganda:</strong> Cahaya λ = ${lam} nm pada celah d = ${d} mm, L = ${L} m menghasilkan jarak antar pita terang Δy = ${dy.toFixed(2)} mm.`;
  } else if (sub === "polarisasi") {
    const I0 = P_OPTIK.I0 || 400, th = P_OPTIK.theta || 45;
    const I = (I0 / 2) * Math.pow(Math.cos(th * Math.PI / 180), 2);
    el.innerHTML = `<strong>Hukum Malus:</strong> Intensitas cahaya awal ${I0} W/m² setelah dua filter polaroid bersudut ${th}° menjadi I = ${I.toFixed(1)} W/m².`;
  }

  // Sinkronisasi backend didebounce agar dragging slider lancar
  clearTimeout(updateAnalogiOptik._timer);
  updateAnalogiOptik._timer = setTimeout(async () => {
    const q = new URLSearchParams();
    const cfg = SUB_BAB_OPTIK[sub];
    if (cfg && cfg.spek) {
      cfg.spek.forEach(s => q.set(s.k, P_OPTIK[s.k]));
    }
    try {
      const res = await fetch(`/api/optik/${sub}/analogi?${q.toString()}`);
      if (res.ok) {
        const data = await res.json();
        if (data.html) el.innerHTML = data.html;
      }
    } catch (e) { /* fallback lokal sudah aktif */ }
  }, 250);
}

function hitungDanGambarOptik(sub) {
  const canvas = $("#oCJalan");
  if (!canvas) return;
  const r = window.devicePixelRatio || 1;
  const w = (canvas.parentElement ? canvas.parentElement.clientWidth : 0) || 500;
  const h = canvas.clientHeight || 320;
  const tw = Math.round(w * r);
  const th = Math.round(h * r);
  if (canvas.width !== tw || canvas.height !== th) {
    canvas.width = tw;
    canvas.height = th;
  }
  const ctx = canvas.getContext("2d");
  ctx.setTransform(r, 0, 0, r, 0, 0);
  const isLight = document.documentElement.getAttribute("data-tema") === "light";

  ctx.clearRect(0, 0, w, h);
  const midY = h / 2;

  if (sub === "cermin") {
    const s = P_OPTIK.s || 30;
    const f = P_OPTIK.f || 20;
    const cerminX = w * 0.65;
    const scale = 3.5;

    // Sumbu utama
    ctx.strokeStyle = isLight ? "#94a3b8" : "#475569";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(30, midY);
    ctx.lineTo(w - 30, midY);
    ctx.stroke();

    // Cermin lengkung (busur)
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 4;
    ctx.beginPath();
    if (f > 0) {
      ctx.arc(cerminX + 80, midY, 80, Math.PI * 0.82, Math.PI * 1.18);
    } else {
      ctx.arc(cerminX - 80, midY, 80, -Math.PI * 0.18, Math.PI * 0.18);
    }
    ctx.stroke();

    // Titik F dan C
    const fX = cerminX - f * scale;
    const cX = cerminX - 2 * f * scale;
    ctx.fillStyle = "#f59e0b";
    [fX, cX].forEach((pos, idx) => {
      if (pos > 30 && pos < w - 30) {
        ctx.beginPath();
        ctx.arc(pos, midY, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = "bold 11px Inter, sans-serif";
        ctx.fillText(idx === 0 ? "F" : "P (2F)", pos - 8, midY + 18);
      }
    });

    // Benda (panah tegak)
    const bendaX = cerminX - s * scale;
    const bendaTinggi = 50;
    if (bendaX > 30) {
      ctx.strokeStyle = "#22c55e";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(bendaX, midY);
      ctx.lineTo(bendaX, midY - bendaTinggi);
      ctx.stroke();
      // Panah
      ctx.fillStyle = "#22c55e";
      ctx.beginPath();
      ctx.moveTo(bendaX, midY - bendaTinggi - 6);
      ctx.lineTo(bendaX - 5, midY - bendaTinggi);
      ctx.lineTo(bendaX + 5, midY - bendaTinggi);
      ctx.fill();
      ctx.fillText("Benda", bendaX - 14, midY - bendaTinggi - 10);
    }

    // Sinar 1: Sejajar sumbu -> dipantulkan melalui F
    ctx.strokeStyle = "rgba(239, 68, 68, 0.75)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(bendaX, midY - bendaTinggi);
    ctx.lineTo(cerminX, midY - bendaTinggi);
    ctx.lineTo(fX, midY);
    ctx.stroke();

    // Bayangan
    const sAksen = (s * f) / (s - f);
    const m = Math.abs(sAksen / s);
    const bayanganX = cerminX - sAksen * scale;
    const bayanganTinggi = bendaTinggi * m;

    if (bayanganX > 30 && bayanganX < w - 30 && Math.abs(sAksen) < 200) {
      const isNyata = sAksen > 0;
      ctx.strokeStyle = isNyata ? "#ef4444" : "#a855f7";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(bayanganX, midY);
      ctx.lineTo(bayanganX, isNyata ? midY + bayanganTinggi : midY - bayanganTinggi);
      ctx.stroke();
      ctx.fillStyle = isNyata ? "#ef4444" : "#a855f7";
      ctx.fillText(isNyata ? "Bayangan (Nyata)" : "Bayangan (Maya)", bayanganX - 25, isNyata ? midY + bayanganTinggi + 16 : midY - bayanganTinggi - 10);
    }

  } else if (sub === "lensa") {
    const s = P_OPTIK.s || 25;
    const f = P_OPTIK.f || 15;
    const lensaX = w * 0.5;
    const scale = 3.5;

    // Sumbu optik
    ctx.strokeStyle = isLight ? "#94a3b8" : "#475569";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(30, midY);
    ctx.lineTo(w - 30, midY);
    ctx.stroke();

    // Lensa vertikal
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(lensaX, midY - 110);
    ctx.lineTo(lensaX, midY + 110);
    ctx.stroke();

    // Titik F1 dan F2
    const fKiri = lensaX - f * scale;
    const fKanan = lensaX + f * scale;
    ctx.fillStyle = "#f59e0b";
    [fKiri, fKanan].forEach((pos, idx) => {
      ctx.beginPath();
      ctx.arc(pos, midY, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = "bold 11px Inter, sans-serif";
      ctx.fillText(idx === 0 ? "F₁" : "F₂", pos - 6, midY + 18);
    });

    // Benda
    const bendaX = lensaX - s * scale;
    const bendaTinggi = 50;
    if (bendaX > 30) {
      ctx.strokeStyle = "#22c55e";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(bendaX, midY);
      ctx.lineTo(bendaX, midY - bendaTinggi);
      ctx.stroke();
      ctx.fillStyle = "#22c55e";
      ctx.fillText("Benda", bendaX - 14, midY - bendaTinggi - 8);
    }

    // Sinar datang dan bias
    ctx.strokeStyle = "rgba(239, 68, 68, 0.75)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(bendaX, midY - bendaTinggi);
    ctx.lineTo(lensaX, midY - bendaTinggi);
    ctx.lineTo(fKanan, midY);
    ctx.lineTo(w - 40, midY + (midY - (midY - bendaTinggi)) * 1.5);
    ctx.stroke();

    // Bayangan
    const sAksen = (s * f) / (s - f);
    const m = Math.abs(sAksen / s);
    const bayanganX = lensaX + sAksen * scale;
    const bayanganTinggi = bendaTinggi * m;

    if (bayanganX > 30 && bayanganX < w - 30 && Math.abs(sAksen) < 200) {
      const isNyata = sAksen > 0;
      ctx.strokeStyle = isNyata ? "#ef4444" : "#a855f7";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(bayanganX, midY);
      ctx.lineTo(bayanganX, isNyata ? midY + bayanganTinggi : midY - bayanganTinggi);
      ctx.stroke();
      ctx.fillStyle = isNyata ? "#ef4444" : "#a855f7";
      ctx.fillText(isNyata ? "Bayangan (Nyata)" : "Bayangan (Maya)", bayanganX - 25, isNyata ? midY + bayanganTinggi + 16 : midY - bayanganTinggi - 10);
    }

  } else if (sub === "alat_optik") {
    const modeAlat = Math.round(+P_OPTIK.alat || 1); // 1: Kacamata/Mata, 2: Lup, 3: Mikroskop
    const sn = +P_OPTIK.sn || 25;
    const fAlat = +P_OPTIK.f_alat || 5;
    const isSmall = w < 420;

    // Helper gambar lensa cembung / cekung
    const drawLens = (lx, halfH, isConcave, warna = "#38bdf8") => {
      ctx.strokeStyle = warna;
      ctx.fillStyle = warna === "#38bdf8" ? "rgba(56, 189, 248, 0.16)" : "rgba(16, 185, 129, 0.16)";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      if (!isConcave) {
        ctx.moveTo(lx, midY - halfH);
        ctx.quadraticCurveTo(lx + 14, midY, lx, midY + halfH);
        ctx.quadraticCurveTo(lx - 14, midY, lx, midY - halfH);
      } else {
        ctx.moveTo(lx - 9, midY - halfH);
        ctx.lineTo(lx + 9, midY - halfH);
        ctx.quadraticCurveTo(lx + 2, midY, lx + 9, midY + halfH);
        ctx.lineTo(lx - 9, midY + halfH);
        ctx.quadraticCurveTo(lx - 2, midY, lx - 9, midY - halfH);
      }
      ctx.fill();
      ctx.stroke();
    };

    // Helper gambar panah benda/bayangan
    const drawArrow = (ax, yBase, yTip, col, dashed = false) => {
      ctx.save();
      if (dashed) ctx.setLineDash([4, 4]);
      ctx.strokeStyle = col;
      ctx.fillStyle = col;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(ax, yBase);
      ctx.lineTo(ax, yTip);
      ctx.stroke();
      ctx.setLineDash([]);
      const dir = yTip < yBase ? -1 : 1;
      ctx.beginPath();
      ctx.moveTo(ax, yTip);
      ctx.lineTo(ax - 5, yTip - dir * 8);
      ctx.lineTo(ax + 5, yTip - dir * 8);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    // Helper gambar simbol mata pengamat
    const drawEye = (ex, ey) => {
      ctx.strokeStyle = isLight ? "#334155" : "#cbd5e1";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ex - 14, ey);
      ctx.quadraticCurveTo(ex, ey - 10, ex + 14, ey);
      ctx.quadraticCurveTo(ex, ey + 10, ex - 14, ey);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(ex - 3, ey, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#38bdf8";
      ctx.fill();
    };

    if (modeAlat === 1) {
      // 1. MATA & KACAMATA KOREKSI (MIopi / HIPERMETROPI)
      const isMiopi = fAlat >= 12; // fokus panjang / cekung koreksi jauh, atau tampilkan perbandingan
      const eyeCx = w * 0.72;
      const eyeRx = Math.min(58, w * 0.16);
      const eyeRy = Math.min(48, h * 0.20);
      const corneaX = eyeCx - eyeRx;
      const retinaX = eyeCx + eyeRx;
      const specX = corneaX - (isSmall ? 34 : 50);

      // Bola Mata & Kornea
      ctx.fillStyle = isLight ? "rgba(56, 189, 248, 0.08)" : "rgba(56, 189, 248, 0.10)";
      ctx.strokeStyle = isLight ? "#475569" : "#94a3b8";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(eyeCx, midY, eyeRx, eyeRy, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Lensa Kristalin Mata
      drawLens(corneaX + 14, eyeRy * 0.68, false, "#10b981");

      // Lensa Kacamata Koreksi di depan mata
      drawLens(specX, eyeRy * 0.88, isMiopi, "#38bdf8");

      // Berkas Sinar Sejajar dari Kiri -> Kacamata -> Lensa Mata -> Fokus di Retina
      const rOff = eyeRy * 0.45;
      const divergedOff = isMiopi ? rOff * 1.24 : rOff * 0.76;

      // Sinar masuk (sejajar)
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 2.2;
      [-rOff, rOff].forEach((dy, idx) => {
        const yIn = midY + dy;
        const yMata = midY + (idx === 0 ? -divergedOff : divergedOff);
        ctx.beginPath();
        ctx.moveTo(22, yIn);
        ctx.lineTo(specX, yIn);
        ctx.lineTo(corneaX + 14, yMata);
        ctx.lineTo(retinaX, midY); // Tepat fokus di retina!
        ctx.stroke();
      });

      // Garis putus-putus tanpa kacamata (jatuh di depan retina untuk miopi, di belakang untuk hipermetropi)
      const uncorrX = isMiopi ? retinaX - eyeRx * 0.42 : retinaX + eyeRx * 0.38;
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "rgba(239, 68, 68, 0.7)";
      ctx.lineWidth = 1.5;
      [-rOff, rOff].forEach(dy => {
        ctx.beginPath();
        ctx.moveTo(corneaX + 14, midY + dy);
        ctx.lineTo(uncorrX, midY);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Titik fokus di Retina
      ctx.beginPath();
      ctx.arc(retinaX, midY, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = "#22c55e";
      ctx.fill();

      // Label informatif
      ctx.font = "bold 11px Inter, sans-serif";
      ctx.fillStyle = isLight ? "#0f172a" : "#f1f5f9";
      ctx.textAlign = "left";
      ctx.fillText(isMiopi ? "Koreksi Miopi (Lensa Cekung −)" : "Koreksi Hipermetropi (Lensa Cembung +)", 16, 26);

      ctx.font = "10px Inter, sans-serif";
      ctx.fillStyle = "#38bdf8";
      ctx.textAlign = "center";
      ctx.fillText("Kacamata", specX, midY + eyeRy + 16);
      ctx.fillStyle = "#22c55e";
      ctx.fillText("Retina (Fokus)", retinaX - 10, midY - eyeRy - 10);
      ctx.fillStyle = "#ef4444";
      ctx.fillText("Tanpa Kacamata", Math.min(w - 48, uncorrX), midY + eyeRy + 16);

    } else if (modeAlat === 2) {
      // 2. LUP (KACA PEMBESAR - LENSA CEMBUNG TUNGGAL)
      const lensX = w * 0.54;
      const scalePx = isSmall ? 3.2 : 4.6;
      const fPx = Math.max(36, Math.min(w * 0.28, fAlat * scalePx * 1.4));
      const sObjCm = (fAlat * sn) / (fAlat + sn);
      const mLup = sn / fAlat + 1;

      // Benda kecil di Ruang I (antara O dan F: 0 < s < f)
      const objX = lensX - fPx * (sObjCm / fAlat);
      const hObj = 22;
      const imgDistPx = Math.min(lensX - 24, fPx * (sn / fAlat));
      const imgX = lensX - imgDistPx;
      const hImg = Math.min(h * 0.26, hObj * Math.min(3.4, mLup));

      drawLens(lensX, h * 0.34, false, "#38bdf8");

      // Titik Fokus F dan F'
      [lensX - fPx, lensX + fPx].forEach((fx, i) => {
        if (fx > 14 && fx < w - 14) {
          ctx.beginPath(); ctx.arc(fx, midY, 3.5, 0, Math.PI * 2); ctx.fillStyle = "#f59e0b"; ctx.fill();
          ctx.font = "bold 10px Inter, sans-serif"; ctx.textAlign = "center";
          ctx.fillText(i === 0 ? "F" : "F'", fx, i === 0 ? midY - 8 : midY + 14);
        }
      });

      // Sinar 1: sejajar sumbu utama -> dibiaskan melewati F' menuju mata
      const yTip = midY - hObj;
      const slope1 = hObj / fPx;
      const eyeX = Math.min(w - 28, lensX + fPx + 36);
      const yRay1End = midY - hObj + slope1 * (eyeX - lensX);

      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(objX, yTip);
      ctx.lineTo(lensX, yTip);
      ctx.lineTo(eyeX, yRay1End);
      ctx.stroke();

      // Sinar 2: melalui pusat optik O lurus
      const slope2 = hObj / Math.max(8, lensX - objX);
      const yRay2End = midY + slope2 * (eyeX - lensX);
      ctx.beginPath();
      ctx.moveTo(objX, yTip);
      ctx.lineTo(eyeX, yRay2End);
      ctx.stroke();

      // Perpanjangan sinar mundur (putus-putus) membentuk Bayangan Maya Tegak Diperbesar
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "rgba(168, 85, 247, 0.85)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(lensX, yTip);
      ctx.lineTo(imgX, midY - hImg);
      ctx.moveTo(objX, yTip);
      ctx.lineTo(imgX, midY - hImg);
      ctx.stroke();
      ctx.setLineDash([]);

      // Benda & Bayangan
      drawArrow(objX, midY, yTip, "#10b981", false);
      drawArrow(imgX, midY, midY - hImg, "#a855f7", true);
      drawEye(eyeX, midY);

      ctx.font = "bold 11px Inter, sans-serif";
      ctx.fillStyle = isLight ? "#0f172a" : "#f1f5f9";
      ctx.textAlign = "left";
      ctx.fillText(`Lup Pembesar (M = ${mLup.toFixed(1)}× | f = ${fAlat} cm)`, 16, 26);
      ctx.font = "10px Inter, sans-serif";
      ctx.fillStyle = "#10b981";
      ctx.textAlign = "center";
      ctx.fillText("Benda", objX, midY + 14);
      ctx.fillStyle = "#a855f7";
      ctx.fillText("Bayangan Maya", Math.max(46, imgX), midY - hImg - 8);

    } else {
      // 3. MIKROSKOP CAHAYA (LENSA OBJEKTIF + LENSA OKULER)
      const l1X = w * 0.32;
      const l2X = w * 0.68;
      const fObPx = 28;
      const fOkPx = Math.max(32, Math.min(72, fAlat * 2.8));
      const objX = l1X - fObPx * 1.45; // Di ruang II objektif (f_ob < s_ob < 2f_ob)
      const hObj = 16;

      // Bayangan antara nyata terbalik di ruang I okuler
      const interX = l2X - fOkPx * 0.62;
      const mOb = (interX - l1X) / Math.max(10, l1X - objX);
      const hInter = Math.min(48, hObj * mOb);

      drawLens(l1X, 58, false, "#38bdf8");
      drawLens(l2X, 78, false, "#0ea5e9");

      // Benda preparat kecil & bayangan antara terbalik
      drawArrow(objX, midY, midY - hObj, "#10b981", false);
      drawArrow(interX, midY, midY + hInter, "#f59e0b", false);

      // Berkas sinar dari preparat -> Lensa Objektif -> Bayangan Antara
      ctx.strokeStyle = "rgba(234, 179, 8, 0.85)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(objX, midY - hObj);
      ctx.lineTo(l1X, midY - hObj);
      ctx.lineTo(interX, midY + hInter);
      ctx.moveTo(objX, midY - hObj);
      ctx.lineTo(interX, midY + hInter);
      ctx.stroke();

      // Berkas sinar dari Bayangan Antara -> Lensa Okuler -> Mata Pengamat
      const eyeX = Math.min(w - 22, l2X + fOkPx + 26);
      const slopeOk1 = -hInter / fOkPx;
      const yEye1 = midY + hInter + slopeOk1 * (eyeX - l2X);
      const slopeOk2 = hInter / Math.max(10, l2X - interX);
      const yEye2 = midY + slopeOk2 * (eyeX - l2X);

      ctx.strokeStyle = "#38bdf8";
      ctx.beginPath();
      ctx.moveTo(interX, midY + hInter);
      ctx.lineTo(l2X, midY + hInter);
      ctx.lineTo(eyeX, yEye1);
      ctx.moveTo(interX, midY + hInter);
      ctx.lineTo(eyeX, yEye2);
      ctx.stroke();

      // Perpanjangan sinar maya membentuk Bayangan Akhir Sangat Diperbesar
      const finalImgX = Math.max(24, l1X - 42);
      const hFinal = Math.min(h * 0.34, hInter * 1.8);
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "rgba(168, 85, 247, 0.85)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(l2X, midY + hInter);
      ctx.lineTo(finalImgX, midY + hFinal);
      ctx.moveTo(interX, midY + hInter);
      ctx.lineTo(finalImgX, midY + hFinal);
      ctx.stroke();
      ctx.setLineDash([]);

      drawArrow(finalImgX, midY, midY + hFinal, "#a855f7", true);
      drawEye(eyeX, midY);

      const mTot = Math.round(10 * (sn / fAlat + 1));
      ctx.font = "bold 11px Inter, sans-serif";
      ctx.fillStyle = isLight ? "#0f172a" : "#f1f5f9";
      ctx.textAlign = "left";
      ctx.fillText(`Mikroskop Cahaya (M_total ≈ ${mTot}×)`, 16, 26);
      ctx.font = "10px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#10b981";
      ctx.fillText("Preparat", objX, midY - hObj - 8);
      ctx.fillStyle = "#f59e0b";
      ctx.fillText("Bay. Antara", interX, midY - 8);
      ctx.fillStyle = "#38bdf8";
      ctx.fillText("Objektif", l1X, midY - 64);
      ctx.fillText("Okuler", l2X, midY - 84);
      ctx.fillStyle = "#a855f7";
      ctx.fillText("Bayangan Akhir", Math.max(46, finalImgX), midY + hFinal + 14);
    }

  } else if (sub === "optik_fisis") {
    // Kisi Difraksi & Celah Ganda
    const slitX = w * 0.3;
    const screenX = w * 0.85;

    // Penghalang dengan 2 celah
    ctx.fillStyle = isLight ? "#475569" : "#64748b";
    ctx.fillRect(slitX - 4, 30, 8, midY - 40);
    ctx.fillRect(slitX - 4, midY - 25, 8, 50);
    ctx.fillRect(slitX - 4, midY + 35, 8, h - midY - 65);

    // Layar
    ctx.fillStyle = isLight ? "#334155" : "#cbd5e1";
    ctx.fillRect(screenX, 20, 6, h - 40);

    // Pola pita terang-gelap di layar
    const lam = P_OPTIK.lam || 550;
    const warna = lam < 450 ? "#a855f7" : (lam < 500 ? "#3b82f6" : (lam < 580 ? "#22c55e" : (lam < 620 ? "#eab308" : "#ef4444")));

    [-60, -30, 0, 30, 60].forEach((offset, idx) => {
      const alpha = idx === 2 ? 1.0 : (Math.abs(offset) === 30 ? 0.65 : 0.35);
      ctx.fillStyle = warna;
      ctx.globalAlpha = alpha;
      ctx.fillRect(screenX + 8, midY + offset - 6, 25, 12);
      ctx.globalAlpha = 1.0;
    });

    ctx.font = "bold 11px Inter, sans-serif";
    ctx.fillStyle = isLight ? "#1e293b" : "#f1f5f9";
    ctx.fillText("Pola Pita Interferensi Layar", screenX - 60, h - 15);

  } else if (sub === "polarisasi") {
    // Dua filter polaroid
    const p1X = w * 0.35;
    const p2X = w * 0.7;
    const th = P_OPTIK.theta || 45;

    // Sinar datang
    ctx.strokeStyle = "#eab308";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(30, midY); ctx.lineTo(p1X, midY);
    ctx.stroke();

    // Filter 1 (Polarisator vertikal)
    ctx.fillStyle = "rgba(56, 189, 248, 0.25)";
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 3;
    ctx.fillRect(p1X - 15, midY - 60, 30, 120);
    ctx.strokeRect(p1X - 15, midY - 60, 30, 120);
    ctx.fillText("Polarisator (0°)", p1X - 35, midY + 80);

    // Sinar terpolarisasi parsial
    ctx.strokeStyle = "rgba(234, 179, 8, 0.6)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(p1X, midY); ctx.lineTo(p2X, midY);
    ctx.stroke();

    // Filter 2 (Analisator bersudut theta)
    ctx.save();
    ctx.translate(p2X, midY);
    ctx.rotate(th * Math.PI / 180);
    ctx.fillStyle = "rgba(168, 85, 247, 0.25)";
    ctx.strokeStyle = "#a855f7";
    ctx.lineWidth = 3;
    ctx.fillRect(-15, -60, 30, 120);
    ctx.strokeRect(-15, -60, 30, 120);
    ctx.restore();

    ctx.fillText(`Analisator (${th}°)`, p2X - 35, midY + 80);

    // Sinar keluar (Hukum Malus)
    const factor = Math.pow(Math.cos(th * Math.PI / 180), 2);
    ctx.strokeStyle = `rgba(234, 179, 8, ${factor})`;
    ctx.lineWidth = Math.max(0.5, 5 * factor);
    ctx.beginPath();
    ctx.moveTo(p2X, midY); ctx.lineTo(w - 30, midY);
    ctx.stroke();
  }
}

window.pilihSubBabOptik = pilihSubBabOptik;
window.bangunSubBabNavOptik = bangunSubBabNavOptik;



/* ==========================================================================
   MODUL BAB LISTRIK STATIS & DINAMIS (KELAS XII)
   1. Gaya Coulomb & Medan Listrik
   2. Kapasitor & Energi Listrik
   3. Arus Listrik & Hukum Ohm
   4. Rangkaian Resistor & Hukum Kirchhoff
   5. Daya & Energi Listrik
   ========================================================================== */

const SUB_BAB_LISTRIK = {
  listrik_statis: {
    nama: "Gaya Coulomb & Medan Listrik",
    badge: "F = k·q₁·q₂/r²",
    rumus: "F = k·q₁·q₂/r² | E = k·q/r² | V = k·q/r",
    deskripsi: "Hukum Coulomb gaya elektrostatik muatan titik, medan listrik, dan potensial listrik.",
    spek: [
      { k: "q1", label: "Muatan 1 (q₁)", sat: "µC", min: -10, max: 10, awal: 2, step: 1, ket: "Besar muatan titik pertama (positif / negatif)." },
      { k: "q2", label: "Muatan 2 (q₂)", sat: "µC", min: -10, max: 10, awal: -3, step: 1, ket: "Besar muatan titik kedua." },
      { k: "r", label: "Jarak pisah muatan (r)", sat: "cm", min: 2, max: 50, awal: 10, step: 1, ket: "Jarak pemisah antara kedua muatan." }
    ],
    materi: `
      <h2>Gaya Coulomb & Kuat Medan Listrik</h2>
      <p><strong>Elektrostatika</strong> mempelajari fenomena interaksi muatan-muatan listrik yang berada dalam keadaan diam relatif. Konsep dasar kelistrikan berpijak pada prinsip kekekalan muatan dan gaya interaksi antar-muatan.</p>
      
      <div class="kartu-rumus">
        <h3>Hukum Coulomb</h3>
        <p class="rumus-besar">F = k · \frac{|q₁ · q₂|}{r²}</p>
        <p>Di mana <em>k = 1/(4πε₀) ≈ 9 × 10⁹ N·m²/C²</em>. Gaya bersifat <strong>tolak-menolak</strong> jika kedua muatan sejenis, dan <strong>tarik-menarik</strong> jika muatan berlainan jenis.</p>
      </div>

      <h3>Medan Listrik &amp; Garis-Garis Gaya</h3>
      <p>Setiap muatan listrik memancarkan pengaruh ke ruang di sekitarnya yang disebut <strong>medan listrik (E)</strong>. Kuat medan listrik didefinisikan sebagai gaya elektrostatik per satuan muatan uji:</p>
      <div class="kartu-rumus">
        <p class="rumus-besar">E = \frac{F}{q₀} = k · \frac{|q|}{r²}</p>
        <p>Arah garis gaya medan listrik selalu <em>keluar memancar menjauhi muatan positif</em> dan <em>masuk mengarah menuju muatan negatif</em>.</p>
      </div>

      <h3>Potensial Listrik &amp; Usaha</h3>
      <p>Potensial listrik (V) adalah energi potensial elektrostatik per satuan muatan: <em>V = k · q / r</em>. Usaha yang diperlukan untuk memindahkan muatan uji q dari titik berpotensial V_A ke V_B dirumuskan: <strong>W = q · (V_B − V_A) = q · ΔV</strong>.</p>
    `
  },

  kapasitor: {
    nama: "Kapasitor & Energi Listrik",
    badge: "C = ε₀·A/d",
    rumus: "C = ε₀·A/d | Q = C·V | W = ½·C·V²",
    deskripsi: "Kapasitor keping sejajar, muatan tersimpan, bahan dielektrik, dan energi elektrostatik.",
    spek: [
      { k: "A", label: "Luas keping (A)", sat: "cm²", min: 10, max: 200, awal: 50, step: 5, ket: "Luas plat penampang keping kapasitor." },
      { k: "d", label: "Jarak antar keping (d)", sat: "mm", min: 0.5, max: 10.0, awal: 2.0, step: 0.5, ket: "Celah jarak antar plat konduktor." },
      { k: "V", label: "Tegangan pengisian (V)", sat: "V", min: 1, max: 50, awal: 12, step: 1, ket: "Beda potensial catu daya pengisi muatan." }
    ],
    materi: `
      <h2>Kapasitor Keping Sejajar &amp; Akumulasi Energi</h2>
      <p><strong>Kapasitor</strong> adalah komponen pasif yang mampu menyimpan muatan listrik dan energi potensial listrik di dalam ruang medan listrik antara dua konduktor yang dipisahkan oleh isolator (dielektrik).</p>
      
      <div class="kartu-rumus">
        <h3>Kapasitansi Keping Sejajar</h3>
        <p class="rumus-besar">C = \varepsilon_r \cdot \varepsilon_0 \cdot \frac{A}{d}</p>
        <p>Dengan <em>ε₀ = 8,85 × 10⁻¹² F/m</em>. Kapasitas (C) berbanding lurus dengan luas keping (A) dan berbanding terbalik dengan jarak pisah (d).</p>
      </div>

      <h3>Muatan &amp; Energi Potensial Listrik Tersimpan</h3>
      <p>Jumlah muatan Q yang tertimbun pada plat sebanding dengan beda potensial V yang diberikan:</p>
      <div class="kartu-rumus">
        <p class="rumus-besar">Q = C · V \quad | \quad W = \frac{1}{2} C V² = \frac{1}{2} Q V = \frac{Q²}{2C}</p>
        <p>Energi ini dapat dilepaskan secara spontan dalam waktu milidetik, contohnya pada lampu kilat (flash) kamera.</p>
      </div>

      <h3>Kombinasi Kapasitor</h3>
      <ul>
        <li><strong>Susunan Seri:</strong> Muatan tiap kapasitor sama (Q_tot = Q₁ = Q₂), kapasitas mengecil: <em>1/C_s = 1/C₁ + 1/C₂</em>.</li>
        <li><strong>Susunan Paralel:</strong> Tegangan tiap kapasitor sama (V_tot = V₁ = V₂), kapasitas bertambah: <em>C_p = C₁ + C₂</em>.</li>
      </ul>
    `
  },

  hukum_ohm: {
    nama: "Arus Listrik & Hukum Ohm",
    badge: "V = I·R",
    rumus: "V = I·R | R = ρ·L/A | I = Q/t",
    deskripsi: "Arus listrik DC, Hukum Ohm, resistansi penghantar, dan pengaruh panjang serta luas kawat.",
    spek: [
      { k: "V", label: "Tegangan sumber (V)", sat: "V", min: 1, max: 24, awal: 12, step: 0.5, ket: "Beda potensial catu daya DC." },
      { k: "R", label: "Resistansi beban (R)", sat: "Ω", min: 5, max: 100, awal: 20, step: 1, ket: "Hambatan resistor dalam sirkuit." },
      { k: "L", label: "Panjang kawat (L)", sat: "m", min: 1, max: 20, awal: 5, step: 1, ket: "Panjang kabel tembaga penghubung." }
    ],
    materi: `
      <h2>Arus Listrik Searah &amp; Hukum Ohm</h2>
      <p><strong>Arus listrik (I)</strong> adalah laju aliran bersih muatan listrik yang mengalir melalui suatu luas penampang kawat konduktor per satuan waktu:</p>
      <div class="kartu-rumus">
        <p class="rumus-besar">I = \frac{Q}{t} \quad | \quad I = n \cdot e \cdot A \cdot v_d</p>
        <p>Secara mikroskopis, arus ditentukan oleh kerapatan elektron konduksi (n), muatan elementer (e), luas penampang (A), dan kecepatan hanyut elektron (v_d).</p>
      </div>

      <h3>Hukum Ohm</h3>
      <p>Ditemukan oleh fisikawan Jerman Georg Simon Ohm pada tahun 1827: pada suhu konstan, kuat arus yang mengalir melalui konduktor berbanding lurus dengan beda potensial pada kedua ujungnya:</p>
      <div class="kartu-rumus">
        <p class="rumus-besar">V = I · R \iff I = \frac{V}{R}</p>
        <p>Grafik hubungan tegangan V terhadap arus I berupa garis lurus melalui titik asal, di mana gradien kemiringannya menyatakan hambatan R (Ohm, Ω).</p>
      </div>

      <h3>Hambatan Kawat Penghantar (Resistivitas)</h3>
      <p>Besar hambatan listrik suatu kawat bergantung pada karakteristik fisis bahan pembuatnya:</p>
      <div class="kartu-rumus">
        <p class="rumus-besar">R = \rho \cdot \frac{L}{A}</p>
        <p>Di mana <em>ρ</em> adalah hambatan jenis (resistivitas bahan dalam Ω·m), <em>L</em> adalah panjang kawat, dan <em>A</em> adalah luas penampang kawat.</p>
      </div>
    `
  },

  rangkaian: {
    nama: "Rangkaian Resistor & Kirchhoff",
    badge: "Hukum Kirchhoff",
    rumus: "R_seri = R₁ + R₂ | 1/R_par = 1/R₁ + 1/R₂ | ΣI = 0",
    deskripsi: "Susunan resistor seri-paralel, pembagi tegangan, pembagi arus, dan analisis loop Kirchhoff.",
    spek: [
      { k: "mode", label: "Tipe Rangkaian", sat: "", min: 1, max: 3, awal: 1, step: 1, ket: "1: Rangkaian Seri, 2: Rangkaian Paralel, 3: Rangkaian Campuran." },
      { k: "r1", label: "Hambatan R₁", sat: "Ω", min: 5, max: 50, awal: 10, step: 5, ket: "Nilai resistor R₁." },
      { k: "r2", label: "Hambatan R₂", sat: "Ω", min: 5, max: 50, awal: 20, step: 5, ket: "Nilai resistor R₂." },
      { k: "vs", label: "Tegangan Catu Daya (Vs)", sat: "V", min: 6, max: 36, awal: 12, step: 2, ket: "Tegangan total sumber daya." }
    ],
    materi: `
      <h2>Rangkaian Resistor &amp; Analisis Hukum Kirchhoff</h2>
      <p>Komponen resistor dapat dikombinasikan dalam bentuk susunan seri, paralel, maupun jembatan untuk memperoleh nilai resistansi dan pembagian sinyal tegangan/arus yang dikehendaki.</p>
      
      <div class="kartu-rumus">
        <h3>Susunan Seri (Pembagi Tegangan)</h3>
        <p class="rumus-besar">R_s = R₁ + R₂ + \dots \quad | \quad I_1 = I_2 = I_{tot}</p>
        <p>Beda potensial terbagi sebanding dengan nilai hambatannya: <em>V₁ = (R₁/R_s) · V_{tot}</em>.</p>
      </div>

      <div class="kartu-rumus">
        <h3>Susunan Paralel (Pembagi Arus)</h3>
        <p class="rumus-besar">\frac{1}{R_p} = \frac{1}{R₁} + \frac{1}{R₂} + \dots \quad | \quad V_1 = V_2 = V_{tot}</p>
        <p>Arus cabang terbagi berbanding terbalik dengan hambatan cabangnya: <em>I₁ = (R₂/(R₁+R₂)) · I_{tot}</em>.</p>
      </div>

      <h3>Hukum-Hukum Kirchhoff</h3>
      <ul>
        <li><strong>Hukum I Kirchhoff (KCL - Titik Simpul):</strong> Jumlah kuat arus yang masuk ke suatu titik percabangan sama dengan jumlah kuat arus yang keluar (<em>ΣI_{masuk} = ΣI_{keluar}</em>). Hukum ini berlandaskan pada kekekalan muatan.</li>
        <li><strong>Hukum II Kirchhoff (KVL - Loop Tertutup):</strong> Di dalam rangkaian loop tertutup, jumlah aljabar GGL (gaya gerak listrik) dan penurunan tegangan sama dengan nol (<em>ΣE + Σ(I·R) = 0</em>). Hukum ini berlandaskan pada kekekalan energi.</li>
      </ul>
    `
  },

  daya_listrik: {
    nama: "Daya & Energi Listrik",
    badge: "P = V·I = I²·R",
    rumus: "P = V·I = I²·R | W = P·t | Biaya PLN",
    deskripsi: "Disipasi daya listrik Joule, konsumsi energi kWh, efisiensi dan estimasi tagihan PLN.",
    spek: [
      { k: "V", label: "Tegangan kerja alat (V)", sat: "V", min: 100, max: 240, awal: 220, step: 10, ket: "Tegangan jala-jala listrik PLN." },
      { k: "I", label: "Kuat arus listrik (I)", sat: "A", min: 0.2, max: 10.0, awal: 2.0, step: 0.2, ket: "Kuat arus yang diserap alat." },
      { k: "t", label: "Lama pakai per hari (t)", sat: "jam", min: 1, max: 24, awal: 8, step: 1, ket: "Durasi operasional tiap hari." }
    ],
    materi: `
      <h2>Daya Listrik, Efek Joule &amp; Pemakaian Energi</h2>
      <p><strong>Daya listrik (P)</strong> menyatakan laju energi listrik yang diserap atau diubah menjadi bentuk energi lain (panas, cahaya, gerak mekanik) per satuan waktu.</p>
      
      <div class="kartu-rumus">
        <h3>Formulasi Daya Listrik</h3>
        <p class="rumus-besar">P = V · I = I² · R = \frac{V²}{R}</p>
        <p>Satuan daya listrik dalam SI adalah <strong>Watt (W)</strong> = 1 Joule/sekon. Pada spesifikasi alat (misal 100W / 220V), nilai hambatan internal alat bersifat konstan (<em>R = V²/P</em>).</p>
      </div>

      <h3>Energi Listrik &amp; Hukum Joule</h3>
      <p>Energi listrik yang diubah menjadi kalor pada hambatan R selama waktu t dirumuskan oleh Hukum Joule: <strong>W = P · t = I² · R · t</strong> (Joule).</p>

      <h3>Satuan Komersial kWh &amp; Tagihan Listrik PLN</h3>
      <p>Untuk pemakaian rumah tangga, PLN menggunakan satuan <strong>kilowatt-hour (kWh)</strong>:</p>
      <div class="kartu-rumus">
        <p class="rumus-besar">\text{Energi (kWh)} = \frac{P (\text{Watt}) \times t (\text{jam})}{1000}</p>
        <p>\text{Biaya Rekening Bulanan} = \text{Total kWh (30 hari)} \times \text{Tarif PLN per kWh}.</p>
      </div>
    `
  }
};

let lSubAktif = "listrik_statis";
let P_LISTRIK = {
  q1: 2, q2: -3, r: 10,
  A: 50, d: 2, V: 12,
  R: 20, L: 5,
  mode: 1, r1: 10, r2: 20, vs: 12,
  I: 2.0, t: 8
};

function bangunSubBabNavListrik() {
  pasangTombolPutarListrik();
  const nav = $("#lSubbabNav");
  if (!nav) return;
  nav.querySelectorAll(".subbab-btn").forEach(btn => {
    btn.onclick = () => {
      const sub = btn.dataset.sub;
      if (sub && SUB_BAB_LISTRIK[sub]) {
        pilihSubBabListrik(sub);
      }
    };
  });
}

function pilihSubBabListrik(subKey, triggerAnimasi = true) {
  if (!SUB_BAB_LISTRIK[subKey]) subKey = "listrik_statis";
  lSubAktif = subKey;
  const cfg = SUB_BAB_LISTRIK[subKey];

  // Update pills navigasi
  const nav = $("#lSubbabNav");
  if (nav) {
    nav.querySelectorAll(".subbab-btn").forEach(b => {
      const aktif = b.dataset.sub === subKey;
      b.classList.toggle("aktif", aktif);
      b.setAttribute("aria-selected", aktif ? "true" : "false");
    });
  }

  // Update banner sub-bab
  const jEl = $("#lSbJudul"), dEl = $("#lSbDeskripsi"), rEl = $("#lSbRumus");
  if (jEl) jEl.textContent = cfg.nama;
  if (dEl) dEl.textContent = cfg.deskripsi;
  if (rEl) rEl.textContent = cfg.rumus;

  // Render teks materi edukatif
  const pEl = $("#lPanelKonsep");
  if (pEl) pEl.innerHTML = cfg.materi;

  // Bangun slider parameter interaktif
  bangunSliderListrik(cfg.spek);

  // Gambar diagram visual listrik pada kanvas
  hitungDanGambarListrik(subKey);

  // Update teks analogi sehari-hari
  updateAnalogiListrik(subKey);

  // Sinkronkan ke mindmap listrik
  if (window.MindmapFisika && typeof window.MindmapFisika.pilihSubBab === "function") {
    window.MindmapFisika.pilihSubBab("listrik", subKey);
  }
}

function bangunSliderListrik(spek) {
  const wadah = $("#lSlider");
  if (!wadah) return;
  wadah.innerHTML = "";

  (spek || []).forEach(s => {
    if (P_LISTRIK[s.k] === undefined) P_LISTRIK[s.k] = s.awal;
    const v = P_LISTRIK[s.k];

    const d = document.createElement("div");
    d.className = "slider-wadah";
    d.innerHTML = `
      <div class="slider-info">
        <label for="l_${s.k}">${s.label}</label>
        <span class="nilai" id="l_val_${s.k}">${v} ${s.sat}</span>
      </div>
      <input type="range" id="l_${s.k}" min="${s.min}" max="${s.max}" step="${s.step}" value="${v}">
      <small>${s.ket}</small>
    `;

    const inp = d.querySelector("input");
    inp.oninput = () => {
      const val = parseFloat(inp.value);
      P_LISTRIK[s.k] = val;
      const vEl = $(`#l_val_${s.k}`);
      if (vEl) vEl.textContent = `${val} ${s.sat}`;
      hitungDanGambarListrik(lSubAktif);
      tundaKirimAnalogiListrik(lSubAktif);
    };

    wadah.appendChild(d);
  });

  const btnReset = $("#lReset");
  if (btnReset) {
    btnReset.onclick = () => {
      (spek || []).forEach(s => {
        P_LISTRIK[s.k] = s.awal;
        const inp = $(`#l_${s.k}`);
        if (inp) inp.value = s.awal;
        const vEl = $(`#l_val_${s.k}`);
        if (vEl) vEl.textContent = `${s.awal} ${s.sat}`;
      });
      hitungDanGambarListrik(lSubAktif);
      updateAnalogiListrik(lSubAktif);
    };
  }
}

let timerAnalogiListrik = null;
function tundaKirimAnalogiListrik(sub) {
  clearTimeout(timerAnalogiListrik);
  timerAnalogiListrik = setTimeout(() => updateAnalogiListrik(sub), 250);
}

async function updateAnalogiListrik(sub) {
  const el = $("#lAnalogi");
  if (!el) return;

  const q = new URLSearchParams();
  const cfg = SUB_BAB_LISTRIK[sub];
  if (cfg && cfg.spek) {
    cfg.spek.forEach(s => q.set(s.k, P_LISTRIK[s.k]));
  }

  try {
    const res = await fetch(`/api/listrik/${sub}/analogi?${q.toString()}`);
    if (res.ok) {
      const data = await res.json();
      el.innerHTML = data.html || "";
      return;
    }
  } catch (e) { /* fallback lokal */ }

  // Fallback lokal instan bila server offline
  if (sub === "listrik_statis") {
    const q1 = P_LISTRIK.q1 || 2, q2 = P_LISTRIK.q2 || -3, r = P_LISTRIK.r || 10;
    const f = (9e9 * Math.abs(q1 * 1e-6 * q2 * 1e-6)) / Math.pow(r * 1e-2, 2);
    el.innerHTML = `<strong>Kalkulasi Hukum Coulomb:</strong> Gaya interaksi F = <strong>${f.toFixed(3)} N</strong> (${q1 * q2 > 0 ? "Tolak-menolak" : "Tarik-menarik"}).`;
  } else if (sub === "kapasitor") {
    const A = P_LISTRIK.A || 50, d = P_LISTRIK.d || 2, V = P_LISTRIK.V || 12;
    const C = (8.85e-12 * (A * 1e-4)) / (d * 1e-3) * 1e12;
    el.innerHTML = `<strong>Kalkulasi Kapasitor:</strong> Kapasitansi C = <strong>${C.toFixed(2)} pF</strong> pada tegangan V = ${V} V.`;
  } else if (sub === "hukum_ohm") {
    const V = P_LISTRIK.V || 12, R = P_LISTRIK.R || 20;
    const I = V / R;
    el.innerHTML = `<strong>Kalkulasi Hukum Ohm:</strong> Kuat arus mengalir I = <strong>${I.toFixed(3)} A</strong>.`;
  } else if (sub === "rangkaian") {
    const r1 = P_LISTRIK.r1 || 10, r2 = P_LISTRIK.r2 || 20, vs = P_LISTRIK.vs || 12;
    el.innerHTML = `<strong>Kalkulasi Rangkaian:</strong> R₁ = ${r1} Ω, R₂ = ${r2} Ω dengan catu daya ${vs} V.`;
  } else {
    const V = P_LISTRIK.V || 220, I = P_LISTRIK.I || 2.0;
    el.innerHTML = `<strong>Kalkulasi Daya Listrik:</strong> P = V × I = <strong>${(V * I).toFixed(1)} Watt</strong>.`;
  }
}

let lAnimId = null;
let lWaktu = 0;
let lSedangPutar = true;

function mulaiAnimasiListrik() {
  if (lAnimId) return;
  function step() {
    if (!$("#listrik") || $("#listrik").hidden) {
      stopAnimasiListrik();
      return;
    }
    if (lSedangPutar) {
      lWaktu += 0.025;
      hitungDanGambarListrik(lSubAktif, lWaktu);
    }
    lAnimId = requestAnimationFrame(step);
  }
  lAnimId = requestAnimationFrame(step);
}

function stopAnimasiListrik() {
  if (lAnimId) {
    cancelAnimationFrame(lAnimId);
    lAnimId = null;
  }
}

function pasangTombolPutarListrik() {
  const btn = $("#lPutar");
  if (btn) {
    btn.onclick = () => {
      lSedangPutar = !lSedangPutar;
      btn.textContent = lSedangPutar ? "Jeda animasi" : "Putar animasi";
    };
  }
}

function hitungDanGambarListrik(sub, waktu = 0) {
  const canvas = $("#lCJalan");
  if (!canvas) return;
  const r = window.devicePixelRatio || 1;
  const w = (canvas.parentElement ? canvas.parentElement.clientWidth : 0) || 500;
  const h = canvas.clientHeight || 320;
  const tw = Math.round(w * r);
  const th = Math.round(h * r);
  if (canvas.width !== tw || canvas.height !== th) {
    canvas.width = tw;
    canvas.height = th;
  }
  const ctx = canvas.getContext("2d");
  ctx.setTransform(r, 0, 0, r, 0, 0);
  const isLight = document.documentElement.getAttribute("data-tema") === "light";

  ctx.clearRect(0, 0, w, h);
  const midY = h / 2;

  if (sub === "listrik_statis") {
    const q1 = P_LISTRIK.q1 !== undefined ? P_LISTRIK.q1 : 2;
    const q2 = P_LISTRIK.q2 !== undefined ? P_LISTRIK.q2 : -3;
    const r = P_LISTRIK.r || 10;

    const cx1 = w * 0.28;
    const cx2 = w * 0.72;
    const pulse1 = Math.sin(waktu * 3) * 1.5;
    const pulse2 = Math.cos(waktu * 3) * 1.5;
    const rad1 = Math.max(18, Math.min(34, 18 + Math.abs(q1) * 1.5)) + pulse1;
    const rad2 = Math.max(18, Math.min(34, 18 + Math.abs(q2) * 1.5)) + pulse2;

    // Garis medan listrik interaktif
    ctx.lineWidth = 1.5;
    const numLines = 8;
    for (let i = 0; i < numLines; i++) {
      const ang = (i / numLines) * Math.PI * 2;
      ctx.beginPath();
      if (q1 * q2 < 0) {
        // Tarik menarik
        const cyOffset = (i - numLines / 2 + 0.5) * 35;
        ctx.strokeStyle = isLight ? "rgba(99, 102, 241, 0.45)" : "rgba(129, 140, 248, 0.55)";
        ctx.moveTo(cx1, midY);
        ctx.bezierCurveTo(w * 0.42, midY + cyOffset, w * 0.58, midY + cyOffset, cx2, midY);
      } else {
        // Tolak menolak
        ctx.strokeStyle = isLight ? "rgba(239, 68, 68, 0.35)" : "rgba(248, 113, 113, 0.45)";
        ctx.moveTo(cx1 + Math.cos(ang) * rad1, midY + Math.sin(ang) * rad1);
        ctx.lineTo(cx1 + Math.cos(ang) * (rad1 + 45), midY + Math.sin(ang) * (rad1 + 45));
        ctx.moveTo(cx2 + Math.cos(ang) * rad2, midY + Math.sin(ang) * rad2);
        ctx.lineTo(cx2 + Math.cos(ang) * (rad2 + 45), midY + Math.sin(ang) * (rad2 + 45));
      }
      ctx.stroke();

      // Partikel kecil berosilasi di sepanjang garis medan
      if (q1 * q2 < 0) {
        const tFlow = (waktu * 0.4 + i / numLines) % 1.0;
        const cyOffset = (i - numLines / 2 + 0.5) * 35;
        // Bezier interpolation
        const u = 1 - tFlow, tt = tFlow * tFlow, uu = u * u;
        const px = uu * cx1 + 2 * u * tFlow * (w * 0.5) + tt * cx2;
        const py = uu * midY + 2 * u * tFlow * (midY + cyOffset) + tt * midY;
        ctx.fillStyle = "#a855f7";
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Mistar jarak r
    ctx.strokeStyle = isLight ? "#64748b" : "#94a3b8";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx1, midY + 70); ctx.lineTo(cx2, midY + 70);
    ctx.moveTo(cx1, midY + 62); ctx.lineTo(cx1, midY + 78);
    ctx.moveTo(cx2, midY + 62); ctx.lineTo(cx2, midY + 78);
    ctx.stroke();

    ctx.fillStyle = isLight ? "#334155" : "#cbd5e1";
    ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`r = ${r} cm`, (cx1 + cx2) / 2, midY + 64);

    // Panah vektor gaya Coulomb
    const tolak = q1 * q2 > 0;
    const fMag = (9e9 * Math.abs(q1 * 1e-6 * q2 * 1e-6)) / Math.pow(r * 1e-2, 2);
    const arrowLen = Math.min(60, 20 + fMag * 5);
    ctx.lineWidth = 3;
    ctx.strokeStyle = tolak ? "#ef4444" : "#10b981";

    // Gaya pada q1
    ctx.beginPath();
    const dir1 = tolak ? -1 : 1;
    ctx.moveTo(cx1, midY - 45);
    ctx.lineTo(cx1 + dir1 * arrowLen, midY - 45);
    ctx.stroke();
    ctx.fillStyle = tolak ? "#ef4444" : "#10b981";
    ctx.beginPath();
    ctx.moveTo(cx1 + dir1 * arrowLen, midY - 45);
    ctx.lineTo(cx1 + dir1 * (arrowLen - 8), midY - 50);
    ctx.lineTo(cx1 + dir1 * (arrowLen - 8), midY - 40);
    ctx.fill();

    // Gaya pada q2
    ctx.beginPath();
    const dir2 = tolak ? 1 : -1;
    ctx.moveTo(cx2, midY - 45);
    ctx.lineTo(cx2 + dir2 * arrowLen, midY - 45);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx2 + dir2 * arrowLen, midY - 45);
    ctx.lineTo(cx2 + dir2 * (arrowLen - 8), midY - 50);
    ctx.lineTo(cx2 + dir2 * (arrowLen - 8), midY - 40);
    ctx.fill();

    ctx.font = "bold 12px sans-serif";
    ctx.fillText(`F = ${fMag.toFixed(2)} N`, cx1 + dir1 * (arrowLen / 2), midY - 54);
    ctx.fillText(`F = ${fMag.toFixed(2)} N`, cx2 + dir2 * (arrowLen / 2), midY - 54);

    // Bola muatan q1
    const grad1 = ctx.createRadialGradient(cx1 - 5, midY - 5, 2, cx1, midY, rad1);
    if (q1 > 0) {
      grad1.addColorStop(0, "#fca5a5"); grad1.addColorStop(1, "#ef4444");
    } else if (q1 < 0) {
      grad1.addColorStop(0, "#93c5fd"); grad1.addColorStop(1, "#3b82f6");
    } else {
      grad1.addColorStop(0, "#e2e8f0"); grad1.addColorStop(1, "#64748b");
    }
    ctx.fillStyle = grad1;
    ctx.beginPath();
    ctx.arc(cx1, midY, rad1, 0, Math.PI * 2);
    ctx.fill();

    // Bola muatan q2
    const grad2 = ctx.createRadialGradient(cx2 - 5, midY - 5, 2, cx2, midY, rad2);
    if (q2 > 0) {
      grad2.addColorStop(0, "#fca5a5"); grad2.addColorStop(1, "#ef4444");
    } else if (q2 < 0) {
      grad2.addColorStop(0, "#93c5fd"); grad2.addColorStop(1, "#3b82f6");
    } else {
      grad2.addColorStop(0, "#e2e8f0"); grad2.addColorStop(1, "#64748b");
    }
    ctx.fillStyle = grad2;
    ctx.beginPath();
    ctx.arc(cx2, midY, rad2, 0, Math.PI * 2);
    ctx.fill();

    // Label muatan
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText(q1 > 0 ? `+${q1} µC` : (q1 < 0 ? `${q1} µC` : "0"), cx1, midY + 5);
    ctx.fillText(q2 > 0 ? `+${q2} µC` : (q2 < 0 ? `${q2} µC` : "0"), cx2, midY + 5);

    ctx.textAlign = "left";
    ctx.font = "12px sans-serif";
    ctx.fillStyle = isLight ? "#475569" : "#94a3b8";
    ctx.fillText(`Interaksi: ${tolak ? "Tolak-menolak (sejenis)" : "Tarik-menarik (berlawanan)"}`, 20, 28);
  }

  else if (sub === "kapasitor") {
    const A = P_LISTRIK.A || 50;
    const d = P_LISTRIK.d || 2.0;
    const V = P_LISTRIK.V || 12;

    const pHeight = Math.max(90, Math.min(180, 80 + (A / 200) * 100));
    const gap = Math.max(25, Math.min(100, 20 + (d / 10) * 80));
    const cx = w / 2;
    const px1 = cx - gap / 2;
    const px2 = cx + gap / 2;
    const topY = midY - pHeight / 2 - 20;
    const botY = midY + pHeight / 2 - 20;

    // Garis medan listrik seragam
    ctx.strokeStyle = "rgba(139, 92, 246, 0.45)";
    ctx.lineWidth = 1.5;
    const eLines = 6;
    for (let i = 1; i <= eLines; i++) {
      const yLine = topY + (i / (eLines + 1)) * pHeight;
      ctx.beginPath();
      ctx.moveTo(px1 + 8, yLine);
      ctx.lineTo(px2 - 8, yLine);
      ctx.stroke();

      // Panah arah medan listrik
      ctx.fillStyle = "#8b5cf6";
      ctx.beginPath();
      ctx.moveTo(px2 - 8, yLine);
      ctx.lineTo(px2 - 14, yLine - 4);
      ctx.lineTo(px2 - 14, yLine + 4);
      ctx.fill();

      // Partikel muatan uji hanyut
      const flowOffset = (waktu * 30 + i * 15) % gap;
      ctx.fillStyle = "rgba(168, 85, 247, 0.8)";
      ctx.beginPath();
      ctx.arc(px1 + 8 + flowOffset, yLine, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Plat Kiri (Positif)
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(px1 - 8, topY, 12, pHeight);
    ctx.strokeStyle = "#b91c1c";
    ctx.strokeRect(px1 - 8, topY, 12, pHeight);

    // Plat Kanan (Negatif)
    ctx.fillStyle = "#3b82f6";
    ctx.fillRect(px2 - 4, topY, 12, pHeight);
    ctx.strokeStyle = "#1d4ed8";
    ctx.strokeRect(px2 - 4, topY, 12, pHeight);

    // Tanda muatan pada plat
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 11px sans-serif";
    ctx.textAlign = "center";
    for (let i = 1; i <= 4; i++) {
      const ySign = topY + (i / 5) * pHeight;
      ctx.fillText("+", px1 - 2, ySign + 4);
      ctx.fillText("−", px2 + 2, ySign + 4);
    }

    // Kabel Sirkuit ke Baterai
    ctx.strokeStyle = isLight ? "#475569" : "#94a3b8";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(px1 - 2, botY);
    ctx.lineTo(px1 - 2, botY + 45);
    ctx.lineTo(cx - 30, botY + 45);

    ctx.moveTo(px2 + 2, botY);
    ctx.lineTo(px2 + 2, botY + 45);
    ctx.lineTo(cx + 30, botY + 45);
    ctx.stroke();

    // Baterai Catu Daya
    const batY = botY + 45;
    ctx.strokeStyle = "#eab308";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - 15, batY - 14); ctx.lineTo(cx - 15, batY + 14);
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx + 15, batY - 8); ctx.lineTo(cx + 15, batY + 8);
    ctx.stroke();

    ctx.fillStyle = isLight ? "#1e293b" : "#f8fafc";
    ctx.font = "bold 12px sans-serif";
    ctx.fillText(`${V} Volt DC`, cx, batY + 30);

    ctx.font = "12px sans-serif";
    ctx.fillStyle = isLight ? "#475569" : "#cbd5e1";
    ctx.fillText(`Jarak d = ${d} mm`, cx, topY - 12);
    ctx.fillText(`Luas A = ${A} cm²`, cx, midY - 20);

    const cVal = (8.85e-12 * (A * 1e-4)) / (d * 1e-3) * 1e12;
    const wVal = 0.5 * (cVal * 1e-12) * Math.pow(V, 2) * 1e6;
    ctx.textAlign = "left";
    ctx.fillText(`C = ${cVal.toFixed(2)} pF`, 20, 30);
    ctx.fillText(`W = ${wVal.toFixed(3)} µJ`, 20, 50);
  }

  else if (sub === "hukum_ohm") {
    const V = P_LISTRIK.V || 12;
    const R = P_LISTRIK.R || 20;
    const L = P_LISTRIK.L || 5;
    const I = V / R;

    const padX = 70, padY = 50;
    const rx1 = padX, rx2 = w - padX;
    const ry1 = padY, ry2 = h - padY;

    // Loop rangkaian kawat
    ctx.strokeStyle = isLight ? "#64748b" : "#94a3b8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(rx1, ry2);
    ctx.lineTo(rx1, ry1);
    ctx.lineTo(w * 0.35, ry1);

    const zx = w * 0.35, zw = w * 0.30;
    ctx.lineTo(zx + zw * 0.1, ry1 - 15);
    ctx.lineTo(zx + zw * 0.3, ry1 + 15);
    ctx.lineTo(zx + zw * 0.5, ry1 - 15);
    ctx.lineTo(zx + zw * 0.7, ry1 + 15);
    ctx.lineTo(zx + zw * 0.9, ry1 - 15);
    ctx.lineTo(zx + zw, ry1);

    ctx.lineTo(rx2, ry1);
    ctx.lineTo(rx2, ry2);
    ctx.lineTo(rx1, ry2);
    ctx.stroke();

    // Aliran elektron berputar di kawat
    const wireWidth = rx2 - rx1;
    const wireHeight = ry2 - ry1;
    const perim = 2 * (wireWidth + wireHeight);
    const speed = Math.max(20, Math.min(180, I * 70));
    const numElectrons = 14;

    for (let eIdx = 0; eIdx < numElectrons; eIdx++) {
      let dist = (waktu * speed + (eIdx / numElectrons) * perim) % perim;
      let ex = 0, ey = 0;

      if (dist < wireWidth) {
        // Kawat atas (kiri ke kanan)
        ex = rx1 + dist;
        ey = ry1;
      } else if (dist < wireWidth + wireHeight) {
        // Kawat kanan (atas ke bawah)
        ex = rx2;
        ey = ry1 + (dist - wireWidth);
      } else if (dist < 2 * wireWidth + wireHeight) {
        // Kawat bawah (kanan ke kiri)
        ex = rx2 - (dist - (wireWidth + wireHeight));
        ey = ry2;
      } else {
        // Kawat kiri (bawah ke atas)
        ex = rx1;
        ey = ry2 - (dist - (2 * wireWidth + wireHeight));
      }

      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.arc(ex, ey, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Baterai di sisi kiri
    ctx.fillStyle = isLight ? "#f8fafc" : "#0f172a";
    ctx.fillRect(rx1 - 15, midY - 25, 30, 50);
    ctx.strokeStyle = "#eab308";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(rx1 - 14, midY - 18); ctx.lineTo(rx1 + 14, midY - 18);
    ctx.stroke();
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(rx1 - 8, midY + 12); ctx.lineTo(rx1 + 8, midY + 12);
    ctx.stroke();

    ctx.fillStyle = isLight ? "#0f172a" : "#f8fafc";
    ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(`+ ${V}V`, rx1 - 22, midY - 12);

    // Amperemeter di sisi kanan
    ctx.fillStyle = isLight ? "#f8fafc" : "#0f172a";
    ctx.fillRect(rx2 - 22, midY - 22, 44, 44);
    ctx.strokeStyle = "#10b981";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(rx2, midY, 20, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#10b981";
    ctx.font = "bold 12px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("A", rx2, midY + 4);

    // Keterangan Resistor & Arus
    ctx.fillStyle = isLight ? "#1e293b" : "#f1f5f9";
    ctx.font = "bold 13px sans-serif";
    ctx.fillText(`Resistor R = ${R} Ω`, w / 2, ry1 - 25);
    ctx.fillText(`Arus I = ${I.toFixed(3)} A`, rx2, midY + 38);

    ctx.font = "12px sans-serif";
    ctx.textAlign = "left";
    ctx.fillStyle = isLight ? "#475569" : "#94a3b8";
    ctx.fillText(`Panjang Kawat L = ${L} m`, 20, 28);
    ctx.fillText(`Daya Disipasi P = ${(V * I).toFixed(2)} W`, 20, 48);
  }

  else if (sub === "rangkaian") {
    const mode = int(P_LISTRIK.mode || 1);
    const r1 = P_LISTRIK.r1 || 10;
    const r2 = P_LISTRIK.r2 || 20;
    const vs = P_LISTRIK.vs || 12;

    const padX = 70, padY = 50;
    const rx1 = padX, rx2 = w - padX;
    const ry1 = padY, ry2 = h - padY;

    ctx.strokeStyle = isLight ? "#64748b" : "#94a3b8";
    ctx.lineWidth = 2.5;

    // Baterai kiri
    ctx.beginPath();
    ctx.moveTo(rx1, midY - 20); ctx.lineTo(rx1, ry1);
    ctx.moveTo(rx1, midY + 20); ctx.lineTo(rx1, ry2);
    ctx.stroke();

    ctx.strokeStyle = "#eab308";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(rx1 - 14, midY - 12); ctx.lineTo(rx1 + 14, midY - 12);
    ctx.stroke();
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(rx1 - 8, midY + 8); ctx.lineTo(rx1 + 8, midY + 8);
    ctx.stroke();

    ctx.fillStyle = isLight ? "#0f172a" : "#f8fafc";
    ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(`${vs}V`, rx1 - 20, midY + 2);

    if (mode === 1) {
      // MODE SERI
      ctx.strokeStyle = isLight ? "#64748b" : "#94a3b8";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(rx1, ry1);
      ctx.lineTo(w * 0.28, ry1);
      ctx.strokeRect(w * 0.28, ry1 - 12, w * 0.18, 24);
      ctx.moveTo(w * 0.46, ry1);
      ctx.lineTo(w * 0.54, ry1);
      ctx.strokeRect(w * 0.54, ry1 - 12, w * 0.18, 24);
      ctx.moveTo(w * 0.72, ry1);
      ctx.lineTo(rx2, ry1);
      ctx.lineTo(rx2, ry2);
      ctx.lineTo(rx1, ry2);
      ctx.stroke();

      const rTot = r1 + r2;
      const iTot = vs / rTot;
      ctx.fillStyle = isLight ? "#0f172a" : "#f1f5f9";
      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`R₁ = ${r1} Ω`, w * 0.37, ry1 + 4);
      ctx.fillText(`R₂ = ${r2} Ω`, w * 0.63, ry1 + 4);
      ctx.fillText(`R_total = ${rTot} Ω | I = ${iTot.toFixed(2)} A (Seri)`, w / 2, ry2 - 15);

      // Partikel mengalir di seri
      const speed = Math.max(25, Math.min(160, iTot * 75));
      const perim = 2 * ((rx2 - rx1) + (ry2 - ry1));
      for (let k = 0; k < 10; k++) {
        const d = (waktu * speed + (k / 10) * perim) % perim;
        let px = 0, py = 0;
        const ww = rx2 - rx1, hh = ry2 - ry1;
        if (d < ww) { px = rx1 + d; py = ry1; }
        else if (d < ww + hh) { px = rx2; py = ry1 + (d - ww); }
        else if (d < 2 * ww + hh) { px = rx2 - (d - (ww + hh)); py = ry2; }
        else { px = rx1; py = ry2 - (d - (2 * ww + hh)); }
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (mode === 2) {
      // MODE PARALEL
      const by1 = ry1 + 25, by2 = ry1 + 85;
      ctx.strokeStyle = isLight ? "#64748b" : "#94a3b8";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(rx1, ry1); ctx.lineTo(w * 0.30, ry1);
      ctx.lineTo(w * 0.30, by2);

      // Cabang 1
      ctx.moveTo(w * 0.30, by1); ctx.lineTo(w * 0.40, by1);
      ctx.strokeRect(w * 0.40, by1 - 12, w * 0.20, 24);
      ctx.moveTo(w * 0.60, by1); ctx.lineTo(w * 0.70, by1);

      // Cabang 2
      ctx.moveTo(w * 0.30, by2); ctx.lineTo(w * 0.40, by2);
      ctx.strokeRect(w * 0.40, by2 - 12, w * 0.20, 24);
      ctx.moveTo(w * 0.60, by2); ctx.lineTo(w * 0.70, by2);

      ctx.moveTo(w * 0.70, by1); ctx.lineTo(w * 0.70, by2);
      ctx.moveTo(w * 0.70, (by1 + by2) / 2); ctx.lineTo(rx2, (by1 + by2) / 2);
      ctx.lineTo(rx2, ry2); ctx.lineTo(rx1, ry2);
      ctx.stroke();

      // Simpul Kirchhoff
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath(); ctx.arc(w * 0.30, by1, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(w * 0.30, by2, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(w * 0.70, by1, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(w * 0.70, by2, 4.5, 0, Math.PI * 2); ctx.fill();

      const rTot = (r1 * r2) / (r1 + r2);
      ctx.fillStyle = isLight ? "#0f172a" : "#f1f5f9";
      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`R₁ = ${r1} Ω`, w / 2, by1 + 4);
      ctx.fillText(`R₂ = ${r2} Ω`, w / 2, by2 + 4);
      ctx.fillText(`R_total = ${rTot.toFixed(2)} Ω (Paralel)`, w / 2, ry2 - 15);

      // Partikel di cabang 1 dan 2
      const i1 = vs / r1, i2 = vs / r2;
      for (let k = 0; k < 5; k++) {
        const x1 = w * 0.30 + ((waktu * i1 * 35 + k * 35) % (w * 0.40));
        ctx.fillStyle = "#10b981";
        ctx.beginPath(); ctx.arc(x1, by1, 3, 0, Math.PI * 2); ctx.fill();

        const x2 = w * 0.30 + ((waktu * i2 * 35 + k * 35) % (w * 0.40));
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath(); ctx.arc(x2, by2, 3, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      // MODE CAMPURAN
      ctx.strokeStyle = isLight ? "#64748b" : "#94a3b8";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(rx1, ry1); ctx.lineTo(w * 0.22, ry1);
      ctx.strokeRect(w * 0.22, ry1 - 12, w * 0.16, 24);
      ctx.moveTo(w * 0.38, ry1); ctx.lineTo(w * 0.48, ry1);

      const cy1 = ry1 - 20, cy2 = ry1 + 35;
      ctx.lineTo(w * 0.48, cy2);
      ctx.moveTo(w * 0.48, cy1); ctx.lineTo(w * 0.55, cy1);
      ctx.strokeRect(w * 0.55, cy1 - 10, w * 0.15, 20);
      ctx.moveTo(w * 0.70, cy1); ctx.lineTo(w * 0.76, cy1);

      ctx.moveTo(w * 0.48, cy2); ctx.lineTo(w * 0.55, cy2);
      ctx.strokeRect(w * 0.55, cy2 - 10, w * 0.15, 20);
      ctx.moveTo(w * 0.70, cy2); ctx.lineTo(w * 0.76, cy2);

      ctx.lineTo(w * 0.76, cy1);
      ctx.moveTo(w * 0.76, (cy1 + cy2) / 2);
      ctx.lineTo(rx2, (cy1 + cy2) / 2);
      ctx.lineTo(rx2, ry2); ctx.lineTo(rx1, ry2);
      ctx.stroke();

      ctx.fillStyle = isLight ? "#0f172a" : "#f1f5f9";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`R₁ = ${r1}Ω`, w * 0.30, ry1 + 4);
      ctx.fillText(`R₂ = ${r2}Ω`, w * 0.625, cy1 + 4);
      ctx.fillText(`R₂ = ${r2}Ω`, w * 0.625, cy2 + 4);
      ctx.fillText("Rangkaian Campuran", w / 2, ry2 - 15);
    }
  }

  else if (sub === "daya_listrik") {
    const V = P_LISTRIK.V || 220;
    const I = P_LISTRIK.I || 2.0;
    const t = P_LISTRIK.t || 8;
    const P = V * I;
    const kwhHari = (P * t) / 1000.0;
    const kwhBulan = kwhHari * 30;
    const tarif = 1444.70;
    const biaya = kwhBulan * tarif;

    const cx = w * 0.32;
    const cy = midY;

    // Pulsing panas Joule
    const pulseHeat = Math.sin(waktu * 4) * 5;
    const radGlow = ctx.createRadialGradient(cx, cy, 10, cx, cy, 70 + pulseHeat);
    radGlow.addColorStop(0, "rgba(239, 68, 68, 0.45)");
    radGlow.addColorStop(1, "rgba(239, 68, 68, 0)");
    ctx.fillStyle = radGlow;
    ctx.beginPath();
    ctx.arc(cx, cy, 70 + pulseHeat, 0, Math.PI * 2);
    ctx.fill();

    // Elemen Pemanas
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, 35, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#ef4444";
    ctx.font = "bold 14px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${P.toFixed(0)} Watt`, cx, cy + 5);

    // Gelombang radiasi kalor berdenyut
    ctx.strokeStyle = "rgba(249, 115, 22, 0.7)";
    ctx.lineWidth = 2;
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      const waveShift = ((waktu * 20 + k * 10) % 25);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (42 + waveShift), cy + Math.sin(a) * (42 + waveShift));
      ctx.lineTo(cx + Math.cos(a) * (52 + waveShift), cy + Math.sin(a) * (52 + waveShift));
      ctx.stroke();
    }

    // Panel Digital Smart Meter PLN
    const px = w * 0.58, py = 45, pw = w * 0.38, ph = h - 90;
    ctx.fillStyle = isLight ? "#ffffff" : "#1e293b";
    ctx.fillRect(px, py, pw, ph);
    ctx.strokeStyle = "#3b82f6";
    ctx.lineWidth = 2;
    ctx.strokeRect(px, py, pw, ph);

    ctx.fillStyle = "#3b82f6";
    ctx.fillRect(px, py, pw, 32);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 12px sans-serif";
    ctx.fillText("SMART METER PLN", px + pw / 2, py + 21);

    // Lampu indikator meteran (hijau/merah berkedip)
    const blink = Math.floor(waktu * 2) % 2 === 0;
    ctx.fillStyle = blink ? "#22c55e" : "#15803d";
    ctx.beginPath();
    ctx.arc(px + pw - 18, py + 16, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.textAlign = "left";
    ctx.font = "12px sans-serif";
    ctx.fillStyle = isLight ? "#334155" : "#e2e8f0";
    ctx.fillText(`Tegangan: ${V} Volt`, px + 14, py + 60);
    ctx.fillText(`Kuat Arus: ${I.toFixed(2)} A`, px + 14, py + 84);
    ctx.fillText(`Pakai: ${t} jam/hari`, px + 14, py + 108);
    ctx.fillText(`Energi: ${kwhHari.toFixed(2)} kWh/hari`, px + 14, py + 132);
    ctx.fillText(`Akumulasi: ${kwhBulan.toFixed(1)} kWh`, px + 14, py + 156);

    ctx.fillStyle = "#10b981";
    ctx.font = "bold 13px sans-serif";
    ctx.fillText(`Biaya: Rp ${biaya.toLocaleString("id-ID", { maximumFractionDigits: 0 })}`, px + 14, py + 190);
  }
}

function int(val) {
  return parseInt(val, 10) || 1;
}

window.pilihSubBabListrik = pilihSubBabListrik;
window.bangunSubBabNavListrik = bangunSubBabNavListrik;
window.mulaiAnimasiListrik = mulaiAnimasiListrik;
window.stopAnimasiListrik = stopAnimasiListrik;


/* ==========================================================================
   MODUL BAB MEKANIKA FLUIDA (KELAS XII)
   Konsep:
   1. Tekanan Hidrostatis & Bejana U (P = ρ·g·h | P_mutlak = P₀ + ρgh)
   2. Hukum Pascal & Dongkrak Hidrolik (F₁/A₁ = F₂/A₂ | KM = (d₂/d₁)²)
   3. Hukum Archimedes & Gaya Apung (F_a = ρ_f · V_bf · g)
   4. Persamaan Kontinuitas (Q = A₁·v₁ = A₂·v₂ = konstan)
   5. Asas Bernoulli & Pipa Venturimeter (P + ½ρv² + ρgh = konstan)
   ========================================================================== */

const SUB_BAB_FLUIDA = {
  hidrostatis: {
    nama: "Tekanan Hidrostatis & Bejana U",
    deskripsi: "Tekanan zat cair akibat gaya gravitasi pada fluida diam dan keseimbangan kolom cairan.",
    rumus: "P_h = ρ·g·h  |  P_total = P₀ + ρ·g·h",
    spek: [
      { k: "h", label: "Kedalaman titik ukur (h)", sat: "m", min: 0.5, max: 10.0, awal: 3.0, step: 0.25, ket: "Kedalaman titik pengukuran di bawah permukaan zat cair." },
      { k: "rho", label: "Massa jenis fluida (ρ)", sat: "kg/m³", min: 700, max: 13600, awal: 1000, step: 50, ket: "Densitas fluida (Minyak: 800, Air: 1000, Raksa: 13600)." },
      { k: "P0", label: "Tekanan udara luar (P₀)", sat: "kPa", min: 80, max: 120, awal: 101, step: 1, ket: "Tekanan atmosfer di permukaan zat cair." }
    ],
    materi: `
      <h2>Apa itu Tekanan Hidrostatis?</h2>
      <p><b>Tekanan Hidrostatis (P_h)</b> adalah tekanan yang dikerjakan oleh zat cair diam pada suatu kedalaman semata-mata akibat bobot kolom zat cair di atasnya yang ditarik oleh gaya gravitasi bumi.</p>
      
      <h3>Prinsip &amp; Sifat Tekanan Zat Cair</h3>
      <ul>
        <li><b>Isotropik</b>: Tekanan zat cair pada kedalaman yang sama bekerja sama besar ke segala arah (ke bawah, ke samping, maupun ke atas).</li>
        <li><b>Tidak bergantung bentuk wadah</b> (Paradoks Hidrostatis): Tekanan hanya dipengaruhi oleh kedalaman vertikal (h), bukan volume atau luas penampang wadah.</li>
        <li><b>Hukum Pokok Hidrostatis</b>: Semua titik yang berada pada bidang horisontal datar di dalam zat cair sejenis yang homogen dan berhubungan memiliki tekanan hidrostatis yang sama.</li>
      </ul>

      <h3>Rumus Penting</h3>
      <div class="rumus-box">P_h = ρ · g · h<small>P_h: Tekanan hidrostatis (Pa), ρ: Massa jenis zat cair (kg/m³), g: Gravitasi (~9.8 m/s²), h: Kedalaman (m).</small></div>
      <div class="rumus-box">P_mutlak = P₀ + ρ · g · h<small>P_mutlak: Tekanan total sebenarnya termasuk tekanan atmosfer luar P₀ (1 atm ≈ 101,3 kPa).</small></div>
      <div class="rumus-box">Pipa U Dua Cairan: ρ₁ · h₁ = ρ₂ · h₂<small>Digunakan untuk mengukur massa jenis zat cair tak dikenal dengan membandingkan tinggi kolomnya terhadap air.</small></div>
    `
  },
  pascal: {
    nama: "Hukum Pascal & Dongkrak Hidrolik",
    deskripsi: "Penerusan tekanan dalam ruang tertutup dan pelipatgandaan gaya angkat hidrolik.",
    rumus: "P₁ = P₂  |  F₁/A₁ = F₂/A₂  |  F₂ = F₁ · (d₂/d₁)²",
    spek: [
      { k: "F1", label: "Gaya tekan input (F₁)", sat: "N", min: 10, max: 200, awal: 40, step: 5, ket: "Gaya dorong input pada tuas/piston kecil." },
      { k: "d1", label: "Diameter piston kecil (d₁)", sat: "cm", min: 2, max: 10, awal: 4, step: 1, ket: "Diameter silinder piston masukan." },
      { k: "d2", label: "Diameter piston besar (d₂)", sat: "cm", min: 10, max: 60, awal: 32, step: 2, ket: "Diameter silinder piston pengangkat beban." }
    ],
    materi: `
      <h2>Bunyi Hukum Pascal</h2>
      <p><i>"Tekanan yang diberikan pada zat cair dalam ruang tertutup akan diteruskan secara merata dan tanpa berkurang ke segala arah dan ke seluruh dinding bejana."</i> Ditemukan oleh ilmuwan Prancis <b>Blaise Pascal</b> (1623–1662).</p>

      <h3>Prinsip Dongkrak Hidrolik</h3>
      <p>Karena cairan tidak dapat dimampatkan (inkompresibel), tekanan di piston kecil sama persis dengan tekanan di piston besar:</p>
      <div class="rumus-box">P₁ = P₂ &ensp;⟺&ensp; F₁ / A₁ = F₂ / A₂</div>
      <div class="rumus-box">F₂ = F₁ · (A₂ / A₁) = F₁ · (d₂ / d₁)²<small>Keuntungan Mekanis (KM) berlipat ganda sebanding dengan kuadrat rasio diameter!</small></div>

      <h3>Kekekalan Usaha Mekanik (Work Conservation)</h3>
      <p>Meskipun gaya angkat F₂ berlipat ganda hingga puluhan kali lipat, kita <b>tidak menciptakan energi gratis</b>. Volume zat cair yang dipindahkan sama (V₁ = V₂), sehingga jarak dorong piston berbanding terbalik:</p>
      <div class="rumus-box">W₁ = W₂ &ensp;⟺&ensp; F₁ · s₁ = F₂ · s₂</div>
      <p>Untuk menaikkan mobil setinggi 5 cm pada piston besar, tuas piston kecil harus dipompa sejauh puluhan sentimeter berkali-kali.</p>
    `
  },
  archimedes: {
    nama: "Hukum Archimedes & Gaya Apung",
    deskripsi: "Gaya apung zat cair pada benda, berat semu, serta kondisi terapung, melayang, dan tenggelam.",
    rumus: "F_a = ρ_f · V_bf · g  |  w_semu = w - F_a",
    spek: [
      { k: "rho_b", label: "Massa jenis benda (ρ_b)", sat: "kg/m³", min: 200, max: 2500, awal: 600, step: 50, ket: "Massa jenis balok uji (Kayu: 600, Es: 920, Aluminium: 2200)." },
      { k: "rho_f", label: "Massa jenis fluida (ρ_f)", sat: "kg/m³", min: 700, max: 13600, awal: 1000, step: 50, ket: "Densitas zat cair bejana (Air: 1000, Minyak: 800, Raksa: 13600)." },
      { k: "V", label: "Volume total benda (V)", sat: "cm³", min: 50, max: 500, awal: 200, step: 25, ket: "Volume geometris balok benda uji." }
    ],
    materi: `
      <h2>Bunyi Hukum Archimedes</h2>
      <p><i>"Setiap benda yang dicelupkan sebagian atau seluruhnya ke dalam fluida akan mengalami gaya ke atas (gaya apung) yang besarnya sama dengan berat fluida yang dipindahkan oleh benda tersebut."</i></p>

      <h3>Gaya Apung &amp; Berat Semu</h3>
      <div class="rumus-box">F_a = ρ_fluida · V_tercelup · g<small>F_a: Gaya apung / gaya angkat ke atas (Newton), V_tercelup: Volume benda di dalam cairan (m³).</small></div>
      <div class="rumus-box">w_semu = w_sebenarnya - F_a<small>Benda terasa lebih ringan saat ditimbang di dalam air karena dibantu ditopang oleh gaya apung F_a.</small></div>

      <h3>3 Keadaan Benda dalam Fluida</h3>
      <ul>
        <li><b>Terapung (ρ_benda &lt; ρ_fluida)</b>: Gaya apung maksimum melebihi berat benda. Benda menyembul ke permukaan hingga berat sama dengan gaya apung: <code>V_tercelup / V_total = ρ_benda / ρ_fluida</code>.</li>
        <li><b>Melayang (ρ_benda = ρ_fluida)</b>: Berat jenis benda sama persis dengan zat cair. Benda stabil di kedalaman mana pun tanpa menyentuh dasar maupun mengapung ke atas.</li>
        <li><b>Tenggelam (ρ_benda &gt; ρ_fluida)</b>: Berat benda lebih besar daripada gaya apung maksimumnya, sehingga benda meluncur jatuh ke dasar wadah.</li>
      </ul>
    `
  },
  kontinuitas: {
    nama: "Persamaan Kontinuitas & Laju Alir",
    deskripsi: "Kekekalan massa dan debit fluida inkompresibel pada saluran pipa yang berubah penampangnya.",
    rumus: "Q = A₁·v₁ = A₂·v₂  |  v₂ = v₁ · (d₁/d₂)²",
    spek: [
      { k: "d1", label: "Diameter pipa masuk (d₁)", sat: "cm", min: 10, max: 40, awal: 20, step: 2, ket: "Diameter penampang pipa bagian lebar." },
      { k: "d2", label: "Diameter pipa leher (d₂)", sat: "cm", min: 4, max: 20, awal: 10, step: 1, ket: "Diameter penampang pipa bagian sempit." },
      { k: "v1", label: "Kelajuan fluida masuk (v₁)", sat: "m/s", min: 0.5, max: 4.0, awal: 1.5, step: 0.1, ket: "Kelajuan awal fluida di pipa bagian lebar." }
    ],
    materi: `
      <h2>Kekekalan Massa &amp; Konsep Debit</h2>
      <p>Untuk fluida ideal yang <b>inkompresibel</b> (massa jenis konstan) dan mengalir secara <b>stasioner/tunak</b>, massa fluida yang masuk ke dalam pipa tertutup dalam selang waktu tertentu harus sama persis dengan massa fluida yang keluar di ujung lainnya.</p>

      <h3>Debit Aliran (Q)</h3>
      <p><b>Debit (Q)</b> menyatakan volume fluida yang melintasi suatu penampang pipa per satuan detik:</p>
      <div class="rumus-box">Q = V / t = A · v<small>Q: Debit (m³/s atau L/s), A: Luas penampang pipa (m²), v: Kelajuan aliran fluida (m/s).</small></div>

      <h3>Persamaan Kontinuitas</h3>
      <div class="rumus-box">A₁ · v₁ = A₂ · v₂ = konstan</div>
      <div class="rumus-box">v₂ = v₁ · (A₁ / A₂) = v₁ · (d₁ / d₂)²<small>Kelajuan aliran berbanding terbalik dengan kuadrat diameter pipa!</small></div>
      <p><i>Contoh:</i> Jika diameter pipa mengecil menjadi setengahnya (d₂ = ½ d₁), maka kecepatan aliran air melonjak menjadi <b>4 kali lipat lebih deras</b>.</p>
    `
  },
  bernoulli: {
    nama: "Asas Bernoulli & Venturimeter",
    deskripsi: "Kekekalan energi mekanik fluida ideal, penurunan tekanan statis pada pipa sempit, dan manometer.",
    rumus: "P₁ + ½·ρ·v₁² = P₂ + ½·ρ·v₂²  |  ΔP = ½·ρ·(v₂² - v₁²)",
    spek: [
      { k: "d1", label: "Diameter pipa masukan (d₁)", sat: "cm", min: 10, max: 40, awal: 24, step: 2, ket: "Diameter pipa utama venturimeter." },
      { k: "d2", label: "Diameter leher sempit (d₂)", sat: "cm", min: 4, max: 20, awal: 12, step: 1, ket: "Diameter leher penyempitan pipa." },
      { k: "v1", label: "Kelajuan alir masuk (v₁)", sat: "m/s", min: 0.5, max: 3.5, awal: 1.2, step: 0.1, ket: "Kelajuan awal air di bagian masukan." }
    ],
    materi: `
      <h2>Prinsip Asas Bernoulli</h2>
      <p>Dirumuskan oleh <b>Daniel Bernoulli</b> (1738) berdasarkan hukum kekekalan energi mekanik pada fluida ideal:</p>
      <p><i>"Di mana kelajuan fluida bertambah besar, tekanan fluida di tempat tersebut akan berkurang, dan sebaliknya di mana laju fluida melambat, tekanannya akan bertambah tinggi."</i></p>

      <h3>Persamaan Bernoulli Lengkap</h3>
      <div class="rumus-box">P + ½ · ρ · v² + ρ · g · h = konstan<small>P: Tekanan statis (Pa), ½ρv²: Tekanan dinamis / energi kinetik, ρgh: Tekanan hidrostatik / energi potensial.</small></div>

      <h3>Pipa Venturimeter Datar (h₁ = h₂)</h3>
      <p>Pada pipa horisontal mendatar, energi potensial bernilai sama, sehingga:</p>
      <div class="rumus-box">P₁ + ½·ρ·v₁² = P₂ + ½·ρ·v₂² &ensp;⟹&ensp; ΔP = P₁ - P₂ = ½·ρ·(v₂² - v₁²)</div>
      <div class="rumus-box">Δh = ΔP / (ρ · g)<small>Beda ketinggian kolom manometer air mencerminkan perbedaan tekanan statis antara pipa lebar dan pipa leher.</small></div>
      <p>Fenomena ini melandasi cara kerja tabung pitot pesawat terbang, karburator bensin, botol semprotan aerosol, dan daya angkat aerodinamika sayap pesawat.</p>
    `
  }
};

let flSubAktif = "hidrostatis";
let P_FLUIDA = {};
let flAnimId = null;
let flSedangPutar = true;
let flWaktu = 0;
let flLastTs = 0;
let flPartikel = [];
let flGelembung = [];

function bangunSubBabNavFluida() {
  const nav = $("#subbabNavFluida");
  if (!nav) return;
  nav.querySelectorAll(".subbab-btn").forEach(btn => {
    btn.onclick = () => {
      const sub = btn.dataset.sub;
      if (sub && SUB_BAB_FLUIDA[sub]) {
        pilihSubBabFluida(sub);
      }
    };
  });

  const btnReset = $("#resetFluida");
  if (btnReset) {
    btnReset.onclick = () => {
      pilihSubBabFluida(flSubAktif, true);
    };
  }

  const btnPutar = $("#putarFluida");
  if (btnPutar) {
    btnPutar.onclick = () => {
      if (flSedangPutar) {
        stopAnimasiFluida();
      } else {
        mulaiAnimasiFluida();
      }
    };
  }

  const btnResetSim = $("#resetSimFluida");
  if (btnResetSim) {
    btnResetSim.onclick = () => {
      flWaktu = 0;
      inisialisasiPartikelFluida();
      hitungDanGambarFluida(flSubAktif);
    };
  }
}

function pilihSubBabFluida(subKey, resetNilai = true) {
  if (!SUB_BAB_FLUIDA[subKey]) subKey = "hidrostatis";
  flSubAktif = subKey;
  const cfg = SUB_BAB_FLUIDA[subKey];

  if (window.MindmapFisika && typeof window.MindmapFisika.pilihSubBab === "function") {
    window.MindmapFisika.pilihSubBab("fluida", subKey);
  }

  // Update nav pills
  $$("#subbabNavFluida .subbab-btn").forEach(btn => {
    const cocok = btn.dataset.sub === subKey;
    btn.classList.toggle("aktif", cocok);
    btn.setAttribute("aria-selected", cocok);
  });

  // Update banner mini
  const jEl = $("#sbJudulFluida");
  if (jEl) jEl.textContent = cfg.nama;
  const dEl = $("#sbDeskripsiFluida");
  if (dEl) dEl.textContent = cfg.deskripsi;
  const rEl = $("#sbRumusFluida");
  if (rEl) rEl.textContent = cfg.rumus;

  // Update materi concept panel
  const pKonsep = $("#panelKonsepFluida");
  if (pKonsep) {
    pKonsep.innerHTML = cfg.materi;
  }

  // Bangun slider
  bangunSliderSubFluida(cfg.spek, resetNilai);

  // Inisialisasi partikel sesuai sub-bab
  inisialisasiPartikelFluida();

  // Update analogi
  updateAnalogiFluida(subKey);

  // Render simulasi kanvas
  hitungDanGambarFluida(subKey);
}

function bangunSliderSubFluida(spek, resetNilai) {
  if (resetNilai) {
    spek.forEach(s => P_FLUIDA[s.k] = s.awal);
  } else {
    spek.forEach(s => {
      if (P_FLUIDA[s.k] === undefined) P_FLUIDA[s.k] = s.awal;
    });
  }

  const sliderBox = $("#sliderFluida");
  if (!sliderBox) return;

  sliderBox.innerHTML = spek.map(s => `
    <div class="param">
      <div class="baris">
        <label for="fl_${s.k}">${s.label}</label>
        <output id="flo_${s.k}">${fmt(P_FLUIDA[s.k], s.step < 1 ? 2 : 0)} ${s.sat}</output>
      </div>
      <input type="range" id="fl_${s.k}" min="${s.min}" max="${s.max}" step="${s.step}" value="${P_FLUIDA[s.k]}" aria-describedby="fld_${s.k}">
      <small id="fld_${s.k}">${s.ket}</small>
    </div>
  `).join("");

  spek.forEach(s => {
    const inp = $(`#fl_${s.k}`);
    const out = $(`#flo_${s.k}`);
    if (inp && out) {
      inp.oninput = () => {
        const val = +inp.value;
        P_FLUIDA[s.k] = val;
        out.textContent = `${fmt(val, s.step < 1 ? 2 : 0)} ${s.sat}`;
        updateAnalogiFluida(flSubAktif);
        hitungDanGambarFluida(flSubAktif);
      };
    }
  });
}

async function updateAnalogiFluida(sub) {
  const el = $("#fluidaAnalogi");
  if (!el) return;

  const cfg = SUB_BAB_FLUIDA[sub];
  if (!cfg) return;

  // Fallback client-side matching fisika/fluida.py instan tanpa lag
  if (sub === "hidrostatis") {
    const h = P_FLUIDA.h || 3.0, rho = P_FLUIDA.rho || 1000, P0 = P_FLUIDA.P0 || 101;
    const g = 10.0;
    const Ph = rho * g * h;
    const Ptot = P0 * 1000 + Ph;
    const h_raksa = (Ph / (13600 * g)) * 100;
    const jenis = Math.abs(rho - 1000) < 50 ? "Air Tawar" : (rho < 900 ? "Minyak" : (rho < 1100 ? "Air Laut" : "Raksa"));
    el.innerHTML = `<strong>Tekanan Hidrostatis (${jenis}):</strong><br>Pada kedalaman <strong>h = ${h.toFixed(2)} m</strong> dengan densitas <strong>ρ = ${rho} kg/m³</strong>, zat cair memberikan tekanan hidrostatis sebesar <strong>P_h = ${(Ph/1000).toFixed(2)} kPa</strong>.<br>Tekanan mutlak total di titik tersebut adalah <strong>P_total = ${(Ptot/1000).toFixed(2)} kPa</strong> (setara ${h_raksa.toFixed(1)} cmHg).<br><em>Analogi Sehari-hari:</em> Semakin dalam menyelam, gendang telinga merasakan desakan semakin kuat akibat berat kolom air di atasnya.`;
  } else if (sub === "pascal") {
    const F1 = P_FLUIDA.F1 || 40, d1 = P_FLUIDA.d1 || 4, d2 = P_FLUIDA.d2 || 32;
    const km = Math.pow(d2 / d1, 2);
    const F2 = F1 * km;
    const m = F2 / 10.0;
    el.innerHTML = `<strong>Hukum Pascal (Dongkrak Hidrolik):</strong><br>Gaya masukan <strong>F₁ = ${F1.toFixed(1)} N</strong> pada diameter d₁ = ${d1} cm menghasilkan pelipatgandaan mekanis <strong>${km.toFixed(1)}×</strong>.<br>Gaya angkat pada piston besar melonjak menjadi <strong>F₂ = ${F2.toFixed(1)} N</strong> (mampu mengangkat beban hingga <strong>${m.toFixed(1)} kg</strong>!).<br><em>Analogi:</em> Seperti montir bengkel yang cukup menekan tuas ringan dengan satu tangan untuk mengangkat mobil sedan.`;
  } else if (sub === "archimedes") {
    const rhob = P_FLUIDA.rho_b || 600, rhof = P_FLUIDA.rho_f || 1000, V = P_FLUIDA.V || 200;
    const ratio = rhob / rhof;
    let st = ratio < 0.99 ? "TERAPUNG" : (ratio <= 1.01 ? "MELAYANG" : "TENGGELAM");
    el.innerHTML = `<strong>Hukum Archimedes — Kondisi: ${st}</strong><br>Benda (ρ_b = ${rhob} kg/m³, V = ${V} cm³) dalam fluida (ρ_f = ${rhof} kg/m³). Rasio densitas: <strong>${(ratio * 100).toFixed(1)}%</strong>.<br><em>Analogi:</em> Kapal laut baja ribuan ton tetap mengapung karena lambungnya berongga udara besar sehingga massa jenis rata-rata total kapal lebih ringan dari air.`;
  } else if (sub === "kontinuitas") {
    const d1 = P_FLUIDA.d1 || 20, d2 = P_FLUIDA.d2 || 10, v1 = P_FLUIDA.v1 || 1.5;
    const ratio = Math.pow(d1 / d2, 2);
    const v2 = v1 * ratio;
    const A1 = Math.PI * Math.pow(d1 / 200, 2);
    const Q = A1 * v1 * 1000;
    el.innerHTML = `<strong>Persamaan Kontinuitas:</strong><br>Debit aliran fluida konstan pada <strong>Q = ${Q.toFixed(2)} Liter/detik</strong>. Saat pipa menyempit (${d1} cm → ${d2} cm), kelajuan melonjak dari <strong>v₁ = ${v1.toFixed(2)} m/s</strong> menjadi <strong>v₂ = ${v2.toFixed(2)} m/s</strong> (${ratio.toFixed(1)}× lebih kencang).<br><em>Analogi:</em> Menutup separuh lubang selang taman dengan jempol membuat air menyemprot jauh lebih deras.`;
  } else if (sub === "bernoulli") {
    const d1 = P_FLUIDA.d1 || 24, d2 = P_FLUIDA.d2 || 12, v1 = P_FLUIDA.v1 || 1.2;
    const v2 = v1 * Math.pow(d1 / d2, 2);
    const deltaP = 0.5 * 1000 * (Math.pow(v2, 2) - Math.pow(v1, 2));
    const deltaH = (deltaP / (1000 * 9.8)) * 100;
    el.innerHTML = `<strong>Asas Bernoulli (Venturimeter):</strong><br>Di bagian leher sempit pipa, kelajuan air naik menjadi <strong>${v2.toFixed(2)} m/s</strong>, diimbangi oleh <strong>penurunan tekanan statis ΔP = ${(deltaP/1000).toFixed(2)} kPa</strong>.<br>Perbedaan tekanan terbaca pada selisih ketinggian manometer <strong>Δh = ${deltaH.toFixed(1)} cm</strong>.<br><em>Analogi:</em> Tekanan rendah pada aliran udara cepat di atas sayap pesawat menghasilkan gaya angkat aerodinamis.`;
  }

  // Panggil server via debounce agar bebas freeze
  clearTimeout(updateAnalogiFluida._timer);
  updateAnalogiFluida._timer = setTimeout(async () => {
    const params = new URLSearchParams();
    cfg.spek.forEach(s => {
      params.set(s.k, P_FLUIDA[s.k] ?? s.awal);
    });
    try {
      const res = await fetch(`/api/fluida/${sub}/analogi?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        if (data.html) el.innerHTML = data.html;
      }
    } catch (e) {}
  }, 250);
}

function inisialisasiPartikelFluida() {
  flPartikel = [];
  flGelembung = [];

  // 45 partikel aliran pipa
  for (let i = 0; i < 45; i++) {
    flPartikel.push({
      x: Math.random(),
      yRatio: Math.random() * 0.8 + 0.1,
      size: Math.random() * 2.5 + 2.0,
      alpha: Math.random() * 0.6 + 0.4
    });
  }

  // 18 gelembung tangki
  for (let i = 0; i < 18; i++) {
    flGelembung.push({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 3 + 2,
      speed: Math.random() * 0.4 + 0.3
    });
  }
}

function mulaiAnimasiFluida() {
  if (flAnimId) cancelAnimationFrame(flAnimId);
  flSedangPutar = true;
  flLastTs = performance.now();
  const btn = $("#putarFluida");
  if (btn) btn.textContent = "Jeda Aliran";
  const st = $("#statusFluidaSim");
  if (st) st.textContent = "Aliran Aktif (60 FPS)";
  flAnimId = requestAnimationFrame(loopAnimasiFluida);
}

function stopAnimasiFluida() {
  if (flAnimId) {
    cancelAnimationFrame(flAnimId);
    flAnimId = null;
  }
  flSedangPutar = false;
  const btn = $("#putarFluida");
  if (btn) btn.textContent = "Mulai Aliran";
  const st = $("#statusFluidaSim");
  if (st) st.textContent = "Simulasi Dijeda";
}

function loopAnimasiFluida(ts) {
  if (!flSedangPutar) return;
  const dt = Math.min((ts - flLastTs) / 1000, 0.1);
  flLastTs = ts;
  flWaktu += dt;

  hitungDanGambarFluida(flSubAktif, dt);
  flAnimId = requestAnimationFrame(loopAnimasiFluida);
}

function hitungDanGambarFluida(sub, dt = 0.016) {
  const canvas = $("#cFluida");
  if (!canvas) return;
  const r = window.devicePixelRatio || 1;
  const w = (canvas.parentElement ? canvas.parentElement.clientWidth : 0) || 560;
  const h = canvas.clientHeight || 280;
  const tw = Math.round(w * r);
  const th = Math.round(h * r);
  if (canvas.width !== tw || canvas.height !== th) {
    canvas.width = tw;
    canvas.height = th;
  }
  const ctx = canvas.getContext("2d");
  ctx.setTransform(r, 0, 0, r, 0, 0);
  const isLight = document.documentElement.getAttribute("data-tema") === "light";

  ctx.clearRect(0, 0, w, h);

  if (sub === "hidrostatis") {
    gambarSimulasiHidrostatis(ctx, w, h, isLight, dt);
  } else if (sub === "pascal") {
    gambarSimulasiPascal(ctx, w, h, isLight, dt);
  } else if (sub === "archimedes") {
    gambarSimulasiArchimedes(ctx, w, h, isLight, dt);
  } else if (sub === "kontinuitas") {
    gambarSimulasiKontinuitas(ctx, w, h, isLight, dt);
  } else if (sub === "bernoulli") {
    gambarSimulasiBernoulli(ctx, w, h, isLight, dt);
  }
}

// 1. Gambar Simulasi Hidrostatis
function gambarSimulasiHidrostatis(ctx, w, h, isLight, dt) {
  const isSmall = w < 480;
  const hUkur = P_FLUIDA.h || 3.0;
  const rho = P_FLUIDA.rho || 1000;
  const P0 = P_FLUIDA.P0 || 101;
  const g = 9.8;
  const Ph = (rho * g * hUkur) / 1000.0; // kPa
  const Ptot = P0 + Ph;

  // Tangki cairan
  const tankX = isSmall ? 35 : 70;
  const tankY = isSmall ? 30 : 40;
  const tankW = w - tankX * 2;
  const tankH = h - (isSmall ? 48 : 70);
  const maxH = 10.0;

  // Warna cairan sesuai massa jenis
  let cairColorTop = "#38bdf8", cairColorBtm = "#0284c7";
  let namaCairan = "Air Tawar (1.000 kg/m³)";
  if (rho < 900) {
    cairColorTop = "#fde047"; cairColorBtm = "#d97706";
    namaCairan = "Minyak Nabati / Oli (800 kg/m³)";
  } else if (rho > 5000) {
    cairColorTop = "#cbd5e1"; cairColorBtm = "#64748b";
    namaCairan = "Air Raksa Merkuri (13.600 kg/m³)";
  } else if (rho > 1050) {
    cairColorTop = "#0ea5e9"; cairColorBtm = "#1e3a8a";
    namaCairan = "Air Laut Asin (1.030 kg/m³)";
  }

  // Gradien zat cair
  const grad = ctx.createLinearGradient(0, tankY, 0, tankY + tankH);
  grad.addColorStop(0, cairColorTop + "88");
  grad.addColorStop(1, cairColorBtm + "ee");

  ctx.fillStyle = grad;
  ctx.fillRect(tankX, tankY, tankW, tankH);

  // Efek gelombang air permukaan
  ctx.strokeStyle = cairColorTop;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let x = 0; x <= tankW; x += 10) {
    const waveY = tankY + Math.sin(x * 0.05 + flWaktu * 3) * 2;
    if (x === 0) ctx.moveTo(tankX + x, waveY);
    else ctx.lineTo(tankX + x, waveY);
  }
  ctx.stroke();

  // Gelembung udara naik
  flGelembung.forEach(gmb => {
    gmb.y -= gmb.speed * dt * 0.4;
    if (gmb.y < 0) { gmb.y = 1; gmb.x = Math.random(); }
    const gx = tankX + 20 + gmb.x * (tankW - 40);
    const gy = tankY + 10 + gmb.y * (tankH - 20);
    ctx.fillStyle = isLight ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.4)";
    ctx.beginPath();
    ctx.arc(gx, gy, gmb.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // Dinding tangki kaca tebal
  ctx.strokeStyle = isLight ? "#475569" : "#94a3b8";
  ctx.lineWidth = isSmall ? 3 : 4;
  ctx.strokeRect(tankX, tankY, tankW, tankH);

  // Skala meteran kedalaman
  ctx.fillStyle = isLight ? "#334155" : "#cbd5e1";
  ctx.font = (isSmall ? "9px" : "10px") + " Inter, sans-serif";
  ctx.textAlign = "right";
  for (let d = 0; d <= maxH; d += 2) {
    const sy = tankY + (d / maxH) * tankH;
    ctx.beginPath();
    ctx.moveTo(tankX - (isSmall ? 5 : 8), sy);
    ctx.lineTo(tankX, sy);
    ctx.stroke();
    ctx.fillText(`${d}m`, tankX - (isSmall ? 8 : 12), sy + 3);
  }

  // Titik ukur sensor probe
  const probeY = tankY + (hUkur / maxH) * tankH;
  const probeX = tankX + tankW * (isSmall ? 0.35 : 0.42);

  // Kabel sensor dari atas
  ctx.strokeStyle = "#f43f5e";
  ctx.lineWidth = isSmall ? 1.5 : 2;
  ctx.beginPath();
  ctx.moveTo(probeX, 0);
  ctx.lineTo(probeX, probeY - 12);
  ctx.stroke();

  // Kepala probe sensor
  ctx.fillStyle = "#e11d48";
  ctx.beginPath();
  ctx.arc(probeX, probeY, isSmall ? 6 : 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Panah isotropik tekanan di probe (ke segala arah)
  const pVecLen = Math.min(8 + Ph * 0.25, isSmall ? 25 : 45);
  const angles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5, Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  ctx.strokeStyle = "#fbbf24";
  ctx.fillStyle = "#fbbf24";
  ctx.lineWidth = isSmall ? 1.4 : 1.8;
  angles.forEach(ang => {
    const ex = probeX + Math.cos(ang) * ((isSmall ? 6 : 8) + pVecLen);
    const ey = probeY + Math.sin(ang) * ((isSmall ? 6 : 8) + pVecLen);
    ctx.beginPath();
    ctx.moveTo(probeX + Math.cos(ang) * (isSmall ? 6 : 8), probeY + Math.sin(ang) * (isSmall ? 6 : 8));
    ctx.lineTo(ex, ey);
    ctx.stroke();
  });

  // Garis penunjuk kedalaman h
  ctx.strokeStyle = "#e2e8f0";
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(tankX, probeY);
  ctx.lineTo(probeX - (isSmall ? 8 : 12), probeY);
  ctx.stroke();
  ctx.setLineDash([]);

  // Kartu HUD Bacaan Tekanan
  const hudW = isSmall ? 135 : 170;
  const hudH = isSmall ? 70 : 85;
  const hudX = Math.min(w - hudW - 8, Math.max(tankX + 5, probeX + (isSmall ? 18 : 45)));
  const hudY = Math.max(tankY + 5, Math.min(probeY - (isSmall ? 25 : 40), h - hudH - 8));
  ctx.fillStyle = isLight ? "rgba(255,255,255,0.92)" : "rgba(15,23,42,0.9)";
  ctx.strokeStyle = "#0284c7";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(hudX, hudY, hudW, hudH, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.font = (isSmall ? "bold 9.5px" : "bold 11px") + " Inter, sans-serif";
  ctx.fillStyle = isLight ? "#0f172a" : "#f8fafc";
  ctx.fillText("SENSOR KEDALAMAN", hudX + 8, hudY + (isSmall ? 14 : 18));

  ctx.font = (isSmall ? "9.5px" : "11px") + " Inter, sans-serif";
  ctx.fillStyle = isLight ? "#334155" : "#94a3b8";
  ctx.fillText(`h: ${hUkur.toFixed(2)} m`, hudX + 8, hudY + (isSmall ? 28 : 36));

  ctx.font = (isSmall ? "bold 10.5px" : "bold 12px") + " Inter, sans-serif";
  ctx.fillStyle = "#0284c7";
  ctx.fillText(`P_h: ${Ph.toFixed(1)} kPa`, hudX + 8, hudY + (isSmall ? 43 : 54));

  ctx.font = (isSmall ? "bold 10px" : "bold 11px") + " Inter, sans-serif";
  ctx.fillStyle = "#10b981";
  ctx.fillText(`P_tot: ${Ptot.toFixed(1)} kPa`, hudX + 8, hudY + (isSmall ? 58 : 72));

  // Label jenis cairan di atas tangki
  ctx.textAlign = "center";
  ctx.font = (isSmall ? "600 10.5px" : "600 12px") + " Inter, sans-serif";
  ctx.fillStyle = isLight ? "#1e293b" : "#e2e8f0";
  ctx.fillText(namaCairan, tankX + tankW / 2, tankY - (isSmall ? 8 : 14));
}

// 2. Gambar Simulasi Hukum Pascal
function gambarSimulasiPascal(ctx, w, h, isLight, dt) {
  const isSmall = w < 480;
  const F1 = P_FLUIDA.F1 || 40;
  const d1 = P_FLUIDA.d1 || 4;
  const d2 = P_FLUIDA.d2 || 32;
  const km = Math.pow(d2 / d1, 2);
  const F2 = F1 * km;
  const massaKg = F2 / 9.8;

  const groundY = h - (isSmall ? 38 : 60);
  const midX = w / 2;

  // Lebar visual silinder proporsional diameter
  const wSilinder1 = isSmall ? Math.min(32, 20 + d1 * 2) : 35 + d1 * 4;
  const wSilinder2 = isSmall ? Math.min(75, 45 + d2 * 1.2) : 60 + d2 * 2.2;
  const x1 = isSmall ? w * 0.25 : midX - 160;
  const x2 = isSmall ? w * 0.72 : midX + 80;

  // Animasi perpindahan piston (usaha kekal)
  const osc = Math.sin(flWaktu * 2.5);
  const baseP1 = isSmall ? 100 : 150;
  const baseP2 = isSmall ? 95 : 145;
  const yPiston1 = baseP1 + osc * (isSmall ? 15 : 25);
  const yPiston2 = baseP2 - (osc * (isSmall ? 15 : 25)) / Math.max(km * 0.1, 1);
  const topPipaY = isSmall ? 48 : 80;

  // Cairan hidrolik merah / emas
  ctx.fillStyle = "#f59e0b" + (isLight ? "bb" : "dd");

  // Kolom 1
  ctx.fillRect(x1 - wSilinder1 / 2, yPiston1, wSilinder1, groundY - yPiston1);
  // Kolom 2
  ctx.fillRect(x2 - wSilinder2 / 2, yPiston2, wSilinder2, groundY - yPiston2);
  // Pipa penghubung bawah
  const pipeBtmH = isSmall ? 20 : 30;
  ctx.fillRect(x1 - wSilinder1 / 2, groundY - pipeBtmH, (x2 + wSilinder2 / 2) - (x1 - wSilinder1 / 2), pipeBtmH);

  // Dinding pipa bejana hidrolik
  ctx.strokeStyle = isLight ? "#475569" : "#94a3b8";
  ctx.lineWidth = isSmall ? 3 : 4;
  ctx.beginPath();
  // Silinder 1 kiri
  ctx.moveTo(x1 - wSilinder1 / 2, topPipaY);
  ctx.lineTo(x1 - wSilinder1 / 2, groundY);
  ctx.lineTo(x2 + wSilinder2 / 2, groundY);
  ctx.lineTo(x2 + wSilinder2 / 2, topPipaY);
  ctx.stroke();

  // Garis dalam pipa penghubung
  ctx.beginPath();
  ctx.moveTo(x1 + wSilinder1 / 2, topPipaY);
  ctx.lineTo(x1 + wSilinder1 / 2, groundY - pipeBtmH);
  ctx.lineTo(x2 - wSilinder2 / 2, groundY - pipeBtmH);
  ctx.lineTo(x2 - wSilinder2 / 2, topPipaY);
  ctx.stroke();

  // Piston 1 (Kecil)
  ctx.fillStyle = "#64748b";
  ctx.fillRect(x1 - wSilinder1 / 2 + 2, yPiston1 - (isSmall ? 8 : 12), wSilinder1 - 4, isSmall ? 8 : 12);
  // Batang pendorong 1
  ctx.fillStyle = "#94a3b8";
  const rod1H = isSmall ? 28 : 45;
  ctx.fillRect(x1 - 3, yPiston1 - rod1H - (isSmall ? 8 : 12), 6, rod1H);

  // Panah gaya F1 ke bawah
  const arrow1Top = Math.max(6, yPiston1 - rod1H - (isSmall ? 32 : 55));
  ctx.strokeStyle = "#ef4444";
  ctx.fillStyle = "#ef4444";
  ctx.lineWidth = isSmall ? 2 : 3;
  ctx.beginPath();
  ctx.moveTo(x1, arrow1Top);
  ctx.lineTo(x1, yPiston1 - rod1H - 10);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x1 - 5, yPiston1 - rod1H - 18);
  ctx.lineTo(x1, yPiston1 - rod1H - 8);
  ctx.lineTo(x1 + 5, yPiston1 - rod1H - 18);
  ctx.fill();

  ctx.textAlign = "center";
  ctx.font = (isSmall ? "bold 10px" : "bold 12px") + " Inter, sans-serif";
  ctx.fillStyle = "#ef4444";
  ctx.fillText(`F₁ = ${F1} N`, x1, Math.max(12, arrow1Top - 5));
  ctx.font = (isSmall ? "9px" : "10px") + " Inter, sans-serif";
  ctx.fillStyle = isLight ? "#334155" : "#cbd5e1";
  ctx.fillText(`d₁: ${d1} cm`, x1, groundY + (isSmall ? 14 : 18));

  // Piston 2 (Besar)
  ctx.fillStyle = "#475569";
  ctx.fillRect(x2 - wSilinder2 / 2 + 2, yPiston2 - (isSmall ? 10 : 14), wSilinder2 - 4, isSmall ? 10 : 14);
  // Tiang platform
  ctx.fillStyle = "#64748b";
  const postH = isSmall ? 18 : 28;
  ctx.fillRect(x2 - 8, yPiston2 - postH - (isSmall ? 10 : 14), 16, postH);
  // Platform penyangga mobil
  ctx.fillStyle = "#334155";
  const platW = wSilinder2 + (isSmall ? 16 : 30);
  const platH = isSmall ? 6 : 8;
  const carY = yPiston2 - postH - (isSmall ? 10 : 14) - platH;
  ctx.fillRect(x2 - platW / 2, carY, platW, platH);

  // Simbol Mobil / Beban di atas piston besar
  const carScale = isSmall ? 0.75 : 1.0;
  ctx.fillStyle = "#2563eb";
  ctx.beginPath();
  ctx.roundRect(x2 - 35 * carScale, carY - 24 * carScale, 70 * carScale, 22 * carScale, [4, 4, 2, 2]);
  ctx.fill();
  ctx.fillStyle = "#1d4ed8";
  ctx.beginPath();
  ctx.roundRect(x2 - 20 * carScale, carY - 38 * carScale, 40 * carScale, 16 * carScale, [3, 3, 0, 0]);
  ctx.fill();
  // Roda
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.arc(x2 - 22 * carScale, carY - 2, 6 * carScale, 0, Math.PI * 2);
  ctx.arc(x2 + 22 * carScale, carY - 2, 6 * carScale, 0, Math.PI * 2);
  ctx.fill();

  // Panah gaya angkat F2 ke atas
  const arrow2Top = Math.max(6, carY - (isSmall ? 45 : 72));
  ctx.strokeStyle = "#10b981";
  ctx.fillStyle = "#10b981";
  ctx.lineWidth = isSmall ? 2 : 3;
  ctx.beginPath();
  ctx.moveTo(x2, carY - (isSmall ? 32 : 45));
  ctx.lineTo(x2, arrow2Top + 6);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2 - 5, arrow2Top + 14);
  ctx.lineTo(x2, arrow2Top + 4);
  ctx.lineTo(x2 + 5, arrow2Top + 14);
  ctx.fill();

  ctx.textAlign = "center";
  ctx.font = (isSmall ? "bold 10.5px" : "bold 13px") + " Inter, sans-serif";
  ctx.fillStyle = "#10b981";
  ctx.fillText(isSmall ? `F₂ = ${F2.toFixed(0)} N` : `F₂ = ${F2.toFixed(0)} N (${massaKg.toFixed(0)} kg)`, x2, Math.max(12, arrow2Top - 4));
  ctx.font = (isSmall ? "9px" : "10px") + " Inter, sans-serif";
  ctx.fillStyle = isLight ? "#334155" : "#cbd5e1";
  ctx.fillText(`d₂: ${d2} cm`, x2, groundY + (isSmall ? 14 : 18));

  // HUD Keuntungan Mekanis di tengah
  const bkW = isSmall ? 86 : 110;
  const bkH = isSmall ? 38 : 55;
  ctx.fillStyle = isLight ? "rgba(255,255,255,0.92)" : "rgba(15,23,42,0.9)";
  ctx.strokeStyle = "#f59e0b";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(midX - bkW / 2, isSmall ? 10 : 30, bkW, bkH, 8);
  ctx.fill();
  ctx.stroke();

  ctx.font = (isSmall ? "bold 8.5px" : "bold 10px") + " Inter, sans-serif";
  ctx.fillStyle = isLight ? "#475569" : "#94a3b8";
  ctx.fillText("PELIPATGANDAAN", midX, isSmall ? 23 : 48);
  ctx.font = (isSmall ? "bold 13px" : "bold 16px") + " Inter, sans-serif";
  ctx.fillStyle = "#f59e0b";
  ctx.fillText(`${km.toFixed(1)}×`, midX, isSmall ? 40 : 72);
}

// 3. Gambar Simulasi Hukum Archimedes
function gambarSimulasiArchimedes(ctx, w, h, isLight, dt) {
  const isSmall = w < 480;
  const rhob = P_FLUIDA.rho_b || 600;
  const rhof = P_FLUIDA.rho_f || 1000;
  const Vcm3 = P_FLUIDA.V || 200;
  const g = 9.8;

  const ratio = rhob / rhof;
  const Vm3 = Vcm3 * 1e-6;
  const massaKg = rhob * Vm3;
  const wNewton = massaKg * g;

  let st = "TERAPUNG";
  let fracSub = ratio;
  let Fa = wNewton;

  if (ratio > 1.02) {
    st = "TENGGELAM";
    fracSub = 1.0;
    Fa = rhof * Vm3 * g;
  } else if (ratio >= 0.98) {
    st = "MELAYANG";
    fracSub = 1.0;
    Fa = wNewton;
  } else {
    st = "TERAPUNG";
    fracSub = ratio;
    Fa = wNewton;
  }

  const tankX = isSmall ? 25 : 90;
  const tankY = isSmall ? 35 : 50;
  const tankW = w - tankX * 2;
  const tankH = h - (isSmall ? 55 : 90);
  const midX = tankX + tankW / 2;

  // Air dalam tangki
  const cairGrad = ctx.createLinearGradient(0, tankY, 0, tankY + tankH);
  cairGrad.addColorStop(0, "rgba(56, 189, 248, 0.4)");
  cairGrad.addColorStop(1, "rgba(2, 132, 199, 0.85)");
  ctx.fillStyle = cairGrad;
  ctx.fillRect(tankX, tankY, tankW, tankH);

  // Gelombang permukaan
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let x = 0; x <= tankW; x += 10) {
    const wy = tankY + Math.sin(x * 0.05 + flWaktu * 3) * 2;
    if (x === 0) ctx.moveTo(tankX + x, wy);
    else ctx.lineTo(tankX + x, wy);
  }
  ctx.stroke();

  // Dinding tangki kaca
  ctx.strokeStyle = isLight ? "#475569" : "#94a3b8";
  ctx.lineWidth = isSmall ? 3 : 4;
  ctx.strokeRect(tankX, tankY, tankW, tankH);

  // Ukuran visual balok
  const blockSide = isSmall ? Math.min(44, 30 + Math.cbrt(Vcm3) * 1.8) : (50 + Math.cbrt(Vcm3) * 3);
  const bob = Math.sin(flWaktu * 2.5) * (isSmall ? 2 : 3);

  let blockY = tankY;
  if (st === "TERAPUNG") {
    // Pusat massa mengapung sesuai rasio tercelup
    blockY = tankY + (fracSub * blockSide) - blockSide + bob;
  } else if (st === "MELAYANG") {
    blockY = tankY + (tankH - blockSide) / 2 + bob;
  } else {
    // Tenggelam di dasar
    blockY = tankY + tankH - blockSide - 2;
  }

  // Gambar balok kayu / besi
  const blockX = midX - blockSide / 2;
  ctx.fillStyle = rhob < 900 ? "#b45309" : (rhob > 1500 ? "#475569" : "#60a5fa");
  ctx.fillRect(blockX, blockY, blockSide, blockSide);
  ctx.strokeStyle = isLight ? "#1e293b" : "#f1f5f9";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(blockX, blockY, blockSide, blockSide);

  // Teks material balok
  ctx.textAlign = "center";
  ctx.font = (isSmall ? "bold 9.5px" : "bold 11px") + " Inter, sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(`${rhob} kg/m³`, midX, blockY + blockSide / 2 + 3);

  // Vektor Gaya Berat w (Merah ke bawah)
  ctx.strokeStyle = "#ef4444";
  ctx.fillStyle = "#ef4444";
  ctx.lineWidth = isSmall ? 2 : 2.5;
  const wVecLen = Math.min(14 + wNewton * 10, isSmall ? 32 : 60);
  const wArrowEnd = Math.min(h - 14, blockY + blockSide / 2 + wVecLen);
  ctx.beginPath();
  ctx.moveTo(midX, blockY + blockSide / 2);
  ctx.lineTo(midX, wArrowEnd);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(midX - 4, wArrowEnd - 5);
  ctx.lineTo(midX, wArrowEnd);
  ctx.lineTo(midX + 4, wArrowEnd - 5);
  ctx.fill();
  ctx.fillText(`w = ${wNewton.toFixed(2)} N`, midX, Math.min(h - 2, wArrowEnd + (isSmall ? 10 : 14)));

  // Vektor Gaya Apung Fa (Hijau ke atas)
  ctx.strokeStyle = "#10b981";
  ctx.fillStyle = "#10b981";
  ctx.lineWidth = isSmall ? 2 : 2.5;
  const faVecLen = Math.min(14 + Fa * 10, isSmall ? 32 : 60);
  const faArrowEnd = Math.max(tankY - (isSmall ? 10 : 20), blockY + blockSide / 2 - faVecLen);
  ctx.beginPath();
  ctx.moveTo(midX, blockY + blockSide / 2);
  ctx.lineTo(midX, faArrowEnd);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(midX - 4, faArrowEnd + 5);
  ctx.lineTo(midX, faArrowEnd);
  ctx.lineTo(midX + 4, faArrowEnd + 5);
  ctx.fill();
  ctx.fillText(`F_a = ${Fa.toFixed(2)} N`, midX, Math.max(10, faArrowEnd - 5));

  // Status Badge Pojok Kiri Atas
  const badgeColor = st === "TERAPUNG" ? "#0284c7" : (st === "MELAYANG" ? "#10b981" : "#ef4444");
  ctx.fillStyle = badgeColor;
  ctx.beginPath();
  const bW = isSmall ? 96 : 130;
  const bH = isSmall ? 28 : 36;
  ctx.roundRect(tankX + (isSmall ? 6 : 12), tankY + (isSmall ? 6 : 12), bW, bH, 6);
  ctx.fill();

  ctx.textAlign = "left";
  ctx.font = (isSmall ? "bold 10px" : "bold 12px") + " Inter, sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(`KEADAAN: ${st}`, tankX + (isSmall ? 12 : 22), tankY + (isSmall ? 18 : 30));
  ctx.font = (isSmall ? "8.5px" : "10px") + " Inter, sans-serif";
  ctx.fillText(`Tercelup: ${(Math.min(fracSub, 1.0) * 100).toFixed(0)}%`, tankX + (isSmall ? 12 : 22), tankY + (isSmall ? 29 : 42));
}

// 4. Gambar Simulasi Persamaan Kontinuitas
function gambarSimulasiKontinuitas(ctx, w, h, isLight, dt) {
  const isSmall = w < 480;
  const d1 = P_FLUIDA.d1 || 20;
  const d2 = P_FLUIDA.d2 || 10;
  const v1 = P_FLUIDA.v1 || 1.5;
  const ratio = Math.pow(d1 / d2, 2);
  const v2 = v1 * ratio;
  const A1 = Math.PI * Math.pow(d1 / 200, 2);
  const Q = A1 * v1 * 1000; // Liter per detik

  const midY = h / 2 - (isSmall ? 5 : 10);
  const pipeX = isSmall ? 15 : 40;
  const pipeL = w - pipeX * 2;

  // Ketinggian penampang
  const h1 = (isSmall ? 36 : 50) + d1 * (isSmall ? 1.6 : 2.8);
  const h2 = (isSmall ? 22 : 30) + d2 * (isSmall ? 1.6 : 2.8);

  // Titik transisi pipa leher
  const xNeckStart = pipeX + pipeL * 0.38;
  const xNeckEnd = pipeX + pipeL * 0.62;

  // Gambar isi air biru pipa
  ctx.fillStyle = isLight ? "rgba(56, 189, 248, 0.45)" : "rgba(2, 132, 199, 0.65)";
  ctx.beginPath();
  ctx.moveTo(pipeX, midY - h1 / 2);
  ctx.lineTo(xNeckStart, midY - h1 / 2);
  ctx.bezierCurveTo(xNeckStart + (isSmall ? 20 : 35), midY - h1 / 2, xNeckEnd - (isSmall ? 20 : 35), midY - h2 / 2, xNeckEnd, midY - h2 / 2);
  ctx.lineTo(pipeX + pipeL, midY - h2 / 2);
  ctx.lineTo(pipeX + pipeL, midY + h2 / 2);
  ctx.lineTo(xNeckEnd, midY + h2 / 2);
  ctx.bezierCurveTo(xNeckEnd - (isSmall ? 20 : 35), midY + h2 / 2, xNeckStart + (isSmall ? 20 : 35), midY + h1 / 2, xNeckStart, midY + h1 / 2);
  ctx.lineTo(pipeX, midY + h1 / 2);
  ctx.closePath();
  ctx.fill();

  // Partikel aliran (Streamlines)
  flPartikel.forEach(p => {
    let localV = v1;
    let localH = h1;
    if (p.x < (xNeckStart - pipeX) / pipeL) {
      localV = v1;
      localH = h1;
    } else if (p.x > (xNeckEnd - pipeX) / pipeL) {
      localV = v2;
      localH = h2;
    } else {
      const frac = (p.x * pipeL + pipeX - xNeckStart) / (xNeckEnd - xNeckStart);
      localV = v1 + (v2 - v1) * frac;
      localH = h1 + (h2 - h1) * frac;
    }

    p.x += (localV * 0.18 * dt);
    if (p.x > 1.0) p.x = 0;

    const px = pipeX + p.x * pipeL;
    const py = midY - localH / 2 + p.yRatio * localH;

    ctx.fillStyle = isLight ? "#0284c7" : "#38bdf8";
    ctx.beginPath();
    ctx.arc(px, py, isSmall ? Math.max(1.8, p.size * 0.8) : p.size, 0, Math.PI * 2);
    ctx.fill();
  });

  // Dinding pipa atas dan bawah
  ctx.strokeStyle = isLight ? "#334155" : "#94a3b8";
  ctx.lineWidth = isSmall ? 3 : 4;
  // Dinding atas
  ctx.beginPath();
  ctx.moveTo(pipeX, midY - h1 / 2);
  ctx.lineTo(xNeckStart, midY - h1 / 2);
  ctx.bezierCurveTo(xNeckStart + (isSmall ? 20 : 35), midY - h1 / 2, xNeckEnd - (isSmall ? 20 : 35), midY - h2 / 2, xNeckEnd, midY - h2 / 2);
  ctx.lineTo(pipeX + pipeL, midY - h2 / 2);
  ctx.stroke();

  // Dinding bawah
  ctx.beginPath();
  ctx.moveTo(pipeX, midY + h1 / 2);
  ctx.lineTo(xNeckStart, midY + h1 / 2);
  ctx.bezierCurveTo(xNeckEnd - (isSmall ? 20 : 35), midY + h2 / 2, xNeckStart + (isSmall ? 20 : 35), midY + h1 / 2, xNeckStart, midY + h1 / 2);
  ctx.lineTo(pipeX + pipeL, midY + h2 / 2);
  ctx.stroke();

  // Garis penampang A1
  const xA1 = pipeX + (isSmall ? 28 : 50);
  ctx.strokeStyle = "#e11d48";
  ctx.lineWidth = 1.8;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(xA1, midY - h1 / 2);
  ctx.lineTo(xA1, midY + h1 / 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Garis penampang A2
  const xA2 = pipeX + pipeL - (isSmall ? 32 : 60);
  ctx.strokeStyle = "#10b981";
  ctx.lineWidth = 1.8;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(xA2, midY - h2 / 2);
  ctx.lineTo(xA2, midY + h2 / 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Label Info A1 & v1
  ctx.textAlign = "center";
  ctx.font = (isSmall ? "bold 10px" : "bold 12px") + " Inter, sans-serif";
  ctx.fillStyle = "#e11d48";
  ctx.fillText(`A₁ (d₁ = ${d1} cm)`, xA1, midY + h1 / 2 + (isSmall ? 16 : 25));
  ctx.fillText(`v₁ = ${v1.toFixed(2)} m/s`, xA1, midY + h1 / 2 + (isSmall ? 30 : 42));

  // Label Info A2 & v2
  ctx.fillStyle = "#10b981";
  ctx.fillText(`A₂ (d₂ = ${d2} cm)`, xA2, midY + h2 / 2 + (isSmall ? 16 : 25));
  ctx.fillText(`v₂ = ${v2.toFixed(2)} m/s`, xA2, midY + h2 / 2 + (isSmall ? 30 : 42));

  // HUD Debit Konstan Q
  const bW = isSmall ? 135 : 180;
  const bH = isSmall ? 38 : 48;
  ctx.fillStyle = isLight ? "rgba(255,255,255,0.92)" : "rgba(15,23,42,0.9)";
  ctx.strokeStyle = "#0284c7";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(w / 2 - bW / 2, isSmall ? 10 : 20, bW, bH, 8);
  ctx.fill();
  ctx.stroke();

  ctx.font = (isSmall ? "bold 8.5px" : "bold 10px") + " Inter, sans-serif";
  ctx.fillStyle = isLight ? "#475569" : "#94a3b8";
  ctx.fillText("KEKEKALAN DEBIT (Q)", w / 2, isSmall ? 22 : 36);
  ctx.font = (isSmall ? "bold 11px" : "bold 14px") + " Inter, sans-serif";
  ctx.fillStyle = "#0284c7";
  ctx.fillText(`Q = ${Q.toFixed(2)} L/s`, w / 2, isSmall ? 38 : 55);
}

// 5. Gambar Simulasi Asas Bernoulli
function gambarSimulasiBernoulli(ctx, w, h, isLight, dt) {
  const isSmall = w < 480;
  const d1 = P_FLUIDA.d1 || 24;
  const d2 = P_FLUIDA.d2 || 12;
  const v1 = P_FLUIDA.v1 || 1.2;
  const ratio = Math.pow(d1 / d2, 2);
  const v2 = v1 * ratio;
  const rho = 1000; // air
  const g = 9.8;
  const deltaP = 0.5 * rho * (Math.pow(v2, 2) - Math.pow(v1, 2)); // Pa
  const deltaH = (deltaP / (rho * g)) * 100; // cm

  const pipeMidY = h - (isSmall ? 65 : 90);
  const pipeX = isSmall ? 15 : 40;
  const pipeL = w - pipeX * 2;

  const h1 = (isSmall ? 38 : 55) + d1 * (isSmall ? 1.0 : 1.5);
  const h2 = (isSmall ? 22 : 30) + d2 * (isSmall ? 1.0 : 1.5);

  const xNeckStart = pipeX + pipeL * 0.36;
  const xNeckEnd = pipeX + pipeL * 0.64;

  // Posisi Manometer
  const xM1 = pipeX + (isSmall ? 45 : 90);
  const xM2 = (xNeckStart + xNeckEnd) / 2;
  const wTube = isSmall ? 16 : 22;
  const maxTubeH = isSmall ? 85 : 130;

  // Tinggi kolom air manometer
  const hCol1 = isSmall ? 68 : 110;
  const hCol2 = Math.max(15, hCol1 - Math.min(deltaH * (isSmall ? 1.1 : 1.8), isSmall ? 52 : 85));

  // Aliran air pipa
  ctx.fillStyle = isLight ? "rgba(56, 189, 248, 0.45)" : "rgba(2, 132, 199, 0.65)";
  ctx.beginPath();
  ctx.moveTo(pipeX, pipeMidY - h1 / 2);
  ctx.lineTo(xNeckStart, pipeMidY - h1 / 2);
  ctx.bezierCurveTo(xNeckStart + (isSmall ? 20 : 35), pipeMidY - h1 / 2, xNeckEnd - (isSmall ? 20 : 35), pipeMidY - h2 / 2, xNeckEnd, pipeMidY - h2 / 2);
  ctx.lineTo(pipeX + pipeL, pipeMidY - h2 / 2);
  ctx.lineTo(pipeX + pipeL, pipeMidY + h2 / 2);
  ctx.lineTo(xNeckEnd, pipeMidY + h2 / 2);
  ctx.bezierCurveTo(xNeckEnd - (isSmall ? 20 : 35), pipeMidY + h2 / 2, xNeckStart + (isSmall ? 20 : 35), pipeMidY + h1 / 2, xNeckStart, pipeMidY + h1 / 2);
  ctx.lineTo(pipeX, pipeMidY + h1 / 2);
  ctx.closePath();
  ctx.fill();

  // Kolom cairan naik ke tabung manometer 1
  ctx.fillRect(xM1 - wTube / 2, (pipeMidY - h1 / 2) - hCol1, wTube, hCol1);
  // Kolom cairan naik ke tabung manometer 2
  ctx.fillRect(xM2 - wTube / 2, (pipeMidY - h2 / 2) - hCol2, wTube, hCol2);

  // Tabung kaca manometer 1
  ctx.strokeStyle = isLight ? "#475569" : "#94a3b8";
  ctx.lineWidth = isSmall ? 2 : 2.5;
  ctx.strokeRect(xM1 - wTube / 2, pipeMidY - h1 / 2 - maxTubeH, wTube, maxTubeH);

  // Tabung kaca manometer 2
  ctx.strokeRect(xM2 - wTube / 2, pipeMidY - h2 / 2 - maxTubeH, wTube, maxTubeH);

  // Partikel fluida bergerak
  flPartikel.forEach(p => {
    let localV = v1;
    let localH = h1;
    if (p.x < (xNeckStart - pipeX) / pipeL) {
      localV = v1; localH = h1;
    } else if (p.x > (xNeckEnd - pipeX) / pipeL) {
      localV = v2; localH = h2;
    } else {
      const frac = (p.x * pipeL + pipeX - xNeckStart) / (xNeckEnd - xNeckStart);
      localV = v1 + (v2 - v1) * frac;
      localH = h1 + (h2 - h1) * frac;
    }

    p.x += (localV * 0.18 * dt);
    if (p.x > 1.0) p.x = 0;

    const px = pipeX + p.x * pipeL;
    const py = pipeMidY - localH / 2 + p.yRatio * localH;

    ctx.fillStyle = isLight ? "#0284c7" : "#38bdf8";
    ctx.beginPath();
    ctx.arc(px, py, isSmall ? Math.max(1.8, p.size * 0.8) : p.size, 0, Math.PI * 2);
    ctx.fill();
  });

  // Dinding pipa luar
  ctx.strokeStyle = isLight ? "#334155" : "#94a3b8";
  ctx.lineWidth = isSmall ? 3 : 4;
  ctx.beginPath();
  ctx.moveTo(pipeX, pipeMidY - h1 / 2);
  ctx.lineTo(xNeckStart, pipeMidY - h1 / 2);
  ctx.bezierCurveTo(xNeckStart + (isSmall ? 20 : 35), pipeMidY - h1 / 2, xNeckEnd - (isSmall ? 20 : 35), pipeMidY - h2 / 2, xNeckEnd, pipeMidY - h2 / 2);
  ctx.lineTo(pipeX + pipeL, pipeMidY - h2 / 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(pipeX, pipeMidY + h1 / 2);
  ctx.lineTo(xNeckStart, pipeMidY + h1 / 2);
  ctx.bezierCurveTo(xNeckEnd - (isSmall ? 20 : 35), pipeMidY + h2 / 2, xNeckStart + (isSmall ? 20 : 35), pipeMidY + h1 / 2, xNeckStart, pipeMidY + h1 / 2);
  ctx.lineTo(pipeX + pipeL, pipeMidY + h2 / 2);
  ctx.stroke();

  // Penunjuk Delta h di antara dua manometer
  const topCol1 = (pipeMidY - h1 / 2) - hCol1;
  const topCol2 = (pipeMidY - h2 / 2) - hCol2;

  ctx.strokeStyle = "#e11d48";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(xM1 + wTube / 2, topCol1);
  ctx.lineTo(xM2 + (isSmall ? 22 : 40), topCol1);
  ctx.moveTo(xM2 + wTube / 2, topCol2);
  ctx.lineTo(xM2 + (isSmall ? 22 : 40), topCol2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Panah ganda vertikal delta h
  const arrowX = xM2 + (isSmall ? 20 : 35);
  ctx.strokeStyle = "#e11d48";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(arrowX, topCol1);
  ctx.lineTo(arrowX, topCol2);
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.font = (isSmall ? "bold 9.5px" : "bold 11px") + " Inter, sans-serif";
  ctx.fillStyle = "#e11d48";
  ctx.fillText(`Δh=${deltaH.toFixed(1)}cm`, arrowX + 4, (topCol1 + topCol2) / 2 + 4);

  // Label P1 vs P2
  ctx.textAlign = "center";
  ctx.font = (isSmall ? "bold 9.5px" : "bold 12px") + " Inter, sans-serif";
  ctx.fillStyle = "#10b981";
  ctx.fillText(isSmall ? "P₁ (Tinggi)" : "Tekanan Tinggi (P₁)", xM1, topCol1 - (isSmall ? 10 : 18));
  ctx.fillText(`v₁=${v1.toFixed(1)}m/s`, xM1, pipeMidY + h1 / 2 + (isSmall ? 16 : 25));

  ctx.fillStyle = "#ef4444";
  ctx.fillText(isSmall ? "P₂ (Rendah)" : "Tekanan Rendah (P₂)", xM2, topCol2 - (isSmall ? 10 : 18));
  ctx.fillText(`v₂=${v2.toFixed(1)}m/s`, xM2, pipeMidY + h2 / 2 + (isSmall ? 16 : 25));

  // HUD Delta P Asas Bernoulli
  const hudBW = isSmall ? 130 : 180;
  const hudBH = isSmall ? 44 : 58;
  const hudBX = Math.min(w - hudBW - 8, Math.max(10, pipeX + pipeL - (isSmall ? 135 : 190)));
  ctx.fillStyle = isLight ? "rgba(255,255,255,0.92)" : "rgba(15,23,42,0.9)";
  ctx.strokeStyle = "#0284c7";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(hudBX, isSmall ? 12 : 25, hudBW, hudBH, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.font = (isSmall ? "bold 8.5px" : "bold 10px") + " Inter, sans-serif";
  ctx.fillStyle = isLight ? "#475569" : "#94a3b8";
  ctx.fillText(isSmall ? "BEDA TEKANAN" : "BEDA TEKANAN STATIS", hudBX + 8, isSmall ? 25 : 42);
  ctx.font = (isSmall ? "bold 11px" : "bold 14px") + " Inter, sans-serif";
  ctx.fillStyle = "#e11d48";
  ctx.fillText(`ΔP = ${(deltaP / 1000).toFixed(2)} kPa`, hudBX + 8, isSmall ? 43 : 62);
}

window.pilihSubBabFluida = pilihSubBabFluida;
window.bangunSubBabNavFluida = bangunSubBabNavFluida;
window.mulaiAnimasiFluida = mulaiAnimasiFluida;
window.stopAnimasiFluida = stopAnimasiFluida;


/* ==========================================================================
   MODUL BAB MEKANIKA BENDA TEGAR (KELAS XI)
   Konsep:
   1. Torsi & Lengan Momen Gaya (τ = F · r · sin θ)
   2. Momen Inersia & Distribusi Massa (I = k · M · R²)
   3. Titik Berat & Pusat Massa (X_pm = Σ(m·x) / Σm)
   4. Dinamika Rotasi & Gerak Menggelinding Murni (a = g · sin θ / (1 + k))
   5. Keseimbangan Statis Benda Tegar & Gesekan (ΣF = 0, Στ = 0)
   ========================================================================== */

const SUB_BAB_TEGAR = {
  torsi: {
    nama: "Torsi & Lengan Momen Gaya",
    deskripsi: "Pengaruh besar gaya dorong, panjang lengan momen, sudut kerja gaya, dan arah putaran terhadap poros engsel.",
    rumus: "τ = F · r · sin θ  |  τ = I · α",
    spek: [
      { k: "F", label: "Gaya dorong (F)", sat: "N", min: 5, max: 100, awal: 30, step: 5, ket: "Besar gaya yang diaplikasikan pada tuas/batang." },
      { k: "r", label: "Panjang lengan momen (r)", sat: "m", min: 0.2, max: 2.0, awal: 1.0, step: 0.1, ket: "Jarak dari titik poros putar ke titik kerja gaya." },
      { k: "theta", label: "Sudut gaya terhadap lengan (θ)", sat: "°", min: 0, max: 180, awal: 90, step: 5, ket: "Sudut antara vektor gaya dan batang lengan momen." }
    ],
    materi: `
      <h2>Apa itu Torsi (Momen Gaya)?</h2>
      <p><b>Torsi (τ)</b> atau momen gaya adalah ukuran kecenderungan suatu gaya untuk menyebabkan benda berotasi mengitari poros atau titik tumpu tertentu. Torsi merupakan analogi gerak rotasi dari konsep gaya pada gerak translasi.</p>
      
      <h3>Faktor Penentu Besaran Torsi</h3>
      <ul>
        <li><b>Besar Gaya (F)</b>: Semakin besar gaya dorong yang diberikan, semakin besar torsi putar yang dihasilkan.</li>
        <li><b>Panjang Lengan Gaya (r)</b>: Jarak dari titik poros engsel ke garis kerja gaya. Semakin panjang lengan momen, torsi akan semakin berlipat ganda.</li>
        <li><b>Sudut Kerja Gaya (θ)</b>: Torsi mencapai nilai maksimum ketika gaya bekerja tegak lurus (θ = 90°, sin 90° = 1). Jika gaya sejajar batang (θ = 0° atau 180°), torsi bernilai nol karena gaya hanya menarik atau mendorong poros tanpa menghasilkan putaran.</li>
      </ul>

      <h3>Rumus Matematika Kunci</h3>
      <div class="rumus-box">τ = F · r · sin θ<small>τ: Momen gaya (N·m), F: Gaya (N), r: Jarak ke poros (m), θ: Sudut kerja gaya.</small></div>
      <div class="rumus-box">d = r · sin θ<small>d: Lengan momen efektif, yaitu jarak tegak lurus terpendek dari poros ke garis aksi gaya.</small></div>
      <div class="rumus-box">Hukum II Newton Rotasi: Στ = I · α<small>I: Momen inersia (kg·m²), α: Percepatan sudut rotasi (rad/s²).</small></div>

      <h3>Konvensi Arah Putaran</h3>
      <p>Berdasarkan aturan tangan kanan:</p>
      <ul>
        <li><b>Torsi Positif (+)</b>: Memutar benda berlawanan arah putaran jarum jam (Counter-Clockwise / CCW).</li>
        <li><b>Torsi Negatif (−)</b>: Memutar benda searah putaran jarum jam (Clockwise / CW).</li>
      </ul>
    `
  },
  momen_inersia: {
    nama: "Momen Inersia & Distribusi Massa",
    deskripsi: "Ukuran kelembaman benda berotasi terhadap porosnya, pengaruh bentuk geometri massa, dan energi kinetik rotasi.",
    rumus: "I = k · M · R²  |  Ek_rot = ½ · I · ω²",
    spek: [
      { k: "M", label: "Massa benda (M)", sat: "kg", min: 0.5, max: 10.0, awal: 2.0, step: 0.5, ket: "Massa total benda berotasi." },
      { k: "R", label: "Jari-jari / ukuran (R)", sat: "m", min: 0.1, max: 1.0, awal: 0.4, step: 0.05, ket: "Jari-jari putar atau jarak distribusi massa dari poros." },
      { k: "k", label: "Faktor geometri bentuk (k)", sat: "", min: 0.4, max: 1.0, awal: 0.5, step: 0.1, ket: "Konstanta inersia: Bola pejal (0.4), Silinder pejal (0.5), Bola berongga (0.67), Cincin silinder (1.0)." }
    ],
    materi: `
      <h2>Memahami Momen Inersia</h2>
      <p><b>Momen Inersia (I)</b> adalah ukuran kelembaman rotasi suatu benda tegar, yaitu ukuran ketahanan atau kemalasan benda untuk mengubah keadaan gerak rotasinya (baik saat sedang diam maupun saat sedang berputar).</p>

      <h3>Ketergantungan pada Persebaran Massa</h3>
      <p>Berbeda dengan massa inersia linier yang bernilai konstan di mana pun massanya diletakkan, momen inersia sangat ditentukan oleh <b>seberapa jauh massa terkonsentrasi dari sumbu rotasi</b> (I ∝ R²):</p>
      <div class="rumus-box">I = Σ m_i · r_i² &ensp;⟹&ensp; I = k · M · R²<small>M: Massa total (kg), R: Jari-jari terluar (m), k: Faktor geometri bentuk benda.</small></div>

      <h3>Nilai Faktor Geometri (k) Benda Simetris</h3>
      <ul>
        <li><b>Bola Pejal</b>: k = 2/5 (0,40) — Massa padat memusat di tengah, inersia paling kecil.</li>
        <li><b>Silinder Pejal / Cakram</b>: k = 1/2 (0,50) — Distribusi massa silinder padat.</li>
        <li><b>Bola Berongga Tipis</b>: k = 2/3 (0,67) — Massa tersebar di kulit bola.</li>
        <li><b>Cincin / Silinder Berongga Tipis</b>: k = 1 (1,00) — Seluruh massa berada di jari-jari terluar R, inersia paling besar.</li>
      </ul>

      <h3>Energi Kinetik Rotasi</h3>
      <div class="rumus-box">Ek_rotasi = ½ · I · ω²<small>ω: Kelajuan sudut benda berputar (rad/s).</small></div>
      <p>Ketika penari es (ice skater) merapatkan lengannya ke tubuh, nilai R mengecil sehingga I turun drastis. Karena momentum sudut L = I·ω kekal, kelajuan sudut putar ω melonjak sangat kencang secara otomatis!</p>
    `
  },
  titik_berat: {
    nama: "Titik Berat & Pusat Massa",
    deskripsi: "Pusat rata-rata tertimbang massa, titik tangkap resultan gaya gravitasi, dan syarat keseimbangan momen gravitasi nol.",
    rumus: "X_pm = Σ(m_i · x_i) / Σm_i  |  Στ_g = 0",
    spek: [
      { k: "m1", label: "Massa beban 1 (m₁)", sat: "kg", min: 1.0, max: 10.0, awal: 2.0, step: 0.5, ket: "Massa beban uji di sebelah kiri poros acuan." },
      { k: "x1", label: "Posisi beban 1 (x₁)", sat: "m", min: -2.0, max: 0.0, awal: -1.2, step: 0.1, ket: "Koordinat posisi beban pertama di batang acuan." },
      { k: "m2", label: "Massa beban 2 (m₂)", sat: "kg", min: 1.0, max: 10.0, awal: 4.0, step: 0.5, ket: "Massa beban uji di sebelah kanan poros acuan." },
      { k: "x2", label: "Posisi beban 2 (x₂)", sat: "m", min: 0.0, max: 2.0, awal: 1.0, step: 0.1, ket: "Koordinat posisi beban kedua di batang acuan." }
    ],
    materi: `
      <h2>Pusat Massa vs Titik Berat</h2>
      <p><b>Pusat Massa (Center of Mass)</b> adalah titik rata-rata tertimbang dari seluruh sebaran massa dalam suatu benda atau sistem partikel. Sedangkan <b>Titik Berat (Center of Gravity)</b> adalah titik tangkap tunggal dari resultan semua gaya gravitasi yang bekerja pada partikel-partikel benda tersebut.</p>

      <h3>Koordinat Pusat Massa Sistem 1D</h3>
      <div class="rumus-box">X_pm = (m₁ · x₁ + m₂ · x₂) / (m₁ + m₂)<small>X_pm: Posisi koordinat pusat massa (m), m_i: Massa partikel ke-i, x_i: Posisi partikel ke-i.</small></div>

      <h3>Syarat Keseimbangan Torsi Gravitasi Nol</h3>
      <p>Keistimewaan fisis titik berat: Jika benda ditumpu tepat pada titik beratnya, torsi gravitasi total terhadap titik tumpu tersebut sama dengan nol secara presisi:</p>
      <div class="rumus-box">Στ = w₁ · (X_pm − x₁) − w₂ · (x₂ − X_pm) = 0<small>Batang atau papan jungkat-jungkit akan seimbang horisontal sempurna tanpa terguling.</small></div>

      <h3>Kestabilan Benda Tegar</h3>
      <p>Benda tegar akan tetap berdiri stabil selama proyeksi garis vertikal titik beratnya masih memotong bidang dasar tumpuan/pondasi alasnya. Menara Miring Pisa di Italia tidak roboh karena garis titik beratnya masih jatuh di dalam luas pondasi bangunannya.</p>
    `
  },
  dinamika_rotasi: {
    nama: "Dinamika Rotasi & Menggelinding",
    deskripsi: "Perpaduan simultan translasi dan rotasi tanpa slip di bidang miring serta pembagian energi mekanik.",
    rumus: "a = g · sin θ / (1 + k)  |  Ek = ½Mv²(1 + k)",
    spek: [
      { k: "theta", label: "Kemiringan bidang (θ)", sat: "°", min: 10, max: 45, awal: 30, step: 5, ket: "Sudut inklinasi bidang miring terhadap bidang horisontal." },
      { k: "M", label: "Massa benda (M)", sat: "kg", min: 0.5, max: 5.0, awal: 2.0, step: 0.5, ket: "Massa benda silinder atau bola uji." },
      { k: "k", label: "Koefisien inersia benda (k)", sat: "", min: 0.4, max: 1.0, awal: 0.5, step: 0.1, ket: "Faktor bentuk: 0.4 (Bola pejal), 0.5 (Silinder pejal), 1.0 (Cincin berongga)." }
    ],
    materi: `
      <h2>Gerak Menggelinding Murni (Rolling Without Slipping)</h2>
      <p>Gerak menggelinding murni adalah kombinasi simultan dari dua gerakan: <b>gerak translasi</b> pusat massa (meluncur maju) dan <b>gerak rotasi</b> mengitari pusat massa (berputar pada poros).</p>

      <h3>Hubungan Kinematika Tanpa Slip</h3>
      <div class="rumus-box">v_pm = ω · R &ensp;dan&ensp; a_pm = α · R<small>Titik kontak sesaat antara roda dan bidang diam sekejap, sehingga tidak ada gesekan kinetik menggelincir.</small></div>

      <h3>Percepatan Linier di Bidang Miring</h3>
      <p>Gaya gesek statis pada titik kontak menghasilkan torsi putar yang memutar benda. Percepatan linier pusat massa dirumuskan sebagai:</p>
      <div class="rumus-box">a = (g · sin θ) / (1 + k)<small>g: Percepatan gravitasi (~10 m/s²), θ: Sudut kemiringan, k: Faktor inersia geometri.</small></div>
      <p><b>Implikasi Menakjubkan:</b> Percepatan meluncur tidak bergantung pada massa M maupun jari-jari R benda, melainkan <b>semata-mata pada faktor bentuk k</b>! Bola pejal (k = 0,4) selalu menang melawan silinder pejal (k = 0,5) dan cincin (k = 1,0).</p>

      <h3>Kekekalan Energi Mekanik Menggelinding</h3>
      <div class="rumus-box">Ek_total = Ek_translasi + Ek_rotasi = ½ · M · v² · (1 + k)<small>Energi potensial gravitasi m·g·h terkonversi menjadi energi gerak maju dan energi putar roda.</small></div>
    `
  },
  keseimbangan: {
    nama: "Keseimbangan Benda Tegar & Gesekan",
    deskripsi: "Syarat keseimbangan statis sempurna (ΣF = 0 dan Στ = 0) pada sistem tangga bersandar di dinding licin dan lantai kasar.",
    rumus: "ΣF_x = 0  |  ΣF_y = 0  |  Στ_A = 0",
    spek: [
      { k: "theta", label: "Sudut tangga terhadap lantai (θ)", sat: "°", min: 30, max: 75, awal: 53, step: 1, ket: "Sudut kemiringan sandaran tangga terhadap permukaan lantai." },
      { k: "Mt", label: "Massa tangga (M_tangga)", sat: "kg", min: 10, max: 50, awal: 20, step: 5, ket: "Massa batang tangga homogen." },
      { k: "Mo", label: "Massa orang (M_orang)", sat: "kg", min: 0, max: 90, awal: 60, step: 5, ket: "Massa beban orang yang memanjat anak tangga." },
      { k: "pos", label: "Posisi panjat orang (% panjang)", sat: "", min: 0.1, max: 1.0, awal: 0.7, step: 0.05, ket: "Fraksi ketinggian posisi orang dari kaki tangga (0.1 = bawah, 1.0 = ujung atas)." }
    ],
    materi: `
      <h2>Dua Syarat Keseimbangan Statis</h2>
      <p>Suatu benda tegar berada dalam kondisi keseimbangan statis sempurna jika memenuhi dua syarat simultan:</p>
      <ul>
        <li><b>Keseimbangan Translasi</b>: Resultan gaya eksternal bernilai nol (ΣF_x = 0 dan ΣF_y = 0), sehingga benda tidak bertranslasi (a = 0).</li>
        <li><b>Keseimbangan Rotasi</b>: Resultan momen gaya (torsi) terhadap sembarang titik poros bernilai nol (Στ = 0), sehingga benda tidak berputar (α = 0).</li>
      </ul>

      <h3>Kasus Klasik: Tangga Bersandar</h3>
      <p>Misalkan tangga homogen bersandar pada dinding tegak licin (hanya ada gaya normal dinding N_B) dan berpijak di lantai kasar (gaya normal N_A dan gaya gesek statis f_s):</p>
      <div class="rumus-box">ΣF_y = 0 &ensp;⟹&ensp; N_A = W_tangga + W_orang</div>
      <div class="rumus-box">ΣF_x = 0 &ensp;⟹&ensp; f_s = N_B</div>
      <div class="rumus-box">Στ_A = 0 &ensp;⟹&ensp; N_B = [½ · W_t + pos · W_o] / tan θ<small>Poros dihitung terhadap titik kaki tangga di lantai A untuk memudahkan perhitungan.</small></div>

      <h3>Koefisien Gesekan Statis Minimum (μ_min)</h3>
      <p>Agar tangga tidak tergelincir melorot, gaya gesek statis f_s tidak boleh melampaui gaya gesek maksimum f_s_max = μ_s · N_A:</p>
      <div class="rumus-box">μ_min = N_B / N_A<small>Jika orang memanjat semakin tinggi (pos mendekati 1.0) atau sudut tangga terlalu landai (tan θ kecil), nilai μ_min melonjak tinggi dan tangga sangat rawan tergelincir!</small></div>
    `
  }
};

let tgSubAktif = "torsi";
const P_TEGAR = {
  F: 30, r: 1.0, theta: 90,
  M: 2.0, R: 0.4, k: 0.5,
  m1: 2.0, x1: -1.2, m2: 4.0, x2: 1.0,
  Mt: 20, Mo: 60, pos: 0.7
};
let tgWaktu = 0;
let tgSedangPutar = true;
let tgAnimId = null;
let tgLastTs = performance.now();
let tgSudutRotasi = 0;
let tgPosisiGlinding = 0;

function bangunSubBabNavTegar() {
  const navBox = $("#subbabNavTegar");
  if (!navBox) return;

  $$("#subbabNavTegar .subbab-btn").forEach(btn => {
    btn.onclick = () => {
      const sub = btn.dataset.sub;
      if (sub && SUB_BAB_TEGAR[sub]) {
        pilihSubBabTegar(sub);
      }
    };
  });

  const btnReset = $("#resetTegar");
  if (btnReset) {
    btnReset.onclick = () => {
      pilihSubBabTegar(tgSubAktif, true);
    };
  }

  const btnPutar = $("#putarTegar");
  if (btnPutar) {
    btnPutar.onclick = () => {
      if (tgSedangPutar) {
        stopAnimasiTegar();
      } else {
        mulaiAnimasiTegar();
      }
    };
  }

  const btnResetSim = $("#resetSimTegar");
  if (btnResetSim) {
    btnResetSim.onclick = () => {
      tgWaktu = 0;
      tgSudutRotasi = 0;
      tgPosisiGlinding = 0;
      hitungDanGambarTegar(tgSubAktif);
    };
  }
}

function pilihSubBabTegar(subKey, resetNilai = true) {
  if (!SUB_BAB_TEGAR[subKey]) subKey = "torsi";
  tgSubAktif = subKey;
  const cfg = SUB_BAB_TEGAR[subKey];

  if (window.MindmapFisika && typeof window.MindmapFisika.pilihSubBab === "function") {
    window.MindmapFisika.pilihSubBab("tegar", subKey);
  }

  // Update nav pills
  $$("#subbabNavTegar .subbab-btn").forEach(btn => {
    const cocok = btn.dataset.sub === subKey;
    btn.classList.toggle("aktif", cocok);
    btn.setAttribute("aria-selected", cocok);
  });

  // Update banner mini
  const jEl = $("#sbJudulTegar");
  if (jEl) jEl.textContent = cfg.nama;
  const dEl = $("#sbDeskripsiTegar");
  if (dEl) dEl.textContent = cfg.deskripsi;
  const rEl = $("#sbRumusTegar");
  if (rEl) rEl.textContent = cfg.rumus;

  // Update materi concept panel
  const pKonsep = $("#panelKonsepTegar");
  if (pKonsep) {
    pKonsep.innerHTML = cfg.materi;
  }

  // Bangun slider
  bangunSliderSubTegar(cfg.spek, resetNilai);

  // Update analogi
  updateAnalogiTegar(subKey);

  // Render simulasi kanvas
  hitungDanGambarTegar(subKey);
}

function bangunSliderSubTegar(spek, resetNilai) {
  if (resetNilai) {
    spek.forEach(s => P_TEGAR[s.k] = s.awal);
  } else {
    spek.forEach(s => {
      if (P_TEGAR[s.k] === undefined) P_TEGAR[s.k] = s.awal;
    });
  }

  const sliderBox = $("#sliderTegar");
  if (!sliderBox) return;

  sliderBox.innerHTML = spek.map(s => `
    <div class="param">
      <div class="baris">
        <label for="tg_${s.k}">${s.label}</label>
        <output id="tgo_${s.k}">${fmt(P_TEGAR[s.k], s.step < 1 ? 2 : 0)} ${s.sat}</output>
      </div>
      <input type="range" id="tg_${s.k}" min="${s.min}" max="${s.max}" step="${s.step}" value="${P_TEGAR[s.k]}" aria-describedby="tgd_${s.k}">
      <small id="tgd_${s.k}">${s.ket}</small>
    </div>
  `).join("");

  spek.forEach(s => {
    const inp = $(`#tg_${s.k}`);
    const out = $(`#tgo_${s.k}`);
    if (inp && out) {
      inp.oninput = () => {
        const val = +inp.value;
        P_TEGAR[s.k] = val;
        out.textContent = `${fmt(val, s.step < 1 ? 2 : 0)} ${s.sat}`;
        updateAnalogiTegar(tgSubAktif);
        hitungDanGambarTegar(tgSubAktif);
      };
    }
  });
}

async function updateAnalogiTegar(sub) {
  const el = $("#tegarAnalogi");
  if (!el) return;

  const cfg = SUB_BAB_TEGAR[sub];
  if (!cfg) return;

  // Fallback client-side matching fisika/tegar.py instan
  if (sub === "torsi") {
    const F = +P_TEGAR.F || 30, r = +P_TEGAR.r || 1.0, th = +P_TEGAR.theta || 90;
    const sinTh = Math.sin(th * Math.PI / 180);
    const tau = F * r * sinTh;
    el.innerHTML = `<strong>Torsi &amp; Momen Gaya:</strong><br>Dengan gaya dorong <strong>F = ${F.toFixed(1)} N</strong> pada lengan <strong>r = ${r.toFixed(2)} m</strong> bersudut <strong>${th}°</strong>, momen gaya terukur <strong>τ = ${tau.toFixed(2)} N·m</strong>.<br><em>Analogi:</em> Seperti posisi gagang pintu di tepi terluar daun pintu agar tarikan terasa enteng.`;
  } else if (sub === "momen_inersia") {
    const M = +P_TEGAR.M || 2, R = +P_TEGAR.R || 0.4, k = +P_TEGAR.k || 0.5;
    const I = k * M * (R ** 2);
    el.innerHTML = `<strong>Momen Inersia:</strong><br>Benda bermassa <strong>${M.toFixed(1)} kg</strong> dengan jari-jari <strong>${R.toFixed(2)} m</strong> memiliki kelembaman rotasi <strong>I = ${I.toFixed(3)} kg·m²</strong>.<br><em>Analogi:</em> Peselancar es merapatkan tangan ke tubuh untuk memperkecil inersia agar putarannya melesat cepat.`;
  } else if (sub === "titik_berat") {
    const m1 = +P_TEGAR.m1 || 2, x1 = +P_TEGAR.x1 || -1.2, m2 = +P_TEGAR.m2 || 4, x2 = +P_TEGAR.x2 || 1;
    const Xpm = (m1 * x1 + m2 * x2) / (m1 + m2 || 1);
    el.innerHTML = `<strong>Pusat Massa &amp; Titik Berat:</strong><br>Dua sistem beban memiliki titik berat seimbang di <strong>X_pm = ${Xpm.toFixed(3)} meter</strong> (Στ = 0).<br><em>Analogi:</em> Mainan burung keseimbangan yang paruhnya berdiri stabil di ujung jari.`;
  } else if (sub === "dinamika_rotasi") {
    const th = +P_TEGAR.theta || 30, k = +P_TEGAR.k || 0.5;
    const a = (10 * Math.sin(th * Math.PI / 180)) / (1 + k);
    el.innerHTML = `<strong>Dinamika Menggelinding:</strong><br>Di bidang miring <strong>${th}°</strong>, percepatan linier benda adalah <strong>a = ${a.toFixed(2)} m/s²</strong>.<br><em>Analogi:</em> Bola pejal meluncur lebih cepat dibanding cincin pipa berongga karena inersianya lebih hemat.`;
  } else if (sub === "keseimbangan") {
    const th = +P_TEGAR.theta || 53, Mt = +P_TEGAR.Mt || 20, Mo = +P_TEGAR.Mo || 60, pos = +P_TEGAR.pos || 0.7;
    const tanTh = Math.tan(th * Math.PI / 180) || 0.01;
    const Wt = Mt * 10, Wo = Mo * 10, Wtot = Wt + Wo;
    const NB = (0.5 * Wt + pos * Wo) / tanTh;
    const muMin = NB / Wtot;
    el.innerHTML = `<strong>Keseimbangan Tangga:</strong><br>Gaya normal lantai <strong>${Wtot.toFixed(1)} N</strong>, dorongan dinding <strong>${NB.toFixed(1)} N</strong>, dan koefisien gesek minimum lantai <strong>μ_min = ${muMin.toFixed(3)}</strong>.<br><em>Analogi:</em> Tangga semakin rawan tergelincir ketika orang memanjat makin tinggi ke puncak.`;
  }

  // Sinkronisasi server Python didebounce agar tidak lagging
  clearTimeout(updateAnalogiTegar._timer);
  updateAnalogiTegar._timer = setTimeout(async () => {
    const params = new URLSearchParams();
    cfg.spek.forEach(s => {
      params.set(s.k, P_TEGAR[s.k] ?? s.awal);
    });
    try {
      const res = await fetch(`/api/tegar/${sub}/analogi?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        if (data.html) el.innerHTML = data.html;
      }
    } catch (e) {}
  }, 250);
}

function mulaiAnimasiTegar() {
  if (tgSedangPutar) return;
  tgSedangPutar = true;
  tgLastTs = performance.now();
  const btn = $("#putarTegar");
  if (btn) btn.textContent = "Jeda Putaran";
  const st = $("#statusTegarSim");
  if (st) st.textContent = "Simulasi Dinamis Berjalan";
  tgAnimId = requestAnimationFrame(loopAnimasiTegar);
}

function stopAnimasiTegar() {
  if (tgAnimId) {
    cancelAnimationFrame(tgAnimId);
    tgAnimId = null;
  }
  tgSedangPutar = false;
  const btn = $("#putarTegar");
  if (btn) btn.textContent = "Mulai Putaran";
  const st = $("#statusTegarSim");
  if (st) st.textContent = "Simulasi Dijeda";
}

function loopAnimasiTegar(ts) {
  if (!tgSedangPutar) return;
  const dt = Math.min((ts - tgLastTs) / 1000, 0.1);
  tgLastTs = ts;
  tgWaktu += dt;

  hitungDanGambarTegar(tgSubAktif, dt);
  tgAnimId = requestAnimationFrame(loopAnimasiTegar);
}

function hitungDanGambarTegar(sub, dt = 0.016) {
  const canvas = $("#cTegar");
  if (!canvas) return;
  const r = window.devicePixelRatio || 1;
  const w = (canvas.parentElement ? canvas.parentElement.clientWidth : 0) || 560;
  const h = canvas.clientHeight || 340;
  const tw = Math.round(w * r);
  const th = Math.round(h * r);
  if (canvas.width !== tw || canvas.height !== th) {
    canvas.width = tw;
    canvas.height = th;
  }
  const ctx = canvas.getContext("2d");
  ctx.setTransform(r, 0, 0, r, 0, 0);
  const isLight = document.documentElement.getAttribute("data-tema") === "light";

  ctx.clearRect(0, 0, w, h);

  if (sub === "torsi") {
    gambarSimulasiTorsi(ctx, w, h, isLight, dt);
  } else if (sub === "momen_inersia") {
    gambarSimulasiMomenInersia(ctx, w, h, isLight, dt);
  } else if (sub === "titik_berat") {
    gambarSimulasiTitikBerat(ctx, w, h, isLight, dt);
  } else if (sub === "dinamika_rotasi") {
    gambarSimulasiDinamikaRotasi(ctx, w, h, isLight, dt);
  } else if (sub === "keseimbangan") {
    gambarSimulasiKeseimbangan(ctx, w, h, isLight, dt);
  }
}

/* 1. VISUALISASI TORSI & LENGAN MOMEN GAYA */
function gambarSimulasiTorsi(ctx, w, h, isLight, dt) {
  const isSmall = w < 480;
  const F = +P_TEGAR.F || 30;
  const r = +P_TEGAR.r || 1.0;
  const theta = +P_TEGAR.theta || 90;
  const rad = theta * Math.PI / 180;
  const sinTh = Math.sin(rad);
  const cosTh = Math.cos(rad);
  const tau = F * r * sinTh;
  const Fperp = F * sinTh;
  const Fpar = F * cosTh;

  const pivX = isSmall ? Math.max(48, w * 0.17) : 120;
  const pivY = isSmall ? h * 0.66 : Math.min(180, h * 0.54);
  const maxBar = isSmall ? Math.max(90, w * 0.44) : 220;
  const barLen = Math.min(maxBar, (r / 2.0) * maxBar);

  // Gambar Dinding / Penopang Engsel
  ctx.fillStyle = isLight ? "#94a3b8" : "#334155";
  ctx.fillRect(pivX - 32, pivY - 60, 24, 120);
  ctx.strokeStyle = isLight ? "#64748b" : "#475569";
  ctx.lineWidth = 1.5;
  for (let y = pivY - 50; y <= pivY + 50; y += 15) {
    ctx.beginPath();
    ctx.moveTo(pivX - 32, y);
    ctx.lineTo(pivX - 44, y + 10);
    ctx.stroke();
  }

  // Batang Tuas Horisontal
  ctx.fillStyle = isLight ? "#e2e8f0" : "#1e293b";
  ctx.strokeStyle = isLight ? "#475569" : "#94a3b8";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(pivX - 6, pivY - 8, barLen + 12, 16, 6);
  ctx.fill();
  ctx.stroke();

  // Skala metrik pada batang tuas
  ctx.fillStyle = isLight ? "#64748b" : "#94a3b8";
  ctx.font = "9px ui-monospace, monospace";
  ctx.textAlign = "center";
  const stepR = 0.5;
  for (let mark = 0.5; mark <= r + 0.01; mark += stepR) {
    const mx = pivX + (mark / r) * barLen;
    ctx.beginPath();
    ctx.moveTo(mx, pivY - 6);
    ctx.lineTo(mx, pivY + 6);
    ctx.strokeStyle = isLight ? "#64748b" : "#94a3b8";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillText(`${mark.toFixed(1)}m`, mx, pivY + 18);
  }

  // Poros Lingkaran Engsel (Pivot Hinge)
  ctx.fillStyle = isLight ? "#3b82f6" : "#60a5fa";
  ctx.beginPath();
  ctx.arc(pivX, pivY, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = isLight ? "#1d4ed8" : "#93c5fd";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = isLight ? "#ffffff" : "#0f172a";
  ctx.beginPath();
  ctx.arc(pivX, pivY, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillText("Engsel (O)", pivX, pivY - 18);

  // Titik Kerja Gaya pada ujung lengan r
  const fx = pivX + barLen;
  const fy = pivY;
  ctx.fillStyle = "#e11d48";
  ctx.beginPath();
  ctx.arc(fx, fy, 5, 0, Math.PI * 2);
  ctx.fill();

  // Vektor Gaya F
  const fScale = isSmall ? Math.min(62, F * 0.72) : Math.min(100, F * 1.1);
  const endFx = fx + fScale * cosTh;
  const endFy = fy - fScale * sinTh;

  // Garis putus-putus komponen F_perp dan F_paralel
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = isLight ? "#10b981" : "#34d399";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(fx, fy);
  ctx.lineTo(fx, fy - fScale * sinTh);
  ctx.stroke();

  ctx.strokeStyle = isLight ? "#06b6d4" : "#22d3ee";
  ctx.beginPath();
  ctx.moveTo(fx, fy - fScale * sinTh);
  ctx.lineTo(endFx, endFy);
  ctx.stroke();
  ctx.setLineDash([]);

  // Panah Utama Vektor Gaya F
  ctx.strokeStyle = "#e11d48";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(fx, fy);
  ctx.lineTo(endFx, endFy);
  ctx.stroke();

  // Ujung Panah F
  const fAngle = Math.atan2(endFy - fy, endFx - fx);
  ctx.fillStyle = "#e11d48";
  ctx.beginPath();
  ctx.moveTo(endFx, endFy);
  ctx.lineTo(endFx - 12 * Math.cos(fAngle - Math.PI / 6), endFy - 12 * Math.sin(fAngle - Math.PI / 6));
  ctx.lineTo(endFx - 12 * Math.cos(fAngle + Math.PI / 6), endFy - 12 * Math.sin(fAngle + Math.PI / 6));
  ctx.closePath();
  ctx.fill();

  ctx.font = (isSmall ? "bold 10.5px" : "bold 12px") + " Inter, sans-serif";
  ctx.fillStyle = "#e11d48";
  const lblFx = Math.min(w - 58, endFx + 10);
  const lblFy = Math.max(16, endFy - 4);
  ctx.fillText(`F = ${F} N`, lblFx, lblFy);

  // Busur sudut Theta
  ctx.strokeStyle = isLight ? "#6366f1" : "#a5b4fc";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(fx, fy, isSmall ? 20 : 28, 0, -rad, true);
  ctx.stroke();
  ctx.font = (isSmall ? "10px" : "11px") + " Inter, sans-serif";
  ctx.fillStyle = isLight ? "#4338ca" : "#c7d2fe";
  ctx.fillText(`θ = ${theta}°`, Math.min(w - 48, fx + (isSmall ? 24 : 36)), fy - 10);

  // Indikator Torsi Melengkung (Rotasi Animasi)
  if (tau > 0.05) {
    tgSudutRotasi += (tau / 40) * dt;
    ctx.strokeStyle = isLight ? "rgba(99, 102, 241, 0.85)" : "rgba(165, 180, 252, 0.85)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(pivX, pivY, isSmall ? 26 : 36, -tgSudutRotasi, -tgSudutRotasi - 1.2, true);
    ctx.stroke();
  }

  // HUD Informasi Pengukuran
  const hudW = isSmall ? Math.min(182, w - 20) : 195;
  const hudH = isSmall ? 96 : 118;
  const hudX = w - hudW - (isSmall ? 10 : 15);
  const hudY = isSmall ? 10 : 25;
  ctx.fillStyle = isLight ? "rgba(255,255,255,0.92)" : "rgba(15,23,42,0.92)";
  ctx.strokeStyle = isLight ? "#cbd5e1" : "#334155";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(hudX, hudY, hudW, hudH, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.font = (isSmall ? "bold 9px" : "bold 10px") + " Inter, sans-serif";
  ctx.fillStyle = isLight ? "#64748b" : "#94a3b8";
  ctx.fillText("HASIL PENGUKURAN TORSI", hudX + 10, hudY + (isSmall ? 16 : 20), hudW - 18);

  ctx.font = (isSmall ? "bold 14px" : "bold 17px") + " Inter, sans-serif";
  ctx.fillStyle = isLight ? "#4f46e5" : "#818cf8";
  ctx.fillText(`τ = ${tau.toFixed(2)} N·m`, hudX + 10, hudY + (isSmall ? 36 : 44), hudW - 18);

  ctx.font = (isSmall ? "10px" : "11px") + " Inter, sans-serif";
  ctx.fillStyle = isLight ? "#334155" : "#cbd5e1";
  ctx.fillText(`F⊥ = ${(Fperp).toFixed(1)} N (Gaya Efektif)`, hudX + 10, hudY + (isSmall ? 54 : 66), hudW - 18);
  ctx.fillText(`Lengan r = ${r.toFixed(2)} m`, hudX + 10, hudY + (isSmall ? 70 : 84), hudW - 18);
  ctx.fillText(`Arah: ${tau >= 0 ? "CCW (+)" : "CW (−)"}`, hudX + 10, hudY + (isSmall ? 85 : 102), hudW - 18);
}

/* 2. VISUALISASI MOMEN INERSIA & DISTRIBUSI MASSA */
function gambarSimulasiMomenInersia(ctx, w, h, isLight, dt) {
  const M = +P_TEGAR.M || 2.0;
  const R = +P_TEGAR.R || 0.4;
  const k = +P_TEGAR.k || 0.5;
  const I = k * M * (R ** 2);

  const cx = w / 2 - 50;
  const cy = h / 2 + 10;
  const rPx = Math.max(30, Math.min(105, R * 110));

  // Putaran roda inersia
  const omega = 8 / (I + 0.5);
  tgSudutRotasi += omega * dt;

  // Garis sumbu putar (Poros Vertikal)
  ctx.strokeStyle = isLight ? "#94a3b8" : "#475569";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(cx, cy - 130);
  ctx.lineTo(cx, cy + 130);
  ctx.stroke();
  ctx.setLineDash([]);

  // Rendering berdasarkan geometri k
  ctx.save();
  ctx.translate(cx, cy);

  if (k <= 0.45) {
    // Bola Pejal (k = 0.4)
    const grad = ctx.createRadialGradient(-rPx * 0.3, -rPx * 0.3, rPx * 0.1, 0, 0, rPx);
    grad.addColorStop(0, isLight ? "#93c5fd" : "#60a5fa");
    grad.addColorStop(0.7, isLight ? "#2563eb" : "#1d4ed8");
    grad.addColorStop(1, isLight ? "#1e3a8a" : "#0f172a");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, rPx, 0, Math.PI * 2);
    ctx.fill();

    // Garis lintang berputar
    ctx.rotate(tgSudutRotasi);
    ctx.strokeStyle = "rgba(255,255,255,0.4)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, rPx, rPx * 0.35, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 0, rPx * 0.35, rPx, 0, 0, Math.PI * 2);
    ctx.stroke();
  } else if (k <= 0.6) {
    // Silinder Pejal / Cakram (k = 0.5)
    ctx.fillStyle = isLight ? "#cbd5e1" : "#334155";
    ctx.strokeStyle = isLight ? "#64748b" : "#94a3b8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, rPx, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.rotate(tgSudutRotasi);
    ctx.strokeStyle = isLight ? "#475569" : "#cbd5e1";
    ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(rPx * Math.cos(a), rPx * Math.sin(a));
      ctx.stroke();
    }
  } else if (k <= 0.8) {
    // Bola Berongga (k = 0.67)
    ctx.strokeStyle = isLight ? "#4f46e5" : "#818cf8";
    ctx.lineWidth = 4;
    ctx.fillStyle = isLight ? "rgba(99,102,241,0.08)" : "rgba(129,140,248,0.12)";
    ctx.beginPath();
    ctx.arc(0, 0, rPx, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.rotate(tgSudutRotasi);
    ctx.strokeStyle = isLight ? "#818cf8" : "#c7d2fe";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.ellipse(0, 0, rPx * 0.95, rPx * 0.4, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  } else {
    // Cincin / Silinder Berongga Tipis (k = 1.0)
    ctx.strokeStyle = isLight ? "#e11d48" : "#fb7185";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(0, 0, rPx, 0, Math.PI * 2);
    ctx.stroke();

    ctx.rotate(tgSudutRotasi);
    ctx.fillStyle = isLight ? "#be123c" : "#fda4af";
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.beginPath();
      ctx.arc(rPx * Math.cos(a), rPx * Math.sin(a), 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Poros Tengah
  ctx.fillStyle = "#f59e0b";
  ctx.beginPath();
  ctx.arc(0, 0, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Indikator Jari-jari R
  ctx.strokeStyle = isLight ? "#2563eb" : "#60a5fa";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + rPx, cy);
  ctx.stroke();
  ctx.font = "bold 10px Inter, sans-serif";
  ctx.fillStyle = isLight ? "#2563eb" : "#60a5fa";
  ctx.textAlign = "center";
  ctx.fillText(`R = ${R.toFixed(2)}m`, cx + rPx / 2, cy - 8);

  // HUD Informasi
  let namaBentuk = "Silinder Pejal (k=0.5)";
  if (k <= 0.45) namaBentuk = "Bola Pejal (k=0.4)";
  else if (k > 0.8) namaBentuk = "Cincin Tipis (k=1.0)";
  else if (k > 0.6) namaBentuk = "Bola Berongga (k=0.67)";

  const hudX = w - 215, hudY = 25;
  ctx.fillStyle = isLight ? "rgba(255,255,255,0.92)" : "rgba(15,23,42,0.92)";
  ctx.strokeStyle = isLight ? "#cbd5e1" : "#334155";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(hudX, hudY, 200, 120, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.font = "bold 10px Inter, sans-serif";
  ctx.fillStyle = isLight ? "#64748b" : "#94a3b8";
  ctx.fillText("KELEBAMAN ROTASI (INERSIA)", hudX + 12, hudY + 20);

  ctx.font = "bold 17px Inter, sans-serif";
  ctx.fillStyle = isLight ? "#4f46e5" : "#818cf8";
  ctx.fillText(`I = ${I.toFixed(3)} kg·m²`, hudX + 12, hudY + 44);

  ctx.font = "11px Inter, sans-serif";
  ctx.fillStyle = isLight ? "#334155" : "#cbd5e1";
  ctx.fillText(`${namaBentuk}`, hudX + 12, hudY + 66);
  ctx.fillText(`Massa: ${M.toFixed(1)} kg | R: ${R.toFixed(2)} m`, hudX + 12, hudY + 84);
  const EkRot = 0.5 * I * 100; // pada omega = 10 rad/s
  ctx.fillText(`Ek_rot: ${EkRot.toFixed(2)} J (ω = 10 rad/s)`, hudX + 12, hudY + 102);
}

/* 3. VISUALISASI TITIK BERAT & PUSAT MASSA */
function gambarSimulasiTitikBerat(ctx, w, h, isLight, dt) {
  const m1 = +P_TEGAR.m1 || 2.0;
  const x1 = +P_TEGAR.x1 || -1.2;
  const m2 = +P_TEGAR.m2 || 4.0;
  const x2 = +P_TEGAR.x2 || 1.0;
  const mTot = m1 + m2;
  const Xpm = (m1 * x1 + m2 * x2) / (mTot || 1);

  const cx = w / 2 - 40;
  const cy = 185;
  const scale = 70; // 1 meter = 70 piksel

  // Batang Penggaris Acuan
  const barL = 2.4 * scale;
  ctx.fillStyle = isLight ? "#e2e8f0" : "#1e293b";
  ctx.strokeStyle = isLight ? "#64748b" : "#94a3b8";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(cx - barL, cy - 8, barL * 2, 16, 4);
  ctx.fill();
  ctx.stroke();

  // Skala mistar
  ctx.fillStyle = isLight ? "#64748b" : "#94a3b8";
  ctx.font = "9px ui-monospace, monospace";
  ctx.textAlign = "center";
  for (let xm = -2.0; xm <= 2.01; xm += 0.5) {
    const px = cx + xm * scale;
    ctx.beginPath();
    ctx.moveTo(px, cy - 8);
    ctx.lineTo(px, cy + (xm === 0 ? 10 : 6));
    ctx.strokeStyle = xm === 0 ? "#e11d48" : (isLight ? "#94a3b8" : "#475569");
    ctx.lineWidth = xm === 0 ? 2 : 1;
    ctx.stroke();
    if (Math.abs(xm) > 0.01) ctx.fillText(`${xm > 0 ? "+" : ""}${xm.toFixed(1)}`, px, cy + 20);
  }
  ctx.fillText("0 (Acuan)", cx, cy + 22);

  // Koordinat Beban 1 & 2
  const px1 = cx + x1 * scale;
  const px2 = cx + x2 * scale;
  const r1 = Math.max(12, Math.min(26, Math.sqrt(m1) * 8));
  const r2 = Math.max(12, Math.min(26, Math.sqrt(m2) * 8));

  // Beban 1 (Kiri)
  ctx.fillStyle = "#6366f1";
  ctx.strokeStyle = "#4338ca";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(px1, cy - 8 - r1, r1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.font = "bold 11px Inter, sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(`${m1}kg`, px1, cy - 4 - r1);

  // Beban 2 (Kanan)
  ctx.fillStyle = "#10b981";
  ctx.strokeStyle = "#047857";
  ctx.beginPath();
  ctx.arc(px2, cy - 8 - r2, r2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.fillText(`${m2}kg`, px2, cy - 4 - r2);

  // Titik Tumpu Segitiga (Fulcrum) tepat di X_pm
  const pxPm = cx + Xpm * scale;
  ctx.fillStyle = isLight ? "#f59e0b" : "#fbbf24";
  ctx.strokeStyle = isLight ? "#b45309" : "#d97706";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pxPm, cy + 8);
  ctx.lineTo(pxPm - 18, cy + 44);
  ctx.lineTo(pxPm + 18, cy + 44);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Simbol Crosshair Titik Berat Z0
  ctx.strokeStyle = "#e11d48";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(pxPm, cy, 7, 0, Math.PI * 2);
  ctx.moveTo(pxPm - 11, cy);
  ctx.lineTo(pxPm + 11, cy);
  ctx.moveTo(pxPm, cy - 11);
  ctx.lineTo(pxPm, cy + 11);
  ctx.stroke();

  ctx.font = "bold 11px Inter, sans-serif";
  ctx.fillStyle = "#e11d48";
  ctx.fillText("Z₀ (Titik Berat)", pxPm, cy - 18);

  // HUD
  const hudX = w - 215, hudY = 25;
  ctx.fillStyle = isLight ? "rgba(255,255,255,0.92)" : "rgba(15,23,42,0.92)";
  ctx.strokeStyle = isLight ? "#cbd5e1" : "#334155";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(hudX, hudY, 200, 118, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.font = "bold 10px Inter, sans-serif";
  ctx.fillStyle = isLight ? "#64748b" : "#94a3b8";
  ctx.fillText("KOORDINAT PUSAT MASSA", hudX + 12, hudY + 20);

  ctx.font = "bold 17px Inter, sans-serif";
  ctx.fillStyle = "#e11d48";
  ctx.fillText(`X_pm = ${Xpm.toFixed(3)} m`, hudX + 12, hudY + 44);

  ctx.font = "11px Inter, sans-serif";
  ctx.fillStyle = isLight ? "#334155" : "#cbd5e1";
  ctx.fillText(`Massa Total = ${mTot.toFixed(1)} kg`, hudX + 12, hudY + 66);
  const tauKiri = m1 * 10 * Math.abs(x1 - Xpm);
  const tauKanan = m2 * 10 * Math.abs(x2 - Xpm);
  ctx.fillText(`τ₁ = ${tauKiri.toFixed(1)} N·m | τ₂ = ${tauKanan.toFixed(1)} N·m`, hudX + 12, hudY + 84);
  ctx.fillText("Status: SEIMBANG STABIL (Στ = 0)", hudX + 12, hudY + 102);
}

/* 4. VISUALISASI DINAMIKA MENGGELINDING */
function gambarSimulasiDinamikaRotasi(ctx, w, h, isLight, dt) {
  const isSmall = w < 480;
  const theta = +P_TEGAR.theta || 30;
  const k = +P_TEGAR.k || 0.5;
  const g = 10;
  const rad = theta * Math.PI / 180;
  const a = (g * Math.sin(rad)) / (1 + k);

  const startX = isSmall ? 26 : 60;
  const startY = isSmall ? h * 0.46 : 85;
  const maxRampH = isSmall ? h - startY - 18 : h - startY - 24;
  const rawLen = isSmall ? Math.min(w * 0.72, 230) : Math.min(w - 240, 320);
  const rampLen = Math.min(rawLen, maxRampH / Math.max(0.2, Math.sin(rad)));
  const endX = startX + rampLen * Math.cos(rad);
  const endY = startY + rampLen * Math.sin(rad);

  // Bidang Miring Segitiga
  ctx.fillStyle = isLight ? "#e2e8f0" : "#1e293b";
  ctx.strokeStyle = isLight ? "#64748b" : "#475569";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(startX, startY);
  ctx.lineTo(endX, endY);
  ctx.lineTo(startX, endY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Indikator Sudut
  ctx.strokeStyle = isLight ? "#3b82f6" : "#60a5fa";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(endX, endY, 35, Math.PI, Math.PI + rad);
  ctx.stroke();
  ctx.font = "bold 11px Inter, sans-serif";
  ctx.fillStyle = isLight ? "#1d4ed8" : "#93c5fd";
  ctx.fillText(`θ = ${theta}°`, endX - 48, endY - 8);

  // Update Posisi Meluncur Menggelinding
  const rWheel = isSmall ? 15 : 22;
  tgPosisiGlinding = (tgPosisiGlinding + a * dt * 14) % Math.max(20, rampLen - rWheel * 2);
  const curDist = tgPosisiGlinding + rWheel;

  // Koordinat Pusat Roda (tegak lurus normal terhadap bidang miring ke arah luar)
  const objX = startX + curDist * Math.cos(rad) + rWheel * Math.sin(rad);
  const objY = startY + curDist * Math.sin(rad) - rWheel * Math.cos(rad);

  // Gambar Roda Menggelinding Tanpa Slip
  ctx.save();
  ctx.translate(objX, objY);
  ctx.rotate(tgPosisiGlinding / rWheel); // Sudut putar sebanding jarak linier tanpa slip!

  ctx.fillStyle = isLight ? "#cbd5e1" : "#334155";
  ctx.strokeStyle = isLight ? "#4f46e5" : "#818cf8";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, rWheel, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Jari-jari Roda
  ctx.strokeStyle = isLight ? "#4338ca" : "#c7d2fe";
  ctx.lineWidth = 1.8;
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(rWheel * Math.cos(ang), rWheel * Math.sin(ang));
    ctx.stroke();
  }
  ctx.restore();

  // HUD
  let namaBenda = "Silinder Pejal (k=0.5)";
  if (k <= 0.45) namaBenda = "Bola Pejal (k=0.4)";
  else if (k > 0.8) namaBenda = "Cincin Tipis (k=1.0)";

  const hudW = isSmall ? Math.min(184, w - 20) : 200;
  const hudH = isSmall ? 96 : 118;
  const hudX = w - hudW - (isSmall ? 10 : 15);
  const hudY = isSmall ? 10 : 25;
  ctx.fillStyle = isLight ? "rgba(255,255,255,0.92)" : "rgba(15,23,42,0.92)";
  ctx.strokeStyle = isLight ? "#cbd5e1" : "#334155";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(hudX, hudY, hudW, hudH, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.font = (isSmall ? "bold 9px" : "bold 10px") + " Inter, sans-serif";
  ctx.fillStyle = isLight ? "#64748b" : "#94a3b8";
  ctx.fillText("DINAMIKA TANPA SLIP", hudX + 10, hudY + (isSmall ? 16 : 20), hudW - 18);

  ctx.font = (isSmall ? "bold 14px" : "bold 17px") + " Inter, sans-serif";
  ctx.fillStyle = isLight ? "#4f46e5" : "#818cf8";
  ctx.fillText(`a = ${a.toFixed(2)} m/s²`, hudX + 10, hudY + (isSmall ? 36 : 44), hudW - 18);

  ctx.font = (isSmall ? "10px" : "11px") + " Inter, sans-serif";
  ctx.fillStyle = isLight ? "#334155" : "#cbd5e1";
  ctx.fillText(namaBenda, hudX + 10, hudY + (isSmall ? 54 : 66), hudW - 18);
  const fTranslasi = (1 / (1 + k)) * 100;
  const fRotasi = (k / (1 + k)) * 100;
  ctx.fillText(`Trans: ${fTranslasi.toFixed(0)}% | Rot: ${fRotasi.toFixed(0)}%`, hudX + 10, hudY + (isSmall ? 70 : 84), hudW - 18);
  ctx.fillText("Syarat: v = ω·R (Murni)", hudX + 10, hudY + (isSmall ? 85 : 102), hudW - 18);
}

/* 5. VISUALISASI KESEIMBANGAN BENDA TEGAR & GESEKAN */
function gambarSimulasiKeseimbangan(ctx, w, h, isLight, dt) {
  const isSmall = w < 480;
  const theta = +P_TEGAR.theta || 53;
  const Mt = +P_TEGAR.Mt || 20;
  const Mo = +P_TEGAR.Mo || 60;
  const pos = +P_TEGAR.pos || 0.7;

  const rad = theta * Math.PI / 180;
  const tanTh = Math.tan(rad) || 0.01;
  const Wt = Mt * 10;
  const Wo = Mo * 10;
  const Wtot = Wt + Wo;
  const NB = (0.5 * Wt + pos * Wo) / tanTh;
  const NA = Wtot;
  const muMin = NB / NA;

  const wallX = isSmall ? Math.max(40, w * 0.14) : 110;
  const floorY = isSmall ? h - 28 : Math.min(270, h - 38);
  const ladderLen = isSmall ? Math.min(h * 0.56, w * 0.44, 155) : Math.min(210, h * 0.68);

  const footX = wallX + ladderLen * Math.cos(rad);
  const topY = floorY - ladderLen * Math.sin(rad);

  // Gambar Dinding Licin Vertikal
  ctx.fillStyle = isLight ? "#94a3b8" : "#334155";
  const wallTop = isSmall ? Math.max(20, topY - 24) : 40;
  ctx.fillRect(wallX - 22, wallTop, 22, floorY - wallTop);
  ctx.strokeStyle = isLight ? "#64748b" : "#475569";
  ctx.lineWidth = 1.5;
  for (let y = wallTop + 10; y < floorY; y += 16) {
    ctx.beginPath();
    ctx.moveTo(wallX - 22, y);
    ctx.lineTo(wallX - 32, y + 10);
    ctx.stroke();
  }

  // Lantai Kasar Horisontal
  ctx.fillStyle = isLight ? "#64748b" : "#1e293b";
  ctx.fillRect(wallX - 30, floorY, w - wallX + 10, 24);
  for (let x = wallX; x < w - 40; x += 18) {
    ctx.beginPath();
    ctx.moveTo(x, floorY + 24);
    ctx.lineTo(x + 10, floorY);
    ctx.stroke();
  }

  // Batang Tangga
  ctx.strokeStyle = isLight ? "#d97706" : "#fbbf24";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(footX, floorY);
  ctx.lineTo(wallX, topY);
  ctx.stroke();

  // Anak Tangga (Rungs)
  ctx.strokeStyle = isLight ? "#b45309" : "#f59e0b";
  ctx.lineWidth = 2;
  const numRungs = 7;
  for (let i = 1; i < numRungs; i++) {
    const f = i / numRungs;
    const rx = footX + (wallX - footX) * f;
    const ry = floorY + (topY - floorY) * f;
    ctx.beginPath();
    ctx.arc(rx, ry, 3, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Orang / Pemanjat
  const manX = footX + (wallX - footX) * pos;
  const manY = floorY + (topY - floorY) * pos;
  ctx.fillStyle = "#3b82f6";
  ctx.beginPath();
  ctx.arc(manX, manY - 14, 8, 0, Math.PI * 2); // Kepala
  ctx.fill();
  ctx.strokeStyle = "#2563eb";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(manX, manY - 6);
  ctx.lineTo(manX, manY + 8); // Badan
  ctx.stroke();

  // Vektor Gaya Normal NA (Ke atas)
  ctx.strokeStyle = "#10b981";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(footX, floorY);
  ctx.lineTo(footX, floorY - 45);
  ctx.stroke();
  ctx.fillText("N_A", footX + 6, floorY - 35);

  // Vektor Gesek fs (Ke kiri menahan kaki tangga)
  ctx.strokeStyle = "#e11d48";
  ctx.beginPath();
  ctx.moveTo(footX, floorY);
  ctx.lineTo(footX - 35, floorY);
  ctx.stroke();
  ctx.fillText("f_s", footX - 45, floorY - 6);

  // Vektor Normal Dinding NB (Ke kanan)
  ctx.strokeStyle = "#3b82f6";
  ctx.beginPath();
  ctx.moveTo(wallX, topY);
  ctx.lineTo(wallX + 40, topY);
  ctx.stroke();
  ctx.fillText("N_B", wallX + 44, topY + 4);

  // HUD
  const isAman = muMin <= 0.45;
  const isRawan = muMin > 0.45 && muMin <= 0.65;
  const statusColor = isAman ? "#10b981" : (isRawan ? "#f59e0b" : "#e11d48");
  const statusText = isAman ? "STABIL & AMAN" : (isRawan ? "RAWAN SLIP" : "BAHAYA TERGELINCIR");

  const hudW = isSmall ? Math.min(176, w - wallX - 20) : 200;
  const hudH = isSmall ? 102 : 126;
  const hudX = w - hudW - (isSmall ? 10 : 15);
  const hudY = isSmall ? 10 : 25;
  ctx.fillStyle = isLight ? "rgba(255,255,255,0.92)" : "rgba(15,23,42,0.92)";
  ctx.strokeStyle = isLight ? "#cbd5e1" : "#334155";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(hudX, hudY, hudW, hudH, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.font = (isSmall ? "bold 9px" : "bold 10px") + " Inter, sans-serif";
  ctx.fillStyle = isLight ? "#64748b" : "#94a3b8";
  ctx.fillText("KESEIMBANGAN STATIS TANGGA", hudX + 10, hudY + (isSmall ? 16 : 20), hudW - 18);

  ctx.font = (isSmall ? "bold 14px" : "bold 17px") + " Inter, sans-serif";
  ctx.fillStyle = statusColor;
  ctx.fillText(`μ_min = ${muMin.toFixed(3)}`, hudX + 10, hudY + (isSmall ? 36 : 44), hudW - 18);

  ctx.font = (isSmall ? "10px" : "11px") + " Inter, sans-serif";
  ctx.fillStyle = isLight ? "#334155" : "#cbd5e1";
  ctx.fillText(`Status: ${statusText}`, hudX + 10, hudY + (isSmall ? 54 : 66), hudW - 18);
  ctx.fillText(`N_A: ${NA.toFixed(0)} N | N_B: ${NB.toFixed(0)} N`, hudX + 10, hudY + (isSmall ? 69 : 84), hudW - 18);
  ctx.fillText(`Pemanjat: ${(pos * 100).toFixed(0)}% tangga`, hudX + 10, hudY + (isSmall ? 83 : 102), hudW - 18);
  ctx.fillText(`Sudut θ: ${theta}°`, hudX + 10, hudY + (isSmall ? 96 : 118), hudW - 18);
}

window.pilihSubBabTegar = pilihSubBabTegar;
window.bangunSubBabNavTegar = bangunSubBabNavTegar;
window.mulaiAnimasiTegar = mulaiAnimasiTegar;
window.stopAnimasiTegar = stopAnimasiTegar;



// ==========================================================================
// INTEGRASI GLOBAL UNTUK LAB TANTANGAN & MISI FISIKA
// ==========================================================================
window.P = P;
window.dP = dP;
window.tP = tP;
window.P_FLUIDA = P_FLUIDA;
window.P_OPTIK = P_OPTIK;
window.P_LISTRIK = P_LISTRIK;
window.P_TEGAR = P_TEGAR;

try {
  Object.defineProperty(window, "subAktif", { get: () => subAktif, configurable: true });
  Object.defineProperty(window, "dSubAktif", { get: () => dSubAktif, configurable: true });
  Object.defineProperty(window, "tSubAktif", { get: () => tSubAktif, configurable: true });
  Object.defineProperty(window, "flSubAktif", { get: () => flSubAktif, configurable: true });
  Object.defineProperty(window, "oSubAktif", { get: () => oSubAktif, configurable: true });
  Object.defineProperty(window, "lSubAktif", { get: () => lSubAktif, configurable: true });
  Object.defineProperty(window, "tgSubAktif", { get: () => tgSubAktif, configurable: true });
  Object.defineProperty(window, "glSubAktif", { get: () => glSubAktif, configurable: true });
} catch (e) {
  console.warn("Gagal binding property subAktif ke window:", e);
}


/* ==========================================================================
   MODUL BAB GELOMBANG & BUNYI (KELAS XI)
   Konsep:
   1. Gelombang Berjalan & Mekanik (y = A sin(ωt ∓ kx), v = λ·f)
   2. Gelombang Stasioner / Berdiri (Ujung Terikat & Bebas, Simpul & Perut)
   3. Resonansi Kolom Bunyi, Dawai & Pipa Organa (Terbuka & Tertutup, Pengaruh Suhu)
   4. Efek Doppler Bunyi (Pergeseran Frekuensi Relatif Sumber & Pendengar)
   5. Intensitas & Taraf Intensitas Akustik (I = P/4πr², TI = 10 log(I/I₀), N Sumber)
   ========================================================================== */

const SUB_BAB_GELOMBANG = {
  berjalan: {
    nama: "Gelombang Berjalan & Mekanik",
    badge: "y = A · sin(ωt ∓ kx)",
    rumus: "v = λ · f | k = 2π/λ | ω = 2πf",
    deskripsi: "Perambatan gangguan osilasi mekanik, simpangan sinusoidal, panjang gelombang, frekuensi, fase getar, dan cepat rambat energi.",
    spek: [
      { k: "A", label: "Amplitudo gelombang (A)", sat: "cm", min: 1.0, max: 20.0, awal: 8.0, step: 0.5, ket: "Simpangan puncak maksimum bukit gelombang." },
      { k: "f", label: "Frekuensi getar (f)", sat: "Hz", min: 0.5, max: 8.0, awal: 2.0, step: 0.25, ket: "Jumlah getaran osilasi lengkap per detik." },
      { k: "lam", label: "Panjang gelombang (λ)", sat: "m", min: 0.5, max: 4.0, awal: 2.0, step: 0.1, ket: "Jarak tempuh satu siklus bukit-lembah gelombang penuh." },
      { k: "arah", label: "Arah rambat (+1: Kanan, -1: Kiri)", sat: "", min: -1, max: 1, awal: 1, step: 2, ket: "+1 = Ke arah kanan (+x), -1 = Ke arah kiri (-x)." }
    ],
    materi: `
      <h2>Gelombang Berjalan &amp; Karakteristik Mekanik</h2>
      <p><strong>Gelombang mekanik</strong> adalah usikan atau getaran yang merambat melalui suatu medium elastis untuk menghantarkan <strong>energi dan momentum</strong> dari satu tempat ke tempat lain tanpa memindahkan partikel medium secara permanen. Partikel medium hanya berosilasi harmonik di sekitar titik kesetimbangannya.</p>

      <div class="info-blok">
        <p><strong>Cepat Rambat Gelombang:</strong><br>
        Laju perpindahan bentuk gelombang memenuhi hubungan fundamental:<br>
        <code>v = λ · f = λ / T</code><br>
        dengan <strong>v</strong> adalah kelajuan rambat (m/s), <strong>λ</strong> adalah panjang gelombang (m), <strong>f</strong> frekuensi (Hz), dan <strong>T</strong> periode getar (s).</p>
      </div>

      <h3>Persamaan Simpangan Gelombang Berjalan</h3>
      <p>Bentuk gelombang sinusoidal yang merambat sepanjang sumbu X dinyatakan oleh:</p>
      <div class="rumus-blok">
        y(x, t) = ± A · sin(ωt ∓ kx + φ₀)
      </div>
      <p>Keterangan variabel:</p>
      <ul>
        <li><strong>A</strong>: Amplitudo (simpangan terjauh dari titik setimbang, m).</li>
        <li><strong>ω = 2πf = 2π / T</strong>: Kecepatan sudut osilasi (rad/s).</li>
        <li><strong>k = 2π / λ</strong>: Bilangan gelombang (rad/m).</li>
        <li><strong>Tanda arah:</strong> Tanda minus (<code>−kx</code>) jika gelombang merambat ke kanan (arah sumbu X positif); tanda plus (<code>+kx</code>) jika merambat ke kiri.</li>
      </ul>

      <h3>Sudut Fase, Fase, dan Beda Fase</h3>
      <ul>
        <li><strong>Sudut Fase (θ):</strong> <code>θ = (ωt ∓ kx) rad</code>.</li>
        <li><strong>Fase (φ):</strong> <code>φ = θ / (2π) = (t/T ∓ x/λ)</code>.</li>
        <li><strong>Beda Fase (Δφ) antara dua titik berjarak Δx:</strong><br>
          <code>Δφ = Δx / λ</code><br>
          Dua titik dikatakan <strong>sefase</strong> bila Δφ = 0, 1, 2, ... dan <strong>berlawanan fase</strong> bila Δφ = ½, 1½, 2½, ...</li>
      </ul>

      <h3>Kecepatan dan Percepatan Osilasi Partikel</h3>
      <p>Kecepatan gerak osilasi partikel medium pada posisi x dan waktu t adalah turunan pertama simpangan terhadap waktu:</p>
      <div class="rumus-blok">
        v_y = dy/dt = ω·A · cos(ωt ∓ kx) &nbsp;⇒&nbsp; v_maks = ω · A
      </div>
      <p>Sedangkan percepatan gerak partikel medium adalah turunan keduanya:</p>
      <div class="rumus-blok">
        a_y = d²y/dt² = −ω²·A · sin(ωt ∓ kx) = −ω² · y &nbsp;⇒&nbsp; a_maks = ω² · A
      </div>
    `
  },
  stasioner: {
    nama: "Gelombang Stasioner / Berdiri",
    badge: "Simpul & Perut",
    rumus: "y_terikat = 2A sin(kx) cos(ωt) | y_bebas = 2A cos(kx) sin(ωt)",
    deskripsi: "Interferensi superposisi dua gelombang koheren berlawanan arah pada ujung terikat dan ujung bebas dawai.",
    spek: [
      { k: "A", label: "Amplitudo gelombang datang (A)", sat: "cm", min: 1.0, max: 15.0, awal: 5.0, step: 0.5, ket: "Amplitudo masing-masing gelombang datang dan pantul." },
      { k: "n", label: "Harmonik ke- (n segmen loop)", sat: "", min: 1, max: 5, awal: 2, step: 1, ket: "Banyaknya loop gelombang yang terbentuk di dawai." },
      { k: "L", label: "Panjang bentang tali (L)", sat: "m", min: 1.0, max: 5.0, awal: 3.0, step: 0.25, ket: "Panjang total dawai dari sumber penggetar ke ujung pantul." },
      { k: "ujung", label: "Ujung pemantul (0: Terikat, 1: Bebas)", sat: "", min: 0, max: 1, awal: 0, step: 1, ket: "0 = Ujung Terikat (Simpul di ujung), 1 = Ujung Bebas (Perut di ujung)." }
    ],
    materi: `
      <h2>Gelombang Stasioner (Standing Wave)</h2>
      <p><strong>Gelombang stasioner</strong> (juga disebut gelombang berdiri atau gelombang diam) terbentuk ketika dua gelombang sinusoidal yang memiliki <strong>amplitudo dan frekuensi yang sama (koheren)</strong> merambat dalam arah berlawanan di sepanjang medium yang sama, kemudian saling berinterferensi.</p>

      <div class="info-blok">
        <p><strong>Simpul &amp; Perut Gelombang:</strong><br>
        Berbeda dengan gelombang berjalan di mana semua titik memiliki amplitudo yang sama, pada gelombang stasioner amplitudo tiap titik berbeda-beda:<br>
        &bull; <strong>Simpul (Node):</strong> Titik yang selalu diam tanpa simpangan (amplitudo = 0).<br>
        &bull; <strong>Perut (Antinode):</strong> Titik dengan osilasi maksimum (amplitudo = 2A).</p>
      </div>

      <h3>1. Gelombang Stasioner Ujung Terikat</h3>
      <p>Pada ujung terikat, gelombang pantul mengalami pembalikan fase sebesar 180° (Δφ = ½). Akibatnya, pada ujung pantul (x = 0) selalu terbentuk <strong>Simpul</strong>.</p>
      <div class="rumus-blok">
        y = 2A · sin(kx) · cos(ωt) &nbsp;⇒&nbsp; Amplitudo stasioner: A_s = 2A · |sin(kx)|
      </div>
      <ul>
        <li><strong>Letak Simpul dari ujung pantul:</strong><br>
          <code>x_s = (n − 1) · (λ / 2)</code> &nbsp;(untuk n = 1, 2, 3... yaitu di 0, ½λ, λ, ³/₂λ, ...)</li>
        <li><strong>Letak Perut dari ujung pantul:</strong><br>
          <code>x_p = (2n − 1) · (λ / 4)</code> &nbsp;(untuk n = 1, 2, 3... yaitu di ¼λ, ¾λ, ⁵/₄λ, ...)</li>
      </ul>

      <h3>2. Gelombang Stasioner Ujung Bebas</h3>
      <p>Pada ujung bebas, gelombang pantul tidak mengalami pembalikan fase (Δφ = 0). Pada ujung pemantul bebas (x = 0) selalu terbentuk <strong>Perut</strong>.</p>
      <div class="rumus-blok">
        y = 2A · cos(kx) · sin(ωt) &nbsp;⇒&nbsp; Amplitudo stasioner: A_s = 2A · |cos(kx)|
      </div>
      <ul>
        <li><strong>Letak Perut dari ujung bebas:</strong> <code>x_p = (n − 1) · (λ / 2)</code></li>
        <li><strong>Letak Simpul dari ujung bebas:</strong> <code>x_s = (2n − 1) · (λ / 4)</code></li>
      </ul>

      <div class="info-blok">
        <p><strong>Kaidah Jarak:</strong><br>
        &bull; Jarak antara dua simpul berurutan = <strong>½ λ</strong>.<br>
        &bull; Jarak antara dua perut berurutan = <strong>½ λ</strong>.<br>
        &bull; Jarak antara simpul ke perut terdekat = <strong>¼ λ</strong>.</p>
      </div>
    `
  },
  resonansi: {
    nama: "Resonansi Pipa Organa & Dawai",
    badge: "f_n Kolom Bunyi",
    rumus: "f_n = (n+1)v/(2L) | (2n+1)v/(4L)",
    deskripsi: "Pembentukan nada dasar dan nada atas harmonik pada dawai, pipa organa terbuka, dan pipa organa tertutup beserta pengaruh suhu udara.",
    spek: [
      { k: "tipe", label: "Jenis instrumen (0: Dawai, 1: Pipa Terbuka, 2: Pipa Tertutup)", sat: "", min: 0, max: 2, awal: 1, step: 1, ket: "0 = Dawai, 1 = Pipa Organa Terbuka, 2 = Pipa Organa Tertutup." },
      { k: "n", label: "Orde nada (0: Dasar, 1: Atas 1, 2: Atas 2, 3: Atas 3)", sat: "", min: 0, max: 3, awal: 0, step: 1, ket: "0 = Nada Dasar (Harmonik 1), 1 = Nada Atas ke-1, 2 = Nada Atas ke-2." },
      { k: "L", label: "Panjang kolom instrumen (L)", sat: "m", min: 0.2, max: 2.5, awal: 1.0, step: 0.05, ket: "Panjang tabung resonator udara atau panjang senar dawai." },
      { k: "T", label: "Suhu udara lingkungan (T)", sat: "°C", min: -10, max: 45, awal: 25, step: 1, ket: "Suhu mempengaruhi kelajuan rambat bunyi v = 331 + 0,6T m/s." }
    ],
    materi: `
      <h2>Resonansi Akustik Kolom Bunyi &amp; Dawai</h2>
      <p><strong>Resonansi</strong> adalah fenomena fisis di mana suatu sistem ikut berosilasi dengan amplitudo maksimum saat frekuensi sumber getaran luar tepat sama dengan frekuensi alami sistem tersebut. Pada alat musik tiup dan gesek/petik, resonansi menentukan tangga nada harmonik.</p>

      <h3>1. Dawai / Senar (Hukum Mersenne &amp; Melde)</h3>
      <p>Cepat rambat gelombang transversal pada dawai bergantung pada tegangan tali (F) dan massa per satuan panjang (μ = m/L):</p>
      <div class="rumus-blok">
        v = √(F / μ) &nbsp;⇒&nbsp; f_n = (n + 1) · v / (2L) &nbsp; (n = 0, 1, 2, 3...)
      </div>
      <p>Perbandingan frekuensi harmonik dawai: <code>f₀ : f₁ : f₂ : f₃ = 1 : 2 : 3 : 4 : ...</code> (semua bilangan bulat asli).</p>

      <h3>2. Pipa Organa Terbuka (Kedua Ujung Terbuka)</h3>
      <p>Kedua ujung tabung yang terbuka berhubungan langsung dengan atmosfer bebas sehingga partikel udara bebas berosilasi membentuk <strong>Perut</strong> di kedua ujungnya.</p>
      <div class="rumus-blok">
        f_n = (n + 1) · v / (2L) &nbsp; (n = 0, 1, 2, 3...)
      </div>
      <p>Perbandingan frekuensi nada pipa terbuka: <code>f₀ : f₁ : f₂ : f₃ = 1 : 2 : 3 : 4 : ...</code></p>

      <h3>3. Pipa Organa Tertutup (Satu Ujung Tertutup)</h3>
      <p>Ujung yang tertutup rapat memaksa partikel udara diam sehingga terbentuk <strong>Simpul</strong> di ujung tertutup dan <strong>Perut</strong> di ujung terbuka.</p>
      <div class="rumus-blok">
        f_n = (2n + 1) · v / (4L) &nbsp; (n = 0, 1, 2, 3...)
      </div>
      <p>Perbandingan frekuensi nada pipa tertutup: <code>f₀ : f₁ : f₂ : f₃ = 1 : 3 : 5 : 7 : ...</code> (<strong>hanya harmonik ganjil</strong>).</p>

      <div class="info-blok">
        <p><strong>Pengaruh Suhu Udara:</strong><br>
        Kelajuan bunyi di udara bertambah seiring naiknya suhu karena molekul udara bergerak lebih lincah mentransfer tumbukan akustik:<br>
        <code>v(T) ≈ 331 + 0,6 · T (m/s)</code><br>
        Pada suhu 25°C, laju bunyi terukur <code>v ≈ 346 m/s</code>.</p>
      </div>
    `
  },
  doppler: {
    nama: "Efek Doppler Bunyi",
    badge: "f_p = f_s · (v ± v_p) / (v ∓ v_s)",
    rumus: "f_p = f_s · (v ± v_p) / (v ∓ v_s)",
    deskripsi: "Pergeseran frekuensi bunyi teramati akibat gerak relatif antara sumber pemancar dan pendengar pengamat.",
    spek: [
      { k: "vs", label: "Kelajuan sumber bunyi (v_s)", sat: "m/s", min: 0, max: 60, awal: 20, step: 2, ket: "Kelajuan gerak sumber bunyi (misal mobil sirene)." },
      { k: "vp", label: "Kelajuan pendengar (v_p)", sat: "m/s", min: 0, max: 30, awal: 0, step: 1, ket: "Kelajuan gerak pendengar pengamat." },
      { k: "fs", label: "Frekuensi asli sirene (f_s)", sat: "Hz", min: 200, max: 1200, awal: 600, step: 25, ket: "Frekuensi getar asli sirene dalam keadaan diam." },
      { k: "mode", label: "Arah gerak (0: Saling Dekat, 1: Jauh, 2: Kejar)", sat: "", min: 0, max: 2, awal: 0, step: 1, ket: "0 = Saling Mendekat, 1 = Saling Menjauh, 2 = Sumber Mengejar Pendengar." }
    ],
    materi: `
      <h2>Efek Doppler pada Gelombang Bunyi</h2>
      <p><strong>Efek Doppler</strong> (ditemukan oleh Christian Doppler pada tahun 1842) adalah perubahan frekuensi bunyi yang terdengar oleh pengamat akibat adanya gerak relatif antara sumber bunyi dan pengamat tersebut.</p>

      <div class="info-blok">
        <p><strong>Mekanisme Fisis Penumpukan Muka Gelombang:</strong><br>
        &bull; <strong>Saat sumber bergerak mendekati pendengar:</strong> Setiap muka gelombang baru dipancarkan dari posisi yang lebih maju, sehingga jarak antar-muka gelombang di depan sumber termampatkan (panjang gelombang efektif memendek λ' &lt; λ). Akibatnya, telinga menerima gelombang lebih rapat per satuan waktu, sehingga nada terdengar <strong>lebih tinggi (melengking)</strong>.<br>
        &bull; <strong>Saat sumber bergerak menjauhi pendengar:</strong> Muka gelombang di belakang meregang (λ' &gt; λ), sehingga frekuensi yang diterima telinga berkurang dan nada terdengar <strong>lebih rendah (ngebass)</strong>.</p>
      </div>

      <h3>Persamaan Umum Efek Doppler</h3>
      <div class="rumus-blok">
        f_p = f_s · [ (v ± v_p) / (v ∓ v_s) ]
      </div>
      <p>dengan aturan tanda perjanjian:</p>
      <ul>
        <li><strong>v</strong>: Kelajuan gelombang bunyi di udara (~340 m/s).</li>
        <li><strong>v_p (Pendengar):</strong>
          <ul>
            <li>Bertanda <strong>(+) Positif</strong> jika pendengar <em>mendekati</em> sumber bunyi.</li>
            <li>Bertanda <strong>(−) Negatif</strong> jika pendengar <em>menjauhi</em> sumber bunyi.</li>
          </ul>
        </li>
        <li><strong>v_s (Sumber):</strong>
          <ul>
            <li>Bertanda <strong>(−) Negatif</strong> pada penyebut jika sumber <em>mendekati</em> pendengar (penyebut mengecil ⇒ f_p membesar).</li>
            <li>Bertanda <strong>(+) Positif</strong> pada penyebut jika sumber <em>menjauhi</em> pendengar.</li>
          </ul>
        </li>
      </ul>

      <h3>Aplikasi Nyata Efek Doppler</h3>
      <ul>
        <li><strong>Radar Kecepatan Polisi (Doppler Gun):</strong> Mengukur kecepatan kendaraan bermotor dengan mendeteksi pergeseran frekuensi gelombang mikro yang dipantulkan.</li>
        <li><strong>Ultrasonografi Medis (USG Doppler):</strong> Memetakan kecepatan dan arah aliran sel darah merah di dalam pembuluh darah dan jantung janin.</li>
        <li><strong>Astronomi (Redshift &amp; Blueshift):</strong> Membuktikan bahwa alam semesta sedang mengembang karena galaksi-galaksi jauh mengalami pergeseran merah (menjauhi bumi).</li>
      </ul>
    `
  },
  intensitas: {
    nama: "Intensitas & Taraf Intensitas",
    badge: "TI = 10 · log(I / I₀) dB",
    rumus: "I = P / (4πr²) | TI = 10 log(I/I₀) dB",
    deskripsi: "Penyebaran daya akustik bola (hukum kuadrat terbalik), taraf intensitas desibel (dB), dan interferensi N sumber bunyi serempak.",
    spek: [
      { k: "P", label: "Daya akustik sumber (P)", sat: "W", min: 0.01, max: 50.0, awal: 2.0, step: 0.1, ket: "Total energi mekanik akustik yang dipancarkan sumber per sekon." },
      { k: "r", label: "Jarak pengamat ke sumber (r)", sat: "m", min: 1.0, max: 50.0, awal: 5.0, step: 0.5, ket: "Jarak radius pengamat dari titik pusat sumber suara." },
      { k: "N", label: "Jumlah sumber identik (N)", sat: "buah", min: 1, max: 100, awal: 1, step: 1, ket: "Banyaknya sumber suara serupa yang dibunyikan serentak." }
    ],
    materi: `
      <h2>Intensitas dan Taraf Intensitas Bunyi</h2>
      <p><strong>Intensitas bunyi (I)</strong> adalah daya akustik yang dipancarkan oleh sumber suara per satuan luas bidang yang tegak lurus terhadap arah rambat gelombang.</p>

      <div class="rumus-blok">
        I = P / A = P / (4π · r²) &nbsp; (Watt/m²)
      </div>
      <p>Karena bunyi memancar menyebar ke segala arah membentuk bola muka gelombang isotropik, intensitas bunyi berkurang secara berbanding terbalik dengan kuadrat jarak (<em>Inverse Square Law</em>):</p>
      <div class="rumus-blok">
        I₁ / I₂ = (r₂ / r₁)²
      </div>

      <h3>Taraf Intensitas Bunyi (Decibel Scale — dB)</h3>
      <p>Telinga manusia tidak merespons kenyaringan bunyi secara linier, melainkan secara <strong>logaritmik</strong>. Oleh karena itu, diperkenalkan besaran <strong>Taraf Intensitas (TI)</strong> dengan satuan desibel (dB):</p>
      <div class="rumus-blok">
        TI = 10 · log₁₀(I / I₀) dB
      </div>
      <ul>
        <li><strong>I₀ = 10⁻¹² W/m²</strong>: Intensitas ambang pendengaran manusia pada frekuensi 1.000 Hz (setara dengan 0 dB).</li>
        <li><strong>Ambang rasa sakit:</strong> Sekitar 120–130 dB (I = 1 W/m²), di mana suara dapat menyebabkan rasa sakit fisik dan kerusakan permanen pada koklea telinga.</li>
      </ul>

      <h3>1. Perubahan Jarak Pengamat</h3>
      <p>Jika jarak pengamat bergeser dari r₁ ke r₂, taraf intensitas berubah menurut:</p>
      <div class="rumus-blok">
        TI₂ = TI₁ − 20 · log₁₀(r₂ / r₁)
      </div>
      <p>Artinya: Setiap jarak dari sumber bertambah <strong>10 kali lipat</strong>, taraf intensitas akan <strong>turun sebesar 20 dB</strong>.</p>

      <h3>2. Gabungan N Sumber Bunyi Identik</h3>
      <p>Bila terdapat N sumber bunyi identik yang dibunyikan secara bersamaan di tempat yang sama:</p>
      <div class="rumus-blok">
        TI_total = TI₁ + 10 · log₁₀(N)
      </div>
      <p>Contoh: Jika 1 mesin mengeluarkan suara 70 dB, maka 100 mesin sejenis yang beroperasi serempak menghasilkan suara <code>70 + 10 log(100) = 70 + 20 = 90 dB</code>.</p>
    `
  }
};

let P_GELOMBANG = {};
let glSubAktif = "berjalan";
let glAnimId = null;
let glSedangPutar = true;
let glWaktu = 0;
let glKec = 1.0;

function bangunSubBabNavGelombang() {
  const wadah = $("#subbabNavGelombang");
  if (!wadah) return;

  $$("#subbabNavGelombang .subbab-btn").forEach(btn => {
    btn.onclick = () => {
      const sub = btn.dataset.sub;
      if (sub && SUB_BAB_GELOMBANG[sub]) {
        pilihSubBabGelombang(sub);
      }
    };
  });

  const btnReset = $("#resetGelombang");
  if (btnReset) {
    btnReset.onclick = () => {
      pilihSubBabGelombang(glSubAktif, true);
    };
  }

  const btnPutar = $("#putarGelombang");
  if (btnPutar) {
    btnPutar.onclick = () => {
      if (glSedangPutar) {
        stopAnimasiGelombang();
      } else {
        mulaiAnimasiGelombang();
      }
    };
  }

  const btnResetSim = $("#resetSimGelombang");
  if (btnResetSim) {
    btnResetSim.onclick = () => {
      glWaktu = 0;
      hitungDanGambarGelombang(glSubAktif);
    };
  }

  const selKec = $("#kecGelombang");
  if (selKec) {
    selKec.onchange = () => {
      glKec = parseFloat(selKec.value) || 1.0;
    };
  }
}

function pilihSubBabGelombang(subKey, resetNilai = true) {
  if (!SUB_BAB_GELOMBANG[subKey]) subKey = "berjalan";
  glSubAktif = subKey;
  const cfg = SUB_BAB_GELOMBANG[subKey];

  if (window.MindmapFisika && typeof window.MindmapFisika.pilihSubBab === "function") {
    window.MindmapFisika.pilihSubBab("gelombang", subKey);
  }

  // Update nav pills
  $$("#subbabNavGelombang .subbab-btn").forEach(btn => {
    const cocok = btn.dataset.sub === subKey;
    btn.classList.toggle("aktif", cocok);
    btn.setAttribute("aria-selected", cocok);
  });

  // Update banner mini
  const jEl = $("#sbJudulGelombang");
  if (jEl) jEl.textContent = cfg.nama;
  const dEl = $("#sbDeskripsiGelombang");
  if (dEl) dEl.textContent = cfg.deskripsi;
  const rEl = $("#sbRumusGelombang");
  if (rEl) rEl.textContent = cfg.rumus;

  // Update materi concept panel
  const pKonsep = $("#panelKonsepGelombang");
  if (pKonsep) {
    pKonsep.innerHTML = cfg.materi;
  }

  // Bangun slider parameter
  bangunSliderSubGelombang(cfg.spek, resetNilai);

  // Update analogi
  updateAnalogiGelombang(subKey);

  // Render simulasi kanvas
  hitungDanGambarGelombang(subKey);
}

function bangunSliderSubGelombang(spek, resetNilai) {
  const wadah = $("#sliderGelombang");
  if (!wadah) return;
  wadah.innerHTML = "";

  spek.forEach(s => {
    if (resetNilai || P_GELOMBANG[s.k] === undefined) {
      P_GELOMBANG[s.k] = s.awal;
    }

    const item = document.createElement("div");
    item.className = "slider-item";
    item.style.marginBottom = "14px";

    const labelRow = document.createElement("div");
    labelRow.style.display = "flex";
    labelRow.style.justifyContent = "space-between";
    labelRow.style.fontSize = "13px";
    labelRow.style.marginBottom = "4px";

    const lbl = document.createElement("label");
    lbl.textContent = s.label;
    lbl.style.color = "var(--teks-1)";
    lbl.style.fontWeight = "500";

    const valTxt = document.createElement("span");
    valTxt.id = `val_gl_${s.k}`;
    valTxt.textContent = `${P_GELOMBANG[s.k]} ${s.sat}`.trim();
    valTxt.style.color = "var(--accent)";
    valTxt.style.fontWeight = "bold";

    labelRow.appendChild(lbl);
    labelRow.appendChild(valTxt);

    const input = document.createElement("input");
    input.type = "range";
    input.min = s.min;
    input.max = s.max;
    input.step = s.step;
    input.value = P_GELOMBANG[s.k];
    input.style.width = "100%";

    input.oninput = () => {
      const v = parseFloat(input.value);
      P_GELOMBANG[s.k] = v;
      valTxt.textContent = `${v} ${s.sat}`.trim();
      updateAnalogiGelombang(glSubAktif);
      hitungDanGambarGelombang(glSubAktif);
    };

    item.appendChild(labelRow);
    item.appendChild(input);

    if (s.ket) {
      const ket = document.createElement("div");
      ket.textContent = s.ket;
      ket.style.fontSize = "11px";
      ket.style.color = "var(--teks-2)";
      ket.style.marginTop = "2px";
      item.appendChild(ket);
    }

    wadah.appendChild(item);
  });
}

async function updateAnalogiGelombang(sub) {
  const el = $("#gelombangAnalogi");
  if (!el) return;

  const cfg = SUB_BAB_GELOMBANG[sub];
  if (!cfg) return;

  // Fallback client-side instan tanpa freeze
  if (sub === "berjalan") {
    const A = +P_GELOMBANG.A || 8.0, f = +P_GELOMBANG.f || 2.0, lam = +P_GELOMBANG.lam || 2.0, arah = +P_GELOMBANG.arah || 1;
    const v = lam * f;
    const omega = 2 * Math.PI * f;
    const k = 2 * Math.PI / lam;
    const arahTxt = arah >= 0 ? "ke arah kanan (X+)" : "ke arah kiri (X−)";
    el.innerHTML = `<strong>Karakteristik Gelombang Berjalan:</strong><br>Gelombang merambat ${arahTxt} dengan amplitudo <strong>A = ${A.toFixed(1)} cm</strong>, frekuensi <strong>f = ${f.toFixed(1)} Hz</strong>, dan panjang gelombang <strong>λ = ${lam.toFixed(2)} m</strong>.<br>Cepat rambat energi gelombang terukur <strong>v = ${v.toFixed(2)} m/s</strong> (ω = ${omega.toFixed(1)} rad/s, k = ${k.toFixed(2)} rad/m).<br><em>Analogi:</em> Seperti riak gelombang air tenang saat dilempari batu; bentuk gelombang menjalar maju mentransfer energi, sedangkan partikel air hanya terombang-ambing di tempat.`;
  } else if (sub === "stasioner") {
    const A = +P_GELOMBANG.A || 5.0, n = Math.round(+P_GELOMBANG.n || 2), L = +P_GELOMBANG.L || 3.0, ujung = +P_GELOMBANG.ujung || 0;
    const isBebas = ujung >= 0.5;
    const lam = isBebas ? (4 * L) / (2 * n - 1) : (2 * L) / n;
    const tipeUjung = isBebas ? "Ujung Bebas" : "Ujung Terikat";
    el.innerHTML = `<strong>Superposisi Gelombang Stasioner (${tipeUjung}):</strong><br>Pada dawai sepanjang <strong>L = ${L.toFixed(2)} m</strong> terbentuk pola berdiri harmonik ke-<strong>${n}</strong> dengan panjang gelombang <strong>λ = ${lam.toFixed(2)} m</strong>.<br>Amplitudo osilasi puncak di titik perut mencapai <strong>2A = ${(2 * A).toFixed(1)} cm</strong>, sedangkan titik simpul tidak bergetar sama sekali.<br><em>Analogi:</em> Senar gitar yang dipetik menghasilkan nada harmonik alami saat jari menyentuh tepat pada titik simpul gelombang tanpa meredam suaranya.`;
  } else if (sub === "resonansi") {
    const tipe = Math.round(+P_GELOMBANG.tipe || 1), n = Math.round(+P_GELOMBANG.n || 0), L = +P_GELOMBANG.L || 1.0, T = +P_GELOMBANG.T || 25;
    const v = tipe === 0 ? 240.0 : (331.0 + 0.6 * T);
    const fn = tipe === 2 ? ((2 * n + 1) * v / (4 * L)) : ((n + 1) * v / (2 * L));
    const namaTipe = tipe === 0 ? "Dawai" : (tipe === 1 ? "Pipa Organa Terbuka" : "Pipa Organa Tertutup");
    el.innerHTML = `<strong>Resonansi Akustik Kolom Bunyi (${namaTipe}):</strong><br>Pada suhu <strong>T = ${T}°C</strong> (laju bunyi v = ${v.toFixed(1)} m/s) dengan panjang instrumen <strong>L = ${L.toFixed(2)} m</strong>, frekuensi resonansi terukur adalah <strong>f_${n} = ${fn.toFixed(1)} Hz</strong>.<br><em>Analogi:</em> Seperti meniup bibir botol kaca berisi air. Mengisi lebih banyak air memperpendek kolom udara L sehingga frekuensi nada botol semakin tinggi melengking.`;
  } else if (sub === "doppler") {
    const vs = +P_GELOMBANG.vs || 20, vp = +P_GELOMBANG.vp || 0, fs = +P_GELOMBANG.fs || 600, mode = Math.round(+P_GELOMBANG.mode || 0);
    const v = 340.0;
    let v_eff_p = v, v_eff_s = v;
    if (mode === 0) { v_eff_p = v + vp; v_eff_s = v - vs; }
    else if (mode === 1) { v_eff_p = v - vp; v_eff_s = v + vs; }
    else { v_eff_p = v - vp; v_eff_s = v - vs; }
    if (v_eff_s <= 0) v_eff_s = 1.0;
    const fp = fs * (v_eff_p / v_eff_s);
    el.innerHTML = `<strong>Efek Doppler Frekuensi Bunyi:</strong><br>Sumber bunyi (f_s = ${fs} Hz, v_s = ${vs} m/s) memancarkan sirene ke arah pengamat (v_p = ${vp} m/s). Frekuensi yang didengar adalah <strong>f_p = ${fp.toFixed(1)} Hz</strong> (selisih ${(fp - fs).toFixed(1)} Hz).<br><em>Analogi:</em> Sirine ambulans terdengar melengking tinggi saat melaju mendekati kita karena muka gelombang tertekan rapat, lalu seketika terdengar ngebass berat setelah melewati kita.`;
  } else if (sub === "intensitas") {
    const P = +P_GELOMBANG.P || 2.0, r = +P_GELOMBANG.r || 5.0, N = Math.max(1, Math.round(+P_GELOMBANG.N || 1));
    const luas = 4 * Math.PI * (r ** 2);
    const I1 = P / luas;
    const Itot = I1 * N;
    const TI = 10 * Math.log10(Math.max(1e-15, Itot / 1e-12));
    el.innerHTML = `<strong>Intensitas &amp; Taraf Intensitas (${N} Sumber Bunyi):</strong><br>Daya akustik <strong>P = ${P.toFixed(2)} W</strong> pada jarak <strong>r = ${r.toFixed(1)} m</strong> menghasilkan intensitas total <strong>I = ${Itot.toExponential(3)} W/m²</strong> dan Taraf Intensitas <strong>TI = ${TI.toFixed(1)} dB</strong>.<br><em>Analogi:</em> Menambah 10 sumber motor yang menyala bersamaan hanya menambah taraf kebisingan sebesar 10 dB karena respons sensasi pendengaran manusia bersifat logaritmik.`;
  }

  // Panggil server Python didebounce agar tidak memicu freeze
  clearTimeout(updateAnalogiGelombang._timer);
  updateAnalogiGelombang._timer = setTimeout(async () => {
    const params = new URLSearchParams();
    cfg.spek.forEach(s => {
      params.set(s.k, P_GELOMBANG[s.k] ?? s.awal);
    });
    try {
      const res = await fetch(`/api/gelombang/${sub}/analogi?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        if (data.html) el.innerHTML = data.html;
      }
    } catch (e) {}
  }, 250);
}

function mulaiAnimasiGelombang() {
  if (glSedangPutar) return;
  glSedangPutar = true;
  const btn = $("#putarGelombang");
  if (btn) btn.textContent = "Jeda animasi";
  const st = $("#statusGelombangSim");
  if (st) st.textContent = "Simulasi Berjalan";
  cancelAnimationFrame(glAnimId);
  glAnimId = requestAnimationFrame(loopAnimasiGelombang);
}

function stopAnimasiGelombang() {
  glSedangPutar = false;
  cancelAnimationFrame(glAnimId);
  glAnimId = null;
  const btn = $("#putarGelombang");
  if (btn) btn.textContent = "Putar animasi";
  const st = $("#statusGelombangSim");
  if (st) st.textContent = "Simulasi Dijeda";
}

function loopAnimasiGelombang(ts) {
  if (!glSedangPutar) return;
  const dt = 0.016 * glKec;
  glWaktu += dt;

  hitungDanGambarGelombang(glSubAktif, dt);
  glAnimId = requestAnimationFrame(loopAnimasiGelombang);
}

function hitungDanGambarGelombang(sub, dt = 0.016) {
  const canvas = $("#cGelombangJalan");
  if (!canvas) return;

  const r = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 600;
  const h = canvas.clientHeight || 260;

  if (canvas.width !== Math.round(w * r) || canvas.height !== Math.round(h * r)) {
    canvas.width = Math.round(w * r);
    canvas.height = Math.round(h * r);
  }

  const ctx = canvas.getContext("2d");
  ctx.setTransform(r, 0, 0, r, 0, 0);

  const isLight = document.documentElement.getAttribute("data-tema") === "light";
  ctx.clearRect(0, 0, w, h);

  // Background grid halus
  ctx.strokeStyle = isLight ? "rgba(0,0,0,0.05)" : "rgba(255,255,255,0.04)";
  ctx.lineWidth = 1;
  const gridStep = 30;
  for (let x = 0; x < w; x += gridStep) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += gridStep) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Dispatch simulasi sub-bab
  switch (sub) {
    case "berjalan":
      gambarSimulasiGelombangBerjalan(ctx, w, h, isLight, dt);
      break;
    case "stasioner":
      gambarSimulasiGelombangStasioner(ctx, w, h, isLight, dt);
      break;
    case "resonansi":
      gambarSimulasiResonansi(ctx, w, h, isLight, dt);
      break;
    case "doppler":
      gambarSimulasiDoppler(ctx, w, h, isLight, dt);
      break;
    case "intensitas":
      gambarSimulasiIntensitas(ctx, w, h, isLight, dt);
      break;
  }

  // Update kanvas grafik
  gambarGrafikGelombang(sub, isLight);
}


/* 1. VISUALISASI DUNIA NYATA: GELOMBANG BERJALAN */
function gambarSimulasiGelombangBerjalan(ctx, w, h, isLight, dt) {
  const isSmall = w < 480;
  const A_cm = +P_GELOMBANG.A || 8.0;
  const f = +P_GELOMBANG.f || 2.0;
  const lam_m = +P_GELOMBANG.lam || 2.0;
  const arah = +P_GELOMBANG.arah || 1;

  const cy = isSmall ? h * 0.62 : h * 0.54;
  const padX = isSmall ? 28 : 40;
  const usableW = w - padX * 2;

  // Skala visual: panjang tali merepresentasikan 3 meter
  const skalaX = usableW / 3.0; // piksel per meter
  const skalaY = (h * (isSmall ? 0.23 : 0.32)) / 20.0; // piksel per cm amplitudo
  const ampPix = A_cm * skalaY;
  const lamPix = lam_m * skalaX;
  const omega = 2 * Math.PI * f;
  const k = (2 * Math.PI) / lamPix;

  // Garis sumbu netral
  ctx.strokeStyle = isLight ? "rgba(0,0,0,0.18)" : "rgba(255,255,255,0.15)";
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(padX, cy);
  ctx.lineTo(padX + usableW, cy);
  ctx.stroke();
  ctx.setLineDash([]);

  // Penggetar / Piston di ujung kiri
  const pistonX = padX - 18;
  const pistonDisp = ampPix * Math.sin(omega * glWaktu);
  ctx.fillStyle = isLight ? "#64748b" : "#475569";
  ctx.fillRect(pistonX - 8, cy + pistonDisp - 18, 16, 36);
  ctx.fillStyle = isLight ? "#0284c7" : "#38bdf8";
  ctx.beginPath();
  ctx.arc(pistonX + 8, cy + pistonDisp, 6, 0, Math.PI * 2);
  ctx.fill();

  // Jalur Gelombang Tali Sinusoidal
  ctx.beginPath();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = isLight ? "#0891b2" : "#22d3ee";
  for (let px = 0; px <= usableW; px += 2) {
    const xDist = arah >= 0 ? px : (usableW - px);
    const fase = omega * glWaktu - (arah >= 0 ? 1 : -1) * (k * px);
    const yDisp = ampPix * Math.sin(fase);
    const scrX = padX + px;
    const scrY = cy - yDisp;
    if (px === 0) ctx.moveTo(scrX, scrY);
    else ctx.lineTo(scrX, scrY);
  }
  ctx.stroke();

  // Partikel-partikel medium yang berosilasi transversal
  const numPartikel = 18;
  for (let i = 0; i <= numPartikel; i++) {
    const frac = i / numPartikel;
    const px = frac * usableW;
    const fase = omega * glWaktu - (arah >= 0 ? 1 : -1) * (k * px);
    const yDisp = ampPix * Math.sin(fase);
    const vy = ampPix * omega * Math.cos(fase); // kecepatan partikel
    const scrX = padX + px;
    const scrY = cy - yDisp;

    // Manik partikel
    ctx.beginPath();
    ctx.arc(scrX, scrY, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = isLight ? "#0e7490" : "#67e8f9";
    ctx.fill();
    ctx.strokeStyle = isLight ? "#ffffff" : "#0f172a";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Vektor kecepatan osilasi partikel v_y (panah tegak lurus)
    if (i % 2 === 0) {
      const arrowLen = Math.min(22, Math.max(-22, vy * 0.15));
      ctx.beginPath();
      ctx.moveTo(scrX, scrY);
      ctx.lineTo(scrX, scrY - arrowLen);
      ctx.strokeStyle = vy >= 0 ? "#10b981" : "#f43f5e";
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
  }

  // Penanda Panjang Gelombang λ (Puncak ke Puncak - di bawah kurva agar tidak tertutup HUD atas)
  const puncak1X = padX + (isSmall ? 18 : 50);
  const puncak2X = Math.min(padX + usableW - 10, puncak1X + lamPix);
  if (puncak2X - puncak1X > 24) {
    const dimY = Math.min(h - 18, cy + ampPix + (isSmall ? 14 : 20));
    ctx.strokeStyle = isLight ? "#f59e0b" : "#fbbf24";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(puncak1X, dimY);
    ctx.lineTo(puncak2X, dimY);
    ctx.stroke();

    // Ticks
    ctx.beginPath();
    ctx.moveTo(puncak1X, dimY - 4); ctx.lineTo(puncak1X, dimY + 4);
    ctx.moveTo(puncak2X, dimY - 4); ctx.lineTo(puncak2X, dimY + 4);
    ctx.stroke();

    ctx.fillStyle = isLight ? "#b45309" : "#fef08a";
    ctx.font = (isSmall ? "bold 10px" : "bold 11px") + " Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`λ = ${lam_m.toFixed(2)} m`, (puncak1X + puncak2X) * 0.5, dimY + 12);
  }

  // HUD Informasi Dinamis
  const hudW = isSmall ? Math.min(186, w - 20) : 200;
  const hudH = isSmall ? 56 : 68;
  const hudX = w - hudW - (isSmall ? 10 : 16);
  const hudY = isSmall ? 8 : 14;
  ctx.fillStyle = isLight ? "rgba(255, 255, 255, 0.92)" : "rgba(15, 23, 42, 0.85)";
  ctx.strokeStyle = isLight ? "#cbd5e1" : "#334155";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(hudX, hudY, hudW, hudH, 8);
  ctx.fill();
  ctx.stroke();

  const v_ms = lam_m * f;
  ctx.fillStyle = isLight ? "#0891b2" : "#22d3ee";
  ctx.font = (isSmall ? "bold 11px" : "bold 13px") + " Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("GELOMBANG BERJALAN", hudX + 10, hudY + (isSmall ? 17 : 20), hudW - 18);

  ctx.fillStyle = isLight ? "#334155" : "#cbd5e1";
  ctx.font = (isSmall ? "10px" : "11px") + " Inter, sans-serif";
  ctx.fillText(`Laju (v): ${v_ms.toFixed(2)} m/s`, hudX + 10, hudY + (isSmall ? 33 : 38), hudW - 18);
  ctx.fillText(`Frekuensi (f): ${f.toFixed(2)} Hz`, hudX + 10, hudY + (isSmall ? 48 : 54), hudW - 18);
}


/* 2. VISUALISASI DUNIA NYATA: GELOMBANG STASIONER */
function gambarSimulasiGelombangStasioner(ctx, w, h, isLight, dt) {
  const A_cm = +P_GELOMBANG.A || 5.0;
  const n = Math.max(1, Math.round(+P_GELOMBANG.n || 2));
  const L_m = +P_GELOMBANG.L || 3.0;
  const ujung = +P_GELOMBANG.ujung || 0;
  const isBebas = ujung >= 0.5;

  const cy = h * 0.5;
  const padX = 50;
  const usableW = w - padX * 2;

  const ampPix = (A_cm * 2) * ((h * 0.36) / 30.0);
  const omega = 2 * Math.PI * 1.5; // osilasi visual 1.5 Hz
  const cosT = Math.cos(omega * glWaktu);
  const sinT = Math.sin(omega * glWaktu);

  // Ujung Kiri: Penggetar Osilator
  ctx.fillStyle = isLight ? "#64748b" : "#475569";
  ctx.fillRect(padX - 16, cy - 25, 12, 50);

  // Ujung Kanan: Tumpuan (Dinding Terikat atau Tiang Ujung Bebas)
  const endX = padX + usableW;
  if (!isBebas) {
    // Tembok tebal klem terikat
    ctx.fillStyle = isLight ? "#94a3b8" : "#334155";
    ctx.fillRect(endX + 4, cy - 40, 16, 80);
    // Arsiran tembok
    ctx.strokeStyle = isLight ? "#64748b" : "#64748b";
    ctx.lineWidth = 1.5;
    for (let ay = cy - 35; ay <= cy + 35; ay += 12) {
      ctx.beginPath();
      ctx.moveTo(endX + 20, ay);
      ctx.lineTo(endX + 28, ay + 8);
      ctx.stroke();
    }
    // Titik simpul ujung terikat
    ctx.fillStyle = "#ef4444";
    ctx.beginPath();
    ctx.arc(endX, cy, 6, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Tiang licin dengan cincin ujung bebas
    ctx.strokeStyle = isLight ? "#64748b" : "#94a3b8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(endX, cy - 50);
    ctx.lineTo(endX, cy + 50);
    ctx.stroke();

    // Cincin geser
    const cincinY = cy - ampPix * sinT;
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(endX, cincinY, 7, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Garis Sumbu Netral
  ctx.strokeStyle = isLight ? "rgba(0,0,0,0.15)" : "rgba(255,255,255,0.12)";
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(padX, cy);
  ctx.lineTo(endX, cy);
  ctx.stroke();
  ctx.setLineDash([]);

  // Amplop Gelombang Envelope (Garis batas luar perut simpul)
  ctx.strokeStyle = isLight ? "rgba(14, 165, 233, 0.3)" : "rgba(56, 189, 248, 0.25)";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([3, 3]);
  [-1, 1].forEach(tanda => {
    ctx.beginPath();
    for (let px = 0; px <= usableW; px += 3) {
      const frac = px / usableW;
      let envelopeAmp = 0;
      if (!isBebas) {
        // Ujung terikat: sin(n * pi * (x / L))
        envelopeAmp = ampPix * Math.sin(n * Math.PI * frac);
      } else {
        // Ujung bebas: perut di ujung pantul (x = L)
        envelopeAmp = ampPix * Math.cos((2 * n - 1) * 0.5 * Math.PI * (1 - frac));
      }
      const scrX = padX + px;
      const scrY = cy + tanda * envelopeAmp;
      if (px === 0) ctx.moveTo(scrX, scrY);
      else ctx.lineTo(scrX, scrY);
    }
    ctx.stroke();
  });
  ctx.setLineDash([]);

  // Gelombang Stasioner Aktif Bergetar
  ctx.beginPath();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = isLight ? "#0284c7" : "#38bdf8";
  for (let px = 0; px <= usableW; px += 2) {
    const frac = px / usableW;
    let yDisp = 0;
    if (!isBebas) {
      yDisp = ampPix * Math.sin(n * Math.PI * frac) * cosT;
    } else {
      yDisp = ampPix * Math.cos((2 * n - 1) * 0.5 * Math.PI * (1 - frac)) * sinT;
    }
    const scrX = padX + px;
    const scrY = cy - yDisp;
    if (px === 0) ctx.moveTo(scrX, scrY);
    else ctx.lineTo(scrX, scrY);
  }
  ctx.stroke();

  // Gambar Penanda Simpul (S) dan Perut (P)
  const markerCount = 100;
  for (let m = 0; m <= markerCount; m++) {
    const frac = m / markerCount;
    const px = padX + frac * usableW;
    let sVal = 0;
    if (!isBebas) {
      sVal = Math.sin(n * Math.PI * frac);
    } else {
      sVal = Math.cos((2 * n - 1) * 0.5 * Math.PI * (1 - frac));
    }

    // Deteksi simpul (|sVal| ≈ 0)
    if (Math.abs(sVal) < 0.04 && (m === 0 || m === markerCount || m % 10 === 0)) {
      ctx.beginPath();
      ctx.arc(px, cy, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#ef4444";
      ctx.fill();
    }
  }

  // HUD
  const hudW = 210, hudH = 70;
  const hudX = w - hudW - 16, hudY = 14;
  ctx.fillStyle = isLight ? "rgba(255, 255, 255, 0.9)" : "rgba(15, 23, 42, 0.85)";
  ctx.strokeStyle = isLight ? "#cbd5e1" : "#334155";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(hudX, hudY, hudW, hudH, 8);
  ctx.fill();
  ctx.stroke();

  const lamStas = isBebas ? (4 * L_m) / (2 * n - 1) : (2 * L_m) / n;
  ctx.fillStyle = isLight ? "#0284c7" : "#38bdf8";
  ctx.font = "bold 13px Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`STASIONER (${isBebas ? "BEBAS" : "TERIKAT"})`, hudX + 10, hudY + 20);

  ctx.fillStyle = isLight ? "#334155" : "#cbd5e1";
  ctx.font = "11px Inter, sans-serif";
  ctx.fillText(`Harmonik ke-${n} | Panjang L: ${L_m.toFixed(2)} m`, hudX + 10, hudY + 38);
  ctx.fillText(`Panjang Gelombang λ: ${lamStas.toFixed(2)} m`, hudX + 10, hudY + 54);
}


/* 3. VISUALISASI DUNIA NYATA: RESONANSI PIPA ORGANA / DAWAI */
function gambarSimulasiResonansi(ctx, w, h, isLight, dt) {
  const tipe = Math.round(+P_GELOMBANG.tipe || 1); // 0: dawai, 1: terbuka, 2: tertutup
  const n = Math.round(+P_GELOMBANG.n || 0); // 0: nada dasar
  const L_m = +P_GELOMBANG.L || 1.0;
  const T = +P_GELOMBANG.T || 25;

  const cy = h * 0.5;
  const padX = 60;
  const usableW = w - padX * 2;
  const pipeH = 80;
  const pipeTop = cy - pipeH / 2;
  const pipeBot = cy + pipeH / 2;

  const v_udara = 331.0 + 0.6 * T;
  const v = tipe === 0 ? 240.0 : v_udara;
  const fn = tipe === 2 ? ((2 * n + 1) * v / (4 * L_m)) : ((n + 1) * v / (2 * L_m));

  // Tabung / Dinding Pipa Organa
  ctx.strokeStyle = isLight ? "#475569" : "#94a3b8";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(padX, pipeTop);
  ctx.lineTo(padX + usableW, pipeTop);
  ctx.moveTo(padX, pipeBot);
  ctx.lineTo(padX + usableW, pipeBot);
  ctx.stroke();

  // Ujung Kiri
  if (tipe === 0) {
    // Dawai: klem kiri
    ctx.fillStyle = "#64748b";
    ctx.fillRect(padX - 12, cy - 25, 12, 50);
  } else {
    // Pipa tiup: bibir labium peniup
    ctx.fillStyle = isLight ? "#cbd5e1" : "#334155";
    ctx.beginPath();
    ctx.moveTo(padX - 15, pipeTop - 8);
    ctx.lineTo(padX, pipeTop);
    ctx.lineTo(padX, pipeTop + 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Ujung Kanan
  if (tipe === 2) {
    // Pipa Tertutup: dinding tutup rapat
    ctx.fillStyle = isLight ? "#64748b" : "#475569";
    ctx.fillRect(padX + usableW, pipeTop, 14, pipeH);
  }

  // Visualisasi Partikel Udara Longitudinal (Rapatan & Renggangan)
  const rows = 6;
  const cols = 55;
  const timeOmega = glWaktu * 6.0;

  for (let r = 0; r < rows; r++) {
    const py = pipeTop + 12 + r * ((pipeH - 24) / (rows - 1));
    for (let c = 0; c < cols; c++) {
      const frac = c / cols;
      let simpanganX = 0;

      if (tipe === 0) {
        // Dawai (kedua ujung terikat): simpul simpangan di x=0 dan x=L
        simpanganX = Math.sin((n + 1) * Math.PI * frac) * Math.cos(timeOmega) * 12;
      } else if (tipe === 1) {
        // Pipa organa terbuka: perut simpangan udara di kedua ujung terbuka (x=0 dan x=L)
        simpanganX = Math.cos((n + 1) * Math.PI * frac) * Math.cos(timeOmega) * 12;
      } else {
        // Pipa tertutup: perut di bibir terbuka kiri (x=0), simpul di dinding tutup kanan (x=L)
        simpanganX = Math.cos((2 * n + 1) * 0.5 * Math.PI * frac) * Math.cos(timeOmega) * 12;
      }

      const px = padX + frac * usableW + simpanganX;

      // Densitas lokal (warna rapatan vs renggangan)
      let density = 0.5;
      if (tipe === 2) {
        density = 0.5 + 0.45 * Math.sin((2 * n + 1) * 0.5 * Math.PI * frac) * Math.sin(timeOmega);
      } else if (tipe === 1) {
        density = 0.5 + 0.45 * Math.sin((n + 1) * Math.PI * frac) * Math.sin(timeOmega);
      } else {
        density = 0.5 + 0.45 * Math.cos((n + 1) * Math.PI * frac) * Math.sin(timeOmega);
      }

      ctx.beginPath();
      ctx.arc(px, py, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = isLight
        ? `rgba(8, 145, 178, ${Math.max(0.2, density)})`
        : `rgba(103, 232, 249, ${Math.max(0.25, density)})`;
      ctx.fill();
    }
  }

  // Overlay Kurva Tekanan Akustik Berdiri
  ctx.beginPath();
  ctx.strokeStyle = isLight ? "rgba(225, 29, 72, 0.7)" : "rgba(251, 113, 133, 0.85)";
  ctx.lineWidth = 2.2;
  for (let px = 0; px <= usableW; px += 3) {
    const frac = px / usableW;
    let waveP = 0;
    if (tipe === 2) {
      waveP = Math.sin((2 * n + 1) * 0.5 * Math.PI * frac) * Math.sin(timeOmega);
    } else if (tipe === 1) {
      // Pipa terbuka: simpul tekanan di kedua ujung terbuka (P_gauge = 0)
      waveP = Math.sin((n + 1) * Math.PI * frac) * Math.sin(timeOmega);
    } else {
      // Dawai: gelombang transversal simpul di kedua ujung terikat
      waveP = Math.sin((n + 1) * Math.PI * frac) * Math.sin(timeOmega);
    }
    const scrX = padX + px;
    const scrY = cy - waveP * 28;
    if (px === 0) ctx.moveTo(scrX, scrY);
    else ctx.lineTo(scrX, scrY);
  }
  ctx.stroke();

  // HUD
  const hudW = 210, hudH = 70;
  const hudX = w - hudW - 16, hudY = 14;
  ctx.fillStyle = isLight ? "rgba(255, 255, 255, 0.9)" : "rgba(15, 23, 42, 0.85)";
  ctx.strokeStyle = isLight ? "#cbd5e1" : "#334155";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(hudX, hudY, hudW, hudH, 8);
  ctx.fill();
  ctx.stroke();

  const namaInstrumen = tipe === 0 ? "Dawai" : (tipe === 1 ? "Pipa Terbuka" : "Pipa Tertutup");
  ctx.fillStyle = isLight ? "#0891b2" : "#22d3ee";
  ctx.font = "bold 13px Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`RESONANSI: ${namaInstrumen.toUpperCase()}`, hudX + 10, hudY + 20);

  ctx.fillStyle = isLight ? "#334155" : "#cbd5e1";
  ctx.font = "11px Inter, sans-serif";
  ctx.fillText(`Nada: ${n === 0 ? "Nada Dasar" : `Nada Atas ke-${n}`} (f = ${fn.toFixed(1)} Hz)`, hudX + 10, hudY + 38);
  ctx.fillText(`L = ${L_m.toFixed(2)} m | Laju v = ${v.toFixed(1)} m/s`, hudX + 10, hudY + 54);
}


/* 4. VISUALISASI DUNIA NYATA: EFEK DOPPLER */
function gambarSimulasiDoppler(ctx, w, h, isLight, dt) {
  const isSmall = w < 480;
  const vs = +P_GELOMBANG.vs || 20;
  const vp = +P_GELOMBANG.vp || 0;
  const fs = +P_GELOMBANG.fs || 600;
  const mode = Math.round(+P_GELOMBANG.mode || 0);

  const cy = isSmall ? h * 0.62 : h * 0.52;
  const roadY = cy + (isSmall ? 30 : 42);

  // Garis Jalan Raya
  ctx.fillStyle = isLight ? "#e2e8f0" : "#1e293b";
  ctx.fillRect(0, roadY - 14, w, 28);
  ctx.strokeStyle = isLight ? "#cbd5e1" : "#475569";
  ctx.setLineDash([12, 10]);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, roadY);
  ctx.lineTo(w, roadY);
  ctx.stroke();
  ctx.setLineDash([]);

  // Posisi Mobil Ambulans (Sumber Bunyi) Bergerak
  const v_bunyi = 340.0;
  const machNum = vs / v_bunyi;
  const ambProgress = (glWaktu * (vs * 0.04 + 0.3)) % 1.0;
  let ambX = 0;
  let obsX = w * 0.75;

  if (mode === 0) {
    // Saling mendekat: ambulans melaju dari kiri ke arah pengamat di kanan
    ambX = 60 + ambProgress * (w * 0.55);
    obsX = w * 0.78 - (glWaktu * (vp * 0.04)) % (w * 0.15);
  } else if (mode === 1) {
    // Saling menjauh: ambulans melaju dari tengah ke kiri, pengamat ke kanan
    ambX = w * 0.45 - ambProgress * (w * 0.38);
    obsX = w * 0.65 + ((glWaktu * (vp * 0.04)) % (w * 0.25));
  } else {
    // Sumber mengejar: ambulans dari kiri mengejar pengamat di depan
    ambX = 40 + ambProgress * (w * 0.5);
    obsX = ambX + 160 + (glWaktu * (vp * 0.02)) % 60;
  }

  // Gelombang Bunyi Sferis yang Dipancarkan
  const numRings = 7;
  for (let k = 1; k <= numRings; k++) {
    const age = ((glWaktu * 80 + k * 35) % 240);
    const radius = age;
    const alpha = Math.max(0, 1 - (radius / 240));

    // Titik pusat lingkaran tertinggal di belakang ambulans sesuai kecepatan vs
    const emitCenterShift = (vs / 60) * (age * 0.45);
    const ringCenterX = mode === 1 ? (ambX + emitCenterShift) : (ambX - emitCenterShift);

    ctx.beginPath();
    ctx.arc(ringCenterX, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = isLight
      ? `rgba(14, 116, 144, ${alpha * 0.55})`
      : `rgba(56, 189, 248, ${alpha * 0.65})`;
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }

  // Mobil Ambulans (Sumber Bunyi)
  const ambW = 54, ambH = 26;
  ctx.fillStyle = isLight ? "#ffffff" : "#f8fafc";
  ctx.strokeStyle = "#e11d48";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(ambX - ambW / 2, roadY - ambH - 4, ambW, ambH, 4);
  ctx.fill();
  ctx.stroke();

  // Strip Palang Merah
  ctx.fillStyle = "#e11d48";
  ctx.fillRect(ambX - 10, roadY - ambH + 5, 20, 4);
  ctx.fillRect(ambX - 2, roadY - ambH + 1, 4, 12);

  // Roda
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.arc(ambX - 16, roadY - 4, 5, 0, Math.PI * 2);
  ctx.arc(ambX + 16, roadY - 4, 5, 0, Math.PI * 2);
  ctx.fill();

  // Sirene berputar kedip di atap ambulans
  const sireneFlash = Math.sin(glWaktu * 15) > 0;
  ctx.fillStyle = sireneFlash ? "#ef4444" : "#3b82f6";
  ctx.beginPath();
  ctx.arc(ambX, roadY - ambH - 8, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Pendengar / Pengamat
  ctx.fillStyle = isLight ? "#334155" : "#e2e8f0";
  ctx.beginPath();
  ctx.arc(obsX, roadY - 26, 6, 0, Math.PI * 2); // Kepala
  ctx.fill();
  ctx.fillRect(obsX - 4, roadY - 20, 8, 14); // Badan
  ctx.fillStyle = "#f59e0b";
  ctx.beginPath();
  ctx.arc(obsX - 6, roadY - 26, 2.5, 0, Math.PI * 2); // Telinga headset
  ctx.arc(obsX + 6, roadY - 26, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // HUD Doppler
  const hudW = isSmall ? Math.min(254, w - 20) : 272;
  const hudH = isSmall ? 64 : 74;
  const hudX = w - hudW - (isSmall ? 10 : 16);
  const hudY = isSmall ? 8 : 14;
  ctx.fillStyle = isLight ? "rgba(255, 255, 255, 0.92)" : "rgba(15, 23, 42, 0.85)";
  ctx.strokeStyle = isLight ? "#cbd5e1" : "#334155";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(hudX, hudY, hudW, hudH, 8);
  ctx.fill();
  ctx.stroke();

  let v_eff_p = v_bunyi, v_eff_s = v_bunyi;
  if (mode === 0) { v_eff_p = v_bunyi + vp; v_eff_s = v_bunyi - vs; }
  else if (mode === 1) { v_eff_p = v_bunyi - vp; v_eff_s = v_bunyi + vs; }
  else { v_eff_p = v_bunyi - vp; v_eff_s = v_bunyi - vs; }
  if (v_eff_s <= 0) v_eff_s = 1.0;
  const fp = fs * (v_eff_p / v_eff_s);

  ctx.fillStyle = isLight ? "#0891b2" : "#22d3ee";
  ctx.font = (isSmall ? "bold 11px" : "bold 13px") + " Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("EFEK DOPPLER AKUSTIK", hudX + 10, hudY + (isSmall ? 18 : 20), hudW - 20);

  ctx.fillStyle = isLight ? "#334155" : "#cbd5e1";
  ctx.font = (isSmall ? "10px" : "11px") + " Inter, sans-serif";
  ctx.fillText(`Frekuensi Sumber (f_s): ${fs} Hz`, hudX + 10, hudY + (isSmall ? 35 : 38), hudW - 20);
  ctx.font = (isSmall ? "bold 10px" : "bold 11px") + " Inter, sans-serif";
  ctx.fillStyle = fp > fs ? "#10b981" : (fp < fs ? "#f43f5e" : "#3b82f6");
  ctx.fillText(
    isSmall
      ? `Frekuensi Dengar: ${fp.toFixed(1)} Hz (${fp >= fs ? "Naik ↑" : "Turun ↓"})`
      : `Frekuensi Dengar (f_p): ${fp.toFixed(1)} Hz (${fp >= fs ? "Melengking ↑" : "Ngebass ↓"})`,
    hudX + 10,
    hudY + (isSmall ? 52 : 56),
    hudW - 20
  );
}


/* 5. VISUALISASI DUNIA NYATA: INTENSITAS & TARAF INTENSITAS */
function gambarSimulasiIntensitas(ctx, w, h, isLight, dt) {
  const P = +P_GELOMBANG.P || 2.0;
  const r = +P_GELOMBANG.r || 5.0;
  const N = Math.max(1, Math.round(+P_GELOMBANG.N || 1));

  const cy = h * 0.52;
  const speakerX = 70;
  const maxVisualR = w - speakerX - 80;
  const listenerX = speakerX + (r / 50.0) * maxVisualR;

  // Speaker Sound Source
  ctx.fillStyle = isLight ? "#334155" : "#1e293b";
  ctx.strokeStyle = isLight ? "#64748b" : "#475569";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(speakerX - 35, cy - 35, 30, 70, 4);
  ctx.fill();
  ctx.stroke();

  // Corong Speaker / Driver Cone
  const conePulse = Math.sin(glWaktu * 12) * 3;
  ctx.beginPath();
  ctx.moveTo(speakerX - 5, cy - 25);
  ctx.lineTo(speakerX + 10 + conePulse, cy - 35);
  ctx.lineTo(speakerX + 10 + conePulse, cy + 35);
  ctx.lineTo(speakerX - 5, cy + 25);
  ctx.closePath();
  ctx.fillStyle = isLight ? "#0284c7" : "#0369a1";
  ctx.fill();
  ctx.stroke();

  // Muka Gelombang Akustik Menyebar (Arc Sferis)
  const numArcs = 6;
  for (let i = 1; i <= numArcs; i++) {
    const arcR = ((glWaktu * 65 + i * 40) % (maxVisualR + 40));
    const alpha = Math.max(0, 1 - arcR / (maxVisualR + 40));

    ctx.beginPath();
    ctx.arc(speakerX + 10, cy, arcR, -Math.PI * 0.35, Math.PI * 0.35);
    ctx.strokeStyle = isLight
      ? `rgba(8, 145, 178, ${alpha * 0.6})`
      : `rgba(34, 211, 238, ${alpha * 0.7})`;
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }

  // Telinga / Pengamat pada Jarak r
  ctx.fillStyle = isLight ? "#1e293b" : "#f8fafc";
  ctx.beginPath();
  ctx.arc(listenerX, cy - 10, 8, 0, Math.PI * 2); // Kepala
  ctx.fill();
  ctx.fillRect(listenerX - 5, cy - 2, 10, 22); // Badan

  // Gambar Telinga Detektor
  ctx.strokeStyle = "#f59e0b";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(listenerX - 7, cy - 10, 5, Math.PI * 0.5, Math.PI * 1.5);
  ctx.stroke();

  // Panah Dimensi Jarak r
  ctx.strokeStyle = isLight ? "#64748b" : "#94a3b8";
  ctx.lineWidth = 1.4;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(speakerX + 10, cy + 50);
  ctx.lineTo(listenerX, cy + 50);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = isLight ? "#334155" : "#cbd5e1";
  ctx.font = "bold 11px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`Jarak r = ${r.toFixed(1)} m`, (speakerX + 10 + listenerX) * 0.5, cy + 65);

  // Meteran Taraf Intensitas Desibel (VU Meter / Sound Gauge)
  const luas = 4 * Math.PI * (r ** 2);
  const I1 = P / luas;
  const Itot = I1 * N;
  const TI = 10 * Math.log10(Math.max(1e-15, Itot / 1e-12));

  const hudW = 220, hudH = 80;
  const hudX = w - hudW - 16, hudY = 14;
  ctx.fillStyle = isLight ? "rgba(255, 255, 255, 0.9)" : "rgba(15, 23, 42, 0.85)";
  ctx.strokeStyle = isLight ? "#cbd5e1" : "#334155";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(hudX, hudY, hudW, hudH, 8);
  ctx.fill();
  ctx.stroke();

  // Warna indikator desibel (Hijau < 65, Kuning < 85, Merah >= 85)
  let meterColor = "#10b981";
  let statusText = "Aman & Nyaman";
  if (TI >= 100) { meterColor = "#ef4444"; statusText = "Bahaya Kerusakan!"; }
  else if (TI >= 85) { meterColor = "#f97316"; statusText = "Batas Bising Maksimal"; }
  else if (TI >= 60) { meterColor = "#f59e0b"; statusText = "Kenyaringan Sedang"; }

  ctx.fillStyle = isLight ? "#0891b2" : "#22d3ee";
  ctx.font = "bold 13px Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`AKUSTIK: ${N} SUMBER`, hudX + 10, hudY + 20);

  ctx.fillStyle = meterColor;
  ctx.font = "bold 18px Inter, sans-serif";
  ctx.fillText(`${TI.toFixed(1)} dB`, hudX + 10, hudY + 44);

  // Bar Level Meter
  const barW = hudW - 20;
  const barH = 6;
  const barProgress = Math.min(1.0, Math.max(0, TI / 130.0));
  ctx.fillStyle = isLight ? "#e2e8f0" : "#334155";
  ctx.fillRect(hudX + 10, hudY + 52, barW, barH);
  ctx.fillStyle = meterColor;
  ctx.fillRect(hudX + 10, hudY + 52, barW * barProgress, barH);

  ctx.fillStyle = isLight ? "#64748b" : "#94a3b8";
  ctx.font = "10px Inter, sans-serif";
  ctx.fillText(statusText, hudX + 10, hudY + 72);
}


/* 6. VISUALISASI KANVAS GRAFIK GELOMBANG (GRAFIK 1 & GRAFIK 2) */
function gambarGrafikGelombang(sub, isLight) {
  gambarGrafikGelombang1(sub, isLight);
  gambarGrafikGelombang2(sub, isLight);
}

function gambarGrafikGelombang1(sub, isLight) {
  const canvas = $("#cGelombangGrafik1");
  if (!canvas) return;

  const r = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 300;
  const h = 180;

  if (canvas.width !== Math.round(w * r) || canvas.height !== Math.round(h * r)) {
    canvas.width = Math.round(w * r);
    canvas.height = Math.round(h * r);
  }

  const ctx = canvas.getContext("2d");
  ctx.setTransform(r, 0, 0, r, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const padL = 38, padR = 14, padT = 24, padB = 26;
  const graphW = w - padL - padR;
  const graphH = h - padT - padB;
  const midY = padT + graphH * 0.5;

  // Grid & Sumbu
  ctx.strokeStyle = isLight ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.08)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padL, midY); ctx.lineTo(padL + graphW, midY); // sumbu x
  ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + graphH); // sumbu y
  ctx.stroke();

  ctx.font = "bold 11px Inter, sans-serif";
  ctx.fillStyle = isLight ? "#0891b2" : "#22d3ee";
  ctx.textAlign = "left";

  if (sub === "berjalan") {
    ctx.fillText("Simpangan y(x) vs Posisi x", padL, 16);
    const A_cm = +P_GELOMBANG.A || 8.0;
    const f = +P_GELOMBANG.f || 2.0;
    const lam = +P_GELOMBANG.lam || 2.0;
    const omega = 2 * Math.PI * f;
    const k = (2 * Math.PI) / lam;

    ctx.beginPath();
    ctx.strokeStyle = "#0284c7";
    ctx.lineWidth = 2.2;
    for (let px = 0; px <= graphW; px += 2) {
      const xMeter = (px / graphW) * 4.0;
      const yVal = A_cm * Math.sin(omega * glWaktu - k * xMeter);
      const scrY = midY - (yVal / 20.0) * (graphH * 0.45);
      if (px === 0) ctx.moveTo(padL + px, scrY);
      else ctx.lineTo(padL + px, scrY);
    }
    ctx.stroke();
  } else if (sub === "stasioner") {
    ctx.fillText("Amplitudo Stasioner As(x)", padL, 16);
    const n = Math.max(1, Math.round(+P_GELOMBANG.n || 2));
    const ujung = +P_GELOMBANG.ujung || 0;
    const isBebas = ujung >= 0.5;

    ctx.beginPath();
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2.2;
    for (let px = 0; px <= graphW; px += 2) {
      const frac = px / graphW;
      const As = isBebas ? Math.abs(Math.cos((2 * n - 1) * 0.5 * Math.PI * frac)) : Math.abs(Math.sin(n * Math.PI * frac));
      const scrY = midY - As * (graphH * 0.42);
      if (px === 0) ctx.moveTo(padL + px, scrY);
      else ctx.lineTo(padL + px, scrY);
    }
    ctx.stroke();
  } else if (sub === "resonansi") {
    ctx.fillText("Kurva Tekanan Kolom Udara", padL, 16);
    const n = Math.round(+P_GELOMBANG.n || 0);
    const tipe = Math.round(+P_GELOMBANG.tipe || 1);

    ctx.beginPath();
    ctx.strokeStyle = "#f43f5e";
    ctx.lineWidth = 2.2;
    for (let px = 0; px <= graphW; px += 2) {
      const frac = px / graphW;
      const pVal = tipe === 2 ? Math.sin((2 * n + 1) * 0.5 * Math.PI * frac) : Math.cos((n + 1) * Math.PI * frac);
      const scrY = midY - pVal * (graphH * 0.4);
      if (px === 0) ctx.moveTo(padL + px, scrY);
      else ctx.lineTo(padL + px, scrY);
    }
    ctx.stroke();
  } else if (sub === "doppler") {
    ctx.fillText("Frekuensi fp vs Kecepatan vs", padL, 16);
    const fs = +P_GELOMBANG.fs || 600;
    ctx.beginPath();
    ctx.strokeStyle = "#10b981";
    ctx.lineWidth = 2.2;
    for (let px = 0; px <= graphW; px += 2) {
      const curVs = (px / graphW) * 80.0;
      const curFp = fs * (340 / Math.max(1, 340 - curVs));
      const scrY = padT + graphH - ((curFp - 400) / 600) * graphH;
      if (px === 0) ctx.moveTo(padL + px, scrY);
      else ctx.lineTo(padL + px, scrY);
    }
    ctx.stroke();
  } else if (sub === "intensitas") {
    ctx.fillText("Taraf Intensitas TI (dB) vs Jarak r", padL, 16);
    const P = +P_GELOMBANG.P || 2.0;
    const N = Math.max(1, Math.round(+P_GELOMBANG.N || 1));
    ctx.beginPath();
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 2.2;
    for (let px = 1; px <= graphW; px += 2) {
      const curR = 1.0 + (px / graphW) * 49.0;
      const curI = (P / (4 * Math.PI * curR * curR)) * N;
      const curTI = 10 * Math.log10(Math.max(1e-15, curI / 1e-12));
      const scrY = padT + graphH - (curTI / 120.0) * graphH;
      if (px === 1) ctx.moveTo(padL + px, scrY);
      else ctx.lineTo(padL + px, scrY);
    }
    ctx.stroke();
  }

  // Label Sumbu
  ctx.fillStyle = isLight ? "#64748b" : "#94a3b8";
  ctx.font = "9px Inter, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("0", padL - 4, midY + 3);
  ctx.textAlign = "center";
  ctx.fillText("Sumbu X", padL + graphW * 0.5, h - 6);
}

function gambarGrafikGelombang2(sub, isLight) {
  const canvas = $("#cGelombangGrafik2");
  if (!canvas) return;

  const r = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 300;
  const h = 180;

  if (canvas.width !== Math.round(w * r) || canvas.height !== Math.round(h * r)) {
    canvas.width = Math.round(w * r);
    canvas.height = Math.round(h * r);
  }

  const ctx = canvas.getContext("2d");
  ctx.setTransform(r, 0, 0, r, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const padL = 38, padR = 14, padT = 24, padB = 26;
  const graphW = w - padL - padR;
  const graphH = h - padT - padB;
  const midY = padT + graphH * 0.5;

  ctx.strokeStyle = isLight ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.08)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padL, midY); ctx.lineTo(padL + graphW, midY);
  ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + graphH);
  ctx.stroke();

  ctx.font = "bold 11px Inter, sans-serif";
  ctx.fillStyle = isLight ? "#0891b2" : "#22d3ee";
  ctx.textAlign = "left";

  if (sub === "berjalan") {
    ctx.fillText("Simpangan y(t) vs Waktu t (x=0)", padL, 16);
    const A_cm = +P_GELOMBANG.A || 8.0;
    const f = +P_GELOMBANG.f || 2.0;
    const omega = 2 * Math.PI * f;

    ctx.beginPath();
    ctx.strokeStyle = "#10b981";
    ctx.lineWidth = 2.2;
    for (let px = 0; px <= graphW; px += 2) {
      const tSec = (px / graphW) * 2.0;
      const yVal = A_cm * Math.sin(omega * tSec);
      const scrY = midY - (yVal / 20.0) * (graphH * 0.45);
      if (px === 0) ctx.moveTo(padL + px, scrY);
      else ctx.lineTo(padL + px, scrY);
    }
    ctx.stroke();
  } else if (sub === "stasioner") {
    ctx.fillText("Energi Getaran Ek(x) Dawai", padL, 16);
    const n = Math.max(1, Math.round(+P_GELOMBANG.n || 2));
    ctx.beginPath();
    ctx.strokeStyle = "#6366f1";
    ctx.lineWidth = 2.2;
    for (let px = 0; px <= graphW; px += 2) {
      const frac = px / graphW;
      const ekVal = Math.sin(n * Math.PI * frac) ** 2;
      const scrY = padT + graphH - ekVal * (graphH * 0.85);
      if (px === 0) ctx.moveTo(padL + px, scrY);
      else ctx.lineTo(padL + px, scrY);
    }
    ctx.stroke();
  } else if (sub === "resonansi") {
    ctx.fillText("Spektrum Frekuensi Harmonik", padL, 16);
    const tipe = Math.round(+P_GELOMBANG.tipe || 1);
    const L_m = +P_GELOMBANG.L || 1.0;
    const v = 340.0;
    const numBars = 4;
    const barWidth = graphW / (numBars * 2);

    for (let i = 0; i < numBars; i++) {
      const harmF = tipe === 2 ? ((2 * i + 1) * v / (4 * L_m)) : ((i + 1) * v / (2 * L_m));
      const barH = Math.min(graphH * 0.85, (harmF / 1200) * graphH);
      const bx = padL + 20 + i * (barWidth * 2);
      const by = padT + graphH - barH;

      ctx.fillStyle = isLight ? "#0284c7" : "#38bdf8";
      ctx.fillRect(bx, by, barWidth, barH);

      ctx.fillStyle = isLight ? "#334155" : "#cbd5e1";
      ctx.font = "9px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`f${i}`, bx + barWidth / 2, padT + graphH + 12);
    }
  } else if (sub === "doppler") {
    ctx.fillText("Panjang Gelombang λ' Depan vs Belakang", padL, 16);
    const vs = +P_GELOMBANG.vs || 20;
    const v = 340.0;
    const fs = +P_GELOMBANG.fs || 600;
    const lamDepan = (v - vs) / fs;
    const lamBelakang = (v + vs) / fs;

    const bW = 40;
    const b1H = Math.min(graphH * 0.8, (lamDepan / 1.2) * graphH);
    const b2H = Math.min(graphH * 0.8, (lamBelakang / 1.2) * graphH);

    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(padL + 40, padT + graphH - b1H, bW, b1H);
    ctx.fillStyle = "#f43f5e";
    ctx.fillRect(padL + 120, padT + graphH - b2H, bW, b2H);

    ctx.fillStyle = isLight ? "#334155" : "#cbd5e1";
    ctx.font = "10px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Depan", padL + 40 + bW / 2, padT + graphH + 12);
    ctx.fillText("Belakang", padL + 120 + bW / 2, padT + graphH + 12);
  } else if (sub === "intensitas") {
    ctx.fillText("Hukum Kuadrat Terbalik: I(r) ∝ 1/r²", padL, 16);
    ctx.beginPath();
    ctx.strokeStyle = "#ec4899";
    ctx.lineWidth = 2.2;
    for (let px = 1; px <= graphW; px += 2) {
      const rVal = 1.0 + (px / graphW) * 9.0;
      const invR2 = 1.0 / (rVal * rVal);
      const scrY = padT + graphH - invR2 * (graphH * 0.85);
      if (px === 1) ctx.moveTo(padL + px, scrY);
      else ctx.lineTo(padL + px, scrY);
    }
    ctx.stroke();
  }

  ctx.fillStyle = isLight ? "#64748b" : "#94a3b8";
  ctx.font = "9px Inter, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("0", padL - 4, midY + 3);
  ctx.textAlign = "center";
  ctx.fillText("Waktu / Jarak", padL + graphW * 0.5, h - 6);
}

window.pilihSubBabGelombang = pilihSubBabGelombang;
window.bangunSubBabNavGelombang = bangunSubBabNavGelombang;
window.mulaiAnimasiGelombang = mulaiAnimasiGelombang;
window.stopAnimasiGelombang = stopAnimasiGelombang;
window.P_GELOMBANG = P_GELOMBANG;



/* ==========================================================================
   MODUL BAB USAHA & ENERGI (KELAS X)
   Konsep:
   1. Usaha oleh Gaya & Gesekan (W = F·s·cos θ)
   2. Energi Kinetik & Teorema Usaha–Energi (Ek = ½mv², W_net = ΔEk)
   3. Energi Potensial Gravitasi & Pegas Elastis (Ep = mgh, ½kx²)
   4. Hukum Kekekalan Energi Mekanik (Em = Ep + Ek)
   5. Daya Mekanik & Efisiensi Mesin (P = W/t = F·v, η = P_out/P_in)
   ========================================================================== */

const SUB_BAB_USAHA = {
  usaha_gaya: {
    nama: "Usaha oleh Gaya & Gesekan",
    rumus: "W = F · s · cos θ  |  W_total = (F·cos θ − f_k) · s",
    deskripsi: "Transfer energi akibat gaya konstan yang menghasilkan perpindahan benda pada lantai licin maupun kasar.",
    spek: [
      { k: "F", label: "Gaya tarik/dorong (F)", sat: "N", min: 10, max: 200, awal: 80, step: 5, ket: "Besar gaya konstan yang bekerja menarik balok." },
      { k: "theta", label: "Sudut gaya terhadap bidang (θ)", sat: "°", min: 0, max: 90, awal: 37, step: 1, ket: "Sudut tarikan dari arah perpindahan mendatar (0° = datar, 90° = tegak lurus)." },
      { k: "s", label: "Jarak perpindahan (s)", sat: "m", min: 2, max: 30, awal: 10, step: 1, ket: "Panjang lintasan perpindahan benda." },
      { k: "m", label: "Massa balok (m)", sat: "kg", min: 1, max: 20, awal: 5, step: 0.5, ket: "Massa balok yang mempengaruhi gaya berat dan gesekan." },
      { k: "mu", label: "Koefisien gesek kinetik (μ_k)", sat: "", min: 0.0, max: 0.5, awal: 0.1, step: 0.05, ket: "0 = Lantai licin sempurna tanpa kehilangan usaha gesek." }
    ],
    materi: `
      <h2>Usaha oleh Gaya &amp; Pengaruh Sudut</h2>
      <p>Dalam fisika, <strong>Usaha (W)</strong> terjadi ketika suatu gaya menyebabkan benda mengalami perpindahan. Hanya komponen gaya yang sejajar dengan arah perpindahan yang melakukan usaha.</p>
      <div class="kotak-rumus">
        <code>W = F &sdot; s &sdot; cos &theta;</code>
      </div>
      <ul>
        <li><strong>W positif (+):</strong> Gaya searah perpindahan (&theta; &lt; 90°), menambah energi benda.</li>
        <li><strong>W nol (0):</strong> Gaya tegak lurus perpindahan (&theta; = 90°, cos 90° = 0), misalnya gaya berat &amp; gaya normal saat benda bergeser mendatar.</li>
        <li><strong>W negatif (&minus;):</strong> Gaya berlawanan gerak (&theta; = 180°), misalnya <strong>gaya gesek kinetik</strong>: <code>f_k = &mu;_k &sdot; N</code> dengan <code>N = m&sdot;g &minus; F&sdot;sin &theta;</code>.</li>
      </ul>
      <h3>Makna Geometris Grafik F–s</h3>
      <p>Usaha total sama dengan <strong>luas daerah di bawah grafik gaya efektif terhadap perpindahan</strong>. Jika gaya berubah-ubah <code>F(x)</code>, usaha dihitung melalui integrasi luas kurva.</p>
    `
  },
  energi_kinetik: {
    nama: "Energi Kinetik & Teorema W–ΔEk",
    rumus: "Ek = ½·m·v²  |  W_net = ΔEk = ½·m·(v₂² − v₁²)",
    deskripsi: "Energi gerak benda bermassa dan hubungannya dengan usaha total yang mempercepat atau mengerem gerak.",
    spek: [
      { k: "m", label: "Massa benda (m)", sat: "kg", min: 1, max: 20, awal: 4, step: 0.5, ket: "Massa kendaraan atau objek yang bergerak." },
      { k: "v0", label: "Kecepatan awal (v₀)", sat: "m/s", min: 0, max: 20, awal: 4, step: 1, ket: "Kelajuan awal benda sebelum gaya F mulai bekerja." },
      { k: "F", label: "Gaya penggerak / rem (F)", sat: "N", min: -100, max: 100, awal: 24, step: 2, ket: "Positif (+) mempercepat gerak, negatif (−) mengerem laju." },
      { k: "s", label: "Panjang lintasan gaya (s)", sat: "m", min: 2, max: 30, awal: 12, step: 1, ket: "Jarak lintasan selama gaya F bekerja." }
    ],
    materi: `
      <h2>Energi Kinetik &amp; Teorema Usaha–Energi</h2>
      <p><strong>Energi Kinetik (Ek)</strong> adalah energi yang dimiliki benda karena geraknya, berbanding lurus dengan massa dan <strong>kuadrat kelajuannya</strong>.</p>
      <div class="kotak-rumus">
        <code>Ek = ½ &sdot; m &sdot; v² &nbsp;|&nbsp; W_net = &Delta;Ek = Ek₂ &minus; Ek₁</code>
      </div>
      <ul>
        <li><strong>Usaha Positif:</strong> <code>W_net &gt; 0</code> mempercepat benda sehingga <code>Ek₂ &gt; Ek₁</code>.</li>
        <li><strong>Usaha Negatif (Pengereman):</strong> <code>W_net &lt; 0</code> memperlambat benda. Bila energi kinetik habis sebelum ujung lintasan, jarak henti memenuhi <code>s_henti = Ek₀ / |F|</code>.</li>
        <li><strong>Efek Kuadrat Kecepatan:</strong> Menggandakan laju <code>2&times;</code> meningkatkan energi kinetik dan jarak pengereman menjadi <code>4&times;</code> lebih besar!</li>
      </ul>
    `
  },
  energi_potensial: {
    nama: "Energi Potensial Gravitasi & Pegas",
    rumus: "Ep = m·g·h  |  Ep_p = ½·k·x²  |  F_p = k·x",
    deskripsi: "Energi tersimpan akibat posisi ketinggian dalam medan gravitasi dan deformasi elastis pegas Hooke.",
    spek: [
      { k: "mode", label: "Sistem (0: Gravitasi, 1: Pegas Elastis)", sat: "", min: 0, max: 1, awal: 0, step: 1, ket: "0 = Energi Potensial Gravitasi (m·g·h); 1 = Pegas Elastis (½k·x²)." },
      { k: "m", label: "Massa benda (m)", sat: "kg", min: 0.5, max: 20, awal: 4, step: 0.5, ket: "Massa beban pada ketinggian h atau ujung pegas." },
      { k: "h", label: "Ketinggian (h)", sat: "m", min: 1, max: 30, awal: 15, step: 1, ket: "Ketinggian benda diukur dari acuan tanah (mode Gravitasi)." },
      { k: "k", label: "Konstanta pegas (k)", sat: "N/m", min: 50, max: 800, awal: 200, step: 25, ket: "Kekakuan pegas dalam N/m (mode Pegas Elastis)." },
      { k: "x", label: "Simpangan pegas (x)", sat: "m", min: 0.05, max: 1.0, awal: 0.4, step: 0.05, ket: "Regangan/pemampatan pegas dari posisi setimbang (mode Pegas)." }
    ],
    materi: `
      <h2>Energi Potensial Gravitasi &amp; Elastis Pegas</h2>
      <p><strong>Energi Potensial</strong> adalah energi cadangan akibat konfigurasi posisi benda di dalam medan gaya konservatif (gravitasi atau pegas).</p>
      <div class="kotak-rumus">
        <code>Ep_gravitasi = m &sdot; g &sdot; h &nbsp;|&nbsp; Ep_pegas = ½ &sdot; k &sdot; x²</code>
      </div>
      <ul>
        <li><strong>Sifat Konservatif:</strong> Usaha gravitasi hanya bergantung pada selisih ketinggian vertikal <code>&Delta;h</code>, bukan bentuk lintasannya.</li>
        <li><strong>Hukum Hooke Pegas:</strong> Gaya pemulih pegas meningkat linier <code>F = k &sdot; x</code>, sehingga usaha yang tersimpan sama dengan luas segitiga grafik F–x yaitu <code>½kx²</code>.</li>
      </ul>
    `
  },
  kekekalan_energi: {
    nama: "Hukum Kekekalan Energi Mekanik",
    rumus: "Em = Ep + Ek = Konstan  |  W_gesek = Em₂ − Em₁",
    deskripsi: "Pertukaran terus-menerus antara energi potensial dan kinetik pada lintasan konservatif vs gesekan.",
    spek: [
      { k: "m", label: "Massa peluncur (m)", sat: "kg", min: 1, max: 20, awal: 2, step: 0.5, ket: "Massa peluncur yang bergerak di lintasan bukit–lembah." },
      { k: "h1", label: "Ketinggian awal (h₁)", sat: "m", min: 2, max: 30, awal: 20, step: 1, ket: "Ketinggian titik awal pelepasan dari dasar lembah." },
      { k: "v1", label: "Kecepatan awal (v₁)", sat: "m/s", min: 0, max: 15, awal: 0, step: 1, ket: "Kelajuan awal dorongan di h₁ (0 = dilepas dari diam)." },
      { k: "h2", label: "Ketinggian titik uji (h₂)", sat: "m", min: 0, max: 28, awal: 8, step: 1, ket: "Ketinggian bukit kedua yang menjadi target uji laju." },
      { k: "mu", label: "Koefisien gesek lintasan (μ)", sat: "", min: 0.0, max: 0.3, awal: 0.0, step: 0.02, ket: "0 = Licin sempurna (Em kekal); >0 = energi mekanik berkurang jadi panas." }
    ],
    materi: `
      <h2>Hukum Kekekalan Energi Mekanik</h2>
      <p>Energi mekanik total (<code>Em = Ep + Ek</code>) selalu <strong>tetap konstan</strong> selama hanya gaya konservatif (gravitasi/pegas) yang bekerja pada benda.</p>
      <div class="kotak-rumus">
        <code>Ep₁ + Ek₁ = Ep₂ + Ek₂ &nbsp;&rarr;&nbsp; mgh₁ + ½mv₁² = mgh₂ + ½mv₂²</code>
      </div>
      <ul>
        <li><strong>Di Titik Terendah (Lembah):</strong> <code>Ep</code> minimum sedangkan <code>Ek</code> dan kelajuan mencapai nilai maksimum.</li>
        <li><strong>Lintasan Kasar (Non-Konservatif):</strong> Bila ada gaya gesek, sebagian energi mekanik berubah menjadi energi termal: <code>Em₂ = Em₁ &minus; |W_gesek|</code>.</li>
      </ul>
    `
  },
  daya_efisiensi: {
    nama: "Daya Mekanik & Efisiensi",
    rumus: "P = W / t = F · v  |  η = (P_out / P_in) × 100%",
    deskripsi: "Laju pemindahan usaha tiap sekon dan rasio daya mekanik berguna terhadap daya masukan mesin.",
    spek: [
      { k: "m", label: "Massa beban diangkat (m)", sat: "kg", min: 10, max: 500, awal: 100, step: 10, ket: "Massa peti/beban yang diangkat vertikal." },
      { k: "h", label: "Ketinggian angkat (h)", sat: "m", min: 2, max: 40, awal: 12, step: 1, ket: "Jarak perpindahan vertikal beban." },
      { k: "t", label: "Waktu pengangkatan (Δt)", sat: "s", min: 1, max: 30, awal: 6, step: 0.5, ket: "Semakin singkat waktu Δt, daya mekanik P_out semakin besar." },
      { k: "P_in", label: "Daya masukan motor (P_in)", sat: "W", min: 500, max: 10000, awal: 2500, step: 100, ket: "Daya listrik atau energi total yang masuk ke motor per detik." }
    ],
    materi: `
      <h2>Daya Mekanik &amp; Efisiensi Mesin</h2>
      <p><strong>Daya (P)</strong> adalah kecepatan melakukan usaha atau laju transfer energi per satuan waktu, diukur dalam satuan <strong>Watt (1 W = 1 J/s)</strong> atau <strong>Horsepower (1 HP &approx; 746 W)</strong>.</p>
      <div class="kotak-rumus">
        <code>P_rata = W / &Delta;t &nbsp;|&nbsp; P_sesaat = F &sdot; v &nbsp;|&nbsp; &eta; = (P_out / P_in) &times; 100%</code>
      </div>
      <ul>
        <li><strong>Daya Berguna Angkat:</strong> <code>W_out = m&sdot;g&sdot;h</code>, sehingga <code>P_out = m&sdot;g&sdot;(h/&Delta;t) = m&sdot;g&sdot;v</code>.</li>
        <li><strong>Efisiensi &amp; Rugi Panas:</strong> Selalu berlaku <code>P_in = P_out + P_rugi</code>. Mesin nyata selalu memiliki efisiensi <code>&eta; &le; 100%</code> akibat gesekan dan kalor terbuang.</li>
      </ul>
    `
  }
};

let P_USAHA = {};
let usSubAktif = "usaha_gaya";
let usAnimId = null;
let usSedangPutar = true;
let usWaktu = 0;
let usKec = 1.0;

window.P_USAHA = P_USAHA;
window.usSubAktif = usSubAktif;

function bangunSubBabNavUsaha() {
  const wadah = $("#subbabNavUsaha");
  if (!wadah) return;

  $$("#subbabNavUsaha .subbab-btn").forEach(btn => {
    btn.onclick = () => {
      const sub = btn.dataset.sub;
      if (sub && SUB_BAB_USAHA[sub]) {
        pilihSubBabUsaha(sub);
      }
    };
  });

  const btnReset = $("#resetUsaha");
  if (btnReset) {
    btnReset.onclick = () => {
      pilihSubBabUsaha(usSubAktif, true);
    };
  }

  const btnPutar = $("#putarUsaha");
  if (btnPutar) {
    btnPutar.onclick = () => {
      if (usSedangPutar) stopAnimasiUsaha();
      else mulaiAnimasiUsaha();
    };
  }

  const btnResetSim = $("#resetSimUsaha");
  if (btnResetSim) {
    btnResetSim.onclick = () => {
      usWaktu = 0;
      hitungDanGambarUsaha(usSubAktif);
    };
  }

  const selKec = $("#kecUsaha");
  if (selKec) {
    selKec.onchange = () => {
      usKec = parseFloat(selKec.value) || 1.0;
    };
  }
}

function pilihSubBabUsaha(subKey, resetNilai = true) {
  if (!SUB_BAB_USAHA[subKey]) subKey = "usaha_gaya";
  usSubAktif = subKey;
  window.usSubAktif = subKey;
  usWaktu = 0;
  const cfg = SUB_BAB_USAHA[subKey];

  if (window.MindmapFisika && typeof window.MindmapFisika.pilihSubBab === "function") {
    window.MindmapFisika.pilihSubBab("usaha", subKey);
  }

  $$("#subbabNavUsaha .subbab-btn").forEach(btn => {
    const cocok = btn.dataset.sub === subKey;
    btn.classList.toggle("aktif", cocok);
    btn.setAttribute("aria-selected", cocok);
  });

  const jEl = $("#sbJudulUsaha");
  if (jEl) jEl.textContent = cfg.nama;
  const dEl = $("#sbDeskripsiUsaha");
  if (dEl) dEl.textContent = cfg.deskripsi;
  const rEl = $("#sbRumusUsaha");
  if (rEl) rEl.textContent = cfg.rumus;

  const pKonsep = $("#panelKonsepUsaha");
  if (pKonsep) pKonsep.innerHTML = cfg.materi;

  bangunSliderSubUsaha(cfg.spek, resetNilai);
  updateAnalogiUsaha(subKey);
  hitungDanGambarUsaha(subKey);
}

function bangunSliderSubUsaha(spek, resetNilai) {
  const wadah = $("#sliderUsaha");
  if (!wadah) return;
  wadah.innerHTML = "";

  spek.forEach(s => {
    if (resetNilai || P_USAHA[s.k] === undefined) {
      P_USAHA[s.k] = s.awal;
    }

    const item = document.createElement("div");
    item.className = "slider-item";
    item.style.marginBottom = "14px";

    const labelRow = document.createElement("div");
    labelRow.style.display = "flex";
    labelRow.style.justifyContent = "space-between";
    labelRow.style.fontSize = "13px";
    labelRow.style.marginBottom = "4px";

    const lbl = document.createElement("label");
    lbl.textContent = s.label;
    lbl.style.color = "var(--teks-1)";
    lbl.style.fontWeight = "500";

    const valTxt = document.createElement("span");
    valTxt.id = `val_us_${s.k}`;
    valTxt.textContent = `${P_USAHA[s.k]} ${s.sat}`.trim();
    valTxt.style.color = "var(--accent)";
    valTxt.style.fontWeight = "bold";

    labelRow.appendChild(lbl);
    labelRow.appendChild(valTxt);

    const input = document.createElement("input");
    input.type = "range";
    input.min = s.min;
    input.max = s.max;
    input.step = s.step;
    input.value = P_USAHA[s.k];
    input.style.width = "100%";

    input.oninput = () => {
      const v = parseFloat(input.value);
      P_USAHA[s.k] = v;
      valTxt.textContent = `${v} ${s.sat}`.trim();
      updateAnalogiUsaha(usSubAktif);
      hitungDanGambarUsaha(usSubAktif);
    };

    item.appendChild(labelRow);
    item.appendChild(input);

    if (s.ket) {
      const ket = document.createElement("div");
      ket.textContent = s.ket;
      ket.style.fontSize = "11px";
      ket.style.color = "var(--teks-2)";
      ket.style.marginTop = "2px";
      item.appendChild(ket);
    }

    wadah.appendChild(item);
  });
}

async function updateAnalogiUsaha(sub) {
  const el = $("#usahaAnalogi");
  if (!el) return;
  const cfg = SUB_BAB_USAHA[sub];
  if (!cfg) return;
  const g = 10.0;

  if (sub === "usaha_gaya") {
    const F = +P_USAHA.F || 80, th = +P_USAHA.theta || 37, s = +P_USAHA.s || 10, m = +P_USAHA.m || 5, mu = +P_USAHA.mu || 0;
    const rad = (th * Math.PI) / 180;
    const Fx = F * Math.cos(rad), Fy = F * Math.sin(rad);
    const N = Math.max(0, m * g - Fy);
    const fk = mu * N;
    const Wtot = (Fx - fk) * s;
    el.innerHTML = `<strong>Analisis Usaha oleh Gaya &amp; Gesekan (g = 10 m/s²):</strong><br>Gaya tarik <strong>F = ${F.toFixed(1)} N</strong> bersudut <strong>θ = ${th}°</strong> (F_x = ${Fx.toFixed(1)} N) memindahkan balok sejauh <strong>s = ${s.toFixed(1)} m</strong> dengan gaya gesek <strong>f_k = ${fk.toFixed(1)} N</strong>.<br>Usaha total yang bekerja adalah <strong>W_total = ${Wtot.toFixed(1)} Joule</strong>.<br><em>Analogi:</em> Seperti menarik koper beroda di bandara dengan sudut miring agar gaya tekan ke lantai N berkurang sehingga gesekan ikut mengecil.`;
  } else if (sub === "energi_kinetik") {
    const m = +P_USAHA.m || 4, v0 = +P_USAHA.v0 || 4, F = +P_USAHA.F || 0, s = +P_USAHA.s || 12;
    const Ek0 = 0.5 * m * v0 * v0;
    const Ek1 = Math.max(0, Ek0 + F * s);
    const v1 = Math.sqrt((2 * Ek1) / m);
    el.innerHTML = `<strong>Teorema Usaha–Energi Kinetik:</strong><br>Benda <strong>m = ${m.toFixed(1)} kg</strong> (v₀ = ${v0.toFixed(1)} m/s, Ek₀ = ${Ek0.toFixed(1)} J) mengalami gaya F = ${F >= 0 ? "+" : ""}${F.toFixed(1)} N sepanjang ${s.toFixed(1)} m.<br>Energi kinetik akhir menjadi <strong>Ek = ${Ek1.toFixed(1)} J</strong> (kelajuan akhir <strong>v = ${v1.toFixed(2)} m/s</strong>).<br><em>Analogi:</em> Menggandakan kecepatan mobil membuat energi kinetik dan jarak pengereman naik 4 kali lipat karena faktor kuadrat v².`;
  } else if (sub === "energi_potensial") {
    const mode = Math.round(+P_USAHA.mode || 0);
    const m = +P_USAHA.m || 4, h = +P_USAHA.h || 15, k = +P_USAHA.k || 200, x = +P_USAHA.x || 0.4;
    if (mode >= 1) {
      const Epp = 0.5 * k * x * x;
      el.innerHTML = `<strong>Energi Potensial Pegas Elastis:</strong><br>Pegas k = <strong>${k.toFixed(0)} N/m</strong> diregangkan <strong>x = ${x.toFixed(2)} m</strong> menyimpan gaya pemulih puncak ${(k * x).toFixed(1)} N dan energi potensial <strong>Ep_p = ${Epp.toFixed(2)} J</strong>.<br><em>Analogi:</em> Seperti menarik tali busur panah — regangan 2 kali lebih jauh menyimpan 4 kali lipat energi lontar.`;
    } else {
      const Ep = m * g * h;
      el.innerHTML = `<strong>Energi Potensial Gravitasi:</strong><br>Benda bermassa <strong>m = ${m.toFixed(1)} kg</strong> di ketinggian <strong>h = ${h.toFixed(1)} m</strong> menyimpan energi potensial <strong>Ep = ${Ep.toFixed(1)} J</strong>.<br><em>Analogi:</em> Seperti air waduk PLTA di tempat tinggi yang menyimpan energi siap gerak untuk memutar turbin pembangkit listrik.`;
    }
  } else if (sub === "kekekalan_energi") {
    const m = +P_USAHA.m || 2, h1 = +P_USAHA.h1 || 20, v1 = +P_USAHA.v1 || 0, h2 = +P_USAHA.h2 || 8, mu = +P_USAHA.mu || 0;
    const Em1 = m * g * h1 + 0.5 * m * v1 * v1;
    const len = Math.max(4, (h1 + h2) * 1.6);
    const Eth = Math.min(Em1, mu * m * g * 0.72 * len);
    const Ek2 = Math.max(0, Em1 - Eth - m * g * h2);
    const v2 = Math.sqrt((2 * Ek2) / m);
    el.innerHTML = `<strong>Hukum Kekekalan Energi Mekanik:</strong><br>Total energi awal <strong>Em₁ = ${Em1.toFixed(1)} J</strong>. Di titik uji h₂ = ${h2.toFixed(1)} m, energi kinetik tersisa <strong>Ek₂ = ${Ek2.toFixed(1)} J</strong> dengan laju <strong>v₂ = ${v2.toFixed(2)} m/s</strong>.<br><em>Analogi:</em> Seperti kereta roller coaster meluncur menuruni bukit ke dasar lembah dan naik kembali ke puncak berikutnya.`;
  } else if (sub === "daya_efisiensi") {
    const m = +P_USAHA.m || 100, h = +P_USAHA.h || 12, t = +P_USAHA.t || 6, Pin = +P_USAHA.P_in || 2500;
    const W = m * g * h, Pout = W / t, eff = Math.min(100, (Pout / Pin) * 100);
    el.innerHTML = `<strong>Daya Mekanik &amp; Efisiensi Mesin:</strong><br>Mengangkat beban <strong>${m} kg</strong> setinggi <strong>${h} m</strong> dalam <strong>${t} s</strong> membutuhkan usaha <strong>W = ${W.toFixed(0)} J</strong> dengan daya keluaran <strong>P_out = ${Pout.toFixed(0)} W</strong> (efisiensi <strong>η = ${eff.toFixed(1)}%</strong>).<br><em>Analogi:</em> Motor berdaya lebih besar menyelesaikan pekerjaan angkat yang sama dalam waktu jauh lebih singkat.`;
  }

  clearTimeout(updateAnalogiUsaha._timer);
  updateAnalogiUsaha._timer = setTimeout(async () => {
    const params = new URLSearchParams();
    cfg.spek.forEach(s => params.set(s.k, P_USAHA[s.k] ?? s.awal));
    try {
      const res = await fetch(`/api/usaha/${sub}/analogi?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        if (data.html) el.innerHTML = data.html;
      }
    } catch (e) {}
  }, 250);
}

function mulaiAnimasiUsaha() {
  if (usSedangPutar) return;
  usSedangPutar = true;
  const btn = $("#putarUsaha");
  if (btn) btn.textContent = "Jeda animasi";
  const st = $("#statusUsahaSim");
  if (st) st.textContent = "Simulasi Berjalan";
  cancelAnimationFrame(usAnimId);
  usAnimId = requestAnimationFrame(loopAnimasiUsaha);
}

function stopAnimasiUsaha() {
  usSedangPutar = false;
  cancelAnimationFrame(usAnimId);
  usAnimId = null;
  const btn = $("#putarUsaha");
  if (btn) btn.textContent = "Putar animasi";
  const st = $("#statusUsahaSim");
  if (st) st.textContent = "Simulasi Dijeda";
}

function loopAnimasiUsaha(ts) {
  if (!usSedangPutar) return;
  const dt = 0.016 * usKec;
  usWaktu += dt;
  hitungDanGambarUsaha(usSubAktif);
  usAnimId = requestAnimationFrame(loopAnimasiUsaha);
}

function hitungDanGambarUsaha(sub) {
  const canvas = $("#cUsahaJalan");
  if (!canvas) return;
  const r = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 600;
  const h = canvas.clientHeight || 250;

  if (canvas.width !== Math.round(w * r) || canvas.height !== Math.round(h * r)) {
    canvas.width = Math.round(w * r);
    canvas.height = Math.round(h * r);
  }

  const ctx = canvas.getContext("2d");
  ctx.setTransform(r, 0, 0, r, 0, 0);
  const isLight = document.documentElement.getAttribute("data-tema") === "light";
  ctx.clearRect(0, 0, w, h);

  // Grid halus
  ctx.strokeStyle = isLight ? "rgba(0,0,0,0.05)" : "rgba(255,255,255,0.04)";
  ctx.lineWidth = 1;
  for (let gx = 0; gx < w; gx += 30) {
    ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
  }
  for (let gy = 0; gy < h; gy += 30) {
    ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
  }

  switch (sub) {
    case "usaha_gaya":
      gambarSimulasiUsahaGaya(ctx, w, h, isLight);
      break;
    case "energi_kinetik":
      gambarSimulasiEnergiKinetik(ctx, w, h, isLight);
      break;
    case "energi_potensial":
      gambarSimulasiEnergiPotensial(ctx, w, h, isLight);
      break;
    case "kekekalan_energi":
      gambarSimulasiKekekalanEnergi(ctx, w, h, isLight);
      break;
    case "daya_efisiensi":
      gambarSimulasiDayaEfisiensi(ctx, w, h, isLight);
      break;
  }

  gambarGrafikUsaha(sub, isLight);
}

function _usHudBox(ctx, x, y, w, h, isLight) {
  ctx.fillStyle = isLight ? "rgba(255,255,255,0.9)" : "rgba(15,23,42,0.82)";
  ctx.strokeStyle = isLight ? "rgba(5,150,105,0.28)" : "rgba(52,211,153,0.32)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x, y, w, h, 8);
  else ctx.rect(x, y, w, h);
  ctx.fill();
  ctx.stroke();
}

function _usPanah(ctx, x1, y1, x2, y2, warna, lebar = 2.5) {
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return;
  const ang = Math.atan2(dy, dx);
  const head = Math.min(9, len * 0.35);
  ctx.strokeStyle = warna;
  ctx.fillStyle = warna;
  ctx.lineWidth = lebar;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(ang - 0.45), y2 - head * Math.sin(ang - 0.45));
  ctx.lineTo(x2 - head * Math.cos(ang + 0.45), y2 - head * Math.sin(ang + 0.45));
  ctx.closePath();
  ctx.fill();
}

/* 1. SIMULASI USAHA OLEH GAYA */
function gambarSimulasiUsahaGaya(ctx, w, h, isLight) {
  const F = +P_USAHA.F || 80;
  const th = +P_USAHA.theta || 37;
  const s = +P_USAHA.s || 10;
  const m = +P_USAHA.m || 5;
  const mu = +P_USAHA.mu || 0;
  const rad = (th * Math.PI) / 180;
  const Fx = F * Math.cos(rad), Fy = F * Math.sin(rad);
  const N = Math.max(0, m * 10 - Fy);
  const fk = mu * N;
  const Fnet = Fx - fk;
  const Wtot = Fnet * s;

  const isSmall = w < 440;
  const groundY = h - 38;
  const padX = isSmall ? 26 : 44;
  const trackW = w - padX * 2 - 46;

  // Lantai kasar / licin
  ctx.strokeStyle = isLight ? "#334155" : "#64748b";
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(padX - 10, groundY); ctx.lineTo(w - padX + 10, groundY); ctx.stroke();
  if (mu > 0.01) {
    ctx.strokeStyle = isLight ? "rgba(180,83,9,0.45)" : "rgba(251,191,36,0.45)";
    ctx.lineWidth = 1.5;
    for (let hx = padX; hx < w - padX; hx += 12) {
      ctx.beginPath(); ctx.moveTo(hx, groundY); ctx.lineTo(hx - 6, groundY + 7); ctx.stroke();
    }
  }

  // Progress animasi berulang 0..1 sepanjang jarak s
  const cycle = (usWaktu % 4.0) / 4.0;
  const frac = Fnet > 0 ? cycle : 0.08;
  const boxW = isSmall ? 40 : 48;
  const boxH = isSmall ? 30 : 36;
  const bx = padX + frac * Math.max(40, trackW - boxW);
  const by = groundY - boxH;

  // Jejak perpindahan
  ctx.strokeStyle = isLight ? "rgba(5,150,105,0.45)" : "rgba(52,211,153,0.5)";
  ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(padX + boxW / 2, groundY + 14); ctx.lineTo(bx + boxW / 2, groundY + 14); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = isLight ? "#047857" : "#6ee7b7";
  ctx.font = "600 10px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`Δx = ${(frac * s).toFixed(1)} m / ${s} m`, (padX + bx + boxW) / 2, groundY + 26);

  // Balok
  ctx.fillStyle = isLight ? "#059669" : "#10b981";
  ctx.strokeStyle = isLight ? "#064e3b" : "#a7f3d0";
  ctx.lineWidth = 2;
  ctx.fillRect(bx, by, boxW, boxH);
  ctx.strokeRect(bx, by, boxW, boxH);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 11px Inter, sans-serif";
  ctx.fillText(`${m}kg`, bx + boxW / 2, by + boxH / 2 + 4);

  // Vektor gaya tarik F miring θ
  const originX = bx + boxW;
  const originY = by + boxH * 0.45;
  const vecLen = Math.min(isSmall ? 58 : 78, 28 + F * 0.25);
  const vx = originX + vecLen * Math.cos(rad);
  const vy = originY - vecLen * Math.sin(rad);
  // Garis bantu horizontal & sudut
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = isLight ? "rgba(15,23,42,0.3)" : "rgba(255,255,255,0.3)";
  ctx.beginPath(); ctx.moveTo(originX, originY); ctx.lineTo(originX + vecLen * 0.8, originY); ctx.stroke();
  ctx.setLineDash([]);
  _usPanah(ctx, originX, originY, vx, vy, "#f59e0b", 2.8);
  ctx.fillStyle = isLight ? "#b45309" : "#fbbf24";
  ctx.font = "bold 10px Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`F (${th}°)`, Math.min(w - 52, vx + 4), Math.max(20, vy - 2));

  // Vektor gesek f_k ke kiri jika ada
  if (fk > 0.5) {
    const fkLen = Math.min(44, 14 + fk * 0.35);
    _usPanah(ctx, bx, groundY - 6, bx - fkLen, groundY - 6, "#ef4444", 2.4);
    ctx.fillStyle = "#ef4444";
    ctx.textAlign = "right";
    ctx.fillText(`f_k`, bx - fkLen - 3, groundY - 8);
  }

  // HUD atas kiri (ringkas & anti-tabrakan)
  const hudW = isSmall ? 184 : 215;
  _usHudBox(ctx, 12, 10, hudW, 60, isLight);
  ctx.fillStyle = isLight ? "#047857" : "#34d399";
  ctx.font = "bold 11px Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("USAHA OLEH GAYA", 22, 27);
  ctx.fillStyle = isLight ? "#0f172a" : "#e2e8f0";
  ctx.font = "11px ui-monospace, monospace";
  ctx.fillText(`F_x=${Fx.toFixed(1)}N | f_k=${fk.toFixed(1)}N`, 22, 43);
  ctx.fillStyle = isLight ? "#b45309" : "#fbbf24";
  ctx.font = "bold 11px ui-monospace, monospace";
  ctx.fillText(`W_total = ${Wtot.toFixed(1)} J`, 22, 59);
}

/* 2. SIMULASI ENERGI KINETIK & TEOREMA W-ΔEk */
function gambarSimulasiEnergiKinetik(ctx, w, h, isLight) {
  const m = +P_USAHA.m || 4;
  const v0 = +P_USAHA.v0 || 4;
  const F = +P_USAHA.F || 0;
  const s = +P_USAHA.s || 12;
  const Ek0 = 0.5 * m * v0 * v0;
  const EkEnd = Math.max(0, Ek0 + F * s);
  const vEnd = Math.sqrt((2 * EkEnd) / m);
  const sEff = (F < 0 && Ek0 + F * s <= 0) ? Math.min(s, Ek0 / Math.abs(F)) : s;

  const isSmall = w < 440;
  const roadY = h - 42;
  const padX = isSmall ? 26 : 44;
  const trackW = w - padX * 2;

  // Jalan aspal
  ctx.fillStyle = isLight ? "#cbd5e1" : "#1e293b";
  ctx.fillRect(padX, roadY, trackW, 10);
  ctx.strokeStyle = isLight ? "#64748b" : "#475569";
  ctx.strokeRect(padX, roadY, trackW, 10);

  // Siklus gerak 4 detik
  const frac = (usWaktu % 4.0) / 4.0;
  const curS = frac * sEff;
  const curEk = Math.max(0, Ek0 + F * curS);
  const curV = Math.sqrt((2 * curEk) / m);

  const carW = isSmall ? 46 : 56;
  const carH = 22;
  const carX = padX + (curS / s) * Math.max(40, trackW - carW);
  const carY = roadY - carH - 4;

  // Badan mobil fisika
  ctx.fillStyle = F >= 0 ? "#10b981" : "#f59e0b";
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(carX, carY, carW, carH, 6);
  else ctx.rect(carX, carY, carW, carH);
  ctx.fill();
  // Roda
  ctx.fillStyle = isLight ? "#1e293b" : "#0f172a";
  ctx.beginPath();
  ctx.arc(carX + 11, roadY - 2, 6, 0, Math.PI * 2);
  ctx.arc(carX + carW - 11, roadY - 2, 6, 0, Math.PI * 2);
  ctx.fill();
  // Vektor kecepatan & gaya
  const vLen = Math.min(48, 8 + curV * 2.2);
  if (curV > 0.1) _usPanah(ctx, carX + carW + 2, carY + carH * 0.4, carX + carW + 2 + vLen, carY + carH * 0.4, "#38bdf8", 2.2);
  if (Math.abs(F) > 1) {
    const dir = F > 0 ? 1 : -1;
    _usPanah(ctx, carX + carW * 0.5, carY - 10, carX + carW * 0.5 + dir * 32, carY - 10, F > 0 ? "#22c55e" : "#ef4444", 2.4);
  }

  ctx.fillStyle = isLight ? "#0f172a" : "#e2e8f0";
  ctx.font = "600 10px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`v(x) = ${curV.toFixed(1)} m/s | Ek = ${curEk.toFixed(0)} J`, carX + carW / 2, roadY + 26);

  // HUD atas kiri
  const hudW = isSmall ? 196 : 225;
  _usHudBox(ctx, 12, 10, hudW, 60, isLight);
  ctx.fillStyle = isLight ? "#047857" : "#34d399";
  ctx.font = "bold 11px Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("TEOREMA USAHA–ENERGI", 22, 27);
  ctx.fillStyle = isLight ? "#0f172a" : "#e2e8f0";
  ctx.font = "11px ui-monospace, monospace";
  ctx.fillText(`Ek₀=${Ek0.toFixed(0)}J -> Ek=${EkEnd.toFixed(0)}J`, 22, 43);
  ctx.fillStyle = isLight ? "#0284c7" : "#38bdf8";
  ctx.font = "bold 11px ui-monospace, monospace";
  ctx.fillText(`v_akhir = ${vEnd.toFixed(2)} m/s`, 22, 59);
}

/* 3. SIMULASI ENERGI POTENSIAL GRAVITASI & PEGAS */
function gambarSimulasiEnergiPotensial(ctx, w, h, isLight) {
  const mode = Math.round(+P_USAHA.mode || 0);
  const m = +P_USAHA.m || 4;
  const hVal = +P_USAHA.h || 15;
  const k = +P_USAHA.k || 200;
  const xVal = +P_USAHA.x || 0.4;
  const isSmall = w < 440;

  if (mode === 0) {
    // Mode Gravitasi: benda di menara ketinggian h berosilasi naik-turun / jatuh pantul
    const groundY = h - 32;
    const topY = 44;
    const maxH = 30.0;
    const spanPx = groundY - topY;
    const targetY = groundY - (hVal / maxH) * (spanPx - 26);

    // Tiang ukur ketinggian
    const poleX = isSmall ? w * 0.48 : w * 0.56;
    ctx.strokeStyle = isLight ? "#64748b" : "#475569";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(poleX, topY); ctx.lineTo(poleX, groundY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(40, groundY); ctx.lineTo(w - 30, groundY); ctx.stroke();

    // Beban massa
    const bobW = 40, bobH = 28;
    const bobX = poleX + 26;
    const frac = 0.5 + 0.5 * Math.cos(usWaktu * 1.6);
    const curY = groundY - bobH - (groundY - bobH - targetY) * (0.25 + 0.75 * frac);
    const curH = ((groundY - bobH - curY) / (spanPx - 26)) * maxH;

    // Tali katrol
    ctx.strokeStyle = isLight ? "#059669" : "#34d399";
    ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(bobX + bobW / 2, topY); ctx.lineTo(bobX + bobW / 2, curY); ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#10b981";
    ctx.fillRect(bobX, curY, bobW, bobH);
    ctx.fillStyle = "#fff";
    ctx.font = "bold 10px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${m}kg`, bobX + bobW / 2, curY + 18);

    ctx.fillStyle = isLight ? "#047857" : "#6ee7b7";
    ctx.font = "600 10px Inter, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`h = ${curH.toFixed(1)} m`, bobX + bobW + 6, curY + 18);

    const Ep = m * 10 * hVal;
    _usHudBox(ctx, 12, 10, isSmall ? 176 : 210, 60, isLight);
    ctx.fillStyle = isLight ? "#047857" : "#34d399";
    ctx.font = "bold 11px Inter, sans-serif";
    ctx.fillText("EP GRAVITASI (m·g·h)", 22, 27);
    ctx.fillStyle = isLight ? "#0f172a" : "#e2e8f0";
    ctx.font = "11px ui-monospace, monospace";
    ctx.fillText(`m=${m}kg | h_maks=${hVal}m`, 22, 43);
    ctx.fillStyle = isLight ? "#b45309" : "#fbbf24";
    ctx.font = "bold 11px ui-monospace, monospace";
    ctx.fillText(`Ep_maks = ${Ep.toFixed(1)} J`, 22, 59);
  } else {
    // Mode Pegas Elastis
    const wallX = isSmall ? 34 : 52;
    const floorY = h - 42;
    ctx.strokeStyle = isLight ? "#334155" : "#64748b";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(wallX, 75); ctx.lineTo(wallX, floorY); ctx.lineTo(w - 26, floorY); ctx.stroke();

    const eqX = wallX + (w - wallX - 60) * 0.45;
    const maxAmpPx = Math.min(110, (w - wallX - 90) * 0.45);
    const xCur = xVal * Math.cos(usWaktu * Math.sqrt(k / Math.max(0.5, m)) * 0.45);
    const blockX = eqX + xCur * maxAmpPx;
    const blockY = floorY - 36;

    // Garis setimbang x = 0
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = isLight ? "rgba(2,132,199,0.5)" : "rgba(56,189,248,0.5)";
    ctx.beginPath(); ctx.moveTo(eqX + 18, 86); ctx.lineTo(eqX + 18, floorY + 12); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = isLight ? "#0284c7" : "#38bdf8";
    ctx.font = "10px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("x=0", eqX + 18, floorY + 24);

    // Koil pegas zig-zag
    const coils = 12;
    const startX = wallX;
    const endX = blockX;
    ctx.strokeStyle = isLight ? "#059669" : "#34d399";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(startX, floorY - 18);
    for (let i = 1; i < coils; i++) {
      const px = startX + ((endX - startX) * i) / coils;
      const py = floorY - 18 + (i % 2 === 0 ? -10 : 10);
      ctx.lineTo(px, py);
    }
    ctx.lineTo(endX, floorY - 18);
    ctx.stroke();

    // Balok pegas
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(blockX, blockY, 36, 36);
    ctx.fillStyle = "#fff";
    ctx.font = "bold 10px Inter, sans-serif";
    ctx.fillText(`${m}kg`, blockX + 18, blockY + 22);

    const Epp = 0.5 * k * xVal * xVal;
    _usHudBox(ctx, 12, 10, isSmall ? 184 : 220, 60, isLight);
    ctx.fillStyle = isLight ? "#047857" : "#34d399";
    ctx.font = "bold 11px Inter, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("EP PEGAS (½·k·x²)", 22, 27);
    ctx.fillStyle = isLight ? "#0f172a" : "#e2e8f0";
    ctx.font = "11px ui-monospace, monospace";
    ctx.fillText(`k=${k} N/m | x=${xVal.toFixed(2)} m`, 22, 43);
    ctx.fillStyle = isLight ? "#b45309" : "#fbbf24";
    ctx.font = "bold 11px ui-monospace, monospace";
    ctx.fillText(`Ep_maks = ${Epp.toFixed(2)} J`, 22, 59);
  }
}

/* 4. SIMULASI KEKEKALAN ENERGI MEKANIK (ROLLER COASTER) */
function gambarSimulasiKekekalanEnergi(ctx, w, h, isLight) {
  const m = +P_USAHA.m || 2;
  const h1 = +P_USAHA.h1 || 20;
  const v1 = +P_USAHA.v1 || 0;
  const h2 = +P_USAHA.h2 || 8;
  const mu = +P_USAHA.mu || 0;

  const isSmall = w < 440;
  const baseLine = h - 30;
  const topSpace = 80;
  const maxH = 32.0;
  const scaleY = (baseLine - topSpace) / maxH;
  const leftX = isSmall ? 24 : 36;
  const rightX = w - (isSmall ? 24 : 36);
  const spanX = rightX - leftX;

  // Profil tinggi lintasan halus u in [0, 1]: dari h1 turun ke 0 (lembah u=0.5), naik ke h2 (u=1)
  const heightAt = (u) => {
    if (u <= 0.5) {
      const k = u / 0.5;
      return h1 * 0.5 * (1 + Math.cos(k * Math.PI));
    }
    const k = (u - 0.5) / 0.5;
    return h2 * 0.5 * (1 - Math.cos(k * Math.PI));
  };

  // Gambar rel bukit-lembah
  ctx.beginPath();
  for (let i = 0; i <= 80; i++) {
    const u = i / 80;
    const px = leftX + u * spanX;
    const py = baseLine - heightAt(u) * scaleY;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = isLight ? "#059669" : "#34d399";
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Garis acuan lantai h = 0
  ctx.setLineDash([5, 5]);
  ctx.strokeStyle = isLight ? "rgba(15,23,42,0.2)" : "rgba(255,255,255,0.2)";
  ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(leftX, baseLine); ctx.lineTo(rightX, baseLine); ctx.stroke();
  ctx.setLineDash([]);

  // Hitung posisi peluncur sepanjang rel
  const Em1 = m * 10 * h1 + 0.5 * m * v1 * v1;
  const totalLen = Math.max(4, (h1 + h2) * 1.6);
  const uAnim = (usWaktu % 4.5) / 4.5;
  // Cek batas maksimum u yang sanggup dicapai bila Em kurang untuk h2
  let uCart = uAnim;
  const EthFull = Math.min(Em1, mu * m * 10 * 0.72 * totalLen);
  const Em2 = Em1 - EthFull;
  const hMaxReach = Em2 / (m * 10);
  if (hCartCheck(uCart) > hMaxReach) {
    // Temukan titik berbalik di sisi kanan
    let uLim = 0.5;
    for (let t = 0.5; t <= 1.0; t += 0.01) {
      if (heightAt(t) <= hMaxReach) uLim = t;
    }
    uCart = Math.min(uCart, uLim);
  }
  function hCartCheck(u) { return heightAt(u); }

  const hCur = heightAt(uCart);
  const EthCur = uCart * EthFull;
  const EpCur = m * 10 * hCur;
  const EkCur = Math.max(0, Em1 - EthCur - EpCur);
  const vCur = Math.sqrt((2 * EkCur) / m);

  const cx = leftX + uCart * spanX;
  const cy = baseLine - hCur * scaleY;

  ctx.beginPath();
  ctx.arc(cx, cy - 6, 8, 0, Math.PI * 2);
  ctx.fillStyle = "#f59e0b";
  ctx.fill();
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 2;
  ctx.stroke();

  const lblTxt = `h=${hCur.toFixed(1)}m | v=${vCur.toFixed(1)}m/s`;
  ctx.font = "bold 10px Inter, sans-serif";
  const lblW = ctx.measureText(lblTxt).width + 10;
  const lblX = Math.max(8 + lblW * 0.5, Math.min(w - 8 - lblW * 0.5, cx));
  const lblY = cy < 98 ? cy + 20 : cy - 24;
  ctx.fillStyle = isLight ? "rgba(255,255,255,0.88)" : "rgba(15,23,42,0.85)";
  ctx.fillRect(lblX - lblW * 0.5, lblY - 10, lblW, 15);
  ctx.fillStyle = isLight ? "#0f172a" : "#e2e8f0";
  ctx.textAlign = "center";
  ctx.fillText(lblTxt, lblX, lblY + 1);

  const hudW = isSmall ? 188 : 230;
  _usHudBox(ctx, 12, 10, hudW, 60, isLight);
  ctx.fillStyle = isLight ? "#047857" : "#34d399";
  ctx.font = "bold 11px Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("KEKEKALAN ENERGI MEKANIK", 22, 27);
  ctx.fillStyle = isLight ? "#0f172a" : "#e2e8f0";
  ctx.font = "11px ui-monospace, monospace";
  ctx.fillText(`Ep=${EpCur.toFixed(0)}J | Ek=${EkCur.toFixed(0)}J`, 22, 43);
  ctx.fillStyle = isLight ? "#b45309" : "#fbbf24";
  ctx.font = "bold 11px ui-monospace, monospace";
  ctx.fillText(`Em₁ = ${Em1.toFixed(0)} J${mu > 0 ? " (gesek)" : " (kekal)"}`, 22, 59);
}

/* 5. SIMULASI DAYA MEKANIK & EFISIENSI DEREK */
function gambarSimulasiDayaEfisiensi(ctx, w, h, isLight) {
  const m = +P_USAHA.m || 100;
  const hAngkat = +P_USAHA.h || 12;
  const tAngkat = +P_USAHA.t || 6;
  const Pin = +P_USAHA.P_in || 2500;
  const Wout = m * 10 * hAngkat;
  const Pout = Wout / tAngkat;
  const eff = Pin > 0 ? Math.min(100, (Pout / Pin) * 100) : 0;

  const isSmall = w < 440;
  const groundY = h - 28;
  const craneTop = 28;
  const hudW = isSmall ? 186 : 225;
  const mastX = Math.max(hudW + 28, w * (isSmall ? 0.70 : 0.56));
  const boomEnd = Math.min(w - 22, mastX + (isSmall ? 72 : 130));
  const hookX = mastX + (boomEnd - mastX) * 0.62;

  // Tiang derek & lengan horizontal (bebas dari area HUD kiri atas)
  ctx.strokeStyle = isLight ? "#475569" : "#94a3b8";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(mastX, groundY);
  ctx.lineTo(mastX, craneTop);
  ctx.lineTo(boomEnd, craneTop);
  ctx.stroke();

  // Lantai
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(20, groundY); ctx.lineTo(w - 20, groundY); ctx.stroke();

  // Animasi pengangkatan beban proporsional terhadap Δt
  const frac = (usWaktu % Math.max(1.5, Math.min(6.0, tAngkat))) / Math.max(1.5, Math.min(6.0, tAngkat));
  const liftSpan = (groundY - 40) - (craneTop + 34);
  const boxY = (groundY - 34) - frac * liftSpan * Math.min(1.0, hAngkat / 28);

  // Kabel baja derek
  ctx.strokeStyle = isLight ? "#059669" : "#34d399";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(hookX, craneTop);
  ctx.lineTo(hookX, boxY);
  ctx.stroke();

  // Peti beban
  ctx.fillStyle = Pout > Pin ? "#ef4444" : "#10b981";
  ctx.fillRect(hookX - 22, boxY, 44, 30);
  ctx.fillStyle = "#fff";
  ctx.font = "bold 10px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`${m}kg`, hookX, boxY + 19);

  // Label tinggi h tepat di bawah garis angkat (bebas dari tiang derek)
  ctx.fillStyle = isLight ? "#047857" : "#6ee7b7";
  ctx.font = "600 10px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`h = ${hAngkat} m`, hookX, groundY + 16);

  _usHudBox(ctx, 12, 10, hudW, 60, isLight);
  ctx.textAlign = "left";
  ctx.fillStyle = isLight ? "#047857" : "#34d399";
  ctx.font = "bold 11px Inter, sans-serif";
  ctx.fillText("DAYA & EFISIENSI DEREK", 22, 27);
  ctx.fillStyle = isLight ? "#0f172a" : "#e2e8f0";
  ctx.font = "11px ui-monospace, monospace";
  ctx.fillText(`P_out=${Pout.toFixed(0)}W / P_in=${Pin}W`, 22, 43);
  ctx.fillStyle = Pout > Pin ? "#ef4444" : (isLight ? "#b45309" : "#fbbf24");
  ctx.font = "bold 11px ui-monospace, monospace";
  ctx.fillText(Pout > Pin ? "OVERLOAD (P_out > P_in)!" : `Efisiensi η = ${eff.toFixed(1)}%`, 22, 59);
}

/* 6. VISUALISASI KANVAS GRAFIK USAHA & ENERGI (GRAFIK 1 & GRAFIK 2) */
function gambarGrafikUsaha(sub, isLight) {
  gambarGrafikUsaha1(sub, isLight);
  gambarGrafikUsaha2(sub, isLight);
}

function gambarGrafikUsaha1(sub, isLight) {
  const canvas = $("#cUsahaGrafik1");
  if (!canvas) return;
  const r = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 300;
  const h = canvas.clientHeight || 220;

  if (canvas.width !== Math.round(w * r) || canvas.height !== Math.round(h * r)) {
    canvas.width = Math.round(w * r);
    canvas.height = Math.round(h * r);
  }

  const ctx = canvas.getContext("2d");
  ctx.setTransform(r, 0, 0, r, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const padL = 42, padR = 14, padT = 26, padB = 26;
  const graphW = w - padL - padR;
  const graphH = h - padT - padB;
  const baseY = padT + graphH;

  // Sumbu
  ctx.strokeStyle = isLight ? "rgba(0,0,0,0.14)" : "rgba(255,255,255,0.14)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padL, padT); ctx.lineTo(padL, baseY); ctx.lineTo(padL + graphW, baseY);
  ctx.stroke();

  ctx.font = "bold 11px Inter, sans-serif";
  ctx.fillStyle = isLight ? "#047857" : "#34d399";
  ctx.textAlign = "left";

  let xLabel = "Posisi";
  const maxTitleW = Math.max(80, w - padL - 8);
  if (sub === "usaha_gaya") {
    ctx.fillText("Grafik F_net(x) & Usaha W", padL, 16, maxTitleW);
    xLabel = "Perpindahan s (m)";
    const F = +P_USAHA.F || 80, th = +P_USAHA.theta || 37, s = +P_USAHA.s || 10, m = +P_USAHA.m || 5, mu = +P_USAHA.mu || 0;
    const rad = (th * Math.PI) / 180;
    const Fnet = F * Math.cos(rad) - mu * Math.max(0, m * 10 - F * Math.sin(rad));
    const maxF = 200;
    const barW = (s / 30) * graphW;
    const midY = padT + graphH * 0.65;
    const barH = (Fnet / maxF) * (graphH * 0.55);

    ctx.strokeStyle = isLight ? "rgba(0,0,0,0.2)" : "rgba(255,255,255,0.2)";
    ctx.beginPath(); ctx.moveTo(padL, midY); ctx.lineTo(padL + graphW, midY); ctx.stroke();

    ctx.fillStyle = Fnet >= 0 ? "rgba(16,185,129,0.28)" : "rgba(239,68,68,0.28)";
    ctx.strokeStyle = Fnet >= 0 ? "#10b981" : "#ef4444";
    ctx.lineWidth = 2;
    const ry = Fnet >= 0 ? midY - barH : midY;
    ctx.fillRect(padL, ry, barW, Math.abs(barH));
    ctx.strokeRect(padL, ry, barW, Math.abs(barH));
  } else if (sub === "energi_kinetik") {
    ctx.fillText("Kurva Ek(v) = ½mv²", padL, 16, maxTitleW);
    xLabel = "Kecepatan v (m/s)";
    const m = +P_USAHA.m || 4, v0 = +P_USAHA.v0 || 4, F = +P_USAHA.F || 0, s = +P_USAHA.s || 12;
    const Ek0 = 0.5 * m * v0 * v0;
    const Ek1 = Math.max(0, Ek0 + F * s);
    const v1 = Math.sqrt((2 * Ek1) / m);
    const vMax = Math.max(25, v1 * 1.2);
    const ekMax = Math.max(400, 0.5 * m * vMax * vMax);

    ctx.beginPath();
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2.4;
    for (let px = 0; px <= graphW; px += 3) {
      const vv = (px / graphW) * vMax;
      const eVal = 0.5 * m * vv * vv;
      const sy = baseY - Math.min(graphH, (eVal / ekMax) * graphH);
      if (px === 0) ctx.moveTo(padL + px, sy);
      else ctx.lineTo(padL + px, sy);
    }
    ctx.stroke();

    // Titik Ek0 & Ek1
    [[v0, Ek0, "#f59e0b"], [v1, Ek1, "#10b981"]].forEach(([vv, ee, col]) => {
      const px = padL + (vv / vMax) * graphW;
      const py = baseY - Math.min(graphH, (ee / ekMax) * graphH);
      ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill();
    });
  } else if (sub === "energi_potensial") {
    const mode = Math.round(+P_USAHA.mode || 0);
    if (mode === 0) {
      ctx.fillText("Kurva Ep(h) = m·g·h", padL, 16, maxTitleW);
      xLabel = "Ketinggian h (m)";
      const m = +P_USAHA.m || 4, hVal = +P_USAHA.h || 15;
      const eMax = m * 10 * 30;
      ctx.beginPath();
      ctx.strokeStyle = "#10b981";
      ctx.lineWidth = 2.4;
      ctx.moveTo(padL, baseY);
      ctx.lineTo(padL + graphW, padT + graphH * 0.1);
      ctx.stroke();
      const px = padL + (hVal / 30) * graphW;
      const py = baseY - ((m * 10 * hVal) / eMax) * (graphH * 0.9);
      ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fillStyle = "#f59e0b"; ctx.fill();
    } else {
      ctx.fillText("Kurva Ep_p(x) = ½kx²", padL, 16, maxTitleW);
      xLabel = "Simpangan x (m)";
      const k = +P_USAHA.k || 200, xVal = +P_USAHA.x || 0.4;
      const eMax = 0.5 * k * 1.0 * 1.0;
      ctx.beginPath();
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 2.4;
      for (let px = 0; px <= graphW; px += 3) {
        const xv = px / graphW;
        const ev = 0.5 * k * xv * xv;
        const sy = baseY - (ev / eMax) * (graphH * 0.9);
        if (px === 0) ctx.moveTo(padL + px, sy);
        else ctx.lineTo(padL + px, sy);
      }
      ctx.stroke();
      const px = padL + xVal * graphW;
      const py = baseY - ((0.5 * k * xVal * xVal) / eMax) * (graphH * 0.9);
      ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fillStyle = "#10b981"; ctx.fill();
    }
  } else if (sub === "kekekalan_energi") {
    ctx.fillText("Profil Ep(x) & Ek(x) Rel", padL, 16, maxTitleW);
    xLabel = "Lintasan (Kiri -> Lembah -> Kanan)";
    const m = +P_USAHA.m || 2, h1 = +P_USAHA.h1 || 20, v1 = +P_USAHA.v1 || 0, h2 = +P_USAHA.h2 || 8, mu = +P_USAHA.mu || 0;
    const Em1 = Math.max(1, m * 10 * h1 + 0.5 * m * v1 * v1);
    const totalLen = Math.max(4, (h1 + h2) * 1.6);
    const EthFull = Math.min(Em1, mu * m * 10 * 0.72 * totalLen);
    const hAt = u => u <= 0.5 ? h1 * 0.5 * (1 + Math.cos((u / 0.5) * Math.PI)) : h2 * 0.5 * (1 - Math.cos(((u - 0.5) / 0.5) * Math.PI));

    // Kurva Ep
    ctx.beginPath(); ctx.strokeStyle = "#10b981"; ctx.lineWidth = 2.2;
    for (let px = 0; px <= graphW; px += 3) {
      const u = px / graphW;
      const ep = m * 10 * hAt(u);
      const sy = baseY - Math.min(graphH * 0.92, (ep / Em1) * (graphH * 0.9));
      if (px === 0) ctx.moveTo(padL + px, sy); else ctx.lineTo(padL + px, sy);
    }
    ctx.stroke();

    // Kurva Ek
    ctx.beginPath(); ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2.2;
    for (let px = 0; px <= graphW; px += 3) {
      const u = px / graphW;
      const ek = Math.max(0, Em1 - u * EthFull - m * 10 * hAt(u));
      const sy = baseY - Math.min(graphH * 0.92, (ek / Em1) * (graphH * 0.9));
      if (px === 0) ctx.moveTo(padL + px, sy); else ctx.lineTo(padL + px, sy);
    }
    ctx.stroke();
  } else if (sub === "daya_efisiensi") {
    ctx.fillText("Kurva Daya P_out(t) = W/Δt", padL, 16, maxTitleW);
    xLabel = "Waktu Angkat Δt (s)";
    const m = +P_USAHA.m || 100, hAngkat = +P_USAHA.h || 12, tAngkat = +P_USAHA.t || 6;
    const W = m * 10 * hAngkat;
    const pMax = Math.max(5000, W / 1.5);
    ctx.beginPath(); ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.4;
    for (let px = 0; px <= graphW; px += 3) {
      const tt = 1 + (px / graphW) * 29;
      const pp = W / tt;
      const sy = baseY - Math.min(graphH * 0.92, (pp / pMax) * (graphH * 0.9));
      if (px === 0) ctx.moveTo(padL + px, sy); else ctx.lineTo(padL + px, sy);
    }
    ctx.stroke();
    const px = padL + ((tAngkat - 1) / 29) * graphW;
    const py = baseY - Math.min(graphH * 0.92, ((W / tAngkat) / pMax) * (graphH * 0.9));
    ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fillStyle = "#f59e0b"; ctx.fill();
  }

  ctx.fillStyle = isLight ? "#64748b" : "#94a3b8";
  ctx.font = "9px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(xLabel, padL + graphW * 0.5, h - 6);
}

function gambarGrafikUsaha2(sub, isLight) {
  const canvas = $("#cUsahaGrafik2");
  if (!canvas) return;
  const r = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 300;
  const h = canvas.clientHeight || 220;

  if (canvas.width !== Math.round(w * r) || canvas.height !== Math.round(h * r)) {
    canvas.width = Math.round(w * r);
    canvas.height = Math.round(h * r);
  }

  const ctx = canvas.getContext("2d");
  ctx.setTransform(r, 0, 0, r, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const padL = 36, padR = 14, padT = 28, padB = 28;
  const graphW = w - padL - padR;
  const graphH = h - padT - padB;
  const baseY = padT + graphH;

  ctx.strokeStyle = isLight ? "rgba(0,0,0,0.14)" : "rgba(255,255,255,0.14)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padL, padT); ctx.lineTo(padL, baseY); ctx.lineTo(padL + graphW, baseY);
  ctx.stroke();

  let title = "Perbandingan Energi";
  let bars = [];

  if (sub === "usaha_gaya") {
    title = "Rincian Usaha (Joule)";
    const F = +P_USAHA.F || 80, th = +P_USAHA.theta || 37, s = +P_USAHA.s || 10, m = +P_USAHA.m || 5, mu = +P_USAHA.mu || 0;
    const rad = (th * Math.PI) / 180;
    const WF = F * Math.cos(rad) * s;
    const Wf = mu * Math.max(0, m * 10 - F * Math.sin(rad)) * s;
    const Wtot = WF - Wf;
    bars = [
      { label: "W_F", val: WF, col: "#10b981" },
      { label: "|W_ges|", val: Wf, col: "#ef4444" },
      { label: "W_tot", val: Math.max(0, Wtot), col: "#f59e0b" }
    ];
  } else if (sub === "energi_kinetik") {
    title = "Teorema W_net = Ek − Ek₀ (J)";
    const m = +P_USAHA.m || 4, v0 = +P_USAHA.v0 || 4, F = +P_USAHA.F || 0, s = +P_USAHA.s || 12;
    const Ek0 = 0.5 * m * v0 * v0;
    const Ek1 = Math.max(0, Ek0 + F * s);
    bars = [
      { label: "Ek₀", val: Ek0, col: "#38bdf8" },
      { label: "|W|", val: Math.abs(Ek1 - Ek0), col: F >= 0 ? "#10b981" : "#ef4444" },
      { label: "Ek", val: Ek1, col: "#f59e0b" }
    ];
  } else if (sub === "energi_potensial") {
    const mode = Math.round(+P_USAHA.mode || 0);
    const m = +P_USAHA.m || 4, hVal = +P_USAHA.h || 15, k = +P_USAHA.k || 200, xVal = +P_USAHA.x || 0.4;
    if (mode === 0) {
      title = "Konversi Ep -> Ek di Tanah (J)";
      const Ep = m * 10 * hVal;
      bars = [
        { label: "Ep(h)", val: Ep, col: "#10b981" },
        { label: "Ek(0)", val: Ep, col: "#f59e0b" }
      ];
    } else {
      title = "Energi Pegas ½kx² (J)";
      const Epp = 0.5 * k * xVal * xVal;
      bars = [
        { label: "Ep_pegas", val: Epp, col: "#10b981" },
        { label: "Ek_lontar", val: Epp, col: "#38bdf8" }
      ];
    }
  } else if (sub === "kekekalan_energi") {
    title = "Neraca Energi Awal vs Uji (J)";
    const m = +P_USAHA.m || 2, h1 = +P_USAHA.h1 || 20, v1 = +P_USAHA.v1 || 0, h2 = +P_USAHA.h2 || 8, mu = +P_USAHA.mu || 0;
    const Em1 = m * 10 * h1 + 0.5 * m * v1 * v1;
    const Eth = Math.min(Em1, mu * m * 10 * 0.72 * Math.max(4, (h1 + h2) * 1.6));
    const Ep2 = m * 10 * h2;
    const Ek2 = Math.max(0, Em1 - Eth - Ep2);
    bars = [
      { label: "Em₁", val: Em1, col: "#38bdf8" },
      { label: "Ep₂", val: Math.min(Em1, Ep2), col: "#10b981" },
      { label: "Ek₂", val: Ek2, col: "#f59e0b" },
      { label: "E_panas", val: Eth, col: "#ef4444" }
    ];
  } else if (sub === "daya_efisiensi") {
    title = "Aliran Daya Mesin (Watt)";
    const m = +P_USAHA.m || 100, hAngkat = +P_USAHA.h || 12, tAngkat = +P_USAHA.t || 6, Pin = +P_USAHA.P_in || 2500;
    const Pout = (m * 10 * hAngkat) / tAngkat;
    const Prugi = Math.max(0, Pin - Pout);
    bars = [
      { label: "P_in", val: Pin, col: "#38bdf8" },
      { label: "P_out", val: Pout, col: Pout > Pin ? "#ef4444" : "#10b981" },
      { label: "P_rugi", val: Prugi, col: "#f59e0b" }
    ];
  }

  ctx.font = "bold 11px Inter, sans-serif";
  ctx.fillStyle = isLight ? "#047857" : "#34d399";
  ctx.textAlign = "left";
  ctx.fillText(title, padL, 16, Math.max(80, w - padL - 8));

  const maxV = Math.max(1, ...bars.map(b => b.val));
  const slotW = graphW / bars.length;
  const bW = Math.min(38, slotW * 0.55);

  bars.forEach((b, i) => {
    const bh = (b.val / maxV) * (graphH * 0.82);
    const bx = padL + i * slotW + (slotW - bW) * 0.5;
    const by = baseY - bh;
    ctx.fillStyle = b.col;
    ctx.fillRect(bx, by, bW, bh);

    ctx.fillStyle = isLight ? "#0f172a" : "#e2e8f0";
    ctx.font = "bold 9px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(b.val >= 1000 ? `${(b.val / 1000).toFixed(1)}k` : `${b.val.toFixed(0)}`, bx + bW / 2, Math.max(padT + 8, by - 4));

    ctx.fillStyle = isLight ? "#475569" : "#94a3b8";
    ctx.font = "9px Inter, sans-serif";
    ctx.fillText(b.label, bx + bW / 2, baseY + 13);
  });
}

window.pilihSubBabUsaha = pilihSubBabUsaha;
window.bangunSubBabNavUsaha = bangunSubBabNavUsaha;
window.mulaiAnimasiUsaha = mulaiAnimasiUsaha;
window.stopAnimasiUsaha = stopAnimasiUsaha;
