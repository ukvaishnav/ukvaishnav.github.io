/*
  Equipartition demos for the "Equipartition theorem" section.

  Usage in a page:
    <div class="eq-demo" data-demo="hard-disks"></div>
    <div class="eq-demo" data-demo="potential-well"></div>
    <script src="/assets/js/equipartition-demos.js" defer></script>

  Units: m = 1 for the light particles, k_B T set by the controls (demo 2)
  or fixed by the total energy (demo 1, k_B T = E/N in two dimensions).
*/
(function () {
  "use strict";

  var COLOR_A = "#257de0";  // series 1 (blue)
  var COLOR_B = "#f47230";  // series 2 (orange)
  var COLOR_REF = "#8a8a8a";

  // ---------- styles (injected once) ----------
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
    ".eq-demo .eq-buttons{display:flex;gap:.5rem;align-items:end}",
    ".eq-demo button{font:inherit;font-size:.85rem;padding:.3rem .8rem;border:1px solid #cbd5e1;border-radius:4px;background:transparent;color:inherit;cursor:pointer}",
    ".eq-demo button:hover{border-color:#0f766e}",
    ".eq-demo .eq-readout{margin-top:.75rem;font-size:.85rem;font-variant-numeric:tabular-nums}"
  ].join("\n");

  function injectStyles() {
    if (document.getElementById("eq-demo-styles")) return;
    var s = document.createElement("style");
    s.id = "eq-demo-styles";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  // ---------- small helpers ----------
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
    var out = h("b", { text: fmt(value) });
    var input = h("input", { type: "range", min: min, max: max, step: step, value: value });
    input.addEventListener("input", function () {
      out.textContent = fmt(+input.value);
      onChange(+input.value);
    });
    var lab = h("label", null, [h("span", { html: label + ": " }), out, input]);
    return { el: lab, get: function () { return +input.value; } };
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

  function legend(items) {
    return h("div", { class: "eq-legend" }, items.map(function (it) {
      var sw = h("i", { class: "eq-sw" + (it.kind ? " " + it.kind : "") });
      if (it.kind === "dot") sw.style.background = it.color;
      else if (it.kind !== "ref") sw.style.borderTopColor = it.color;
      return h("span", null, [sw, h("span", { html: it.label })]);
    }));
  }

  // Size a canvas to its CSS width with a fixed aspect ratio; returns logical size.
  function fit(canvas, aspect) {
    var w = canvas.clientWidth || 300;
    var hgt = Math.round(w * aspect);
    var dpr = window.devicePixelRatio || 1;
    canvas.style.height = hgt + "px";
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(hgt * dpr);
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: hgt };
  }

  function textColor(el) { return getComputedStyle(el).color || "#333"; }

  function gauss() {
    var u = 0, v = 0;
    while (u === 0) u = Math.random();
    v = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  function niceStep(range) {
    var raw = range / 4, mag = Math.pow(10, Math.floor(Math.log10(raw))), n = raw / mag;
    return (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * mag;
  }

  // Time-series chart: series = [{data, color}], refs = [{y, label}]
  function drawChart(c, root, opts) {
    var ctx = c.ctx, W = c.w, H = c.h, ink = textColor(root);
    var L = 42, R = 10, T = 8, B = 26, pw = W - L - R, ph = H - T - B;
    ctx.clearRect(0, 0, W, H);
    var yMax = opts.yMax, step = niceStep(yMax);
    ctx.font = "11px system-ui, sans-serif";
    ctx.textBaseline = "middle";
    // grid + y ticks
    for (var y = 0; y <= yMax + 1e-9; y += step) {
      var py = T + ph - (y / yMax) * ph;
      ctx.strokeStyle = "rgba(127,127,127,0.18)";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(L, py); ctx.lineTo(L + pw, py); ctx.stroke();
      ctx.fillStyle = ink; ctx.globalAlpha = 0.7; ctx.textAlign = "right";
      ctx.fillText(+y.toFixed(3) + "", L - 6, py);
      ctx.globalAlpha = 1;
    }
    // axis labels
    ctx.textAlign = "center"; ctx.textBaseline = "alphabetic"; ctx.globalAlpha = 0.7;
    ctx.fillText(opts.xLabel, L + pw / 2, H - 6);
    ctx.save(); ctx.translate(11, T + ph / 2); ctx.rotate(-Math.PI / 2);
    ctx.fillText(opts.yLabel, 0, 0); ctx.restore();
    ctx.globalAlpha = 1;
    // reference lines
    opts.refs.forEach(function (r, i) {
      var py = T + ph - (r.y / yMax) * ph;
      ctx.strokeStyle = COLOR_REF; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(L, py); ctx.lineTo(L + pw, py); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = ink; ctx.globalAlpha = 0.75; ctx.textAlign = "left";
      ctx.textBaseline = "bottom";
      fillLabel(ctx, r.label, L + 6 + i * 70, py - 3);
      ctx.globalAlpha = 1;
    });
    // series
    var cap = opts.cap;
    opts.series.forEach(function (s) {
      var d = s.data; if (d.length < 2) return;
      ctx.strokeStyle = s.color; ctx.lineWidth = 2; ctx.lineJoin = "round";
      ctx.beginPath();
      for (var i = 0; i < d.length; i++) {
        var px = L + (i / (cap - 1)) * pw;
        var py = T + ph - (Math.min(d[i], yMax) / yMax) * ph;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
    });
    // baseline
    ctx.strokeStyle = ink; ctx.globalAlpha = 0.35; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L, T + ph); ctx.lineTo(L + pw, T + ph); ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // Draw text in which "k_B" is rendered with a subscript B.
  function fillLabel(ctx, text, x, y) {
    var parts = text.split("_B"), cx = x;
    for (var i = 0; i < parts.length; i++) {
      ctx.fillText(parts[i], cx, y); cx += ctx.measureText(parts[i]).width;
      if (i < parts.length - 1) {
        var f = ctx.font; ctx.font = "9px system-ui, sans-serif";
        ctx.fillText("B", cx, y + 3); cx += ctx.measureText("B").width;
        ctx.font = f;
      }
    }
  }

  // Keeps the whole run on screen: when the buffer fills, every other point is
  // dropped and new points are recorded half as often.
  function History(cap) { this.cap = cap; this.stride = 1; this.n = 0; this.series = []; }
  History.prototype.reset = function (k) { this.stride = 1; this.n = 0; this.series = []; for (var i = 0; i < k; i++) this.series.push([]); };
  History.prototype.add = function (vals) {
    if (this.n++ % this.stride !== 0) return;
    for (var i = 0; i < vals.length; i++) this.series[i].push(vals[i]);
    if (this.series[0].length >= this.cap) {
      for (i = 0; i < this.series.length; i++) this.series[i] = this.series[i].filter(function (_, j) { return j % 2 === 0; });
      this.stride *= 2;
    }
  };

  // Pause the animation when the demo is off screen.
  function whenVisible(root, cb) {
    if (!("IntersectionObserver" in window)) { cb(true); return; }
    new IntersectionObserver(function (es) { cb(es[0].isIntersecting); }).observe(root);
  }

  // =====================================================================
  // Demo 1: hard-disk gas (two species, elastic collisions)
  // =====================================================================
  function hardDisks(root) {
    var CAP = 400, SMOOTH = 0.04, kT = 1;
    var N, r, M2, start, x, y, vx, vy, m, heavy, t;
    var hist = new History(CAP);
    var sL, sH, sX, sY, running = true, visible = true;

    var box = h("canvas", { role: "img", "aria-label": "Box of colliding disks" });
    var ch1 = h("canvas", { role: "img", "aria-label": "Average kinetic energy of light and heavy particles over time" });
    var ch2 = h("canvas", { role: "img", "aria-label": "Average kinetic energy in the x and y directions over time" });
    var readout = h("div", { class: "eq-readout" });

    var cN = slider("Number of disks", 40, 400, 20, 200, String, restart);
    var cR = slider("Disk radius", 0.004, 0.02, 0.001, 0.01, function (v) { return v.toFixed(3); }, restart);
    var cM = slider("Mass ratio (heavy / light)", 1, 25, 1, 5, String, restart);
    var cS = select("Starting state", [
      ["xonly", "All motion along x"],
      ["light", "Only light disks moving"],
      ["random", "Random directions, equal energies"]
    ], "xonly", restart);
    var cV = slider("Simulation speed", 1, 20, 1, 6, function (v) { return v + "×"; }, function () {});
    var bPause = h("button", { type: "button", text: "Pause" });
    var bRestart = h("button", { type: "button", text: "Restart" });
    bPause.addEventListener("click", function () { running = !running; bPause.textContent = running ? "Pause" : "Play"; });
    bRestart.addEventListener("click", restart);

    root.appendChild(h("div", { class: "eq-panels" }, [
      h("div", null, [
        h("p", { class: "eq-cap", text: "Box of hard disks" }),
        legend([{ kind: "dot", color: COLOR_A, label: "light (mass 1)" }, { kind: "dot", color: COLOR_B, label: "heavy" }]),
        box
      ]),
      h("div", null, [
        h("p", { class: "eq-cap", text: "Average kinetic energy per disk" }),
        legend([{ color: COLOR_A, label: "light disks" }, { color: COLOR_B, label: "heavy disks" }, { kind: "ref", label: "k<sub>B</sub>T" }]),
        ch1,
        h("p", { class: "eq-cap", text: "Average kinetic energy per direction (all disks)" }),
        legend([{ color: COLOR_A, label: "x-motion, ½mv<sub>x</sub><sup>2</sup>" }, { color: COLOR_B, label: "y-motion, ½mv<sub>y</sub><sup>2</sup>" }, { kind: "ref", label: "k<sub>B</sub>T/2" }]),
        ch2
      ])
    ]));
    root.appendChild(h("div", { class: "eq-controls" }, [cN.el, cR.el, cM.el, cS.el, cV.el,
      h("div", { class: "eq-buttons" }, [bPause, bRestart])]));
    root.appendChild(readout);

    function restart() {
      N = cN.get(); M2 = cM.get(); start = cS.get();
      var n = Math.ceil(Math.sqrt(N)), sp = 1 / n;
      r = Math.min(cR.get(), 0.42 * sp);
      x = new Float64Array(N); y = new Float64Array(N); vx = new Float64Array(N); vy = new Float64Array(N);
      m = new Float64Array(N); heavy = new Uint8Array(N); t = 0;
      var cells = [];
      for (var k = 0; k < n * n; k++) cells.push(k);
      for (k = cells.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var tmp = cells[k]; cells[k] = cells[j]; cells[j] = tmp; }
      var jit = Math.max(0, sp - 2.2 * r);
      for (var i = 0; i < N; i++) {
        var cx = cells[i] % n, cy = Math.floor(cells[i] / n);
        x[i] = (cx + 0.5) * sp + (Math.random() - 0.5) * jit;
        y[i] = (cy + 0.5) * sp + (Math.random() - 0.5) * jit;
        heavy[i] = i % 2; m[i] = heavy[i] ? M2 : 1;
        var th = Math.random() * 2 * Math.PI, ke;
        if (start === "xonly") { ke = kT; th = Math.random() < 0.5 ? 0 : Math.PI; }
        else if (start === "light") ke = heavy[i] ? 0 : 2 * kT;
        else ke = kT;
        var v = Math.sqrt(2 * ke / m[i]);
        vx[i] = v * Math.cos(th); vy[i] = v * Math.sin(th);
      }
      hist.reset(4);
      var s = stats(); sL = s.L; sH = s.H; sX = s.X; sY = s.Y;
    }

    function stats() {
      var L = 0, Hh = 0, X = 0, Y = 0, nL = 0, nH = 0;
      for (var i = 0; i < N; i++) {
        var kx = 0.5 * m[i] * vx[i] * vx[i], ky = 0.5 * m[i] * vy[i] * vy[i];
        X += kx; Y += ky;
        if (heavy[i]) { Hh += kx + ky; nH++; } else { L += kx + ky; nL++; }
      }
      return { L: L / nL, H: Hh / nH, X: X / N, Y: Y / N };
    }

    function step() {
      var vmax = 1e-9, i, j;
      for (i = 0; i < N; i++) { var s2 = vx[i] * vx[i] + vy[i] * vy[i]; if (s2 > vmax) vmax = s2; }
      var dt = 0.3 * r / Math.sqrt(vmax);
      for (i = 0; i < N; i++) {
        x[i] += vx[i] * dt; y[i] += vy[i] * dt;
        if (x[i] < r) { x[i] = 2 * r - x[i]; vx[i] = Math.abs(vx[i]); }
        else if (x[i] > 1 - r) { x[i] = 2 * (1 - r) - x[i]; vx[i] = -Math.abs(vx[i]); }
        if (y[i] < r) { y[i] = 2 * r - y[i]; vy[i] = Math.abs(vy[i]); }
        else if (y[i] > 1 - r) { y[i] = 2 * (1 - r) - y[i]; vy[i] = -Math.abs(vy[i]); }
      }
      var d2min = 4 * r * r, twoR = 2 * r;
      for (i = 0; i < N; i++) {
        for (j = i + 1; j < N; j++) {
          var dx = x[j] - x[i]; if (dx > twoR || dx < -twoR) continue;
          var dy = y[j] - y[i]; if (dy > twoR || dy < -twoR) continue;
          var d2 = dx * dx + dy * dy; if (d2 >= d2min || d2 === 0) continue;
          var vd = (vx[j] - vx[i]) * dx + (vy[j] - vy[i]) * dy;
          if (vd >= 0) continue;               // already separating
          var J = 2 * m[i] * m[j] / (m[i] + m[j]) * vd / d2;
          vx[i] += J * dx / m[i]; vy[i] += J * dy / m[i];
          vx[j] -= J * dx / m[j]; vy[j] -= J * dy / m[j];
        }
      }
      t += dt;
    }

    function draw() {
      var c = fit(box, 1), ctx = c.ctx, S = c.w;
      ctx.clearRect(0, 0, S, S);
      ctx.strokeStyle = textColor(root); ctx.globalAlpha = 0.4; ctx.lineWidth = 1;
      ctx.strokeRect(0.5, 0.5, S - 1, S - 1); ctx.globalAlpha = 1;
      var pr = Math.max(1.5, r * S);
      for (var pass = 0; pass < 2; pass++) {
        ctx.fillStyle = pass ? COLOR_B : COLOR_A;
        ctx.beginPath();
        for (var i = 0; i < N; i++) {
          if (heavy[i] !== pass) continue;
          ctx.moveTo(x[i] * S + pr, (1 - y[i]) * S);
          ctx.arc(x[i] * S, (1 - y[i]) * S, pr, 0, 2 * Math.PI);
        }
        ctx.fill();
      }
      var S0 = hist.series, yTop = Math.max(2.2 * kT, Math.max.apply(null, S0[0].concat(S0[1], [0])) * 1.1);
      drawChart(fit(ch1, 0.42), root, { series: [{ data: S0[0], color: COLOR_A }, { data: S0[1], color: COLOR_B }],
        refs: [{ y: kT, label: "k_BT" }], yMax: Math.min(yTop, 4.5 * kT), cap: CAP, xLabel: "time →", yLabel: "energy" });
      var yTop2 = Math.max(1.1 * kT, Math.max.apply(null, S0[2].concat(S0[3], [0])) * 1.1);
      drawChart(fit(ch2, 0.42), root, { series: [{ data: S0[2], color: COLOR_A }, { data: S0[3], color: COLOR_B }],
        refs: [{ y: kT / 2, label: "k_BT/2" }], yMax: yTop2, cap: CAP, xLabel: "time →", yLabel: "energy" });
      readout.innerHTML =
        "Light ⟨KE⟩ = " + sL.toFixed(3) + ", heavy ⟨KE⟩ = " + sH.toFixed(3) + " (k<sub>B</sub>T = " + kT.toFixed(3) + ") &nbsp;·&nbsp; " +
        "x: " + sX.toFixed(3) + ", y: " + sY.toFixed(3) + " (k<sub>B</sub>T/2 = " + (kT / 2).toFixed(3) + ")";
    }

    function frame() {
      if (running && visible) {
        var n = cV.get();
        for (var k = 0; k < n; k++) step();
        var s = stats();
        sL += SMOOTH * (s.L - sL); sH += SMOOTH * (s.H - sH);
        sX += SMOOTH * (s.X - sX); sY += SMOOTH * (s.Y - sY);
        hist.add([sL, sH, sX, sY]);
        draw();
      }
      requestAnimationFrame(frame);
    }

    restart(); draw();
    whenVisible(root, function (v) { visible = v; });
    window.addEventListener("resize", draw);
    requestAnimationFrame(frame);
  }

  // =====================================================================
  // Demo 2: particles in a |q|^alpha well, in contact with a heat bath
  // =====================================================================
  function potentialWell(root) {
    var CAP = 400, M = 500, DT = 0.01, SMOOTH = 0.15, BINS = 41;
    var alpha, kT, gam, start, q, p, sKE, sV, running = true, visible = true;
    var hist = new History(CAP), counts = null, countsKey = "";

    var histCv = h("canvas", { role: "img", "aria-label": "Histogram of particle positions with the Boltzmann distribution" });
    var chart = h("canvas", { role: "img", "aria-label": "Average kinetic and potential energy over time" });
    var readout = h("div", { class: "eq-readout" });

    var cA = slider("Exponent α in V = ½|q|<sup>α</sup>", 1, 8, 0.5, 4, function (v) { return v.toFixed(1); }, function (v) { alpha = v; });
    var cT = slider("Temperature k<sub>B</sub>T", 0.2, 2, 0.1, 1, function (v) { return v.toFixed(1); }, function (v) { kT = v; });
    var cG = slider("Coupling to the bath (friction γ)", 0.1, 5, 0.1, 0.5, function (v) { return v.toFixed(1); }, function (v) { gam = v; });
    var cS = select("Starting state", [
      ["displaced", "Displaced, at rest"],
      ["rest", "At the bottom, at rest"]
    ], "displaced", restart);
    var cV = slider("Simulation speed", 1, 20, 1, 5, function (v) { return v + "×"; }, function () {});
    var bPause = h("button", { type: "button", text: "Pause" });
    var bRestart = h("button", { type: "button", text: "Restart" });
    bPause.addEventListener("click", function () { running = !running; bPause.textContent = running ? "Pause" : "Play"; });
    bRestart.addEventListener("click", restart);

    root.appendChild(h("div", { class: "eq-panels" }, [
      h("div", null, [
        h("p", { class: "eq-cap", text: "Positions of " + M + " particles" }),
        legend([{ kind: "dot", color: COLOR_A, label: "histogram" }, { kind: "ref", label: "Boltzmann, e<sup>−V/k<sub>B</sub>T</sup>" }]),
        histCv
      ]),
      h("div", null, [
        h("p", { class: "eq-cap", text: "Average energy per particle" }),
        legend([{ color: COLOR_A, label: "kinetic ⟨p<sup>2</sup>/2m⟩" }, { color: COLOR_B, label: "potential ⟨V⟩" }, { kind: "ref", label: "theory: k<sub>B</sub>T/2 and k<sub>B</sub>T/α" }]),
        chart
      ])
    ]));
    root.appendChild(h("div", { class: "eq-controls" }, [cA.el, cT.el, cG.el, cS.el, cV.el,
      h("div", { class: "eq-buttons" }, [bPause, bRestart])]));
    root.appendChild(readout);

    function V(x) { return 0.5 * Math.pow(Math.abs(x), alpha); }
    function F(x) { return x === 0 ? 0 : -0.5 * alpha * Math.pow(Math.abs(x), alpha - 1) * (x > 0 ? 1 : -1); }

    function restart() {
      alpha = cA.get(); kT = cT.get(); gam = cG.get(); start = cS.get();
      q = new Float64Array(M); p = new Float64Array(M);
      var q0 = Math.pow(6 * kT, 1 / alpha);           // V(q0) = 3 k_BT
      for (var i = 0; i < M; i++) { q[i] = start === "displaced" ? (Math.random() < 0.5 ? q0 : -q0) : 0; p[i] = 0; }
      hist.reset(2); counts = null;
      var s = stats(); sKE = s.KE; sV = s.V;
    }

    function stats() {
      var ke = 0, v = 0;
      for (var i = 0; i < M; i++) { ke += 0.5 * p[i] * p[i]; v += V(q[i]); }
      return { KE: ke / M, V: v / M };
    }

    // BAOAB Langevin integrator (samples the Boltzmann distribution accurately)
    function step() {
      var c1 = Math.exp(-gam * DT), c2 = Math.sqrt((1 - c1 * c1) * kT), hdt = 0.5 * DT;
      for (var i = 0; i < M; i++) {
        var pi = p[i] + hdt * F(q[i]);
        var qi = q[i] + hdt * pi;
        pi = c1 * pi + c2 * gauss();
        qi += hdt * pi;
        pi += hdt * F(qi);
        q[i] = qi; p[i] = pi;
      }
    }

    function drawHist() {
      var c = fit(histCv, 0.75), ctx = c.ctx, W = c.w, H = c.h, ink = textColor(root);
      var L = 8, R = 8, T = 8, B = 22, pw = W - L - R, ph = H - T - B;
      ctx.clearRect(0, 0, W, H);
      var qmax = Math.pow(12 * kT, 1 / alpha) * 1.05;   // V(qmax) ≈ 6 k_BT
      var bw = 2 * qmax / BINS, raw = new Array(BINS).fill(0), key = alpha + "|" + kT;
      for (var i = 0; i < M; i++) {
        var b = Math.floor((q[i] + qmax) / bw);
        if (b >= 0 && b < BINS) raw[b]++;
      }
      // average the histogram over recent frames; start afresh if the range changes
      if (!counts || key !== countsKey) { counts = raw; countsKey = key; }
      else for (i = 0; i < BINS; i++) counts[i] += 0.1 * (raw[i] - counts[i]);
      // theory: density ∝ exp(-V/kT), normalised over the plotted range
      var Z = 0, thy = [];
      for (i = 0; i < BINS; i++) { var qc = -qmax + (i + 0.5) * bw; thy[i] = Math.exp(-V(qc) / kT); Z += thy[i]; }
      var peak = 0;
      for (i = 0; i < BINS; i++) { thy[i] = thy[i] / Z * M; peak = Math.max(peak, thy[i], counts[i]); }
      var yMax = peak * 1.12 || 1;
      // potential curve (light, scaled into the panel)
      ctx.strokeStyle = ink; ctx.globalAlpha = 0.18; ctx.lineWidth = 1.5; ctx.beginPath();
      for (i = 0; i <= 100; i++) {
        var xq = -qmax + 2 * qmax * i / 100, vv = Math.min(V(xq) / (6 * kT), 1);
        var px = L + pw * i / 100, py = T + ph - vv * ph;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke(); ctx.globalAlpha = 1;
      // bars
      ctx.fillStyle = COLOR_A;
      var gap = bw / (2 * qmax) * pw > 5 ? 2 : 1;
      for (i = 0; i < BINS; i++) {
        var bh = counts[i] / yMax * ph, bx = L + i * pw / BINS;
        if (bh > 0) ctx.fillRect(bx + gap / 2, T + ph - bh, pw / BINS - gap, bh);
      }
      // theory curve
      ctx.strokeStyle = COLOR_REF; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath();
      for (i = 0; i < BINS; i++) {
        var tx = L + (i + 0.5) * pw / BINS, ty = T + ph - thy[i] / yMax * ph;
        if (i === 0) ctx.moveTo(tx, ty); else ctx.lineTo(tx, ty);
      }
      ctx.stroke(); ctx.setLineDash([]);
      // axis
      ctx.strokeStyle = ink; ctx.globalAlpha = 0.35; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(L, T + ph); ctx.lineTo(L + pw, T + ph); ctx.stroke();
      ctx.globalAlpha = 0.7; ctx.fillStyle = ink; ctx.font = "11px system-ui, sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
      ctx.fillText("position q", L + pw / 2, H - 6);
      ctx.textAlign = "left"; ctx.fillText(-qmax.toFixed(1) + "", L, H - 6);
      ctx.textAlign = "right"; ctx.fillText(qmax.toFixed(1), L + pw, H - 6);
      ctx.globalAlpha = 1;
    }

    function draw() {
      drawHist();
      var tKE = kT / 2, tV = kT / alpha;
      var dataMax = Math.max.apply(null, hist.series[0].concat(hist.series[1], [0]));
      var yMax = Math.min(Math.max(1.6 * Math.max(tKE, tV), dataMax * 1.08), 4 * Math.max(tKE, tV));
      var refs = [{ y: tKE, label: "k_BT/2" }];
      if (Math.abs(tV - tKE) > 1e-9) refs.push({ y: tV, label: "k_BT/α" });
      drawChart(fit(chart, 0.55), root, { series: [{ data: hist.series[0], color: COLOR_A }, { data: hist.series[1], color: COLOR_B }],
        refs: refs, yMax: yMax, cap: CAP, xLabel: "time →", yLabel: "energy" });
      readout.innerHTML =
        "⟨KE⟩ = " + sKE.toFixed(3) + " (theory k<sub>B</sub>T/2 = " + tKE.toFixed(3) + ") &nbsp;·&nbsp; " +
        "⟨V⟩ = " + sV.toFixed(3) + " (theory k<sub>B</sub>T/α = " + tV.toFixed(3) + ") &nbsp;·&nbsp; " +
        "⟨H⟩ = " + (sKE + sV).toFixed(3) + " (theory " + (tKE + tV).toFixed(3) + ")";
    }

    function frame() {
      if (running && visible) {
        var n = cV.get();
        for (var k = 0; k < n; k++) step();
        var s = stats();
        sKE += SMOOTH * (s.KE - sKE); sV += SMOOTH * (s.V - sV);
        hist.add([sKE, sV]);
        draw();
      }
      requestAnimationFrame(frame);
    }

    restart(); draw();
    whenVisible(root, function (v) { visible = v; });
    window.addEventListener("resize", draw);
    requestAnimationFrame(frame);
  }

  // ---------- boot ----------
  function boot() {
    injectStyles();
    var demos = { "hard-disks": hardDisks, "potential-well": potentialWell };
    document.querySelectorAll(".eq-demo[data-demo]").forEach(function (el) {
      var f = demos[el.getAttribute("data-demo")];
      if (f && !el.dataset.ready) { el.dataset.ready = "1"; f(el); }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
