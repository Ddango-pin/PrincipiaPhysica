/**
 * Principia Physica - Input Angka Custom pada Setiap Parameter
 * Memungkinkan pengguna mengetik nilai angka secara langsung (custom)
 * selain menggeser slider, tersinkronisasi 2 arah untuk seluruh bab dan Mode Sandbox,
 * lengkap dengan batas aman fisis agar perhitungan tidak terlalu besar.
 */
(() => {
  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function extractUnit(txt) {
    if (!txt) return "";
    // Ambil bagian satuan setelah angka awal (mis. "5,0 m/s" -> "m/s", "37 °" -> "°", "10 buah" -> "buah")
    const cleaned = String(txt).trim();
    const m = cleaned.match(/^[+-]?\d+(?:[.,]\d+)?\s*(.*)$/);
    return m ? (m[1] || "").trim() : "";
  }

  const SANDBOX_BOUNDS = {
    sbGravSlider: { min: 0, max: 50 },
    sbRestSlider: { min: 0, max: 1 },
    sbOptikAngle: { min: -180, max: 180 },
    sbWaveFreq: { min: 0.2, max: 8 },
    sbWaveSpeed: { min: 15, max: 250 },
    sbPartV0: { min: 30, max: 600 },
    sbPartB: { min: 0, max: 6 },
    sbPartAngle: { min: -85, max: 85 },
    sbTermoT: { min: 30, max: 2000 },
    sbTermoW: { min: 0, max: 4 }
  };

  function computeSafeBounds(rangeEl, labelText, unitText, origMin, origMax, origStep, isDiscrete) {
    if (isDiscrete) {
      return { min: origMin, max: origMax };
    }

    const id = rangeEl.id || "";
    if (SANDBOX_BOUNDS[id]) {
      return SANDBOX_BOUNDS[id];
    }

    const lbl = (labelText || "").toLowerCase();
    const unit = (unitText || "").toLowerCase();

    // Domain fisis khusus dengan batas ketat
    if (lbl.includes("restitusi") || lbl.includes("elastisitas")) {
      return { min: 0, max: 1 };
    }
    if (lbl.includes("gesek") || id.endsWith("_mu")) {
      return { min: 0, max: 1.5 };
    }
    if (lbl.includes("% panjang") || lbl.includes("posisi panjat")) {
      return { min: 0.05, max: 1 };
    }
    if (lbl.includes("geometri") || lbl.includes("koefisien inersia")) {
      return { min: 0.2, max: 1 };
    }
    if (unit === "°" || lbl.includes("sudut") || lbl.includes("kemiringan")) {
      if (origMin < 0) return { min: origMin, max: origMax };
      if (origMax <= 90) {
        return origMin > 0 && origMax < 90 ? { min: 1, max: 89 } : { min: 0, max: 90 };
      }
      return { min: 0, max: Math.min(360, origMax) };
    }
    if (unit === "jam") {
      return { min: 0.1, max: 24 };
    }
    if (unit === "k") {
      return {
        min: Math.max(10, Math.round(origMin * 0.25)),
        max: Math.min(2500, Math.round(origMax * 2.5))
      };
    }
    if (unit === "°c") {
      return {
        min: Math.max(-50, origMin - 30),
        max: Math.min(500, Math.max(200, Math.round(origMax * 3)))
      };
    }
    if (unit === "nm") {
      return { min: 200, max: 1200 };
    }
    if (unit === "kg/m³") {
      return {
        min: Math.max(50, Math.round(origMin * 0.2)),
        max: 25000
      };
    }
    if (id === "o_f") {
      return { min: -120, max: 120 };
    }
    if (id === "o_s" || id === "o_sn" || id === "o_f_alat") {
      return { min: 1, max: 200 };
    }
    if (unit === "v") {
      return {
        min: origMin > 0 ? Math.max(0.5, round2(origMin * 0.2)) : 0,
        max: Math.min(500, round2(origMax * 3))
      };
    }

    // Batas umum aman: maks 3x nilai atas slider (menghindari angka kelewat besar)
    let safeMax = round2(origMax * 3);
    if (origMin >= 0 && origMax <= 1.2) {
      safeMax = Math.min(safeMax, 2);
    }

    let safeMin;
    if (origMin < 0 && origMax === -origMin) {
      safeMin = -safeMax;
    } else if (origMin < 0) {
      safeMin = round2(origMin * 3);
    } else if (origMin === 0) {
      safeMin = 0;
    } else {
      safeMin = round2(Math.max(origMin >= 1 ? 0.2 : 0.01, origMin * 0.2));
    }

    return { min: safeMin, max: safeMax };
  }

  function enhanceRangeInput(rangeEl) {
    if (!rangeEl || rangeEl.dataset.customNumInit) return;
    rangeEl.dataset.customNumInit = "1";

    const origMin = rangeEl.min !== "" ? parseFloat(rangeEl.min) : 0;
    const origMax = rangeEl.max !== "" ? parseFloat(rangeEl.max) : 100;
    const origStep = rangeEl.step && rangeEl.step !== "any" ? parseFloat(rangeEl.step) : 1;
    rangeEl.dataset.origMin = String(origMin);
    rangeEl.dataset.origMax = String(origMax);

    const isDiscrete = origStep >= 1 && (origMax - origMin) <= 5 && Number.isInteger(origMin) && Number.isInteger(origMax);

    const headerRow = rangeEl.previousElementSibling;
    const displayEl = headerRow && headerRow.lastElementChild && headerRow.lastElementChild !== headerRow.firstElementChild
      ? headerRow.lastElementChild
      : null;

    const wrap = document.createElement("span");
    wrap.className = "param-num-wrap";

    const numInput = document.createElement("input");
    numInput.type = "number";
    numInput.className = "param-num-input";
    numInput.step = "any";
    numInput.inputMode = "decimal";
    numInput.value = rangeEl.value;

    const lblEl = headerRow ? (headerRow.querySelector("label") || headerRow.firstElementChild) : null;
    const labelText = lblEl ? lblEl.textContent.trim() : "Nilai parameter";
    let unitText = displayEl ? extractUnit(displayEl.textContent) : "";

    let bounds = computeSafeBounds(rangeEl, labelText, unitText, origMin, origMax, origStep, isDiscrete);
    const applyBoundAttrs = () => {
      numInput.min = String(bounds.min);
      numInput.max = String(bounds.max);
      numInput.title = `Batas aman: ${bounds.min} – ${bounds.max}${unitText ? " " + unitText : ""}`;
      numInput.setAttribute("aria-label", `${labelText} (${bounds.min}–${bounds.max}${unitText ? " " + unitText : ""})`);
    };
    applyBoundAttrs();

    const unitSpan = document.createElement("span");
    unitSpan.className = "param-num-unit";
    if (unitText) {
      unitSpan.textContent = unitText;
    } else {
      unitSpan.hidden = true;
    }

    wrap.appendChild(numInput);
    wrap.appendChild(unitSpan);
    wrap.addEventListener("click", (e) => e.stopPropagation());

    if (displayEl && headerRow) {
      displayEl.classList.add("param-val-hidden");
      headerRow.insertBefore(wrap, displayEl);

      // Pantau update text dari kode bab (mis. saat Reset atau hitungDanGambar)
      const mo = new MutationObserver(() => {
        if (!unitText) {
          const u = extractUnit(displayEl.textContent);
          if (u) {
            unitText = u;
            unitSpan.textContent = u;
            unitSpan.hidden = false;
            bounds = computeSafeBounds(rangeEl, labelText, unitText, origMin, origMax, origStep, isDiscrete);
            applyBoundAttrs();
          }
        }
        if (document.activeElement !== numInput && numInput.value !== rangeEl.value) {
          numInput.value = rangeEl.value;
        }
      });
      mo.observe(displayEl, { childList: true, characterData: true, subtree: true });
    } else {
      rangeEl.parentNode.insertBefore(wrap, rangeEl);
    }

    let clampTimer = 0;
    function flashClamped() {
      wrap.classList.add("param-num-clamped");
      clearTimeout(clampTimer);
      clampTimer = setTimeout(() => wrap.classList.remove("param-num-clamped"), 850);
    }

    function applyTypedValue(val, finalize) {
      if (Number.isNaN(val) || !Number.isFinite(val)) return;

      let clamped = false;
      if (isDiscrete) {
        if (origMin === -1 && origMax === 1 && origStep === 2) {
          const snapped = val < 0 ? -1 : 1;
          if (val !== snapped) clamped = true;
          val = snapped;
        } else {
          const bounded = Math.round(Math.max(bounds.min, Math.min(bounds.max, val)));
          if (val > bounds.max || val < bounds.min) {
            clamped = true;
            if (!finalize && val >= 0 && val < bounds.min) return;
          }
          val = bounded;
        }
        if (finalize || clamped) numInput.value = String(val);
      } else {
        const hardMin = bounds.min;
        const hardMax = bounds.max;

        if (val > hardMax) {
          val = hardMax;
          clamped = true;
          numInput.value = String(val);
        } else if (val < hardMin) {
          // Jika finalize (Enter/blur/change) atau negatif di luar batas bawah, langsung paksa ke batas minimum
          if (finalize || (hardMin <= 0 && val < hardMin)) {
            val = hardMin;
            clamped = true;
            numInput.value = String(val);
          } else {
            // Pengguna mungkin sedang mengetik awal angka positif lebih besar (mis. mengetik "5" sebelum "50")
            return;
          }
        } else if (finalize) {
          numInput.value = String(val);
        }

        if (val > parseFloat(rangeEl.max)) rangeEl.max = String(val);
        if (val < parseFloat(rangeEl.min)) rangeEl.min = String(val);
        rangeEl.step = "any";
      }

      if (clamped) flashClamped();

      rangeEl.value = String(val);
      rangeEl.dispatchEvent(new Event("input", { bubbles: true }));
    }

    numInput.addEventListener("input", () => {
      const raw = numInput.value.trim();
      if (raw === "" || raw === "-" || raw === ".") return;
      const val = parseFloat(raw);
      applyTypedValue(val, false);
    });

    function finalizeFromInput() {
      const raw = numInput.value.trim();
      const val = parseFloat(raw);
      if (raw === "" || Number.isNaN(val)) {
        numInput.value = rangeEl.value;
      } else {
        applyTypedValue(val, true);
      }
    }

    numInput.addEventListener("change", finalizeFromInput);
    numInput.addEventListener("blur", finalizeFromInput);
    numInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        finalizeFromInput();
        numInput.select();
      }
    });

    // Slider -> ketik box (saat digeser user)
    rangeEl.addEventListener("input", () => {
      if (document.activeElement !== numInput) {
        numInput.value = rangeEl.value;
      }
    });

    rangeEl.addEventListener("change", () => {
      if (document.activeElement !== numInput) {
        numInput.value = rangeEl.value;
      }
    });
  }

  function scanAllRanges(root = document) {
    root.querySelectorAll('input[type="range"]').forEach(enhanceRangeInput);
  }

  function init() {
    scanAllRanges();
    const obs = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === "childList" && m.addedNodes.length) {
          m.addedNodes.forEach(node => {
            if (node.nodeType === 1) {
              if (node.matches && node.matches('input[type="range"]')) {
                enhanceRangeInput(node);
              } else if (node.querySelectorAll) {
                scanAllRanges(node);
              }
            }
          });
        }
      }
    });
    obs.observe(document.body, { childList: true, subtree: true });

    // Sinkronkan ulang jika slider.value diubah secara programatis lewat tombol reset / preset
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      setTimeout(() => {
        document.querySelectorAll('input[type="range"]').forEach(r => {
          const origMin = parseFloat(r.dataset.origMin);
          const origMax = parseFloat(r.dataset.origMax);
          const curVal = parseFloat(r.value);
          if (!Number.isNaN(origMin) && !Number.isNaN(origMax) && !Number.isNaN(curVal)) {
            if (curVal >= origMin && curVal <= origMax) {
              r.min = String(origMin);
              r.max = String(origMax);
            }
          }
          const wrap = r.previousElementSibling && r.previousElementSibling.querySelector(".param-num-input");
          if (wrap && document.activeElement !== wrap && wrap.value !== r.value) {
            wrap.value = r.value;
          }
        });
      }, 30);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
