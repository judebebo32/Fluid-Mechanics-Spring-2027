/* Shared helpers for the ENGR 233 lab digital twins. No dependencies. */
(function () {
  const LT = (window.LT = {});
  LT.g = 9.81;
  const $ = (s, r) => (r || document).querySelector(s);
  LT.$ = $;
  LT.$$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  /* ---------- seeded noise (use ?seed=123 for repeatable runs) ---------- */
  LT.rng = function (seed) {
    let s = seed >>> 0, spare = null;
    const u = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const n = () => { if (spare !== null) { const v = spare; spare = null; return v; } let a = 0; while (a === 0) a = u(); const b = u(); const r = Math.sqrt(-2 * Math.log(a)); spare = r * Math.sin(2 * Math.PI * b); return r * Math.cos(2 * Math.PI * b); };
    return { u, n };
  };
  const qs = new URLSearchParams(location.search);
  LT.seed = qs.has("seed") ? +qs.get("seed") : (Date.now() & 0xffffff);
  LT.R = LT.rng(LT.seed);
  LT.noise = (sd) => LT.R.n() * sd;
  /* round to an instrument resolution */
  LT.res = (x, step) => Math.round(x / step) * step;

  /* ---------- fluid properties ---------- */
  LT.rhoW = (T) => 1000 * (1 - ((T + 288.9414) / (508929.2 * (T + 68.12963))) * Math.pow(T - 3.9863, 2));
  LT.muW = (T) => 2.414e-5 * Math.pow(10, 247.8 / (T + 133.15));
  LT.nuW = (T) => LT.muW(T) / LT.rhoW(T);

  /* ---------- friction factor (Darcy) ---------- */
  LT.colebrook = function (Re, eD) {
    let f = 0.02;
    for (let i = 0; i < 60; i++) {
      const rhs = -2 * Math.log10(eD / 3.7 + 2.51 / (Re * Math.sqrt(f)));
      const fn = 1 / (rhs * rhs);
      if (Math.abs(fn - f) < 1e-12) { f = fn; break; }
      f = fn;
    }
    return f;
  };
  LT.blasius = (Re) => 0.316 * Math.pow(Re, -0.25);
  LT.fDarcy = function (Re, eD) {
    eD = eD || 0;
    if (Re < 2300) return 64 / Re;
    const f4 = LT.colebrook(4000, eD);
    if (Re > 4000) return LT.colebrook(Re, eD);
    const f2 = 64 / 2300, w = (Re - 2300) / 1700;
    return f2 + (f4 - f2) * w;
  };

  /* ---------- statistics ---------- */
  LT.mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
  LT.sd = (a) => { if (a.length < 2) return 0; const m = LT.mean(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) * (x - m), 0) / (a.length - 1)); };
  LT.linfit = function (xs, ys) {
    const n = xs.length; if (n < 2) return null;
    const mx = LT.mean(xs), my = LT.mean(ys);
    let sxx = 0, sxy = 0, syy = 0;
    for (let i = 0; i < n; i++) { sxx += (xs[i] - mx) ** 2; sxy += (xs[i] - mx) * (ys[i] - my); syy += (ys[i] - my) ** 2; }
    if (sxx === 0) return null;
    const m = sxy / sxx, b = my - m * mx;
    return { m, b, r2: syy ? (sxy * sxy) / (sxx * syy) : 1 };
  };
  /* least squares through the origin */
  LT.fitOrigin = function (xs, ys) {
    let sxy = 0, sxx = 0; for (let i = 0; i < xs.length; i++) { sxy += xs[i] * ys[i]; sxx += xs[i] * xs[i]; }
    return sxx ? sxy / sxx : null;
  };
  LT.fmt = (x, d) => (x === undefined || x === null || !isFinite(x)) ? "–" : (Math.abs(x) >= 1e5 || (Math.abs(x) < 1e-3 && x !== 0)) ? x.toExponential(d === undefined ? 2 : d) : x.toFixed(d === undefined ? 2 : d);

  /* ---------- tabs ---------- */
  LT.tabs = function (nav) {
    const btns = LT.$$("button", nav), panels = LT.$$("section.panel");
    function show(id) {
      btns.forEach((b) => b.classList.toggle("on", b.dataset.p === id));
      panels.forEach((p) => p.classList.toggle("on", p.id === id));
      if (location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
      window.dispatchEvent(new CustomEvent("lt-tab", { detail: id }));
    }
    btns.forEach((b) => b.addEventListener("click", () => show(b.dataset.p)));
    const h = location.hash.slice(1);
    show(btns.some((b) => b.dataset.p === h) ? h : btns[0].dataset.p);
    return show;
  };

  /* ---------- sliders: <label class="sl"> with data-fmt ---------- */
  LT.slider = function (id, label, min, max, step, val, fmt, onchange) {
    const lab = document.createElement("label"); lab.className = "sl";
    lab.innerHTML = '<span class="row"><span>' + label + '</span><span class="v"></span></span><input type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '">';
    const inp = lab.querySelector("input"), v = lab.querySelector(".v");
    const upd = () => { v.textContent = fmt(+inp.value); };
    inp.addEventListener("input", () => { upd(); onchange && onchange(+inp.value); });
    upd();
    lab.get = () => +inp.value;
    lab.set = (x) => { inp.value = x; upd(); };
    lab.input = inp;
    if (id) document.getElementById(id).appendChild(lab);
    return lab;
  };
  LT.seg = function (el, opts, val, onchange) {
    el.classList.add("seg"); el.innerHTML = "";
    const bs = opts.map((o) => { const b = document.createElement("button"); b.textContent = o[1]; b.dataset.v = o[0]; el.appendChild(b); return b; });
    let cur = val;
    const set = (v, fire) => { cur = v; bs.forEach((b) => b.classList.toggle("on", b.dataset.v == v)); if (fire) onchange && onchange(v); };
    bs.forEach((b) => b.addEventListener("click", () => set(b.dataset.v, true)));
    set(val, false);
    return { get: () => cur, set: (v) => set(v, true) };
  };

  /* ---------- data table ---------- */
  LT.Table = function (el, cols) {
    const rows = [];
    el.innerHTML = '<div class="tscroll"><table class="dt"><thead><tr>' + cols.map((c) => "<th>" + c.h + "</th>").join("") + "</tr></thead><tbody></tbody></table></div>";
    const tb = el.querySelector("tbody");
    const T = {
      rows, cols,
      add(r) { rows.push(r); const tr = document.createElement("tr"); tr.innerHTML = cols.map((c, i) => "<td>" + (c.f ? c.f(r[i]) : r[i]) + "</td>").join(""); tb.appendChild(tr); el.querySelector(".tscroll").scrollTop = 1e6; if (T.onchange) T.onchange(); },
      clear() { rows.length = 0; tb.innerHTML = ""; if (T.onchange) T.onchange(); },
      csv() { return [cols.map((c) => '"' + c.h.replace(/"/g, "'") + '"').join(",")].concat(rows.map((r) => r.map((v) => (typeof v === "number" ? v : '"' + v + '"')).join(","))).join("\n"); },
      download(name) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([T.csv()], { type: "text/csv" })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 500); },
    };
    return T;
  };

  /* ---------- plotting ---------- */
  function nice(lo, hi, n) {
    const span = hi - lo || 1, raw = span / n, p = Math.pow(10, Math.floor(Math.log10(raw)));
    const f = raw / p, step = (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p;
    const t = []; for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + 1e-9; v += step) t.push(+v.toPrecision(10));
    return t;
  }
  LT.plot = function (cv, o) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2), W = cv.clientWidth || 600, H = o.h || Math.round(W * 0.62);
    cv.width = W * dpr; cv.height = H * dpr; cv.style.height = H + "px";
    const c = cv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
    const L = 58, R = 14, T = 14, B = 44, pw = W - L - R, ph = H - T - B;
    const all = []; (o.series || []).forEach((s) => s.pts.forEach((p) => all.push(p)));
    const lg = (v) => Math.log10(v);
    const ext = (i, log) => { const v = all.map((p) => p[i]).filter((x) => isFinite(x) && (!log || x > 0)); return v.length ? [Math.min(...v), Math.max(...v)] : [log ? 1 : 0, log ? 10 : 1]; };
    let [x0, x1] = ext(0, o.xlog), [y0, y1] = ext(1, o.ylog);
    if (o.xmin !== undefined) x0 = o.xmin; if (o.xmax !== undefined) x1 = o.xmax;
    if (o.ymin !== undefined) y0 = o.ymin; if (o.ymax !== undefined) y1 = o.ymax;
    if (o.xmin === undefined && !o.xlog) { const p = (x1 - x0) * 0.06 || 1; x0 -= x0 === 0 ? 0 : p * 0.3; x1 += p; }
    if (o.ymin === undefined && !o.ylog) { const p = (y1 - y0) * 0.08 || 1; y0 -= p; y1 += p; }
    if (o.xlog) { x0 = Math.pow(10, Math.floor(lg(x0))); x1 = Math.pow(10, Math.ceil(lg(x1))); }
    if (o.ylog) { y0 = Math.pow(10, Math.floor(lg(y0))); y1 = Math.pow(10, Math.ceil(lg(y1))); }
    const X = (v) => L + ((o.xlog ? lg(v) - lg(x0) : v - x0) / (o.xlog ? lg(x1) - lg(x0) : x1 - x0)) * pw;
    const Y = (v) => T + ph - ((o.ylog ? lg(v) - lg(y0) : v - y0) / (o.ylog ? lg(y1) - lg(y0) : y1 - y0)) * ph;
    c.font = "12px system-ui,sans-serif"; c.fillStyle = "#5b6775"; c.strokeStyle = "#e3e8ef"; c.lineWidth = 1;
    (o.bands || []).forEach((b) => { c.fillStyle = b.color; c.fillRect(X(b.x0), T, X(b.x1) - X(b.x0), ph); if (b.label) { c.fillStyle = "#5b6775"; c.textAlign = "center"; c.fillText(b.label, (X(b.x0) + X(b.x1)) / 2, T + 13); } });
    const ticks = (lo, hi, log) => { if (!log) return nice(lo, hi, 6); const t = []; for (let e = Math.round(lg(lo)); e <= Math.round(lg(hi)); e++) t.push(Math.pow(10, e)); return t; };
    c.textAlign = "center"; c.fillStyle = "#5b6775";
    ticks(x0, x1, o.xlog).forEach((v) => { const x = X(v); c.beginPath(); c.moveTo(x, T); c.lineTo(x, T + ph); c.stroke(); c.fillText(o.xlog ? (v >= 1000 || v < 0.01 ? v.toExponential(0).replace("e+", "e") : String(v)) : LT.fmt(v, Math.abs(v) < 10 && v % 1 ? 2 : 0), x, T + ph + 16); });
    c.textAlign = "right";
    ticks(y0, y1, o.ylog).forEach((v) => { const y = Y(v); c.beginPath(); c.moveTo(L, y); c.lineTo(L + pw, y); c.stroke(); c.fillText(o.ylog ? (v >= 1000 || v < 0.01 ? v.toExponential(0).replace("e+", "e") : String(v)) : LT.fmt(v, Math.abs(v) < 10 && v % 1 ? 2 : 0), L - 6, y + 4); });
    c.strokeStyle = "#8b97a7"; c.strokeRect(L, T, pw, ph);
    c.save(); c.beginPath(); c.rect(L, T, pw, ph); c.clip();
    (o.series || []).forEach((s) => {
      c.strokeStyle = s.color || "#003865"; c.fillStyle = s.color || "#003865"; c.lineWidth = s.w || 2;
      if (s.kind === "pts") { s.pts.forEach((p) => { if (!isFinite(p[0]) || !isFinite(p[1])) return; c.beginPath(); c.arc(X(p[0]), Y(p[1]), s.r || 4, 0, 6.283); c.fill(); }); }
      else { c.setLineDash(s.kind === "dash" ? [6, 5] : []); c.beginPath(); let st = false; s.pts.forEach((p) => { if (!isFinite(p[0]) || !isFinite(p[1]) || (o.ylog && p[1] <= 0) || (o.xlog && p[0] <= 0)) { st = false; return; } if (!st) { c.moveTo(X(p[0]), Y(p[1])); st = true; } else c.lineTo(X(p[0]), Y(p[1])); }); c.stroke(); c.setLineDash([]); }
    });
    c.restore();
    c.fillStyle = "#1b2430"; c.textAlign = "center"; c.font = "13px system-ui,sans-serif";
    if (o.xlabel) c.fillText(o.xlabel, L + pw / 2, H - 6);
    if (o.ylabel) { c.save(); c.translate(14, T + ph / 2); c.rotate(-Math.PI / 2); c.fillText(o.ylabel, 0, 0); c.restore(); }
    const lg2 = (o.series || []).filter((s) => s.label);
    if (lg2.length) { c.font = "12px system-ui,sans-serif"; c.textAlign = "left"; let yy = T + 16; lg2.forEach((s) => { const w = c.measureText(s.label).width; const xx = o.legendLeft ? L + 10 : L + pw - w - 30; c.strokeStyle = s.color; c.fillStyle = s.color; c.lineWidth = 2; c.setLineDash(s.kind === "dash" ? [5, 4] : []); if (s.kind === "pts") { c.beginPath(); c.arc(xx + 7, yy - 4, 4, 0, 6.283); c.fill(); } else { c.beginPath(); c.moveTo(xx, yy - 4); c.lineTo(xx + 14, yy - 4); c.stroke(); } c.setLineDash([]); c.fillStyle = "#1b2430"; c.fillText(s.label, xx + 19, yy); yy += 16; }); }
    return { X, Y };
  };

  /* ---------- quick quiz ---------- */
  LT.quiz = function (el, items) {
    el.innerHTML = "";
    items.forEach((it, qi) => {
      const d = document.createElement("div"); d.className = "q";
      d.innerHTML = "<div><b>" + (qi + 1) + ". " + it.q + '</b></div><div class="opts"></div><div class="fb"></div>';
      const box = d.querySelector(".opts"), fb = d.querySelector(".fb");
      it.o.forEach((t, i) => {
        const b = document.createElement("button"); b.textContent = t;
        b.onclick = () => {
          LT.$$("button", box).forEach((x) => x.classList.remove("ok", "bad"));
          if (i === it.a) { b.classList.add("ok"); fb.className = "fb ok"; fb.textContent = "Correct. " + it.why; }
          else { b.classList.add("bad"); fb.className = "fb bad"; fb.textContent = "Not quite. " + (it.hint || "Re-check the equation and try again."); }
        };
        box.appendChild(b);
      });
      el.appendChild(d);
    });
  };

  /* header link back to the course book */
  LT.bookLink = function (path) {
    const a = document.getElementById("booklink");
    if (a && window.FM_BOOK) a.href = window.FM_BOOK + (path || "");
  };

  /* canvas fit helper for animated canvases */
  LT.fit = function (cv, hRatio) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2), W = cv.clientWidth || 600, H = Math.round(W * hRatio);
    cv.width = W * dpr; cv.height = H * dpr; cv.style.height = H + "px";
    const c = cv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { c, W, H };
  };
})();
