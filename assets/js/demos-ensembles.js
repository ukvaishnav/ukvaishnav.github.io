/*
  Interactive demos for the ensemble and quantum-statistics chapters of the
  Thermodynamics and Statistical Mechanics course.

  Usage in a page:
    <div class="eq-demo" data-demo="liouville"></div>
    <div class="eq-demo" data-demo="einstein-contact"></div>
    <div class="eq-demo" data-demo="boltzmann-exchange"></div>
    <div class="eq-demo" data-demo="canonical-levels"></div>
    <div class="eq-demo" data-demo="open-subvolume"></div>
    <div class="eq-demo" data-demo="quantum-ladder"></div>
    <div class="eq-demo" data-demo="fermi-gas"></div>
    <div class="eq-demo" data-demo="bose-gas"></div>
    <div class="eq-demo" data-demo="planck"></div>
    <script src="/assets/js/demos-ensembles.js" defer></script>

  Self-contained: it does not need demos.js, and can be loaded alongside it
  (both inject the same base styles once).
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
  // Liouville's theorem: a blob of pendulum states in phase space
  // =====================================================================
  function liouville(root) {
    var DT = 0.02, MAXB = 9000, NIN = 1500;
    var STARTS = {
      small: { th: 0.7, p: 0, r: 0.28, label: "small oscillations" },
      large: { th: 2.1, p: 0, r: 0.3, label: "large oscillations" },
      sep: { th: 0, p: 2.0, r: 0.32, label: "straddling the separatrix" }
    };
    var bs, bth, bp, ith, ip, nstep, area0, gamma, start, capped;

    var cv = h("canvas", { role: "img", "aria-label": "Phase space of a pendulum with an evolving cloud of states" });
    var readout = h("div", { class: "eq-readout" });
    var cS = select("Starting cloud", [["small", "small oscillations"], ["large", "large oscillations"], ["sep", "straddling the separatrix"]], "large", reset);
    var cG = slider("Friction γ", 0, 0.3, 0.01, 0, function (v) { return v === 0 ? "0 (Hamiltonian)" : v.toFixed(2); }, function () { reset(); });
    var STOPS = [1, 2, 5, 10, 20, 50];
    var cV = slider("Speed", 0, STOPS.length - 1, 1, 2, function (v) { return STOPS[v] + " steps/frame"; }, function () {});
    var bRun = button("Start", function () { setRunning(!st.running); });
    var bReset = button("Reset", function () { reset(); });
    function setRunning(v) { st.running = v; bRun.textContent = v ? "Pause" : (nstep ? "Resume" : "Start"); }

    root.appendChild(cap("Phase space (θ, p) of a pendulum, H = p<sup>2</sup>/2 − cos θ. Grey curves are orbits of constant energy; the dashed curve is the separatrix between swinging and rotating motion. Each dot is one member of the ensemble; the blue curve is the boundary of the cloud."));
    root.appendChild(cv);
    root.appendChild(h("div", { class: "eq-controls" }, [cS.el, cG.el, cV.el, h("div", { class: "eq-buttons" }, [bRun, bReset])]));
    root.appendChild(readout);

    function rhsStep(th, p) {   // one step of size DT: kick-drift-kick, then friction
      p -= 0.5 * DT * Math.sin(th); th += DT * p; p -= 0.5 * DT * Math.sin(th);
      if (gamma > 0) p *= Math.exp(-gamma * DT);
      return [th, p];
    }
    function initPoint(s) { var a = 2 * Math.PI * s; return [start.th + start.r * Math.cos(a), start.p + start.r * Math.sin(a)]; }
    function reset() {
      start = STARTS[cS.get()]; gamma = cG.get(); nstep = 0; capped = false;
      bs = []; bth = []; bp = [];
      var nb = 240;
      for (var i = 0; i < nb; i++) { var s = i / nb, q = initPoint(s); bs.push(s); bth.push(q[0]); bp.push(q[1]); }
      ith = new Float64Array(NIN); ip = new Float64Array(NIN);
      for (var k = 0; k < NIN; k++) {
        var rr = start.r * Math.sqrt(Math.random()), a = 2 * Math.PI * Math.random();
        ith[k] = start.th + rr * Math.cos(a); ip[k] = start.p + rr * Math.sin(a);
      }
      area0 = polyArea();
      if (st) setRunning(false);
      draw();
    }
    function polyArea() {
      var A = 0, n = bth.length;
      for (var i = 0; i < n; i++) { var j = (i + 1) % n; A += bth[i] * bp[j] - bth[j] * bp[i]; }
      return Math.abs(A) / 2;
    }
    function evolveFromStart(s) {
      var q = initPoint(s);
      for (var k = 0; k < nstep; k++) q = rhsStep(q[0], q[1]);
      return q;
    }
    function step() {
      var i, q;
      for (i = 0; i < bth.length; i++) { q = rhsStep(bth[i], bp[i]); bth[i] = q[0]; bp[i] = q[1]; }
      for (i = 0; i < NIN; i++) { q = rhsStep(ith[i], ip[i]); ith[i] = q[0]; ip[i] = q[1]; }
      nstep++;
      // keep the boundary resolved: insert points where neighbours have drifted apart
      if (!capped && nstep % 5 === 0) {
        var nbs = [bs[0]], nth = [bth[0]], np = [bp[0]];
        for (i = 0; i < bth.length; i++) {
          var j = (i + 1) % bth.length;
          var d = Math.hypot(bth[j] - bth[i], bp[j] - bp[i]);
          if (d > 0.06 && bth.length + nth.length < MAXB) {
            var s1 = bs[i], s2 = j === 0 ? 1 : bs[j], sm = 0.5 * (s1 + s2);
            q = evolveFromStart(sm % 1);
            nbs.push(sm % 1); nth.push(q[0]); np.push(q[1]);
          }
          if (j !== 0) { nbs.push(bs[j]); nth.push(bth[j]); np.push(bp[j]); }
        }
        bs = nbs; bth = nth; bp = np;
        if (bth.length >= MAXB - 10) capped = true;
      }
    }
    function wrap(t) { t = (t + Math.PI) % (2 * Math.PI); if (t < 0) t += 2 * Math.PI; return t - Math.PI; }
    function draw() {
      var c = fit(cv, 0.52);
      var f = axes(c, root, { x0: -Math.PI, x1: Math.PI, y0: -3, y1: 3, xLabel: "angle θ", yLabel: "momentum p",
        xt: [[-Math.PI, "−π"], [-Math.PI / 2, "−π/2"], [0, "0"], [Math.PI / 2, "π/2"], [Math.PI, "π"]] });
      var ctx = c.ctx, xs = linspace(-Math.PI, Math.PI, 200);
      [-0.8, -0.4, 0, 0.5, 1, 1.6, 2.5].forEach(function (E) {
        [1, -1].forEach(function (sg) {
          var ys = xs.map(function (t) { var v = 2 * (E + Math.cos(t)); return v >= 0 ? sg * Math.sqrt(v) : NaN; });
          curve(f, xs, ys, E === 1 ? COLOR_REF : "rgba(138,138,138,0.35)", E === 1 ? 1.5 : 1, E === 1 ? [5, 4] : null);
        });
      });
      clipPlot(f);
      ctx.fillStyle = "rgba(37,125,224,0.45)";
      for (var k = 0; k < NIN; k++) ctx.fillRect(f.X(wrap(ith[k])) - 1, f.Y(ip[k]) - 1, 2, 2);
      ctx.strokeStyle = COLOR_A; ctx.lineWidth = 1.4; ctx.beginPath();
      for (var i = 0; i <= bth.length; i++) {
        var j = i % bth.length, x = wrap(bth[j]), y = bp[j];
        if (i === 0) ctx.moveTo(f.X(x), f.Y(y));
        else {
          var xp = wrap(bth[(i - 1) % bth.length]);
          if (Math.abs(x - xp) > Math.PI) ctx.moveTo(f.X(x), f.Y(y)); else ctx.lineTo(f.X(x), f.Y(y));
        }
      }
      ctx.stroke(); ctx.restore();
      var t = nstep * DT, ratio = polyArea() / area0;
      readout.innerHTML = "time t = " + t.toFixed(1) + " &nbsp;·&nbsp; area of the cloud / initial area = <b>" + ratio.toFixed(3) + "</b>" +
        (gamma > 0 ? " &nbsp;·&nbsp; prediction with friction, e<sup>−γt</sup> = " + Math.exp(-gamma * t).toFixed(3) : " &nbsp;·&nbsp; Liouville: exactly 1") +
        " &nbsp;·&nbsp; boundary points: " + fmtInt(bth.length) + (capped ? " (limit reached: the boundary is now too long to follow accurately)" : "");
    }
    var st = runner(root, function () { for (var k = 0; k < STOPS[cV.get()]; k++) step(); }, draw, function () { return 60; });
    reset();
    window.addEventListener("resize", draw);
  }

  // =====================================================================
  // Quanta shared among Einstein oscillators (microcanonical / canonical)
  //   mode "contact":  two solids A and B in thermal contact
  //   mode "bath":     one solid; the distribution of a single oscillator's energy
  // Move: pick oscillators i and j uniformly at random; if i has a quantum,
  // move it to j. The move and its reverse have equal probability, so every
  // microstate with the given total is equally likely in the long run.
  // =====================================================================
  function einsteinExchange(root, mode) {
    var contact = mode === "contact";
    var STOPS = [1, 10, 100, 1000, 3000, 10000, 30000, 100000];
    var NA, NB, N, q, n, qA, stepCount, hist, stride, counts, samples, popAcc, popSamples, lastI = -1, lastJ = -1;

    var boxCv = h("canvas", { role: "img", "aria-label": "Quanta held by each oscillator" });
    var c2 = h("canvas", { role: "img", "aria-label": contact ? "Energy of solid A against time" : "Distribution of the number of quanta in one oscillator" });
    var c3 = h("canvas", { role: "img", "aria-label": contact ? "Histogram of the energy of solid A with the exact prediction" : "The same distribution on a logarithmic scale" });
    var readout = h("div", { class: "eq-readout" });
    var cap2 = cap(""), cap3 = cap("");
    var controls = [];
    var cNA, cNB, cN, cQ;
    if (contact) {
      cNA = select("Oscillators in A, N<sub>A</sub>", [["50", "50"], ["100", "100"], ["200", "200"], ["400", "400"]], "100", reset);
      cNB = select("Oscillators in B, N<sub>B</sub>", [["50", "50"], ["100", "100"], ["200", "200"], ["400", "400"]], "200", reset);
      cQ = select("Total quanta, q", [["60", "60"], ["150", "150"], ["300", "300"], ["600", "600"]], "300", reset);
      controls = [cNA.el, cNB.el, cQ.el];
    } else {
      cN = select("Oscillators, N", [["100", "100"], ["300", "300"], ["1000", "1000"], ["3000", "3000"]], "300", reset);
      cQ = select("Quanta per oscillator, q/N", [["0.25", "0.25"], ["0.5", "0.5"], ["1", "1"], ["2", "2"], ["4", "4"]], "1", reset);
      controls = [cN.el, cQ.el];
    }
    var cV = slider("Speed", 0, STOPS.length - 1, 1, contact ? 5 : 6, function (v) { return STOPS[v].toLocaleString("en-US") + " moves/s"; }, function () {});
    var cStart = contact ? select("Start with", [["A", "all quanta in A"], ["B", "all quanta in B"], ["even", "quanta spread evenly"]], "A", reset)
                         : select("Start with", [["even", "the same number of quanta in every oscillator"], ["one", "all quanta in one oscillator"]], "even", reset);
    var bRun = button("Start", function () { setRunning(!st.running); });
    var bReset = button("Reset", function () { reset(); });
    function setRunning(v) { st.running = v; st.acc = 0; bRun.textContent = v ? "Pause" : (stepCount ? "Resume" : "Start"); }

    if (contact) {
      root.appendChild(h("div", { class: "eq-panels" }, [
        h("div", null, [cap("Each column is one oscillator; its height is the number of quanta it holds. Solid A is blue, solid B is orange."), boxCv,
          cap("Energy of A, q<sub>A</sub>, against the number of moves"),
          legend([{ color: COLOR_A, label: "q<sub>A</sub>" }, { kind: "ref", label: "most probable value, q N<sub>A</sub>/(N<sub>A</sub> + N<sub>B</sub>)" }]), c2]),
        h("div", null, [cap3, legend([{ kind: "bar", color: COLOR_A, label: "fraction of moves (after first reaching the peak)" }, { color: COLOR_INK2, label: "Ω<sub>A</sub>Ω<sub>B</sub>/Ω<sub>total</sub>" }]), c3])
      ]));
    } else {
      root.appendChild(h("div", { class: "eq-panels" }, [
        h("div", null, [cap("Each column is one oscillator; its height is the number of quanta it holds. The orange column is the one we single out as “the system”; all the others are its reservoir."), boxCv]),
        h("div", { class: "eq-stack" }, [cap2, legend([{ kind: "bar", color: COLOR_A, label: "simulation, all oscillators" }, { kind: "dot", color: COLOR_B, label: "the orange oscillator, over time" }, { color: COLOR_INK2, label: "Boltzmann: (1 − x)x<sup>n</sup>" }]), c2,
          cap("Same data, logarithmic scale: the Boltzmann distribution is a straight line, ln P(n) = const − nħω/k<sub>B</sub>T"), c3])
      ]));
    }
    root.appendChild(h("div", { class: "eq-controls" }, controls.concat([cStart.el, cV.el, h("div", { class: "eq-buttons" }, [bRun, bReset])])));
    root.appendChild(readout);

    var ownCounts, ownSamples, burn = 0;
    function reset() {
      if (contact) { NA = +cNA.get(); NB = +cNB.get(); N = NA + NB; q = +cQ.get(); }
      else { N = +cN.get(); NA = 1; NB = N - 1; q = Math.round(+cQ.get() * N); }
      n = new Int32Array(N);
      var s = cStart.get();
      if (s === "even") { for (var k = 0; k < q; k++) n[k % N]++; }
      else if (s === "B") { for (k = 0; k < q; k++) n[NA + (k % NB)]++; }
      else if (s === "A") { for (k = 0; k < q; k++) n[k % NA]++; }
      else { n[N - 1] = q; }
      qA = 0; for (k = 0; k < NA; k++) qA += n[k];
      stepCount = 0; hist = [qA]; stride = 1;
      counts = new Float64Array(q + 1); samples = 0; reached = s === "even" || Math.abs(qA - q * NA / N) < 1;
      popAcc = new Float64Array(q + 1); popSamples = 0; ownCounts = new Float64Array(q + 1); ownSamples = 0;
      burn = 30 * N + (s === "one" ? 2 * q * N : 0);
      lastI = lastJ = -1;
      if (st) setRunning(false);
      draw();
    }
    var reached = false;
    function step() {
      var i = (Math.random() * N) | 0, j = (Math.random() * N) | 0;
      if (n[i] > 0 && i !== j) {
        n[i]--; n[j]++; lastI = i; lastJ = j;
        if (i < NA) qA--; if (j < NA) qA++;
      }
      stepCount++;
      if (contact) {
        if (!reached && Math.abs(qA - q * NA / N) < 1) reached = true;
        if (reached) { counts[qA]++; samples++; }
        if (stepCount % stride === 0) {
          hist.push(qA);
          if (hist.length > 900) { hist = hist.filter(function (_, k) { return k % 2 === 0; }); stride *= 2; }
        }
      } else {
        if (stepCount < burn) return;
        ownCounts[Math.min(q, n[0])]++; ownSamples++;
        if (stepCount % N === 0) {   // a snapshot of all oscillators every N moves
          for (var k = 0; k < N; k++) popAcc[n[k]]++;
          popSamples += N;
        }
      }
    }

    function drawBox() {
      var c = fit(boxCv, contact ? 0.5 : 0.62), ctx = c.ctx, W = c.w, H = c.h, ink = textColor(root);
      var nmax = 0; for (var k = 0; k < N; k++) if (n[k] > nmax) nmax = n[k];
      var top = Math.max(8, nmax), bw = (W - 4) / N;
      for (k = 0; k < N; k++) {
        var hh = n[k] / top * (H - 18);
        ctx.fillStyle = contact ? (k < NA ? COLOR_A : COLOR_B) : (k === 0 ? COLOR_B : COLOR_A);
        if (!contact && k === 0) { var w0 = Math.max(4, bw); ctx.fillRect(2, H - 2 - Math.max(hh, 1.5), w0, Math.max(hh, 1.5)); continue; }
        ctx.fillRect(2 + k * bw, H - 2 - hh, Math.max(0.8, bw - (bw > 3 ? 0.6 : 0)), hh);
      }
      ctx.strokeStyle = ink; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(2, H - 2); ctx.lineTo(W - 2, H - 2); ctx.stroke();
      if (contact) { ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(2 + NA * bw, 2); ctx.lineTo(2 + NA * bw, H - 2); ctx.stroke(); ctx.setLineDash([]); }
      ctx.globalAlpha = 1; ctx.font = "600 12px system-ui, sans-serif"; ctx.textBaseline = "top";
      if (contact) {
        ctx.fillStyle = COLOR_A; ctx.textAlign = "left"; ctx.fillText("A: " + qA + " quanta", 6, 2);
        ctx.fillStyle = COLOR_B; ctx.textAlign = "right"; ctx.fillText("B: " + (q - qA) + " quanta", W - 6, 2);
      } else {
        ctx.fillStyle = COLOR_B; ctx.textAlign = "left"; ctx.fillText("system: n = " + n[0], 6, 2);
        ctx.fillStyle = ink; ctx.globalAlpha = 0.6; ctx.textAlign = "right"; ctx.font = "11px system-ui, sans-serif"; ctx.fillText("tallest column: " + nmax, W - 6, 2); ctx.globalAlpha = 1;
      }
    }
    function lnOmega(qq, NN) { return lnBinom(qq + NN - 1, qq); }
    function exactContact() {
      var lw = new Float64Array(q + 1), mx = -Infinity;
      for (var a = 0; a <= q; a++) { lw[a] = lnOmega(a, NA) + lnOmega(q - a, NB); if (lw[a] > mx) mx = lw[a]; }
      var s = 0; for (a = 0; a <= q; a++) { lw[a] = Math.exp(lw[a] - mx); s += lw[a]; }
      for (a = 0; a <= q; a++) lw[a] /= s;
      return lw;
    }
    function drawContact() {
      var c = fit(c2, 0.5), xMax = Math.max(stepCount, 10);
      var f = axes(c, root, { x0: 0, x1: xMax, y0: 0, y1: q, xt: [[0, "0"], [xMax / 2, fmtInt(xMax / 2)], [xMax, fmtInt(xMax)]] });
      hline(f, q * NA / N);
      var xs = hist.map(function (_, k) { return k * stride; }).concat([stepCount]), ys = hist.concat([qA]);
      curve(f, xs, ys, COLOR_A, 1.6);
      // histogram
      var P = exactContact(), mean = q * NA / N, sd = 0;
      for (var a = 0; a <= q; a++) sd += P[a] * (a - mean) * (a - mean);
      sd = Math.sqrt(sd);
      var lo = Math.max(0, Math.floor(mean - 5 * sd)), hi = Math.min(q, Math.ceil(mean + 5 * sd));
      var ymax = 0; for (a = lo; a <= hi; a++) { ymax = Math.max(ymax, P[a]); if (samples) ymax = Math.max(ymax, counts[a] / samples); }
      ymax *= 1.1;
      var cc = fit(c3, 0.78);
      var g = axes(cc, root, { x0: lo - 0.5, x1: hi + 0.5, y0: 0, y1: ymax, xLabel: "q_A, quanta in solid A", L: 48, xTicks: 5,
        yFmt: function (v, s) { return (100 * v).toFixed(s * 100 < 1 ? 1 : 0) + "%"; } });
      var ctx = cc.ctx;
      if (samples) {
        ctx.fillStyle = COLOR_A; ctx.globalAlpha = 0.75;
        for (a = lo; a <= hi; a++) { var y = g.Y(counts[a] / samples); ctx.fillRect(g.X(a - 0.5) + 0.5, y, Math.max(1, g.X(a + 0.5) - g.X(a - 0.5) - 1), g.T + g.ph - y); }
        ctx.globalAlpha = 1;
      }
      var xs2 = [], ys2 = []; for (a = lo; a <= hi; a++) { xs2.push(a); ys2.push(P[a]); }
      curve(g, xs2, ys2, COLOR_INK2, 1.3);
      cap3.innerHTML = "How often each q<sub>A</sub> occurs, compared with the fraction of all microstates, Ω<sub>A</sub>(q<sub>A</sub>)Ω<sub>B</sub>(q − q<sub>A</sub>)/Ω<sub>total</sub>. Width: ±" + sd.toFixed(1) + " quanta about " + mean.toFixed(1) + ".";
      var tA = qA > 0 ? 1 / Math.log(1 + NA / qA) : 0, tB = q - qA > 0 ? 1 / Math.log(1 + NB / (q - qA)) : 0;
      var lnTot = lnOmega(q, N), lnNow = lnOmega(qA, NA) + lnOmega(q - qA, NB);
      readout.innerHTML = "Moves: " + fmtInt(stepCount) +
        " &nbsp;·&nbsp; temperatures from 1/T = ∂S/∂E: k<sub>B</sub>T<sub>A</sub>/ħω = " + tA.toFixed(2) + ", k<sub>B</sub>T<sub>B</sub>/ħω = " + tB.toFixed(2) +
        " &nbsp;·&nbsp; S/k<sub>B</sub> = ln(Ω<sub>A</sub>Ω<sub>B</sub>) = " + lnNow.toFixed(1) + " (ln Ω<sub>total</sub> = " + lnTot.toFixed(1) + ")" +
        " &nbsp;·&nbsp; probability of the current split: " + fmtSci(P[qA], 2);
    }
    function drawBath() {
      var nbar = q / N, x = nbar / (1 + nbar), kT = 1 / Math.log(1 + 1 / nbar);
      var nmax = Math.max(6, Math.ceil(Math.log(1e-4) / Math.log(x)));
      nmax = Math.min(nmax, q);
      var th = [], xs = []; for (var k = 0; k <= nmax; k++) { xs.push(k); th.push((1 - x) * Math.pow(x, k)); }
      var sim = [], own = [];
      for (k = 0; k <= nmax; k++) { sim.push(popSamples ? popAcc[k] / popSamples : NaN); own.push(ownSamples ? ownCounts[k] / ownSamples : NaN); }
      var nShow = Math.min(nmax, Math.max(8, Math.ceil(5 * (nbar + 1))));
      cap2.innerHTML = "Probability that an oscillator holds n quanta (energy nħω above its ground state)";
      [[c2, false], [c3, true]].forEach(function (pp) {
        var c = fit(pp[0], 0.42), lg = pp[1];
        var f = axes(c, root, { x0: -0.6, x1: (lg ? nmax : nShow) + 0.6, y0: lg ? 1e-4 : 0, y1: lg ? 1 : 1.12 * (1 - x), logY: lg,
          xLabel: lg ? "n" : "", L: 50, xTicks: 6, yFmt: function (v, s) { return (100 * v).toFixed(s * 100 < 1 ? 1 : 0) + "%"; } });
        var ctx = c.ctx, top = lg ? nmax : nShow, bw = Math.min(16, 0.7 * (f.X(1) - f.X(0)));
        clipPlot(f);
        ctx.fillStyle = COLOR_A; ctx.globalAlpha = 0.7;
        for (var k = 0; k <= top; k++) if (sim[k] > 0) { var y = f.Y(sim[k]); ctx.fillRect(f.X(k) - bw / 2, y, bw, f.T + f.ph - y); }
        ctx.globalAlpha = 1; ctx.restore();
        curve(f, xs, th, COLOR_INK2, 1.3);
        for (k = 0; k <= top; k++) if (own[k] > 0) dot(f, k, own[k], COLOR_B, 3);
      });
      readout.innerHTML = "Moves: " + fmtInt(stepCount) + " &nbsp;·&nbsp; mean quanta per oscillator q/N = " + nbar.toFixed(2) +
        " &nbsp;·&nbsp; x = e<sup>−ħω/k<sub>B</sub>T</sup> = ⟨n⟩/(1 + ⟨n⟩) = " + x.toFixed(3) + ", so k<sub>B</sub>T/ħω = " + kT.toFixed(2) +
        (stepCount < burn ? " &nbsp;·&nbsp; <b>letting the solid settle</b> before recording (" + Math.round(100 * stepCount / burn) + "%)" : " &nbsp;·&nbsp; snapshots recorded: " + fmtInt(popSamples / N));
    }
    function draw() { drawBox(); if (contact) drawContact(); else drawBath(); }

    var st = runner(root, step, draw, function () { return STOPS[cV.get()]; });
    reset();
    window.addEventListener("resize", draw);
  }

  // =====================================================================
  // Canonical ensemble: level populations, energy and heat capacity
  // =====================================================================
  function canonicalLevels(root) {
    var SPECTRA = {
      two: { name: "two levels", levels: function () { return [[0, 1], [1, 1]]; } },
      twodeg: { name: "two levels, upper one 3-fold degenerate", levels: function () { return [[0, 1], [1, 3]]; } },
      three: { name: "three equally spaced levels", levels: function () { return [[0, 1], [1, 1], [2, 1]]; } },
      osc: { name: "harmonic oscillator, ε_n = nΔ", levels: function () { var r = []; for (var k = 0; k < 400; k++) r.push([k, 1]); return r; } },
      rotor: { name: "rigid rotor, ε_J = J(J+1)Δ, g = 2J+1", levels: function () { var r = []; for (var J = 0; J < 90; J++) r.push([J * (J + 1), 2 * J + 1]); return r; } }
    };
    var TMIN = 0.05, TMAX = 20;
    function tOf(i) { return TMIN * Math.pow(TMAX / TMIN, i / 200); }
    var lev, curves;
    var cvL = h("canvas", { role: "img", "aria-label": "Energy levels with bars showing the probability of each level" });
    var cvU = h("canvas", { role: "img", "aria-label": "Average energy against temperature" });
    var cvC = h("canvas", { role: "img", "aria-label": "Heat capacity against temperature" });
    var readout = h("div", { class: "eq-readout" });
    var cS = select("Spectrum", Object.keys(SPECTRA).map(function (k) { return [k, SPECTRA[k].name]; }), "two", rebuild);
    var cT = slider("Temperature k<sub>B</sub>T/Δ", 0, 200, 1, 80, function (i) { return tOf(i).toFixed(tOf(i) < 1 ? 2 : 1); }, draw);
    root.appendChild(h("div", { class: "eq-panels" }, [
      h("div", null, [cap("Levels (energy in units of Δ). Each bar's length is the probability of finding the system in that level, g e<sup>−βε</sup>/Z."), cvL]),
      h("div", { class: "eq-stack" }, [cap("Average energy U = −∂ ln Z/∂β, per system, in units of Δ"), cvU,
        cap("Heat capacity C = (⟨E<sup>2</sup>⟩ − ⟨E⟩<sup>2</sup>)/k<sub>B</sub>T<sup>2</sup>, in units of k<sub>B</sub>"), cvC])
    ]));
    root.appendChild(h("div", { class: "eq-controls" }, [cS.el, cT.el]));
    root.appendChild(readout);

    function stats(T) {
      var Z = 0, E1 = 0, E2 = 0, e0 = lev[0][0];
      for (var k = 0; k < lev.length; k++) {
        var w = lev[k][1] * Math.exp(-(lev[k][0] - e0) / T);
        Z += w; E1 += w * lev[k][0]; E2 += w * lev[k][0] * lev[k][0];
        if (w < 1e-14 * Z && k > 3) break;
      }
      E1 /= Z; E2 /= Z;
      return { Z: Z * Math.exp(-e0 / T), U: E1, C: (E2 - E1 * E1) / (T * T), S: E1 / T + Math.log(Z) - e0 / T };
    }
    function rebuild() {
      lev = SPECTRA[cS.get()].levels();
      curves = { x: [], U: [], C: [] };
      for (var i = 0; i <= 200; i++) { var T = tOf(i), s = stats(T); curves.x.push(Math.log10(T)); curves.U.push(s.U); curves.C.push(s.C); }
      draw();
    }
    var LT = [[Math.log10(0.1), "0.1"], [0, "1"], [1, "10"]];
    function draw() {
      var T = tOf(cT.get()), s = stats(T), key = cS.get();
      // level diagram
      var c = fit(cvL, 0.9), ctx = c.ctx, ink = textColor(root);
      var shown = lev.slice(0, key === "rotor" ? 6 : key === "osc" ? 8 : lev.length);
      var emax = shown[shown.length - 1][0] || 1;
      var f = axes(c, root, { x0: 0, x1: 1, y0: -0.08 * emax, y1: emax * 1.12, L: 40, xLabel: "probability of the level",
        xt: [[0, "0"], [0.5, "0.5"], [1, "1"]], yt: shown.map(function (l) { return [l[0], String(l[0])]; }).filter(function (t, k, a) { return k === 0 || f0(a, k); }) });
      function f0(a, k) { return emax < 12 || k % 2 === 0; }
      var Zr = 0, e0 = lev[0][0];
      for (var k = 0; k < lev.length; k++) Zr += lev[k][1] * Math.exp(-(lev[k][0] - e0) / T);
      var bh = Math.max(4, Math.min(14, f.ph / (shown.length * 2.2)));
      shown.forEach(function (l) {
        var p = l[1] * Math.exp(-(l[0] - e0) / T) / Zr, y = f.Y(l[0]);
        ctx.fillStyle = COLOR_A; ctx.globalAlpha = 0.8; ctx.fillRect(f.X(0), y - bh / 2, f.X(p) - f.X(0), bh); ctx.globalAlpha = 1;
        ctx.fillStyle = ink; ctx.globalAlpha = 0.75; ctx.font = "11px system-ui, sans-serif"; ctx.textBaseline = "middle"; ctx.textAlign = "left";
        ctx.fillText((100 * p).toFixed(p < 0.001 ? 3 : 1) + "%" + (l[1] > 1 ? "  (g = " + l[1] + ")" : ""), f.X(p) + 6, y);
        ctx.globalAlpha = 1;
      });
      if (shown.length < lev.length) label(f, "… higher levels not shown", f.X(0.45), f.Y(emax * 1.08), COLOR_REF);
      hline(f, s.U, COLOR_B); label(f, "U", f.X(0.96), f.Y(s.U) - 8, COLOR_B, "right");
      // U(T), C(T)
      var ux = curves.x, lx = Math.log10(T);
      var Umax = Math.max.apply(null, curves.U.slice(0, 201)) * 1.08 || 1;
      var g1 = axes(fit(cvU, 0.36), root, { x0: Math.log10(TMIN), x1: Math.log10(TMAX), y0: 0, y1: Umax, xt: LT });
      curve(g1, ux, curves.U, COLOR_A); vline(g1, lx); dot(g1, lx, s.U, COLOR_B);
      var Cmax = Math.max(1.1, Math.max.apply(null, curves.C) * 1.12);
      var g2 = axes(fit(cvC, 0.36), root, { x0: Math.log10(TMIN), x1: Math.log10(TMAX), y0: 0, y1: Cmax, xt: LT, xLabel: "k_BT/Δ  (logarithmic scale)" });
      curve(g2, ux, curves.C, COLOR_A); vline(g2, lx); dot(g2, lx, s.C, COLOR_B);
      if (key === "osc" || key === "rotor") { hline(g2, 1, COLOR_REF, [2, 3]); label(g2, "classical (equipartition): 1", g2.X(Math.log10(TMAX)) - 4, g2.Y(1) - 8, COLOR_REF, "right"); }
      readout.innerHTML = "k<sub>B</sub>T/Δ = " + T.toFixed(T < 1 ? 3 : 2) + " &nbsp;·&nbsp; Z = " + fmtSci(s.Z, 4) +
        " &nbsp;·&nbsp; U/Δ = " + s.U.toFixed(3) + " &nbsp;·&nbsp; C/k<sub>B</sub> = " + s.C.toFixed(3) +
        " &nbsp;·&nbsp; S/k<sub>B</sub> = U/k<sub>B</sub>T + ln Z = " + s.S.toFixed(3);
    }
    rebuild();
    window.addEventListener("resize", draw);
  }

  // =====================================================================
  // Grand canonical: particles in an open sub-region of a lattice gas
  // =====================================================================
  function openSubvolume(root) {
    var L = 40, M = L * L;
    var STOPS = [1, 10, 30, 100, 300, 1000];
    var NP, occ, px, py, kSide, m, rho, excl, counts, samples, sweeps, sum, sum2;
    var cv = h("canvas", { role: "img", "aria-label": "Lattice of cells with particles and a highlighted sub-region" });
    var ch = h("canvas", { role: "img", "aria-label": "Histogram of the number of particles in the sub-region" });
    var readout = h("div", { class: "eq-readout" });
    var capH = cap("");
    var cMode = select("Particles", [["free", "pass through each other (ideal gas)"], ["excl", "exclude each other (at most one per cell)"]], "free", reset);
    var cRho = slider("Particles per cell, ρ", 0.05, 0.8, 0.05, 0.3, function (v) { return v.toFixed(2); }, reset);
    var cK = slider("Side of the sub-region (cells)", 2, 30, 1, 8, function (v) { return v + " × " + v + " = " + v * v + " cells"; }, reset);
    var cV = slider("Speed", 0, STOPS.length - 1, 1, 4, function (v) { return STOPS[v] + " sweeps/s"; }, function () {});
    var bRun = button("Start", function () { setRunning(!st.running); });
    var bReset = button("Reset", function () { reset(); });
    function setRunning(v) { st.running = v; st.acc = 0; bRun.textContent = v ? "Pause" : (sweeps ? "Resume" : "Start"); }
    root.appendChild(h("div", { class: "eq-panels" }, [
      h("div", null, [cap("A 40 × 40 lattice with periodic boundaries. Each particle hops to a random neighbouring cell; in the exclusion mode the hop is refused if that cell is full. The framed square is the open system; the rest of the lattice is its reservoir."), cv]),
      h("div", null, [capH, legend([{ kind: "bar", color: COLOR_A, label: "simulation" }, { color: COLOR_INK2, label: "exact for this lattice" }, { kind: "ref", label: "Poisson with the same mean" }]), ch])
    ]));
    root.appendChild(h("div", { class: "eq-controls" }, [cMode.el, cRho.el, cK.el, cV.el, h("div", { class: "eq-buttons" }, [bRun, bReset])]));
    root.appendChild(readout);

    function inside(x, y) { var o = (L - kSide) >> 1; return x >= o && x < o + kSide && y >= o && y < o + kSide; }
    function reset() {
      excl = cMode.get() === "excl"; rho = cRho.get(); kSide = cK.get(); m = kSide * kSide;
      NP = Math.round(rho * M);
      occ = new Int32Array(M); px = new Int32Array(NP); py = new Int32Array(NP);
      if (excl) {
        var cells = []; for (var c = 0; c < M; c++) cells.push(c);
        for (var i = 0; i < NP; i++) { var r = i + ((Math.random() * (M - i)) | 0), t = cells[i]; cells[i] = cells[r]; cells[r] = t; }
        for (i = 0; i < NP; i++) { px[i] = cells[i] % L; py[i] = (cells[i] / L) | 0; occ[cells[i]]++; }
      } else {
        for (i = 0; i < NP; i++) { px[i] = (Math.random() * L) | 0; py[i] = (Math.random() * L) | 0; occ[py[i] * L + px[i]]++; }
      }
      counts = new Float64Array(Math.max(NP, m) + 1); samples = 0; sweeps = 0; sum = 0; sum2 = 0;
      if (st) setRunning(false);
      draw();
    }
    var DX = [1, -1, 0, 0], DY = [0, 0, 1, -1];
    function sweep() {
      for (var s = 0; s < NP; s++) {
        var i = (Math.random() * NP) | 0, d = (Math.random() * 4) | 0;
        var nx = (px[i] + DX[d] + L) % L, ny = (py[i] + DY[d] + L) % L;
        if (excl && occ[ny * L + nx] > 0) continue;
        occ[py[i] * L + px[i]]--; px[i] = nx; py[i] = ny; occ[ny * L + nx]++;
      }
      sweeps++;
      var nIn = count();
      counts[nIn]++; samples++; sum += nIn; sum2 += nIn * nIn;
    }
    function count() { var o = (L - kSide) >> 1, n = 0; for (var y = o; y < o + kSide; y++) for (var x = o; x < o + kSide; x++) n += occ[y * L + x]; return n; }
    function theory() {
      var P = [], mean, vr, nmax = excl ? Math.min(m, NP) : NP;
      for (var n = 0; n <= nmax; n++) {
        var lp = excl ? lnBinom(NP, n) + lnBinom(M - NP, m - n) - lnBinom(M, m)
                      : lnBinom(NP, n) + n * Math.log(m / M) + (NP - n) * Math.log(1 - m / M);
        P.push(isFinite(lp) ? Math.exp(lp) : 0);
      }
      mean = NP * m / M;
      vr = excl ? m * (NP / M) * (1 - NP / M) * (M - m) / (M - 1) : NP * (m / M) * (1 - m / M);
      return { P: P, mean: mean, vr: vr };
    }
    function draw() {
      var c = fit(cv, 1), ctx = c.ctx, W = c.w, ink = textColor(root), s = (W - 4) / L;
      for (var y = 0; y < L; y++) for (var x = 0; x < L; x++) {
        var o = occ[y * L + x]; if (!o) continue;
        ctx.fillStyle = inside(x, y) ? COLOR_A : "rgba(138,138,138,0.75)";
        var r = Math.min(s * 0.45, s * (0.28 + 0.07 * Math.min(o, 4)));
        ctx.beginPath(); ctx.arc(2 + (x + 0.5) * s, 2 + (y + 0.5) * s, r, 0, 2 * Math.PI); ctx.fill();
      }
      var off = (L - kSide) >> 1;
      ctx.strokeStyle = COLOR_B; ctx.lineWidth = 2; ctx.strokeRect(2 + off * s, 2 + off * s, kSide * s, kSide * s);
      ctx.strokeStyle = ink; ctx.globalAlpha = 0.3; ctx.lineWidth = 1; ctx.strokeRect(1.5, 1.5, W - 3, W - 3); ctx.globalAlpha = 1;
      var th = theory(), sd = Math.sqrt(th.vr);
      var lo = Math.max(0, Math.floor(th.mean - 4.5 * Math.max(sd, 1))), hi = Math.ceil(th.mean + 4.5 * Math.max(sd, 1));
      var ymax = 0, n;
      for (n = lo; n <= hi; n++) { ymax = Math.max(ymax, th.P[n] || 0, Math.exp(-th.mean + n * Math.log(th.mean) - lgamma(n + 1))); if (samples) ymax = Math.max(ymax, counts[n] / samples); }
      var cc = fit(ch, 0.8);
      var f = axes(cc, root, { x0: lo - 0.6, x1: hi + 0.6, y0: 0, y1: ymax * 1.1, xLabel: "N, particles in the sub-region", L: 48, xTicks: 6,
        yFmt: function (v, st2) { return (100 * v).toFixed(st2 * 100 < 1 ? 1 : 0) + "%"; } });
      var cx = cc.ctx;
      if (samples) {
        cx.fillStyle = COLOR_A; cx.globalAlpha = 0.7;
        for (n = lo; n <= hi; n++) { var yy = f.Y(counts[n] / samples); cx.fillRect(f.X(n - 0.5) + 0.5, yy, Math.max(1, f.X(n + 0.5) - f.X(n - 0.5) - 1), f.T + f.ph - yy); }
        cx.globalAlpha = 1;
      }
      var xs = [], ys = [], ps = [];
      for (n = lo; n <= hi; n++) { xs.push(n); ys.push(th.P[n] || 0); ps.push(Math.exp(-th.mean + n * Math.log(th.mean) - lgamma(n + 1))); }
      curve(f, xs, ps, COLOR_REF, 1.5, [5, 4]);
      curve(f, xs, ys, COLOR_INK2, 1.3);
      capH.innerHTML = "How often the open region holds N particles (one sample per sweep)";
      var mu = samples ? sum / samples : 0, vv = samples > 1 ? sum2 / samples - mu * mu : 0;
      readout.innerHTML = "Sweeps: " + fmtInt(sweeps) + " &nbsp;·&nbsp; ⟨N⟩ = " + mu.toFixed(2) + " (exact " + th.mean.toFixed(2) + ")" +
        " &nbsp;·&nbsp; σ<sub>N</sub><sup>2</sup>/⟨N⟩ = <b>" + (samples > 1 && mu > 0 ? (vv / mu).toFixed(3) : "–") + "</b> (exact " + (th.vr / th.mean).toFixed(3) +
        (excl ? "; ≈ 1 − ρ = " + (1 - NP / M).toFixed(2) + " for a small region" : "; Poisson: 1") + ")";
    }
    var st = runner(root, sweep, draw, function () { return STOPS[cV.get()]; });
    reset();
    window.addEventListener("resize", draw);
  }

  // =====================================================================
  // Quantum statistics on a ladder of levels (Metropolis Monte Carlo)
  //   Moving one particle from level i to level j changes the number of
  //   microstates W(n) and the energy. With W = prod C(g+n-1, n) (bosons),
  //   C(g, n) (fermions) or g^n/n! (Boltzmann counting), the acceptance ratio
  //   including the proposal asymmetry is
  //        (g_j + s n_j) / (g_i + s (n_i - 1)) * exp(-(e_j - e_i)/kT),
  //   with s = +1 (BE), -1 (FD), 0 (MB).
  // =====================================================================
  function quantumLadder(root) {
    var K = 40, STOPS = [1, 3, 10, 30, 100, 300, 1000];
    var g, n, lev, N, T, s, acc, accN, sweeps, stats, degMode;
    var cvL = h("canvas", { role: "img", "aria-label": "Energy levels with the particles in each" });
    var cvP = h("canvas", { role: "img", "aria-label": "Average occupation per state against energy, with the three distribution functions" });
    var readout = h("div", { class: "eq-readout" });
    var cS = select("Particles are", [["BE", "bosons (Bose–Einstein)"], ["FD", "fermions (Fermi–Dirac)"], ["MB", "distinguishable (Maxwell–Boltzmann)"]], "FD", reset);
    var cG = select("States per level, g", [["1", "g = 1 for every level"], ["2", "g = 2 for every level"], ["4", "g = 4 for every level"], ["grow", "g = i + 1 (grows with energy, like a 2D trap)"]], "2", reset);
    var cN = slider("Particles, N", 4, 60, 1, 30, String, reset);
    var TMIN = 0.1, TMAX = 30;
    function tOf(i) { return TMIN * Math.pow(TMAX / TMIN, i / 100); }
    var cT = slider("Temperature k<sub>B</sub>T/Δ", 0, 100, 1, 35, function (i) { return tOf(i).toFixed(tOf(i) < 1 ? 2 : 1); }, function () { T = tOf(cT.get()); clearAcc(); draw(); });
    var cY = select("Vertical scale", [["lin", "linear"], ["log", "logarithmic"]], "lin", function () { draw(); });
    var cV = slider("Speed", 0, STOPS.length - 1, 1, 3, function (v) { return STOPS[v] + " sweeps/s"; }, function () {});
    var bRun = button("Start", function () { setRunning(!st.running); });
    var bReset = button("Reset", function () { reset(); });
    function setRunning(v) { st.running = v; st.acc = 0; bRun.textContent = v ? "Pause" : (sweeps ? "Resume" : "Start"); }
    root.appendChild(h("div", { class: "eq-panels" }, [
      h("div", null, [cap("Levels ε<sub>i</sub> = iΔ, each with g<sub>i</sub> single-particle states (boxes, drawn when there are few). Dots are particles. Only the lower levels are drawn."), cvL]),
      h("div", null, [cap("Average number of particles per state, ⟨n<sub>i</sub>⟩/g<sub>i</sub>, against energy, averaged since the last change"),
        legend([{ kind: "dot", color: COLOR_A, label: "simulation" }, { color: COLOR_INK2, label: "distribution for the chosen particles, μ fitted to N" }, { kind: "ref", label: "the other two distributions, same N and T" }]), cvP])
    ]));
    root.appendChild(h("div", { class: "eq-controls" }, [cS.el, cG.el, cN.el, cT.el, cY.el, cV.el, h("div", { class: "eq-buttons" }, [bRun, bReset])]));
    root.appendChild(readout);

    function clearAcc() { acc = new Float64Array(K); accN = 0; }
    function reset() {
      stats = cS.get(); degMode = cG.get(); s = stats === "BE" ? 1 : stats === "FD" ? -1 : 0;
      g = new Int32Array(K); var cap0 = 0;
      for (var i = 0; i < K; i++) { g[i] = degMode === "grow" ? i + 1 : +degMode; cap0 += g[i]; }
      N = Math.min(cN.get(), stats === "FD" ? Math.floor(0.6 * cap0) : 1e9);
      if (N !== cN.get()) cN.set(N);
      T = tOf(cT.get());
      n = new Int32Array(K); lev = new Int32Array(N);
      var p = 0;
      for (i = 0; i < K && p < N; i++) {     // start in the ground state of the whole system
        var room = stats === "FD" ? g[i] : N;
        while (n[i] < room && p < N) { n[i]++; lev[p++] = i; }
      }
      sweeps = 0; clearAcc();
      if (st) setRunning(false);
      draw();
    }
    function sweep() {
      for (var k = 0; k < N; k++) {
        var p = (Math.random() * N) | 0, i = lev[p], d = 1 + ((Math.random() * 3) | 0);
        var j = Math.random() < 0.5 ? i - d : i + d;
        if (j < 0 || j >= K) continue;
        var num = g[j] + s * n[j], den = g[i] + s * (n[i] - 1);
        if (num <= 0) continue;
        var r = num / den * Math.exp(-(j - i) / T);
        if (r >= 1 || Math.random() < r) { n[i]--; n[j]++; lev[p] = j; }
      }
      sweeps++;
      if (sweeps > 20) { for (var q = 0; q < K; q++) acc[q] += n[q]; accN++; }
    }
    function occ(e, mu, kind) {
      var x = (e - mu) / T;
      if (kind === "FD") return 1 / (Math.exp(x) + 1);
      if (kind === "BE") return x > 0 ? 1 / Math.expm1(x) : Infinity;
      return Math.exp(-x);
    }
    function fitMu(kind) {
      function Nof(mu) { var t = 0; for (var i = 0; i < K; i++) t += g[i] * occ(i, mu, kind); return t; }
      if (kind === "MB") { var Z1 = 0; for (var i = 0; i < K; i++) Z1 += g[i] * Math.exp(-i / T); return T * Math.log(N / Z1); }
      if (kind === "BE") { var a = bisect(function (la) { return Nof(-Math.exp(la)) - N; }, -40, Math.log(K + 60 * T)); return -Math.exp(a); }
      var capFD = 0; for (i = 0; i < K; i++) capFD += g[i];
      if (N >= capFD) return Infinity;
      return bisect(function (mu) { return Nof(mu) - N; }, -60 * T - K, K + 60 * T);
    }
    function draw() {
      // level diagram
      var c = fit(cvL, 0.95), ctx = c.ctx, W = c.w, H = c.h, ink = textColor(root);
      var show = Math.min(K, 18), rowH = (H - 20) / show, x0 = 34;
      ctx.font = "11px system-ui, sans-serif"; ctx.textBaseline = "middle";
      for (var i = 0; i < show; i++) {
        var y = H - 12 - i * rowH - rowH / 2, gi = g[i];
        ctx.fillStyle = ink; ctx.globalAlpha = 0.6; ctx.textAlign = "right"; ctx.fillText(String(i), x0 - 8, y); ctx.globalAlpha = 1;
        var drawBoxes = gi <= 12, slotW = drawBoxes ? Math.min(30, (W - x0 - 10) / Math.max(gi, 1)) : 0;
        if (drawBoxes) {
          ctx.strokeStyle = ink; ctx.globalAlpha = 0.25; ctx.lineWidth = 1;
          for (var b = 0; b < gi; b++) ctx.strokeRect(x0 + b * slotW + 1, y - rowH * 0.42, slotW - 2, rowH * 0.84);
          ctx.globalAlpha = 1;
        } else {
          ctx.strokeStyle = ink; ctx.globalAlpha = 0.3; ctx.beginPath(); ctx.moveTo(x0, y + rowH * 0.4); ctx.lineTo(W - 4, y + rowH * 0.4); ctx.stroke(); ctx.globalAlpha = 1;
        }
        // particles: spread over the level's boxes (FD: one per box)
        var ni = n[i], r = Math.max(1.5, Math.min(4, rowH * 0.18));
        ctx.fillStyle = stats === "FD" ? COLOR_A : stats === "BE" ? COLOR_B : COLOR_C;
        var span = W - x0 - 10, per = Math.max(1, Math.floor(span / (2.3 * r)));
        for (var k = 0; k < ni; k++) {
          var px, py;
          if (drawBoxes && stats === "FD") { px = x0 + (k + 0.5) * slotW; py = y; }
          else if (drawBoxes) { var bx = k % gi, stack = Math.floor(k / gi), perBox = Math.max(1, Math.floor((slotW - 4) / (2.2 * r))); px = x0 + bx * slotW + 2 + r + (stack % perBox) * 2.2 * r; py = y - rowH * 0.25 + Math.floor(stack / perBox) * 2.2 * r; }
          else { px = x0 + 2 + r + (k % per) * 2.3 * r; py = y - rowH * 0.15 + Math.floor(k / per) * 2.3 * r; }
          if (py > y + rowH * 0.45) { ctx.fillStyle = ink; ctx.fillText("…", px, y + rowH * 0.3); break; }
          ctx.beginPath(); ctx.arc(px, py, r, 0, 2 * Math.PI); ctx.fill();
        }
        if (ni > 0 && (!drawBoxes || stats !== "FD")) { ctx.fillStyle = ink; ctx.globalAlpha = 0.65; ctx.textAlign = "right"; ctx.fillText(ni + "", W - 4, y - rowH * 0.25); ctx.globalAlpha = 1; }
      }
      // occupations
      var mu = fitMu(stats), mus = { BE: fitMu("BE"), FD: fitMu("FD"), MB: fitMu("MB") };
      var lg = cY.get() === "log";
      var data = [], ymax = 1.15, emax = Math.min(K - 1, Math.max(10, Math.ceil((isFinite(mus.FD) ? Math.max(mus.FD, 0) : 0) + 8 * T)));
      for (i = 0; i <= emax; i++) { var v = accN ? acc[i] / accN / g[i] : n[i] / g[i]; data.push(v); if (!lg) ymax = Math.max(ymax, Math.min(v * 1.1, 6)); }
      if (lg) { ymax = 1; data.forEach(function (v) { ymax = Math.max(ymax, v * 2); }); }
      var cc = fit(cvP, 0.8);
      var f = axes(cc, root, { x0: -0.5, x1: emax + 0.5, y0: lg ? 1e-3 : 0, y1: ymax, logY: lg, xLabel: "level energy ε_i/Δ", L: 46, xTicks: 6 });
      var xs = linspace(0, emax, 300);
      ["MB", "BE", "FD"].forEach(function (kind) {
        if (!isFinite(mus[kind])) return;
        var ys = xs.map(function (e) { return occ(e, mus[kind], kind); });
        if (kind === stats) return;
        curve(f, xs, ys, "rgba(138,138,138,0.75)", 1.3, [5, 4]);
        var lx = kind === "FD" ? Math.min(emax * 0.8, Math.max(1, mus.FD + 2 * T)) : Math.min(emax * 0.55, 3 * T + 1);
        var ly = occ(lx, mus[kind], kind);
        if (ly > (lg ? 1.2e-3 : 0.03) && ly < ymax) label(f, kind, f.X(lx) + 4, f.Y(ly) - 8, COLOR_REF);
      });
      if (isFinite(mu)) curve(f, xs, xs.map(function (e) { return occ(e, mu, stats); }), COLOR_INK2, 1.5);
      if (!lg) hline(f, 1, "rgba(138,138,138,0.5)", [2, 3]);
      clipPlot(f);
      data.forEach(function (v, k) { if (!lg || v > 0) dot(f, k, v, COLOR_A, 3.4); });
      f.ctx.restore();
      var U = 0; for (i = 0; i < K; i++) U += i * n[i];
      readout.innerHTML = "Sweeps: " + fmtInt(sweeps) + " (" + fmtInt(accN) + " averaged)" +
        " &nbsp;·&nbsp; N = " + N + " &nbsp;·&nbsp; μ/Δ = " + (isFinite(mu) ? mu.toFixed(2) : "–") +
        " &nbsp;·&nbsp; fraction in the lowest level: " + (accN ? (acc[0] / accN / N * 100).toFixed(1) : (n[0] / N * 100).toFixed(1)) + "%" +
        " &nbsp;·&nbsp; energy E/Δ = " + U;
    }
    var st = runner(root, sweep, draw, function () { return STOPS[cV.get()]; });
    reset();
    window.addEventListener("resize", draw);
  }

  // =====================================================================
  // Ideal Fermi gas at T > 0, in d = 1, 2, 3 dimensions. Units: eps_F = 1.
  // g(eps) d eps = (d/2) eps^(d/2 - 1) d eps (normalised to one particle);
  // with eps = u^2:  N = int d u^(d-1) f(u^2) du = 1.
  // =====================================================================
  function fermiGas(root) {
    var TMIN = 0.01, TMAX = 3, NT = 140, d, tab;
    function tOf(i) { return TMIN * Math.pow(TMAX / TMIN, i / 100); }
    var cv1 = h("canvas", { role: "img", "aria-label": "Fermi-Dirac occupation and the number of particles per unit energy" });
    var cv2 = h("canvas", { role: "img", "aria-label": "Chemical potential against temperature" });
    var cv3 = h("canvas", { role: "img", "aria-label": "Heat capacity against temperature" });
    var readout = h("div", { class: "eq-readout" });
    var cD = select("Dimension", [["3", "3D, g(ε) ∝ ε^1/2"], ["2", "2D, g(ε) constant"], ["1", "1D, g(ε) ∝ ε^−1/2"]], "3", build);
    var cT = slider("Temperature T/T<sub>F</sub>", 0, 100, 1, 30, function (i) { return tOf(i).toFixed(tOf(i) < 0.1 ? 3 : 2); }, draw);
    root.appendChild(h("div", { class: "eq-panels" }, [
      h("div", null, [cap("Occupation of a state, n̄(ε) (orange), and the number of particles per unit energy, g(ε)n̄(ε) (blue, shaded). The dashed curve is g(ε): the states available."), cv1]),
      h("div", { class: "eq-stack" }, [cap("Chemical potential μ/ε<sub>F</sub>"), legend([{ color: COLOR_A, label: "exact" }, { color: COLOR_A, dash: true, label: "Sommerfeld, low T" }, { kind: "ref", label: "classical gas" }]), cv2,
        cap("Heat capacity per particle, C<sub>V</sub>/Nk<sub>B</sub>"), cv3])
    ]));
    root.appendChild(h("div", { class: "eq-controls" }, [cD.el, cT.el]));
    root.appendChild(readout);

    function fermi(x) { return x > 40 ? Math.exp(-x) : 1 / (Math.exp(x) + 1); }
    function integrals(mu, t) {   // returns [N, U]
      var umax = Math.sqrt(Math.max(mu, 0) + 45 * t), M = 1200, hgt = umax / M, sN = 0, sU = 0;
      for (var k = 0; k <= M; k++) {
        var u = k * hgt, w = (k === 0 || k === M) ? 1 : (k % 2 ? 4 : 2);
        var occv = fermi((u * u - mu) / t), base = d * (d === 1 ? 1 : Math.pow(u, d - 1)) * occv;
        sN += w * base; sU += w * base * u * u;
      }
      return [sN * hgt / 3, sU * hgt / 3];
    }
    function muOf(t) { return bisect(function (mu) { return integrals(mu, t)[0] - 1; }, -40 * t - 5, 1 + 40 * t, 50); }
    function build() {
      d = +cD.get();
      tab = { lt: [], t: [], mu: [], U: [], C: [] };
      for (var k = 0; k < NT; k++) {
        var t = TMIN * Math.pow(TMAX / TMIN, k / (NT - 1)), mu = muOf(t);
        tab.t.push(t); tab.lt.push(Math.log(t)); tab.mu.push(mu); tab.U.push(integrals(mu, t)[1]);
      }
      for (k = 0; k < NT; k++) {
        var a = Math.max(0, k - 1), b = Math.min(NT - 1, k + 1);
        tab.C.push((tab.U[b] - tab.U[a]) / (tab.t[b] - tab.t[a]));
      }
      draw();
    }
    function draw() {
      var t = tOf(cT.get()), mu = interp(tab.lt, tab.mu, Math.log(t)), C = interp(tab.lt, tab.C, Math.log(t)), U = interp(tab.lt, tab.U, Math.log(t));
      var emax = Math.max(2, Math.max(mu, 0) + 7 * t), gmax = d === 1 ? 3 : d / 2 * Math.pow(emax, d / 2 - 1);
      var c = fit(cv1, 0.85);
      var ytop = d === 3 ? Math.max(1.6, 1.15 * Math.min(gmax, 2.6)) : d === 2 ? 1.15 : 2.2;
      var f = axes(c, root, { x0: 0, x1: emax, y0: 0, y1: ytop, xLabel: "ε/ε_F", xTicks: 5 });
      var xs = linspace(emax / 600, emax, 600);
      var gs = xs.map(function (e) { return d / 2 * Math.pow(e, d / 2 - 1); });
      var ns = xs.map(function (e) { return fermi((e - mu) / t); });
      var ctx = c.ctx; clipPlot(f);
      ctx.fillStyle = "rgba(37,125,224,0.22)"; ctx.beginPath(); ctx.moveTo(f.X(xs[0]), f.Y(0));
      xs.forEach(function (e, k) { ctx.lineTo(f.X(e), f.Y(gs[k] * ns[k])); }); ctx.lineTo(f.X(emax), f.Y(0)); ctx.closePath(); ctx.fill();
      ctx.restore();
      curve(f, xs, gs, COLOR_REF, 1.4, [5, 4]);
      curve(f, xs, xs.map(function (e, k) { return gs[k] * ns[k]; }), COLOR_A, 2);
      curve(f, xs, ns, COLOR_B, 2);
      if (mu > 0) { vline(f, mu, COLOR_INK2, [2, 3]); label(f, "μ", f.X(mu) + 4, f.T + 8, COLOR_INK2); }
      vline(f, 1, "rgba(138,138,138,0.5)", [1, 3]);
      // mu(T)
      var LT = [[Math.log10(0.01), "0.01"], [Math.log10(0.1), "0.1"], [0, "1"]];
      var lx = tab.t.map(function (v) { return Math.log10(v); });
      var muMin = Math.min(-0.5, interp(tab.lt, tab.mu, Math.log(TMAX)));
      var g2 = axes(fit(cv2, 0.42), root, { x0: Math.log10(TMIN), x1: Math.log10(TMAX), y0: Math.max(muMin, -2), y1: d === 1 ? 1.4 : 1.15, xt: LT });
      curve(g2, lx, tab.mu, COLOR_A);
      var som = tab.t.map(function (v) { return v < 0.5 ? 1 - Math.PI * Math.PI / 6 * (d / 2 - 1) * v * v : NaN; });
      curve(g2, lx, som, COLOR_A, 1.6, [2, 3]);
      var cl = tab.t.map(function (v) { var z = 1 / (lgammaExp(d / 2 + 1) * Math.pow(v, d / 2)); return v > 0.4 ? v * Math.log(z) : NaN; });
      curve(g2, lx, cl, COLOR_REF, 1.3, [5, 4]);
      hline(g2, 0, "rgba(138,138,138,0.5)", [1, 3]);
      vline(g2, Math.log10(t)); dot(g2, Math.log10(t), mu, COLOR_B);
      // C(T)
      var g3 = axes(fit(cv3, 0.42), root, { x0: Math.log10(TMIN), x1: Math.log10(TMAX), y0: 0, y1: d / 2 * 1.15, xt: LT, xLabel: "T/T_F  (logarithmic scale)" });
      curve(g3, lx, tab.C, COLOR_A);
      curve(g3, lx, tab.t.map(function (v) { var y = Math.PI * Math.PI / 3 * d / 2 * v; return y < d / 2 * 1.1 ? y : NaN; }), COLOR_A, 1.6, [2, 3]);
      hline(g3, d / 2); label(g3, "classical: " + (d === 2 ? "1" : d + "/2"), g3.X(Math.log10(0.012)), g3.Y(d / 2) - 8, COLOR_REF);
      vline(g3, Math.log10(t)); dot(g3, Math.log10(t), C, COLOR_B);
      readout.innerHTML = "T/T<sub>F</sub> = " + t.toFixed(3) + " &nbsp;·&nbsp; μ/ε<sub>F</sub> = " + mu.toFixed(4) +
        " &nbsp;·&nbsp; U/Nε<sub>F</sub> = " + U.toFixed(4) + " (at T = 0: " + (d / (d + 2)).toFixed(3) + ")" +
        " &nbsp;·&nbsp; C<sub>V</sub>/Nk<sub>B</sub> = " + C.toFixed(4) + " (Sommerfeld: " + (Math.PI * Math.PI / 6 * d * t).toFixed(4) + ")" +
        " &nbsp;·&nbsp; fraction of particles above ε<sub>F</sub>: " + (100 * fracAbove(mu, t)).toFixed(1) + "%";
    }
    function lgammaExp(x) { return Math.exp(lgamma(x)); }
    function fracAbove(mu, t) {
      var M = 800, umax = Math.sqrt(1 + 45 * t), u0 = 1, hgt = (umax - u0) / M, s2 = 0;
      for (var k = 0; k <= M; k++) { var u = u0 + k * hgt, w = (k === 0 || k === M) ? 1 : (k % 2 ? 4 : 2); s2 += w * d * Math.pow(u, d - 1) * fermi((u * u - mu) / t); }
      return s2 * hgt / 3;
    }
    build();
    window.addEventListener("resize", draw);
  }

  // =====================================================================
  // Ideal Bose gas: condensation. g(eps) ∝ eps^(a-1):
  //   a = 3/2: 3D box;  a = 3: 3D harmonic trap;  a = 1: 2D box (no condensate)
  // Units: k_B T_c = 1 (for the 2D box, the temperature T_0 with n λ^2 = 1).
  // =====================================================================
  function boseGas(root) {
    var TMIN = 0.05, TMAX = 3, NT = 150, a, zeta, tab;
    function tOf(i) { return TMIN * Math.pow(TMAX / TMIN, i / 100); }
    function polylog(sv, z) {      // Li_s(z) for 0 <= z <= 1, s > 1 (s = 1 done exactly)
      if (sv === 1) return -Math.log(1 - z);
      if (z <= 0) return 0;
      var M = 900, umax = 7.5, hgt = umax / M, sum = 0;
      for (var k = 0; k <= M; k++) {
        var u = k * hgt, w = (k === 0 || k === M) ? 1 : (k % 2 ? 4 : 2), v;
        if (u === 0) v = (sv === 1.5 && z === 1) ? 2 : 0;
        else v = 2 * Math.pow(u, 2 * sv - 1) / (Math.exp(u * u) / z - 1);
        sum += w * v;
      }
      return sum * hgt / 3 / Math.exp(lgamma(sv));
    }
    var cv1 = h("canvas", { role: "img", "aria-label": "Condensate fraction and the energy distribution of the excited particles" });
    var cv2 = h("canvas", { role: "img", "aria-label": "Condensate fraction against temperature" });
    var cv3 = h("canvas", { role: "img", "aria-label": "Heat capacity against temperature" });
    var readout = h("div", { class: "eq-readout" });
    var cGeo = select("Gas", [["box", "3D box, g(ε) ∝ ε^1/2"], ["trap", "3D harmonic trap, g(ε) ∝ ε^2"], ["2d", "2D box, g(ε) constant"]], "box", build);
    var cT = slider("Temperature T/T<sub>c</sub>", 0, 100, 1, 55, function (i) { return tOf(i).toFixed(2); }, draw);
    var capT = cT.el.querySelector("span");
    root.appendChild(h("div", { class: "eq-panels" }, [
      h("div", null, [cap("Where the particles are. The bar shows all N particles: orange for the condensate (the single lowest state), blue for the excited states. The curve is how the excited particles are spread in energy: the number per unit energy, divided by N."), cv1]),
      h("div", { class: "eq-stack" }, [cap("Condensate fraction N<sub>0</sub>/N"), cv2, cap("Heat capacity per particle, C<sub>V</sub>/Nk<sub>B</sub>"), cv3])
    ]));
    root.appendChild(h("div", { class: "eq-controls" }, [cGeo.el, cT.el]));
    root.appendChild(readout);

    function build() {
      var geo = cGeo.get();
      a = geo === "box" ? 1.5 : geo === "trap" ? 3 : 1;
      zeta = a === 1 ? 1 : polylog(a, 1);
      capT.innerHTML = a === 1 ? "Temperature T/T<sub>0</sub> (n λ<sub>T<sub>0</sub></sub><sup>2</sup> = 1): " : "Temperature T/T<sub>c</sub>: ";
      tab = { lt: [], t: [], z: [], n0: [], U: [], C: [] };
      for (var k = 0; k < NT; k++) {
        var t = TMIN * Math.pow(TMAX / TMIN, k / (NT - 1)), z, n0;
        if (a === 1) { z = -Math.expm1(-1 / t); n0 = 0; }
        else if (t <= 1) { z = 1; n0 = 1 - Math.pow(t, a); }
        else { var target = zeta * Math.pow(t, -a); z = bisect(function (zz) { return polylog(a, zz) - target; }, 1e-9, 1, 45); n0 = 0; }
        var U = a * Math.pow(t, a + 1) * polylog(a + 1, z) / zeta;
        tab.t.push(t); tab.lt.push(Math.log(t)); tab.z.push(z); tab.n0.push(n0); tab.U.push(U);
      }
      for (k = 0; k < NT; k++) {
        var lo = Math.max(0, k - 1), hi = Math.min(NT - 1, k + 1);
        if (a !== 1 && tab.t[k] < 1 && tab.t[hi] > 1) hi = k;      // do not difference across the cusp
        if (a !== 1 && tab.t[k] > 1 && tab.t[lo] < 1) lo = k;
        tab.C.push((tab.U[hi] - tab.U[lo]) / (tab.t[hi] - tab.t[lo]));
      }
      draw();
    }
    function draw() {
      var t = tOf(cT.get()), lt = Math.log(t);
      var z = interp(tab.lt, tab.z, lt), n0 = a === 1 ? 0 : Math.max(0, 1 - Math.pow(t, a)), C = interp(tab.lt, tab.C, lt);
      if (a !== 1 && t <= 1) { z = 1; C = (a + 1) * a * Math.pow(t, a) * polylog(a + 1, 1) / zeta; }
      // distribution
      var emax = Math.max(4, 6 * t), xs = linspace(emax / 500, emax, 500), G = Math.exp(lgamma(a));
      var dens = xs.map(function (E) { return Math.pow(E, a - 1) / (zeta * G * (Math.exp(E / t) / z - 1)); });
      var ymax = 0; dens.forEach(function (v) { if (isFinite(v)) ymax = Math.max(ymax, v); });
      ymax = Math.max(0.3, Math.min(ymax, a === 1 ? 3 : 2) * 1.15);
      var c = fit(cv1, 0.95), f = axes(c, root, { x0: 0, x1: emax, y0: 0, y1: ymax, xLabel: a === 1 ? "ε/k_BT_0" : "ε/k_BT_c", L: 46, xTicks: 5, T: 58 });
      var ctx = c.ctx; clipPlot(f);
      ctx.fillStyle = "rgba(37,125,224,0.22)"; ctx.beginPath(); ctx.moveTo(f.X(xs[0]), f.Y(0));
      xs.forEach(function (E, k) { ctx.lineTo(f.X(E), f.Y(isFinite(dens[k]) ? dens[k] : ymax * 2)); });
      ctx.lineTo(f.X(emax), f.Y(0)); ctx.closePath(); ctx.fill(); ctx.restore();
      curve(f, xs, dens, COLOR_A, 2);
      // all N particles as one bar: condensate (orange) and excited (blue)
      var bx0 = f.L, bw0 = f.pw, by = 22, bh = 16;
      ctx.fillStyle = COLOR_B; ctx.fillRect(bx0, by, bw0 * n0, bh);
      ctx.fillStyle = "rgba(37,125,224,0.55)"; ctx.fillRect(bx0 + bw0 * n0, by, bw0 * (1 - n0), bh);
      ctx.font = "11px system-ui, sans-serif"; ctx.textBaseline = "middle";
      label(f, a === 1 ? "all N particles are excited: no condensate forms in 2D" : "condensate N_0/N = " + (100 * n0).toFixed(1) + "%", bx0, by - 10, COLOR_B);
      if (a !== 1) label(f, "excited " + (100 * (1 - n0)).toFixed(1) + "%", bx0 + bw0, by - 10, COLOR_A, "right");
      // N0/N(T) and C(T)
      var lx = tab.t.map(function (v) { return Math.log10(v); });
      var LT = [[Math.log10(0.1), "0.1"], [Math.log10(0.3), "0.3"], [0, "1"], [Math.log10(3), "3"]];
      var g2 = axes(fit(cv2, 0.4), root, { x0: Math.log10(TMIN), x1: Math.log10(TMAX), y0: 0, y1: 1.08, xt: LT, yt: [[0, "0"], [0.5, "0.5"], [1, "1"]] });
      curve(g2, lx, tab.n0, COLOR_B); vline(g2, Math.log10(t)); dot(g2, Math.log10(t), n0, COLOR_B);
      if (a !== 1) vline(g2, 0, "rgba(138,138,138,0.6)", [1, 3]);
      var cmax = Math.max.apply(null, tab.C) * 1.12;
      var g3 = axes(fit(cv3, 0.4), root, { x0: Math.log10(TMIN), x1: Math.log10(TMAX), y0: 0, y1: Math.max(cmax, a * 1.1), xt: LT, xLabel: (a === 1 ? "T/T_0" : "T/T_c") + "  (logarithmic scale)" });
      var cs = tab.C.slice(), xsC = lx.slice();
      if (a !== 1) {   // insert the exact cusp
        var cpk = (a + 1) * a * polylog(a + 1, 1) / zeta, idx = 0;
        while (idx < xsC.length && xsC[idx] < 0) idx++;
        xsC.splice(idx, 0, 0, 0); cs.splice(idx, 0, cpk, cpk);
      }
      curve(g3, xsC, cs, COLOR_A); hline(g3, a); label(g3, "classical: " + (a === 1.5 ? "3/2" : String(a)), g3.X(Math.log10(TMIN)) + 4, g3.Y(a) - 8, COLOR_REF);
      vline(g3, Math.log10(t)); dot(g3, Math.log10(t), C, COLOR_B);
      var mu = Math.log(z) * t;
      readout.innerHTML = (a === 1 ? "T/T<sub>0</sub> = " : "T/T<sub>c</sub> = ") + t.toFixed(3) + " &nbsp;·&nbsp; fugacity z = " + (z > 0.9999 ? "1 (μ = 0)" : z.toFixed(4)) +
        " &nbsp;·&nbsp; μ/k<sub>B</sub>T" + (a === 1 ? "<sub>0</sub>" : "<sub>c</sub>") + " = " + mu.toFixed(4) +
        " &nbsp;·&nbsp; N<sub>0</sub>/N = " + (100 * n0).toFixed(1) + "% &nbsp;·&nbsp; C<sub>V</sub>/Nk<sub>B</sub> = " + C.toFixed(3) +
        (a !== 1 ? " (peak " + ((a + 1) * a * polylog(a + 1, 1) / zeta).toFixed(3) + " at T<sub>c</sub>)" : "");
    }
    build();
    window.addEventListener("resize", draw);
  }

  // =====================================================================
  // Black-body radiation: Planck's law and its limits
  // =====================================================================
  function planck(root) {
    var HP = 6.62607015e-34, CL = 2.99792458e8, KB = 1.380649e-23, SIG = 5.670374e-8, WIEN = 2.897771955e-3;
    var TMIN = 300, TMAX = 30000;
    function tOf(i) { return TMIN * Math.pow(TMAX / TMIN, i / 100); }
    var cv = h("canvas", { role: "img", "aria-label": "Spectral energy density of black-body radiation against wavelength" });
    var sw = h("span", { style: "display:inline-block;width:2.2em;height:1em;border-radius:3px;vertical-align:-0.15em;border:1px solid #ccc" });
    var readout = h("div", { class: "eq-readout" });
    var cT = slider("Temperature", 0, 100, 1, 63, function (i) { return fmtInt(tOf(i)) + " K"; }, draw);
    var cR = select("Compare with", [["both", "Rayleigh–Jeans and Wien"], ["rj", "Rayleigh–Jeans only"], ["w", "Wien only"], ["none", "nothing"]], "both", draw);
    var cRef = select("Reference curve", [["sun", "the Sun's surface, 5800 K"], ["none", "none"]], "sun", draw);
    root.appendChild(cap("Energy density per unit wavelength, u<sub>λ</sub> = (8πhc/λ<sup>5</sup>) / (e<sup>hc/λk<sub>B</sub>T</sup> − 1), with the visible band shaded. The dot marks the peak, at λ<sub>max</sub> = b/T."));
    root.appendChild(legend([{ color: COLOR_A, label: "Planck" }, { kind: "ref", label: "Rayleigh–Jeans, 8πk<sub>B</sub>T/λ<sup>4</sup>" }, { color: COLOR_C, dash: true, label: "Wien, (8πhc/λ<sup>5</sup>)e<sup>−hc/λk<sub>B</sub>T</sup>" }, { color: COLOR_B, label: "reference" }]));
    root.appendChild(cv);
    root.appendChild(h("div", { class: "eq-controls" }, [cT.el, cR.el, cRef.el]));
    root.appendChild(readout);
    function u(lam, T) { return 8 * Math.PI * HP * CL / Math.pow(lam, 5) / Math.expm1(HP * CL / (lam * KB * T)); }
    function bbColor(T) {   // rough sRGB colour of a black body (fit to the CIE result)
      var t = T / 100, r, g, b;
      r = t <= 66 ? 255 : 329.7 * Math.pow(t - 60, -0.1332);
      g = t <= 66 ? 99.47 * Math.log(t) - 161.12 : 288.12 * Math.pow(t - 60, -0.0755);
      b = t >= 66 ? 255 : t <= 19 ? 0 : 138.52 * Math.log(t - 10) - 305.04;
      function cl(v) { return Math.max(0, Math.min(255, Math.round(v))); }
      return "rgb(" + cl(r) + "," + cl(g) + "," + cl(b) + ")";
    }
    function draw() {
      var T = tOf(cT.get()), lmax = WIEN / T;
      var xmax = Math.max(1.6e-6, 5 * lmax);
      var ref = cRef.get() === "sun" ? 5800 : null;
      var peak = u(lmax, T), ymax = 1.15 * Math.max(peak, ref && ref !== T && xmax < 20e-6 ? 0 : 0);
      var units = Math.pow(10, Math.floor(Math.log10(peak)));
      var c = fit(cv, 0.45);
      var f = axes(c, root, { x0: 0, x1: xmax * 1e9, y0: 0, y1: ymax / units, xLabel: "wavelength λ (nm)", yLabel: "u_λ  (10^{" + Math.round(Math.log10(units)) + "} J m^{-4})", L: 50, xTicks: 6 });
      var ctx = c.ctx;
      // visible band, as a faint spectrum
      if (380 < xmax * 1e9) {
        var grd = ctx.createLinearGradient(f.X(380), 0, f.X(750), 0);
        [[0, "#7a00ff"], [0.18, "#0040ff"], [0.32, "#00c8ff"], [0.45, "#00e000"], [0.6, "#ffee00"], [0.75, "#ff8800"], [1, "#ff0000"]].forEach(function (s2) { grd.addColorStop(s2[0], s2[1]); });
        ctx.globalAlpha = 0.13; ctx.fillStyle = grd; ctx.fillRect(f.X(380), f.T, Math.min(f.X(750), f.L + f.pw) - f.X(380), f.ph); ctx.globalAlpha = 1;
      }
      var xs = linspace(xmax / 800, xmax, 800), nm = xs.map(function (l) { return l * 1e9; });
      var mode = cR.get();
      if (mode === "both" || mode === "rj") curve(f, nm, xs.map(function (l) { return 8 * Math.PI * KB * T / Math.pow(l, 4) / units; }), COLOR_REF, 1.4, [5, 4]);
      if (mode === "both" || mode === "w") curve(f, nm, xs.map(function (l) { return 8 * Math.PI * HP * CL / Math.pow(l, 5) * Math.exp(-HP * CL / (l * KB * T)) / units; }), COLOR_C, 1.6, [2, 3]);
      if (ref && Math.abs(ref - T) > 50) {
        var rf = xs.map(function (l) { return u(l, ref) / units; });
        curve(f, nm, rf, COLOR_B, 1.5);
      }
      curve(f, nm, xs.map(function (l) { return u(l, T) / units; }), COLOR_A, 2.2);
      dot(f, lmax * 1e9, peak / units, COLOR_A, 4.5);
      label(f, "λ_{max} = " + fmtInt(lmax * 1e9) + " nm", f.X(lmax * 1e9) + 8, f.Y(peak / units) - 4, COLOR_A);
      sw.style.background = bbColor(Math.min(T, 40000));
      var n = 16 * Math.PI * 1.2020569 * Math.pow(KB * T / (HP * CL), 3);
      var Uv = 4 * SIG / CL * Math.pow(T, 4);
      readout.innerHTML = "";
      readout.appendChild(h("span", { html: "Approximate colour: " }));
      readout.appendChild(sw);
      readout.appendChild(h("span", { html: " &nbsp;·&nbsp; λ<sub>max</sub> = b/T = " + fmtInt(lmax * 1e9) + " nm" +
        " &nbsp;·&nbsp; power radiated, σT<sup>4</sup> = " + fmtSci(SIG * Math.pow(T, 4) / 1e6, 3) + " MW/m<sup>2</sup>" +
        " &nbsp;·&nbsp; energy density 4σT<sup>4</sup>/c = " + fmtSci(Uv, 3) + " J/m<sup>3</sup>" +
        " &nbsp;·&nbsp; photons per cm<sup>3</sup>: " + fmtSci(n / 1e6, 3) +
        " &nbsp;·&nbsp; mean photon energy 2.70 k<sub>B</sub>T = " + (2.701 * KB * T / 1.602176634e-19).toFixed(2) + " eV" }));
    }
    window.addEventListener("resize", draw);
    draw();
  }

  // ---------- boot ----------
  function boot() {
    injectStyles();
    var demos = {
      "liouville": liouville,
      "einstein-contact": function (el) { einsteinExchange(el, "contact"); },
      "boltzmann-exchange": function (el) { einsteinExchange(el, "bath"); },
      "canonical-levels": canonicalLevels,
      "open-subvolume": openSubvolume,
      "quantum-ladder": quantumLadder,
      "fermi-gas": fermiGas,
      "bose-gas": boseGas,
      "planck": planck
    };
    document.querySelectorAll(".eq-demo[data-demo]").forEach(function (el) {
      var f = demos[el.getAttribute("data-demo")];
      if (f && !el.dataset.ready) { el.dataset.ready = "1"; f(el); }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
