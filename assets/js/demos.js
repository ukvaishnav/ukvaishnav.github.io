/*
  Interactive demos for the Thermodynamics and Statistical Mechanics course.

  Usage in a page:
    <div class="eq-demo" data-demo="hard-disks"></div>
    <div class="eq-demo" data-demo="potential-well"></div>
    <div class="eq-demo" data-demo="trap-work"></div>
    <div class="eq-demo" data-demo="random-walk"></div>
    <div class="eq-demo" data-demo="ehrenfest-urn"></div>
    <script src="/assets/js/demos.js" defer></script>

  Units: m = 1 for the light particles, k_B T set by the controls (demo 2)
  or fixed by the total energy (demo 1, k_B T = E/N in two dimensions).
*/
(function () {
  "use strict";

  var COLOR_A = "#257de0";  // series 1 (blue)
  var COLOR_B = "#f47230";  // series 2 (orange)
  var COLOR_C = "#00b894";  // series 3 (aqua)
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
    var yMax = opts.yMax, yMin = opts.yMin || 0, step = niceStep(yMax - yMin);
    function Y(v) { return T + ph - (Math.max(yMin, Math.min(v, yMax)) - yMin) / (yMax - yMin) * ph; }
    ctx.font = "11px system-ui, sans-serif";
    ctx.textBaseline = "middle";
    // grid + y ticks
    for (var y = Math.ceil(yMin / step - 1e-9) * step; y <= yMax + 1e-9; y += step) {
      var py = Y(y);
      ctx.strokeStyle = "rgba(127,127,127,0.18)";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(L, py); ctx.lineTo(L + pw, py); ctx.stroke();
      ctx.fillStyle = ink; ctx.globalAlpha = 0.7; ctx.textAlign = "right";
      ctx.fillText(+(Math.abs(y) < 1e-9 ? 0 : y).toFixed(3) + "", L - 6, py);
      ctx.globalAlpha = 1;
    }
    // axis labels
    ctx.textAlign = "center"; ctx.textBaseline = "alphabetic"; ctx.globalAlpha = 0.7;
    fillLabelCentered(ctx, opts.xLabel, L + pw / 2, H - 6);
    ctx.save(); ctx.translate(11, T + ph / 2); ctx.rotate(-Math.PI / 2);
    fillLabelCentered(ctx, opts.yLabel, 0, 0); ctx.restore();
    ctx.globalAlpha = 1;
    // reference lines
    opts.refs.forEach(function (r, i) {
      var py = Y(r.y);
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
      var d = s.data; if (!d.length) return;
      if (d.length === 1) {               // starting value, before the run begins
        ctx.fillStyle = s.color; ctx.beginPath();
        ctx.arc(L + 4, Y(d[0]), 4, 0, 2 * Math.PI); ctx.fill();
        return;
      }
      ctx.strokeStyle = s.color; ctx.lineWidth = 2; ctx.lineJoin = "round";
      ctx.beginPath();
      for (var i = 0; i < d.length; i++) {
        var px = L + (i / (cap - 1)) * pw;
        var py = Y(d[i]);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
    });
    // baseline
    ctx.strokeStyle = ink; ctx.globalAlpha = 0.35; ctx.lineWidth = 1;
    var py0 = Y(0);
    ctx.beginPath(); ctx.moveTo(L, py0); ctx.lineTo(L + pw, py0); ctx.stroke();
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

  function labelWidth(ctx, text) {
    var parts = text.split("_B"), w = 0, f = ctx.font;
    for (var i = 0; i < parts.length; i++) {
      w += ctx.measureText(parts[i]).width;
      if (i < parts.length - 1) { ctx.font = "9px system-ui, sans-serif"; w += ctx.measureText("B").width; ctx.font = f; }
    }
    return w;
  }
  function fillLabelCentered(ctx, text, x, y) {
    var a = ctx.textAlign; ctx.textAlign = "left";
    fillLabel(ctx, text, x - labelWidth(ctx, text) / 2, y);
    ctx.textAlign = a;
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
    var sL, sH, sX, sY, running = false, visible = true;

    var box = h("canvas", { role: "img", "aria-label": "Box of colliding disks" });
    var ch1 = h("canvas", { role: "img", "aria-label": "Average kinetic energy of light and heavy particles over time" });
    var ch2 = h("canvas", { role: "img", "aria-label": "Average kinetic energy in the x and y directions over time" });
    var readout = h("div", { class: "eq-readout" });

    var cN = slider("Number of disks", 40, 400, 20, 200, String, restart);
    var cR = slider("Disk radius", 0.004, 0.02, 0.001, 0.01, function (v) { return v.toFixed(3); }, restart);
    var cM = slider("Mass ratio (heavy / light)", 1, 25, 1, 5, String, restart);
    var cS = select("Starting state", [
      ["lightx", "Only light disks, moving along x"],
      ["xonly", "All disks moving along x"],
      ["light", "Only light disks moving"],
      ["random", "Random directions, equal energies"]
    ], "lightx", restart);
    var cV = slider("Simulation speed", 1, 20, 1, 2, function (v) { return v + "×"; }, function () {});
    var bPause = h("button", { type: "button", text: "Start" });
    var bRestart = h("button", { type: "button", text: "Restart" });
    function setRunning(v) { running = v; bPause.textContent = v ? "Pause" : (hist.series[0].length > 1 ? "Resume" : "Start"); }
    bPause.addEventListener("click", function () { setRunning(!running); });
    bRestart.addEventListener("click", function () { restart(); setRunning(true); });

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
        if (start === "lightx") { ke = heavy[i] ? 0 : 2 * kT; th = Math.random() < 0.5 ? 0 : Math.PI; }
        else if (start === "xonly") { ke = kT; th = Math.random() < 0.5 ? 0 : Math.PI; }
        else if (start === "light") ke = heavy[i] ? 0 : 2 * kT;
        else ke = kT;
        var v = Math.sqrt(2 * ke / m[i]);
        vx[i] = v * Math.cos(th); vy[i] = v * Math.sin(th);
      }
      hist.reset(4);
      var s = stats(); sL = s.L; sH = s.H; sX = s.X; sY = s.Y;
      hist.add([sL, sH, sX, sY]);
      if (!running) bPause.textContent = "Start";
      draw();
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
    var alpha, kT, gam, start, q, p, sKE, sV, running = false, visible = true;
    var hist = new History(CAP), counts = null, countsKey = "";

    var histCv = h("canvas", { role: "img", "aria-label": "Histogram of particle positions with the Boltzmann distribution" });
    var chart = h("canvas", { role: "img", "aria-label": "Average kinetic and potential energy over time" });
    var readout = h("div", { class: "eq-readout" });

    var cA = slider("Exponent α in V = ½|q|<sup>α</sup>", 1, 8, 0.5, 4, function (v) { return v.toFixed(1); }, function (v) { alpha = v; });
    var cT = slider("Temperature k<sub>B</sub>T", 0.2, 2, 0.1, 1, function (v) { return v.toFixed(1); }, function (v) { kT = v; });
    var cG = slider("Coupling to the bath (friction γ)", 0.05, 5, 0.05, 0.2, function (v) { return v.toFixed(2); }, function (v) { gam = v; });
    var cS = select("Starting state", [
      ["displaced", "Displaced, at rest"],
      ["rest", "At the bottom, at rest"]
    ], "displaced", restart);
    var cV = slider("Simulation speed", 1, 20, 1, 1, function (v) { return v + "×"; }, function () {});
    var bPause = h("button", { type: "button", text: "Start" });
    var bRestart = h("button", { type: "button", text: "Restart" });
    function setRunning(v) { running = v; bPause.textContent = v ? "Pause" : (hist.series[0].length > 1 ? "Resume" : "Start"); }
    bPause.addEventListener("click", function () { setRunning(!running); });
    bRestart.addEventListener("click", function () { restart(); setRunning(true); });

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
      hist.add([sKE, sV]);
      if (!running) bPause.textContent = "Start";
      draw();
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
      // fixed vertical scale, set by the equilibrium (Boltzmann) curve alone;
      // bars taller than the panel (e.g. the starting spikes) are cut off at the top
      var peak = 0;
      for (i = 0; i < BINS; i++) { thy[i] = thy[i] / Z * M; peak = Math.max(peak, thy[i]); }
      var yMax = peak * 1.4;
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
        var bh = Math.min(counts[i] / yMax, 1) * ph, bx = L + i * pw / BINS;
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
      var yMax = Math.max(1.6 * Math.max(tKE, tV), dataMax * 1.08);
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

  // =====================================================================
  // Demo 3: work and heat for a single Brownian bead in a stiffening trap
  // =====================================================================
  function trapWork(root) {
    var DT = 0.01, M = 400, NB = 1, kT = 1, k1 = 1, BINS = 36, MAXW = 40000;
    var tau, gam, ratio, k2, steps, step, x, p, W, Q, U0, k, running = false, visible = true;
    var Wall = [], runs = 0, track, lastTrack = null, stride, histCv, runCv, trapCv;

    trapCv = h("canvas", { role: "img", "aria-label": "Beads in the harmonic trap" });
    runCv = h("canvas", { role: "img", "aria-label": "Work, heat and energy change during one run" });
    histCv = h("canvas", { role: "img", "aria-label": "Histogram of the work done in each run" });
    var readout = h("div", { class: "eq-readout" });
    var runCap = h("p", { class: "eq-cap", text: "Energy bookkeeping for one run" });

    function logFmt(v) { var t = Math.pow(10, v); return t < 1 ? t.toFixed(2) : t < 10 ? t.toFixed(1) : t.toFixed(0); }
    var cT = slider("Duration of the stiffening, τ", -1, 1.7, 0.05, 0, logFmt, reset);
    var cR = slider("Final / initial stiffness, k₂/k₁", 1.5, 8, 0.5, 4, function (v) { return v.toFixed(1); }, reset);
    var cG = slider("Friction γ", 0.2, 5, 0.1, 1, function (v) { return v.toFixed(1); }, reset);
    var cN = select("Beads per run, N", [["1", "1 bead"], ["10", "10 beads"], ["100", "100 beads"]], "1", reset);
    // speed = simulated time per second of real time (1× to 100×, logarithmic slider)
    var cV = slider("Simulation speed", 0, 2, 0.05, 0, function (v) { var sp = Math.pow(10, v); return (sp < 10 ? sp.toFixed(1) : sp.toFixed(0)) + "×"; }, function () {});
    var bPause = h("button", { type: "button", text: "Start" });
    var bReset = h("button", { type: "button", text: "Clear histogram" });
    var lastT = null, acc = 0;
    function setRunning(v) { running = v; bPause.textContent = v ? "Pause" : (runs ? "Resume" : "Start"); }
    bPause.addEventListener("click", function () { setRunning(!running); });
    bReset.addEventListener("click", function () { reset(); });

    root.appendChild(h("div", { class: "eq-panels" }, [
      h("div", null, [
        h("p", { class: "eq-cap", text: "The trap and some of the beads" }),
        legend([{ kind: "dot", color: COLOR_A, label: "the bead tracked on the right" }, { kind: "dot", color: "#9ca3af", label: "other beads" }]),
        trapCv,
        runCap,
        legend([{ color: COLOR_A, label: "work done on the bead, W" }, { color: COLOR_B, label: "heat from the water, Q" }, { color: COLOR_C, label: "ΔU = W + Q" }]),
        runCv
      ]),
      h("div", null, [
        h("p", { class: "eq-cap", text: "Work done in each run, per bead" }),
        legend([{ kind: "dot", color: COLOR_A, label: "histogram of W" }, { kind: "ref", label: "slow (quasi-static) value" }, { color: "#191919", label: "average ⟨W⟩" }]),
        histCv
      ])
    ]));
    root.appendChild(h("div", { class: "eq-controls" }, [cT.el, cR.el, cG.el, cN.el, cV.el,
      h("div", { class: "eq-buttons" }, [bPause, bReset])]));
    root.appendChild(readout);

    function Wqs() { return 0.5 * kT * Math.log(k2 / k1); }

    function reset() {
      tau = Math.pow(10, cT.get()); ratio = cR.get(); gam = cG.get(); k2 = ratio * k1;
      NB = +cN.get(); M = NB === 1 ? 400 : NB === 10 ? 1000 : 4000;
      steps = Math.max(1, Math.round(tau / DT));
      Wall = []; runs = 0; lastTrack = null;
      newBatch();
      if (!running) bPause.textContent = "Start";
      draw();
    }

    // Start M fresh runs, each from equilibrium in the initial trap.
    function newBatch() {
      x = new Float64Array(M); p = new Float64Array(M); W = new Float64Array(M); Q = new Float64Array(M); U0 = new Float64Array(M);
      for (var i = 0; i < M; i++) {
        x[i] = gauss() * Math.sqrt(kT / k1); p[i] = gauss() * Math.sqrt(kT);
        U0[i] = 0.5 * p[i] * p[i] + 0.5 * k1 * x[i] * x[i];
      }
      step = 0; k = k1;
      stride = Math.max(1, Math.ceil(steps / 300));
      track = { W: [0], Q: [0], U: [0], cap: Math.ceil(steps / stride) + 1 };
    }

    // One time step for all beads: change the trap (work), then BAOAB dynamics.
    // Heat is the energy change caused by the bath (the O step); the small
    // energy error of the B and A steps is included in Q so that ΔU = W + Q exactly.
    function advance() {
      var kNew = k1 + (k2 - k1) * (step + 1) / steps;
      var c1 = Math.exp(-gam * DT), c2 = Math.sqrt((1 - c1 * c1) * kT), hdt = 0.5 * DT;
      for (var i = 0; i < M; i++) {
        var xi = x[i], pi = p[i];
        var e0 = 0.5 * pi * pi + 0.5 * k * xi * xi;
        W[i] += 0.5 * (kNew - k) * xi * xi;           // work: the trap changes, the bead does not move
        pi -= hdt * kNew * xi;
        xi += hdt * pi;
        pi = c1 * pi + c2 * gauss();
        xi += hdt * pi;
        pi -= hdt * kNew * xi;
        var e1 = 0.5 * pi * pi + 0.5 * kNew * xi * xi;
        Q[i] += e1 - e0 - 0.5 * (kNew - k) * x[i] * x[i];
        x[i] = xi; p[i] = pi;
      }
      k = kNew; step++;
      if (step % stride === 0 || step === steps) {
        var u = 0.5 * p[0] * p[0] + 0.5 * k * x[0] * x[0] - U0[0];
        track.W.push(W[0]); track.Q.push(Q[0]); track.U.push(u);
      }
      if (step >= steps) {
        lastTrack = track;
        // a run is a group of NB beads compressed together; record its work per bead
        for (var g = 0; g < M; g += NB) {
          var sw = 0; for (var j = g; j < g + NB; j++) sw += W[j];
          Wall.push(sw / NB);
        }
        if (Wall.length > MAXW) Wall.splice(0, Wall.length - MAXW);
        runs += M / NB;
        return true;
      }
      return false;
    }

    function drawTrap() {
      var c = fit(trapCv, 0.5), ctx = c.ctx, Wd = c.w, Hd = c.h, ink = textColor(root);
      ctx.clearRect(0, 0, Wd, Hd);
      var xmax = 3.2 * Math.sqrt(kT / k1), vmax = 0.5 * k2 * xmax * xmax * 0.35;
      function X(v) { return Wd / 2 + v / xmax * (Wd / 2 - 8); }
      function Yv(v) { return Hd - 14 - Math.min(v, vmax) / vmax * (Hd - 24); }
      ctx.strokeStyle = ink; ctx.globalAlpha = 0.25; ctx.lineWidth = 1.5; ctx.beginPath();
      var started = false;
      for (var i = 0; i <= 240; i++) {
        var xx = -xmax + 2 * xmax * i / 240, vv = 0.5 * k * xx * xx;
        if (vv > vmax) { started = false; continue; }
        if (started) ctx.lineTo(X(xx), Yv(vv)); else { ctx.moveTo(X(xx), Yv(vv)); started = true; }
      }
      ctx.stroke(); ctx.globalAlpha = 1;
      for (var n = 39; n >= 0; n--) {
        if (0.5 * k * x[n] * x[n] > vmax) continue;
        ctx.fillStyle = n === 0 ? COLOR_A : "#9ca3af";
        ctx.beginPath(); ctx.arc(X(x[n]), Yv(0.5 * k * x[n] * x[n]), n === 0 ? 5 : 3, 0, 2 * Math.PI); ctx.fill();
      }
      ctx.fillStyle = ink; ctx.globalAlpha = 0.7; ctx.font = "11px system-ui, sans-serif"; ctx.textAlign = "left";
      ctx.fillText("stiffness k = " + k.toFixed(2) + "   (" + Math.round(100 * step / steps) + "% of the run)", 4, 12);
      ctx.globalAlpha = 1;
    }

    function drawRun() {
      var tr = lastTrack || track;
      runCap.textContent = lastTrack ? "Energy bookkeeping for the last completed run (one bead)" : "Energy bookkeeping for the current run (one bead)";
      var all = tr.W.concat(tr.Q, tr.U, [0]);
      var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
      var pad = Math.max(0.2, 0.1 * (hi - lo));
      drawChart(fit(runCv, 0.45), root, { series: [{ data: tr.W, color: COLOR_A }, { data: tr.Q, color: COLOR_B }, { data: tr.U, color: COLOR_C }],
        refs: [], yMin: lo - pad, yMax: hi + pad, cap: tr.cap, xLabel: "time during the run →", yLabel: "energy (k_BT)" });
    }

    function drawHist() {
      var c = fit(histCv, 0.9), ctx = c.ctx, Wd = c.w, Hd = c.h, ink = textColor(root);
      var L = 10, R = 10, T = 10, B = 26, pw = Wd - L - R, ph = Hd - T - B;
      ctx.clearRect(0, 0, Wd, Hd);
      var wq = Wqs(), fast = 0.5 * (k2 - k1) * kT / k1;
      var lo = Math.min(-0.5, wq - 2), hi = Math.max(fast * 2.5, wq + 3);
      if (Wall.length > 50) {
        var sorted = Wall.slice().sort(function (a, b) { return a - b; });
        lo = Math.min(lo, sorted[Math.floor(0.002 * sorted.length)]);
        hi = Math.min(Math.max(wq + 2, sorted[Math.floor(0.995 * sorted.length)]), Math.max(hi, wq + 2));
      }
      function X(v) { return L + (v - lo) / (hi - lo) * pw; }
      var counts = new Array(BINS).fill(0), bw = (hi - lo) / BINS, mean = 0, below = 0;
      for (var i = 0; i < Wall.length; i++) {
        var b = Math.floor((Wall[i] - lo) / bw); if (b >= 0 && b < BINS) counts[b]++;
        mean += Wall[i]; if (Wall[i] < wq) below++;
      }
      if (Wall.length) mean /= Wall.length;
      var peak = Math.max.apply(null, counts) || 1;
      ctx.fillStyle = COLOR_A;
      for (i = 0; i < BINS; i++) {
        var bh = counts[i] / peak * ph * 0.92;
        if (bh > 0) ctx.fillRect(X(lo + i * bw) + 1, T + ph - bh, pw / BINS - 2, bh);
      }
      // axis and ticks
      ctx.strokeStyle = ink; ctx.globalAlpha = 0.35; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(L, T + ph); ctx.lineTo(L + pw, T + ph); ctx.stroke();
      ctx.globalAlpha = 0.7; ctx.fillStyle = ink; ctx.font = "11px system-ui, sans-serif"; ctx.textAlign = "center";
      var st = niceStep(hi - lo);
      for (var t = Math.ceil(lo / st) * st; t <= hi; t += st) ctx.fillText(+t.toFixed(2) + "", X(t), T + ph + 13);
      fillLabelCentered(ctx, NB === 1 ? "work W, in units of k_BT" : "work per bead, W/N, in units of k_BT", L + pw / 2, Hd - 2);
      ctx.globalAlpha = 1;
      // quasi-static value
      ctx.strokeStyle = COLOR_REF; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(X(wq), T); ctx.lineTo(X(wq), T + ph); ctx.stroke(); ctx.setLineDash([]);
      if (Wall.length) {
        ctx.strokeStyle = "#191919"; ctx.globalAlpha = 0.85; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(X(mean), T); ctx.lineTo(X(mean), T + ph); ctx.stroke(); ctx.globalAlpha = 1;
      }
      return { mean: mean, below: Wall.length ? below / Wall.length : 0, wq: wq };
    }

    function draw() {
      drawTrap(); drawRun();
      var st = drawHist();
      readout.innerHTML = runs
        ? "Runs completed: " + runs + " &nbsp;·&nbsp; average work per bead = " + st.mean.toFixed(3) + " k<sub>B</sub>T" +
          " &nbsp;·&nbsp; slow value = " + st.wq.toFixed(3) + " k<sub>B</sub>T" +
          " &nbsp;·&nbsp; extra work beyond the slow value = " + (st.mean - st.wq).toFixed(3) + " k<sub>B</sub>T" +
          " &nbsp;·&nbsp; runs below the slow value: " + (100 * st.below).toFixed(1) + "%"
        : "Slow (quasi-static) value of the work: " + Wqs().toFixed(3) + " k<sub>B</sub>T. Press Start to begin the runs.";
    }

    function frame(now) {
      var dtReal = lastT === null ? 0 : Math.min(0.1, (now - lastT) / 1000);
      lastT = now;
      if (running && visible) {
        acc += Math.pow(10, cV.get()) * dtReal / DT;       // time steps owed
        var n = Math.floor(acc); acc -= n;
        var maxSteps = Math.max(1, Math.floor(4e5 / M));    // keep each frame light
        if (n > maxSteps) { n = maxSteps; acc = 0; }
        for (var i = 0; i < n; i++) if (advance()) newBatch();
        draw();
      }
      requestAnimationFrame(frame);
    }

    reset();
    whenVisible(root, function (v) { visible = v; });
    window.addEventListener("resize", draw);
    requestAnimationFrame(frame);
  }

  // =====================================================================
  // Demo 4: random walkers on a one-dimensional lattice
  // =====================================================================
  function randomWalk(root) {
    var NPATH = 25;
    var M, NMAX, mode, p, a, n, x, last, paths, varHist, meanHist, running = false, visible = true;
    var lastT = null, acc = 0;

    var pathCv = h("canvas", { role: "img", "aria-label": "Paths of some of the walkers, position against number of steps" });
    var varCv = h("canvas", { role: "img", "aria-label": "Variance of the position against number of steps" });
    var histCv = h("canvas", { role: "img", "aria-label": "Histogram of the positions of all walkers" });
    var readout = h("div", { class: "eq-readout" });

    var cMode = select("Kind of walk", [["ind", "independent steps"], ["per", "persistent steps"]], "ind", reset);
    var cP = slider("Probability of a step to the right, p", 0.05, 0.95, 0.05, 0.5, function (v) { return v.toFixed(2); }, reset);
    var cA = slider("Probability of repeating the previous step, a", 0.05, 0.95, 0.05, 0.8, function (v) { return v.toFixed(2); }, reset);
    var cM = select("Number of walkers", [["200", "200"], ["2000", "2000"], ["20000", "20 000"]], "2000", reset);
    var cN = select("Number of steps", [["100", "100"], ["400", "400"], ["1600", "1600"]], "400", reset);
    var cV = slider("Speed", 0, 2.5, 0.05, 1.2, function (v) { return Math.round(Math.pow(10, v)) + " steps/s"; }, function () {});
    var bRun = h("button", { type: "button", text: "Start" });
    var bReset = h("button", { type: "button", text: "Reset" });
    function setRunning(v) { running = v; bRun.textContent = v ? "Pause" : (n >= NMAX ? "Done" : n ? "Resume" : "Start"); }
    bRun.addEventListener("click", function () { if (n < NMAX) setRunning(!running); });
    bReset.addEventListener("click", function () { reset(); });

    root.appendChild(h("div", { class: "eq-panels" }, [
      h("div", null, [
        h("p", { class: "eq-cap", text: "Paths of " + NPATH + " of the walkers" }),
        legend([{ color: COLOR_A, label: "walkers" }, { kind: "ref", label: "mean ± 2 standard deviations (theory)" }]),
        pathCv,
        h("p", { class: "eq-cap", text: "Variance of the position" }),
        legend([{ color: COLOR_B, label: "all walkers" }, { kind: "ref", label: "theory" }]),
        varCv
      ]),
      h("div", null, [
        h("p", { class: "eq-cap", text: "Where all the walkers are now" }),
        legend([{ kind: "dot", color: COLOR_A, label: "fraction of walkers" }, { kind: "ref", label: "theory" }]),
        histCv
      ])
    ]));
    root.appendChild(h("div", { class: "eq-controls" }, [cMode.el, cP.el, cA.el, cM.el, cN.el, cV.el,
      h("div", { class: "eq-buttons" }, [bRun, bReset])]));
    root.appendChild(readout);

    // ----- theory -----
    function thMean(k) { return mode === "ind" ? (2 * p - 1) * k : 0; }
    function thVar(k) {
      if (mode === "ind") return 4 * p * (1 - p) * k;
      var r = 2 * a - 1;
      return k * (1 + r) / (1 - r) - 2 * r * (1 - Math.pow(r, k)) / ((1 - r) * (1 - r));
    }
    function lgam(z) {   // log Gamma(z), Lanczos approximation
      var g = 7, c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
        -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
      if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lgam(1 - z);
      z -= 1; var s = c[0]; for (var i = 1; i < g + 2; i++) s += c[i] / (z + i);
      var t = z + g + 0.5;
      return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(s);
    }
    // probability of being at site m after k steps
    function thP(m, k) {
      if (((m + k) % 2 + 2) % 2 !== 0 || Math.abs(m) > k) return 0;
      if (mode === "ind") {
        var nf = (k + m) / 2;
        return Math.exp(lgam(k + 1) - lgam(nf + 1) - lgam(k - nf + 1) + nf * Math.log(p) + (k - nf) * Math.log(1 - p));
      }
      var v = thVar(k);
      return 2 * Math.exp(-m * m / (2 * v)) / Math.sqrt(2 * Math.PI * v);   // sites are 2 apart
    }

    function reset() {
      mode = cMode.get(); p = cP.get(); a = cA.get(); M = +cM.get(); NMAX = +cN.get();
      cP.el.style.opacity = mode === "ind" ? 1 : 0.4; cA.el.style.opacity = mode === "per" ? 1 : 0.4;
      x = new Int32Array(M); last = new Int8Array(M); n = 0;
      paths = []; for (var i = 0; i < NPATH; i++) paths.push([0]);
      varHist = [0]; meanHist = [0];
      setRunning(false);
      draw();
    }

    function stepAll() {
      for (var i = 0; i < M; i++) {
        var s;
        if (mode === "ind" || n === 0) s = Math.random() < (mode === "ind" ? p : 0.5) ? 1 : -1;
        else s = Math.random() < a ? last[i] : -last[i];
        last[i] = s; x[i] += s;
      }
      n++;
      var sum = 0, sum2 = 0;
      for (i = 0; i < M; i++) { sum += x[i]; sum2 += x[i] * x[i]; }
      var mu = sum / M;
      meanHist.push(mu); varHist.push(sum2 / M - mu * mu);
      for (i = 0; i < NPATH; i++) paths[i].push(x[i]);
      if (n >= NMAX) setRunning(false);
    }

    function axes(ctx, L, T, pw, ph, ink) {
      ctx.strokeStyle = ink; ctx.globalAlpha = 0.35; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L, T + ph); ctx.lineTo(L + pw, T + ph); ctx.stroke();
      ctx.globalAlpha = 1;
    }

    function drawPaths() {
      var c = fit(pathCv, 0.62), ctx = c.ctx, W = c.w, H = c.h, ink = textColor(root);
      var L = 42, R = 10, T = 8, B = 26, pw = W - L - R, ph = H - T - B;
      ctx.clearRect(0, 0, W, H);
      var lo = 0, hi = 0;
      for (var k = 0; k <= NMAX; k += Math.max(1, NMAX / 50)) {
        var s = 2.6 * Math.sqrt(thVar(k)); lo = Math.min(lo, thMean(k) - s); hi = Math.max(hi, thMean(k) + s);
      }
      lo = Math.floor(lo); hi = Math.ceil(hi);
      function X(k) { return L + k / NMAX * pw; }
      function Y(v) { return T + ph - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * ph; }
      ctx.font = "11px system-ui, sans-serif"; ctx.fillStyle = ink;
      var st = niceStep(hi - lo);
      ctx.textAlign = "right"; ctx.textBaseline = "middle";
      for (var y = Math.ceil(lo / st) * st; y <= hi; y += st) {
        ctx.strokeStyle = "rgba(127,127,127,0.18)"; ctx.beginPath(); ctx.moveTo(L, Y(y)); ctx.lineTo(L + pw, Y(y)); ctx.stroke();
        ctx.globalAlpha = 0.7; ctx.fillText(y + "", L - 6, Y(y)); ctx.globalAlpha = 1;
      }
      ctx.textAlign = "center"; ctx.textBaseline = "alphabetic"; ctx.globalAlpha = 0.7;
      ctx.fillText("number of steps n →", L + pw / 2, H - 6);
      ctx.save(); ctx.translate(11, T + ph / 2); ctx.rotate(-Math.PI / 2); ctx.fillText("position x", 0, 0); ctx.restore();
      ctx.globalAlpha = 1;
      // theory envelope
      ctx.strokeStyle = COLOR_REF; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
      [-2, 0, 2].forEach(function (f) {
        ctx.beginPath();
        for (var k = 0; k <= NMAX; k += Math.max(1, NMAX / 200)) {
          var v = thMean(k) + f * Math.sqrt(thVar(k));
          if (k === 0) ctx.moveTo(X(k), Y(v)); else ctx.lineTo(X(k), Y(v));
        }
        ctx.stroke();
      });
      ctx.setLineDash([]);
      ctx.strokeStyle = COLOR_A; ctx.lineWidth = 1; ctx.globalAlpha = 0.55; ctx.lineJoin = "round";
      paths.forEach(function (pt) {
        ctx.beginPath();
        for (var k = 0; k < pt.length; k++) { if (k === 0) ctx.moveTo(X(k), Y(pt[k])); else ctx.lineTo(X(k), Y(pt[k])); }
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
      axes(ctx, L, T, pw, ph, ink);
    }

    function drawVar() {
      var c = fit(varCv, 0.42), ctx = c.ctx, W = c.w, H = c.h, ink = textColor(root);
      var L = 50, R = 10, T = 8, B = 26, pw = W - L - R, ph = H - T - B;
      ctx.clearRect(0, 0, W, H);
      var ymax = 1.2 * thVar(NMAX);
      for (var i = 0; i < varHist.length; i++) ymax = Math.max(ymax, varHist[i] * 1.05);
      function X(k) { return L + k / NMAX * pw; }
      function Y(v) { return T + ph - Math.min(v, ymax) / ymax * ph; }
      var st = niceStep(ymax);
      ctx.font = "11px system-ui, sans-serif"; ctx.fillStyle = ink; ctx.textAlign = "right"; ctx.textBaseline = "middle";
      for (var y = 0; y <= ymax; y += st) {
        ctx.strokeStyle = "rgba(127,127,127,0.18)"; ctx.beginPath(); ctx.moveTo(L, Y(y)); ctx.lineTo(L + pw, Y(y)); ctx.stroke();
        ctx.globalAlpha = 0.7; ctx.fillText(+y.toFixed(1) + "", L - 6, Y(y)); ctx.globalAlpha = 1;
      }
      ctx.textAlign = "center"; ctx.textBaseline = "alphabetic"; ctx.globalAlpha = 0.7;
      ctx.fillText("number of steps n →", L + pw / 2, H - 6);
      ctx.save(); ctx.translate(11, T + ph / 2); ctx.rotate(-Math.PI / 2); ctx.fillText("variance", 0, 0); ctx.restore();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = COLOR_REF; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]); ctx.beginPath();
      for (var k = 0; k <= NMAX; k += Math.max(1, NMAX / 200)) { if (k === 0) ctx.moveTo(X(k), Y(thVar(k))); else ctx.lineTo(X(k), Y(thVar(k))); }
      ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = COLOR_B; ctx.lineWidth = 2; ctx.beginPath();
      for (i = 0; i < varHist.length; i++) { if (i === 0) ctx.moveTo(X(i), Y(varHist[i])); else ctx.lineTo(X(i), Y(varHist[i])); }
      ctx.stroke();
      axes(ctx, L, T, pw, ph, ink);
    }

    function drawHist() {
      var c = fit(histCv, 0.9), ctx = c.ctx, W = c.w, H = c.h, ink = textColor(root);
      var L = 12, R = 12, T = 22, B = 30, pw = W - L - R, ph = H - T - B;
      ctx.clearRect(0, 0, W, H);
      ctx.font = "11px system-ui, sans-serif"; ctx.fillStyle = ink;
      if (n === 0) {
        ctx.globalAlpha = 0.7; ctx.textAlign = "center";
        ctx.fillText("All walkers start at x = 0. Press Start.", L + pw / 2, T + ph / 2); ctx.globalAlpha = 1;
        axes(ctx, L, T, pw, ph, ink); return;
      }
      var mu = thMean(n), sd = Math.sqrt(Math.max(thVar(n), 1));
      var lo = Math.max(-n, Math.floor(mu - 4.5 * sd)), hi = Math.min(n, Math.ceil(mu + 4.5 * sd));
      if ((lo + n) % 2) lo--; if ((hi + n) % 2) hi++;
      var nsites = (hi - lo) / 2 + 1, g = Math.max(1, Math.ceil(nsites / 60)), nb = Math.ceil(nsites / g);
      var counts = new Array(nb).fill(0), theory = new Array(nb).fill(0);
      for (var i = 0; i < M; i++) {
        var b = Math.floor((x[i] - lo) / 2 / g); if (b >= 0 && b < nb) counts[b]++;
      }
      for (var j = 0; j < nsites; j++) theory[Math.floor(j / g)] += thP(lo + 2 * j, n);
      var ymax = 1.3 * Math.max.apply(null, theory);
      var bw = pw / nb;
      function Y(v) { return T + ph - Math.min(v, ymax) / ymax * ph; }
      ctx.fillStyle = COLOR_A;
      for (b = 0; b < nb; b++) { var f = counts[b] / M; if (f > 0) ctx.fillRect(L + b * bw + 1, Y(f), Math.max(1, bw - 2), T + ph - Y(f)); }
      ctx.strokeStyle = COLOR_REF; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]); ctx.beginPath();
      for (b = 0; b < nb; b++) { var px = L + (b + 0.5) * bw; if (b === 0) ctx.moveTo(px, Y(theory[b])); else ctx.lineTo(px, Y(theory[b])); }
      ctx.stroke(); ctx.setLineDash([]);
      axes(ctx, L, T, pw, ph, ink);
      ctx.fillStyle = ink; ctx.globalAlpha = 0.7; ctx.textAlign = "center";
      var st = niceStep(hi - lo);
      for (var t = Math.ceil(lo / st) * st; t <= hi; t += st) ctx.fillText(t + "", L + ((t - lo) / 2 / g + 0.5) * bw, T + ph + 14);
      ctx.fillText("position x after n = " + n + " steps", L + pw / 2, H - 2);
      ctx.textAlign = "left";
      ctx.fillText(g === 1 ? "one bar per site (only sites with the same parity as n can be occupied)" : "each bar groups " + g + " occupied sites", L, 12);
      ctx.globalAlpha = 1;
    }

    function draw() {
      drawPaths(); drawVar(); drawHist();
      var mu = meanHist[meanHist.length - 1], vr = varHist[varHist.length - 1];
      readout.innerHTML = "Steps n = " + n + " of " + NMAX +
        " &nbsp;·&nbsp; mean position ⟨x⟩ = " + mu.toFixed(2) + " (theory " + thMean(n).toFixed(2) + ")" +
        " &nbsp;·&nbsp; variance = " + vr.toFixed(1) + " (theory " + thVar(n).toFixed(1) + ")";
    }

    function frame(now) {
      var dtReal = lastT === null ? 0 : Math.min(0.1, (now - lastT) / 1000);
      lastT = now;
      if (running && visible) {
        acc += Math.pow(10, cV.get()) * dtReal;
        var k = Math.floor(acc); acc -= k;
        var maxK = Math.max(1, Math.floor(2e6 / M)); if (k > maxK) { k = maxK; acc = 0; }
        for (var i = 0; i < k && n < NMAX; i++) stepAll();
        draw();
      }
      requestAnimationFrame(frame);
    }

    reset();
    whenVisible(root, function (v) { visible = v; });
    window.addEventListener("resize", draw);
    requestAnimationFrame(frame);
  }

  // =====================================================================
  // Demo 5: the Ehrenfest urn (molecules hopping between two halves of a box)
  // =====================================================================
  function ehrenfestUrn(root) {
    var MAXN = 1000, LN2 = Math.LN2;
    var lf = new Float64Array(MAXN + 2);
    for (var q = 2; q <= MAXN + 1; q++) lf[q] = lf[q - 1] + Math.log(q);
    function lnC(n, k) { return lf[n] - lf[k] - lf[n - k]; }
    var STOPS = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000];

    var N, mode, side, ux, uy, nL, step, hist, stride, counts, samples, equil, hits, lastIdx;
    var running = false, visible = true, acc = 0, lastT = null;

    var boxCv = h("canvas", { role: "img", "aria-label": "Box with molecules in the left and right halves" });
    var tsCv = h("canvas", { role: "img", "aria-label": "Number of molecules in the left half against step number" });
    var sCv = h("canvas", { role: "img", "aria-label": "Entropy as a fraction of its maximum against step number" });
    var hCv = h("canvas", { role: "img", "aria-label": "Histogram of the number of molecules in the left half, with the binomial distribution" });
    var hCap = h("p", { class: "eq-cap" });
    var readout = h("div", { class: "eq-readout" });

    var cN = select("Number of molecules, N", [["10", "10"], ["20", "20"], ["50", "50"], ["100", "100"], ["500", "500"], ["1000", "1000"]], "100", reset);
    var cMode = select("Start from", [["left", "all molecules on the left"], ["random", "a random split"]], "left", reset);
    var cV = slider("Speed", 0, STOPS.length - 1, 1, 5, function (v) { return STOPS[v].toLocaleString("en-US") + " steps/s"; }, function () {});
    var bRun = h("button", { type: "button", text: "Start" });
    var bOne = h("button", { type: "button", text: "One step" });
    var bReset = h("button", { type: "button", text: "Reset" });
    function setRunning(v) { running = v; acc = 0; bRun.textContent = v ? "Pause" : (step ? "Resume" : "Start"); }
    bRun.addEventListener("click", function () { setRunning(!running); });
    bOne.addEventListener("click", function () { setRunning(false); doStep(); draw(); });
    bReset.addEventListener("click", function () { reset(); });

    root.appendChild(h("div", { class: "eq-panels" }, [
      h("div", null, [
        h("p", { class: "eq-cap", text: "The box: blue molecules are in the left half, orange in the right. The ringed molecule moved last." }),
        boxCv,
        h("p", { class: "eq-cap", text: "Molecules in the left half, n" }),
        legend([{ color: COLOR_A, label: "n" }, { kind: "ref", label: "N/2, with a band of ± one standard deviation, √N/2" }]),
        tsCv
      ]),
      h("div", null, [
        h("p", { class: "eq-cap", text: "Entropy S = k_B ln W(n), as a fraction of its maximum" }),
        sCv,
        hCap,
        legend([{ kind: "dot", color: COLOR_A, label: "fraction of steps" }, { color: "#191919", label: "W(n)/2<sup>N</sup>" }]),
        hCv
      ])
    ]));
    root.appendChild(h("div", { class: "eq-controls" }, [cN.el, cMode.el, cV.el, h("div", { class: "eq-buttons" }, [bRun, bOne, bReset])]));
    root.appendChild(readout);
    // the entropy caption uses k_B: render the subscript
    root.querySelectorAll(".eq-cap").forEach(function (el) { el.innerHTML = el.textContent.replace("k_B", "k<sub>B</sub>"); });

    function reset() {
      N = +cN.get(); mode = cMode.get();
      side = new Uint8Array(N); ux = new Float32Array(N); uy = new Float32Array(N); nL = 0;
      for (var i = 0; i < N; i++) {
        ux[i] = Math.random(); uy[i] = Math.random();
        side[i] = (mode === "random" && Math.random() < 0.5) ? 1 : 0;
        if (side[i] === 0) nL++;
      }
      step = 0; hist = [nL]; stride = 1; hits = 0; lastIdx = -1;
      counts = new Float64Array(N + 1); samples = 0;
      equil = mode === "random" || nL <= N / 2;
      if (equil) { counts[nL]++; samples++; }
      setRunning(false);
      draw();
    }

    function doStep() {
      var i = (Math.random() * N) | 0;
      if (side[i] === 0) { side[i] = 1; nL--; } else { side[i] = 0; nL++; }
      ux[i] = Math.random(); uy[i] = Math.random(); lastIdx = i;
      step++;
      if (nL === 0 || nL === N) hits++;
      if (!equil && nL <= N / 2) equil = true;
      if (equil) { counts[nL]++; samples++; }
      if (step % stride === 0) {
        hist.push(nL);
        if (hist.length > 900) { hist = hist.filter(function (_, j) { return j % 2 === 0; }); stride *= 2; }
      }
    }

    function frameAxes(ctx, W, H, ink, o) {
      var L = o.L || 42, R = 10, T = 8, B = 26, pw = W - L - R, ph = H - T - B;
      function X(x) { return L + (x - o.x0) / ((o.x1 - o.x0) || 1) * pw; }
      function Y(y) { return T + ph - (y - o.y0) / ((o.y1 - o.y0) || 1) * ph; }
      ctx.font = "11px system-ui, sans-serif"; ctx.fillStyle = ink;
      ctx.textAlign = "right"; ctx.textBaseline = "middle";
      o.yt.forEach(function (t) {
        ctx.strokeStyle = "rgba(127,127,127,0.18)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(L, Y(t[0])); ctx.lineTo(L + pw, Y(t[0])); ctx.stroke();
        ctx.globalAlpha = 0.7; ctx.fillText(t[1], L - 6, Y(t[0])); ctx.globalAlpha = 1;
      });
      ctx.textBaseline = "top"; ctx.globalAlpha = 0.7;
      o.xt.forEach(function (t, k) {
        ctx.textAlign = k === 0 ? "left" : k === o.xt.length - 1 ? "right" : "center";
        ctx.fillText(t[1], X(t[0]), T + ph + 5);
      });
      ctx.globalAlpha = 0.35; ctx.strokeStyle = ink;
      ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L, T + ph); ctx.lineTo(L + pw, T + ph); ctx.stroke();
      ctx.globalAlpha = 1;
      return { X: X, Y: Y, L: L, T: T, pw: pw, ph: ph };
    }
    function dashed(ctx, f, y) {
      ctx.strokeStyle = COLOR_REF; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(f.L, y); ctx.lineTo(f.L + f.pw, y); ctx.stroke(); ctx.setLineDash([]);
    }
    function fmtInt(n) { return Math.round(n).toLocaleString("en-US"); }

    function drawBox() {
      var c = fit(boxCv, 0.5), ctx = c.ctx, W = c.w, H = c.h, ink = textColor(root);
      ctx.clearRect(0, 0, W, H);
      var top = 22, bx = 2, by = top, bw = W - 4, bh = H - top - 2;
      ctx.strokeStyle = ink; ctx.globalAlpha = 0.6; ctx.lineWidth = 1.5; ctx.strokeRect(bx, by, bw, bh);
      ctx.setLineDash([5, 5]); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(bx + bw / 2, by); ctx.lineTo(bx + bw / 2, by + bh); ctx.stroke();
      ctx.setLineDash([]); ctx.globalAlpha = 1;
      ctx.font = "600 12px system-ui, sans-serif"; ctx.textBaseline = "middle";
      ctx.fillStyle = COLOR_A; ctx.textAlign = "left"; ctx.fillText("left: " + nL, bx + 2, top / 2);
      ctx.fillStyle = COLOR_B; ctx.textAlign = "right"; ctx.fillText("right: " + (N - nL), bx + bw - 2, top / 2);
      var r = Math.max(1.6, Math.min(5.5, 55 / Math.sqrt(N))), m = r + 3, hw = bw / 2;
      function pos(i) { return [bx + side[i] * hw + m + ux[i] * (hw - 2 * m), by + m + uy[i] * (bh - 2 * m)]; }
      for (var i = 0; i < N; i++) {
        var p = pos(i); ctx.fillStyle = side[i] ? COLOR_B : COLOR_A;
        ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 2 * Math.PI); ctx.fill();
      }
      if (lastIdx >= 0) {
        var pl = pos(lastIdx); ctx.strokeStyle = ink; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(pl[0], pl[1], r + 3.5, 0, 2 * Math.PI); ctx.stroke();
      }
    }

    function series(ctx, f, val) {
      ctx.strokeStyle = COLOR_A; ctx.lineWidth = 1.8; ctx.lineJoin = "round"; ctx.beginPath();
      for (var j = 0; j < hist.length; j++) { var x = f.X(j * stride), y = f.Y(val(hist[j])); if (j === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.lineTo(f.X(step), f.Y(val(nL))); ctx.stroke();
    }

    function drawTS() {
      var c = fit(tsCv, 0.5), ctx = c.ctx, ink = textColor(root);
      ctx.clearRect(0, 0, c.w, c.h);
      var xMax = Math.max(step, 10), sig = Math.sqrt(N) / 2;
      var yt = N % 4 === 0 ? [0, N / 4, N / 2, 3 * N / 4, N] : [0, N / 2, N];
      var f = frameAxes(ctx, c.w, c.h, ink, { x0: 0, x1: xMax, y0: 0, y1: N,
        yt: yt.map(function (v) { return [v, String(Math.round(v))]; }),
        xt: [0, xMax / 2, xMax].map(function (v) { return [v, fmtInt(v)]; }) });
      var y1 = f.Y(Math.min(N, N / 2 + sig)), y2 = f.Y(Math.max(0, N / 2 - sig));
      ctx.fillStyle = "rgba(37,125,224,0.12)"; ctx.fillRect(f.L, y1, f.pw, y2 - y1);
      dashed(ctx, f, f.Y(N / 2));
      series(ctx, f, function (v) { return v; });
    }

    function drawS() {
      var c = fit(sCv, 0.42), ctx = c.ctx, ink = textColor(root);
      ctx.clearRect(0, 0, c.w, c.h);
      var xMax = Math.max(step, 10), smax = lnC(N, Math.floor(N / 2));
      var f = frameAxes(ctx, c.w, c.h, ink, { x0: 0, x1: xMax, y0: 0, y1: 1.05,
        yt: [[0, "0"], [0.5, "0.5"], [1, "1"]], xt: [0, xMax / 2, xMax].map(function (v) { return [v, fmtInt(v)]; }) });
      dashed(ctx, f, f.Y(1));
      series(ctx, f, function (v) { return lnC(N, v) / smax; });
    }

    function drawHist() {
      var c = fit(hCv, 0.55), ctx = c.ctx, ink = textColor(root);
      ctx.clearRect(0, 0, c.w, c.h);
      var sig = Math.sqrt(N) / 2, half = Math.min(N / 2, Math.max(4.5 * sig, 5));
      var lo = Math.max(0, Math.ceil(N / 2 - half)), hi = Math.min(N, Math.floor(N / 2 + half));
      var span = hi - lo + 1, bw = span <= 60 ? 1 : Math.ceil(span / 50), nb = Math.ceil(span / bw);
      var obs = new Float64Array(nb), th = new Float64Array(nb);
      for (var n = lo; n <= hi; n++) { var b = Math.floor((n - lo) / bw); obs[b] += counts[n]; th[b] += Math.exp(lnC(N, n) - N * LN2); }
      var ymax = 0;
      for (b = 0; b < nb; b++) ymax = Math.max(ymax, th[b] * 1.25);   // scale set by theory, not by noise
      var st = niceStep(ymax), yt = [];
      for (var v = 0; v <= ymax + 1e-12; v += st) yt.push([v, (100 * v).toFixed(st * 100 < 1 ? 1 : 0) + "%"]);
      var f = frameAxes(ctx, c.w, c.h, ink, { L: 46, x0: lo - 0.5, x1: hi + 0.5, y0: 0, y1: ymax, yt: yt,
        xt: [lo, Math.round(N / 2), hi].map(function (t) { return [t, String(t)]; }) });
      if (samples) {
        ctx.fillStyle = COLOR_A; ctx.globalAlpha = 0.8;
        for (b = 0; b < nb; b++) {
          var x0 = f.X(lo + b * bw - 0.5) + 1, x1 = f.X(lo + (b + 1) * bw - 0.5) - 1, yb = f.Y(Math.min(ymax, obs[b] / samples));
          ctx.fillRect(x0, yb, Math.max(1, x1 - x0), f.T + f.ph - yb);
        }
        ctx.globalAlpha = 1;
      }
      ctx.strokeStyle = "#191919"; ctx.fillStyle = "#191919"; ctx.lineWidth = 1.2; ctx.beginPath();
      for (b = 0; b < nb; b++) { var xc = f.X(lo + b * bw + (bw - 1) / 2), yc = f.Y(th[b]); if (b === 0) ctx.moveTo(xc, yc); else ctx.lineTo(xc, yc); }
      ctx.stroke();
      for (b = 0; b < nb; b++) { ctx.beginPath(); ctx.arc(f.X(lo + b * bw + (bw - 1) / 2), f.Y(th[b]), 2.2, 0, 2 * Math.PI); ctx.fill(); }
      hCap.textContent = "How often each n occurs (counted from the first time n reaches N/2)" +
        (lo > 0 ? "; n axis zoomed to " + lo + "–" + hi : "") + (bw > 1 ? "; each bar spans " + bw + " values of n" : "");
    }

    function fmtProb(p) {
      if (p >= 0.01) return (100 * p).toFixed(p >= 0.1 ? 1 : 2) + "%";
      var e = Math.floor(Math.log10(p)), m = p / Math.pow(10, e);
      if (m >= 9.95) { m = 1; e++; }
      return m.toFixed(1) + " × 10<sup>" + e + "</sup>";
    }

    function draw() {
      drawBox(); drawTS(); drawS(); drawHist();
      var lw = lnC(N, nL), smax = lnC(N, Math.floor(N / 2)), sg = Math.sqrt(N) / 2;
      readout.innerHTML = "Steps: " + fmtInt(step) + " &nbsp;·&nbsp; returns to all on one side: " + fmtInt(hits) +
        " &nbsp;·&nbsp; probability of the current split, W(n)/2<sup>N</sup> = " + fmtProb(Math.exp(lw - N * LN2)) +
        " &nbsp;·&nbsp; S/k<sub>B</sub> = ln W = " + lw.toFixed(1) + " (" + (smax > 0 ? (100 * lw / smax).toFixed(1) : "0") + "% of the maximum)" +
        " &nbsp;·&nbsp; typical fluctuation at equilibrium: ±" + sg.toFixed(1) + " molecules (" + (200 * sg / N).toFixed(1) + "% of N/2)";
    }

    function frame(now) {
      var dt = lastT === null ? 0 : Math.min(0.1, (now - lastT) / 1000);
      lastT = now;
      if (running && visible) {
        acc += dt * STOPS[cV.get()];
        var n = Math.floor(acc); acc -= n;
        if (n > 6000) n = 6000;
        for (var k = 0; k < n; k++) doStep();
        if (n > 0) draw();
      }
      requestAnimationFrame(frame);
    }

    reset();
    whenVisible(root, function (v) { visible = v; });
    window.addEventListener("resize", draw);
    requestAnimationFrame(frame);
  }

  // ---------- boot ----------
  function boot() {
    injectStyles();
    var demos = { "hard-disks": hardDisks, "potential-well": potentialWell, "trap-work": trapWork, "random-walk": randomWalk, "ehrenfest-urn": ehrenfestUrn };
    document.querySelectorAll(".eq-demo[data-demo]").forEach(function (el) {
      var f = demos[el.getAttribute("data-demo")];
      if (f && !el.dataset.ready) { el.dataset.ready = "1"; f(el); }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
