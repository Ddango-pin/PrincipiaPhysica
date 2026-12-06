/**
 * Prinsip Physica -> Laboratorium Sandbox Interaktif (Mobile & Desktop)
 * Terdiri dari 5 laboratorium eksperimen bebas:
 * 1. Lab Mekanika & Proyektil (Fisika 2D Rigid-Body + Ketapel)
 * 2. Lab Optik & Laser (Ray-Tracing Pantulan & Pembiasan)
 * 3. Lab Rangkaian Listrik (Grid Sirkuit + Nodal Solver Hukum Kirchhoff)
 * 4. Lab Gelombang & Riak (Kolam Riak 2D + Interferensi & Detektor)
 * 5. Lab Partikel & Magnet (Medan Listrik E, Magnet Lorentz B & Akselerator)
 * 6. Lab Termodinamika & Gas (Piston 2D, Molekul Boltzmann, & Diagram P-V)
 */
(() => {
  const $ = s => document.querySelector(s);

  const SVG = {
    move: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 9 2 12 5 15"/><polyline points="9 5 12 2 15 5"/><polyline points="15 19 12 22 9 19"/><polyline points="19 9 22 12 19 15"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/></svg>',
    ball: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/></svg>',
    block: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="6" width="16" height="12" rx="2"/></svg>',
    rampR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="4 19 20 19 4 6"/></svg>',
    rampL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="4 19 20 19 20 6"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
    erase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20H7L3 16c-.8-.8-.8-2 0-2.8L13.8 2.4c.8-.8 2-.8 2.8 0l5 5c.8.8.8 2 0 2.8L12 20"/></svg>',
    mirror: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="5" y1="19" x2="19" y2="5"/><line x1="9" y1="19" x2="12" y2="16"/><line x1="15" y1="13" x2="18" y2="10"/></svg>',
    lensC: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3c4 4 4 14 0 18c-4-4-4-14 0-18z"/></svg>',
    lensD: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 3h10c-3 5-3 13 0 18H7c3-5 3-13 0-18z"/></svg>',
    wire: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="12" x2="21" y2="12"/><circle cx="5" cy="12" r="2" fill="currentColor"/><circle cx="19" cy="12" r="2" fill="currentColor"/></svg>',
    battery: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="2" y1="12" x2="9" y2="12"/><line x1="9" y1="6" x2="9" y2="18"/><line x1="14" y1="9" x2="14" y2="15" stroke-width="3"/><line x1="14" y1="12" x2="22" y2="12"/></svg>',
    resistor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="2 12 6 12 8 7 11 17 14 7 17 17 19 12 22 12"/></svg>',
    bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>',
    fan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M12 10c0-3 2.5-5 4.5-3.5S15 11 12 12"/><path d="M14 12c3 0 5 2.5 3.5 4.5S13 15 12 12"/><path d="M12 14c0 3-2.5 5-4.5 3.5S9 13 12 12"/><path d="M10 12c-3 0-5-2.5-3.5-4.5S11 9 12 12"/></svg>',
    buzzer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 4 1.5 6 2 7H4c.5-1 2-3 2-7"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>',
    fuse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="6" y="7" width="12" height="10" rx="2"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><path d="M8.5 12c1.2-2.2 2.3 2.2 3.5 0s2.3-2.2 3.5 0"/></svg>',
    sw: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="2" y1="14" x2="8" y2="14"/><circle cx="8" cy="14" r="2"/><line x1="9.5" y1="12.5" x2="16" y2="7"/><circle cx="17" cy="14" r="2"/><line x1="19" y1="14" x2="22" y2="14"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
    reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    heavyBall: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5" fill="currentColor"/></svg>',
    attractor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-25 12 12)"/></svg>',
    prism: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="12 4 3 19 21 19"/></svg>',
    wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12c2.5-6 5-6 7.5 0s5 6 7.5 0 5-6 5 0"/></svg>',
    dualWave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="12" r="3"/><circle cx="16" cy="12" r="3"/><circle cx="8" cy="12" r="6" opacity="0.45"/><circle cx="16" cy="12" r="6" opacity="0.45"/></svg>',
    chargePos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><line x1="12" y1="8.5" x2="12" y2="15.5"/><line x1="8.5" y1="12" x2="15.5" y2="12"/></svg>',
    chargeNeg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><line x1="8.5" y1="12" x2="15.5" y2="12"/></svg>',
    magnet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="3"/><line x1="8" y1="8" x2="16" y2="16"/><line x1="16" y1="8" x2="8" y2="16"/></svg>',
    shoot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 4 19 12 5 20 8 12 5 4"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c2 3.5 5 6 5 10a5 5 0 1 1-10 0c0-2.4 1.2-4.6 3-6.5.2 1.8 1.2 2.8 2 3.5C12 6.5 12 4.5 12 2z"/></svg>',
    ice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="2" x2="12" y2="22"/><line x1="4" y1="7" x2="20" y2="17"/><line x1="20" y1="7" x2="4" y2="17"/></svg>',
    weight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M7 9h10l2 11H5L7 9z"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0"/></svg>',
    pump: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>'
  };

  function getUnlockCtx() {
    try {
      if (window.PrincipiaBadges && typeof window.PrincipiaBadges.getSummary === "function") {
        const s = window.PrincipiaBadges.getSummary();
        const st = JSON.parse(localStorage.getItem("principia_badges_v1") || "{}");
        const unlocked = st.unlocked || {};
        return {
          lv: s.lvInfo.lv,
          hasBadge: (id) => Boolean(unlocked[id] || s.results[id]?.ok)
        };
      }
    } catch {}
    return { lv: 1, hasBadge: () => false };
  }

  const UNLOCKS = {
    heavyBall: {
      reqText: "Lv. 2",
      check: (u) => u.lv >= 2 || u.hasBadge("sandbox_shooter"),
      msg: "Terkunci! Capai Level 2 atau buka lencana 'Penembak Proyektil' untuk memakai Bola Super Berat (4× massa)."
    },
    attractor: {
      reqText: "Lv. 3",
      check: (u) => u.lv >= 3 || u.hasBadge("sandbox_zerog"),
      msg: "Terkunci! Capai Level 3 atau buka lencana 'Penjelajah Gravitasi Nol' untuk menempatkan Lubang Hitam."
    },
    presetOrbit: {
      reqText: "Lv. 3",
      check: (u) => u.lv >= 3 || u.hasBadge("sandbox_zerog"),
      msg: "Terkunci! Capai Level 3 atau buka lencana 'Penjelajah Gravitasi Nol' untuk skenario Orbit Gravitasi."
    },
    prism: {
      reqText: "Lv. 2",
      check: (u) => u.lv >= 2 || u.hasBadge("sandbox_optics"),
      msg: "Terkunci! Capai Level 2 atau buka lencana 'Arsitek Cahaya' untuk memakai Prisma Dispersi."
    },
    presetPrisma: {
      reqText: "Lv. 2",
      check: (u) => u.lv >= 2 || u.hasBadge("sandbox_optics"),
      msg: "Terkunci! Capai Level 2 atau buka lencana 'Arsitek Cahaya' untuk skenario Dispersi Prisma."
    },
    battery24: {
      reqText: "Lv. 3",
      check: (u) => u.lv >= 3 || u.hasBadge("sandbox_circuit"),
      msg: "Terkunci! Capai Level 3 atau buka lencana 'Insinyur Rangkaian' untuk memakai Baterai 24V."
    },
    presetWheatstone: {
      reqText: "Lv. 3",
      check: (u) => u.lv >= 3 || u.hasBadge("sandbox_circuit"),
      msg: "Terkunci! Capai Level 3 atau buka lencana 'Insinyur Rangkaian' untuk skenario Jembatan 24V."
    },
    dualSource: {
      reqText: "Lv. 2",
      check: (u) => u.lv >= 2 || u.hasBadge("sandbox_wave"),
      msg: "Terkunci! Capai Level 2 atau buka lencana 'Master Gelombang' untuk Sumber Koheren 2×."
    },
    presetCelah: {
      reqText: "Lv. 2",
      check: (u) => u.lv >= 2 || u.hasBadge("sandbox_wave"),
      msg: "Terkunci! Capai Level 2 atau buka lencana 'Master Gelombang' untuk skenario Celah Ganda Young."
    },
    magPro: {
      reqText: "Lv. 2",
      check: (u) => u.lv >= 2 || u.hasBadge("sandbox_particle"),
      msg: "Terkunci! Capai Level 2 atau buka lencana 'Fisikawan Akselerator' untuk Magnet Super 2×."
    },
    presetThomson: {
      reqText: "Lv. 2",
      check: (u) => u.lv >= 2 || u.hasBadge("sandbox_particle"),
      msg: "Terkunci! Capai Level 2 atau buka lencana 'Fisikawan Akselerator' untuk Eksperimen e/m Thomson."
    },
    flamePro: {
      reqText: "Lv. 2",
      check: (u) => u.lv >= 2 || u.hasBadge("sandbox_termo"),
      msg: "Terkunci! Capai Level 2 atau buka lencana 'Insinyur Termodinamika' untuk Api Plasma 2×."
    },
    presetCarnot: {
      reqText: "Lv. 2",
      check: (u) => u.lv >= 2 || u.hasBadge("sandbox_termo"),
      msg: "Terkunci! Capai Level 2 atau buka lencana 'Insinyur Termodinamika' untuk Siklus Mesin Kalor."
    }
  };

  function isUnlocked(key) {
    const rule = UNLOCKS[key];
    if (!rule) return true;
    return rule.check(getUnlockCtx());
  }

  function notifyLocked(key) {
    const rule = UNLOCKS[key];
    if (!rule) return;
    const hint = document.getElementById("sbHintText");
    if (hint) {
      hint.textContent = rule.msg;
      hint.classList.add("sb-hint-alert");
      setTimeout(() => hint.classList.remove("sb-hint-alert"), 2500);
    }
  }

  let mounted = false;
  let rafId = 0;
  let lastTs = 0;
  let activeLab = "mekanika"; // mekanika | optik | listrik
  let canvas = null;
  let ctx = null;
  let cW = 600, cH = 380;

  // =========================================================================
  // STATE LAB 1: MEKANIKA & PROYEKTIIL
  // =========================================================================
  const PX_PER_M = 28;
  const M_STATE = {
    tool: "drag", // drag | ball | block | rampR | rampL | target | erase
    running: true,
    g: 9.8,
    restitusi: 0.78,
    dragUdara: false,
    showTrail: true,
    showVec: true,
    balls: [],
    blocks: [],
    ramps: [],
    targets: [],
    attractors: [],
    sparks: [],
    hits: 0,
    expRecorded: false,
    selectedBall: null,
    dragAction: null // { type: 'slingshot'|'block'|'ramp'|'target', item, sx, sy, cx, cy, ox, oy }
  };

  function seedMekanikaPreset(name = "ketapel") {
    M_STATE.balls = [];
    M_STATE.blocks = [];
    M_STATE.ramps = [];
    M_STATE.targets = [];
    M_STATE.attractors = [];
    M_STATE.sparks = [];
    M_STATE.hits = 0;
    M_STATE.dragAction = null;

    const w = cW || 500;
    const h = cH || 340;

    if (name === "ketapel") {
      M_STATE.g = 9.8;
      M_STATE.restitusi = 0.78;
      M_STATE.balls.push({
        x: w * 0.16, y: h * 0.65, vx: 0, vy: 0, r: 15, color: "#6c8ef5", trail: []
      });
      M_STATE.blocks.push({
        x: w * 0.48 - 14, y: h * 0.48, w: 28, h: h * 0.52
      });
      M_STATE.targets.push(
        { x: w * 0.76, y: h * 0.34, r: 16, hit: false },
        { x: w * 0.82, y: h * 0.72, r: 16, hit: false }
      );
    } else if (name === "seluncur") {
      M_STATE.g = 9.8;
      M_STATE.restitusi = 0.72;
      M_STATE.ramps.push(
        { x: w * 0.12, y: h * 0.24, w: w * 0.34, h: 72, dir: 1 },
        { x: w * 0.44, y: h * 0.56, w: w * 0.36, h: 72, dir: -1 }
      );
      M_STATE.balls.push({
        x: w * 0.16, y: h * 0.12, vx: 35, vy: 0, r: 14, color: "#38bdf8", trail: []
      });
      M_STATE.targets.push({ x: w * 0.32, y: h * 0.86, r: 17, hit: false });
    } else if (name === "zerog") {
      M_STATE.g = 0;
      M_STATE.restitusi = 0.96;
      const colors = ["#6c8ef5", "#c9a84c", "#34d399", "#f472b6", "#38bdf8"];
      for (let i = 0; i < 5; i++) {
        M_STATE.balls.push({
          x: w * (0.2 + i * 0.15),
          y: h * (0.3 + (i % 2) * 0.35),
          vx: (i % 2 === 0 ? 1 : -1) * (90 + i * 22),
          vy: (i % 3 === 0 ? -1 : 1) * (80 + i * 18),
          r: 13 + (i % 3) * 3,
          color: colors[i],
          trail: []
        });
      }
      M_STATE.targets.push({ x: w * 0.5, y: h * 0.5, r: 17, hit: false });
      if (window.PrincipiaBadges) window.PrincipiaBadges.recordSandbox("zeroG");
    } else if (name === "orbit") {
      M_STATE.g = 0;
      M_STATE.restitusi = 0.92;
      const cx = w * 0.5, cy = h * 0.5;
      M_STATE.attractors.push({ x: cx, y: cy, r: 20, strength: 240000 });
      const orbits = [
        { dist: 72, color: "#38bdf8", r: 10 },
        { dist: 118, color: "#6c8ef5", r: 13 },
        { dist: 158, color: "#f59e0b", r: 15, mass: 4 }
      ];
      for (const orb of orbits) {
        const vOrb = Math.sqrt(240000 / orb.dist);
        M_STATE.balls.push({
          x: cx, y: cy - orb.dist, vx: vOrb, vy: 0,
          r: orb.r, mass: orb.mass || 1, color: orb.color, trail: []
        });
      }
      M_STATE.targets.push({ x: cx + 115, y: cy + 50, r: 15, hit: false });
    }
    M_STATE.selectedBall = M_STATE.balls[0] || null;
    syncMekanikaControls();
  }

  function stepMekanika(dt) {
    if (!M_STATE.running) return;
    const gPx = M_STATE.g * PX_PER_M;
    const subSteps = 3;
    const hDt = dt / subSteps;

    for (let step = 0; step < subSteps; step++) {
      for (let i = 0; i < M_STATE.balls.length; i++) {
        const b = M_STATE.balls[i];
        // Jangan simulasikan bola yg sedang ditarik ketapel
        if (M_STATE.dragAction && M_STATE.dragAction.type === "slingshot" && M_STATE.dragAction.item === b) continue;

        b.vy += gPx * hDt;
        for (const att of M_STATE.attractors) {
          const adx = att.x - b.x, ady = att.y - b.y;
          const d2 = Math.max(900, adx * adx + ady * ady);
          const d = Math.sqrt(d2);
          const acc = att.strength / d2;
          b.vx += (adx / d) * acc * hDt;
          b.vy += (ady / d) * acc * hDt;
        }
        if (M_STATE.dragUdara) {
          b.vx *= Math.pow(0.985, hDt * 60);
          b.vy *= Math.pow(0.985, hDt * 60);
        }
        b.x += b.vx * hDt;
        b.y += b.vy * hDt;

        // Dinding kanvas
        if (b.x - b.r < 0) { b.x = b.r; b.vx = Math.abs(b.vx) * M_STATE.restitusi; }
        if (b.x + b.r > cW) { b.x = cW - b.r; b.vx = -Math.abs(b.vx) * M_STATE.restitusi; }
        if (b.y - b.r < 0) { b.y = b.r; b.vy = Math.abs(b.vy) * M_STATE.restitusi; }
        if (b.y + b.r > cH) {
          b.y = cH - b.r;
          if (Math.abs(b.vy) < 16 && M_STATE.g > 0) b.vy = 0;
          else b.vy = -Math.abs(b.vy) * M_STATE.restitusi;
          b.vx *= 0.992;
        }

        // Tumbukan Balok (AABB)
        for (const blk of M_STATE.blocks) {
          const cx = Math.max(blk.x, Math.min(b.x, blk.x + blk.w));
          const cy = Math.max(blk.y, Math.min(b.y, blk.y + blk.h));
          const dx = b.x - cx, dy = b.y - cy;
          const d2 = dx * dx + dy * dy;
          if (d2 < b.r * b.r) {
            const dist = Math.sqrt(d2) || 0.001;
            const nx = dx / dist, ny = dy / dist;
            b.x += nx * (b.r - dist);
            b.y += ny * (b.r - dist);
            const vn = b.vx * nx + b.vy * ny;
            if (vn < 0) {
              b.vx -= (1 + M_STATE.restitusi) * vn * nx;
              b.vy -= (1 + M_STATE.restitusi) * vn * ny;
            }
          }
        }

        // Tumbukan Ramp (Segitiga siku-siku)
        for (const rm of M_STATE.ramps) {
          const p1 = rm.dir === 1 ? { x: rm.x, y: rm.y } : { x: rm.x + rm.w, y: rm.y };
          const p2 = rm.dir === 1 ? { x: rm.x + rm.w, y: rm.y + rm.h } : { x: rm.x, y: rm.y + rm.h };
          const p3 = rm.dir === 1 ? { x: rm.x, y: rm.y + rm.h } : { x: rm.x + rm.w, y: rm.y + rm.h };
          const segs = [[p1, p2], [p2, p3], [p3, p1]];
          for (const [a, c] of segs) {
            const abx = c.x - a.x, aby = c.y - a.y;
            const len2 = abx * abx + aby * aby || 1;
            const t = Math.max(0, Math.min(1, ((b.x - a.x) * abx + (b.y - a.y) * aby) / len2));
            const px = a.x + abx * t, py = a.y + aby * t;
            const dx = b.x - px, dy = b.y - py;
            const d2 = dx * dx + dy * dy;
            if (d2 < b.r * b.r) {
              const dist = Math.sqrt(d2) || 0.001;
              const nx = dx / dist, ny = dy / dist;
              b.x += nx * (b.r - dist);
              b.y += ny * (b.r - dist);
              const vn = b.vx * nx + b.vy * ny;
              if (vn < 0) {
                b.vx -= (1 + M_STATE.restitusi) * vn * nx;
                b.vy -= (1 + M_STATE.restitusi) * vn * ny;
              }
            }
          }
        }
      }

      // Tumbukan Bola vs Bola
      for (let i = 0; i < M_STATE.balls.length; i++) {
        for (let j = i + 1; j < M_STATE.balls.length; j++) {
          const a = M_STATE.balls[i], b = M_STATE.balls[j];
          const dx = b.x - a.x, dy = b.y - a.y;
          const minD = a.r + b.r;
          const d2 = dx * dx + dy * dy;
          if (d2 < minD * minD && d2 > 0.0001) {
            const d = Math.sqrt(d2);
            const nx = dx / d, ny = dy / d;
            const overlap = (minD - d) * 0.5;
            a.x -= nx * overlap; a.y -= ny * overlap;
            b.x += nx * overlap; b.y += ny * overlap;
            const dvx = a.vx - b.vx, dvy = a.vy - b.vy;
            const vn = dvx * nx + dvy * ny;
            if (vn > 0) {
              const ma = a.mass || 1;
              const mb = b.mass || 1;
              const jImp = ((1 + M_STATE.restitusi) * vn) / (1 / ma + 1 / mb);
              a.vx -= (jImp / ma) * nx; a.vy -= (jImp / ma) * ny;
              b.vx += (jImp / mb) * nx; b.vy += (jImp / mb) * ny;
            }
          }
        }
      }
    }

    // Jejak & cek target
    for (const b of M_STATE.balls) {
      if (M_STATE.showTrail && (Math.hypot(b.vx, b.vy) > 15)) {
        b.trail.push({ x: b.x, y: b.y });
        if (b.trail.length > 36) b.trail.shift();
      }
      for (const tg of M_STATE.targets) {
        if (!tg.hit && Math.hypot(b.x - tg.x, b.y - tg.y) <= b.r + tg.r) {
          tg.hit = true;
          M_STATE.hits++;
          for (let k = 0; k < 14; k++) {
            const ang = (Math.PI * 2 * k) / 14;
            const spd = 70 + Math.random() * 110;
            M_STATE.sparks.push({
              x: tg.x, y: tg.y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, life: 0.7
            });
          }
          if (window.PrincipiaBadges) {
            window.PrincipiaBadges.recordSandbox("mekanikaTarget");
          }
        }
      }
    }

    for (let i = M_STATE.sparks.length - 1; i >= 0; i--) {
      const sp = M_STATE.sparks[i];
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.life -= dt;
      if (sp.life <= 0) M_STATE.sparks.splice(i, 1);
    }
  }

  function drawMekanika(isLight) {
    // Grid latar halus
    ctx.strokeStyle = isLight ? "rgba(15, 23, 42, 0.06)" : "rgba(255, 255, 255, 0.05)";
    ctx.lineWidth = 1;
    for (let gx = 0; gx < cW; gx += 36) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, cH); ctx.stroke();
    }
    for (let gy = 0; gy < cH; gy += 36) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(cW, gy); ctx.stroke();
    }

    // Gambar Balok
    for (const blk of M_STATE.blocks) {
      ctx.fillStyle = isLight ? "#cbd5e1" : "#273248";
      ctx.strokeStyle = isLight ? "#64748b" : "#4b5e80";
      ctx.lineWidth = 2;
      ctx.fillRect(blk.x, blk.y, blk.w, blk.h);
      ctx.strokeRect(blk.x, blk.y, blk.w, blk.h);
    }

    // Gambar Ramp
    for (const rm of M_STATE.ramps) {
      ctx.beginPath();
      if (rm.dir === 1) {
        ctx.moveTo(rm.x, rm.y);
        ctx.lineTo(rm.x + rm.w, rm.y + rm.h);
        ctx.lineTo(rm.x, rm.y + rm.h);
      } else {
        ctx.moveTo(rm.x + rm.w, rm.y);
        ctx.lineTo(rm.x + rm.w, rm.y + rm.h);
        ctx.lineTo(rm.x, rm.y + rm.h);
      }
      ctx.closePath();
      ctx.fillStyle = isLight ? "rgba(54, 96, 216, 0.14)" : "rgba(108, 142, 245, 0.22)";
      ctx.strokeStyle = "#6c8ef5";
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
    }

    // Gambar Target
    for (const tg of M_STATE.targets) {
      if (tg.hit) continue;
      ctx.save();
      ctx.beginPath();
      ctx.arc(tg.x, tg.y, tg.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(234, 179, 8, 0.2)";
      ctx.strokeStyle = "#eab308";
      ctx.lineWidth = 2.5;
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(tg.x, tg.y, tg.r * 0.45, 0, Math.PI * 2);
      ctx.fillStyle = "#eab308";
      ctx.fill();
      ctx.restore();
    }

    // Gambar Attractor / Lubang Hitam
    const nowSec = performance.now() / 1000;
    for (const att of M_STATE.attractors) {
      ctx.save();
      ctx.translate(att.x, att.y);
      ctx.rotate(nowSec * 1.8);
      ctx.beginPath();
      ctx.arc(0, 0, att.r + 10, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(168, 85, 247, 0.55)";
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(0, 0, att.r, 0, Math.PI * 2);
      ctx.fillStyle = "#09090b";
      ctx.fill();
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.restore();
    }

    // Gambar Jejak & Bola
    for (const b of M_STATE.balls) {
      if (M_STATE.showTrail && b.trail.length > 1) {
        ctx.beginPath();
        for (let k = 0; k < b.trail.length; k++) {
          if (k === 0) ctx.moveTo(b.trail[k].x, b.trail[k].y);
          else ctx.lineTo(b.trail[k].x, b.trail[k].y);
        }
        ctx.strokeStyle = b.color + "55";
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = b.color;
      ctx.fill();
      ctx.strokeStyle = (b.mass || 1) > 1 ? "#fef08a" : "#ffffff";
      ctx.lineWidth = b === M_STATE.selectedBall ? 2.5 : ((b.mass || 1) > 1 ? 2.2 : 1.2);
      ctx.stroke();

      if ((b.mass || 1) > 1) {
        ctx.fillStyle = "#0f172a";
        ctx.font = "bold 9px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("4×", b.x, b.y + 0.5);
        ctx.textBaseline = "alphabetic";
      }

      // Vektor kecepatan
      if (M_STATE.showVec && Math.hypot(b.vx, b.vy) > 12) {
        const vxLen = Math.max(-65, Math.min(65, b.vx * 0.16));
        const vyLen = Math.max(-65, Math.min(65, b.vy * 0.16));
        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(b.x + vxLen, b.y + vyLen);
        ctx.strokeStyle = "#22c55e";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }

    // Gambar Slingshot ketapel saat menarik bola
    if (M_STATE.dragAction && M_STATE.dragAction.type === "slingshot") {
      const da = M_STATE.dragAction;
      const b = da.item;
      const dx = b.x - da.cx;
      const dy = b.y - da.cy;
      const vx0 = Math.max(-420, Math.min(420, dx * 4.5));
      const vy0 = Math.max(-420, Math.min(420, dy * 4.5));

      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(da.cx, da.cy);
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 2.5;
      ctx.setLineDash([5, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Prediksi lintasan parabola
      const gPx = M_STATE.g * PX_PER_M;
      ctx.fillStyle = isLight ? "rgba(54, 96, 216, 0.55)" : "rgba(108, 142, 245, 0.65)";
      for (let t = 0.06; t <= 0.9; t += 0.08) {
        const px = b.x + vx0 * t;
        const py = b.y + vy0 * t + 0.5 * gPx * t * t;
        if (px < 0 || px > cW || py > cH) break;
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Partikel ledakan target
    for (const sp of M_STATE.sparks) {
      ctx.globalAlpha = Math.max(0, sp.life / 0.7);
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = "#facc15";
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // HUD
    const ref = M_STATE.selectedBall || M_STATE.balls[0];
    const spd = ref ? (Math.hypot(ref.vx, ref.vy) / PX_PER_M).toFixed(1) : "0.0";
    const ek = ref ? (0.5 * (ref.mass || 1) * Math.pow(Math.hypot(ref.vx, ref.vy) / PX_PER_M, 2)).toFixed(1) : "0.0";
    const hud = document.getElementById("sbHudInfo");
    if (hud) {
      hud.textContent = `g = ${M_STATE.g.toFixed(1)} m/s² • Bola: ${M_STATE.balls.length} • v = ${spd} m/s • Ek = ${ek} J • Target kena: ${M_STATE.hits}`;
    }
  }

  // =========================================================================
  // STATE LAB 2: OPTIK & LASER (RAY TRACING)
  // =========================================================================
  const O_STATE = {
    tool: "drag", // drag | mirror | lensC | lensD | sensor | wall | erase
    laser: { x: 65, y: 180, angle: 0, multi: false, color: "#ef4444" },
    items: [], // { id, type: 'mirror'|'lensC'|'lensD'|'wall'|'sensor', x, y, len, angle, hit? }
    selectedId: null,
    dragAction: null,
    sensorTriggered: false
  };

  function seedOptikPreset(name = "periskop") {
    const w = cW || 500;
    const h = cH || 340;
    O_STATE.items = [];
    O_STATE.sensorTriggered = false;

    if (name === "periskop") {
      O_STATE.laser = { x: w * 0.14, y: h * 0.72, angle: 0, multi: false, color: "#ef4444" };
      O_STATE.items.push(
        { id: 1, type: "mirror", x: w * 0.45, y: h * 0.72, len: 76, angle: -Math.PI / 4 },
        { id: 2, type: "mirror", x: w * 0.45, y: h * 0.28, len: 76, angle: -Math.PI / 4 },
        { id: 3, type: "sensor", x: w * 0.82, y: h * 0.28, len: 22, angle: 0, hit: false }
      );
      O_STATE.selectedId = 1;
    } else if (name === "lensa") {
      O_STATE.laser = { x: w * 0.12, y: h * 0.5, angle: 0, multi: true, color: "#38bdf8" };
      O_STATE.items.push(
        { id: 10, type: "lensC", x: w * 0.44, y: h * 0.5, len: 110, angle: Math.PI / 2 },
        { id: 11, type: "sensor", x: w * 0.78, y: h * 0.5, len: 22, angle: 0, hit: false }
      );
      O_STATE.selectedId = 10;
    } else if (name === "prisma") {
      O_STATE.laser = { x: w * 0.14, y: h * 0.5, angle: 0, multi: false, color: "#e2e8f0" };
      O_STATE.items.push(
        { id: 30, type: "prism", x: w * 0.44, y: h * 0.5, len: 74, angle: 0 },
        { id: 31, type: "sensor", x: w * 0.84, y: h * 0.62, len: 22, angle: 0, hit: false }
      );
      O_STATE.selectedId = 30;
    } else {
      O_STATE.laser = { x: w * 0.14, y: h * 0.3, angle: 0.25, multi: false, color: "#22c55e" };
      O_STATE.items.push(
        { id: 20, type: "wall", x: w * 0.48, y: h * 0.45, len: 90, angle: Math.PI / 2 },
        { id: 21, type: "mirror", x: w * 0.52, y: h * 0.78, len: 86, angle: 0 },
        { id: 22, type: "sensor", x: w * 0.84, y: h * 0.28, len: 22, angle: 0, hit: false }
      );
      O_STATE.selectedId = 21;
    }
    syncOptikControls();
  }

  function prismVertices(it) {
    const r = (it.len || 70) * 0.58;
    const pts = [];
    for (let k = 0; k < 3; k++) {
      const a = it.angle - Math.PI / 2 + (k * 2 * Math.PI) / 3;
      pts.push({ x: it.x + Math.cos(a) * r, y: it.y + Math.sin(a) * r });
    }
    return pts;
  }

  function intersectRaySegment(ox, oy, dx, dy, x1, y1, x2, y2) {
    const vx = x2 - x1, vy = y2 - y1;
    const denom = dx * vy - dy * vx;
    if (Math.abs(denom) < 1e-6) return null;
    const qpx = x1 - ox, qpy = y1 - oy;
    const t = (qpx * vy - qpy * vx) / denom;
    const u = (qpx * dy - qpy * dx) / denom;
    if (t > 1.5 && u >= 0 && u <= 1) {
      return { t, u, x: ox + dx * t, y: oy + dy * t };
    }
    return null;
  }

  function intersectRayCircle(ox, oy, dx, dy, cx, cy, r) {
    const fx = ox - cx, fy = oy - cy;
    const b = 2 * (fx * dx + fy * dy);
    const c = fx * fx + fy * fy - r * r;
    let disc = b * b - 4 * c;
    if (disc < 0) return null;
    disc = Math.sqrt(disc);
    const t1 = (-b - disc) / 2;
    const t2 = (-b + disc) / 2;
    const t = t1 > 1.5 ? t1 : (t2 > 1.5 ? t2 : -1);
    if (t < 0) return null;
    return { t, x: ox + dx * t, y: oy + dy * t };
  }

  function drawOptik(isLight) {
    for (const it of O_STATE.items) {
      if (it.type === "sensor") it.hit = false;
    }

    const rays = O_STATE.laser.multi
      ? [-24, 0, 24].map(off => ({
          ox: O_STATE.laser.x - Math.sin(O_STATE.laser.angle) * off,
          oy: O_STATE.laser.y + Math.cos(O_STATE.laser.angle) * off,
          ang: O_STATE.laser.angle,
          color: O_STATE.laser.color,
          dispersed: false,
          depth: 0
        }))
      : [{ ox: O_STATE.laser.x, oy: O_STATE.laser.y, ang: O_STATE.laser.angle, color: O_STATE.laser.color, dispersed: false, depth: 0 }];

    let totalBounces = 0;
    const queue = [...rays];

    while (queue.length > 0 && totalBounces < 60) {
      const r0 = queue.shift();
      let ox = r0.ox, oy = r0.oy;
      let dx = Math.cos(r0.ang), dy = Math.sin(r0.ang);
      const rayColor = r0.color;

      for (let bounce = r0.depth; bounce < 10; bounce++) {
        let best = { t: 2500, kind: "bounds", x: ox + dx * 2500, y: oy + dy * 2500 };

        // Batas layar
        if (dx > 1e-5) { const t = (cW - ox) / dx; if (t > 1.5 && t < best.t) best = { t, kind: "bounds", x: cW, y: oy + dy * t }; }
        if (dx < -1e-5) { const t = (0 - ox) / dx; if (t > 1.5 && t < best.t) best = { t, kind: "bounds", x: 0, y: oy + dy * t }; }
        if (dy > 1e-5) { const t = (cH - oy) / dy; if (t > 1.5 && t < best.t) best = { t, kind: "bounds", x: ox + dx * t, y: cH }; }
        if (dy < -1e-5) { const t = (0 - oy) / dy; if (t > 1.5 && t < best.t) best = { t, kind: "bounds", x: ox + dx * t, y: 0 }; }

        for (const it of O_STATE.items) {
          if (it.type === "sensor") {
            const hit = intersectRayCircle(ox, oy, dx, dy, it.x, it.y, 16);
            if (hit && hit.t < best.t) best = { ...hit, kind: "sensor", item: it };
          } else if (it.type === "prism") {
            const pts = prismVertices(it);
            for (let k = 0; k < 3; k++) {
              const p1 = pts[k], p2 = pts[(k + 1) % 3];
              const hit = intersectRaySegment(ox, oy, dx, dy, p1.x, p1.y, p2.x, p2.y);
              if (hit && hit.t < best.t) best = { ...hit, kind: "prism", item: it };
            }
          } else {
            const hl = it.len / 2;
            const x1 = it.x - Math.cos(it.angle) * hl;
            const y1 = it.y - Math.sin(it.angle) * hl;
            const x2 = it.x + Math.cos(it.angle) * hl;
            const y2 = it.y + Math.sin(it.angle) * hl;
            const hit = intersectRaySegment(ox, oy, dx, dy, x1, y1, x2, y2);
            if (hit && hit.t < best.t) best = { ...hit, kind: it.type, item: it };
          }
        }

        // Gambar segmen sinar
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(best.x, best.y);
        ctx.strokeStyle = rayColor;
        ctx.lineWidth = 2.6;
        ctx.shadowColor = rayColor;
        ctx.shadowBlur = 8;
        ctx.stroke();
        ctx.restore();

        if (best.kind === "bounds" || best.kind === "wall") break;

        if (best.kind === "sensor") {
          best.item.hit = true;
          if (!O_STATE.sensorTriggered) {
            O_STATE.sensorTriggered = true;
            if (window.PrincipiaBadges) window.PrincipiaBadges.recordSandbox("optikSensor");
          }
          break;
        }

        if (best.kind === "prism") {
          totalBounces++;
          const baseAng = Math.atan2(dy, dx);
          if (!r0.dispersed) {
            const specs = [
              { col: "#ef4444", dev: 0.14 },
              { col: "#22c55e", dev: 0.25 },
              { col: "#3b82f6", dev: 0.37 }
            ];
            for (const sp of specs) {
              const na = baseAng + sp.dev;
              queue.push({
                ox: best.x + Math.cos(na) * 4,
                oy: best.y + Math.sin(na) * 4,
                ang: na,
                color: sp.col,
                dispersed: true,
                depth: bounce + 1
              });
            }
            break;
          } else {
            const na = baseAng + 0.08;
            dx = Math.cos(na);
            dy = Math.sin(na);
            ox = best.x + dx * 3;
            oy = best.y + dy * 3;
          }
        } else if (best.kind === "mirror") {
          totalBounces++;
          const it = best.item;
          let nx = -Math.sin(it.angle), ny = Math.cos(it.angle);
          const dot = dx * nx + dy * ny;
          dx = dx - 2 * dot * nx;
          dy = dy - 2 * dot * ny;
          ox = best.x;
          oy = best.y;
        } else if (best.kind === "lensC" || best.kind === "lensD") {
          totalBounces++;
          const it = best.item;
          const offset = (best.u - 0.5) * it.len;
          const f = 145;
          const deflect = (best.kind === "lensC" ? -1 : 1) * Math.atan2(offset, f);
          // Arah normal lensa mengikuti sisi datangnya sinar
          const nx = -Math.sin(it.angle), ny = Math.cos(it.angle);
          const sign = (dx * nx + dy * ny) >= 0 ? 1 : -1;
          const curAng = Math.atan2(dy, dx);
          const newAng = curAng + sign * deflect;
          dx = Math.cos(newAng);
          dy = Math.sin(newAng);
          ox = best.x + dx * 2;
          oy = best.y + dy * 2;
        }
      }
    }

    // Gambar item optik
    for (const it of O_STATE.items) {
      const isSel = it.id === O_STATE.selectedId;
      if (it.type === "sensor") {
        ctx.beginPath();
        ctx.arc(it.x, it.y, 16, 0, Math.PI * 2);
        ctx.fillStyle = it.hit ? "rgba(34, 197, 94, 0.35)" : "rgba(100, 116, 139, 0.25)";
        ctx.strokeStyle = it.hit ? "#22c55e" : (isSel ? "#6c8ef5" : "#94a3b8");
        ctx.lineWidth = isSel ? 3 : 2;
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(it.x, it.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = it.hit ? "#22c55e" : "#64748b";
        ctx.fill();
      } else if (it.type === "prism") {
        const pts = prismVertices(it);
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        ctx.lineTo(pts[1].x, pts[1].y);
        ctx.lineTo(pts[2].x, pts[2].y);
        ctx.closePath();
        ctx.fillStyle = "rgba(148, 163, 184, 0.22)";
        ctx.strokeStyle = isSel ? "#facc15" : "#38bdf8";
        ctx.lineWidth = isSel ? 3 : 2.2;
        ctx.fill();
        ctx.stroke();
      } else {
        const hl = it.len / 2;
        const x1 = it.x - Math.cos(it.angle) * hl;
        const y1 = it.y - Math.sin(it.angle) * hl;
        const x2 = it.x + Math.cos(it.angle) * hl;
        const y2 = it.y + Math.sin(it.angle) * hl;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        if (it.type === "mirror") {
          ctx.strokeStyle = isSel ? "#facc15" : "#38bdf8";
          ctx.lineWidth = 5;
        } else if (it.type === "lensC") {
          ctx.strokeStyle = isSel ? "#facc15" : "#a78bfa";
          ctx.lineWidth = 6;
        } else if (it.type === "lensD") {
          ctx.strokeStyle = isSel ? "#facc15" : "#ec4899";
          ctx.lineWidth = 6;
        } else {
          ctx.strokeStyle = isSel ? "#facc15" : (isLight ? "#475569" : "#94a3b8");
          ctx.lineWidth = 8;
        }
        ctx.lineCap = "round";
        ctx.stroke();
      }
    }

    // Gambar Sumber Laser
    const L = O_STATE.laser;
    ctx.save();
    ctx.translate(L.x, L.y);
    ctx.rotate(L.angle);
    ctx.fillStyle = isLight ? "#1e293b" : "#334155";
    ctx.strokeStyle = O_STATE.selectedId === "laser" ? "#facc15" : L.color;
    ctx.lineWidth = 2;
    ctx.fillRect(-16, -10, 32, 20);
    ctx.strokeRect(-16, -10, 32, 20);
    ctx.fillStyle = L.color;
    ctx.fillRect(14, -4, 6, 8);
    ctx.restore();

    const hud = document.getElementById("sbHudInfo");
    if (hud) {
      const anyHit = O_STATE.items.some(i => i.type === "sensor" && i.hit);
      hud.textContent = `Objek: ${O_STATE.items.length} • Interaksi Sinar: ${totalBounces} • Sensor: ${anyHit ? "TERDETEKSI (AKTIF)" : "Menunggu Sinar"}`;
    }
  }

  // =========================================================================
  // STATE LAB 3: RANGKAIAN LISTRIK (NODAL SOLVER 5x3 GRID)
  // =========================================================================
  const C_STATE = {
    cols: 5,
    rows: 3,
    tool: "wire", // wire | battery | bulb | resistor | switch | erase
    edges: new Map(), // key "r1,c1-r2,c2" -> { type, r1, c1, r2, c2, R, V, closed, I, Vdiff }
    selectedNode: null,
    nodeV: [],
    shortCircuit: false,
    elecPhase: 0,
    bulbLitRecorded: false
  };

  function edgeKey(r1, c1, r2, c2) {
    if (r1 > r2 || (r1 === r2 && c1 > c2)) {
      return `${r2},${c2}-${r1},${c1}`;
    }
    return `${r1},${c1}-${r2},${c2}`;
  }

  function defaultCircuitR(type) {
    if (type === "bulb") return 60;
    if (type === "fan") return 40;
    if (type === "buzzer") return 80;
    if (type === "resistor") return 100;
    if (type === "fuse") return 0.2;
    return 0.05;
  }

  function seedListrikPreset(name = "seri") {
    C_STATE.edges.clear();
    C_STATE.selectedNode = null;
    C_STATE.bulbLitRecorded = false;

    const put = (r1, c1, r2, c2, type, opts = {}) => {
      const k = edgeKey(r1, c1, r2, c2);
      const [ar1, ac1, ar2, ac2] = (r1 < r2 || (r1 === r2 && c1 < c2)) ? [r1, c1, r2, c2] : [r2, c2, r1, c1];
      C_STATE.edges.set(k, {
        type, r1: ar1, c1: ac1, r2: ar2, c2: ac2,
        R: opts.R ?? defaultCircuitR(type),
        V: opts.V ?? (type === "battery" ? 9 : 0),
        closed: opts.closed ?? true,
        blown: Boolean(opts.blown),
        spinAngle: 0,
        I: 0, Vdiff: 0
      });
    };

    if (name === "seri") {
      put(0, 1, 1, 1, "battery", { V: 9 });
      put(1, 1, 2, 1, "wire");
      put(0, 1, 0, 2, "switch", { closed: true });
      put(0, 2, 0, 3, "bulb");
      put(0, 3, 1, 3, "resistor");
      put(1, 3, 2, 3, "wire");
      put(2, 1, 2, 2, "wire");
      put(2, 2, 2, 3, "wire");
    } else if (name === "paralel") {
      put(0, 1, 1, 1, "battery", { V: 9 });
      put(1, 1, 2, 1, "wire");
      put(0, 1, 0, 2, "wire");
      put(0, 2, 1, 2, "bulb");
      put(1, 2, 2, 2, "wire");
      put(0, 2, 0, 3, "wire");
      put(0, 3, 1, 3, "fan");
      put(1, 3, 2, 3, "wire");
      put(2, 1, 2, 2, "wire");
      put(2, 2, 2, 3, "wire");
    } else if (name === "wheatstone") {
      put(0, 0, 1, 0, "battery", { V: 24 });
      put(1, 0, 2, 0, "wire");
      put(0, 0, 0, 1, "switch", { closed: true });
      put(0, 1, 0, 2, "resistor", { R: 100 });
      put(0, 2, 0, 3, "bulb", { R: 60 });
      put(0, 1, 1, 1, "wire");
      put(1, 1, 1, 2, "bulb", { R: 60 });
      put(1, 2, 1, 3, "resistor", { R: 100 });
      put(0, 3, 1, 3, "wire");
      put(1, 3, 2, 3, "wire");
      put(2, 0, 2, 1, "wire");
      put(2, 1, 2, 2, "wire");
      put(2, 2, 2, 3, "wire");
    }
    solveCircuit();
  }

  function solveCircuit(pass = 0) {
    const N = C_STATE.cols * C_STATE.rows;
    const A = Array.from({ length: N }, () => Array(N).fill(0));
    const b = Array(N).fill(0);
    const idx = (r, c) => r * C_STATE.cols + c;

    // Ground lemah di semua node supaya matriks selalu invertible meski ada node terpisah
    for (let i = 0; i < N; i++) {
      A[i][i] += 1e-6;
    }

    // Temukan satu node referensi ground (node pertama dari baterai jika ada, atau node 0)
    let gndIdx = 0;
    for (const e of C_STATE.edges.values()) {
      if (e.type === "battery") {
        gndIdx = idx(e.r2, e.c2);
        break;
      }
    }

    const isOpen = e => (e.type === "switch" && !e.closed) || (e.type === "fuse" && e.blown);

    for (const e of C_STATE.edges.values()) {
      if (isOpen(e)) continue;
      const u = idx(e.r1, e.c1);
      const v = idx(e.r2, e.c2);
      const rEff = e.type === "battery" ? 0.5 : Math.max(0.05, e.R);
      const G = 1 / rEff;

      A[u][u] += G;
      A[v][v] += G;
      A[u][v] -= G;
      A[v][u] -= G;

      if (e.type === "battery") {
        // node r1 lebih tinggi +V dibanding node r2
        const Ieq = e.V * G;
        b[u] += Ieq;
        b[v] -= Ieq;
      }
    }

    // Kunci node ground ke 0V
    for (let j = 0; j < N; j++) A[gndIdx][j] = 0;
    A[gndIdx][gndIdx] = 1;
    b[gndIdx] = 0;

    // Eliminasi Gauss dengan partial pivoting
    for (let k = 0; k < N; k++) {
      let maxRow = k;
      for (let i = k + 1; i < N; i++) {
        if (Math.abs(A[i][k]) > Math.abs(A[maxRow][k])) maxRow = i;
      }
      [A[k], A[maxRow]] = [A[maxRow], A[k]];
      [b[k], b[maxRow]] = [b[maxRow], b[k]];
      const piv = A[k][k];
      if (Math.abs(piv) < 1e-12) continue;
      for (let i = k + 1; i < N; i++) {
        const f = A[i][k] / piv;
        for (let j = k; j < N; j++) A[i][j] -= f * A[k][j];
        b[i] -= f * b[k];
      }
    }

    const V = Array(N).fill(0);
    for (let i = N - 1; i >= 0; i--) {
      let sum = b[i];
      for (let j = i + 1; j < N; j++) sum -= A[i][j] * V[j];
      V[i] = Math.abs(A[i][i]) > 1e-12 ? sum / A[i][i] : 0;
    }
    C_STATE.nodeV = V;

    let anyLit = false;
    let shortC = false;
    let fuseBlew = false;
    for (const e of C_STATE.edges.values()) {
      if (isOpen(e)) {
        e.I = 0; e.Vdiff = 0;
        continue;
      }
      const u = idx(e.r1, e.c1);
      const v = idx(e.r2, e.c2);
      const dv = V[u] - V[v];
      e.Vdiff = dv;
      if (e.type === "battery") {
        e.I = (e.V - dv) / 0.5;
        if (Math.abs(e.I) > 6.0) shortC = true;
      } else {
        e.I = dv / Math.max(0.05, e.R);
        if (e.type === "fuse" && !e.blown && Math.abs(e.I) > 1.5) {
          e.blown = true;
          fuseBlew = true;
        }
        if (e.type === "bulb" && Math.abs(e.I) >= 0.015) anyLit = true;
      }
    }

    if (fuseBlew && pass < 2) {
      solveCircuit(pass + 1);
      return;
    }

    C_STATE.shortCircuit = shortC;
    if (anyLit && !C_STATE.bulbLitRecorded) {
      C_STATE.bulbLitRecorded = true;
      if (window.PrincipiaBadges) window.PrincipiaBadges.recordSandbox("listrikLampu");
    }
  }

  function circuitNodePos(r, c) {
    const padX = Math.max(34, cW * 0.12);
    const padY = Math.max(38, cH * 0.18);
    const stepX = (cW - padX * 2) / (C_STATE.cols - 1);
    const stepY = (cH - padY * 2) / (C_STATE.rows - 1);
    return { x: padX + c * stepX, y: padY + r * stepY };
  }

  function drawListrik(isLight, dt) {
    C_STATE.elecPhase = (C_STATE.elecPhase + dt * 1.4) % 1;

    // Gambar slot grid panduan samar
    ctx.strokeStyle = isLight ? "rgba(15, 23, 42, 0.08)" : "rgba(255, 255, 255, 0.07)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    for (let r = 0; r < C_STATE.rows; r++) {
      for (let c = 0; c < C_STATE.cols; c++) {
        const p = circuitNodePos(r, c);
        if (c + 1 < C_STATE.cols) {
          const pr = circuitNodePos(r, c + 1);
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(pr.x, pr.y); ctx.stroke();
        }
        if (r + 1 < C_STATE.rows) {
          const pd = circuitNodePos(r + 1, c);
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(pd.x, pd.y); ctx.stroke();
        }
      }
    }
    ctx.setLineDash([]);

    // Gambar komponen pada setiap edge
    let totalI = 0;
    let activeLoads = 0;
    let blownFuses = 0;
    for (const e of C_STATE.edges.values()) {
      const p1 = circuitNodePos(e.r1, e.c1);
      const p2 = circuitNodePos(e.r2, e.c2);
      const mx = (p1.x + p2.x) / 2;
      const my = (p1.y + p2.y) / 2;
      const ang = Math.atan2(p2.y - p1.y, p2.x - p1.x);
      const active = Math.abs(e.I) >= 0.005;
      const energized = Math.abs(e.I) >= 0.015;
      if (e.type === "battery") totalI += Math.abs(e.I);
      if ((e.type === "bulb" || e.type === "fan" || e.type === "buzzer") && energized) activeLoads++;
      if (e.type === "fuse" && e.blown) blownFuses++;

      // Kabel dasar
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = active ? "#38bdf8" : (isLight ? "#64748b" : "#94a3b8");
      ctx.lineWidth = 3;
      ctx.stroke();

      // Partikel arus
      if (active) {
        const dir = e.I >= 0 ? 1 : -1;
        const speedMul = Math.min(3, Math.max(0.4, Math.abs(e.I) * 5));
        for (let k = 0; k < 2; k++) {
          let f = (C_STATE.elecPhase * speedMul * dir + k * 0.5) % 1;
          if (f < 0) f += 1;
          const ex = p1.x + (p2.x - p1.x) * f;
          const ey = p1.y + (p2.y - p1.y) * f;
          ctx.beginPath();
          ctx.arc(ex, ey, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = "#facc15";
          ctx.fill();
        }
      }

      // Simbol komponen di tengah
      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate(ang);
      if (e.type === "battery") {
        ctx.fillStyle = isLight ? "#f8fafc" : "#0b101b";
        ctx.fillRect(-10, -14, 20, 28);
        ctx.strokeStyle = "#22c55e";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(-6, -12); ctx.lineTo(-6, 12); ctx.stroke(); // (+)
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(6, -7); ctx.lineTo(6, 7); ctx.stroke(); // (-)
        ctx.rotate(-ang);
        ctx.fillStyle = isLight ? "#0f172a" : "#f1f5f9";
        ctx.font = "bold 10px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`${e.V}V`, 0, -16);
      } else if (e.type === "bulb") {
        const glow = Math.min(1, Math.abs(e.I) / 0.14);
        if (glow > 0.08) {
          ctx.beginPath();
          ctx.arc(0, 0, 14 + glow * 10, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(250, 204, 21, ${glow * 0.45})`;
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(0, 0, 12, 0, Math.PI * 2);
        ctx.fillStyle = glow > 0.08 ? `rgba(253, 224, 71, ${0.4 + glow * 0.6})` : (isLight ? "#e2e8f0" : "#1e293b");
        ctx.strokeStyle = glow > 0.08 ? "#eab308" : "#94a3b8";
        ctx.lineWidth = 2.2;
        ctx.fill();
        ctx.stroke();
      } else if (e.type === "fan") {
        if (energized) {
          e.spinAngle = ((e.spinAngle || 0) + dt * Math.sign(e.I) * Math.min(20, Math.max(3, Math.abs(e.I) * 50))) % (Math.PI * 2);
          ctx.beginPath();
          ctx.arc(0, 0, 17, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(56, 189, 248, 0.22)";
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(0, 0, 13.5, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? "#f1f5f9" : "#111827";
        ctx.strokeStyle = energized ? "#38bdf8" : "#94a3b8";
        ctx.lineWidth = 2.2;
        ctx.fill();
        ctx.stroke();

        ctx.save();
        ctx.rotate((e.spinAngle || 0) - ang);
        ctx.fillStyle = energized ? "#38bdf8" : "#94a3b8";
        for (let bIdx = 0; bIdx < 3; bIdx++) {
          ctx.save();
          ctx.rotate((bIdx * Math.PI * 2) / 3);
          ctx.beginPath();
          ctx.ellipse(0, -6.2, 2.8, 5.2, 0.25, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.beginPath();
        ctx.arc(0, 0, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? "#0f172a" : "#e2e8f0";
        ctx.fill();
        ctx.restore();

        ctx.rotate(-ang);
        ctx.fillStyle = isLight ? "#334155" : "#cbd5e1";
        ctx.font = "600 9px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Kipas", 0, 24);
      } else if (e.type === "buzzer") {
        const vib = energized ? Math.sin(C_STATE.elecPhase * Math.PI * 16) * 1.4 : 0;
        ctx.save();
        ctx.translate(vib, -vib * 0.5);
        if (energized) {
          for (let w = 0; w < 2; w++) {
            const prog = (C_STATE.elecPhase * 2.5 + w * 0.5) % 1;
            ctx.beginPath();
            ctx.arc(0, 0, 13 + prog * 11, -0.8, 0.8);
            ctx.strokeStyle = `rgba(245, 158, 11, ${(1 - prog) * 0.85})`;
            ctx.lineWidth = 1.8;
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(0, 0, 13 + prog * 11, Math.PI - 0.8, Math.PI + 0.8);
            ctx.stroke();
          }
        }
        ctx.beginPath();
        ctx.arc(0, 0, 12, 0, Math.PI * 2);
        ctx.fillStyle = energized ? "rgba(245, 158, 11, 0.26)" : (isLight ? "#e2e8f0" : "#1e293b");
        ctx.strokeStyle = energized ? "#f59e0b" : "#94a3b8";
        ctx.lineWidth = 2.2;
        ctx.fill();
        ctx.stroke();
        ctx.rotate(-ang);
        ctx.fillStyle = energized ? "#f59e0b" : (isLight ? "#334155" : "#94a3b8");
        ctx.font = "bold 9.5px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("BEL", 0, 3.5);
        ctx.restore();
      } else if (e.type === "fuse") {
        ctx.fillStyle = e.blown ? (isLight ? "#fee2e2" : "#3b1219") : (isLight ? "#f8fafc" : "#0b101b");
        ctx.fillRect(-13, -7, 26, 14);
        ctx.strokeStyle = e.blown ? "#ef4444" : (energized ? "#f59e0b" : "#94a3b8");
        ctx.lineWidth = 1.8;
        ctx.strokeRect(-13, -7, 26, 14);
        ctx.fillStyle = "#94a3b8";
        ctx.fillRect(-14, -7, 4, 14);
        ctx.fillRect(10, -7, 4, 14);

        ctx.strokeStyle = e.blown ? "#ef4444" : "#f59e0b";
        ctx.lineWidth = 2;
        ctx.beginPath();
        if (e.blown) {
          ctx.moveTo(-10, 0); ctx.lineTo(-3, -2);
          ctx.moveTo(3, 2); ctx.lineTo(10, 0);
        } else {
          ctx.moveTo(-10, 0);
          ctx.quadraticCurveTo(-5, -4, 0, 0);
          ctx.quadraticCurveTo(5, 4, 10, 0);
        }
        ctx.stroke();

        ctx.rotate(-ang);
        ctx.fillStyle = e.blown ? "#ef4444" : (isLight ? "#334155" : "#cbd5e1");
        ctx.font = "bold 9px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(e.blown ? "PUTUS" : "1.5A", 0, -11);
      } else if (e.type === "resistor") {
        ctx.fillStyle = isLight ? "#f8fafc" : "#0b101b";
        ctx.fillRect(-14, -8, 28, 16);
        ctx.strokeStyle = "#f97316";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-14, 0); ctx.lineTo(-9, -6); ctx.lineTo(-3, 6);
        ctx.lineTo(3, -6); ctx.lineTo(9, 6); ctx.lineTo(14, 0);
        ctx.stroke();
        ctx.rotate(-ang);
        ctx.fillStyle = isLight ? "#334155" : "#cbd5e1";
        ctx.font = "600 9.5px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`${e.R}Ω`, 0, -12);
      } else if (e.type === "switch") {
        ctx.fillStyle = isLight ? "#f8fafc" : "#0b101b";
        ctx.fillRect(-13, -12, 26, 24);
        ctx.strokeStyle = e.closed ? "#22c55e" : "#ef4444";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-10, 0);
        if (e.closed) ctx.lineTo(10, 0);
        else ctx.lineTo(8, -11);
        ctx.stroke();
        ctx.fillStyle = isLight ? "#0f172a" : "#ffffff";
        ctx.beginPath(); ctx.arc(-10, 0, 3, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(10, 0, 3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // Gambar Node Terminal
    for (let r = 0; r < C_STATE.rows; r++) {
      for (let c = 0; c < C_STATE.cols; c++) {
        const p = circuitNodePos(r, c);
        const isSel = C_STATE.selectedNode && C_STATE.selectedNode.r === r && C_STATE.selectedNode.c === c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, isSel ? 7 : 5, 0, Math.PI * 2);
        ctx.fillStyle = isSel ? "#facc15" : (isLight ? "#1e293b" : "#e2e8f0");
        ctx.strokeStyle = isSel ? "#ca8a04" : "#38bdf8";
        ctx.lineWidth = isSel ? 2.5 : 1.5;
        ctx.fill();
        ctx.stroke();
      }
    }

    const hud = document.getElementById("sbHudInfo");
    if (hud) {
      if (C_STATE.shortCircuit) {
        hud.textContent = "Peringatan: Hubung Singkat (Short Circuit)! Tambahkan resistor, beban, atau sekring.";
      } else if (blownFuses > 0) {
        hud.textContent = `Sekring Putus (>1.5 A)! Rangkaian terputus aman (${blownFuses}) — ketuk sekring untuk ganti.`;
      } else {
        hud.textContent = `Komponen: ${C_STATE.edges.size} • Beban Aktif: ${activeLoads} • Arus Total: ${(totalI * 1000).toFixed(0)} mA`;
      }
    }
  }

  // =========================================================================
  // STATE LAB 4: GELOMBANG & INTERFERENSI (KOLAM RIAK 2D)
  // =========================================================================
  const W_STATE = {
    tool: "drag", // drag | source | dualSource | wall | detector | erase
    running: true,
    freq: 2.0,    // Hz
    speed: 95,    // px/s
    amp: 1.0,
    phase: 0,
    sources: [],  // { id, x, y, phaseOff }
    walls: [],    // { id, x, y, len, angle }
    detectors: [],// { id, x, y, val, active }
    dragAction: null,
    bufCanvas: null,
    bufCtx: null,
    detTriggered: false
  };

  function seedGelombangPreset(name = "koheren") {
    const w = cW || 500;
    const h = cH || 340;
    W_STATE.sources = [];
    W_STATE.walls = [];
    W_STATE.detectors = [];
    W_STATE.detTriggered = false;

    if (name === "koheren") {
      W_STATE.freq = 2.0;
      W_STATE.speed = 90;
      W_STATE.sources.push(
        { id: 1, x: w * 0.25, y: h * 0.36, phaseOff: 0 },
        { id: 2, x: w * 0.25, y: h * 0.64, phaseOff: 0 }
      );
      W_STATE.detectors.push({ id: 3, x: w * 0.72, y: h * 0.5, val: 0, active: false });
    } else if (name === "tunggal") {
      W_STATE.freq = 1.8;
      W_STATE.speed = 95;
      W_STATE.sources.push({ id: 10, x: w * 0.3, y: h * 0.5, phaseOff: 0 });
      W_STATE.walls.push({ id: 11, x: w * 0.55, y: h * 0.5, len: 90, angle: Math.PI / 2 });
      W_STATE.detectors.push({ id: 12, x: w * 0.78, y: h * 0.3, val: 0, active: false });
    } else if (name === "celah") {
      W_STATE.freq = 2.4;
      W_STATE.speed = 86;
      // Susunan Celah Ganda Young: penghalang tengah + 2 sumber celah koheren
      W_STATE.walls.push(
        { id: 20, x: w * 0.34, y: h * 0.14, len: h * 0.26, angle: Math.PI / 2 },
        { id: 21, x: w * 0.34, y: h * 0.50, len: h * 0.14, angle: Math.PI / 2 },
        { id: 22, x: w * 0.34, y: h * 0.86, len: h * 0.26, angle: Math.PI / 2 }
      );
      W_STATE.sources.push(
        { id: 23, x: w * 0.36, y: h * 0.35, phaseOff: 0 },
        { id: 24, x: w * 0.36, y: h * 0.65, phaseOff: 0 }
      );
      W_STATE.detectors.push({ id: 25, x: w * 0.78, y: h * 0.5, val: 0, active: false });
    }
    syncGelombangControls();
  }

  function segmentsIntersect(x1, y1, x2, y2, x3, y3, x4, y4) {
    const d = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
    if (Math.abs(d) < 1e-6) return false;
    const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / d;
    const u = -((x1 - x2) * (y1 - y3) - (y1 - y2) * (x1 - x3)) / d;
    return t > 0 && t < 1 && u >= 0 && u <= 1;
  }

  function evalWaveAt(px, py, k, omegaT) {
    let sum = 0;
    for (const src of W_STATE.sources) {
      let blocked = false;
      for (const wl of W_STATE.walls) {
        const hl = wl.len / 2;
        const wx1 = wl.x - Math.cos(wl.angle) * hl;
        const wy1 = wl.y - Math.sin(wl.angle) * hl;
        const wx2 = wl.x + Math.cos(wl.angle) * hl;
        const wy2 = wl.y + Math.sin(wl.angle) * hl;
        if (segmentsIntersect(src.x, src.y, px, py, wx1, wy1, wx2, wy2)) {
          blocked = true;
          break;
        }
      }
      if (blocked) continue;
      const r = Math.hypot(px - src.x, py - src.y);
      const atten = 1 / Math.sqrt(1 + r / 26);
      sum += W_STATE.amp * atten * Math.sin(k * r - omegaT + (src.phaseOff || 0));
    }
    return sum;
  }

  function drawGelombang(isLight, dt) {
    if (W_STATE.running) {
      W_STATE.phase += 2 * Math.PI * W_STATE.freq * dt;
    }
    const lam = Math.max(12, W_STATE.speed / Math.max(0.4, W_STATE.freq));
    const k = (2 * Math.PI) / lam;
    const omegaT = W_STATE.phase;

    const gw = 104, gh = 68;
    if (!W_STATE.bufCanvas) {
      W_STATE.bufCanvas = document.createElement("canvas");
      W_STATE.bufCanvas.width = gw;
      W_STATE.bufCanvas.height = gh;
      W_STATE.bufCtx = W_STATE.bufCanvas.getContext("2d");
    }
    const bCtx = W_STATE.bufCtx;
    const img = bCtx.createImageData(gw, gh);
    const data = img.data;
    const sx = cW / gw, sy = cH / gh;

    for (let gy = 0; gy < gh; gy++) {
      const py = (gy + 0.5) * sy;
      for (let gx = 0; gx < gw; gx++) {
        const px = (gx + 0.5) * sx;
        const val = evalWaveAt(px, py, k, omegaT);
        const idx4 = (gy * gw + gx) * 4;
        const n = Math.max(-1, Math.min(1, val * 1.35));
        if (isLight) {
          if (n >= 0) {
            data[idx4] = Math.round(248 - n * 165);
            data[idx4 + 1] = Math.round(250 - n * 105);
            data[idx4 + 2] = 255;
          } else {
            const m = -n;
            data[idx4] = Math.round(238 - m * 35);
            data[idx4 + 1] = Math.round(242 - m * 25);
            data[idx4 + 2] = Math.round(252 - m * 12);
          }
          data[idx4 + 3] = 255;
        } else {
          if (n >= 0) {
            data[idx4] = Math.round(14 + n * 42);
            data[idx4 + 1] = Math.round(26 + n * 160);
            data[idx4 + 2] = Math.round(52 + n * 200);
          } else {
            const m = -n;
            data[idx4] = Math.round(11 + m * 8);
            data[idx4 + 1] = Math.round(16 + m * 10);
            data[idx4 + 2] = Math.round(27 + m * 22);
          }
          data[idx4 + 3] = 255;
        }
      }
    }
    bCtx.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(W_STATE.bufCanvas, 0, 0, cW, cH);

    // Gambar Dinding Penghalang
    for (const wl of W_STATE.walls) {
      const hl = wl.len / 2;
      ctx.beginPath();
      ctx.moveTo(wl.x - Math.cos(wl.angle) * hl, wl.y - Math.sin(wl.angle) * hl);
      ctx.lineTo(wl.x + Math.cos(wl.angle) * hl, wl.y + Math.sin(wl.angle) * hl);
      ctx.strokeStyle = isLight ? "#334155" : "#cbd5e1";
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.stroke();
    }

    // Gambar Sumber Gelombang
    for (const src of W_STATE.sources) {
      const pulse = 0.5 + 0.5 * Math.sin(omegaT - (src.phaseOff || 0));
      ctx.beginPath();
      ctx.arc(src.x, src.y, 10 + pulse * 4, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(56, 189, 248, 0.65)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(src.x, src.y, 8, 0, Math.PI * 2);
      ctx.fillStyle = "#38bdf8";
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Gambar Detektor Pelampung
    let maxDet = 0;
    for (const dtc of W_STATE.detectors) {
      const curY = evalWaveAt(dtc.x, dtc.y, k, omegaT);
      dtc.val = Math.max(dtc.val * 0.96, Math.abs(curY));
      if (dtc.val > maxDet) maxDet = dtc.val;
      if (dtc.val >= 0.35) {
        dtc.active = true;
        if (!W_STATE.detTriggered && window.PrincipiaBadges) {
          W_STATE.detTriggered = true;
          window.PrincipiaBadges.recordSandbox("gelombangDetektor");
        }
      }
      ctx.beginPath();
      ctx.arc(dtc.x, dtc.y, 13, 0, Math.PI * 2);
      ctx.fillStyle = dtc.active ? "rgba(34, 197, 94, 0.28)" : "rgba(234, 179, 8, 0.25)";
      ctx.strokeStyle = dtc.active ? "#22c55e" : "#eab308";
      ctx.lineWidth = 2.4;
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(dtc.x, dtc.y + curY * 5, 5, 0, Math.PI * 2);
      ctx.fillStyle = dtc.active ? "#22c55e" : "#facc15";
      ctx.fill();
    }

    const hud = document.getElementById("sbHudInfo");
    if (hud) {
      hud.textContent = `f = ${W_STATE.freq.toFixed(1)} Hz • v = ${W_STATE.speed.toFixed(0)} px/s • λ = ${lam.toFixed(1)} px • Sumber: ${W_STATE.sources.length} • Detektor: ${(maxDet * 100).toFixed(0)}%`;
    }
  }

  // =========================================================================
  // STATE LAB 5: PARTIKEL & MEDAN ELEKTROMAGNET (COULOMB + LORENTZ)
  // =========================================================================
  const PARTICLE_SPECIES = {
    electron: { nama: "Elektron (e⁻)", q: -1.0, mass: 0.9, color: "#38bdf8", glow: "rgba(56,189,248,0.45)", label: "e⁻" },
    proton:   { nama: "Proton (p⁺)",   q:  1.0, mass: 1.5, color: "#f43f5e", glow: "rgba(244,63,94,0.45)", label: "p⁺" },
    alpha:    { nama: "Alfa (α²⁺)",    q:  2.0, mass: 3.4, color: "#fbbf24", glow: "rgba(251,191,36,0.45)", label: "α" }
  };

  const P_STATE = {
    tool: "drag", // drag | pos | neg | mag | magPro | wall | detector | erase
    running: true,
    species: "electron", // electron | proton | alpha
    v0: 210,             // px/s
    BStrength: 1.2,      // skala medan magnet B
    BDir: 1,             // +1: masuk bidang (X), -1: keluar bidang (.)
    showField: true,
    showTrail: true,
    autoFire: true,
    fireTimer: 0,
    emitter: { x: 64, y: 180, angle: 0 },
    charges: [],         // { id, x, y, q }
    magnets: [],         // { id, x, y, w, h, mult }
    walls: [],           // { id, x, y, len, angle }
    detectors: [],       // { id, x, y, r, hit, pulse }
    particles: [],       // { x, y, vx, vy, q, mass, color, label, trail }
    sparks: [],
    hits: 0,
    detTriggered: false,
    dragAction: null
  };

  function spawnParticle(angleJitter = 0) {
    const sp = PARTICLE_SPECIES[P_STATE.species] || PARTICLE_SPECIES.electron;
    const ang = P_STATE.emitter.angle + angleJitter;
    const muzzleDist = 22;
    const sx = P_STATE.emitter.x + Math.cos(ang) * muzzleDist;
    const sy = P_STATE.emitter.y + Math.sin(ang) * muzzleDist;
    if (P_STATE.particles.length >= 28) P_STATE.particles.shift();
    P_STATE.particles.push({
      x: sx,
      y: sy,
      vx: Math.cos(ang) * P_STATE.v0,
      vy: Math.sin(ang) * P_STATE.v0,
      q: sp.q,
      mass: sp.mass,
      color: sp.color,
      label: sp.label,
      trail: [{ x: sx, y: sy }]
    });
  }

  function seedPartikelPreset(name = "siklotron") {
    const w = cW || 500;
    const h = cH || 340;
    P_STATE.charges = [];
    P_STATE.magnets = [];
    P_STATE.walls = [];
    P_STATE.detectors = [];
    P_STATE.particles = [];
    P_STATE.sparks = [];
    P_STATE.hits = 0;
    P_STATE.fireTimer = 0.25;
    P_STATE.running = true;

    if (name === "siklotron") {
      P_STATE.species = "electron";
      P_STATE.v0 = 210;
      P_STATE.BStrength = 1.15;
      P_STATE.BDir = -1; // Medan magnet keluar bidang (⊙) membelokkan e⁻ naik menuju detektor
      P_STATE.emitter = { x: Math.max(46, w * 0.11), y: h * 0.58, angle: 0 };
      P_STATE.magnets.push({
        id: 1, x: w * 0.34, y: h * 0.12, w: w * 0.44, h: h * 0.74, mult: 1
      });
      P_STATE.detectors.push({ id: 2, x: w * 0.54, y: h * 0.26, r: 21, hit: false, pulse: 0 });
    } else if (name === "dipol") {
      P_STATE.species = "electron";
      P_STATE.v0 = 205;
      P_STATE.BStrength = 1.0;
      P_STATE.BDir = 1;
      P_STATE.emitter = { x: Math.max(46, w * 0.10), y: h * 0.50, angle: -0.14 };
      P_STATE.charges.push(
        { id: 10, x: w * 0.38, y: h * 0.30, q: 1 },
        { id: 11, x: w * 0.62, y: h * 0.70, q: -1 }
      );
      P_STATE.detectors.push({ id: 12, x: w * 0.84, y: h * 0.36, r: 19, hit: false, pulse: 0 });
    } else if (name === "thomson") {
      P_STATE.species = "proton";
      P_STATE.v0 = 220;
      P_STATE.BStrength = 1.5;
      P_STATE.BDir = -1;
      P_STATE.emitter = { x: Math.max(46, w * 0.10), y: h * 0.50, angle: 0 };
      P_STATE.charges.push(
        { id: 20, x: w * 0.36, y: h * 0.22, q: 1 },
        { id: 21, x: w * 0.36, y: h * 0.78, q: -1 }
      );
      P_STATE.magnets.push({
        id: 22, x: w * 0.54, y: h * 0.16, w: w * 0.26, h: h * 0.68, mult: 2
      });
      P_STATE.detectors.push({ id: 23, x: w * 0.78, y: h * 0.26, r: 18, hit: false, pulse: 0 });
    }
    spawnParticle();
    syncPartikelControls();
  }

  function evalElectricFieldAt(px, py) {
    let ex = 0, ey = 0;
    const kCoulomb = 360000;
    for (const ch of P_STATE.charges) {
      const dx = px - ch.x;
      const dy = py - ch.y;
      const r2 = Math.max(520, dx * dx + dy * dy);
      const r = Math.sqrt(r2);
      const mag = (kCoulomb * ch.q) / r2;
      ex += (dx / r) * mag;
      ey += (dy / r) * mag;
    }
    return { ex, ey };
  }

  function stepPartikel(dt) {
    if (!P_STATE.running) return;
    if (P_STATE.autoFire) {
      P_STATE.fireTimer += dt;
      if (P_STATE.fireTimer >= 0.42) {
        P_STATE.fireTimer = 0;
        spawnParticle();
      }
    }

    const subSteps = 4;
    const hDt = dt / subSteps;

    for (let i = P_STATE.particles.length - 1; i >= 0; i--) {
      const p = P_STATE.particles[i];
      let alive = true;

      for (let s = 0; s < subSteps; s++) {
        // 1. Gaya Coulomb F_E = q * E
        const { ex, ey } = evalElectricFieldAt(p.x, p.y);
        let fx = p.q * ex;
        let fy = p.q * ey;

        // 2. Gaya Lorentz Magnetik F_B = q * (v x B)
        // B sepanjang sumbu Z (B_z = BDir * BStrength * mult) -> (v x B)_x = vy * B_z, (v x B)_y = -vx * B_z
        let bTotal = 0;
        for (const mg of P_STATE.magnets) {
          if (p.x >= mg.x && p.x <= mg.x + mg.w && p.y >= mg.y && p.y <= mg.y + mg.h) {
            bTotal += P_STATE.BDir * P_STATE.BStrength * (mg.mult || 1) * 1.45;
          }
        }
        if (bTotal !== 0) {
          fx += p.q * (p.vy * bTotal);
          fy += p.q * (-p.vx * bTotal);
        }

        const ax = fx / p.mass;
        const ay = fy / p.mass;
        p.vx += ax * hDt;
        p.vy += ay * hDt;

        // Clamp ekstrem agar stabil numerik di sekitar pusat muatan titik
        const spd = Math.hypot(p.vx, p.vy);
        if (spd > 680) {
          p.vx = (p.vx / spd) * 680;
          p.vy = (p.vy / spd) * 680;
        }

        const nx = p.x + p.vx * hDt;
        const ny = p.y + p.vy * hDt;

        // Cek tabrakan dinding penghalang
        for (const wl of P_STATE.walls) {
          const hl = wl.len / 2;
          const x1 = wl.x - Math.cos(wl.angle) * hl, y1 = wl.y - Math.sin(wl.angle) * hl;
          const x2 = wl.x + Math.cos(wl.angle) * hl, y2 = wl.y + Math.sin(wl.angle) * hl;
          if (pointToSegmentDist(nx, ny, x1, y1, x2, y2) <= 7) {
            alive = false;
            for (let k = 0; k < 6; k++) {
              const a = Math.random() * Math.PI * 2;
              P_STATE.sparks.push({ x: nx, y: ny, vx: Math.cos(a) * 65, vy: Math.sin(a) * 65, life: 0.35, color: "#94a3b8" });
            }
            break;
          }
        }
        if (!alive) break;

        // Cek terserap inti muatan terlalu dekat
        for (const ch of P_STATE.charges) {
          if (Math.hypot(nx - ch.x, ny - ch.y) < 13) {
            alive = false;
            for (let k = 0; k < 7; k++) {
              const a = Math.random() * Math.PI * 2;
              P_STATE.sparks.push({ x: nx, y: ny, vx: Math.cos(a) * 75, vy: Math.sin(a) * 75, life: 0.35, color: p.color });
            }
            break;
          }
        }
        if (!alive) break;

        p.x = nx;
        p.y = ny;

        // Cek Detektor Portal
        for (const dtc of P_STATE.detectors) {
          if (Math.hypot(p.x - dtc.x, p.y - dtc.y) <= dtc.r + 5) {
            dtc.hit = true;
            dtc.pulse = 1.0;
            P_STATE.hits++;
            alive = false;
            for (let k = 0; k < 12; k++) {
              const a = (Math.PI * 2 * k) / 12;
              P_STATE.sparks.push({ x: dtc.x, y: dtc.y, vx: Math.cos(a) * 110, vy: Math.sin(a) * 110, life: 0.55, color: "#22c55e" });
            }
            if (!P_STATE.detTriggered && window.PrincipiaBadges) {
              P_STATE.detTriggered = true;
              window.PrincipiaBadges.recordSandbox("partikelDetektor");
            }
            break;
          }
        }
        if (!alive) break;

        if (p.x < -10 || p.x > cW + 10 || p.y < -10 || p.y > cH + 10) {
          alive = false;
          break;
        }
      }

      if (P_STATE.showTrail && alive) {
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 42) p.trail.shift();
      }
      if (!alive) {
        P_STATE.particles.splice(i, 1);
      }
    }

    for (const dtc of P_STATE.detectors) {
      if (dtc.pulse > 0) dtc.pulse = Math.max(0, dtc.pulse - dt * 1.8);
    }
    for (let i = P_STATE.sparks.length - 1; i >= 0; i--) {
      const sp = P_STATE.sparks[i];
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.life -= dt;
      if (sp.life <= 0) P_STATE.sparks.splice(i, 1);
    }
  }

  function drawPartikel(isLight, dt) {
    stepPartikel(dt);

    // 1. Grid halus
    ctx.strokeStyle = isLight ? "rgba(15, 23, 42, 0.05)" : "rgba(255, 255, 255, 0.04)";
    ctx.lineWidth = 1;
    for (let x = 0; x < cW; x += 28) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, cH); ctx.stroke(); }
    for (let y = 0; y < cH; y += 28) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cW, y); ctx.stroke(); }

    // 2. Zona Medan Magnet B (⊗ / ⊙)
    for (const mg of P_STATE.magnets) {
      const isSuper = (mg.mult || 1) >= 2;
      ctx.fillStyle = isSuper
        ? (isLight ? "rgba(168, 85, 247, 0.14)" : "rgba(168, 85, 247, 0.16)")
        : (isLight ? "rgba(6, 182, 212, 0.13)" : "rgba(34, 211, 238, 0.13)");
      ctx.strokeStyle = isSuper ? "#a855f7" : "#06b6d4";
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(mg.x, mg.y, mg.w, mg.h, 10);
      else ctx.rect(mg.x, mg.y, mg.w, mg.h);
      ctx.fill();
      ctx.stroke();

      // Simbol kisi B (× masuk bidang, · keluar bidang)
      const symCol = isSuper ? (isLight ? "rgba(126,34,206,0.45)" : "rgba(216,180,254,0.42)") : (isLight ? "rgba(14,116,144,0.42)" : "rgba(165,243,252,0.4)");
      ctx.strokeStyle = symCol;
      ctx.fillStyle = symCol;
      ctx.lineWidth = 1.4;
      for (let gx = mg.x + 22; gx < mg.x + mg.w - 14; gx += 34) {
        for (let gy = mg.y + 22; gy < mg.y + mg.h - 14; gy += 34) {
          ctx.beginPath();
          ctx.arc(gx, gy, 5.5, 0, Math.PI * 2);
          ctx.stroke();
          if (P_STATE.BDir > 0) {
            ctx.beginPath();
            ctx.moveTo(gx - 3.5, gy - 3.5); ctx.lineTo(gx + 3.5, gy + 3.5);
            ctx.moveTo(gx + 3.5, gy - 3.5); ctx.lineTo(gx - 3.5, gy + 3.5);
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.arc(gx, gy, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.fillStyle = isSuper ? (isLight ? "#7e22ce" : "#d8b4fe") : (isLight ? "#0e7490" : "#67e8f9");
      ctx.font = "bold 10px ui-monospace, monospace";
      ctx.textAlign = "left";
      ctx.fillText(`B=${(P_STATE.BDir * P_STATE.BStrength * (mg.mult || 1)).toFixed(1)}T`, mg.x + 8, mg.y + 15);
    }

    // 3. Kisi Panah Vektor Medan Listrik E
    if (P_STATE.showField && P_STATE.charges.length > 0) {
      for (let gx = 24; gx < cW - 14; gx += 38) {
        for (let gy = 24; gy < cH - 14; gy += 38) {
          const { ex, ey } = evalElectricFieldAt(gx, gy);
          const mag = Math.hypot(ex, ey);
          if (mag < 2) continue;
          const len = Math.min(18, 4 + Math.sqrt(mag) * 0.55);
          const ux = ex / mag, uy = ey / mag;
          const alpha = Math.min(0.62, 0.14 + mag / 420);
          ctx.strokeStyle = isLight ? `rgba(79, 70, 229, ${alpha})` : `rgba(148, 163, 184, ${alpha})`;
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(gx - ux * len * 0.4, gy - uy * len * 0.4);
          ctx.lineTo(gx + ux * len * 0.6, gy + uy * len * 0.6);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(gx + ux * len * 0.6, gy + uy * len * 0.6, 1.8, 0, Math.PI * 2);
          ctx.fillStyle = ctx.strokeStyle;
          ctx.fill();
        }
      }
    }

    // 4. Dinding Penghalang
    for (const wl of P_STATE.walls) {
      const hl = wl.len / 2;
      ctx.beginPath();
      ctx.moveTo(wl.x - Math.cos(wl.angle) * hl, wl.y - Math.sin(wl.angle) * hl);
      ctx.lineTo(wl.x + Math.cos(wl.angle) * hl, wl.y + Math.sin(wl.angle) * hl);
      ctx.strokeStyle = isLight ? "#334155" : "#cbd5e1";
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.stroke();
    }

    // 5. Detektor Portal
    for (const dtc of P_STATE.detectors) {
      const rDraw = dtc.r + dtc.pulse * 4;
      ctx.beginPath();
      ctx.arc(dtc.x, dtc.y, rDraw, 0, Math.PI * 2);
      ctx.fillStyle = dtc.hit ? "rgba(34, 197, 94, 0.25)" : "rgba(250, 204, 21, 0.16)";
      ctx.strokeStyle = dtc.hit ? "#22c55e" : "#facc15";
      ctx.lineWidth = 2.6;
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(dtc.x, dtc.y, 7, 0, Math.PI * 2);
      ctx.fillStyle = dtc.hit ? "#22c55e" : "#eab308";
      ctx.fill();
    }

    // 6. Muatan Statik (+q dan -q)
    for (const ch of P_STATE.charges) {
      const isPos = ch.q > 0;
      const col = isPos ? "#ef4444" : "#3b82f6";
      const glow = ctx.createRadialGradient(ch.x, ch.y, 3, ch.x, ch.y, 26);
      glow.addColorStop(0, isPos ? "rgba(239,68,68,0.55)" : "rgba(59,130,246,0.55)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(ch.x, ch.y, 26, 0, Math.PI * 2); ctx.fill();

      ctx.beginPath(); ctx.arc(ch.x, ch.y, 13, 0, Math.PI * 2);
      ctx.fillStyle = col;
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 12px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.fillText(isPos ? "+q" : "−q", ch.x, ch.y + 4);
    }

    // 7. Meriam Pemancar Partikel
    const em = P_STATE.emitter;
    const sp = PARTICLE_SPECIES[P_STATE.species] || PARTICLE_SPECIES.electron;
    ctx.save();
    ctx.translate(em.x, em.y);
    ctx.rotate(em.angle);
    // Garis bidik putus-putus
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = isLight ? "rgba(100,116,139,0.45)" : "rgba(148,163,184,0.4)";
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(74, 0); ctx.stroke();
    ctx.setLineDash([]);
    // Moncong meriam
    ctx.fillStyle = isLight ? "#334155" : "#475569";
    ctx.fillRect(-10, -8, 30, 16);
    ctx.fillStyle = sp.color;
    ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.font = "bold 9px ui-monospace, monospace";
    ctx.textAlign = "center";
    ctx.fillText(sp.label, 0, 3);
    ctx.restore();

    // 8. Jejak & Partikel Aktif
    for (const p of P_STATE.particles) {
      if (P_STATE.showTrail && p.trail.length > 1) {
        ctx.beginPath();
        ctx.moveTo(p.trail[0].x, p.trail[0].y);
        for (let t = 1; t < p.trail.length; t++) ctx.lineTo(p.trail[t].x, p.trail[t].y);
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 2.4;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.mass > 2 ? 6.5 : 5, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // 9. Percikan Tabrakan / Portal
    for (const s of P_STATE.sparks) {
      ctx.fillStyle = s.color;
      ctx.globalAlpha = Math.max(0, s.life * 2);
      ctx.beginPath(); ctx.arc(s.x, s.y, 2.8, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 10. HUD Telemetri Real-Time
    const rCyclotron = (sp.mass * P_STATE.v0) / Math.max(0.15, Math.abs(sp.q) * P_STATE.BStrength * 1.45);
    const hud = document.getElementById("sbHudInfo");
    if (hud) {
      hud.textContent = `${sp.nama} • v₀ = ${P_STATE.v0} px/s • B = ${(P_STATE.BDir * P_STATE.BStrength).toFixed(2)} T (${P_STATE.BDir > 0 ? "⊗ Masuk" : "⊙ Keluar"}) • R_siklotron ≈ ${rCyclotron.toFixed(0)} px • Portal Hits: ${P_STATE.hits}`;
    }
  }

  // =========================================================================
  // STATE LAB 6: TERMODINAMIKA & GAS IDEAL (PISTON 2D + DIAGRAM P-V)
  // =========================================================================
  const T_STATE = {
    tool: "drag", // drag | flame | flamePro | ice | weight | pump | valve | erase
    running: true,
    tempK: 320,          // Suhu gas (K): 80 .. 1200
    pistonFrac: 0.56,    // Fraksi volume: 0.22 .. 0.88 (V = pistonFrac * 10 L)
    pistonVel: 0,        // Kecepatan gerak fraksi piston
    weights: 1,          // Jumlah beban besi (+5 kg/beban)
    heater: 0,           // -1 (es), 0 (netral), +1 (api), +2 (api super 2x)
    lockVolume: false,   // True = Proses Isokhorik
    carnotAuto: false,   // True = Siklus 4-langkah otomatis
    carnotPhase: 0,
    showTrail: true,
    molecules: [],
    pvHistory: [],
    pvTimer: 0,
    termoTriggered: false,
    dragAction: null
  };

  function termoLayout() {
    const isNarrow = cW < 420;
    const pad = isNarrow ? 12 : 18;
    const cylW = Math.round((cW - pad * 3) * (isNarrow ? 0.54 : 0.55));
    const cylX = pad;
    const cylTop = isNarrow ? 34 : 36;
    const cylBot = cH - (isNarrow ? 34 : 38);
    const pvX = cylX + cylW + (isNarrow ? 12 : 20);
    const pvW = Math.max(100, cW - pvX - pad);
    const pvTop = cylTop + 4;
    const pvH = Math.max(120, cylBot - pvTop - 16);
    return { isNarrow, pad, cylX, cylW, cylTop, cylBot, pvX, pvW, pvTop, pvH };
  }

  function termoMolSpeed(T) {
    return 58 + Math.sqrt(Math.max(60, T)) * 9.5;
  }

  function syncTermoMolecules(count) {
    const L = termoLayout();
    const pistonY = L.cylBot - T_STATE.pistonFrac * (L.cylBot - L.cylTop - 16);
    while (T_STATE.molecules.length < count) {
      const ang = Math.random() * Math.PI * 2;
      const spd = termoMolSpeed(T_STATE.tempK) * (0.7 + Math.random() * 0.6);
      T_STATE.molecules.push({
        x: L.cylX + 12 + Math.random() * Math.max(20, L.cylW - 24),
        y: pistonY + 14 + Math.random() * Math.max(20, L.cylBot - pistonY - 24),
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 3.6 + (T_STATE.molecules.length % 2) * 0.6,
        trail: []
      });
    }
    if (T_STATE.molecules.length > count) {
      T_STATE.molecules.length = count;
    }
  }

  function termoPressureKpa() {
    // Hukum Gas Ideal: skala kPa (N=60, T=300 K, V=4.5 L -> ~127 kPa setimbang dengan beban 120 kPa)
    const nEff = T_STATE.molecules.length / 55.0;
    const V = Math.max(2.0, T_STATE.pistonFrac * 10.0);
    return (nEff * 0.0821 * T_STATE.tempK / V) * 21.3;
  }

  function seedTermoPreset(name = "isobarik") {
    T_STATE.pvHistory = [];
    T_STATE.pvTimer = 0;
    T_STATE.pistonVel = 0;
    T_STATE.running = true;
    T_STATE.molecules = [];

    if (name === "isobarik") {
      T_STATE.tempK = 300;
      T_STATE.pistonFrac = 0.45;
      T_STATE.weights = 1;
      T_STATE.heater = 1;
      T_STATE.lockVolume = false;
      T_STATE.carnotAuto = false;
      syncTermoMolecules(60);
    } else if (name === "adiabatik") {
      T_STATE.tempK = 280;
      T_STATE.pistonFrac = 0.78;
      T_STATE.weights = 3;
      T_STATE.heater = 0;
      T_STATE.lockVolume = false;
      T_STATE.carnotAuto = false;
      syncTermoMolecules(75);
    } else if (name === "carnot") {
      T_STATE.tempK = 420;
      T_STATE.pistonFrac = 0.40;
      T_STATE.weights = 1;
      T_STATE.heater = 1;
      T_STATE.lockVolume = false;
      T_STATE.carnotAuto = true;
      T_STATE.carnotPhase = 0;
      syncTermoMolecules(70);
    }
    syncTermoControls();
  }

  function stepTermo(dt) {
    if (!T_STATE.running) return;
    const L = termoLayout();

    // 1. Mode Siklus Mesin Kalor Otomatis
    if (T_STATE.carnotAuto) {
      T_STATE.carnotPhase = (T_STATE.carnotPhase + dt * 0.75) % (Math.PI * 2);
      const ph = T_STATE.carnotPhase;
      // Siklus sinkron: panas -> memuai -> dingin -> mampat
      T_STATE.heater = Math.sin(ph) >= 0 ? 1 : -1;
      T_STATE.weights = Math.cos(ph) >= 0 ? 1 : 3;
    }

    // 2. Pengaruh pemanas/pendingin eksternal pada suhu
    if (T_STATE.heater !== 0) {
      const rate = T_STATE.heater === 2 ? 175 : 88;
      const dir = T_STATE.heater > 0 ? 1 : -1;
      T_STATE.tempK = Math.max(90, Math.min(1200, T_STATE.tempK + dir * rate * dt));
    }

    // 3. Dinamika Piston (jika tidak terkunci Isokhorik & tidak sedang di-drag)
    const P_gas = termoPressureKpa();
    const P_load = 72 + T_STATE.weights * 48; // Tekanan beban luar + atmosfer (kPa)

    if (!T_STATE.lockVolume && (!T_STATE.dragAction || T_STATE.dragAction.type !== "piston")) {
      const diffP = P_gas - P_load;
      const acc = diffP * 0.0042 - T_STATE.pistonVel * 3.4;
      T_STATE.pistonVel += acc * dt;
      const oldFrac = T_STATE.pistonFrac;
      T_STATE.pistonFrac = Math.max(0.22, Math.min(0.88, T_STATE.pistonFrac + T_STATE.pistonVel * dt));
      if (T_STATE.pistonFrac === 0.22 || T_STATE.pistonFrac === 0.88) T_STATE.pistonVel = 0;

      // Kerja P dV adiabatik saat piston bergerak: kompresi menaikkan suhu, ekspansi menurunkan suhu
      const dV = T_STATE.pistonFrac - oldFrac;
      if (Math.abs(dV) > 1e-5) {
        T_STATE.tempK = Math.max(90, Math.min(1200, T_STATE.tempK * (1 - 0.55 * (dV / Math.max(0.2, oldFrac)))));
      }
    }

    // Rekam pencapaian kritis termodinamika (Tekanan > 250 kPa atau Siklus Kalor)
    if (!T_STATE.termoTriggered && (P_gas >= 250 || T_STATE.carnotAuto) && window.PrincipiaBadges) {
      T_STATE.termoTriggered = true;
      window.PrincipiaBadges.recordSandbox("termoKritis");
    }

    // 4. Fisika Tumbukan Molekul Gas 2D
    const pistonY = L.cylBot - T_STATE.pistonFrac * (L.cylBot - L.cylTop - 16);
    const targetSpd = termoMolSpeed(T_STATE.tempK);
    for (const m of T_STATE.molecules) {
      // Penyesuaian halus kecepatan termal RMS agar mengikuti T
      const curSpd = Math.hypot(m.vx, m.vy) || 1;
      const scale = 1 + (targetSpd / curSpd - 1) * Math.min(1, dt * 3.2);
      m.vx *= scale;
      m.vy *= scale;

      m.x += m.vx * dt;
      m.y += m.vy * dt;

      if (m.x - m.r < L.cylX + 4) { m.x = L.cylX + 4 + m.r; m.vx = Math.abs(m.vx); }
      if (m.x + m.r > L.cylX + L.cylW - 4) { m.x = L.cylX + L.cylW - 4 - m.r; m.vx = -Math.abs(m.vx); }
      if (m.y + m.r > L.cylBot - 4) { m.y = L.cylBot - 4 - m.r; m.vy = -Math.abs(m.vy); }
      if (m.y - m.r < pistonY + 12) {
        m.y = pistonY + 12 + m.r;
        m.vy = Math.abs(m.vy);
      }

      if (T_STATE.showTrail) {
        m.trail.push({ x: m.x, y: m.y });
        if (m.trail.length > 7) m.trail.shift();
      } else if (m.trail.length) {
        m.trail.length = 0;
      }
    }

    // 5. Rekam jejak Diagram P-V
    T_STATE.pvTimer += dt;
    if (T_STATE.pvTimer >= 0.08) {
      T_STATE.pvTimer = 0;
      T_STATE.pvHistory.push({ V: T_STATE.pistonFrac * 10.0, P: P_gas, T: T_STATE.tempK });
      if (T_STATE.pvHistory.length > 140) T_STATE.pvHistory.shift();
    }
  }

  function molColor(T) {
    const u = Math.max(0, Math.min(1, (T - 120) / 850));
    if (u < 0.35) return "#38bdf8";      // Dingin (Biru)
    if (u < 0.65) return "#34d399";      // Sedang (Hijau)
    if (u < 0.85) return "#fbbf24";      // Panas (Kuning/Jingga)
    return "#ef4444";                    // Sangat Panas (Merah)
  }

  function drawTermo(isLight, dt) {
    stepTermo(dt);
    const L = termoLayout();
    const V = T_STATE.pistonFrac * 10.0;
    const P = termoPressureKpa();

    // 1. Efek Api / Es di Bawah Silinder
    const baseY = L.cylBot + 4;
    if (T_STATE.heater > 0) {
      const isSuper = T_STATE.heater === 2;
      const flames = isSuper ? 7 : 5;
      for (let i = 0; i < flames; i++) {
        const fx = L.cylX + 16 + (i * (L.cylW - 32)) / Math.max(1, flames - 1);
        const fh = (isSuper ? 22 : 15) + Math.sin(performance.now() * 0.018 + i * 1.4) * 5;
        ctx.fillStyle = isSuper ? "rgba(168, 85, 247, 0.85)" : "rgba(249, 115, 22, 0.85)";
        ctx.beginPath();
        ctx.moveTo(fx - 7, baseY + 20);
        ctx.quadraticCurveTo(fx, baseY + 20 - fh, fx + 7, baseY + 20);
        ctx.closePath();
        ctx.fill();
      }
    } else if (T_STATE.heater < 0) {
      ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 1.5;
      ctx.fillRect(L.cylX + 8, baseY, L.cylW - 16, 16);
      ctx.strokeRect(L.cylX + 8, baseY, L.cylW - 16, 16);
    }

    // 2. Ruang Gas di dalam Silinder Kaca
    const pistonY = L.cylBot - T_STATE.pistonFrac * (L.cylBot - L.cylTop - 16);
    const gasBg = ctx.createLinearGradient(0, pistonY, 0, L.cylBot);
    const tempAlpha = Math.min(0.22, 0.05 + (T_STATE.tempK / 1200) * 0.16);
    gasBg.addColorStop(0, T_STATE.tempK > 450 ? `rgba(239,68,68,${tempAlpha})` : `rgba(56,189,248,${tempAlpha})`);
    gasBg.addColorStop(1, "rgba(16,185,129,0.06)");
    ctx.fillStyle = gasBg;
    ctx.fillRect(L.cylX + 3, pistonY + 12, L.cylW - 6, L.cylBot - pistonY - 14);

    // 3. Molekul Gas Ideal
    for (const m of T_STATE.molecules) {
      const spd = Math.hypot(m.vx, m.vy);
      const effT = Math.pow(Math.max(0, (spd - 58) / 9.5), 2);
      const col = molColor(effT);
      if (T_STATE.showTrail && m.trail.length > 1) {
        ctx.beginPath();
        ctx.moveTo(m.trail[0].x, m.trail[0].y);
        for (let k = 1; k < m.trail.length; k++) ctx.lineTo(m.trail[k].x, m.trail[k].y);
        ctx.strokeStyle = col;
        ctx.globalAlpha = 0.35;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fillStyle = col;
      ctx.fill();
    }

    // 4. Dinding Silinder U (kiri, bawah, kanan)
    ctx.strokeStyle = isLight ? "#334155" : "#94a3b8";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(L.cylX, L.cylTop);
    ctx.lineTo(L.cylX, L.cylBot);
    ctx.lineTo(L.cylX + L.cylW, L.cylBot);
    ctx.lineTo(L.cylX + L.cylW, L.cylTop);
    ctx.stroke();

    // Skala Volume di sisi kiri silinder
    ctx.fillStyle = isLight ? "#64748b" : "#94a3b8";
    ctx.font = "9px ui-monospace, monospace";
    ctx.textAlign = "left";
    for (let vTick = 2; vTick <= 8; vTick += 2) {
      const ty = L.cylBot - (vTick / 10) * (L.cylBot - L.cylTop - 16);
      ctx.fillRect(L.cylX + 4, ty, 6, 1.5);
      ctx.fillText(`${vTick}L`, L.cylX + 12, ty + 3);
    }

    // 5. Kepala Piston + Tangkai + Beban Besi
    ctx.fillStyle = T_STATE.lockVolume ? "#f59e0b" : (isLight ? "#475569" : "#64748b");
    ctx.fillRect(L.cylX + 3, pistonY, L.cylW - 6, 12);
    ctx.strokeStyle = isLight ? "#1e293b" : "#cbd5e1";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(L.cylX + 3, pistonY, L.cylW - 6, 12);

    // Tangkai piston ke atas
    const midX = L.cylX + L.cylW * 0.5;
    ctx.fillStyle = isLight ? "#64748b" : "#94a3b8";
    ctx.fillRect(midX - 4, Math.max(8, pistonY - 22), 8, 22);

    // Beban besi di atas piston
    for (let wIdx = 0; wIdx < T_STATE.weights; wIdx++) {
      const wy = pistonY - 12 - wIdx * 11;
      ctx.fillStyle = isLight ? "#334155" : "#475569";
      ctx.fillRect(midX - 24, wy, 48, 9);
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 1;
      ctx.strokeRect(midX - 24, wy, 48, 9);
    }

    // Label singkat silinder di atas
    ctx.fillStyle = isLight ? "#0f172a" : "#e2e8f0";
    ctx.font = "bold 10px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      T_STATE.lockVolume ? "PISTON TERKUNCI (ISOKHORIK)" : "TARIK PISTON ATAS/BAWAH",
      midX,
      Math.max(16, L.cylTop - 12),
      L.cylW
    );

    // 6. Diagram P-V Real-Time di Kanan
    ctx.fillStyle = isLight ? "rgba(255,255,255,0.85)" : "rgba(15,23,42,0.75)";
    ctx.strokeStyle = isLight ? "rgba(148,163,184,0.45)" : "rgba(148,163,184,0.28)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(L.pvX, L.pvTop, L.pvW, L.pvH, 10);
    else ctx.rect(L.pvX, L.pvTop, L.pvW, L.pvH);
    ctx.fill();
    ctx.stroke();

    const gPadL = L.isNarrow ? 26 : 32, gPadR = 10, gPadT = 26, gPadB = 22;
    const gW = L.pvW - gPadL - gPadR;
    const gH = L.pvH - gPadT - gPadB;
    const gx0 = L.pvX + gPadL;
    const gy0 = L.pvTop + gPadT + gH;

    ctx.fillStyle = isLight ? "#0284c7" : "#38bdf8";
    ctx.font = "bold 10px Inter, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("Diagram P–V", L.pvX + 10, L.pvTop + 16, L.pvW - 20);

    ctx.strokeStyle = isLight ? "rgba(15,23,42,0.22)" : "rgba(255,255,255,0.22)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(gx0, L.pvTop + gPadT);
    ctx.lineTo(gx0, gy0);
    ctx.lineTo(gx0 + gW, gy0);
    ctx.stroke();

    const vMax = 10.0, pMax = 450.0;
    // Plot jejak kurva P-V
    if (T_STATE.pvHistory.length > 1) {
      ctx.beginPath();
      for (let i = 0; i < T_STATE.pvHistory.length; i++) {
        const pt = T_STATE.pvHistory[i];
        const px = gx0 + (Math.min(vMax, pt.V) / vMax) * gW;
        const py = gy0 - (Math.min(pMax, pt.P) / pMax) * gH;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }

    // Titik kondisi saat ini pada diagram P-V
    const curPx = gx0 + (Math.min(vMax, V) / vMax) * gW;
    const curPy = gy0 - (Math.min(pMax, P) / pMax) * gH;
    ctx.beginPath();
    ctx.arc(curPx, curPy, 5, 0, Math.PI * 2);
    ctx.fillStyle = molColor(T_STATE.tempK);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Label Sumbu V & P
    ctx.fillStyle = isLight ? "#64748b" : "#94a3b8";
    ctx.font = "9px ui-monospace, monospace";
    ctx.textAlign = "center";
    ctx.fillText("V (L)", gx0 + gW * 0.5, gy0 + 14);
    ctx.textAlign = "right";
    ctx.fillText("P", gx0 - 4, L.pvTop + gPadT + 8);

    // 7. HUD Telemetri Real-Time
    const hud = document.getElementById("sbHudInfo");
    if (hud) {
      const statePemanas = T_STATE.heater === 2 ? "Api 2×" : (T_STATE.heater === 1 ? "Api +Q" : (T_STATE.heater < 0 ? "Es −Q" : "Adiabatik"));
      hud.textContent = `T = ${T_STATE.tempK.toFixed(0)} K • P = ${P.toFixed(0)} kPa • V = ${V.toFixed(1)} L • N = ${T_STATE.molecules.length} partikel • Beban: ${T_STATE.weights * 5} kg • ${statePemanas}`;
    }
  }

  // =========================================================================
  // INTERAKSI POINTER (MOUSE & SENTUH JARI HP)
  // =========================================================================
  function canvasPos(ev) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ev.clientX - rect.left,
      y: ev.clientY - rect.top
    };
  }

  function pointToSegmentDist(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1, dy = y2 - y1;
    const len2 = dx * dx + dy * dy || 1;
    const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len2));
    return Math.hypot(px - (x1 + dx * t), py - (y1 + dy * t));
  }

  function onPointerDown(ev) {
    if (!canvas) return;
    canvas.setPointerCapture?.(ev.pointerId);
    const pt = canvasPos(ev);

    if (activeLab === "mekanika") {
      if (!M_STATE.expRecorded && window.PrincipiaBadges) {
        M_STATE.expRecorded = true;
        window.PrincipiaBadges.recordSandbox("eksperimen");
      }
      const tool = M_STATE.tool;

      if (tool === "ball" || tool === "heavyBall") {
        if (M_STATE.balls.length >= 16) M_STATE.balls.shift();
        const isHeavy = tool === "heavyBall";
        const colors = ["#6c8ef5", "#38bdf8", "#34d399", "#f472b6", "#c9a84c"];
        const b = {
          x: pt.x, y: pt.y, vx: 0, vy: 0,
          r: isHeavy ? 19 : 14,
          mass: isHeavy ? 4 : 1,
          color: isHeavy ? "#f59e0b" : colors[M_STATE.balls.length % colors.length],
          trail: []
        };
        M_STATE.balls.push(b);
        M_STATE.selectedBall = b;
        if (window.PrincipiaBadges) window.PrincipiaBadges.recordSandbox("eksperimen");
        return;
      }
      if (tool === "attractor") {
        if (M_STATE.attractors.length >= 3) M_STATE.attractors.shift();
        M_STATE.attractors.push({ x: pt.x, y: pt.y, r: 19, strength: 230000 });
        if (window.PrincipiaBadges) window.PrincipiaBadges.recordSandbox("eksperimen");
        return;
      }
      if (tool === "block") {
        M_STATE.blocks.push({ x: pt.x - 24, y: pt.y - 14, w: 48, h: 28 });
        return;
      }
      if (tool === "rampR" || tool === "rampL") {
        M_STATE.ramps.push({ x: pt.x - 45, y: pt.y - 25, w: 90, h: 50, dir: tool === "rampR" ? 1 : -1 });
        return;
      }
      if (tool === "target") {
        M_STATE.targets.push({ x: pt.x, y: pt.y, r: 16, hit: false });
        return;
      }
      if (tool === "erase") {
        for (let i = M_STATE.balls.length - 1; i >= 0; i--) {
          if (Math.hypot(pt.x - M_STATE.balls[i].x, pt.y - M_STATE.balls[i].y) <= M_STATE.balls[i].r + 10) {
            M_STATE.balls.splice(i, 1); return;
          }
        }
        for (let i = M_STATE.targets.length - 1; i >= 0; i--) {
          if (Math.hypot(pt.x - M_STATE.targets[i].x, pt.y - M_STATE.targets[i].y) <= M_STATE.targets[i].r + 10) {
            M_STATE.targets.splice(i, 1); return;
          }
        }
        for (let i = M_STATE.blocks.length - 1; i >= 0; i--) {
          const b = M_STATE.blocks[i];
          if (pt.x >= b.x - 6 && pt.x <= b.x + b.w + 6 && pt.y >= b.y - 6 && pt.y <= b.y + b.h + 6) {
            M_STATE.blocks.splice(i, 1); return;
          }
        }
        for (let i = M_STATE.ramps.length - 1; i >= 0; i--) {
          const r = M_STATE.ramps[i];
          if (pt.x >= r.x - 6 && pt.x <= r.x + r.w + 6 && pt.y >= r.y - 6 && pt.y <= r.y + r.h + 6) {
            M_STATE.ramps.splice(i, 1); return;
          }
        }
        for (let i = M_STATE.attractors.length - 1; i >= 0; i--) {
          if (Math.hypot(pt.x - M_STATE.attractors[i].x, pt.y - M_STATE.attractors[i].y) <= M_STATE.attractors[i].r + 12) {
            M_STATE.attractors.splice(i, 1); return;
          }
        }
        return;
      }

      // Mode drag: cek bola (slingshot), lalu target, attractor, balok, ramp
      for (const b of M_STATE.balls) {
        if (Math.hypot(pt.x - b.x, pt.y - b.y) <= b.r + 16) {
          M_STATE.selectedBall = b;
          M_STATE.dragAction = { type: "slingshot", item: b, cx: pt.x, cy: pt.y };
          return;
        }
      }
      for (const att of M_STATE.attractors) {
        if (Math.hypot(pt.x - att.x, pt.y - att.y) <= att.r + 14) {
          M_STATE.dragAction = { type: "attractor", item: att, ox: pt.x - att.x, oy: pt.y - att.y };
          return;
        }
      }
      for (const tg of M_STATE.targets) {
        if (!tg.hit && Math.hypot(pt.x - tg.x, pt.y - tg.y) <= tg.r + 12) {
          M_STATE.dragAction = { type: "target", item: tg, ox: pt.x - tg.x, oy: pt.y - tg.y };
          return;
        }
      }
      for (const blk of M_STATE.blocks) {
        if (pt.x >= blk.x - 6 && pt.x <= blk.x + blk.w + 6 && pt.y >= blk.y - 6 && pt.y <= blk.y + blk.h + 6) {
          M_STATE.dragAction = { type: "block", item: blk, ox: pt.x - blk.x, oy: pt.y - blk.y };
          return;
        }
      }
      for (const rm of M_STATE.ramps) {
        if (pt.x >= rm.x - 6 && pt.x <= rm.x + rm.w + 6 && pt.y >= rm.y - 6 && pt.y <= rm.y + rm.h + 6) {
          M_STATE.dragAction = { type: "ramp", item: rm, ox: pt.x - rm.x, oy: pt.y - rm.y };
          return;
        }
      }
    } else if (activeLab === "optik") {
      const tool = O_STATE.tool;
      if (tool === "mirror" || tool === "lensC" || tool === "lensD" || tool === "wall" || tool === "sensor" || tool === "prism") {
        const nid = Date.now() + Math.random();
        O_STATE.items.push({
          id: nid,
          type: tool,
          x: pt.x,
          y: pt.y,
          len: tool === "sensor" ? 22 : (tool === "prism" ? 74 : (tool.startsWith("lens") ? 105 : 80)),
          angle: tool.startsWith("lens") ? Math.PI / 2 : (tool === "mirror" ? -Math.PI / 4 : (tool === "prism" ? 0 : Math.PI / 2)),
          hit: false
        });
        O_STATE.selectedId = nid;
        O_STATE.tool = "drag";
        syncOptikControls();
        if (window.PrincipiaBadges) window.PrincipiaBadges.recordSandbox("eksperimen");
        return;
      }

      if (tool === "erase") {
        for (let i = O_STATE.items.length - 1; i >= 0; i--) {
          const it = O_STATE.items[i];
          const hit = it.type === "sensor" || it.type === "prism"
            ? Math.hypot(pt.x - it.x, pt.y - it.y) <= (it.type === "prism" ? 36 : 22)
            : pointToSegmentDist(pt.x, pt.y,
                it.x - Math.cos(it.angle) * it.len / 2, it.y - Math.sin(it.angle) * it.len / 2,
                it.x + Math.cos(it.angle) * it.len / 2, it.y + Math.sin(it.angle) * it.len / 2) <= 18;
          if (hit) {
            O_STATE.items.splice(i, 1);
            if (O_STATE.selectedId === it.id) O_STATE.selectedId = null;
            syncOptikControls();
            return;
          }
        }
        return;
      }

      // Cek sumber laser dulu
      if (Math.hypot(pt.x - O_STATE.laser.x, pt.y - O_STATE.laser.y) <= 26) {
        O_STATE.selectedId = "laser";
        O_STATE.dragAction = { type: "laser", ox: pt.x - O_STATE.laser.x, oy: pt.y - O_STATE.laser.y };
        syncOptikControls();
        return;
      }
      // Cek item
      for (let i = O_STATE.items.length - 1; i >= 0; i--) {
        const it = O_STATE.items[i];
        const hit = it.type === "sensor" || it.type === "prism"
          ? Math.hypot(pt.x - it.x, pt.y - it.y) <= (it.type === "prism" ? 38 : 24)
          : pointToSegmentDist(pt.x, pt.y,
              it.x - Math.cos(it.angle) * it.len / 2, it.y - Math.sin(it.angle) * it.len / 2,
              it.x + Math.cos(it.angle) * it.len / 2, it.y + Math.sin(it.angle) * it.len / 2) <= 20;
        if (hit) {
          O_STATE.selectedId = it.id;
          O_STATE.dragAction = { type: "item", item: it, ox: pt.x - it.x, oy: pt.y - it.y };
          syncOptikControls();
          return;
        }
      }
    } else if (activeLab === "listrik") {
      // 1. Cek jika tap langsung pada node grid (untuk menghubungkan 2 node tetangga)
      for (let r = 0; r < C_STATE.rows; r++) {
        for (let c = 0; c < C_STATE.cols; c++) {
          const np = circuitNodePos(r, c);
          if (Math.hypot(pt.x - np.x, pt.y - np.y) <= 18) {
            if (!C_STATE.selectedNode) {
              C_STATE.selectedNode = { r, c };
            } else {
              const s = C_STATE.selectedNode;
              const manhattan = Math.abs(s.r - r) + Math.abs(s.c - c);
              if (manhattan === 1) {
                applyCircuitEdge(s.r, s.c, r, c);
                C_STATE.selectedNode = null;
              } else if (s.r === r && s.c === c) {
                C_STATE.selectedNode = null;
              } else {
                C_STATE.selectedNode = { r, c };
              }
            }
            return;
          }
        }
      }

      // 2. Cek jika tap langsung di antara dua node (garis edge)
      for (let r = 0; r < C_STATE.rows; r++) {
        for (let c = 0; c < C_STATE.cols; c++) {
          const p1 = circuitNodePos(r, c);
          if (c + 1 < C_STATE.cols) {
            const p2 = circuitNodePos(r, c + 1);
            if (pointToSegmentDist(pt.x, pt.y, p1.x, p1.y, p2.x, p2.y) <= 18) {
              applyCircuitEdge(r, c, r, c + 1);
              C_STATE.selectedNode = null;
              return;
            }
          }
          if (r + 1 < C_STATE.rows) {
            const p2 = circuitNodePos(r + 1, c);
            if (pointToSegmentDist(pt.x, pt.y, p1.x, p1.y, p2.x, p2.y) <= 18) {
              applyCircuitEdge(r, c, r + 1, c);
              C_STATE.selectedNode = null;
              return;
            }
          }
        }
      }
      C_STATE.selectedNode = null;
    } else if (activeLab === "gelombang") {
      const tool = W_STATE.tool;
      if (tool === "source") {
        if (W_STATE.sources.length >= 5) W_STATE.sources.shift();
        W_STATE.sources.push({ id: Date.now() + Math.random(), x: pt.x, y: pt.y, phaseOff: 0 });
        if (window.PrincipiaBadges) window.PrincipiaBadges.recordSandbox("eksperimen");
        return;
      }
      if (tool === "dualSource") {
        W_STATE.sources.push(
          { id: Date.now() + 1, x: pt.x, y: Math.max(24, pt.y - 36), phaseOff: 0 },
          { id: Date.now() + 2, x: pt.x, y: Math.min(cH - 24, pt.y + 36), phaseOff: 0 }
        );
        while (W_STATE.sources.length > 5) W_STATE.sources.shift();
        if (window.PrincipiaBadges) window.PrincipiaBadges.recordSandbox("eksperimen");
        return;
      }
      if (tool === "wall") {
        W_STATE.walls.push({ id: Date.now() + Math.random(), x: pt.x, y: pt.y, len: 80, angle: Math.PI / 2 });
        return;
      }
      if (tool === "detector") {
        if (W_STATE.detectors.length >= 4) W_STATE.detectors.shift();
        W_STATE.detectors.push({ id: Date.now() + Math.random(), x: pt.x, y: pt.y, val: 0, active: false });
        return;
      }
      if (tool === "erase") {
        for (let i = W_STATE.sources.length - 1; i >= 0; i--) {
          if (Math.hypot(pt.x - W_STATE.sources[i].x, pt.y - W_STATE.sources[i].y) <= 20) {
            W_STATE.sources.splice(i, 1); return;
          }
        }
        for (let i = W_STATE.detectors.length - 1; i >= 0; i--) {
          if (Math.hypot(pt.x - W_STATE.detectors[i].x, pt.y - W_STATE.detectors[i].y) <= 20) {
            W_STATE.detectors.splice(i, 1); return;
          }
        }
        for (let i = W_STATE.walls.length - 1; i >= 0; i--) {
          const wl = W_STATE.walls[i];
          const hl = wl.len / 2;
          if (pointToSegmentDist(pt.x, pt.y, wl.x - Math.cos(wl.angle) * hl, wl.y - Math.sin(wl.angle) * hl, wl.x + Math.cos(wl.angle) * hl, wl.y + Math.sin(wl.angle) * hl) <= 18) {
            W_STATE.walls.splice(i, 1); return;
          }
        }
        return;
      }

      // Mode drag
      for (const src of W_STATE.sources) {
        if (Math.hypot(pt.x - src.x, pt.y - src.y) <= 22) {
          W_STATE.dragAction = { item: src, ox: pt.x - src.x, oy: pt.y - src.y };
          return;
        }
      }
      for (const dtc of W_STATE.detectors) {
        if (Math.hypot(pt.x - dtc.x, pt.y - dtc.y) <= 22) {
          W_STATE.dragAction = { item: dtc, ox: pt.x - dtc.x, oy: pt.y - dtc.y };
          return;
        }
      }
      for (const wl of W_STATE.walls) {
        const hl = wl.len / 2;
        if (pointToSegmentDist(pt.x, pt.y, wl.x - Math.cos(wl.angle) * hl, wl.y - Math.sin(wl.angle) * hl, wl.x + Math.cos(wl.angle) * hl, wl.y + Math.sin(wl.angle) * hl) <= 18) {
          W_STATE.dragAction = { item: wl, ox: pt.x - wl.x, oy: pt.y - wl.y };
          return;
        }
      }
    } else if (activeLab === "partikel") {
      const tool = P_STATE.tool;
      if (tool === "pos" || tool === "neg") {
        if (P_STATE.charges.length >= 8) P_STATE.charges.shift();
        P_STATE.charges.push({ id: Date.now() + Math.random(), x: pt.x, y: pt.y, q: tool === "pos" ? 1 : -1 });
        if (window.PrincipiaBadges) window.PrincipiaBadges.recordSandbox("eksperimen");
        return;
      }
      if (tool === "mag" || tool === "magPro") {
        if (P_STATE.magnets.length >= 4) P_STATE.magnets.shift();
        const mw = Math.min(130, cW * 0.3), mh = Math.min(130, cH * 0.42);
        P_STATE.magnets.push({
          id: Date.now() + Math.random(),
          x: Math.max(8, pt.x - mw * 0.5),
          y: Math.max(8, pt.y - mh * 0.5),
          w: mw,
          h: mh,
          mult: tool === "magPro" ? 2 : 1
        });
        if (window.PrincipiaBadges) window.PrincipiaBadges.recordSandbox("eksperimen");
        return;
      }
      if (tool === "wall") {
        P_STATE.walls.push({ id: Date.now() + Math.random(), x: pt.x, y: pt.y, len: 80, angle: Math.PI / 2 });
        return;
      }
      if (tool === "detector") {
        if (P_STATE.detectors.length >= 3) P_STATE.detectors.shift();
        P_STATE.detectors.push({ id: Date.now() + Math.random(), x: pt.x, y: pt.y, r: 20, hit: false, pulse: 0 });
        return;
      }
      if (tool === "erase") {
        for (let i = P_STATE.charges.length - 1; i >= 0; i--) {
          if (Math.hypot(pt.x - P_STATE.charges[i].x, pt.y - P_STATE.charges[i].y) <= 22) {
            P_STATE.charges.splice(i, 1); return;
          }
        }
        for (let i = P_STATE.detectors.length - 1; i >= 0; i--) {
          if (Math.hypot(pt.x - P_STATE.detectors[i].x, pt.y - P_STATE.detectors[i].y) <= 24) {
            P_STATE.detectors.splice(i, 1); return;
          }
        }
        for (let i = P_STATE.walls.length - 1; i >= 0; i--) {
          const wl = P_STATE.walls[i];
          const hl = wl.len / 2;
          if (pointToSegmentDist(pt.x, pt.y, wl.x - Math.cos(wl.angle) * hl, wl.y - Math.sin(wl.angle) * hl, wl.x + Math.cos(wl.angle) * hl, wl.y + Math.sin(wl.angle) * hl) <= 18) {
            P_STATE.walls.splice(i, 1); return;
          }
        }
        for (let i = P_STATE.magnets.length - 1; i >= 0; i--) {
          const mg = P_STATE.magnets[i];
          if (pt.x >= mg.x && pt.x <= mg.x + mg.w && pt.y >= mg.y && pt.y <= mg.y + mg.h) {
            P_STATE.magnets.splice(i, 1); return;
          }
        }
        return;
      }

      // Mode drag: arahkan / geser meriam, muatan, detektor, dinding, atau zona magnet
      if (Math.hypot(pt.x - P_STATE.emitter.x, pt.y - P_STATE.emitter.y) <= 24) {
        P_STATE.dragAction = { type: "emitterMove", ox: pt.x - P_STATE.emitter.x, oy: pt.y - P_STATE.emitter.y };
        return;
      }
      if (Math.hypot(pt.x - P_STATE.emitter.x, pt.y - P_STATE.emitter.y) <= 82) {
        P_STATE.dragAction = { type: "emitterAim" };
        P_STATE.emitter.angle = Math.atan2(pt.y - P_STATE.emitter.y, pt.x - P_STATE.emitter.x);
        syncPartikelControls();
        return;
      }
      for (const ch of P_STATE.charges) {
        if (Math.hypot(pt.x - ch.x, pt.y - ch.y) <= 24) {
          P_STATE.dragAction = { type: "item", item: ch, ox: pt.x - ch.x, oy: pt.y - ch.y };
          return;
        }
      }
      for (const dtc of P_STATE.detectors) {
        if (Math.hypot(pt.x - dtc.x, pt.y - dtc.y) <= 26) {
          P_STATE.dragAction = { type: "item", item: dtc, ox: pt.x - dtc.x, oy: pt.y - dtc.y };
          return;
        }
      }
      for (const wl of P_STATE.walls) {
        const hl = wl.len / 2;
        if (pointToSegmentDist(pt.x, pt.y, wl.x - Math.cos(wl.angle) * hl, wl.y - Math.sin(wl.angle) * hl, wl.x + Math.cos(wl.angle) * hl, wl.y + Math.sin(wl.angle) * hl) <= 18) {
          P_STATE.dragAction = { type: "item", item: wl, ox: pt.x - wl.x, oy: pt.y - wl.y };
          return;
        }
      }
      for (const mg of P_STATE.magnets) {
        if (pt.x >= mg.x && pt.x <= mg.x + mg.w && pt.y >= mg.y && pt.y <= mg.y + mg.h) {
          P_STATE.dragAction = { type: "mag", item: mg, ox: pt.x - mg.x, oy: pt.y - mg.y };
          return;
        }
      }
    } else if (activeLab === "termo") {
      const tool = T_STATE.tool;
      const L = termoLayout();
      const insideCylX = pt.x >= L.cylX - 10 && pt.x <= L.cylX + L.cylW + 10;

      if (tool === "flame" || tool === "flamePro") {
        const lvl = tool === "flamePro" ? 2 : 1;
        T_STATE.carnotAuto = false;
        T_STATE.heater = T_STATE.heater === lvl ? 0 : lvl;
        if (window.PrincipiaBadges) window.PrincipiaBadges.recordSandbox("eksperimen");
        syncTermoControls();
        return;
      }
      if (tool === "ice") {
        T_STATE.carnotAuto = false;
        T_STATE.heater = T_STATE.heater === -1 ? 0 : -1;
        if (window.PrincipiaBadges) window.PrincipiaBadges.recordSandbox("eksperimen");
        syncTermoControls();
        return;
      }
      if (tool === "weight") {
        T_STATE.carnotAuto = false;
        T_STATE.weights = (T_STATE.weights + 1) % 5;
        if (window.PrincipiaBadges) window.PrincipiaBadges.recordSandbox("eksperimen");
        syncTermoControls();
        return;
      }
      if (tool === "pump") {
        syncTermoMolecules(Math.min(130, T_STATE.molecules.length + 15));
        if (window.PrincipiaBadges) window.PrincipiaBadges.recordSandbox("eksperimen");
        return;
      }
      if (tool === "valve") {
        syncTermoMolecules(Math.max(20, T_STATE.molecules.length - 15));
        return;
      }
      if (tool === "erase") {
        T_STATE.weights = 0;
        T_STATE.heater = 0;
        T_STATE.carnotAuto = false;
        syncTermoControls();
        return;
      }

      // Mode drag: tarik piston naik/turun jika mengetuk silinder
      if (insideCylX && !T_STATE.lockVolume) {
        T_STATE.carnotAuto = false;
        T_STATE.dragAction = { type: "piston" };
        const span = Math.max(40, L.cylBot - L.cylTop - 16);
        const targetFrac = Math.max(0.22, Math.min(0.88, (L.cylBot - pt.y) / span));
        T_STATE.pistonFrac = targetFrac;
        T_STATE.pistonVel = 0;
      }
    }
  }

  function applyCircuitEdge(r1, c1, r2, c2) {
    const k = edgeKey(r1, c1, r2, c2);
    const existing = C_STATE.edges.get(k);
    const tool = C_STATE.tool;

    if (tool === "erase") {
      C_STATE.edges.delete(k);
      solveCircuit();
      return;
    }

    // Jika mengklik saklar yang sudah ada dengan tool apa pun (kecuali erase) atau tool switch -> toggle saklar!
    if (existing && existing.type === "switch" && (tool === "switch" || tool === "wire")) {
      existing.closed = !existing.closed;
      solveCircuit();
      return;
    }

    // Jika mengklik sekring putus -> ganti ulang sekring
    if (existing && existing.type === "fuse" && existing.blown && (tool === "fuse" || tool === "wire" || tool === "switch")) {
      existing.blown = false;
      solveCircuit();
      return;
    }

    const isBat24 = tool === "battery24";
    const effType = isBat24 ? "battery" : tool;
    const [ar1, ac1, ar2, ac2] = (r1 < r2 || (r1 === r2 && c1 < c2)) ? [r1, c1, r2, c2] : [r2, c2, r1, c1];
    C_STATE.edges.set(k, {
      type: effType, r1: ar1, c1: ac1, r2: ar2, c2: ac2,
      R: defaultCircuitR(effType),
      V: isBat24 ? 24 : (effType === "battery" ? 9 : 0),
      closed: true,
      blown: false,
      spinAngle: 0,
      I: 0, Vdiff: 0
    });
    if (window.PrincipiaBadges) window.PrincipiaBadges.recordSandbox("eksperimen");
    solveCircuit();
  }

  function onPointerMove(ev) {
    if (!canvas) return;
    if (activeLab === "mekanika" && M_STATE.dragAction) {
      const pt = canvasPos(ev);
      const da = M_STATE.dragAction;
      if (da.type === "slingshot") {
        da.cx = pt.x; da.cy = pt.y;
      } else if (da.type === "block" || da.type === "ramp" || da.type === "target" || da.type === "attractor") {
        da.item.x = pt.x - da.ox;
        da.item.y = pt.y - da.oy;
      }
    } else if (activeLab === "optik" && O_STATE.dragAction) {
      const pt = canvasPos(ev);
      const da = O_STATE.dragAction;
      if (da.type === "laser") {
        O_STATE.laser.x = Math.max(16, Math.min(cW - 16, pt.x - da.ox));
        O_STATE.laser.y = Math.max(16, Math.min(cH - 16, pt.y - da.oy));
      } else if (da.type === "item") {
        da.item.x = Math.max(12, Math.min(cW - 12, pt.x - da.ox));
        da.item.y = Math.max(12, Math.min(cH - 12, pt.y - da.oy));
      }
    } else if (activeLab === "gelombang" && W_STATE.dragAction) {
      const pt = canvasPos(ev);
      const da = W_STATE.dragAction;
      da.item.x = Math.max(14, Math.min(cW - 14, pt.x - da.ox));
      da.item.y = Math.max(14, Math.min(cH - 14, pt.y - da.oy));
    } else if (activeLab === "partikel" && P_STATE.dragAction) {
      const pt = canvasPos(ev);
      const da = P_STATE.dragAction;
      if (da.type === "emitterMove") {
        P_STATE.emitter.x = Math.max(20, Math.min(cW - 20, pt.x - da.ox));
        P_STATE.emitter.y = Math.max(20, Math.min(cH - 20, pt.y - da.oy));
      } else if (da.type === "emitterAim") {
        P_STATE.emitter.angle = Math.atan2(pt.y - P_STATE.emitter.y, pt.x - P_STATE.emitter.x);
        syncPartikelControls();
      } else if (da.type === "mag") {
        da.item.x = Math.max(4, Math.min(cW - da.item.w - 4, pt.x - da.ox));
        da.item.y = Math.max(4, Math.min(cH - da.item.h - 4, pt.y - da.oy));
      } else if (da.type === "item") {
        da.item.x = Math.max(14, Math.min(cW - 14, pt.x - da.ox));
        da.item.y = Math.max(14, Math.min(cH - 14, pt.y - da.oy));
      }
    } else if (activeLab === "termo" && T_STATE.dragAction && T_STATE.dragAction.type === "piston") {
      const pt = canvasPos(ev);
      const L = termoLayout();
      const span = Math.max(40, L.cylBot - L.cylTop - 16);
      const newFrac = Math.max(0.22, Math.min(0.88, (L.cylBot - pt.y) / span));
      const dV = newFrac - T_STATE.pistonFrac;
      if (Math.abs(dV) > 1e-4) {
        T_STATE.tempK = Math.max(90, Math.min(1200, T_STATE.tempK * (1 - 0.65 * (dV / Math.max(0.2, T_STATE.pistonFrac)))));
        T_STATE.pistonFrac = newFrac;
        syncTermoControls();
      }
    }
  }

  function onPointerUp(ev) {
    if (activeLab === "mekanika" && M_STATE.dragAction) {
      const da = M_STATE.dragAction;
      if (da.type === "slingshot") {
        const b = da.item;
        const dx = b.x - da.cx;
        const dy = b.y - da.cy;
        if (Math.hypot(dx, dy) > 8) {
          b.vx = Math.max(-420, Math.min(420, dx * 4.5));
          b.vy = Math.max(-420, Math.min(420, dy * 4.5));
          b.trail = [];
          M_STATE.running = true;
          updatePlayBtn();
          if (window.PrincipiaBadges) window.PrincipiaBadges.recordSandbox("eksperimen");
        }
      }
      M_STATE.dragAction = null;
    } else if (activeLab === "optik") {
      O_STATE.dragAction = null;
    } else if (activeLab === "gelombang") {
      W_STATE.dragAction = null;
    } else if (activeLab === "partikel") {
      P_STATE.dragAction = null;
    } else if (activeLab === "termo") {
      T_STATE.dragAction = null;
    }
  }

  // =========================================================================
  // UI BUILDER & RENDER LOOP
  // =========================================================================
  function resizeCanvas() {
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth || 320;
    const h = canvas.clientHeight || 280;
    cW = w;
    cH = h;
    const tw = Math.round(w * dpr);
    const th = Math.round(h * dpr);
    if (canvas.width !== tw || canvas.height !== th) {
      canvas.width = tw;
      canvas.height = th;
    }
    ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function loop(ts) {
    if (!mounted || document.getElementById("sandbox")?.hidden) {
      rafId = 0;
      return;
    }
    const dt = lastTs ? Math.min(0.04, (ts - lastTs) / 1000) : 0.016;
    lastTs = ts;

    resizeCanvas();
    const isLight = document.documentElement.getAttribute("data-tema") === "light";
    ctx.clearRect(0, 0, cW, cH);
    ctx.fillStyle = isLight ? "#f8fafc" : "#0b101b";
    ctx.fillRect(0, 0, cW, cH);

    if (activeLab === "mekanika") {
      stepMekanika(dt);
      drawMekanika(isLight);
    } else if (activeLab === "optik") {
      drawOptik(isLight);
    } else if (activeLab === "listrik") {
      drawListrik(isLight, dt);
    } else if (activeLab === "gelombang") {
      drawGelombang(isLight, dt);
    } else if (activeLab === "partikel") {
      drawPartikel(isLight, dt);
    } else if (activeLab === "termo") {
      drawTermo(isLight, dt);
    }

    rafId = requestAnimationFrame(loop);
  }

  function syncTermoControls() {
    const tEl = document.getElementById("sbTermoT");
    const tVal = document.getElementById("sbTermoTVal");
    const wEl = document.getElementById("sbTermoW");
    const wVal = document.getElementById("sbTermoWVal");
    if (tEl) tEl.value = Math.round(T_STATE.tempK);
    if (tVal) tVal.textContent = Math.round(T_STATE.tempK) + " K";
    if (wEl) wEl.value = T_STATE.weights;
    if (wVal) wVal.textContent = (T_STATE.weights * 5) + " kg";
    const playBtn = document.getElementById("sbTermoPlay");
    if (playBtn) playBtn.innerHTML = T_STATE.running ? `${SVG.pause} <span>Jeda</span>` : `${SVG.play} <span>Jalankan</span>`;
    const lockChk = document.getElementById("sbTermoLock");
    if (lockChk) lockChk.checked = T_STATE.lockVolume;
    document.querySelectorAll("[data-th]").forEach(b => b.classList.toggle("aktif", Number(b.dataset.th) === T_STATE.heater));
  }

  function syncPartikelControls() {
    const vEl = document.getElementById("sbPartV0");
    const vVal = document.getElementById("sbPartV0Val");
    const bEl = document.getElementById("sbPartB");
    const bVal = document.getElementById("sbPartBVal");
    const aEl = document.getElementById("sbPartAngle");
    const aVal = document.getElementById("sbPartAngleVal");
    if (vEl) vEl.value = P_STATE.v0;
    if (vVal) vVal.textContent = P_STATE.v0 + " px/s";
    if (bEl) bEl.value = P_STATE.BStrength;
    if (bVal) bVal.textContent = P_STATE.BStrength.toFixed(2) + " T";
    const deg = Math.round((P_STATE.emitter.angle * 180) / Math.PI);
    if (aEl) aEl.value = Math.max(-85, Math.min(85, deg));
    if (aVal) aVal.textContent = deg + "°";
    const playBtn = document.getElementById("sbPartPlay");
    if (playBtn) playBtn.innerHTML = P_STATE.running ? `${SVG.pause} <span>Jeda</span>` : `${SVG.play} <span>Jalankan</span>`;
    const polBtn = document.getElementById("sbPartPol");
    if (polBtn) polBtn.textContent = P_STATE.BDir > 0 ? "Arah B: ⊗ Masuk" : "Arah B: ⊙ Keluar";
    document.querySelectorAll("[data-psp]").forEach(btn => btn.classList.toggle("aktif", btn.dataset.psp === P_STATE.species));
  }

  function syncGelombangControls() {
    const fEl = document.getElementById("sbWaveFreq");
    const fVal = document.getElementById("sbWaveFreqVal");
    const sEl = document.getElementById("sbWaveSpeed");
    const sVal = document.getElementById("sbWaveSpeedVal");
    if (fEl) fEl.value = W_STATE.freq;
    if (fVal) fVal.textContent = W_STATE.freq.toFixed(1) + " Hz";
    if (sEl) sEl.value = W_STATE.speed;
    if (sVal) sVal.textContent = W_STATE.speed.toFixed(0) + " px/s";
    const btn = document.getElementById("sbWavePlay");
    if (btn) btn.innerHTML = W_STATE.running ? `${SVG.pause} <span>Jeda</span>` : `${SVG.play} <span>Jalankan</span>`;
  }

  function updatePlayBtn() {
    const btn = document.getElementById("sbBtnPlay");
    if (!btn) return;
    btn.innerHTML = M_STATE.running ? `${SVG.pause} <span>Jeda</span>` : `${SVG.play} <span>Jalankan</span>`;
  }

  function syncMekanikaControls() {
    const gEl = document.getElementById("sbGravSlider");
    const gVal = document.getElementById("sbGravVal");
    const eEl = document.getElementById("sbRestSlider");
    const eVal = document.getElementById("sbRestVal");
    if (gEl) gEl.value = M_STATE.g;
    if (gVal) gVal.textContent = M_STATE.g.toFixed(1) + " m/s²";
    if (eEl) eEl.value = M_STATE.restitusi;
    if (eVal) eVal.textContent = M_STATE.restitusi.toFixed(2);
    updatePlayBtn();
  }

  function syncOptikControls() {
    const angEl = document.getElementById("sbOptikAngle");
    const angVal = document.getElementById("sbOptikAngleVal");
    if (!angEl || !angVal) return;
    let deg = 0;
    if (O_STATE.selectedId === "laser") {
      deg = Math.round((O_STATE.laser.angle * 180) / Math.PI);
    } else {
      const it = O_STATE.items.find(x => x.id === O_STATE.selectedId);
      if (it) deg = Math.round((it.angle * 180) / Math.PI);
    }
    angEl.value = ((deg + 180) % 360) - 180;
    angVal.textContent = angEl.value + "°";

    document.querySelectorAll("#sbToolsBar .sb-tool-btn").forEach(btn => {
      btn.classList.toggle("aktif", btn.dataset.tool === O_STATE.tool);
    });
  }

  function renderToolButtons(toolsBar, tools, currentTool, onPick) {
    toolsBar.innerHTML = tools.map(t => {
      const rule = t.lockKey ? UNLOCKS[t.lockKey] : null;
      const unlocked = t.lockKey ? isUnlocked(t.lockKey) : true;
      const badgeTag = t.lockKey
        ? (unlocked ? `<span class="sb-pro-tag">PRO</span>` : `<span class="sb-lock-tag">${SVG.lock}${rule.reqText}</span>`)
        : "";
      const cls = `sb-tool-btn ${currentTool === t.id ? "aktif" : ""} ${unlocked ? "" : "terkunci"}`;
      return `<button type="button" class="${cls}" data-tool="${t.id}" ${t.lockKey ? `data-lock="${t.lockKey}"` : ""}>${t.icon}<span>${t.label}</span>${badgeTag}</button>`;
    }).join("");

    toolsBar.querySelectorAll(".sb-tool-btn").forEach(b => {
      b.onclick = () => {
        const lk = b.dataset.lock;
        if (lk && !isUnlocked(lk)) {
          notifyLocked(lk);
          return;
        }
        onPick(b.dataset.tool);
        toolsBar.querySelectorAll(".sb-tool-btn").forEach(x => x.classList.toggle("aktif", x.dataset.tool === b.dataset.tool));
      };
    });
  }

  function renderPresetButtons(list) {
    return list.map(p => {
      const rule = p.lockKey ? UNLOCKS[p.lockKey] : null;
      const unlocked = p.lockKey ? isUnlocked(p.lockKey) : true;
      const tag = p.lockKey
        ? (unlocked ? ` <span class="sb-pro-tag">PRO</span>` : ` <span class="sb-lock-tag">${SVG.lock}${rule.reqText}</span>`)
        : "";
      return `<button type="button" class="tombol-kecil ${unlocked ? "" : "terkunci"}" ${p.attr}="${p.id}" ${p.lockKey ? `data-lock="${p.lockKey}"` : ""}>${p.label}${tag}</button>`;
    }).join("");
  }

  function renderControlsPanel() {
    const toolsBar = document.getElementById("sbToolsBar");
    const sideCtrl = document.getElementById("sbSideCtrl");
    const hint = document.getElementById("sbHintText");
    if (!toolsBar || !sideCtrl) return;

    if (activeLab === "mekanika") {
      const tools = [
        { id: "drag", label: "Ketapel / Geser", icon: SVG.move },
        { id: "ball", label: "Bola", icon: SVG.ball },
        { id: "heavyBall", label: "Bola Berat", icon: SVG.heavyBall, lockKey: "heavyBall" },
        { id: "attractor", label: "Lubang Hitam", icon: SVG.attractor, lockKey: "attractor" },
        { id: "block", label: "Balok", icon: SVG.block },
        { id: "rampR", label: "Ramp ↘", icon: SVG.rampR },
        { id: "rampL", label: "Ramp ↙", icon: SVG.rampL },
        { id: "target", label: "Target", icon: SVG.target },
        { id: "erase", label: "Hapus", icon: SVG.erase }
      ];
      renderToolButtons(toolsBar, tools, M_STATE.tool, t => { M_STATE.tool = t; });
      if (hint) hint.textContent = "Tarik bola dari tengah kanvas seperti ketapel untuk menembak target, atau buka alat eksklusif lewat Level & Lencana.";

      const mPresets = [
        { id: "ketapel", attr: "data-mp", label: "Ketapel Target" },
        { id: "seluncur", attr: "data-mp", label: "Seluncur Ramp" },
        { id: "zerog", attr: "data-mp", label: "Gravitasi Nol" },
        { id: "orbit", attr: "data-mp", label: "Orbit Gravitasi", lockKey: "presetOrbit" }
      ];

      sideCtrl.innerHTML = `
        <div class="sb-ctrl-group">
          <div class="sb-btn-row">
            <button type="button" class="tombol utama" id="sbBtnPlay"></button>
            <button type="button" class="tombol" id="sbBtnReset">${SVG.reset} <span>Reset</span></button>
          </div>
        </div>
        <div class="sb-ctrl-group">
          <label class="sb-slider-label"><span>Gravitasi (g)</span><strong id="sbGravVal">${M_STATE.g.toFixed(1)} m/s²</strong></label>
          <input type="range" id="sbGravSlider" min="0" max="25" step="0.2" value="${M_STATE.g}">
          <div class="sb-preset-row">
            <button type="button" class="tombol-kecil" data-g="0">Nol-G</button>
            <button type="button" class="tombol-kecil" data-g="1.6">Bulan</button>
            <button type="button" class="tombol-kecil" data-g="9.8">Bumi</button>
            <button type="button" class="tombol-kecil" data-g="24.8">Jupiter</button>
          </div>
        </div>
        <div class="sb-ctrl-group">
          <label class="sb-slider-label"><span>Elastisitas Pantulan (e)</span><strong id="sbRestVal">${M_STATE.restitusi.toFixed(2)}</strong></label>
          <input type="range" id="sbRestSlider" min="0.2" max="0.98" step="0.02" value="${M_STATE.restitusi}">
        </div>
        <div class="sb-ctrl-group sb-check-row">
          <label><input type="checkbox" id="sbChkTrail" ${M_STATE.showTrail ? "checked" : ""}> Jejak Lintasan</label>
          <label><input type="checkbox" id="sbChkVec" ${M_STATE.showVec ? "checked" : ""}> Vektor Kecepatan</label>
          <label><input type="checkbox" id="sbChkAir" ${M_STATE.dragUdara ? "checked" : ""}> Gesekan Udara</label>
        </div>
        <div class="sb-ctrl-group">
          <span class="sb-sublabel">Skenario Cepat &amp; Eksklusif:</span>
          <div class="sb-preset-row">${renderPresetButtons(mPresets)}</div>
        </div>
      `;

      updatePlayBtn();
      document.getElementById("sbBtnPlay").onclick = () => { M_STATE.running = !M_STATE.running; updatePlayBtn(); };
      document.getElementById("sbBtnReset").onclick = () => seedMekanikaPreset("ketapel");
      document.getElementById("sbGravSlider").oninput = e => {
        M_STATE.g = parseFloat(e.target.value);
        document.getElementById("sbGravVal").textContent = M_STATE.g.toFixed(1) + " m/s²";
        if (M_STATE.g === 0 && window.PrincipiaBadges) window.PrincipiaBadges.recordSandbox("zeroG");
      };
      document.getElementById("sbRestSlider").oninput = e => {
        M_STATE.restitusi = parseFloat(e.target.value);
        document.getElementById("sbRestVal").textContent = M_STATE.restitusi.toFixed(2);
      };
      document.getElementById("sbChkTrail").onchange = e => { M_STATE.showTrail = e.target.checked; };
      document.getElementById("sbChkVec").onchange = e => { M_STATE.showVec = e.target.checked; };
      document.getElementById("sbChkAir").onchange = e => { M_STATE.dragUdara = e.target.checked; };
      sideCtrl.querySelectorAll("[data-g]").forEach(b => {
        b.onclick = () => {
          M_STATE.g = parseFloat(b.dataset.g);
          syncMekanikaControls();
          if (M_STATE.g === 0 && window.PrincipiaBadges) window.PrincipiaBadges.recordSandbox("zeroG");
        };
      });
      sideCtrl.querySelectorAll("[data-mp]").forEach(b => {
        b.onclick = () => {
          if (b.dataset.lock && !isUnlocked(b.dataset.lock)) { notifyLocked(b.dataset.lock); return; }
          seedMekanikaPreset(b.dataset.mp);
        };
      });
    } else if (activeLab === "optik") {
      const tools = [
        { id: "drag", label: "Geser & Pilih", icon: SVG.move },
        { id: "mirror", label: "Cermin Datar", icon: SVG.mirror },
        { id: "lensC", label: "Lensa Cembung", icon: SVG.lensC },
        { id: "lensD", label: "Lensa Cekung", icon: SVG.lensD },
        { id: "prism", label: "Prisma", icon: SVG.prism, lockKey: "prism" },
        { id: "wall", label: "Penghalang", icon: SVG.block },
        { id: "sensor", label: "Sensor Target", icon: SVG.target },
        { id: "erase", label: "Hapus", icon: SVG.erase }
      ];
      renderToolButtons(toolsBar, tools, O_STATE.tool, t => { O_STATE.tool = t; });
      if (hint) hint.textContent = "Geser laser, cermin, lensa, atau prisma lalu putar sudutnya dengan slider di bawah untuk memantulkan sinar ke Sensor Target.";

      const oPresets = [
        { id: "periskop", attr: "data-op", label: "Periskop" },
        { id: "lensa", attr: "data-op", label: "Fokus Lensa" },
        { id: "labirin", attr: "data-op", label: "Labirin Cermin" },
        { id: "prisma", attr: "data-op", label: "Dispersi Prisma", lockKey: "presetPrisma" }
      ];

      sideCtrl.innerHTML = `
        <div class="sb-ctrl-group">
          <label class="sb-slider-label"><span>Sudut Objek Terpilih</span><strong id="sbOptikAngleVal">0°</strong></label>
          <input type="range" id="sbOptikAngle" min="-180" max="180" step="1" value="0">
        </div>
        <div class="sb-ctrl-group sb-check-row">
          <label><input type="checkbox" id="sbChkMulti" ${O_STATE.laser.multi ? "checked" : ""}> Mode 3 Berkas Sinar Sejajar</label>
        </div>
        <div class="sb-ctrl-group">
          <span class="sb-sublabel">Warna Spektrum Laser:</span>
          <div class="sb-preset-row">
            <button type="button" class="tombol-kecil" data-lc="#ef4444">Merah</button>
            <button type="button" class="tombol-kecil" data-lc="#22c55e">Hijau</button>
            <button type="button" class="tombol-kecil" data-lc="#38bdf8">Biru</button>
          </div>
        </div>
        <div class="sb-ctrl-group">
          <span class="sb-sublabel">Skenario Cepat &amp; Eksklusif:</span>
          <div class="sb-preset-row">${renderPresetButtons(oPresets)}</div>
        </div>
      `;

      syncOptikControls();
      document.getElementById("sbOptikAngle").oninput = e => {
        const deg = parseFloat(e.target.value);
        document.getElementById("sbOptikAngleVal").textContent = deg + "°";
        const rad = (deg * Math.PI) / 180;
        if (O_STATE.selectedId === "laser") {
          O_STATE.laser.angle = rad;
        } else {
          const it = O_STATE.items.find(x => x.id === O_STATE.selectedId);
          if (it) it.angle = rad;
        }
      };
      document.getElementById("sbChkMulti").onchange = e => { O_STATE.laser.multi = e.target.checked; };
      sideCtrl.querySelectorAll("[data-lc]").forEach(b => {
        b.onclick = () => { O_STATE.laser.color = b.dataset.lc; };
      });
      sideCtrl.querySelectorAll("[data-op]").forEach(b => {
        b.onclick = () => {
          if (b.dataset.lock && !isUnlocked(b.dataset.lock)) { notifyLocked(b.dataset.lock); return; }
          seedOptikPreset(b.dataset.op);
        };
      });
    } else if (activeLab === "listrik") {
      const tools = [
        { id: "wire", label: "Kabel", icon: SVG.wire },
        { id: "battery", label: "Baterai 9V", icon: SVG.battery },
        { id: "battery24", label: "Baterai 24V", icon: SVG.battery, lockKey: "battery24" },
        { id: "bulb", label: "Lampu LED", icon: SVG.bulb },
        { id: "fan", label: "Kipas DC", icon: SVG.fan },
        { id: "buzzer", label: "Bel Listrik", icon: SVG.buzzer },
        { id: "resistor", label: "Resistor 100Ω", icon: SVG.resistor },
        { id: "fuse", label: "Sekring 1.5A", icon: SVG.fuse },
        { id: "switch", label: "Saklar", icon: SVG.sw },
        { id: "erase", label: "Hapus", icon: SVG.erase }
      ];
      renderToolButtons(toolsBar, tools, C_STATE.tool, t => { C_STATE.tool = t; });
      if (hint) hint.textContent = "Pilih komponen lalu ketuk garis putus-putus antar dua titik untuk memasangnya. Ketuk saklar untuk buka/tutup arus atau sekring putus untuk menggantinya!";

      const cPresets = [
        { id: "seri", attr: "data-cp", label: "Rangkaian Seri" },
        { id: "paralel", attr: "data-cp", label: "Rangkaian Paralel" },
        { id: "wheatstone", attr: "data-cp", label: "Jembatan 24V", lockKey: "presetWheatstone" }
      ];

      sideCtrl.innerHTML = `
        <div class="sb-ctrl-group">
          <span class="sb-sublabel">Skenario Rangkaian &amp; Eksklusif:</span>
          <div class="sb-preset-row">
            ${renderPresetButtons(cPresets)}
            <button type="button" class="tombol-kecil" id="sbClearCircuit">Kosongkan Papan</button>
          </div>
        </div>
        <div class="sb-ctrl-group">
          <div class="sb-legend-box">
            <strong>Panduan Solver DC Real-Time:</strong>
            <p>Aplikasi menghitung tegangan simpul dan arus tiap cabang berdasarkan Hukum Kirchhoff I &amp; II secara langsung. Coba variasi beban Lampu LED (60Ω), Kipas DC (40Ω), Bel Listrik (80Ω), atau pengaman Sekring 1.5A.</p>
          </div>
        </div>
      `;

      sideCtrl.querySelectorAll("[data-cp]").forEach(b => {
        b.onclick = () => {
          if (b.dataset.lock && !isUnlocked(b.dataset.lock)) { notifyLocked(b.dataset.lock); return; }
          seedListrikPreset(b.dataset.cp);
        };
      });
      document.getElementById("sbClearCircuit").onclick = () => {
        C_STATE.edges.clear();
        C_STATE.selectedNode = null;
        solveCircuit();
      };
    } else if (activeLab === "gelombang") {
      const tools = [
        { id: "drag", label: "Geser Objek", icon: SVG.move },
        { id: "source", label: "Sumber Riak", icon: SVG.wave },
        { id: "dualSource", label: "Sumber Koheren 2×", icon: SVG.dualWave, lockKey: "dualSource" },
        { id: "wall", label: "Dinding Penghalang", icon: SVG.block },
        { id: "detector", label: "Detektor", icon: SVG.target },
        { id: "erase", label: "Hapus", icon: SVG.erase }
      ];
      renderToolButtons(toolsBar, tools, W_STATE.tool, t => { W_STATE.tool = t; });
      if (hint) hint.textContent = "Ketuk kanvas untuk menaruh sumber riak gelombang, penghalang, atau detektor; geser posisinya untuk mengamati pola interferensi (λ = v / f).";

      const wPresets = [
        { id: "koheren", attr: "data-wp", label: "2 Sumber Koheren" },
        { id: "tunggal", attr: "data-wp", label: "Bayangan Dinding" },
        { id: "celah", attr: "data-wp", label: "Celah Ganda Young", lockKey: "presetCelah" }
      ];

      sideCtrl.innerHTML = `
        <div class="sb-ctrl-group">
          <div class="sb-btn-row">
            <button type="button" class="tombol utama" id="sbWavePlay"></button>
            <button type="button" class="tombol" id="sbWaveReset">${SVG.reset} <span>Reset</span></button>
          </div>
        </div>
        <div class="sb-ctrl-group">
          <label class="sb-slider-label"><span>Frekuensi (f)</span><strong id="sbWaveFreqVal">${W_STATE.freq.toFixed(1)} Hz</strong></label>
          <input type="range" id="sbWaveFreq" min="0.6" max="4.0" step="0.1" value="${W_STATE.freq}">
        </div>
        <div class="sb-ctrl-group">
          <label class="sb-slider-label"><span>Cepat Rambat (v)</span><strong id="sbWaveSpeedVal">${W_STATE.speed.toFixed(0)} px/s</strong></label>
          <input type="range" id="sbWaveSpeed" min="40" max="170" step="2" value="${W_STATE.speed}">
        </div>
        <div class="sb-ctrl-group">
          <span class="sb-sublabel">Skenario Cepat &amp; Eksklusif:</span>
          <div class="sb-preset-row">${renderPresetButtons(wPresets)}</div>
        </div>
      `;

      syncGelombangControls();
      document.getElementById("sbWavePlay").onclick = () => { W_STATE.running = !W_STATE.running; syncGelombangControls(); };
      document.getElementById("sbWaveReset").onclick = () => seedGelombangPreset("koheren");
      document.getElementById("sbWaveFreq").oninput = e => {
        W_STATE.freq = parseFloat(e.target.value);
        document.getElementById("sbWaveFreqVal").textContent = W_STATE.freq.toFixed(1) + " Hz";
      };
      document.getElementById("sbWaveSpeed").oninput = e => {
        W_STATE.speed = parseFloat(e.target.value);
        document.getElementById("sbWaveSpeedVal").textContent = W_STATE.speed.toFixed(0) + " px/s";
      };
      sideCtrl.querySelectorAll("[data-wp]").forEach(b => {
        b.onclick = () => {
          if (b.dataset.lock && !isUnlocked(b.dataset.lock)) { notifyLocked(b.dataset.lock); return; }
          seedGelombangPreset(b.dataset.wp);
        };
      });
    } else if (activeLab === "partikel") {
      const tools = [
        { id: "drag", label: "Geser & Bidik", icon: SVG.move },
        { id: "pos", label: "Muatan +q", icon: SVG.chargePos },
        { id: "neg", label: "Muatan −q", icon: SVG.chargeNeg },
        { id: "mag", label: "Medan Magnet B", icon: SVG.magnet },
        { id: "magPro", label: "Magnet 2×", icon: SVG.magnet, lockKey: "magPro" },
        { id: "wall", label: "Penghalang", icon: SVG.block },
        { id: "detector", label: "Detektor", icon: SVG.target },
        { id: "erase", label: "Hapus", icon: SVG.erase }
      ];
      renderToolButtons(toolsBar, tools, P_STATE.tool, t => { P_STATE.tool = t; });
      if (hint) hint.textContent = "Tambahkan muatan +q/−q atau zona magnet B, lalu tarik di depan meriam untuk membidik! Arahkan partikel ke Detektor Portal kuning.";

      const pPresets = [
        { id: "siklotron", attr: "data-pp", label: "Belokan Siklotron" },
        { id: "dipol", attr: "data-pp", label: "Slalom Dipol E" },
        { id: "thomson", attr: "data-pp", label: "Eksperimen Thomson", lockKey: "presetThomson" }
      ];

      sideCtrl.innerHTML = `
        <div class="sb-ctrl-group">
          <div class="sb-btn-row">
            <button type="button" class="tombol utama" id="sbPartPlay"></button>
            <button type="button" class="tombol" id="sbPartBurst">${SVG.shoot} <span>Tembak 5×</span></button>
            <button type="button" class="tombol" id="sbPartReset">${SVG.reset} <span>Reset</span></button>
          </div>
        </div>
        <div class="sb-ctrl-group">
          <span class="sb-sublabel">Jenis Partikel:</span>
          <div class="sb-preset-row">
            <button type="button" class="tombol-kecil ${P_STATE.species === "electron" ? "aktif" : ""}" data-psp="electron">Elektron (e⁻)</button>
            <button type="button" class="tombol-kecil ${P_STATE.species === "proton" ? "aktif" : ""}" data-psp="proton">Proton (p⁺)</button>
            <button type="button" class="tombol-kecil ${P_STATE.species === "alpha" ? "aktif" : ""}" data-psp="alpha">Alfa (α²⁺)</button>
          </div>
        </div>
        <div class="sb-ctrl-group">
          <label class="sb-slider-label"><span>Kelajuan Tembak (v₀)</span><strong id="sbPartV0Val">${P_STATE.v0} px/s</strong></label>
          <input type="range" id="sbPartV0" min="110" max="360" step="10" value="${P_STATE.v0}">
          <label class="sb-slider-label" style="margin-top:6px;"><span>Kuat Medan Magnet (B)</span><strong id="sbPartBVal">${P_STATE.BStrength.toFixed(2)} T</strong></label>
          <input type="range" id="sbPartB" min="0.2" max="2.8" step="0.05" value="${P_STATE.BStrength}">
          <label class="sb-slider-label" style="margin-top:6px;"><span>Sudut Meriam (θ)</span><strong id="sbPartAngleVal">0°</strong></label>
          <input type="range" id="sbPartAngle" min="-85" max="85" step="1" value="0">
          <button type="button" class="tombol-kecil" id="sbPartPol" style="margin-top:4px;"></button>
        </div>
        <div class="sb-ctrl-group sb-check-row">
          <label><input type="checkbox" id="sbPartAuto" ${P_STATE.autoFire ? "checked" : ""}> Tembakan Otomatis Kontinu</label>
          <label><input type="checkbox" id="sbPartField" ${P_STATE.showField ? "checked" : ""}> Vektor Medan Listrik E</label>
          <label><input type="checkbox" id="sbPartTrail" ${P_STATE.showTrail ? "checked" : ""}> Jejak Orbit Neon</label>
        </div>
        <div class="sb-ctrl-group">
          <span class="sb-sublabel">Skenario Cepat &amp; Eksklusif:</span>
          <div class="sb-preset-row">${renderPresetButtons(pPresets)}</div>
        </div>
      `;

      syncPartikelControls();
      document.getElementById("sbPartPlay").onclick = () => { P_STATE.running = !P_STATE.running; syncPartikelControls(); };
      document.getElementById("sbPartBurst").onclick = () => {
        [-0.08, -0.04, 0, 0.04, 0.08].forEach(j => spawnParticle(j));
        if (window.PrincipiaBadges) window.PrincipiaBadges.recordSandbox("eksperimen");
      };
      document.getElementById("sbPartReset").onclick = () => seedPartikelPreset("siklotron");
      document.getElementById("sbPartPol").onclick = () => {
        P_STATE.BDir = P_STATE.BDir > 0 ? -1 : 1;
        syncPartikelControls();
      };
      sideCtrl.querySelectorAll("[data-psp]").forEach(b => {
        b.onclick = () => {
          P_STATE.species = b.dataset.psp;
          P_STATE.particles = [];
          spawnParticle();
          syncPartikelControls();
        };
      });
      document.getElementById("sbPartV0").oninput = e => {
        P_STATE.v0 = parseFloat(e.target.value);
        document.getElementById("sbPartV0Val").textContent = P_STATE.v0 + " px/s";
      };
      document.getElementById("sbPartB").oninput = e => {
        P_STATE.BStrength = parseFloat(e.target.value);
        document.getElementById("sbPartBVal").textContent = P_STATE.BStrength.toFixed(2) + " T";
      };
      document.getElementById("sbPartAngle").oninput = e => {
        const deg = parseFloat(e.target.value);
        P_STATE.emitter.angle = (deg * Math.PI) / 180;
        document.getElementById("sbPartAngleVal").textContent = deg + "°";
      };
      document.getElementById("sbPartAuto").onchange = e => { P_STATE.autoFire = e.target.checked; };
      document.getElementById("sbPartField").onchange = e => { P_STATE.showField = e.target.checked; };
      document.getElementById("sbPartTrail").onchange = e => { P_STATE.showTrail = e.target.checked; };
      sideCtrl.querySelectorAll("[data-pp]").forEach(b => {
        b.onclick = () => {
          if (b.dataset.lock && !isUnlocked(b.dataset.lock)) { notifyLocked(b.dataset.lock); return; }
          seedPartikelPreset(b.dataset.pp);
        };
      });
    } else if (activeLab === "termo") {
      const tools = [
        { id: "drag", label: "Tarik Piston", icon: SVG.move },
        { id: "flame", label: "Pemanas +Q", icon: SVG.flame },
        { id: "flamePro", label: "Api Plasma 2×", icon: SVG.flame, lockKey: "flamePro" },
        { id: "ice", label: "Pendingin −Q", icon: SVG.ice },
        { id: "weight", label: "Beban +5 kg", icon: SVG.weight },
        { id: "pump", label: "Pompa +Gas", icon: SVG.pump },
        { id: "valve", label: "Katup −Gas", icon: SVG.erase },
        { id: "erase", label: "Netralkan", icon: SVG.reset }
      ];
      renderToolButtons(toolsBar, tools, T_STATE.tool, t => {
        T_STATE.tool = t;
        // Alat instan langsung bereaksi saat diklik jika sesuai
        if (t === "pump") { syncTermoMolecules(Math.min(130, T_STATE.molecules.length + 12)); }
        else if (t === "valve") { syncTermoMolecules(Math.max(20, T_STATE.molecules.length - 12)); }
        else if (t === "flame") { T_STATE.carnotAuto = false; T_STATE.heater = T_STATE.heater === 1 ? 0 : 1; syncTermoControls(); }
        else if (t === "flamePro") { T_STATE.carnotAuto = false; T_STATE.heater = T_STATE.heater === 2 ? 0 : 2; syncTermoControls(); }
        else if (t === "ice") { T_STATE.carnotAuto = false; T_STATE.heater = T_STATE.heater === -1 ? 0 : -1; syncTermoControls(); }
        else if (t === "weight") { T_STATE.carnotAuto = false; T_STATE.weights = (T_STATE.weights + 1) % 5; syncTermoControls(); }
        else if (t === "erase") { T_STATE.weights = 0; T_STATE.heater = 0; T_STATE.carnotAuto = false; syncTermoControls(); }
      });
      if (hint) hint.textContent = "Tarik piston naik-turun untuk kompresi/ekspansi adiabatik, nyalakan pemanas/pendingin, atau tambahkan beban dan amati lintasan kurva pada Diagram P–V!";

      const tPresets = [
        { id: "isobarik", attr: "data-tp", label: "Pemuaian Isobarik" },
        { id: "adiabatik", attr: "data-tp", label: "Kompresi Beban" },
        { id: "carnot", attr: "data-tp", label: "Siklus Mesin Kalor", lockKey: "presetCarnot" }
      ];

      sideCtrl.innerHTML = `
        <div class="sb-ctrl-group">
          <div class="sb-btn-row">
            <button type="button" class="tombol utama" id="sbTermoPlay"></button>
            <button type="button" class="tombol" id="sbTermoClearPV">Hapus P–V</button>
            <button type="button" class="tombol" id="sbTermoReset">${SVG.reset} <span>Reset</span></button>
          </div>
        </div>
        <div class="sb-ctrl-group">
          <span class="sb-sublabel">Sumber Termal Silinder:</span>
          <div class="sb-preset-row">
            <button type="button" class="tombol-kecil ${T_STATE.heater === -1 ? "aktif" : ""}" data-th="-1">Es (−Q)</button>
            <button type="button" class="tombol-kecil ${T_STATE.heater === 0 ? "aktif" : ""}" data-th="0">Terisolasi</button>
            <button type="button" class="tombol-kecil ${T_STATE.heater === 1 ? "aktif" : ""}" data-th="1">Api (+Q)</button>
          </div>
        </div>
        <div class="sb-ctrl-group">
          <label class="sb-slider-label"><span>Suhu Gas (T)</span><strong id="sbTermoTVal">${Math.round(T_STATE.tempK)} K</strong></label>
          <input type="range" id="sbTermoT" min="90" max="1200" step="10" value="${Math.round(T_STATE.tempK)}">
          <label class="sb-slider-label" style="margin-top:6px;"><span>Beban di Atas Piston</span><strong id="sbTermoWVal">${T_STATE.weights * 5} kg</strong></label>
          <input type="range" id="sbTermoW" min="0" max="4" step="1" value="${T_STATE.weights}">
        </div>
        <div class="sb-ctrl-group sb-check-row">
          <label><input type="checkbox" id="sbTermoLock" ${T_STATE.lockVolume ? "checked" : ""}> Kunci Volume Tetap (Isokhorik)</label>
          <label><input type="checkbox" id="sbTermoTrail" ${T_STATE.showTrail ? "checked" : ""}> Jejak Kecepatan Molekul</label>
        </div>
        <div class="sb-ctrl-group">
          <span class="sb-sublabel">Skenario Cepat &amp; Eksklusif:</span>
          <div class="sb-preset-row">${renderPresetButtons(tPresets)}</div>
        </div>
      `;

      syncTermoControls();
      document.getElementById("sbTermoPlay").onclick = () => { T_STATE.running = !T_STATE.running; syncTermoControls(); };
      document.getElementById("sbTermoClearPV").onclick = () => { T_STATE.pvHistory = []; };
      document.getElementById("sbTermoReset").onclick = () => seedTermoPreset("isobarik");
      sideCtrl.querySelectorAll("[data-th]").forEach(b => {
        b.onclick = () => {
          T_STATE.carnotAuto = false;
          T_STATE.heater = Number(b.dataset.th);
          syncTermoControls();
          if (window.PrincipiaBadges) window.PrincipiaBadges.recordSandbox("eksperimen");
        };
      });
      document.getElementById("sbTermoT").oninput = e => {
        T_STATE.carnotAuto = false;
        T_STATE.tempK = parseFloat(e.target.value);
        document.getElementById("sbTermoTVal").textContent = Math.round(T_STATE.tempK) + " K";
      };
      document.getElementById("sbTermoW").oninput = e => {
        T_STATE.carnotAuto = false;
        T_STATE.weights = parseInt(e.target.value, 10) || 0;
        document.getElementById("sbTermoWVal").textContent = (T_STATE.weights * 5) + " kg";
      };
      document.getElementById("sbTermoLock").onchange = e => { T_STATE.lockVolume = e.target.checked; };
      document.getElementById("sbTermoTrail").onchange = e => { T_STATE.showTrail = e.target.checked; };
      sideCtrl.querySelectorAll("[data-tp]").forEach(b => {
        b.onclick = () => {
          if (b.dataset.lock && !isUnlocked(b.dataset.lock)) { notifyLocked(b.dataset.lock); return; }
          seedTermoPreset(b.dataset.tp);
        };
      });
    }
  }

  function mount() {
    const box = document.getElementById("sandbox");
    if (!box) return;

    if (!mounted) {
      box.innerHTML = `
        <div class="panel sb-header-panel">
          <div class="sb-header-top">
            <div>
              <span class="mindmap-badge">Mode Eksperimen Bebas</span>
              <h2 style="margin:4px 0 4px;">Laboratorium Sandbox Fisika</h2>
              <p class="lt-sub" style="margin:0;">Uji hukum fisika secara bebas di kanvas interaktif — sentuh, tarik, dan rangkai langsung di HP maupun Desktop.</p>
            </div>
          </div>
          <div class="sb-tabs" id="sbLabTabs" role="tablist">
            <button type="button" class="subbab-btn aktif" data-lab="mekanika">Mekanika &amp; Proyektil</button>
            <button type="button" class="subbab-btn" data-lab="optik">Optik &amp; Laser</button>
            <button type="button" class="subbab-btn" data-lab="listrik">Rangkaian Listrik</button>
            <button type="button" class="subbab-btn" data-lab="gelombang">Gelombang &amp; Riak</button>
            <button type="button" class="subbab-btn" data-lab="partikel">Partikel &amp; Magnet</button>
            <button type="button" class="subbab-btn" data-lab="termo">Termodinamika &amp; Gas</button>
          </div>
        </div>

        <div class="panel sb-tools-panel">
          <div class="sb-tools-bar" id="sbToolsBar"></div>
          <p class="sb-hint-text" id="sbHintText"></p>
        </div>

        <div class="sb-workspace">
          <div class="panel sb-canvas-panel">
            <canvas id="sbCanvas" role="img" aria-label="Kanvas eksperimen Mode Sandbox Fisika"></canvas>
            <div class="sb-hud-bar" id="sbHudInfo">Siap bereksperimen</div>
          </div>
          <div class="panel sb-ctrl-panel" id="sbSideCtrl"></div>
        </div>
      `;

      canvas = document.getElementById("sbCanvas");
      canvas.addEventListener("pointerdown", onPointerDown);
      canvas.addEventListener("pointermove", onPointerMove);
      canvas.addEventListener("pointerup", onPointerUp);
      canvas.addEventListener("pointercancel", onPointerUp);

      document.getElementById("sbLabTabs").addEventListener("click", e => {
        const btn = e.target.closest("[data-lab]");
        if (!btn) return;
        activeLab = btn.dataset.lab;
        document.querySelectorAll("#sbLabTabs .subbab-btn").forEach(x => x.classList.toggle("aktif", x.dataset.lab === activeLab));
        resizeCanvas();
        if (activeLab === "mekanika" && !M_STATE.balls.length && !M_STATE.targets.length) seedMekanikaPreset("ketapel");
        if (activeLab === "optik" && !O_STATE.items.length) seedOptikPreset("periskop");
        if (activeLab === "listrik" && C_STATE.edges.size === 0) seedListrikPreset("seri");
        if (activeLab === "gelombang" && !W_STATE.sources.length) seedGelombangPreset("koheren");
        if (activeLab === "partikel" && !P_STATE.detectors.length) seedPartikelPreset("siklotron");
        if (activeLab === "termo" && !T_STATE.molecules.length) seedTermoPreset("isobarik");
        renderControlsPanel();
      });

      mounted = true;
      setTimeout(() => {
        resizeCanvas();
        seedMekanikaPreset("ketapel");
        seedOptikPreset("periskop");
        seedListrikPreset("seri");
        seedGelombangPreset("koheren");
        seedPartikelPreset("siklotron");
        seedTermoPreset("isobarik");
        renderControlsPanel();
      }, 20);
    } else {
      setTimeout(() => {
        resizeCanvas();
        renderControlsPanel();
      }, 20);
    }

    if (!rafId) {
      lastTs = 0;
      rafId = requestAnimationFrame(loop);
    }
  }

  function unmount() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  window.PrincipiaSandbox = {
    mount,
    unmount,
    resizeCanvas,
    refreshControls: renderControlsPanel
  };
})();
