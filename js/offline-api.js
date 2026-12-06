/**
 * Principia Physica - Offline PWA API Fallback Engine
 * Menyediakan fallback otomatis untuk /api/* saat berjalan sebagai PWA statis
 * (GitHub Pages / Netlify / Vercel / iPhone Home Screen Offline),
 * dengan penyimpanan persisten di localStorage untuk:
 * - Riwayat pengerjaan soal & pembahasan (/api/latihan/review)
 * - Streak harian & kalender bulanan (/api/latihan/streak)
 * - Statistik belajar per bab & sub-bab (/api/statistik)
 */
(() => {
  const SESI_KEY = "principia_offline_sesi_v1";
  const DETAIL_KEY = "principia_offline_detail_v1";
  const origFetch = window.fetch.bind(window);

  let cacheBab = null;
  let cacheSoal = null;

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function todayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }

  function nowTimeStr() {
    const d = new Date();
    return `${todayIso()} ${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
  }

  function addDaysIso(isoStr, delta) {
    const [y, m, d] = isoStr.split("-").map(Number);
    const dt = new Date(y, m - 1, d + delta);
    return `${dt.getFullYear()}-${pad2(dt.getMonth() + 1)}-${pad2(dt.getDate())}`;
  }

  function loadSesi() {
    try {
      const d = JSON.parse(localStorage.getItem(SESI_KEY) || "[]");
      return Array.isArray(d) ? d : [];
    } catch {
      return [];
    }
  }

  function saveSesi(list) {
    try {
      localStorage.setItem(SESI_KEY, JSON.stringify(list));
    } catch {}
  }

  function loadDetails() {
    try {
      const d = JSON.parse(localStorage.getItem(DETAIL_KEY) || "{}");
      return d && typeof d === "object" ? d : {};
    } catch {
      return {};
    }
  }

  function saveDetails(obj) {
    try {
      localStorage.setItem(DETAIL_KEY, JSON.stringify(obj));
    } catch {}
  }

  async function getBabData() {
    if (cacheBab) return cacheBab;
    const r = await origFetch("./data/bab.json");
    if (!r.ok) throw new Error("bab.json missing");
    cacheBab = await r.json();
    return cacheBab;
  }

  async function getSoalBank() {
    if (cacheSoal) return cacheSoal;
    const r = await origFetch("./data/soal.json");
    if (!r.ok) throw new Error("soal.json missing");
    cacheSoal = await r.json();
    return cacheSoal;
  }

  function computeStreak(sesiList) {
    const hariSet = new Set(sesiList.map(s => s.tanggal).filter(Boolean));
    const today = todayIso();
    let d = hariSet.has(today) ? today : addDaysIso(today, -1);
    let saat_ini = 0;
    while (hariSet.has(d)) {
      saat_ini++;
      d = addDaysIso(d, -1);
    }

    const sorted = [...hariSet].sort();
    let terpanjang = 0, run = 0, prev = null;
    for (const t of sorted) {
      if (prev && addDaysIso(prev, 1) === t) run++;
      else run = 1;
      if (run > terpanjang) terpanjang = run;
      prev = t;
    }

    const tujuh_hari = [];
    for (let i = 6; i >= 0; i--) {
      const tgl = addDaysIso(today, -i);
      tujuh_hari.push({ tanggal: tgl, aktif: hariSet.has(tgl) });
    }

    return { saat_ini, terpanjang, hari_ini: hariSet.has(today), tujuh_hari };
  }

  function computeStreakBulan(sesiList, bulanStr) {
    const today = todayIso();
    const bln = bulanStr || today.slice(0, 7);
    const [thn, mon] = bln.split("-").map(Number);
    const jmlHari = new Date(thn, mon, 0).getDate();
    const hariSet = new Set(sesiList.filter(s => s.tanggal && s.tanggal.startsWith(bln)).map(s => s.tanggal));

    const hari_list = [];
    let streak_bulan_maks = 0, run = 0;
    for (let d = 1; d <= jmlHari; d++) {
      const tgl = `${thn}-${pad2(mon)}-${pad2(d)}`;
      const aktif = hariSet.has(tgl);
      if (aktif) {
        run++;
        if (run > streak_bulan_maks) streak_bulan_maks = run;
      } else {
        run = 0;
      }
      hari_list.push({ tanggal: tgl, hari: d, aktif, masa_depan: tgl > today });
    }
    return {
      bulan: bln,
      hari_aktif: hariSet.size,
      streak_terpanjang: streak_bulan_maks,
      hari_list
    };
  }

  function akurasi(rows) {
    const b = rows.reduce((s, r) => s + r.benar, 0);
    const t = rows.reduce((s, r) => s + r.total, 0);
    return t ? Math.round((100 * b) / t) : null;
  }

  async function handleOfflineApi(urlObj, init) {
    const path = urlObj.pathname;
    const q = urlObj.searchParams;

    if (path === "/api/bab") {
      return await getBabData();
    }

    if (path === "/api/latihan/bab") {
      const [{ bab }, bank] = await Promise.all([getBabData(), getSoalBank()]);
      const counts = {};
      for (const s of Object.values(bank)) {
        counts[s.bab] = (counts[s.bab] || 0) + 1;
      }
      return {
        bab: bab.filter(b => counts[b.id]).map(b => ({ id: b.id, judul: b.judul, jumlah: counts[b.id] }))
      };
    }

    if (path === "/api/latihan/soal") {
      const babId = q.get("bab") || "";
      let n = parseInt(q.get("n") || "5", 10);
      n = n >= 20 ? 20 : n >= 10 ? 10 : 5;
      const bank = await getSoalBank();
      const pool = Object.values(bank).filter(s => s.bab === babId);
      // Fisher-Yates shuffle
      const copy = pool.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return {
        soal: copy.slice(0, Math.min(n, copy.length)).map(s => ({
          id: s.id, sub: s.sub, soal: s.soal, opsi: s.opsi
        }))
      };
    }

    if (path === "/api/latihan/kirim" && init && init.method === "POST") {
      const body = JSON.parse(init.body || "{}");
      const babId = body.bab;
      const jawaban = body.jawaban || {};
      const durasi = Math.max(0, parseInt(body.durasi || "0", 10));
      const [{ bab }, bank] = await Promise.all([getBabData(), getSoalBank()]);
      const judulMap = Object.fromEntries(bab.map(b => [b.id, b.judul]));

      const rinci = [];
      let benar = 0;
      for (const [sid, pilihRaw] of Object.entries(jawaban)) {
        const s = bank[sid];
        if (!s || s.bab !== babId) continue;
        const pilih = parseInt(pilihRaw, 10);
        const ok = pilih === s.kunci;
        if (ok) benar++;
        rinci.push({
          id: sid, sub: s.sub, soal: s.soal, opsi: s.opsi,
          dipilih: pilih, kunci: s.kunci, benar: ok, bahas: s.bahas
        });
      }

      const sesiList = loadSesi();
      const sesiId = sesiList.length ? Math.max(...sesiList.map(x => x.id)) + 1 : 1;
      const nilai = rinci.length ? Math.round((100 * benar) / rinci.length) : 0;
      const sesiObj = {
        id: sesiId,
        bab: babId,
        bab_judul: judulMap[babId] || babId,
        tanggal: todayIso(),
        waktu: nowTimeStr(),
        jumlah: rinci.length,
        benar,
        durasi,
        nilai
      };
      sesiList.unshift(sesiObj);
      saveSesi(sesiList);

      const details = loadDetails();
      details[sesiId] = rinci;
      saveDetails(details);

      return {
        sesi_id: sesiId,
        jumlah: rinci.length,
        benar,
        nilai,
        rinci,
        streak: computeStreak(sesiList)
      };
    }

    if (path === "/api/latihan/streak") {
      const sesiList = loadSesi();
      const bln = q.get("bulan");
      return bln ? computeStreakBulan(sesiList, bln) : computeStreak(sesiList);
    }

    if (path === "/api/latihan/review") {
      const sesiList = loadSesi();
      const sid = q.get("sesi_id");
      if (sid) {
        const sObj = sesiList.find(x => String(x.id) === String(sid));
        const details = loadDetails();
        return { sesi: sObj || null, soal: details[sid] || [] };
      }
      const babFilter = q.get("bab");
      const filtered = babFilter ? sesiList.filter(s => s.bab === babFilter) : sesiList;
      return { sesi: filtered.slice(0, 50) };
    }

    if (path === "/api/statistik") {
      const sesiList = loadSesi();
      const details = loadDetails();
      const { bab } = await getBabData();
      const bank = await getSoalBank();
      const activeBabIds = new Set(Object.values(bank).map(s => s.bab));

      const blnParam = q.get("bulan");
      const hariParam = parseInt(q.get("hari") || "30", 10);
      const curBulan = todayIso().slice(0, 7);
      const daftarBulan = [...new Set([curBulan, ...sesiList.map(s => (s.tanggal || "").slice(0, 7)).filter(Boolean)])].sort().reverse();

      let modeBulan = Boolean(blnParam && blnParam !== "30hari");
      let mulai, akhir, tengah, jmlHari, bulanTerpilih;
      if (modeBulan) {
        const [thn, mon] = blnParam.split("-").map(Number);
        jmlHari = new Date(thn, mon, 0).getDate();
        mulai = `${thn}-${pad2(mon)}-01`;
        akhir = `${thn}-${pad2(mon)}-${pad2(jmlHari)}`;
        tengah = `${thn}-${pad2(mon)}-${pad2(Math.floor(jmlHari / 2))}`;
        bulanTerpilih = `${thn}-${pad2(mon)}`;
      } else {
        bulanTerpilih = curBulan;
        jmlHari = Math.max(7, Math.min(90, hariParam));
        akhir = todayIso();
        mulai = addDaysIso(akhir, -(jmlHari - 1));
        tengah = addDaysIso(akhir, -(Math.floor(jmlHari / 2) - 1));
      }

      const hasil = [];
      for (const b of bab) {
        if (!activeBabIds.has(b.id)) continue;
        const inRange = sesiList.filter(s => s.bab === b.id && s.tanggal >= mulai && s.tanggal <= akhir);
        const byDate = {};
        const bySub = {};

        for (const s of inRange) {
          if (!byDate[s.tanggal]) byDate[s.tanggal] = { tanggal: s.tanggal, benar: 0, total: 0, sesi: 0 };
          byDate[s.tanggal].benar += s.benar;
          byDate[s.tanggal].total += s.jumlah;
          byDate[s.tanggal].sesi += 1;

          const det = details[s.id] || [];
          for (const j of det) {
            if (!bySub[j.sub]) bySub[j.sub] = { nama: j.sub, benar: 0, total: 0 };
            bySub[j.sub].benar += j.benar ? 1 : 0;
            bySub[j.sub].total += 1;
          }
        }

        const harian = Object.values(byDate).sort((a, b2) => a.tanggal.localeCompare(b2.tanggal));
        const sub = Object.values(bySub).sort((a, b2) => (a.benar / Math.max(1, a.total)) - (b2.benar / Math.max(1, b2.total)));
        const awalAk = akurasi(harian.filter(h => h.tanggal < tengah));
        const akhirAk = akurasi(harian.filter(h => h.tanggal >= tengah));

        hasil.push({
          id: b.id,
          judul: b.judul,
          sesi: inRange.length,
          soal: inRange.reduce((acc, s) => acc + s.jumlah, 0),
          benar: inRange.reduce((acc, s) => acc + s.benar, 0),
          akurasi: akurasi(harian),
          harian,
          sub,
          tren: awalAk !== null && akhirAk !== null ? akhirAk - awalAk : null
        });
      }

      return {
        mode: modeBulan ? "bulan" : "hari",
        bulan: bulanTerpilih,
        daftar_bulan: daftarBulan,
        hari: jmlHari,
        mulai,
        akhir,
        bab: hasil,
        streak: computeStreak(sesiList),
        streak_bulan: computeStreakBulan(sesiList, bulanTerpilih)
      };
    }

    return null;
  }

  window.fetch = async (input, init) => {
    const rawUrl = typeof input === "string" ? input : (input && input.url) || "";
    const urlObj = new URL(rawUrl, location.origin);
    if (!urlObj.pathname.startsWith("/api/")) {
      return origFetch(input, init);
    }

    try {
      const res = await origFetch(input, init);
      if (res.ok) return res;
      if (res.status !== 404 && res.status !== 405 && res.status !== 501) return res;
    } catch {
      // Offline / network error: lanjut ke fallback lokal
    }

    const data = await handleOfflineApi(urlObj, init);
    if (data !== null) {
      return new Response(JSON.stringify(data), {
        status: 200,
        headers: { "Content-Type": "application/json; charset=utf-8" }
      });
    }
    return new Response(JSON.stringify({ error: "Not found offline" }), {
      status: 404,
      headers: { "Content-Type": "application/json" }
    });
  };
})();
