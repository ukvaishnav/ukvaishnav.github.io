/*
  Interactive demos for the Ising model and phase transitions
  (Thermodynamics and Statistical Mechanics course).

  Usage in a page:
    <div class="eq-demo" data-demo="ising-2d"></div>
    <div class="eq-demo" data-demo="ising-1d"></div>
    <div class="eq-demo" data-demo="mean-field"></div>
    <div class="eq-demo" data-demo="ising-ring"></div>
    <script src="/assets/js/demos-ising.js" defer></script>

  Self-contained; shares its base styles with demos.js and demos-ensembles.js.
*/
(function () {
  "use strict";

  var COLOR_A = "#257de0";  // series 1 (blue)
  var COLOR_B = "#f47230";  // series 2 (orange)
  var COLOR_C = "#00b894";  // series 3 (aqua)
  var COLOR_REF = "#8a8a8a";
  var COLOR_INK2 = "#191919";

  // ---------- styles (shared with demos.js, injected once) ----------
  var CSS = [
    ".eq-demo{margin:1.75rem 0;padding:1rem 1rem 1.1rem;border:1px solid #e5e7eb;border-radius:6px;font-size:.92rem}",
    ".eq-demo .eq-panels{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);gap:1rem;align-items:start}",
    "@media (max-width:700px){.eq-demo .eq-panels{grid-template-columns:1fr}}",
    ".eq-demo canvas{display:block;width:100%;border-radius:4px}",
    ".eq-demo .eq-cap{margin:.2rem 0 .4rem;font-size:.82rem;color:#6b7280}",
    ".eq-demo .eq-legend{display:flex;flex-wrap:wrap;gap:.35rem 1rem;margin:.1rem 0 .35rem;font-size:.82rem}",
    ".eq-demo .eq-legend > span{display:inline-flex;align-items:center;gap:.35rem}",
    ".eq-demo .eq-sw{display:inline-block;width:14px;height:0;border-top:2px solid}",
    ".eq-demo .eq-sw.dot{width:9px;height:9px;border:0;border-radius:50%}",
    ".eq-demo .eq-sw.ref{border-top:2px dashed " + COLOR_REF + "}",
    ".eq-demo .eq-controls{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:.6rem 1.25rem;margin-top:1rem}",
    ".eq-demo label{display:block;font-size:.82rem}",
    ".eq-demo label b{font-weight:600}",
    ".eq-demo input[type=range]{width:100%;margin:.25rem 0 0}",
    ".eq-demo select{width:100%;margin-top:.25rem;font:inherit;padding:.2rem}",
    ".eq-demo .eq-buttons{display:flex;gap:.5rem;align-items:end;flex-wrap:wrap}",
    ".eq-demo button{font:inherit;font-size:.85rem;padding:.3rem .8rem;border:1px solid #cbd5e1;border-radius:4px;background:transparent;color:inherit;cursor:pointer}",
    ".eq-demo button:hover{border-color:#0f766e}",
    ".eq-demo .eq-readout{margin-top:.75rem;font-size:.85rem;font-variant-numeric:tabular-nums}",
    ".eq-demo .eq-sw.bar{width:11px;height:9px;border:0;border-radius:1px}",
    ".eq-demo .eq-stack > canvas + .eq-cap{margin-top:.8rem}"
  ].join("\n");

  function injectStyles() {
    if (document.getElementById("eq-demo-styles")) {
      if (!document.getElementById("eq-demo-styles-2")) {
        var s2 = document.createElement("style"); s2.id = "eq-demo-styles-2";
        s2.textContent = ".eq-demo .eq-sw.bar{width:11px;height:9px;border:0;border-radius:1px}\n.eq-demo .eq-buttons{flex-wrap:wrap}";
        document.head.appendChild(s2);
      }
      return;
    }
    var s = document.createElement("style");
    s.id = "eq-demo-styles";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  // ---------- DOM helpers ----------
  function h(tag, attrs, children) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === "text") e.textContent = attrs[k];
      else if (k === "html") e.innerHTML = attrs[k];
      else e.setAttribute(k, attrs[k]);
    }
    (children || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }
  function slider(label, min, max, step, value, fmt, onChange) {
    var out = h("b", { html: fmt(value) });
    var input = h("input", { type: "range", min: min, max: max, step: step, value: value });
    input.addEventListener("input", function () { out.innerHTML = fmt(+input.value); onChange(+input.value); });
    var lab = h("label", null, [h("span", { html: label + ": " }), out, input]);
    return { el: lab, get: function () { return +input.value; },
             set: function (v) { input.value = v; out.innerHTML = fmt(+input.value); } };
  }
  function select(label, options, value, onChange) {
    var sel = h("select");
    options.forEach(function (o) {
      var opt = h("option", { value: o[0], text: o[1] });
      if (o[0] === value) opt.selected = true;
      sel.appendChild(opt);
    });
    sel.addEventListener("change", function () { onChange(sel.value); });
    return { el: h("label", null, [h("span", { html: label }), sel]), get: function () { return sel.value; } };
  }
  function button(text, onClick) { var b = h("button", { type: "button", text: text }); b.addEventListener("click", onClick); return b; }
  function legend(items) {
    return h("div", { class: "eq-legend" }, items.map(function (it) {
      var sw = h("i", { class: "eq-sw" + (it.kind ? " " + it.kind : "") });
      if (it.kind === "dot" || it.kind === "bar") sw.style.background = it.color;
      else if (it.kind !== "ref") sw.style.borderTopColor = it.color;
      if (it.dash) sw.style.borderTopStyle = "dotted";
      return h("span", null, [sw, h("span", { html: it.label })]);
    }));
  }
  function cap(html) { return h("p", { class: "eq-cap", html: html }); }

  function fit(canvas, aspect) {
    var w = canvas.clientWidth || 300;
    var hgt = Math.round(w * aspect);
    var dpr = window.devicePixelRatio || 1;
    canvas.style.height = hgt + "px";
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(hgt * dpr);
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, hgt);
    return { ctx: ctx, w: w, h: hgt };
  }
  function textColor(el) { return getComputedStyle(el).color || "#333"; }
  function whenVisible(root, cb) {
    if (!("IntersectionObserver" in window)) { cb(true); return; }
    new IntersectionObserver(function (es) { cb(es[0].isIntersecting); }).observe(root);
  }
  function niceStep(range, n) {
    var raw = range / (n || 4), mag = Math.pow(10, Math.floor(Math.log10(raw))), q = raw / mag;
    return (q < 1.5 ? 1 : q < 3 ? 2 : q < 7 ? 5 : 10) * mag;
  }
  function fmtNum(v, step) {
    if (Math.abs(v) < 1e-12) return "0";
    var d = Math.max(0, -Math.floor(Math.log10(step) + 1e-9));
    return v.toFixed(Math.min(d, 4));
  }

  // Text with simple sub/superscripts: "k_BT", "T/T_c", "e^{-x}", "λ_{T}".
  function richParts(s) {
    var out = [], i = 0, buf = "";
    while (i < s.length) {
      var ch = s[i];
      if ((ch === "_" || ch === "^") && i + 1 < s.length) {
        if (buf) { out.push([buf, 0]); buf = ""; }
        var mode = ch === "_" ? -1 : 1, t;
        if (s[i + 1] === "{") { var j = s.indexOf("}", i); t = s.slice(i + 2, j); i = j + 1; }
        else { t = s[i + 1]; i += 2; }
        out.push([t, mode]);
      } else { buf += ch; i++; }
    }
    if (buf) out.push([buf, 0]);
    return out;
  }
  function richWidth(ctx, s, size) {
    var w = 0;
    richParts(s).forEach(function (p) { ctx.font = (p[1] ? Math.round(size * 0.78) : size) + "px system-ui, sans-serif"; w += ctx.measureText(p[0]).width; });
    ctx.font = size + "px system-ui, sans-serif";
    return w;
  }
  function richText(ctx, s, x, y, align, size) {
    size = size || 11;
    var w = richWidth(ctx, s, size), cx = align === "center" ? x - w / 2 : align === "right" ? x - w : x;
    var a = ctx.textAlign; ctx.textAlign = "left";
    richParts(s).forEach(function (p) {
      ctx.font = (p[1] ? Math.round(size * 0.78) : size) + "px system-ui, sans-serif";
      ctx.fillText(p[0], cx, y + (p[1] === -1 ? size * 0.3 : p[1] === 1 ? -size * 0.4 : 0));
      cx += ctx.measureText(p[0]).width;
    });
    ctx.font = size + "px system-ui, sans-serif"; ctx.textAlign = a;
  }

  // Axes: o = {x0,x1,y0,y1, xLabel, yLabel, xt, yt (optional [[v,label]]), L, logY, xFmt, yFmt}
  function axes(c, root, o) {
    var ctx = c.ctx, W = c.w, H = c.h, ink = textColor(root);
    var L = o.L || 44, R = o.R || 10, T = o.T || 10, B = o.xLabel ? 34 : 22, pw = W - L - R, ph = H - T - B;
    var ly = !!o.logY, y0 = ly ? Math.log10(o.y0) : o.y0, y1 = ly ? Math.log10(o.y1) : o.y1;
    function X(x) { return L + (x - o.x0) / ((o.x1 - o.x0) || 1) * pw; }
    function Y(y) {
      var v = ly ? Math.log10(Math.max(y, 1e-300)) : y;
      v = Math.max(y0 - 0.05 * (y1 - y0), Math.min(y1 + 0.05 * (y1 - y0), v));
      return T + ph - (v - y0) / ((y1 - y0) || 1) * ph;
    }
    ctx.font = "11px system-ui, sans-serif"; ctx.fillStyle = ink; ctx.lineWidth = 1;
    var yt = o.yt;
    if (!yt) {
      yt = [];
      if (ly) { for (var e = Math.ceil(y0 - 1e-9); e <= y1 + 1e-9; e++) yt.push([Math.pow(10, e), e === 0 ? "1" : "10^{" + e + "}"]); }
      else { var sy = niceStep(o.y1 - o.y0); for (var v = Math.ceil(o.y0 / sy - 1e-9) * sy; v <= o.y1 + 1e-9; v += sy) yt.push([v, (o.yFmt || fmtNum)(v, sy)]); }
    }
    var xt = o.xt;
    if (!xt) { xt = []; var sx = niceStep(o.x1 - o.x0, o.xTicks || 5); for (var u = Math.ceil(o.x0 / sx - 1e-9) * sx; u <= o.x1 + 1e-9; u += sx) xt.push([u, (o.xFmt || fmtNum)(u, sx)]); }
    ctx.textBaseline = "middle";
    yt.forEach(function (t) {
      var py = Y(t[0]);
      ctx.strokeStyle = "rgba(127,127,127,0.18)"; ctx.beginPath(); ctx.moveTo(L, py); ctx.lineTo(L + pw, py); ctx.stroke();
      ctx.globalAlpha = 0.7; richText(ctx, t[1], L - 6, py, "right"); ctx.globalAlpha = 1;
    });
    ctx.textBaseline = "top"; ctx.globalAlpha = 0.7;
    xt.forEach(function (t) { richText(ctx, t[1], X(t[0]), T + ph + 5, "center"); });
    ctx.textBaseline = "alphabetic";
    if (o.xLabel) richText(ctx, o.xLabel, L + pw / 2, H - 3, "center");
    if (o.yLabel) { ctx.save(); ctx.translate(11, T + ph / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = "middle"; richText(ctx, o.yLabel, 0, 0, "center"); ctx.restore(); }
    ctx.globalAlpha = 0.35; ctx.strokeStyle = ink;
    ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L, T + ph); ctx.lineTo(L + pw, T + ph); ctx.stroke();
    ctx.globalAlpha = 1;
    return { ctx: ctx, X: X, Y: Y, L: L, T: T, pw: pw, ph: ph, ink: ink };
  }
  function clipPlot(f) { f.ctx.save(); f.ctx.beginPath(); f.ctx.rect(f.L, f.T - 2, f.pw + 1, f.ph + 3); f.ctx.clip(); }
  function curve(f, xs, ys, color, width, dash) {
    var ctx = f.ctx; clipPlot(f);
    ctx.strokeStyle = color; ctx.lineWidth = width || 2; ctx.lineJoin = "round"; ctx.setLineDash(dash || []);
    ctx.beginPath(); var on = false;
    for (var i = 0; i < xs.length; i++) {
      if (!isFinite(ys[i])) { on = false; continue; }
      var px = f.X(xs[i]), py = f.Y(ys[i]);
      if (!on) { ctx.moveTo(px, py); on = true; } else ctx.lineTo(px, py);
    }
    ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  }
  function dot(f, x, y, color, r) { var ctx = f.ctx; ctx.fillStyle = color; ctx.beginPath(); ctx.arc(f.X(x), f.Y(y), r || 4, 0, 2 * Math.PI); ctx.fill(); }
  function vline(f, x, color, dash) {
    var ctx = f.ctx; ctx.strokeStyle = color || COLOR_REF; ctx.lineWidth = 1.3; ctx.setLineDash(dash || [5, 4]);
    ctx.beginPath(); ctx.moveTo(f.X(x), f.T); ctx.lineTo(f.X(x), f.T + f.ph); ctx.stroke(); ctx.setLineDash([]);
  }
  function hline(f, y, color, dash) {
    var ctx = f.ctx; ctx.strokeStyle = color || COLOR_REF; ctx.lineWidth = 1.3; ctx.setLineDash(dash || [5, 4]);
    ctx.beginPath(); ctx.moveTo(f.L, f.Y(y)); ctx.lineTo(f.L + f.pw, f.Y(y)); ctx.stroke(); ctx.setLineDash([]);
  }
  function label(f, s, x, y, color, align) { f.ctx.fillStyle = color || f.ink; f.ctx.textBaseline = "middle"; richText(f.ctx, s, x, y, align || "left"); }

  // ---------- maths ----------
  function lgamma(z) {   // log Gamma(z), Lanczos approximation (z > 0)
    var g = 7, c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
      -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    if (z < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * z))) - lgamma(1 - z);
    z -= 1; var x = c[0];
    for (var i = 1; i < g + 2; i++) x += c[i] / (z + i);
    var t = z + g + 0.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }
  function lnBinom(n, k) { return lgamma(n + 1) - lgamma(k + 1) - lgamma(n - k + 1); }
  function bisect(f, lo, hi, it) {
    var flo = f(lo);
    for (var i = 0; i < (it || 80); i++) {
      var mid = 0.5 * (lo + hi), fm = f(mid);
      if ((fm > 0) === (flo > 0)) { lo = mid; flo = fm; } else hi = mid;
    }
    return 0.5 * (lo + hi);
  }
  function linspace(a, b, n) { var r = []; for (var i = 0; i < n; i++) r.push(a + (b - a) * i / (n - 1)); return r; }
  function interp(xs, ys, x) {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[xs.length - 1]) return ys[ys.length - 1];
    var lo = 0, hi = xs.length - 1;
    while (hi - lo > 1) { var m = (lo + hi) >> 1; if (xs[m] > x) hi = m; else lo = m; }
    var t = (x - xs[lo]) / (xs[hi] - xs[lo]);
    return ys[lo] + t * (ys[hi] - ys[lo]);
  }
  function fmtSci(v, d) {
    if (v === 0) return "0";
    var e = Math.floor(Math.log10(Math.abs(v)));
    if (e >= -2 && e < 4) return v.toFixed(Math.max(0, (d || 3) - 1 - e));
    var m = v / Math.pow(10, e);
    return m.toFixed((d || 3) - 1) + " × 10<sup>" + e + "</sup>";
  }
  function fmtInt(n) { return Math.round(n).toLocaleString("en-US"); }

  // Animation loop shared by the Monte Carlo demos: calls step() rate*dt times per frame.
  function runner(root, stepFn, drawFn, rateFn) {
    var st = { running: false, visible: true, acc: 0, last: null };
    function frame(now) {
      var dt = st.last === null ? 0 : Math.min(0.1, (now - st.last) / 1000); st.last = now;
      if (st.running && st.visible) {
        st.acc += dt * rateFn();
        var n = Math.floor(st.acc); st.acc -= n;
        var t0 = performance.now();
        for (var k = 0; k < n; k++) { stepFn(); if ((k & 63) === 0 && performance.now() - t0 > 25) { st.acc = 0; break; } }
        drawFn();
      }
      requestAnimationFrame(frame);
    }
    whenVisible(root, function (v) { st.visible = v; });
    requestAnimationFrame(frame);
    return st;
  }

  // =====================================================================
  // 2D Ising model on an L x L square lattice (periodic), J = k_B = 1
  // Metropolis single-spin flips or Wolff clusters (h = 0 only)
  // =====================================================================
  var TC2D = 2 / Math.log(1 + Math.SQRT2);          // 2.269...
  function onsagerM(T) { if (T >= TC2D) return 0; var s = Math.sinh(2 / T); return Math.pow(1 - Math.pow(s, -4), 0.125); }

  function ising2d(root) {
    var L, N, s, T, hField, alg, sweeps, acc, accN, hist, histStride, points, measStart, img, imgCtx, prob;
    var cv = h("canvas", { role: "img", "aria-label": "Square lattice of Ising spins, up spins dark blue and down spins pale" });
    var cvM = h("canvas", { role: "img", "aria-label": "Magnetisation per spin against time" });
    var cvT = h("canvas", { role: "img", "aria-label": "Average absolute magnetisation against temperature, with Onsager's exact curve" });
    var readout = h("div", { class: "eq-readout" });
    var STOPS = [1, 2, 5, 10, 20, 50, 100];
    var cL = select("Lattice", [["64", "64 × 64"], ["128", "128 × 128"], ["256", "256 × 256"]], "128", reset);
    var cT = slider("Temperature k<sub>B</sub>T/J", 0.5, 5, 0.01, 2.0, function (v) { return v.toFixed(2) + (Math.abs(v - TC2D) < 0.006 ? " (= T<sub>c</sub>)" : ""); }, function (v) { T = v; newT(); });
    var cH = slider("Field h/J", -1, 1, 0.01, 0, function (v) { return v.toFixed(2); }, function (v) { hField = v; newT(); });
    var cA = select("Update", [["metro", "Metropolis (one spin at a time)"], ["wolff", "Wolff clusters (fast near T_c, needs h = 0)"]], "metro", function (v) { alg = v; newT(); });
    var cView = select("Show", [["spins", "the spins"], ["b3", "block spins, 3 × 3 majority"], ["b9", "block spins, 9 × 9 majority"]], "spins", function () { draw(); });
    var cS = select("Start from", [["hot", "random spins (T = ∞)"], ["cold", "all spins up (T = 0)"]], "hot", reset);
    var cV = slider("Speed", 0, STOPS.length - 1, 1, 4, function (v) { return STOPS[v] + " sweeps/s"; }, function () {});
    var bRun = button("Start", function () { setRunning(!st.running); });
    var bTc = button("Set T = T_c", function () { cT.set(TC2D); T = TC2D; newT(); });
    var bReset = button("Reset", reset);
    var bClear = button("Clear points", function () { points = []; draw(); });
    function setRunning(v) { st.running = v; st.acc = 0; bRun.textContent = v ? "Pause" : (sweeps ? "Resume" : "Start"); }

    root.appendChild(h("div", { class: "eq-panels" }, [
      h("div", null, [cap("Dark: σ = +1. Pale: σ = −1. Each sweep gives every spin, on average, one chance to flip."), cv]),
      h("div", { class: "eq-stack" }, [
        cap("Magnetisation per spin, m = (1/N)Σσ<sub>i</sub>, against sweeps"), cvM,
        cap("⟨|m|⟩ measured at each temperature you visit (h = 0), with Onsager's exact result"),
        legend([{ color: COLOR_INK2, label: "Onsager, infinite lattice" }, { kind: "dot", color: COLOR_B, label: "this simulation" }]), cvT])
    ]));
    root.appendChild(h("div", { class: "eq-controls" }, [cT.el, cH.el, cA.el, cView.el, cL.el, cS.el, cV.el,
      h("div", { class: "eq-buttons" }, [bRun, bTc, bReset, bClear])]));
    root.appendChild(readout);

    function setProb() {
      prob = {};
      for (var sg = -1; sg <= 1; sg += 2) for (var nb = -4; nb <= 4; nb += 2) {
        var dE = 2 * sg * (nb + hField);
        prob[sg + "," + nb] = dE <= 0 ? 1 : Math.exp(-dE / T);
      }
    }
    var lastT = null, lastH = 0;
    function newT() {
      // keep the measurement just finished as a point on the m(T) plot
      if (lastT !== null && accN >= 100 && lastH === 0) points.push([lastT, acc / accN]);
      lastT = T; lastH = hField;
      setProb();
      measStart = sweeps + 30; acc = 0; accN = 0;
      draw();
    }
    function reset() {
      L = +cL.get(); N = L * L; s = new Int8Array(N);
      var hot = cS.get() === "hot";
      for (var i = 0; i < N; i++) s[i] = hot ? (Math.random() < 0.5 ? 1 : -1) : 1;
      T = cT.get(); hField = cH.get(); alg = cA.get();
      sweeps = 0; hist = []; histStride = 1; if (!points) points = []; lastT = null;
      if (st) setRunning(false);
      newT();
    }
    function metroSweep() {
      var Lm = L - 1;
      for (var k = 0; k < N; k++) {
        var i = (Math.random() * N) | 0, x = i % L, y = (i / L) | 0;
        var nb = s[y * L + (x === Lm ? 0 : x + 1)] + s[y * L + (x === 0 ? Lm : x - 1)] + s[(y === Lm ? 0 : y + 1) * L + x] + s[(y === 0 ? Lm : y - 1) * L + x];
        var p = prob[s[i] + "," + nb];
        if (p === 1 || Math.random() < p) s[i] = -s[i];
      }
    }
    var stack;
    function wolffSweep() {     // clusters until about N spins have been flipped
      var pAdd = 1 - Math.exp(-2 / T), flipped = 0, Lm = L - 1;
      if (!stack || stack.length < N) stack = new Int32Array(N);
      while (flipped < N) {
        var seed = (Math.random() * N) | 0, sv = s[seed], top = 0;
        stack[top++] = seed; s[seed] = -sv; flipped++;
        while (top > 0) {
          var i = stack[--top], x = i % L, y = (i / L) | 0;
          var nbs = [y * L + (x === Lm ? 0 : x + 1), y * L + (x === 0 ? Lm : x - 1), (y === Lm ? 0 : y + 1) * L + x, (y === 0 ? Lm : y - 1) * L + x];
          for (var q = 0; q < 4; q++) {
            var j = nbs[q];
            if (s[j] === sv && Math.random() < pAdd) { s[j] = -sv; stack[top++] = j; flipped++; }
          }
        }
      }
    }
    function mag() { var m = 0; for (var i = 0; i < N; i++) m += s[i]; return m / N; }
    function energy() {
      var e = 0, m = 0;
      for (var y = 0; y < L; y++) for (var x = 0; x < L; x++) {
        var i = y * L + x; m += s[i];
        e -= s[i] * (s[y * L + (x + 1) % L] + s[((y + 1) % L) * L + x]);
      }
      return (e - hField * m) / N;
    }
    function step() {
      if (alg === "wolff" && hField === 0) wolffSweep(); else metroSweep();
      sweeps++;
      var m = mag();
      if (sweeps % histStride === 0) { hist.push(m); if (hist.length > 600) { hist = hist.filter(function (_, k) { return k % 2 === 0; }); histStride *= 2; } }
      if (sweeps >= measStart) { acc += Math.abs(m); accN++; }
    }
    function draw() {
      // lattice
      var c = fit(cv, 1), ctx = c.ctx, W = c.w, view = cView.get(), b = view === "b3" ? 3 : view === "b9" ? 9 : 1;
      var M = Math.floor(L / b);
      var off = document.createElement("canvas"); off.width = M; off.height = M;
      var octx = off.getContext("2d"), id = octx.createImageData(M, M), d = id.data;
      for (var Y = 0; Y < M; Y++) for (var X = 0; X < M; X++) {
        var sum = 0;
        for (var yy = 0; yy < b; yy++) for (var xx = 0; xx < b; xx++) sum += s[(Y * b + yy) * L + X * b + xx];
        var up = sum > 0, p = 4 * (Y * M + X);
        d[p] = up ? 31 : 220; d[p + 1] = up ? 78 : 232; d[p + 2] = up ? 153 : 246; d[p + 3] = 255;
      }
      octx.putImageData(id, 0, 0);
      ctx.imageSmoothingEnabled = false; ctx.drawImage(off, 0, 0, W, W);
      if (b > 1) { ctx.fillStyle = "rgba(255,255,255,0.85)"; ctx.fillRect(4, 4, 170, 20); ctx.fillStyle = "#1f2937"; ctx.font = "12px system-ui, sans-serif"; ctx.textBaseline = "middle"; ctx.fillText(M + " × " + M + " block spins", 10, 14); }
      // m(t)
      var xMax = Math.max(sweeps, 10);
      var f = axes(fit(cvM, 0.4), root, { x0: 0, x1: xMax, y0: -1, y1: 1, yt: [[-1, "−1"], [0, "0"], [1, "1"]], xt: [[0, "0"], [xMax, fmtInt(xMax)]] });
      hline(f, 0, "rgba(138,138,138,0.5)", [2, 3]);
      curve(f, hist.map(function (_, k) { return k * histStride; }), hist, COLOR_A, 1.4);
      // <|m|>(T)
      var g = axes(fit(cvT, 0.55), root, { x0: 0.5, x1: 5, y0: 0, y1: 1.05, xLabel: "k_BT/J", yt: [[0, "0"], [0.5, "0.5"], [1, "1"]] });
      var xs = linspace(0.5, 5, 300);
      curve(g, xs, xs.map(onsagerM), COLOR_INK2, 1.5);
      vline(g, TC2D); label(g, "T_c", g.X(TC2D) + 4, g.T + 8, COLOR_REF);
      points.forEach(function (p) { dot(g, p[0], p[1], COLOR_B, 3.5); });
      var cur = accN ? acc / accN : null;
      if (cur !== null && hField === 0) { dot(g, T, cur, COLOR_B, 5); }
      vline(g, T, COLOR_B, [1, 3]);
      var m = mag();
      readout.innerHTML = "Sweeps: " + fmtInt(sweeps) + " &nbsp;·&nbsp; m = " + m.toFixed(3) + " &nbsp;·&nbsp; E/NJ = " + energy().toFixed(3) +
        " &nbsp;·&nbsp; T/T<sub>c</sub> = " + (T / TC2D).toFixed(3) +
        (accN ? " &nbsp;·&nbsp; ⟨|m|⟩ = " + (acc / accN).toFixed(3) + " over " + accN + " sweeps" : " &nbsp;·&nbsp; settling…") +
        (hField === 0 ? " (Onsager: " + onsagerM(T).toFixed(3) + ")" : "") +
        (alg === "wolff" && hField !== 0 ? " &nbsp;·&nbsp; <b>Wolff needs h = 0; using Metropolis</b>" : "");
    }
    var st = runner(root, step, draw, function () { return STOPS[cV.get()]; });
    points = [];
    reset();
    window.addEventListener("resize", draw);
  }

  // =====================================================================
  // 1D Ising chain: exact transfer-matrix results and a heat-bath chain
  // =====================================================================
  function ising1d(root) {
    var NS = 240, ROWS = 160, s, rows, T, hField, sweeps, accM, accN, corrAcc, corrN, RMAX = 30;
    var cvS = h("canvas", { role: "img", "aria-label": "Space-time picture of a chain of spins: each row is the chain at a later time" });
    var cvM = h("canvas", { role: "img", "aria-label": "Magnetisation per spin against field, exact and for independent spins" });
    var cvC = h("canvas", { role: "img", "aria-label": "Spin-spin correlation against distance" });
    var readout = h("div", { class: "eq-readout" });
    var STOPS = [2, 5, 10, 30, 60];
    var cT = slider("Temperature k<sub>B</sub>T/J", 0.2, 4, 0.01, 0.7, function (v) { return v.toFixed(2); }, function (v) { T = v; clearAcc(); draw(); });
    var cH = slider("Field h/J", -1, 1, 0.01, 0, function (v) { return v.toFixed(2); }, function (v) { hField = v; clearAcc(); draw(); });
    var cV = slider("Speed", 0, STOPS.length - 1, 1, 2, function (v) { return STOPS[v] + " sweeps/s"; }, function () {});
    var bRun = button("Start", function () { setRunning(!st.running); });
    var bReset = button("Reset", reset);
    function setRunning(v) { st.running = v; st.acc = 0; bRun.textContent = v ? "Pause" : (sweeps ? "Resume" : "Start"); }
    root.appendChild(h("div", { class: "eq-panels" }, [
      h("div", null, [cap("A ring of " + NS + " spins. Each row is the whole chain after one more sweep; time runs downwards. Dark: σ = +1, pale: σ = −1. The boundaries between dark and pale are domain walls."), cvS]),
      h("div", { class: "eq-stack" }, [
        cap("Magnetisation per spin against field at this temperature"),
        legend([{ color: COLOR_A, label: "Ising chain (exact)" }, { kind: "ref", label: "independent spins, tanh(βh)" }, { kind: "dot", color: COLOR_B, label: "simulation" }]), cvM,
        cap("Connected correlation ⟨σ<sub>i</sub>σ<sub>i+r</sub>⟩ − m<sup>2</sup> against distance r"),
        legend([{ color: COLOR_A, label: "exact, ∝ (λ<sub>−</sub>/λ<sub>+</sub>)<sup>r</sup>" }, { kind: "dot", color: COLOR_B, label: "simulation" }]), cvC])
    ]));
    root.appendChild(h("div", { class: "eq-controls" }, [cT.el, cH.el, cV.el, h("div", { class: "eq-buttons" }, [bRun, bReset])]));
    root.appendChild(readout);

    function clearAcc() { accM = 0; accN = 0; corrAcc = new Float64Array(RMAX + 1); corrN = 0; }
    function reset() {
      s = new Int8Array(NS); for (var i = 0; i < NS; i++) s[i] = Math.random() < 0.5 ? 1 : -1;
      rows = []; T = cT.get(); hField = cH.get(); sweeps = 0; clearAcc();
      if (st) setRunning(false);
      draw();
    }
    function exact(Tv, hv) {
      var b = 1 / Tv, sh = Math.sinh(b * hv), root2 = Math.sqrt(sh * sh + Math.exp(-4 * b));
      var lp = Math.exp(b) * (Math.cosh(b * hv) + root2), lm = Math.exp(b) * (Math.cosh(b * hv) - root2);
      var m = sh / root2, sin2 = Math.exp(-4 * b) / (sh * sh + Math.exp(-4 * b));
      return { m: m, ratio: lm / lp, amp: sin2, xi: -1 / Math.log(lm / lp) };
    }
    function sweep() {
      var b = 1 / T;
      for (var k = 0; k < NS; k++) {
        var i = (Math.random() * NS) | 0, nb = s[(i + 1) % NS] + s[(i + NS - 1) % NS];
        s[i] = Math.random() < 1 / (1 + Math.exp(-2 * b * (nb + hField))) ? 1 : -1;
      }
      sweeps++;
      rows.push(Int8Array.from(s)); if (rows.length > ROWS) rows.shift();
      if (sweeps > 20) {
        var m = 0; for (var i2 = 0; i2 < NS; i2++) m += s[i2];
        accM += m / NS; accN++;
        for (var r = 0; r <= RMAX; r++) { var c = 0; for (var j = 0; j < NS; j++) c += s[j] * s[(j + r) % NS]; corrAcc[r] += c / NS; }
        corrN++;
      }
    }
    function draw() {
      var c = fit(cvS, 0.78), ctx = c.ctx, W = c.w, H = c.h;
      var off = document.createElement("canvas"); off.width = NS; off.height = ROWS;
      var octx = off.getContext("2d"), id = octx.createImageData(NS, ROWS), d = id.data;
      for (var y = 0; y < ROWS; y++) {
        var row = rows.length < ROWS ? (rows[y] || null) : rows[rows.length - ROWS + y];
        for (var x = 0; x < NS; x++) {
          var p = 4 * (y * NS + x);
          if (!row) { d[p] = d[p + 1] = d[p + 2] = 250; d[p + 3] = 0; continue; }
          var up = row[x] > 0; d[p] = up ? 31 : 220; d[p + 1] = up ? 78 : 232; d[p + 2] = up ? 153 : 246; d[p + 3] = 255;
        }
      }
      octx.putImageData(id, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(off, 0, 0, W, H);
      var ex = exact(T, hField);
      // m(h)
      var hs = linspace(-1, 1, 201);
      var f = axes(fit(cvM, 0.45), root, { x0: -1, x1: 1, y0: -1.05, y1: 1.05, xLabel: "h/J", yt: [[-1, "−1"], [0, "0"], [1, "1"]] });
      curve(f, hs, hs.map(function (v) { return Math.tanh(v / T); }), COLOR_REF, 1.4, [5, 4]);
      curve(f, hs, hs.map(function (v) { return exact(T, v).m; }), COLOR_A, 2);
      vline(f, hField, "rgba(138,138,138,0.6)", [1, 3]);
      if (accN > 20) dot(f, hField, accM / accN, COLOR_B, 4.5);
      // correlation
      var rs = linspace(0, RMAX, RMAX + 1);
      var g = axes(fit(cvC, 0.45), root, { x0: -0.5, x1: RMAX + 0.5, y0: 0, y1: 1.05, xLabel: "distance r (lattice spacings)", yt: [[0, "0"], [0.5, "0.5"], [1, "1"]] });
      curve(g, rs, rs.map(function (r) { return ex.amp * Math.pow(ex.ratio, r); }), COLOR_A, 2);
      if (corrN > 20) {
        var mm = accM / accN;
        rs.forEach(function (r) { dot(g, r, corrAcc[r] / corrN - mm * mm, COLOR_B, 3); });
      }
      if (ex.xi < RMAX) { vline(g, ex.xi); label(g, "ξ", g.X(ex.xi) + 4, g.T + 10, COLOR_REF); }
      var walls = 0; for (var i = 0; i < NS; i++) if (s[i] !== s[(i + 1) % NS]) walls++;
      readout.innerHTML = "Correlation length ξ = −1/ln(λ<sub>−</sub>/λ<sub>+</sub>) = <b>" + ex.xi.toFixed(2) + "</b> spacings" +
        (hField === 0 ? " (= −1/ln tanh(J/k<sub>B</sub>T))" : "") +
        " &nbsp;·&nbsp; exact m = " + ex.m.toFixed(3) + (accN > 20 ? ", simulated " + (accM / accN).toFixed(3) : "") +
        " &nbsp;·&nbsp; domain walls now: " + walls + " (average expected: " + (NS * (1 - nnCorr(T, hField)) / 2).toFixed(0) + ")";
    }
    function nnCorr(Tv, hv) { var ex = exact(Tv, hv); return ex.m * ex.m + ex.amp * ex.ratio; }
    var st = runner(root, sweep, draw, function () { return STOPS[cV.get()]; });
    reset();
    window.addEventListener("resize", draw);
  }

  // =====================================================================
  // Mean-field (Weiss) theory: m = tanh((qJm + h)/k_BT), J = k_B = 1
  // =====================================================================
  function meanField(root) {
    var cvG = h("canvas", { role: "img", "aria-label": "Graphical solution: the line y = m and the curve y = tanh((qJm + h)/kT)" });
    var cvF = h("canvas", { role: "img", "aria-label": "Mean-field free energy per spin against m" });
    var cvT = h("canvas", { role: "img", "aria-label": "Spontaneous magnetisation against temperature, mean field and exact" });
    var readout = h("div", { class: "eq-readout" });
    var cQ = select("Lattice", [["2", "chain, q = 2"], ["4", "square, q = 4"], ["6", "simple cubic, q = 6"]], "4", draw);
    var cT = slider("Temperature k<sub>B</sub>T/J", 0.2, 8, 0.01, 3.2, function (v) { return v.toFixed(2); }, draw);
    var cH = slider("Field h/J", -0.5, 0.5, 0.01, 0, function (v) { return v.toFixed(2); }, draw);
    root.appendChild(h("div", { class: "eq-panels" }, [
      h("div", { class: "eq-stack" }, [cap("Graphical solution of m = tanh(β(qJm + h)). Dots mark the solutions; filled dots are stable (free-energy minima)."),
        legend([{ color: COLOR_REF, label: "y = m" }, { color: COLOR_A, label: "y = tanh(β(qJm + h))" }]), cvG]),
      h("div", { class: "eq-stack" }, [cap("Mean-field free energy per spin, f(m) = −½qJm<sup>2</sup> − hm − k<sub>B</sub>T s(m)"), cvF,
        cap("Spontaneous magnetisation (h = 0)"),
        legend([{ color: COLOR_A, label: "mean field" }, { color: COLOR_INK2, dash: true, label: "exact (q = 2: none; q = 4: Onsager; q = 6: T<sub>c</sub> from simulations)" }]), cvT])
    ]));
    root.appendChild(h("div", { class: "eq-controls" }, [cQ.el, cT.el, cH.el]));
    root.appendChild(readout);
    function sEnt(m) { var a = (1 + m) / 2, b = (1 - m) / 2; return -(a > 0 ? a * Math.log(a) : 0) - (b > 0 ? b * Math.log(b) : 0); }
    function fMF(m, q, T, hv) { return -0.5 * q * m * m - hv * m - T * sEnt(m); }
    function solutions(q, T, hv) {
      var g = function (m) { return Math.tanh((q * m + hv) / T) - m; }, out = [], n = 2000, prev = g(-1);
      for (var k = 1; k <= n; k++) {
        var m = -1 + 2 * k / n, cur = g(m);
        if (prev === 0) out.push(m - 2 / n);
        else if (prev * cur < 0) { var a = m - 2 / n, b = m; out.push(bisect(g, a, b, 50)); }
        prev = cur;
      }
      return out;
    }
    function mfM(q, T) { if (T >= q) return 0; return bisect(function (m) { return Math.tanh(q * m / T) - m; }, 1e-9, 1, 60); }
    function draw() {
      var q = +cQ.get(), T = cT.get(), hv = cH.get(), Tc = q;
      var sols = solutions(q, T, hv);
      var fvals = sols.map(function (m) { return fMF(m, q, T, hv); }), fmin = Math.min.apply(null, fvals);
      // graphical
      var f = axes(fit(cvG, 0.85), root, { x0: -1.4, x1: 1.4, y0: -1.15, y1: 1.15, xLabel: "m", yt: [[-1, "−1"], [0, "0"], [1, "1"]] });
      var xs = linspace(-1.4, 1.4, 400);
      curve(f, xs, xs, COLOR_REF, 1.4);
      curve(f, xs, xs.map(function (m) { return Math.tanh((q * m + hv) / T); }), COLOR_A, 2.2);
      hline(f, 0, "rgba(138,138,138,0.4)", [1, 3]); vline(f, 0, "rgba(138,138,138,0.4)", [1, 3]);
      sols.forEach(function (m, k) {
        var stable = (1 - Math.pow(Math.tanh((q * m + hv) / T), 2)) * q / T < 1;
        var ctx = f.ctx; ctx.beginPath(); ctx.arc(f.X(m), f.Y(m), 5, 0, 2 * Math.PI);
        if (stable) { ctx.fillStyle = fvals[k] - fmin < 1e-9 ? COLOR_B : "rgba(244,114,48,0.5)"; ctx.fill(); }
        else { ctx.strokeStyle = COLOR_B; ctx.lineWidth = 1.6; ctx.stroke(); }
      });
      // free energy
      var ms = linspace(-0.999, 0.999, 400), fs = ms.map(function (m) { return fMF(m, q, T, hv) - fMF(0, q, T, 0); });
      var lo = Math.min.apply(null, fs), hi = Math.max.apply(null, fs.filter(function (v, k) { return Math.abs(ms[k]) < 0.97; }));
      var pad = 0.1 * (hi - lo || 1);
      var g = axes(fit(cvF, 0.45), root, { x0: -1, x1: 1, y0: lo - pad, y1: hi + pad, xLabel: "m", L: 50 });
      curve(g, ms, fs, COLOR_A, 2);
      sols.forEach(function (m, k) { var stable = (1 - Math.pow(Math.tanh((q * m + hv) / T), 2)) * q / T < 1; if (stable) dot(g, m, fvals[k] - fMF(0, q, T, 0), Math.abs(fvals[k] - fmin) < 1e-9 ? COLOR_B : "rgba(244,114,48,0.5)", 4.5); });
      // m(T)
      var tmax = 8, ts = linspace(0.02, tmax, 400);
      var k2 = axes(fit(cvT, 0.42), root, { x0: 0, x1: tmax, y0: 0, y1: 1.05, xLabel: "k_BT/J", yt: [[0, "0"], [0.5, "0.5"], [1, "1"]] });
      curve(k2, ts, ts.map(function (t) { return mfM(q, t); }), COLOR_A, 2);
      if (q === 4) curve(k2, ts, ts.map(onsagerM), COLOR_INK2, 1.5, [4, 3]);
      if (q === 2) curve(k2, ts, ts.map(function () { return 0; }), COLOR_INK2, 1.5, [4, 3]);
      if (q === 6) { vline(k2, 4.5115, COLOR_INK2, [4, 3]); label(k2, "T_c ≈ 4.51", k2.X(4.5115) - 4, k2.T + 10, COLOR_INK2, "right"); }
      vline(k2, Tc, COLOR_A, [2, 3]); vline(k2, T, COLOR_B, [1, 3]); dot(k2, T, mfM(q, T), COLOR_B, 4);
      var best = -2; sols.forEach(function (m, k) { if (fvals[k] - fmin < 1e-9 && m > best) best = m; });
      readout.innerHTML = "Mean-field T<sub>c</sub> = qJ/k<sub>B</sub> = <b>" + Tc + "</b>" +
        (q === 4 ? " (exact: 2.269)" : q === 2 ? " (exact: no transition)" : " (best estimate: 4.511)") +
        " &nbsp;·&nbsp; T/T<sub>c</sub><sup>MF</sup> = " + (T / Tc).toFixed(3) +
        " &nbsp;·&nbsp; solutions: " + sols.length + " &nbsp;·&nbsp; equilibrium m = " + best.toFixed(4) +
        " &nbsp;·&nbsp; susceptibility χ = ∂m/∂h = " + ((1 - best * best) / (T - q * (1 - best * best))).toFixed(3);
    }
    draw();
    window.addEventListener("resize", draw);
  }

  // =====================================================================
  // Small Ising rings: enumerate every configuration (worked examples)
  // =====================================================================
  function isingRing(root) {
    var N, J, hv, bc, cfg, levels;
    var cvR = h("canvas", { role: "img", "aria-label": "Spins on a ring; click a spin to flip it" });
    var cvE = h("canvas", { role: "img", "aria-label": "Energy levels of the ring with their degeneracies" });
    var readout = h("div", { class: "eq-readout" });
    var cN = slider("Number of spins, N", 2, 12, 1, 5, String, rebuild);
    var cJ = select("Coupling", [["1", "ferromagnetic, J > 0: H = −JΣσ_iσ_{i+1}"], ["-1", "antiferromagnetic, J < 0"]], "-1", rebuild);
    var cB = select("Boundary", [["ring", "periodic (a ring)"], ["open", "open chain"]], "ring", rebuild);
    var cH = slider("Field h/|J|", -2, 2, 0.1, 0, function (v) { return v.toFixed(1); }, rebuild);
    var cT = slider("Temperature k<sub>B</sub>T/|J|", 0.1, 5, 0.05, 1, function (v) { return v.toFixed(2); }, function () { draw(); });
    var bG = button("Show a ground state", function () { cfg = levels[0].states[(Math.random() * levels[0].states.length) | 0]; draw(); });
    root.appendChild(h("div", { class: "eq-panels" }, [
      h("div", null, [cap("Click a spin to flip it. Orange bonds are “unhappy”: they cost energy (frustrated bonds)."), cvR]),
      h("div", null, [cap("All 2<sup>N</sup> configurations, grouped by energy. Bar length: degeneracy g(E). Shading: probability g e<sup>−βE</sup>/Z at the chosen temperature."), cvE])
    ]));
    root.appendChild(h("div", { class: "eq-controls" }, [cN.el, cJ.el, cB.el, cH.el, cT.el, h("div", { class: "eq-buttons" }, [bG])]));
    root.appendChild(readout);
    function spin(c, i) { return (c >> i) & 1 ? 1 : -1; }
    function E(c) {
      var e = 0, nb = bc === "ring" ? N : N - 1;
      if (N === 2 && bc === "ring") nb = 1;            // two spins: one bond
      for (var i = 0; i < nb; i++) e -= J * spin(c, i) * spin(c, (i + 1) % N);
      for (i = 0; i < N; i++) e -= hv * spin(c, i);
      return Math.round(e * 1000) / 1000;
    }
    function rebuild() {
      N = cN.get(); J = +cJ.get(); bc = cB.get(); hv = cH.get();
      var map = {};
      for (var c = 0; c < (1 << N); c++) { var e = E(c); (map[e] = map[e] || []).push(c); }
      levels = Object.keys(map).map(Number).sort(function (a, b) { return a - b; }).map(function (e) { return { E: e, states: map[e] }; });
      if (cfg === undefined || cfg >= (1 << N)) cfg = 0;
      draw();
    }
    cvR.addEventListener("click", function (ev) {
      var r = cvR.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top, W = r.width, cx = W / 2, cy = W / 2, R = W * 0.34;
      for (var i = 0; i < N; i++) {
        var a = -Math.PI / 2 + 2 * Math.PI * i / N, px = cx + R * Math.cos(a), py = cy + R * Math.sin(a);
        if (Math.hypot(x - px, y - py) < W * 0.08) { cfg ^= (1 << i); draw(); return; }
      }
    });
    function draw() {
      var c = fit(cvR, 1), ctx = c.ctx, W = c.w, cx = W / 2, cy = W / 2, R = W * 0.34, ink = textColor(root);
      var pts = []; for (var i = 0; i < N; i++) { var a = -Math.PI / 2 + 2 * Math.PI * i / N; pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
      var nb = bc === "ring" ? (N === 2 ? 1 : N) : N - 1, frustrated = 0;
      for (i = 0; i < nb; i++) {
        var j = (i + 1) % N, bad = J * spin(cfg, i) * spin(cfg, j) < 0; if (bad) frustrated++;
        ctx.strokeStyle = bad ? COLOR_B : "rgba(138,138,138,0.6)"; ctx.lineWidth = bad ? 4 : 2;
        ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[j][0], pts[j][1]); ctx.stroke();
      }
      for (i = 0; i < N; i++) {
        var up = spin(cfg, i) > 0, rr = W * 0.06;
        ctx.fillStyle = up ? COLOR_A : "#ffffff"; ctx.strokeStyle = COLOR_A; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(pts[i][0], pts[i][1], rr, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = up ? "#fff" : COLOR_A; ctx.lineWidth = 2.5; ctx.beginPath();
        var d = up ? -1 : 1; ctx.moveTo(pts[i][0], pts[i][1] - d * rr * 0.6); ctx.lineTo(pts[i][0], pts[i][1] + d * rr * 0.6);
        ctx.moveTo(pts[i][0] - rr * 0.35, pts[i][1] + d * rr * 0.2); ctx.lineTo(pts[i][0], pts[i][1] + d * rr * 0.6); ctx.lineTo(pts[i][0] + rr * 0.35, pts[i][1] + d * rr * 0.2); ctx.stroke();
      }
      ctx.fillStyle = ink; ctx.font = "13px system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("E = " + fmtE(E(cfg)), cx, cy);
      // levels
      var T = cT.get(), e0 = levels[0].E, Z = 0;
      levels.forEach(function (l) { l.w = l.states.length * Math.exp(-(l.E - e0) / T); Z += l.w; });
      var cc = fit(cvE, 1), cx2 = cc.ctx, W2 = cc.w, H2 = cc.h, gmax = 0;
      levels.forEach(function (l) { gmax = Math.max(gmax, l.states.length); });
      var Emin = levels[0].E, Emax = levels[levels.length - 1].E, top = 14, bot = H2 - 14, left = 64;
      function Y(e) { return Emax === Emin ? (top + bot) / 2 : bot - (e - Emin) / (Emax - Emin) * (bot - top); }
      cx2.font = "11px system-ui, sans-serif"; cx2.textBaseline = "middle";
      var cur = E(cfg);
      levels.forEach(function (l) {
        var y = Y(l.E), len = (W2 - left - 60) * l.states.length / gmax, hh = Math.max(3, Math.min(10, (bot - top) / levels.length * 0.6));
        cx2.fillStyle = "rgba(37,125,224," + (0.15 + 0.85 * l.w / Z) + ")"; cx2.fillRect(left, y - hh / 2, Math.max(2, len), hh);
        if (Math.abs(l.E - cur) < 1e-9) { cx2.strokeStyle = COLOR_B; cx2.lineWidth = 2; cx2.strokeRect(left - 2, y - hh / 2 - 2, Math.max(2, len) + 4, hh + 4); }
        cx2.fillStyle = ink; cx2.globalAlpha = 0.75; cx2.textAlign = "right"; cx2.fillText(fmtE(l.E), left - 6, y);
        cx2.textAlign = "left"; cx2.fillText("g = " + l.states.length, left + Math.max(2, len) + 6, y); cx2.globalAlpha = 1;
      });
      var Eav = 0; levels.forEach(function (l) { Eav += l.E * l.w / Z; });
      var lnZ = Math.log(Z) - e0 / T;
      readout.innerHTML = "Ground state: E<sub>0</sub> = " + fmtE(levels[0].E) + ", degeneracy <b>" + levels[0].states.length + "</b>" +
        (levels.length > 1 ? " &nbsp;·&nbsp; first excited: E<sub>1</sub> = " + fmtE(levels[1].E) + " (g = " + levels[1].states.length + "), gap " + fmtE(levels[1].E - levels[0].E) : "") +
        " &nbsp;·&nbsp; this configuration: " + frustrated + " unhappy bond" + (frustrated === 1 ? "" : "s") +
        " &nbsp;·&nbsp; at k<sub>B</sub>T = " + T.toFixed(2) + "|J|: ln Z = " + lnZ.toFixed(3) + ", ⟨E⟩ = " + Eav.toFixed(3) + "|J|, S/k<sub>B</sub> = " + (lnZ + Eav / T).toFixed(3);
    }
    function fmtE(e) { var a = Math.abs(e) < 1e-9 ? 0 : e; return (Math.round(a * 10) / 10) + "|J|"; }
    rebuild();
    window.addEventListener("resize", draw);
  }

  // ---------- boot ----------
  function boot() {
    injectStyles();
    var demos = { "ising-2d": ising2d, "ising-1d": ising1d, "mean-field": meanField, "ising-ring": isingRing };
    document.querySelectorAll(".eq-demo[data-demo]").forEach(function (el) {
      var f = demos[el.getAttribute("data-demo")];
      if (f && !el.dataset.ready) { el.dataset.ready = "1"; f(el); }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
