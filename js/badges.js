/**
 * Principia Physica - Sistem Level, XP, & Lencana (Badges)
 * Terintegrasi otomatis dengan Latihan Soal, Lab Tantangan, Eksplorasi Bab, & Mode Sandbox.
 */
(() => {
  const STORE_KEY = "principia_badges_v1";
  const MISI_KEY = "principia_misi_progres";
  const MISI_KEY_OLD = "fisikalab_misi_progres";

  const LEVELS = [
    { lv: 1, min: 0,    gelar: "Pengamat Pemula",      sub: "Baru memulai petualangan fisika" },
    { lv: 2, min: 150,  gelar: "Asisten Mekanik",      sub: "Memahami dasar gaya dan gerak" },
    { lv: 3, min: 350,  gelar: "Peneliti Laboratorium",sub: "Aktif menguji teori di simulasi" },
    { lv: 4, min: 650,  gelar: "Fisikawan Terapan",    sub: "Menguasai analisis rumus & kasus" },
    { lv: 5, min: 1050, gelar: "Cendekiawan Kuantum",  sub: "Ketelitian tinggi di berbagai bab" },
    { lv: 6, min: 1550, gelar: "Master Teoretis",      sub: "Konsistensi belajar luar biasa" },
    { lv: 7, min: 2150, gelar: "Grand Principia",      sub: "Penguasa seluruh hukum alam semesta" }
  ];

  // Ikon SVG bersih untuk setiap lencana
  const ICONS = {
    rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
    cannon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="16" r="4"/><path d="M11 13l7-7"/><path d="M14 6h4v4"/><path d="M4 20h16"/></svg>',
    prism: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 3 19 21 19"/><line x1="1" y1="13" x2="7.5" y2="11"/><line x1="16.5" y1="11" x2="23" y2="9"/><line x1="16" y1="12" x2="23" y2="15"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    orbit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(35 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-35 12 12)"/></svg>',
    flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7.5 15h9"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    crown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18h20v2H2z"/><path d="M3 16L2 7l5 4 5-7 5 7 5-4-1 9z"/></svg>',
    wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12c2.5-6 5-6 7.5 0s5 6 7.5 0 5-6 5 0"/></svg>',
    atom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)"/></svg>',
    flameHot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c2 3.5 5 6 5 10a5 5 0 1 1-10 0c0-2.4 1.2-4.6 3-6.5.2 1.8 1.2 2.8 2 3.5C12 6.5 12 4.5 12 2z"/></svg>'
  };

  const BADGES = [
    {
      id: "first_step",
      nama: "Langkah Pertama",
      kategori: "Latihan & Misi",
      deskripsi: "Selesaikan minimal 1 sesi latihan soal atau 1 tantangan bab.",
      xpBonus: 30,
      icon: "rocket",
      eval: (ctx) => {
        const cur = ctx.sesiCount + ctx.misiCount;
        return { ok: cur >= 1, cur: Math.min(cur, 1), max: 1 };
      }
    },
    {
      id: "explorer",
      nama: "Penjelajah Bab",
      kategori: "Eksplorasi",
      deskripsi: "Pelajari minimal 4 bab fisika yang berbeda.",
      xpBonus: 40,
      icon: "compass",
      eval: (ctx) => ({ ok: ctx.babCount >= 4, cur: Math.min(ctx.babCount, 4), max: 4 })
    },
    {
      id: "challenger_3",
      nama: "Penakluk Tantangan",
      kategori: "Tantangan",
      deskripsi: "Verifikasi 3 misi di Lab Tantangan Terpandu.",
      xpBonus: 50,
      icon: "target",
      eval: (ctx) => ({ ok: ctx.misiCount >= 3, cur: Math.min(ctx.misiCount, 3), max: 3 })
    },
    {
      id: "challenger_10",
      nama: "Kolektor Misi",
      kategori: "Tantangan",
      deskripsi: "Selesaikan 10 misi di berbagai bab fisika.",
      xpBonus: 90,
      icon: "award",
      eval: (ctx) => ({ ok: ctx.misiCount >= 10, cur: Math.min(ctx.misiCount, 10), max: 10 })
    },
    {
      id: "sandbox_shooter",
      nama: "Penembak Proyektil",
      kategori: "Sandbox",
      deskripsi: "Hantam target di Sandbox Mekanika. Membuka alat Bola Super Berat (4× massa).",
      xpBonus: 50,
      icon: "cannon",
      eval: (ctx) => ({ ok: ctx.sb.mekanikaTarget >= 1, cur: Math.min(ctx.sb.mekanikaTarget, 1), max: 1 })
    },
    {
      id: "sandbox_optics",
      nama: "Arsitek Cahaya",
      kategori: "Sandbox",
      deskripsi: "Kenai sensor di Sandbox Optik. Membuka Prisma Dispersi & skenario spektrum.",
      xpBonus: 50,
      icon: "prism",
      eval: (ctx) => ({ ok: ctx.sb.optikSensor >= 1, cur: Math.min(ctx.sb.optikSensor, 1), max: 1 })
    },
    {
      id: "sandbox_circuit",
      nama: "Insinyur Rangkaian",
      kategori: "Sandbox",
      deskripsi: "Nyalakan LED di Sandbox Listrik. Membuka Baterai 24V & Jembatan 24V.",
      xpBonus: 50,
      icon: "bolt",
      eval: (ctx) => ({ ok: ctx.sb.listrikLampu >= 1, cur: Math.min(ctx.sb.listrikLampu, 1), max: 1 })
    },
    {
      id: "sandbox_zerog",
      nama: "Penjelajah Gravitasi Nol",
      kategori: "Sandbox",
      deskripsi: "Uji kondisi Zero-G di Sandbox. Membuka alat Lubang Hitam & skenario Orbit Gravitasi.",
      xpBonus: 40,
      icon: "orbit",
      eval: (ctx) => ({ ok: ctx.sb.zeroG >= 1, cur: Math.min(ctx.sb.zeroG, 1), max: 1 })
    },
    {
      id: "sandbox_wave",
      nama: "Master Gelombang",
      kategori: "Sandbox",
      deskripsi: "Ukur puncak interferensi dengan Detektor di Sandbox Gelombang. Membuka Sumber Koheren 2× & Celah Ganda.",
      xpBonus: 50,
      icon: "wave",
      eval: (ctx) => ({ ok: (ctx.sb.gelombangDetektor || 0) >= 1, cur: Math.min(ctx.sb.gelombangDetektor || 0, 1), max: 1 })
    },
    {
      id: "sandbox_particle",
      nama: "Fisikawan Akselerator",
      kategori: "Sandbox",
      deskripsi: "Arahkan berkas partikel mengenai Detektor Portal di Lab Partikel & Magnet. Membuka Magnet 2× & Eksperimen Thomson.",
      xpBonus: 50,
      icon: "atom",
      eval: (ctx) => ({ ok: (ctx.sb.partikelDetektor || 0) >= 1, cur: Math.min(ctx.sb.partikelDetektor || 0, 1), max: 1 })
    },
    {
      id: "sandbox_termo",
      nama: "Insinyur Termodinamika",
      kategori: "Sandbox",
      deskripsi: "Capai tekanan kritis ≥ 250 kPa atau jalankan Siklus Kalor di Lab Termodinamika & Gas. Membuka Api Plasma 2× & Siklus Mesin Kalor.",
      xpBonus: 50,
      icon: "flameHot",
      eval: (ctx) => ({ ok: (ctx.sb.termoKritis || 0) >= 1, cur: Math.min(ctx.sb.termoKritis || 0, 1), max: 1 })
    },
    {
      id: "sandbox_scientist",
      nama: "Eksperimentator Sejati",
      kategori: "Sandbox",
      deskripsi: "Lakukan minimal 10 eksperimen/peluncuran di Mode Sandbox.",
      xpBonus: 60,
      icon: "flask",
      eval: (ctx) => ({ ok: ctx.sb.eksperimen >= 10, cur: Math.min(ctx.sb.eksperimen, 10), max: 10 })
    },
    {
      id: "high_accuracy",
      nama: "Akurasi Tinggi",
      kategori: "Latihan",
      deskripsi: "Raih nilai minimal 80 pada salah satu sesi Latihan Soal.",
      xpBonus: 60,
      icon: "star",
      eval: (ctx) => ({ ok: ctx.bestScore >= 80, cur: Math.min(ctx.bestScore, 80), max: 80 })
    },
    {
      id: "streak_3",
      nama: "Disiplin Harian",
      kategori: "Konsistensi",
      deskripsi: "Capai rekor streak belajar minimal 3 hari berturut-turut.",
      xpBonus: 70,
      icon: "flame",
      eval: (ctx) => ({ ok: ctx.bestStreak >= 3, cur: Math.min(ctx.bestStreak, 3), max: 3 })
    },
    {
      id: "grand_physicist",
      nama: "Grand Physicist",
      kategori: "Prestasi Puncak",
      deskripsi: "Buka minimal 8 lencana lainnya atau capai Level 5.",
      xpBonus: 120,
      icon: "crown",
      eval: (ctx) => {
        const count = ctx.otherUnlockedCount;
        return { ok: count >= 8 || ctx.baseLevel >= 5, cur: Math.min(count, 8), max: 8 };
      }
    }
  ];

  let activeFilter = "semua";
  let initializedSilent = false;
  let toastQueue = [];
  let toastActive = false;

  function loadState() {
    const def = {
      babVisited: [],
      latihan: { sesi: 0, benar: 0, bestScore: 0, highCount: 0, perfectCount: 0 },
      streak: { saat_ini: 0, terpanjang: 0 },
      sandbox: { eksperimen: 0, mekanikaTarget: 0, optikSensor: 0, listrikLampu: 0, zeroG: 0, gelombangDetektor: 0, partikelDetektor: 0, termoKritis: 0 },
      unlocked: {},
      lastLevel: 1
    };
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return {
        babVisited: Array.isArray(raw.babVisited) ? raw.babVisited : [],
        latihan: Object.assign({}, def.latihan, raw.latihan || {}),
        streak: Object.assign({}, def.streak, raw.streak || {}),
        sandbox: Object.assign({}, def.sandbox, raw.sandbox || {}),
        unlocked: raw.unlocked && typeof raw.unlocked === "object" ? raw.unlocked : {},
        lastLevel: Number(raw.lastLevel) || 1
      };
    } catch {
      return def;
    }
  }

  function saveState(st) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(st));
    } catch {}
  }

  function getMisiCount() {
    try {
      const p1 = JSON.parse(localStorage.getItem(MISI_KEY) || "{}");
      const p2 = JSON.parse(localStorage.getItem(MISI_KEY_OLD) || "{}");
      const merged = Object.assign({}, p2, p1);
      return Object.values(merged).filter(Boolean).length;
    } catch {
      return 0;
    }
  }

  function levelFromXp(xp) {
    let current = LEVELS[0];
    for (const item of LEVELS) {
      if (xp >= item.min) current = item;
    }
    const idx = LEVELS.indexOf(current);
    let nextMin;
    let curMin = current.min;
    let lv = current.lv;
    let gelar = current.gelar;
    let sub = current.sub;

    if (idx < LEVELS.length - 1) {
      nextMin = LEVELS[idx + 1].min;
    } else {
      // Di atas Level 7, tiap +500 XP naik level lagi
      const extra = Math.floor((xp - current.min) / 500);
      lv = current.lv + extra;
      curMin = current.min + extra * 500;
      nextMin = curMin + 500;
    }

    const span = Math.max(1, nextMin - curMin);
    const pct = Math.max(0, Math.min(100, Math.round(((xp - curMin) / span) * 100)));
    return { lv, gelar, sub, xp, curMin, nextMin, pct, remain: Math.max(0, nextMin - xp) };
  }

  function computeSummary(st) {
    const misiCount = getMisiCount();
    const babCount = st.babVisited.length;
    const sesiCount = st.latihan.sesi || 0;
    const benarCount = st.latihan.benar || 0;
    const bestScore = st.latihan.bestScore || 0;
    const bestStreak = Math.max(st.streak.saat_ini || 0, st.streak.terpanjang || 0);
    const sb = st.sandbox;

    const xpLatihan = benarCount * 15 + sesiCount * 25 + (st.latihan.highCount || 0) * 30 + (st.latihan.perfectCount || 0) * 20;
    const xpTantangan = misiCount * 50;
    const xpEksplor = babCount * 20;
    const xpSandbox = Math.min(150, (sb.eksperimen || 0) * 10)
      + ((sb.mekanikaTarget > 0 ? 1 : 0) + (sb.optikSensor > 0 ? 1 : 0) + (sb.listrikLampu > 0 ? 1 : 0) + (sb.zeroG > 0 ? 1 : 0) + ((sb.gelombangDetektor || 0) > 0 ? 1 : 0) + ((sb.partikelDetektor || 0) > 0 ? 1 : 0) + ((sb.termoKritis || 0) > 0 ? 1 : 0)) * 40;
    const xpStreak = (st.streak.saat_ini || 0) * 25;

    const baseXp = xpLatihan + xpTantangan + xpEksplor + xpSandbox + xpStreak;
    const baseLevel = levelFromXp(baseXp).lv;

    const ctx = {
      sesiCount,
      benarCount,
      misiCount,
      babCount,
      bestScore,
      bestStreak,
      sb,
      baseLevel,
      otherUnlockedCount: 0
    };

    // Evaluasi lencana selain grand_physicist dulu
    const results = {};
    let otherUnlocked = 0;
    for (const b of BADGES) {
      if (b.id === "grand_physicist") continue;
      const r = b.eval(ctx);
      if (r.ok || st.unlocked[b.id]) otherUnlocked++;
      results[b.id] = r;
    }
    ctx.otherUnlockedCount = otherUnlocked;
    const grand = BADGES.find(x => x.id === "grand_physicist");
    if (grand) results[grand.id] = grand.eval(ctx);

    let xpBadges = 0;
    for (const b of BADGES) {
      const unlocked = Boolean(st.unlocked[b.id] || results[b.id]?.ok);
      if (unlocked) xpBadges += b.xpBonus;
    }

    const totalXp = baseXp + xpBadges;
    const lvInfo = levelFromXp(totalXp);

    return {
      totalXp,
      lvInfo,
      breakdown: {
        latihan: xpLatihan,
        tantangan: xpTantangan,
        sandbox: xpSandbox,
        eksplor: xpEksplor + xpStreak,
        badges: xpBadges
      },
      ctx,
      results
    };
  }

  function evaluateAndPersist(silent = false, skipRender = false) {
    const st = loadState();
    const summary = computeSummary(st);
    const newlyUnlocked = [];

    for (const b of BADGES) {
      const r = summary.results[b.id];
      if (r && r.ok && !st.unlocked[b.id]) {
        st.unlocked[b.id] = Date.now();
        newlyUnlocked.push(b);
      }
    }

    // Recompute if new badges added XP
    const finalSummary = newlyUnlocked.length ? computeSummary(st) : summary;
    const prevLv = st.lastLevel || 1;
    const newLv = finalSummary.lvInfo.lv;
    if (newLv > prevLv) {
      st.lastLevel = newLv;
    }
    saveState(st);
    updateNavbarPill(finalSummary);

    if (!silent) {
      for (const b of newlyUnlocked) {
        enqueueToast("Lencana Terbuka: " + b.nama, "+" + b.xpBonus + " XP • " + b.deskripsi, "badge");
      }
      if (newLv > prevLv) {
        enqueueToast("Naik ke Level " + newLv + "!", finalSummary.lvInfo.gelar + " (" + finalSummary.totalXp + " XP)", "level");
      }
    }

    if (!skipRender && !document.getElementById("pencapaian")?.hidden) {
      renderPage();
    }
    if (newlyUnlocked.length && !document.getElementById("sandbox")?.hidden && window.PrincipiaSandbox?.refreshControls) {
      window.PrincipiaSandbox.refreshControls();
    }
    return finalSummary;
  }

  function enqueueToast(judul, sub, tipe) {
    toastQueue.push({ judul, sub, tipe });
    if (!toastActive) processNextToast();
  }

  function processNextToast() {
    if (!toastQueue.length) {
      toastActive = false;
      return;
    }
    toastActive = true;
    const item = toastQueue.shift();
    let el = document.getElementById("principiaBadgeToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "principiaBadgeToast";
      el.className = "pb-toast";
      document.body.appendChild(el);
    }
    const icon = item.tipe === "level" ? ICONS.crown : ICONS.award;
    el.className = "pb-toast " + (item.tipe === "level" ? "pb-toast-level" : "pb-toast-badge");
    el.innerHTML = `<div class="pb-toast-icon">${icon}</div><div class="pb-toast-body"><strong>${item.judul}</strong><span>${item.sub}</span></div>`;
    requestAnimationFrame(() => el.classList.add("tampil"));
    setTimeout(() => {
      el.classList.remove("tampil");
      setTimeout(() => processNextToast(), 320);
    }, 3400);
  }

  function updateNavbarPill(summary) {
    const pill = document.getElementById("ltLevelPill");
    if (!pill) return;
    const s = summary || computeSummary(loadState());
    pill.textContent = `Lv. ${s.lvInfo.lv}`;
    pill.title = `${s.lvInfo.gelar} • ${s.totalXp} XP (${s.lvInfo.pct}% ke Level ${s.lvInfo.lv + 1})`;
  }

  async function syncFromServer(silent = true) {
    const st = loadState();
    try {
      const [revRes, strRes] = await Promise.allSettled([
        fetch("/api/latihan/review").then(r => r.ok ? r.json() : null),
        fetch("/api/latihan/streak").then(r => r.ok ? r.json() : null)
      ]);
      if (revRes.status === "fulfilled" && revRes.value && Array.isArray(revRes.value.sesi)) {
        const list = revRes.value.sesi;
        st.latihan.sesi = Math.max(st.latihan.sesi, list.length);
        let benar = 0, best = 0, high = 0, perf = 0;
        for (const s of list) {
          benar += Number(s.benar || 0);
          const n = Number(s.nilai || 0);
          if (n > best) best = n;
          if (n >= 80) high++;
          if (n >= 100) perf++;
        }
        st.latihan.benar = Math.max(st.latihan.benar, benar);
        st.latihan.bestScore = Math.max(st.latihan.bestScore, best);
        st.latihan.highCount = Math.max(st.latihan.highCount, high);
        st.latihan.perfectCount = Math.max(st.latihan.perfectCount, perf);
      }
      if (strRes.status === "fulfilled" && strRes.value) {
        st.streak.saat_ini = Number(strRes.value.saat_ini || 0);
        st.streak.terpanjang = Math.max(st.streak.terpanjang || 0, Number(strRes.value.terpanjang || 0));
      }
      saveState(st);
    } catch {
      // Tetap bekerja normal walau offline
    }
    return evaluateAndPersist(silent);
  }

  function recordBab(babId) {
    if (!babId) return;
    const st = loadState();
    if (!st.babVisited.includes(babId)) {
      st.babVisited.push(babId);
      saveState(st);
      evaluateAndPersist(!initializedSilent);
    }
  }

  function recordLatihan(hasil) {
    const st = loadState();
    st.latihan.sesi = (st.latihan.sesi || 0) + 1;
    st.latihan.benar = (st.latihan.benar || 0) + Number(hasil?.benar || 0);
    const nilai = Number(hasil?.nilai || 0);
    st.latihan.bestScore = Math.max(st.latihan.bestScore || 0, nilai);
    if (nilai >= 80) st.latihan.highCount = (st.latihan.highCount || 0) + 1;
    if (nilai >= 100) st.latihan.perfectCount = (st.latihan.perfectCount || 0) + 1;
    if (hasil?.streak) {
      st.streak.saat_ini = Number(hasil.streak.saat_ini || 0);
      st.streak.terpanjang = Math.max(st.streak.terpanjang || 0, Number(hasil.streak.terpanjang || 0));
    }
    saveState(st);
    evaluateAndPersist(false);
  }

  function recordTantangan() {
    evaluateAndPersist(false);
  }

  function recordSandbox(eventKey) {
    const st = loadState();
    if (eventKey === "eksperimen") {
      st.sandbox.eksperimen = (st.sandbox.eksperimen || 0) + 1;
    } else if (eventKey === "mekanikaTarget") {
      st.sandbox.mekanikaTarget = (st.sandbox.mekanikaTarget || 0) + 1;
    } else if (eventKey === "optikSensor") {
      st.sandbox.optikSensor = (st.sandbox.optikSensor || 0) + 1;
    } else if (eventKey === "listrikLampu") {
      st.sandbox.listrikLampu = (st.sandbox.listrikLampu || 0) + 1;
    } else if (eventKey === "zeroG") {
      st.sandbox.zeroG = (st.sandbox.zeroG || 0) + 1;
    } else if (eventKey === "gelombangDetektor") {
      st.sandbox.gelombangDetektor = (st.sandbox.gelombangDetektor || 0) + 1;
    } else if (eventKey === "partikelDetektor") {
      st.sandbox.partikelDetektor = (st.sandbox.partikelDetektor || 0) + 1;
    } else if (eventKey === "termoKritis") {
      st.sandbox.termoKritis = (st.sandbox.termoKritis || 0) + 1;
    }
    saveState(st);
    evaluateAndPersist(false);
  }

  function renderPage() {
    const box = document.getElementById("pencapaian");
    if (!box) return;
    const s = evaluateAndPersist(true, true);
    const st = loadState();
    const unlockedCount = BADGES.filter(b => Boolean(st.unlocked[b.id] || s.results[b.id]?.ok)).length;

    const listTampil = BADGES.filter(b => {
      const isOpen = Boolean(st.unlocked[b.id] || s.results[b.id]?.ok);
      if (activeFilter === "terbuka") return isOpen;
      if (activeFilter === "terkunci") return !isOpen;
      return true;
    });

    box.innerHTML = `
      <div class="panel pb-hero-panel">
        <div class="pb-level-row">
          <div class="pb-level-emblem">
            <span class="pb-lv-tag">LEVEL</span>
            <strong>${s.lvInfo.lv}</strong>
          </div>
          <div class="pb-level-info">
            <div class="pb-level-top">
              <div>
                <span class="pb-rank-pill">Pangkat Fisikawan</span>
                <h2>${s.lvInfo.gelar}</h2>
                <p class="pb-rank-sub">${s.lvInfo.sub}</p>
              </div>
              <div class="pb-xp-total">
                <strong>${s.totalXp}</strong>
                <span>Total XP</span>
              </div>
            </div>
            <div class="pb-xp-bar-wrap">
              <div class="pb-xp-bar">
                <div class="pb-xp-fill" style="width:${s.lvInfo.pct}%"></div>
              </div>
              <div class="pb-xp-meta">
                <span>${s.lvInfo.pct}% menuju Level ${s.lvInfo.lv + 1}</span>
                <span>Butuh ${s.lvInfo.remain} XP lagi</span>
              </div>
            </div>
          </div>
        </div>

        <div class="pb-breakdown-grid">
          <div class="pb-stat-mini"><small>Latihan Soal</small><strong>+${s.breakdown.latihan} XP</strong></div>
          <div class="pb-stat-mini"><small>Lab Tantangan</small><strong>+${s.breakdown.tantangan} XP</strong></div>
          <div class="pb-stat-mini"><small>Mode Sandbox</small><strong>+${s.breakdown.sandbox} XP</strong></div>
          <div class="pb-stat-mini"><small>Eksplor &amp; Streak</small><strong>+${s.breakdown.eksplor} XP</strong></div>
          <div class="pb-stat-mini"><small>Bonus Lencana</small><strong>+${s.breakdown.badges} XP</strong></div>
        </div>
      </div>

      <div class="panel pb-badges-panel">
        <div class="pb-badges-header">
          <div>
            <h2>Koleksi Lencana (${unlockedCount} / ${BADGES.length})</h2>
            <p class="lt-sub" style="margin:0;">Selesaikan latihan, tantangan, dan eksperimen Sandbox untuk membuka seluruh lencana.</p>
          </div>
          <div class="pb-filters">
            <button type="button" class="pb-filter-btn ${activeFilter === "semua" ? "aktif" : ""}" data-f="semua">Semua (${BADGES.length})</button>
            <button type="button" class="pb-filter-btn ${activeFilter === "terbuka" ? "aktif" : ""}" data-f="terbuka">Terbuka (${unlockedCount})</button>
            <button type="button" class="pb-filter-btn ${activeFilter === "terkunci" ? "aktif" : ""}" data-f="terkunci">Terkunci (${BADGES.length - unlockedCount})</button>
          </div>
        </div>

        <div class="pb-badges-grid">
          ${listTampil.map(b => {
            const res = s.results[b.id] || { ok: false, cur: 0, max: 1 };
            const isOpen = Boolean(st.unlocked[b.id] || res.ok);
            const pct = Math.min(100, Math.round((res.cur / Math.max(1, res.max)) * 100));
            return `
              <div class="pb-badge-card ${isOpen ? "terbuka" : "terkunci"}">
                <div class="pb-badge-icon">${ICONS[b.icon] || ICONS.award}</div>
                <div class="pb-badge-body">
                  <div class="pb-badge-top">
                    <span class="pb-badge-kat">${b.kategori}</span>
                    <span class="pb-badge-xp">+${b.xpBonus} XP</span>
                  </div>
                  <h3>${b.nama}</h3>
                  <p>${b.deskripsi}</p>
                  <div class="pb-badge-prog">
                    <div class="pb-badge-prog-bar"><i style="width:${isOpen ? 100 : pct}%"></i></div>
                    <span>${isOpen ? "Terbuka" : `${res.cur} / ${res.max}`}</span>
                  </div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;

    box.querySelectorAll(".pb-filter-btn").forEach(btn => {
      btn.onclick = () => {
        activeFilter = btn.dataset.f;
        renderPage();
      };
    });
  }

  function renderStatistikWidget(container) {
    if (!container) return;
    const s = evaluateAndPersist(true, true);
    const st = loadState();
    const unlockedCount = BADGES.filter(b => Boolean(st.unlocked[b.id] || s.results[b.id]?.ok)).length;

    let wrap = container.querySelector(".pb-stat-widget");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "panel lt pb-stat-widget";
      container.insertBefore(wrap, container.firstChild);
    }

    wrap.innerHTML = `
      <div class="pb-widget-row">
        <div class="pb-widget-left">
          <div class="pb-level-emblem small">
            <span>LV</span>
            <strong>${s.lvInfo.lv}</strong>
          </div>
          <div>
            <strong class="pb-widget-title">${s.lvInfo.gelar} &bull; ${s.totalXp} XP</strong>
            <span class="pb-widget-sub">${unlockedCount} dari ${BADGES.length} Lencana terbuka &bull; ${s.lvInfo.pct}% menuju Lv. ${s.lvInfo.lv + 1}</span>
            <div class="pb-xp-bar mini"><div class="pb-xp-fill" style="width:${s.lvInfo.pct}%"></div></div>
          </div>
        </div>
        <a href="#pencapaian" class="tombol utama pb-widget-btn">Lihat Badges</a>
      </div>
    `;
  }

  function init() {
    syncFromServer(true).then(() => {
      initializedSilent = true;
    });
  }

  window.PrincipiaBadges = {
    init,
    syncFromServer,
    recordBab,
    recordLatihan,
    recordTantangan,
    recordSandbox,
    renderPage,
    renderStatistikWidget,
    getSummary: () => computeSummary(loadState())
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
