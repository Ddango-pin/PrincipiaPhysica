/* Latihan Soal, Review Pembahasan, Statistik, dan Streak. Berdiri sendiri; memakai elemen #latihan, #review, & #statistik. */
(() => {
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const api = async (u, body) => {
    const r = await fetch(u, body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {});
    if (!r.ok) throw new Error(r.status);
    return r.json();
  };
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const VIEW = {
    latihan: [$("#latihan"), "Latihan Soal"],
    review: [$("#review"), "Review Pembahasan"],
    statistik: [$("#statistik"), "Statistik Belajar"]
  };
  let L = { bab: null, n: 5 };   // state latihan
  let S = { data: null, bab: null, bulan: null }; // state statistik
  let R = { semuaSesi: [], sesiId: null, detail: null, filterBab: "semua", filterStatus: "semua" }; // state review

  /* ---------- Routing (hash #latihan / #review / #statistik) ---------- */
  function rute() {
    const h = location.hash.slice(1), v = VIEW[h];
    for (const k in VIEW) if (VIEW[k][0]) VIEW[k][0].hidden = k !== h;
    document.querySelectorAll(".nav-latihan a").forEach(a => a.classList.toggle("aktif", a.hash === location.hash));
    if (!v) return;
    ["#beranda", "#gerak", "#dinamika", "#usaha", "#termodinamika", "#optik", "#listrik", "#fluida", "#tegar", "#gelombang"].forEach(s => { const e = $(s); if (e) e.hidden = true; });
    $("#kembali").hidden = false;
    $("#judulAtas").textContent = v[1];
    scrollTo(0, 0);
    if (h === "latihan") setup();
    else if (h === "review") review();
    else if (h === "statistik") statistik();
  }

  async function muatStreak() {
    try { const s = await api("/api/latihan/streak"); tampilStreak(s); } catch (e) { /* server lama: abaikan */ }
  }
  function tampilStreak(s) {
    const el = $("#ltStreak");
    if (!el) return;
    el.textContent = `Streak ${s.saat_ini}`;
    el.classList.toggle("mati", s.saat_ini === 0);
    el.title = s.saat_ini ? `Streak ${s.saat_ini} hari berturut-turut` + (s.hari_ini ? "" : " — kerjakan soal hari ini agar tidak putus!") : "Kerjakan soal hari ini untuk memulai streak";
  }

  /* ---------- Latihan: pilih bab & jumlah soal ---------- */
  async function setup() {
    const box = VIEW.latihan[0];
    box.innerHTML = `<div class="panel lt"><p>Memuat…</p></div>`;
    const { bab } = await api("/api/latihan/bab");
    if (!L.bab || !bab.some(b => b.id === L.bab)) L.bab = bab[0].id;
    box.innerHTML = `<div class="panel lt">
      <h2>Latihan Soal</h2>
      <p class="lt-sub">Pilih bab dan jumlah soal. Hasilnya otomatis dinilai dan masuk ke menu Review &amp; Statistik.</p>
      <h3>Bab</h3><div class="lt-grup" id="ltBab">${bab.map(b => `<button class="lt-chip" data-v="${b.id}">${esc(b.judul)}<small>${b.jumlah} soal tersedia</small></button>`).join("")}</div>
      <h3>Jumlah soal</h3><div class="lt-grup" id="ltN"><button class="lt-chip" data-v="5">5 soal</button><button class="lt-chip" data-v="10">10 soal</button><button class="lt-chip" data-v="20">20 soal</button></div>
      <button class="tombol utama" id="ltMulai">Mulai Latihan</button></div>`;
    const tandai = (sel, val) => box.querySelectorAll(sel + " .lt-chip").forEach(c => c.classList.toggle("aktif", c.dataset.v == val));
    tandai("#ltBab", L.bab); tandai("#ltN", L.n);
    box.querySelector("#ltBab").onclick = e => { const c = e.target.closest(".lt-chip"); if (c) { L.bab = c.dataset.v; tandai("#ltBab", L.bab); } };
    box.querySelector("#ltN").onclick = e => { const c = e.target.closest(".lt-chip"); if (c) { L.n = +c.dataset.v; tandai("#ltN", L.n); } };
    box.querySelector("#ltMulai").onclick = mulai;
  }

  /* ---------- Mengerjakan soal ---------- */
  async function mulai() {
    const d = await api(`/api/latihan/soal?bab=${L.bab}&n=${L.n}`);
    Object.assign(L, { soal: d.soal, jwb: {}, i: 0, t0: Date.now() });
    soal();
  }
  function soal() {
    const s = L.soal[L.i], n = L.soal.length, akhir = L.i === n - 1;
    const box = VIEW.latihan[0];
    box.innerHTML = `<div class="panel lt">
      <div class="lt-kepala"><span>Soal ${L.i + 1} / ${n} · ${esc(s.sub)}</span><span>${Object.keys(L.jwb).length} terjawab</span></div>
      <div class="lt-bar"><i style="width:${(L.i + 1) / n * 100}%"></i></div>
      <p class="lt-soal">${esc(s.soal)}</p>
      <div class="lt-opsi">${s.opsi.map((o, k) => `<button class="lt-pil ${L.jwb[s.id] === k ? "aktif" : ""}" data-k="${k}"><b>${"ABCD"[k]}</b>${esc(o)}</button>`).join("")}</div>
      <div class="lt-nav"><button class="tombol" id="ltPrev" ${L.i ? "" : "disabled"}>Sebelumnya</button>
      <button class="tombol utama" id="ltNext">${akhir ? "Selesai & Nilai" : "Berikutnya"}</button></div></div>`;
    box.querySelector(".lt-opsi").onclick = e => {
      const b = e.target.closest(".lt-pil"); if (!b) return;
      L.jwb[s.id] = +b.dataset.k; soal();
    };
    box.querySelector("#ltPrev").onclick = () => { L.i--; soal(); };
    box.querySelector("#ltNext").onclick = () => akhir ? kirim() : (L.i++, soal());
  }

  async function kirim() {
    const kosong = L.soal.length - Object.keys(L.jwb).length;
    if (kosong && !confirm(`${kosong} soal belum dijawab dan akan dihitung salah. Tetap selesaikan?`)) return;
    const hasil = await api("/api/latihan/kirim", {
      bab: L.bab, durasi: Math.round((Date.now() - L.t0) / 1000),
      jawaban: Object.fromEntries(L.soal.map(s => [s.id, L.jwb[s.id] ?? -1]))
    });
    tampilStreak(hasil.streak);
    if (hasil.sesi_id) R.sesiId = hasil.sesi_id;
    if (window.PrincipiaBadges && typeof window.PrincipiaBadges.recordLatihan === "function") {
      window.PrincipiaBadges.recordLatihan(hasil);
    }
    if (typeof window.perbaruiPenguasaanBeranda === "function") {
      window.perbaruiPenguasaanBeranda();
    }
    ringkasan(hasil);
  }

  function ringkasan(h) {
    const box = VIEW.latihan[0];
    box.innerHTML = `<div class="panel lt">
      <div class="lt-skor"><strong>${h.nilai}</strong><span>${h.benar} dari ${h.jumlah} soal benar</span></div>
      <p class="lt-streak-info">Streak harian: <b>${h.streak.saat_ini} hari</b> (rekor ${h.streak.terpanjang} hari)</p>
      <div class="lt-nav" style="justify-content:center; gap:12px;">
        <button class="tombol utama" id="ltUlang">Latihan Lagi</button>
        <a class="tombol" href="#review" id="ltLihatReview">Buka di Menu Review</a>
        <a class="tombol" href="#statistik">Lihat Statistik</a>
      </div>
      <h3 style="margin-top:28px;">Ringkasan Pembahasan Cepat</h3>
      ${h.rinci.map((r, i) => `<div class="lt-bahas ${r.benar ? "ok" : "salah"}">
        <b>${i + 1}. ${esc(r.soal)}</b>
        <span>Jawabanmu: ${r.dipilih < 0 ? "<i>kosong</i>" : esc(r.opsi[r.dipilih])} (${r.benar ? "benar" : "salah"})</span>
        ${r.benar ? "" : `<span>Jawaban benar: ${esc(r.opsi[r.kunci])}</span>`}
        <em>${esc(r.bahas)}</em></div>`).join("")}</div>`;
    box.querySelector("#ltUlang").onclick = setup;
    scrollTo(0, 0);
  }

  /* ---------- Menu Review: Hasil Latihan & Pembahasan Soal ---------- */
  async function review() {
    const box = VIEW.review[0];
    box.innerHTML = `<div class="panel lt"><p>Memuat riwayat latihan…</p></div>`;
    try {
      const { sesi } = await api("/api/latihan/review");
      R.semuaSesi = sesi || [];
      if (!R.semuaSesi.length) {
        box.innerHTML = `
          <div class="panel lt" style="text-align:center; padding:48px 24px;">
            <h2>Belum Ada Riwayat Latihan</h2>
            <p class="lt-sub" style="max-width:520px; margin:0 auto 24px;">
              Anda belum memiliki sesi latihan yang selesai. Silakan kerjakan soal di menu <b>Latihan</b> terlebih dahulu untuk membuka analisis pengerjaan dan pembahasan mendalam di sini.
            </p>
            <a class="tombol utama" href="#latihan" style="text-decoration:none;">Mulai Latihan Soal Sekarang →</a>
          </div>`;
        return;
      }

      if (!R.sesiId || !R.semuaSesi.some(s => s.id === R.sesiId)) {
        R.sesiId = R.semuaSesi[0].id;
      }

      renderReview();
    } catch (e) {
      box.innerHTML = `<div class="panel lt"><p style="color:#e5655f">Gagal memuat data review: ${esc(e.message)}</p></div>`;
    }
  }

  function renderReview() {
    const box = VIEW.review[0];
    const totSesi = R.semuaSesi.length;
    const totSoal = R.semuaSesi.reduce((a, s) => a + s.jumlah, 0);
    const totBenar = R.semuaSesi.reduce((a, s) => a + s.benar, 0);
    const avgAkurasi = totSoal ? Math.round(100 * totBenar / totSoal) : 0;

    const babList = [];
    const babSet = new Set();
    R.semuaSesi.forEach(s => {
      if (!babSet.has(s.bab)) {
        babSet.add(s.bab);
        babList.push({ id: s.bab, judul: s.bab_judul });
      }
    });

    const sesiTampil = R.filterBab === "semua" ? R.semuaSesi : R.semuaSesi.filter(s => s.bab === R.filterBab);
    if (sesiTampil.length && !sesiTampil.some(s => s.id === R.sesiId)) {
      R.sesiId = sesiTampil[0].id;
    }

    box.innerHTML = `
      <div class="lt-kartu">
        <div class="panel">
          <small>Total Sesi Selesai</small>
          <strong>${totSesi}</strong>
          <span>Sesi latihan terekam</span>
        </div>
        <div class="panel">
          <small>Soal Telah Dibahas</small>
          <strong>${totSoal}</strong>
          <span>${totBenar} dijawab benar</span>
        </div>
        <div class="panel">
          <small>Rata-rata Akurasi</small>
          <strong>${avgAkurasi}%</strong>
          <span>Rasio jawaban tepat</span>
        </div>
      </div>

      <div class="panel lt">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
          <div>
            <h2 style="margin:0 0 4px;">Riwayat Sesi Latihan</h2>
            <p class="lt-sub" style="margin:0;">Pilih salah satu sesi di bawah untuk membuka kartu soal dan pembahasan langkah-demi-langkah.</p>
          </div>
        </div>

        <div class="rev-filter-bab">
          <button class="lt-chip rev-chip-bab ${R.filterBab === 'semua' ? 'aktif' : ''}" data-bab="semua">Semua Bab (${totSesi})</button>
          ${babList.map(b => {
            const count = R.semuaSesi.filter(s => s.bab === b.id).length;
            return `<button class="lt-chip rev-chip-bab ${R.filterBab === b.id ? 'aktif' : ''}" data-bab="${b.id}">${esc(b.judul)} (${count})</button>`;
          }).join('')}
        </div>

        <div class="rev-sesi-grid" id="revSesiGrid">
          ${sesiTampil.length === 0 ? `<p class="lt-sub">Tidak ada sesi untuk bab ini.</p>` :
            sesiTampil.map(s => {
              const gradeCls = s.nilai >= 80 ? 'rev-skor-tinggi' : s.nilai >= 50 ? 'rev-skor-sedang' : 'rev-skor-rendah';
              const aktifCls = s.id === R.sesiId ? 'aktif' : '';
              return `
                <div class="rev-sesi-card ${aktifCls}" data-id="${s.id}">
                  <div class="rev-sesi-top">
                    <span class="rev-sesi-bab">${esc(s.bab_judul)}</span>
                    <span class="rev-sesi-badge ${gradeCls}">${s.nilai}%</span>
                  </div>
                  <div class="rev-sesi-meta">
                    <span>${esc(s.tanggal)}</span>
                    <span>Durasi ${s.durasi || 0}s</span>
                  </div>
                  <div class="rev-sesi-score">
                    <span>Skor: <b>${s.benar} / ${s.jumlah}</b> Benar</span>
                  </div>
                </div>`;
            }).join('')}
        </div>
      </div>

      <div id="revDetailWadah">
        <div class="panel lt"><p>Memuat pembahasan sesi…</p></div>
      </div>
    `;

    box.querySelectorAll(".rev-chip-bab").forEach(btn => {
      btn.onclick = () => {
        R.filterBab = btn.dataset.bab;
        renderReview();
      };
    });

    box.querySelectorAll(".rev-sesi-card").forEach(card => {
      card.onclick = () => {
        const id = +card.dataset.id;
        if (R.sesiId !== id) {
          R.sesiId = id;
          box.querySelectorAll(".rev-sesi-card").forEach(c => c.classList.toggle("aktif", +c.dataset.id === id));
          muatDetailSesi();
        }
      };
    });

    muatDetailSesi();
  }

  async function muatDetailSesi() {
    const wadah = $("#revDetailWadah");
    if (!wadah) return;
    if (!R.sesiId) {
      wadah.innerHTML = `<div class="panel lt"><p>Silakan pilih sesi di atas untuk melihat pembahasan.</p></div>`;
      return;
    }
    wadah.innerHTML = `<div class="panel lt"><p>Memuat pembahasan sesi #${R.sesiId}…</p></div>`;
    try {
      const data = await api(`/api/latihan/review?sesi_id=${R.sesiId}`);
      R.detail = data;
      renderDetailSesi();
    } catch (e) {
      wadah.innerHTML = `<div class="panel lt"><p style="color:#e5655f">Gagal memuat detail sesi: ${esc(e.message)}</p></div>`;
    }
  }

  function renderDetailSesi() {
    const wadah = $("#revDetailWadah");
    if (!wadah || !R.detail) return;
    const { sesi, soal } = R.detail;
    const salahCount = soal.filter(s => !s.benar).length;
    const benarCount = soal.filter(s => s.benar).length;

    let soalTampil = soal;
    if (R.filterStatus === "salah") soalTampil = soal.filter(s => !s.benar);
    else if (R.filterStatus === "benar") soalTampil = soal.filter(s => s.benar);

    const nilaiClass = sesi.nilai >= 80 ? 'rev-skor-tinggi' : sesi.nilai >= 50 ? 'rev-skor-sedang' : 'rev-skor-rendah';
    const predikat = sesi.nilai >= 90 ? 'Sangat Memuaskan' : sesi.nilai >= 75 ? 'Baik' : sesi.nilai >= 50 ? 'Cukup' : 'Perlu Latihan Lagi';

    wadah.innerHTML = `
      <div class="panel lt rev-header-panel">
        <div class="rev-header-info">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
            <span class="subbab-badge" style="font-size:0.85rem; padding:4px 12px;">${esc(sesi.bab_judul)}</span>
            <span style="color:var(--teks-redup); font-size:0.85rem;">Sesi #${sesi.id} · ${esc(sesi.waktu)} · Waktu: ${sesi.durasi || 0} detik</span>
          </div>
          <h2 style="margin:0 0 6px;">Detail &amp; Pembahasan Soal</h2>
          <p class="lt-sub" style="margin:0;">Pelajari konsep dan formula di setiap nomor untuk memperdalam pemahaman fisika Anda.</p>
        </div>
        <div class="rev-header-skor">
          <div class="rev-skor-angka ${nilaiClass}">${sesi.nilai}</div>
          <div class="rev-skor-label">${sesi.benar} / ${sesi.jumlah} Benar</div>
          <div class="rev-skor-predikat">${predikat}</div>
        </div>
      </div>

      <div class="rev-kontrol-bar">
        <span style="font-weight:600; font-size:0.88rem; color:var(--teks-utama);">Filter Soal:</span>
        <div class="rev-status-filters">
          <button class="rev-filter-btn ${R.filterStatus === 'semua' ? 'aktif' : ''}" data-st="semua">Semua (${soal.length})</button>
          <button class="rev-filter-btn btn-salah ${R.filterStatus === 'salah' ? 'aktif' : ''}" data-st="salah">Salah (${salahCount})</button>
          <button class="rev-filter-btn btn-benar ${R.filterStatus === 'benar' ? 'aktif' : ''}" data-st="benar">Benar (${benarCount})</button>
        </div>
        <a class="tombol-kecil" href="#latihan" style="margin-left:auto; text-decoration:none;">Latihan Lagi →</a>
      </div>

      <div class="rev-soal-list">
        ${soalTampil.length === 0 ? `
          <div class="panel lt" style="text-align:center; padding:32px;">
            <p class="lt-sub">Tidak ada soal dengan filter status <b>${R.filterStatus}</b>.</p>
          </div>` :
          soalTampil.map(s => {
            const asliIdx = soal.indexOf(s);
            const statusBadge = s.benar
              ? `<span class="rev-badge-status status-ok">Benar</span>`
              : (s.dipilih < 0 ? `<span class="rev-badge-status status-kosong">Kosong</span>` : `<span class="rev-badge-status status-salah">Salah</span>`);
            const statusCardCls = s.benar ? "soal-benar" : "soal-salah";

            return `
              <div class="panel lt rev-soal-card ${statusCardCls}">
                <div class="rev-soal-header">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="rev-soal-no">No. ${asliIdx + 1}</span>
                    <span class="rev-sub-tag">${esc(s.sub)}</span>
                  </div>
                  ${statusBadge}
                </div>

                <p class="lt-soal" style="margin:14px 0 16px;">${esc(s.soal)}</p>

                <div class="rev-opsi-list">
                  ${s.opsi.map((o, k) => {
                    const isDipilih = s.dipilih === k;
                    const isKunci = s.kunci === k;
                    let opsiCls = "";
                    let tagPill = "";

                    if (isDipilih && isKunci) {
                      opsiCls = "opsi-benar";
                      tagPill = `<span class="rev-tag-pil ok">Jawaban Anda (Benar)</span>`;
                    } else if (isDipilih && !isKunci) {
                      opsiCls = "opsi-salah";
                      tagPill = `<span class="rev-tag-pil salah">Jawaban Anda (Salah)</span>`;
                    } else if (!isDipilih && isKunci) {
                      opsiCls = "opsi-kunci";
                      tagPill = `<span class="rev-tag-pil kunci">Kunci Jawaban</span>`;
                    }

                    return `
                      <div class="rev-opsi-item ${opsiCls}">
                        <div class="rev-opsi-huruf"><b>${"ABCD"[k]}</b></div>
                        <div class="rev-opsi-teks">${esc(o)}</div>
                        ${tagPill}
                      </div>`;
                  }).join('')}
                </div>

                <div class="rev-bahas-wadah">
                  <div class="rev-bahas-title">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
                    </svg>
                    <span>Pembahasan &amp; Analisis Matematis</span>
                  </div>
                  <div class="rev-bahas-isi">
                    ${esc(s.bahas)}
                  </div>
                </div>
              </div>`;
          }).join('')
        }
      </div>
    `;

    wadah.querySelectorAll(".rev-filter-btn").forEach(btn => {
      btn.onclick = () => {
        R.filterStatus = btn.dataset.st;
        renderDetailSesi();
      };
    });
  }

  /* ---------- Statistik & Analisis Belajar ---------- */
  const NAMA_BULAN = [
    "", "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];
  function formatNamaBulan(str) {
    if (!str || !str.includes("-")) return str;
    const [thn, bln] = str.split("-").map(Number);
    return `${NAMA_BULAN[bln] || bln} ${thn}`;
  }

  async function statistik() {
    const box = VIEW.statistik[0];
    box.innerHTML = `<div class="panel lt"><p>Memuat…</p></div>`;
    const endpoint = (S.bulan && S.bulan !== "30hari")
      ? `/api/statistik?bulan=${encodeURIComponent(S.bulan)}`
      : "/api/statistik?hari=30";
    S.data = await api(endpoint);
    const d = S.data, st = d.streak, stBln = d.streak_bulan;
    if (!S.bab || !d.bab.some(b => b.id === S.bab)) S.bab = (d.bab.find(b => b.sesi) || d.bab[0]).id;
    tampilStreak(st);

    const isBulan = d.mode === "bulan";
    const namaPeriode = isBulan ? formatNamaBulan(d.bulan) : "30 hari terakhir";
    const totSoal = d.bab.reduce((a, b) => a + b.soal, 0);
    const totBenar = d.bab.reduce((a, b) => a + b.benar, 0);
    const hr = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
    const tglHariIni = iso(new Date());

    box.innerHTML = `
      <div class="panel lt" style="margin-bottom:16px;">
        <div class="lt-bulan-filter">
          <div>
            <h2 style="margin:0 0 4px 0;">Statistik &amp; Analisis Belajar</h2>
            <p class="lt-sub" style="margin:0;">Lihat statistik akurasi, performa bab, dan riwayat streak harian.</p>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <label for="stPilihBulan" style="font-size:0.85rem; color:var(--teks-redup); font-weight:600;">Periode:</label>
            <select id="stPilihBulan" class="lt-bulan-select">
              <option value="30hari"${!isBulan ? " selected" : ""}>30 Hari Terakhir</option>
              ${d.daftar_bulan.map(b => `<option value="${b}"${isBulan && d.bulan === b ? " selected" : ""}>Bulan ${formatNamaBulan(b)}</option>`).join("")}
            </select>
          </div>
        </div>
      </div>

      <div class="lt-kartu">
        ${isBulan ? `
          <div class="panel">
            <small>Streak Bulan Ini (${namaPeriode})</small>
            <strong>${stBln.streak_terpanjang} hari</strong>
            <span>${stBln.hari_aktif} dari ${stBln.total_hari} hari aktif berlatih</span>
          </div>
          <div class="panel">
            <small>Streak Global Saat Ini</small>
            <strong>${st.saat_ini} hari</strong>
            <span>Rekor ${st.terpanjang} hari berturut-turut</span>
          </div>
          <div class="panel">
            <small>Soal Dikerjakan (${namaPeriode})</small>
            <strong>${totSoal}</strong>
            <span>${totBenar} benar (${totSoal ? Math.round(100 * totBenar / totSoal) + "%" : "–"} akurasi)</span>
          </div>
        ` : `
          <div class="panel"><small>Streak saat ini</small><strong>${st.saat_ini} hari</strong><span>Rekor ${st.terpanjang} hari</span></div>
          <div class="panel"><small>Soal dikerjakan (30 hari)</small><strong>${totSoal}</strong><span>${totBenar} benar</span></div>
          <div class="panel"><small>Akurasi keseluruhan</small><strong>${totSoal ? Math.round(100 * totBenar / totSoal) + "%" : "–"}</strong><span>30 hari terakhir</span></div>
        `}
      </div>

      ${isBulan ? `
        <div class="panel lt">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <h3 style="margin:0;">Kalender Streak &mdash; ${namaPeriode}</h3>
            <span style="font-size:0.85rem; color:var(--teks-redup);">${stBln.hari_aktif} hari aktif berlatih</span>
          </div>
          <div class="lt-kalender-grid">
            <div class="lt-kalender-header">Sen</div>
            <div class="lt-kalender-header">Sel</div>
            <div class="lt-kalender-header">Rab</div>
            <div class="lt-kalender-header">Kam</div>
            <div class="lt-kalender-header">Jum</div>
            <div class="lt-kalender-header">Sab</div>
            <div class="lt-kalender-header">Min</div>
            ${Array.from({ length: stBln.hari_pertama }, () => `<div class="lt-kalender-cell kosong"></div>`).join("")}
            ${stBln.hari_list.map(h => {
              const isHariIni = h.tanggal === tglHariIni;
              return `<div class="lt-kalender-cell${h.aktif ? " aktif" : ""}${isHariIni ? " hari-ini" : ""}" title="${h.tanggal} (${h.hari_minggu}): ${h.aktif ? "Ada sesi latihan" : "Tidak ada sesi latihan"}">
                <span>${h.hari}</span>
              </div>`;
            }).join("")}
          </div>
        </div>
      ` : `
        <div class="panel lt">
          <h3>7 hari terakhir</h3>
          <div class="lt-minggu">
            ${st.tujuh_hari.map(x => `<div class="${x.aktif ? "aktif" : ""}"><i></i><span>${hr[new Date(x.tanggal + "T00:00").getDay()]}</span></div>`).join("")}
          </div>
        </div>
      `}

      <div class="panel lt">
        <h2>Perkembangan per Bab</h2>
        <div class="lt-grup" id="stBab">${d.bab.map(b => `<button class="lt-chip" data-v="${b.id}">${esc(b.judul)}</button>`).join("")}</div>
        <div id="stDetail"></div>
      </div>

      <div class="panel lt">
        <h3>Ringkasan semua bab &mdash; ${namaPeriode}</h3>
        <div class="lt-tabel">
          <table>
            <thead><tr><th>Bab</th><th>Sesi</th><th>Soal</th><th>Akurasi</th><th>Tren</th></tr></thead>
            <tbody>
              ${d.bab.map(b => `<tr><td>${esc(b.judul)}</td><td>${b.sesi}</td><td>${b.soal}</td><td>${b.akurasi ?? "–"}${b.akurasi != null ? "%" : ""}</td><td>${tren(b.tren)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    box.querySelector("#stPilihBulan").onchange = e => {
      S.bulan = e.target.value;
      statistik();
    };

    box.querySelector("#stBab").onclick = e => {
      const c = e.target.closest(".lt-chip");
      if (c) { S.bab = c.dataset.v; detail(); }
    };

    detail();
    if (window.PrincipiaBadges && typeof window.PrincipiaBadges.renderStatistikWidget === "function") {
      window.PrincipiaBadges.renderStatistikWidget(box);
    }
  }
  const tren = t => t == null ? "<span class='lt-t'>belum cukup data</span>" : t > 0 ? `<span class="lt-t naik">▲ +${t}</span>` : t < 0 ? `<span class="lt-t turun">▼ ${t}</span>` : `<span class="lt-t">● stabil</span>`;

  function detail() {
    const box = VIEW.statistik[0], b = S.data.bab.find(x => x.id === S.bab);
    box.querySelectorAll("#stBab .lt-chip").forEach(c => c.classList.toggle("aktif", c.dataset.v === S.bab));
    const isBulan = S.data.mode === "bulan";
    const namaPeriode = isBulan ? formatNamaBulan(S.data.bulan) : "30 hari terakhir";

    box.querySelector("#stDetail").innerHTML = b.sesi ? `
      <p class="lt-sub">Akurasi per hari untuk <b>${esc(b.judul)}</b> pada ${namaPeriode} · ${b.sesi} sesi · ${b.benar}/${b.soal} benar (${b.akurasi}%) · tren ${tren(b.tren)}</p>
      <canvas id="stChart" role="img" aria-label="Grafik akurasi harian ${esc(b.judul)} ${namaPeriode}"></canvas>
      <h3>Pemahaman per sub-materi <small>(terlemah di atas)</small></h3>
      ${b.sub.map(s => { const p = Math.round(100 * s.benar / s.total); return `<div class="lt-sub-baris"><span>${esc(s.nama)}</span><div class="lt-bar"><i class="${p < 50 ? "rendah" : p < 80 ? "sedang" : ""}" style="width:${p}%"></i></div><b>${p}%</b><small>${s.benar}/${s.total}</small></div>`; }).join("")}`
      : `<p class="lt-sub">Belum ada latihan untuk bab ini pada ${namaPeriode}. <a href="#latihan">Mulai latihan →</a></p>`;
    if (b.sesi) gambar(b, S.data);
  }

  function gambar(b, info) {
    const c = $("#stChart");
    if (!c) return;
    const dpr = devicePixelRatio || 1;
    const w = c.clientWidth || (c.parentElement ? c.parentElement.clientWidth : 0) || 300;
    const h = 240;
    c.width = w * dpr;
    c.height = h * dpr;
    c.style.width = "100%";
    c.style.height = h + "px";
    const g = c.getContext("2d"); g.scale(dpr, dpr);
    const cs = getComputedStyle(document.body), v = (n, f) => cs.getPropertyValue(n).trim() || f;
    const ac = v("--accent", "#6c8ef5"), tx = v("--teks-redup", "#8a94a8"), gr = v("--garis-grid", "rgba(255,255,255,.08)");
    const P = { l: 38, r: 14, t: 12, b: 28 }, W = w - P.l - P.r, H = h - P.t - P.b;
    g.font = "11px Inter, sans-serif"; g.lineWidth = 1;
    [0, 25, 50, 75, 100].forEach(p => {
      const y = P.t + H * (1 - p / 100);
      g.strokeStyle = gr; g.beginPath(); g.moveTo(P.l, y); g.lineTo(w - P.r, y); g.stroke();
      g.fillStyle = tx; g.fillText(p + "%", 4, y + 4);
    });

    const isBulan = info.mode === "bulan";
    const jmlHari = info.hari;
    const peta = new Map(b.harian.map(x => [x.tanggal, x])), pts = [];

    let thn, bln;
    if (isBulan && info.bulan) {
      [thn, bln] = info.bulan.split("-").map(Number);
    }

    for (let i = 0; i < jmlHari; i++) {
      let tglStr, labelTgl;
      if (isBulan) {
        const dNum = i + 1;
        tglStr = `${thn}-${String(bln).padStart(2, "0")}-${String(dNum).padStart(2, "0")}`;
        labelTgl = `${dNum}/${bln}`;
      } else {
        const d = new Date(); d.setDate(d.getDate() - (jmlHari - 1 - i));
        tglStr = iso(d);
        labelTgl = `${d.getDate()}/${d.getMonth() + 1}`;
      }
      const x = P.l + W * i / (jmlHari - 1);
      if (i % 5 === 0 || i === jmlHari - 1) {
        g.fillStyle = tx; g.fillText(labelTgl, x - 10, h - 8);
      }
      const r = peta.get(tglStr);
      if (r) pts.push({ x, y: P.t + H * (1 - r.benar / r.total) });
    }

    g.strokeStyle = ac; g.lineWidth = 2.5; g.lineJoin = "round"; g.beginPath();
    pts.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)); g.stroke();
    g.fillStyle = ac; pts.forEach(p => { g.beginPath(); g.arc(p.x, p.y, 4, 0, 7); g.fill(); });
  }

  // app.js memanggil rute() sendiri (mis. setelah data bab dimuat) dan akan menampilkan beranda;
  // bungkus supaya halaman Latihan/Review/Statistik selalu diterapkan sesudahnya.
  const ruteAsli = window.rute;
  if (typeof ruteAsli === "function") window.rute = function () { ruteAsli.apply(this, arguments); rute(); };
  addEventListener("hashchange", rute);
  addEventListener("resize", () => { if (location.hash === "#statistik" && S.data && $("#stChart")) detail(); });
  rute();
  muatStreak();
})();
