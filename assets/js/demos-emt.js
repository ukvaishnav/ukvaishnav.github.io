/*
  Interactive demos for the Electromagnetic Theory course.

  Usage in a page:
    <div class="eq-demo" data-demo="field-lines"></div>
    <script src="/assets/js/demos-emt.js" defer></script>

  Demo names: field-lines, gauss-surfaces, image-charge, dipole-field, rc-energy,
  dielectric-refraction, ampere-loops, helmholtz, hysteresis, two-voltmeters,
  rod-rails, helix-orbit, crossed-fields, phasor, resonance-power, lc-ladder,
  standing-wave, bounce-diagram, poynting-circuit, plane-wave-3d, plasma-slab,
  gauge-compare, radiation-kink, moving-charge, box-fourier.
*/
(function () {
  "use strict";

  var A = "#257de0", B = "#f47230", C = "#00b894", REF = "#8a8a8a", P2 = Math.PI * 2;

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
    ".eq-demo .eq-sw.ref{border-top:2px dashed " + REF + "}",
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
    if (document.getElementById("eq-demo-styles-emt")) return;
    var s = document.createElement("style");
    s.id = "eq-demo-styles-emt";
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
    var out = h("b", { text: fmt(value) });
    var input = h("input", { type: "range", min: min, max: max, step: step, value: value });
    input.addEventListener("input", function () { out.textContent = fmt(+input.value); onChange(+input.value); });
    return h("label", null, [h("span", { html: label + ": " }), out, input]);
  }
  function select(label, options, value, onChange) {
    var sel = h("select");
    options.forEach(function (o) {
      var opt = h("option", { value: o[0], text: o[1] });
      if (o[0] === value) opt.selected = true;
      sel.appendChild(opt);
    });
    sel.addEventListener("change", function () { onChange(sel.value); });
    return h("label", null, [h("span", { html: label }), sel]);
  }
  function legend(items) {
    return h("div", { class: "eq-legend" }, items.map(function (it) {
      var sw = h("i", { class: "eq-sw" + (it.kind ? " " + it.kind : "") });
      if (it.kind === "dot") sw.style.background = it.color;
      else if (it.kind !== "ref") sw.style.borderTopColor = it.color;
      return h("span", null, [sw, h("span", { html: it.label })]);
    }));
  }
  function fit(canvas, aspect) {
    var w = canvas.clientWidth || 300, hgt = Math.round(w * aspect), dpr = window.devicePixelRatio || 1;
    canvas.style.height = hgt + "px";
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(hgt * dpr);
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: hgt };
  }
  function whenVisible(root, cb) {
    if (!("IntersectionObserver" in window)) { cb(true); return; }
    new IntersectionObserver(function (es) { cb(es[0].isIntersecting); }).observe(root);
  }

  // ---------- generic demo builder ----------
  /* cfg: sliders [{k,label,min,max,step,v,fmt}], selects [{k,label,opts,v,reset}],
          panels [{aspect,cap,legend,draw(g,P,S),pointer(type,x,y,P,S,g)}],
          init(P,S), step(dt,P,S), anim (bool), readout(P,S) -> html, cols (css grid) */
  function mount(root, cfg) {
    injectStyles();
    var P = {}, S = { t: 0 }, running = true, visible = true, last = null, panels = [], readout;
    var ctlBox = h("div", { class: "eq-controls" });
    function redraw() { draw(); }
    function reinit() { S = { t: 0 }; if (cfg.init) cfg.init(P, S); draw(); }
    (cfg.sliders || []).forEach(function (s) {
      P[s.k] = s.v;
      ctlBox.appendChild(slider(s.label, s.min, s.max, s.step, s.v, s.fmt || String, function (v) {
        P[s.k] = v; if (s.on) s.on(v, P); if (s.reset) { reinit(); } else draw();
      }));
    });
    (cfg.selects || []).forEach(function (s) {
      P[s.k] = s.v;
      ctlBox.appendChild(select(s.label, s.opts, s.v, function (v) { P[s.k] = v; if (s.reset) reinit(); else draw(); }));
    });
    if (cfg.anim) {
      var bPlay = h("button", { type: "button", text: "Pause" }), bReset = h("button", { type: "button", text: "Restart" });
      bPlay.addEventListener("click", function () { running = !running; bPlay.textContent = running ? "Pause" : "Play"; });
      bReset.addEventListener("click", reinit);
      ctlBox.appendChild(h("div", { class: "eq-buttons" }, [bPlay, bReset]));
    }
    var grid = h("div", { class: "eq-panels" });
    if (cfg.cols) grid.style.gridTemplateColumns = cfg.cols;
    else if (cfg.panels.length === 1) grid.style.gridTemplateColumns = "minmax(0,1fr)";
    cfg.panels.forEach(function (p) {
      var cv = h("canvas"), box = h("div");
      if (p.cap) box.appendChild(h("div", { class: "eq-cap", html: p.cap }));
      if (p.legend) box.appendChild(legend(p.legend));
      box.appendChild(cv); grid.appendChild(box);
      panels.push({ cv: cv, cfg: p });
      if (p.pointer) {
        cv.style.touchAction = "none"; cv.style.cursor = "grab";
        var down = false;
        function pos(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
        cv.addEventListener("pointerdown", function (e) { down = true; cv.setPointerCapture(e.pointerId); var q = pos(e); if (p.pointer("down", q[0], q[1], P, S, cv)) draw(); });
        cv.addEventListener("pointermove", function (e) { var q = pos(e); if (down && p.pointer("move", q[0], q[1], P, S, cv)) draw(); });
        cv.addEventListener("pointerup", function () { down = false; p.pointer("up", 0, 0, P, S, cv); });
      }
    });
    readout = h("div", { class: "eq-readout" });
    root.appendChild(grid); root.appendChild(ctlBox); root.appendChild(readout);

    function draw() {
      var ink = getComputedStyle(root).color || "#333";
      panels.forEach(function (p) {
        var f = fit(p.cv, typeof p.cfg.aspect === "function" ? p.cfg.aspect(P) : p.cfg.aspect);
        f.ink = ink; f.root = root;
        f.ctx.clearRect(0, 0, f.w, f.h);
        p.cfg.draw(f, P, S);
        p.g = f;
      });
      if (cfg.readout) readout.innerHTML = cfg.readout(P, S);
    }
    if (cfg.init) cfg.init(P, S);
    draw();
    if (cfg.anim) {
      whenVisible(root, function (v) { visible = v; });
      (function frame(now) {
        var dt = last === null ? 0 : Math.max(0, Math.min(0.05, (now - last) / 1000));
        last = now;
        if (running && visible) {
          S.t += dt * (P.speed || 1);
          if (cfg.step) cfg.step(dt * (P.speed || 1), P, S);
          draw();
        }
        requestAnimationFrame(frame);
      })(null);
    }
    window.addEventListener("resize", draw);
    return { P: P, S: S, draw: draw };
  }

  // ---------- drawing helpers ----------
  function nf(v) { return String(+(+v).toFixed(3)); }
  function axes(g, o) {
    var ctx = g.ctx, L = o.L || 44, R = o.R || 10, T = o.T || 10, Bt = o.B || 30;
    var pw = g.w - L - R, ph = g.h - T - Bt;
    function X(x) { return L + (x - o.x0) / (o.x1 - o.x0) * pw; }
    function Y(y) { return T + ph - (y - o.y0) / (o.y1 - o.y0) * ph; }
    ctx.font = "11px system-ui, sans-serif"; ctx.fillStyle = g.ink; ctx.lineWidth = 1;
    (o.yt || []).forEach(function (v) {
      ctx.strokeStyle = "rgba(127,127,127,0.18)"; ctx.beginPath(); ctx.moveTo(L, Y(v)); ctx.lineTo(L + pw, Y(v)); ctx.stroke();
      ctx.globalAlpha = 0.7; ctx.textAlign = "right"; ctx.textBaseline = "middle";
      ctx.fillText(o.fy ? o.fy(v) : nf(v), L - 6, Y(v)); ctx.globalAlpha = 1;
    });
    (o.xt || []).forEach(function (v) {
      ctx.strokeStyle = "rgba(127,127,127,0.12)"; ctx.beginPath(); ctx.moveTo(X(v), T); ctx.lineTo(X(v), T + ph); ctx.stroke();
      ctx.globalAlpha = 0.7; ctx.textAlign = "center"; ctx.textBaseline = "top";
      ctx.fillText(o.fx ? o.fx(v) : nf(v), X(v), T + ph + 5); ctx.globalAlpha = 1;
    });
    ctx.strokeStyle = g.ink; ctx.globalAlpha = 0.35;
    ctx.strokeRect(L, T, pw, ph); ctx.globalAlpha = 1;
    ctx.globalAlpha = 0.75; ctx.fillStyle = g.ink; ctx.textBaseline = "alphabetic";
    if (o.xl) { ctx.textAlign = "center"; ctx.fillText(o.xl, L + pw / 2, g.h - 4); }
    if (o.yl) { ctx.save(); ctx.translate(11, T + ph / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = "center"; ctx.fillText(o.yl, 0, 0); ctx.restore(); }
    ctx.globalAlpha = 1;
    return { X: X, Y: Y, L: L, T: T, pw: pw, ph: ph };
  }
  function clipTo(g, f) { g.ctx.save(); g.ctx.beginPath(); g.ctx.rect(f.L, f.T, f.pw, f.ph); g.ctx.clip(); }
  function curve(g, f, fn, x0, x1, color, lw, dash, n) {
    var ctx = g.ctx; n = n || 240;
    clipTo(g, f);
    ctx.strokeStyle = color; ctx.lineWidth = lw || 2; ctx.setLineDash(dash || []); ctx.lineJoin = "round"; ctx.beginPath();
    var first = true;
    for (var i = 0; i <= n; i++) {
      var x = x0 + (x1 - x0) * i / n, y = fn(x);
      if (!isFinite(y)) { first = true; continue; }
      if (first) { ctx.moveTo(f.X(x), f.Y(y)); first = false; } else ctx.lineTo(f.X(x), f.Y(y));
    }
    ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  }
  function polyline(ctx, pts, color, lw, dash) {
    if (pts.length < 2) return;
    ctx.strokeStyle = color; ctx.lineWidth = lw || 1.5; ctx.setLineDash(dash || []); ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke(); ctx.setLineDash([]);
  }
  function dot(ctx, x, y, r, color) { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, P2); ctx.fill(); }
  function arrow(ctx, x0, y0, x1, y1, color, lw, head) {
    var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy); if (L < 1e-6) return;
    head = head || 7; var ux = dx / L, uy = dy / L;
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw || 1.5;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - ux * head * 0.6, y1 - uy * head * 0.6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - ux * head - uy * head * 0.45, y1 - uy * head + ux * head * 0.45);
    ctx.lineTo(x1 - ux * head + uy * head * 0.45, y1 - uy * head - ux * head * 0.45);
    ctx.closePath(); ctx.fill();
  }
  function text(g, s, x, y, align, alpha, color, font) {
    var ctx = g.ctx; ctx.save(); ctx.font = font || "12px system-ui, sans-serif";
    ctx.fillStyle = color || g.ink; ctx.globalAlpha = alpha == null ? 0.85 : alpha;
    ctx.textAlign = align || "left"; ctx.textBaseline = "middle"; ctx.fillText(s, x, y); ctx.restore();
  }
  function lerp(a, b, t) { return a + (b - a) * t; }

  // complex numbers as [re, im]
  function cadd(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  function csub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function cmul(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
  function cdiv(a, b) { var d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }
  function cexp(a) { var m = Math.exp(a[0]); return [m * Math.cos(a[1]), m * Math.sin(a[1])]; }
  function cabs(a) { return Math.hypot(a[0], a[1]); }
  function csqrt(a) { var m = Math.sqrt(cabs(a)), th = Math.atan2(a[1], a[0]) / 2; return [m * Math.cos(th), m * Math.sin(th)]; }

  // ---------- point-charge field lines and contours ----------
  function fieldAt(x, y, ch) {
    var ex = 0, ey = 0;
    for (var i = 0; i < ch.length; i++) {
      var dx = x - ch[i].x, dy = y - ch[i].y, r2 = dx * dx + dy * dy + 1e-6, r3 = r2 * Math.sqrt(r2);
      ex += ch[i].q * dx / r3; ey += ch[i].q * dy / r3;
    }
    return [ex, ey];
  }
  function potAt(x, y, ch) {
    var v = 0;
    for (var i = 0; i < ch.length; i++) v += ch[i].q / Math.sqrt((x - ch[i].x) * (x - ch[i].x) + (y - ch[i].y) * (y - ch[i].y) + 1e-6);
    return v;
  }
  /* trace field lines. box = {x0,x1,y0,y1}; stop(x,y) optional extra stop; srcs = charges to start from. */
  function traceLines(ch, box, opts) {
    opts = opts || {};
    var lines = [], ds = opts.ds || 0.012, nper = opts.nper || 10;
    var pos = ch.filter(function (c) { return c.q > 0 && !c.virtual; });
    var dir = 1;
    if (!pos.length) { pos = ch.filter(function (c) { return c.q < 0 && !c.virtual; }); dir = -1; }
    var tot = 0; pos.forEach(function (c) { tot += Math.abs(c.q); });
    pos.forEach(function (c) {
      var n = Math.max(3, Math.round(nper * Math.abs(c.q) / (tot / pos.length)));
      var off = opts.rot || 0;
      for (var k = 0; k < n; k++) {
        var a = off + P2 * (k + 0.5) / n, sx = c.x + 0.025 * Math.cos(a), sy = c.y + 0.025 * Math.sin(a);
        var pts = [[sx, sy]], x = sx, y = sy;
        for (var s = 0; s < 3500; s++) {
          var e = fieldAt(x, y, ch), m = Math.hypot(e[0], e[1]);
          if (m < 1e-9) break;
          var mx = x + dir * e[0] / m * ds / 2, my = y + dir * e[1] / m * ds / 2, e2 = fieldAt(mx, my, ch), m2 = Math.hypot(e2[0], e2[1]) || 1;
          x += dir * e2[0] / m2 * ds; y += dir * e2[1] / m2 * ds;
          pts.push([x, y]);
          if (x < box.x0 || x > box.x1 || y < box.y0 || y > box.y1) break;
          if (opts.stop && opts.stop(x, y)) break;
          var hit = false;
          for (var j = 0; j < ch.length; j++) if (ch[j] !== c && Math.hypot(x - ch[j].x, y - ch[j].y) < 0.03) hit = true;
          if (hit) break;
        }
        lines.push({ pts: pts, dir: dir });
      }
    });
    return lines;
  }
  function drawLines(g, lines, W2S, color) {
    var ctx = g.ctx;
    lines.forEach(function (ln) {
      var sp = ln.pts.map(function (p) { return W2S(p[0], p[1]); });
      polyline(ctx, sp, color || g.ink, 1.2);
      var m = Math.floor(sp.length * 0.35);
      if (m > 1 && m < sp.length - 1) {
        var a = sp[m - 1], b = sp[m + 1];
        if (ln.dir < 0) { var t = a; a = b; b = t; }
        arrow(ctx, a[0], a[1], b[0], b[1], color || g.ink, 1.2, 6);
      }
    });
  }
  // marching-squares contour segments of fn on grid, at given level
  function contourSegs(fn, box, nx, ny, level) {
    var segs = [], dx = (box.x1 - box.x0) / nx, dy = (box.y1 - box.y0) / ny, vals = [];
    for (var j = 0; j <= ny; j++) { vals.push([]); for (var i = 0; i <= nx; i++) vals[j].push(fn(box.x0 + i * dx, box.y0 + j * dy)); }
    function pt(i0, j0, i1, j1) {
      var v0 = vals[j0][i0] - level, v1 = vals[j1][i1] - level, t = v0 / (v0 - v1);
      return [box.x0 + (i0 + (i1 - i0) * t) * dx, box.y0 + (j0 + (j1 - j0) * t) * dy];
    }
    for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
      var c = [vals[j][i] > level, vals[j][i + 1] > level, vals[j + 1][i + 1] > level, vals[j + 1][i] > level], e = [];
      if (c[0] !== c[1]) e.push(pt(i, j, i + 1, j));
      if (c[1] !== c[2]) e.push(pt(i + 1, j, i + 1, j + 1));
      if (c[3] !== c[2]) e.push(pt(i, j + 1, i + 1, j + 1));
      if (c[0] !== c[3]) e.push(pt(i, j, i, j + 1));
      if (e.length === 2) segs.push([e[0], e[1]]);
      else if (e.length === 4) { segs.push([e[0], e[1]]); segs.push([e[2], e[3]]); }
    }
    return segs;
  }
  function chargeDot(g, x, y, q, r) {
    dot(g.ctx, x, y, r || 7, q > 0 ? B : A);
    text(g, q > 0 ? "+" : "−", x, y + 0.5, "center", 1, "#fff", "bold 11px system-ui, sans-serif");
  }

  var D = {};

  // =====================================================================
  // Electrostatics
  // =====================================================================
  D["field-lines"] = function (root) {
    var BOX = { x0: -1.5, x1: 1.5, y0: -0.9, y1: 0.9 }, ch = [], drag = -1;
    function preset(name) {
      if (name === "dipole") ch = [{ x: -0.6, y: 0, q: 1 }, { x: 0.6, y: 0, q: -1 }];
      else if (name === "like") ch = [{ x: -0.6, y: 0, q: 1 }, { x: 0.6, y: 0, q: 1 }];
      else if (name === "quad") ch = [{ x: -0.5, y: -0.4, q: 1 }, { x: 0.5, y: -0.4, q: -1 }, { x: 0.5, y: 0.4, q: 1 }, { x: -0.5, y: 0.4, q: -1 }];
      else if (name === "three") ch = [{ x: 0, y: 0.5, q: 1 }, { x: -0.7, y: -0.4, q: -1 }, { x: 0.7, y: -0.4, q: -1 }];
      else ch = [{ x: -0.7, y: 0, q: 2 }, { x: 0.7, y: 0, q: -1 }];
    }
    function toS(g) { var s = g.w / (BOX.x1 - BOX.x0); return function (x, y) { return [(x - BOX.x0) * s, (BOX.y1 - y) * s]; }; }
    mount(root, {
      init: function (P) { preset(P.preset); },
      selects: [{ k: "preset", label: "Arrangement", v: "dipole", reset: true, opts: [["dipole", "Dipole (+1, −1)"], ["like", "Two like charges"], ["unequal", "Unequal charges (+2, −1)"], ["quad", "Quadrupole"], ["three", "Three charges"]] }],
      sliders: [{ k: "q2", label: "Set the second charge to", min: -2, max: 2, step: 0.25, v: -1, fmt: function (v) { return (v > 0 ? "+" : "") + v; }, on: function (v) { if (ch.length >= 2) ch[1].q = v === 0 ? 0.01 : v; } }],
      panels: [{
        aspect: 0.6,
        cap: "Drag a charge. Lines are drawn from positive to negative charges; their number is proportional to the charge.",
        draw: function (g, P) {
          var W = toS(g), ctx = g.ctx;
          var lines = traceLines(ch, BOX, { nper: 12 });
          drawLines(g, lines, W, g.ink);
          ch.forEach(function (c) { var p = W(c.x, c.y); chargeDot(g, p[0], p[1], c.q, 7 + 2 * Math.abs(c.q)); });
        },
        pointer: function (type, x, y, P, S, cv) {
          var s = cv.clientWidth / (BOX.x1 - BOX.x0), wx = BOX.x0 + x / s, wy = BOX.y1 - y / s;
          if (type === "down") {
            drag = -1; var best = 0.12;
            ch.forEach(function (c, i) { var d = Math.hypot(c.x - wx, c.y - wy); if (d < best) { best = d; drag = i; } });
            return false;
          }
          if (type === "move" && drag >= 0) { ch[drag].x = Math.max(BOX.x0 + 0.05, Math.min(BOX.x1 - 0.05, wx)); ch[drag].y = Math.max(BOX.y0 + 0.05, Math.min(BOX.y1 - 0.05, wy)); return true; }
          return false;
        }
      }],
      readout: function () {
        var Q = 0; ch.forEach(function (c) { Q += c.q; });
        return "Total charge: " + (Q > 0 ? "+" : "") + Q.toFixed(2) + " &nbsp;·&nbsp; far away the field looks like that of a " + (Math.abs(Q) < 1e-9 ? "dipole or higher multipole (lines close on themselves in the neighbourhood)" : "point charge " + (Q > 0 ? "+" : "") + Q.toFixed(2));
      }
    });
  };

  D["gauss-surfaces"] = function (root) {
    function Efield(type, r) {
      if (type === "shell") return r < 1 ? 0 : 1 / (r * r);
      if (type === "solid") return r < 1 ? r : 1 / (r * r);
      return r < 1 ? r : 1 / r;
    }
    function frac(type, r) {   // enclosed charge fraction
      if (type === "shell") return r < 1 ? 0 : 1;
      if (type === "solid") return r < 1 ? r * r * r : 1;
      return r < 1 ? r * r : 1;
    }
    mount(root, {
      selects: [{ k: "type", label: "Charge distribution", v: "solid", opts: [["shell", "Thin spherical shell, radius 1"], ["solid", "Uniform solid sphere, radius 1"], ["cyl", "Uniform infinite cylinder, radius 1"]] }],
      sliders: [{ k: "r", label: "Radius of the Gaussian surface", min: 0.05, max: 3, step: 0.05, v: 0.6, fmt: function (v) { return v.toFixed(2); } }],
      panels: [
        {
          aspect: 0.9, cap: "Cross-section: charge (orange) and the Gaussian surface (dashed).",
          draw: function (g, P) {
            var ctx = g.ctx, cx = g.w / 2, cy = g.h / 2, sc = g.w / 7.2;
            if (P.type === "shell") { ctx.strokeStyle = B; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, sc, 0, P2); ctx.stroke(); }
            else { ctx.fillStyle = "rgba(244,114,48,0.35)"; ctx.beginPath(); ctx.arc(cx, cy, sc, 0, P2); ctx.fill(); ctx.strokeStyle = B; ctx.lineWidth = 1.5; ctx.stroke(); }
            ctx.strokeStyle = A; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.arc(cx, cy, P.r * sc, 0, P2); ctx.stroke(); ctx.setLineDash([]);
            var e = Efield(P.type, P.r), L = Math.min(32, 10 + 18 * e);
            if (e > 0) for (var k = 0; k < 8; k++) { var a = k * P2 / 8, ux = Math.cos(a), uy = Math.sin(a); arrow(ctx, cx + ux * P.r * sc, cy + uy * P.r * sc, cx + ux * (P.r * sc + L), cy + uy * (P.r * sc + L), A, 1.5, 7); }
            text(g, P.type === "cyl" ? "end view of the cylinder" : "", cx, g.h - 8, "center", 0.6);
          }
        },
        {
          aspect: 0.7, cap: "Field strength against the radius of the surface.",
          draw: function (g, P) {
            var ymax = P.type === "cyl" ? 1.4 : 1.4, f = axes(g, { x0: 0, x1: 3, y0: 0, y1: ymax, xt: [0, 1, 2, 3], yt: [0, 0.5, 1], xl: "r / R", yl: P.type === "cyl" ? "E / (λ/2πε₀R)" : "E / (Q/4πε₀R²)" });
            curve(g, f, function (r) { return Efield(P.type, r); }, 0.0001, 3, B, 2, null, 600);
            dot(g.ctx, f.X(P.r), f.Y(Efield(P.type, P.r)), 5, A);
          }
        }],
      readout: function (P) {
        var e = Efield(P.type, P.r), q = frac(P.type, P.r);
        return "r = " + P.r.toFixed(2) + " R &nbsp;·&nbsp; enclosed charge: " + (100 * q).toFixed(1) + "% of the total &nbsp;·&nbsp; E = " + e.toFixed(3) + " in the units on the axis";
      }
    });
  };

  D["image-charge"] = function (root) {
    mount(root, {
      selects: [{ k: "mode", label: "Conductor", v: "plane", opts: [["plane", "Grounded plane"], ["sphere", "Grounded sphere (radius 1)"]] }],
      sliders: [{ k: "a", label: "Distance of the charge", min: 0.15, max: 1, step: 0.01, v: 0.5, fmt: function (v) { return v.toFixed(2); } }],
      panels: [
        {
          aspect: 0.8, cap: "Field lines in the space outside the conductor. The dashed charge is the image.",
          draw: function (g, P) {
            var ctx = g.ctx, sph = P.mode === "sphere", a = sph ? 1 + 3 * P.a - 0.45 : 2 * P.a, q = 1, ch, box, sc, W;
            if (sph) {
              var b = 1 / a; ch = [{ x: a, y: 0, q: 1 }, { x: b, y: 0, q: -1 / a, virtual: true }];
              box = { x0: -1.6, x1: 4.4, y0: -2.4, y1: 2.4 }; sc = g.w / 6;
              W = function (x, y) { return [(x - box.x0) * sc, g.h / 2 - y * sc]; };
              var lines = traceLines(ch, box, { nper: 16, stop: function (x, y) { return x * x + y * y < 1; } });
              drawLines(g, lines, W, g.ink);
              var c0 = W(0, 0); ctx.fillStyle = "rgba(127,127,127,0.25)"; ctx.beginPath(); ctx.arc(c0[0], c0[1], sc, 0, P2); ctx.fill();
              ctx.strokeStyle = g.ink; ctx.lineWidth = 1.5; ctx.stroke();
              var pi = W(b, 0); ctx.strokeStyle = A; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.arc(pi[0], pi[1], 6, 0, P2); ctx.stroke(); ctx.setLineDash([]);
              var pq = W(a, 0); chargeDot(g, pq[0], pq[1], 1, 7);
            } else {
              var d = P.a; ch = [{ x: 0, y: d, q: 1 }, { x: 0, y: -d, q: -1, virtual: true }];
              box = { x0: -1.5, x1: 1.5, y0: -0.05, y1: 2.2 }; sc = g.w / 3;
              W = function (x, y) { return [(x - box.x0) * sc, g.h - 24 - y * sc * 1]; };
              var ln = traceLines(ch, box, { nper: 16, stop: function (x, y) { return y < 0; } });
              drawLines(g, ln, W, g.ink);
              var y0 = W(0, 0)[1]; ctx.fillStyle = "rgba(127,127,127,0.25)"; ctx.fillRect(0, y0, g.w, g.h - y0);
              ctx.strokeStyle = g.ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, y0); ctx.lineTo(g.w, y0); ctx.stroke();
              var p1 = W(0, d); chargeDot(g, p1[0], p1[1], 1, 7);
              var p2 = W(0, -d); ctx.strokeStyle = A; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.arc(p2[0], Math.min(p2[1], g.h - 8), 6, 0, P2); ctx.stroke(); ctx.setLineDash([]);
            }
          }
        },
        {
          aspect: 0.8, cap: "Induced surface charge density, relative to its largest value.",
          draw: function (g, P) {
            var sph = P.mode === "sphere", a = 1 + 3 * P.a - 0.45, d = P.a;
            if (sph) {
              var f = axes(g, { x0: 0, x1: 180, y0: 0, y1: 1.05, xt: [0, 45, 90, 135, 180], yt: [0, 0.5, 1], xl: "angle from the line to the charge (degrees)", yl: "σ / σ(0)" });
              var s0 = Math.pow(a - 1, -3);
              curve(g, f, function (t) { var c = Math.cos(t * Math.PI / 180); return Math.pow(1 + a * a - 2 * a * c, -1.5) / s0; }, 0, 180, B, 2);
            } else {
              var f2 = axes(g, { x0: 0, x1: 3, y0: 0, y1: 1.05, xt: [0, 1, 2, 3], yt: [0, 0.5, 1], xl: "distance from the foot of the charge / d", yl: "σ / σ(0)" });
              curve(g, f2, function (u) { return Math.pow(1 + u * u, -1.5); }, 0, 3, B, 2);
            }
          }
        }],
      readout: function (P) {
        if (P.mode === "sphere") {
          var a = 1 + 3 * P.a - 0.45, qi = -1 / a, b = 1 / a, F = a / Math.pow(a * a - 1, 2);
          return "charge at a = " + a.toFixed(2) + "R &nbsp;·&nbsp; image charge q' = " + qi.toFixed(3) + " q at R²/a = " + b.toFixed(3) + "R &nbsp;·&nbsp; attractive force " + F.toFixed(3) + " q²/(4πε₀R²) &nbsp;·&nbsp; total induced charge = q'";
        }
        return "charge at distance d = " + P.a.toFixed(2) + " &nbsp;·&nbsp; image charge −q at distance d on the other side &nbsp;·&nbsp; attractive force " + (1 / (4 * P.a * P.a)).toFixed(3) + " q²/4πε₀ &nbsp;·&nbsp; total induced charge = −q";
      }
    });
  };

  D["dipole-field"] = function (root) {
    mount(root, {
      sliders: [{ k: "d", label: "Separation d of the ±q pair (dipole moment kept fixed)", min: 0.05, max: 1.2, step: 0.01, v: 0.6, fmt: function (v) { return v.toFixed(2); } }],
      panels: [
        {
          aspect: 0.75, cap: "Field lines (black) and equipotentials (colour: blue negative, orange positive).",
          draw: function (g, P) {
            var BOX = { x0: -1.5, x1: 1.5, y0: -1.1, y1: 1.1 }, sc = g.w / 3, d = P.d, ctx = g.ctx;
            var ch = [{ x: 0, y: d / 2, q: 1 / d }, { x: 0, y: -d / 2, q: -1 / d }];
            function W(x, y) { return [(x - BOX.x0) * sc, (BOX.y1 - y) * sc]; }
            var lvl = [-4, -2, -1, -0.5, 0.5, 1, 2, 4];
            lvl.forEach(function (L) {
              contourSegs(function (x, y) { return potAt(x, y, ch); }, BOX, 90, 66, L).forEach(function (s) {
                var a = W(s[0][0], s[0][1]), b = W(s[1][0], s[1][1]);
                ctx.strokeStyle = L > 0 ? B : A; ctx.globalAlpha = 0.65; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.globalAlpha = 1;
              });
            });
            var lines = traceLines(ch, BOX, { nper: 14, rot: Math.PI / 14 });
            drawLines(g, lines, W, g.ink);
            var p1 = W(0, d / 2), p2 = W(0, -d / 2); chargeDot(g, p1[0], p1[1], 1, 5); chargeDot(g, p2[0], p2[1], -1, 5);
          }
        },
        {
          aspect: 0.75, cap: "On the axis: exact potential divided by the ideal-dipole potential.",
          draw: function (g, P) {
            var d = P.d, f = axes(g, { x0: 0.5, x1: 5, y0: 1, y1: 2, xt: [1, 2, 3, 4, 5], yt: [1, 1.5, 2], xl: "distance r from the centre / d", yl: "V(exact) / V(dipole)" });
            curve(g, f, function (u) { return u * u / (u * u - 0.25); }, 0.51, 5, B, 2, null, 400);
            ctxLine(g, f, 1);
          }
        }],
      readout: function (P) { return "On the axis at r = 3d the ideal dipole is wrong by " + (100 * (9 / 8.75 - 1)).toFixed(1) + "%; at r = 10d by " + (100 * (100 / 99.75 - 1)).toFixed(2) + "%. Here d = " + P.d.toFixed(2) + " in units where the frame is 3 wide, so the ideal-dipole picture is good outside a circle of radius about 3d = " + (3 * P.d).toFixed(2) + "."; }
    });
    function ctxLine(g, f, y) { g.ctx.strokeStyle = REF; g.ctx.setLineDash([5, 4]); g.ctx.beginPath(); g.ctx.moveTo(f.L, f.Y(y)); g.ctx.lineTo(f.L + f.pw, f.Y(y)); g.ctx.stroke(); g.ctx.setLineDash([]); }
  };

  D["rc-energy"] = function (root) {
    mount(root, {
      selects: [{ k: "mode", label: "Process", v: "charge", opts: [["charge", "Charging from a battery"], ["discharge", "Discharging through the resistor"]] }],
      sliders: [
        { k: "R", label: "R (kΩ)", min: 1, max: 10, step: 0.5, v: 2, fmt: function (v) { return v.toFixed(1); } },
        { k: "Cc", label: "C (µF)", min: 1, max: 10, step: 0.5, v: 5, fmt: function (v) { return v.toFixed(1); } },
        { k: "tt", label: "Time (in units of RC)", min: 0, max: 5, step: 0.05, v: 1, fmt: function (v) { return v.toFixed(2); } }
      ],
      panels: [
        {
          aspect: 0.75, cap: "Capacitor voltage and current (both relative to their starting scale).", legend: [{ label: "V<sub>C</sub>/V<sub>0</sub>", color: A }, { label: "I/I<sub>0</sub>", color: B }],
          draw: function (g, P) {
            var f = axes(g, { x0: 0, x1: 5, y0: 0, y1: 1.05, xt: [0, 1, 2, 3, 4, 5], yt: [0, 0.5, 1], xl: "t / RC" }), ch = P.mode === "charge";
            curve(g, f, function (u) { return ch ? 1 - Math.exp(-u) : Math.exp(-u); }, 0, 5, A, 2);
            curve(g, f, function (u) { return Math.exp(-u); }, 0, 5, B, 2);
            ctxV(g, f, P.tt);
          }
        },
        {
          aspect: 0.75, cap: "Energy bookkeeping, in units of C V₀².", legend: [{ label: "work done by the battery", color: C }, { label: "stored in C", color: A }, { label: "heat in R", color: B }],
          draw: function (g, P) {
            var f = axes(g, { x0: 0, x1: 5, y0: 0, y1: 1.05, xt: [0, 1, 2, 3, 4, 5], yt: [0, 0.5, 1], xl: "t / RC" }), ch = P.mode === "charge";
            function U(u) { var v = ch ? 1 - Math.exp(-u) : Math.exp(-u); return 0.5 * v * v; }
            function Wb(u) { return ch ? 1 - Math.exp(-u) : 0; }
            function Q(u) { return ch ? Wb(u) - U(u) : 0.5 - U(u); }
            if (ch) curve(g, f, Wb, 0, 5, C, 2);
            curve(g, f, U, 0, 5, A, 2); curve(g, f, Q, 0, 5, B, 2);
            ctxV(g, f, P.tt);
          }
        }],
      readout: function (P) {
        var u = P.tt, ch = P.mode === "charge", v = ch ? 1 - Math.exp(-u) : Math.exp(-u), tau = P.R * P.Cc;
        var Ust = 0.5 * v * v, Wb = ch ? v : 0, Hh = ch ? Wb - Ust : 0.5 - Ust;
        return "RC = " + tau.toFixed(1) + " ms; t = " + (u * tau).toFixed(1) + " ms &nbsp;·&nbsp; stored " + Ust.toFixed(3) + " &nbsp;·&nbsp; heat " + Hh.toFixed(3) + (ch ? " &nbsp;·&nbsp; battery " + Wb.toFixed(3) + " &nbsp;·&nbsp; heat/stored → 1 as t → ∞: half of the battery's work always ends up as heat" : " &nbsp;·&nbsp; all the initial stored energy 0.5 ends up as heat");
      }
    });
    function ctxV(g, f, u) { g.ctx.strokeStyle = REF; g.ctx.setLineDash([5, 4]); g.ctx.beginPath(); g.ctx.moveTo(f.X(u), f.T); g.ctx.lineTo(f.X(u), f.T + f.ph); g.ctx.stroke(); g.ctx.setLineDash([]); }
  };

  D["dielectric-refraction"] = function (root) {
    mount(root, {
      sliders: [
        { k: "lr", label: "ε₂/ε₁", min: -1, max: 1, step: 0.02, v: 0.7, fmt: function (v) { return Math.pow(10, v).toFixed(2); } },
        { k: "t1", label: "Angle θ₁ of the field in medium 1 (degrees from the normal)", min: 5, max: 80, step: 1, v: 40, fmt: function (v) { return v + "°"; } }
      ],
      panels: [
        {
          aspect: 0.85, cap: "Field lines crossing the boundary (medium 1 above, medium 2 below).",
          draw: function (g, P) {
            var ctx = g.ctx, r = Math.pow(10, P.lr), t1 = P.t1 * Math.PI / 180, t2 = Math.atan(Math.tan(t1) * r), yb = g.h / 2;
            ctx.fillStyle = "rgba(37,125,224," + (0.05 + 0.04 * Math.min(1, 1 / r)).toFixed(3) + ")"; ctx.fillRect(0, 0, g.w, yb);
            ctx.fillStyle = "rgba(244,114,48," + (0.05 + 0.04 * Math.min(1, r)).toFixed(3) + ")"; ctx.fillRect(0, yb, g.w, g.h - yb);
            ctx.strokeStyle = g.ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, yb); ctx.lineTo(g.w, yb); ctx.stroke();
            var sp = g.w / 9;
            for (var k = -2; k < 12; k++) {
              var x = k * sp, L = g.h;
              // lines go downward, tilted towards +x
              var up = [x - Math.sin(t1) * L / 2 / Math.cos(t1), yb - L / 2], dn = [x + Math.tan(t2) * (g.h - yb), g.h];
              polyline(ctx, [up, [x, yb], dn], g.ink, 1.3);
              arrow(ctx, x - Math.tan(t1) * 40, yb - 40, x - Math.tan(t1) * 33, yb - 33, g.ink, 1.3, 6);
              arrow(ctx, x + Math.tan(t2) * 30, yb + 30, x + Math.tan(t2) * 37, yb + 37, g.ink, 1.3, 6);
            }
            text(g, "ε₁", 14, 16, "left", 0.8); text(g, "ε₂ = " + r.toFixed(2) + " ε₁", 14, g.h - 14, "left", 0.8);
          }
        },
        {
          aspect: 0.85, cap: "Refraction law: tan θ₁ / tan θ₂ = ε₁/ε₂.",
          draw: function (g, P) {
            var r = Math.pow(10, P.lr), f = axes(g, { x0: 0, x1: 90, y0: 0, y1: 90, xt: [0, 30, 60, 90], yt: [0, 30, 60, 90], xl: "θ₁ (degrees)", yl: "θ₂ (degrees)" });
            curve(g, f, function (a) { return Math.atan(Math.tan(a * Math.PI / 180) * r) * 180 / Math.PI; }, 0, 89.9, B, 2);
            curve(g, f, function (a) { return a; }, 0, 90, REF, 1, [5, 4]);
            var t2 = Math.atan(Math.tan(P.t1 * Math.PI / 180) * r) * 180 / Math.PI;
            dot(g.ctx, f.X(P.t1), f.Y(t2), 5, A);
          }
        }],
      readout: function (P) {
        var r = Math.pow(10, P.lr), t1 = P.t1 * Math.PI / 180, t2 = Math.atan(Math.tan(t1) * r);
        var E2 = Math.hypot(Math.sin(t1), Math.cos(t1) / r);
        return "θ₂ = " + (t2 * 180 / Math.PI).toFixed(1) + "° &nbsp;·&nbsp; |E₂|/|E₁| = " + E2.toFixed(3) + " &nbsp;·&nbsp; tangential E continuous, normal D continuous; the lines bend " + (r > 1 ? "away from" : "towards") + " the normal when entering the medium with " + (r > 1 ? "larger" : "smaller") + " ε.";
      }
    });
  };

  D["box-fourier"] = function (root) {
    function V(x, y, N) {
      var s = 0;
      for (var n = 1; n <= N; n += 2) {
        var k = n * Math.PI, rat = (Math.exp(k * (y - 1)) - Math.exp(-k * (y + 1))) / (1 - Math.exp(-2 * k));
        s += Math.sin(k * x) * rat / n;
      }
      return 4 / Math.PI * s;
    }
    var off = document.createElement("canvas");
    mount(root, {
      sliders: [
        { k: "N", label: "Highest term n in the sum (odd n only)", min: 1, max: 61, step: 2, v: 5, fmt: String },
        { k: "y0", label: "Height y/b of the horizontal cut shown on the right", min: 0.3, max: 1, step: 0.01, v: 1, fmt: function (v) { return v.toFixed(2); } }
      ],
      panels: [
        {
          aspect: 1, cap: "Potential in the box: top side at V₀, the other three sides grounded. Dark bands: equipotentials every 0.1 V₀.",
          draw: function (g, P) {
            var n = 72; off.width = n; off.height = n; var c = off.getContext("2d"), img = c.createImageData(n, n);
            for (var j = 0; j < n; j++) for (var i = 0; i < n; i++) {
              var x = (i + 0.5) / n, y = 1 - (j + 0.5) / n, v = V(x, y, P.N), vc = Math.max(0, Math.min(1, v));
              var band = (vc > 0.03 && vc < 0.97 && Math.abs((vc * 10) - Math.round(vc * 10)) < 0.045) ? 0.55 : 1, k = (j * n + i) * 4;
              img.data[k] = (241 - vc * (241 - 37)) * band; img.data[k + 1] = (245 - vc * (245 - 125)) * band; img.data[k + 2] = (249 - vc * (249 - 224)) * band; img.data[k + 3] = 255;
              if (v > 1.0001 || v < -0.0001) { img.data[k] = 244; img.data[k + 1] = 114; img.data[k + 2] = 48; }
            }
            c.putImageData(img, 0, 0);
            var ctx = g.ctx; ctx.imageSmoothingEnabled = true; ctx.drawImage(off, 0, 0, g.w, g.h);
            ctx.strokeStyle = g.ink; ctx.lineWidth = 1.5; ctx.strokeRect(0, 0, g.w, g.h);
            ctx.strokeStyle = "#fff"; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(0, g.h * (1 - P.y0)); ctx.lineTo(g.w, g.h * (1 - P.y0)); ctx.stroke(); ctx.setLineDash([]);
            text(g, "orange: overshoot (V > V₀ or V < 0)", 8, g.h - 10, "left", 0.9, "#7c2d12");
          }
        },
        {
          aspect: 1, cap: "V(x) along the dashed cut, from the partial sum (blue) and the exact limit (dashed).",
          draw: function (g, P) {
            var f = axes(g, { x0: 0, x1: 1, y0: -0.3, y1: 1.4, xt: [0, 0.25, 0.5, 0.75, 1], yt: [0, 0.5, 1], xl: "x / a", yl: "V / V₀" });
            curve(g, f, function (x) { return V(x, P.y0, P.N); }, 0, 1, A, 2, null, 500);
            curve(g, f, function (x) { return V(x, P.y0, 401); }, 0, 1, REF, 1, [5, 4], 500);
          }
        }],
      readout: function (P) {
        var m = 0; for (var i = 1; i < 400; i++) m = Math.max(m, V(i / 400, 1, P.N));
        return "n ≤ " + P.N + " (" + (P.N + 1) / 2 + " terms) &nbsp;·&nbsp; on the top edge the maximum of the partial sum is " + m.toFixed(3) + " V₀ (Gibbs overshoot ≈ 1.179 as the number of terms grows); away from the top edge the series converges geometrically and a few terms suffice.";
      }
    });
  };

  // =====================================================================
  // Magnetostatics, induction, circuits
  // =====================================================================
  D["ampere-loops"] = function (root) {
    // B in units of mu0 I / (2 pi R); R = 1
    function Benc(type, r) {
      if (type === "thin") return { B: 1 / r, I: 1 };
      if (type === "thick") return r < 1 ? { B: r, I: r * r } : { B: 1 / r, I: 1 };
      return r < 1 ? { B: 1 / r, I: 1 } : r < 2 ? { B: 1 / r * (1 - (r * r - 1) / 3), I: 1 - (r * r - 1) / 3 } : { B: 0, I: 0 };   // coax with outer shell 1<r<2
    }
    mount(root, {
      selects: [{ k: "type", label: "Current distribution", v: "thick", opts: [["thin", "Thin straight wire"], ["thick", "Wire of radius 1, uniform current"], ["coax", "Coax: thin inner wire, return current in a shell 1 < r < 2"]] }],
      sliders: [{ k: "r", label: "Radius r of the Ampèrian loop", min: 0.1, max: 3, step: 0.05, v: 0.7, fmt: function (v) { return v.toFixed(2); } }],
      panels: [
        {
          aspect: 0.9, cap: "Cross-section. Current out of the page: dots; into the page: crosses.",
          draw: function (g, P) {
            var ctx = g.ctx, cx = g.w / 2, cy = g.h / 2, sc = g.w / 7.2, t = P.type;
            function dots(r0, r1, sign) {
              for (var k = 0; k < 160; k++) {
                var a = k * 2.399963, rr = Math.sqrt(r0 * r0 + (r1 * r1 - r0 * r0) * (k + 0.5) / 160), x = cx + rr * sc * Math.cos(a), y = cy + rr * sc * Math.sin(a);
                if (sign > 0) dot(ctx, x, y, 1.6, B); else { ctx.strokeStyle = A; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x - 2, y - 2); ctx.lineTo(x + 2, y + 2); ctx.moveTo(x + 2, y - 2); ctx.lineTo(x - 2, y + 2); ctx.stroke(); }
              }
            }
            if (t === "thin") dot(ctx, cx, cy, 4, B);
            else if (t === "thick") { ctx.fillStyle = "rgba(244,114,48,0.12)"; ctx.beginPath(); ctx.arc(cx, cy, sc, 0, P2); ctx.fill(); dots(0, 1, 1); }
            else { dot(ctx, cx, cy, 4, B); ctx.fillStyle = "rgba(37,125,224,0.1)"; ctx.beginPath(); ctx.arc(cx, cy, 2 * sc, 0, P2); ctx.arc(cx, cy, sc, 0, P2, true); ctx.fill(); dots(1, 2, -1); }
            ctx.strokeStyle = C; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(cx, cy, P.r * sc, 0, P2); ctx.stroke();
            var a2 = -0.7; arrow(ctx, cx + P.r * sc * Math.cos(a2), cy + P.r * sc * Math.sin(a2), cx + P.r * sc * Math.cos(a2 + 0.2), cy + P.r * sc * Math.sin(a2 + 0.2), C, 2.5, 9);
          }
        },
        {
          aspect: 0.9, cap: "Field B(r) (blue) and circulation 2πrB (orange) against the loop radius.", legend: [{ label: "B", color: A }, { label: "circulation ∝ I<sub>enc</sub>", color: B }],
          draw: function (g, P) {
            var f = axes(g, { x0: 0, x1: 3, y0: 0, y1: 1.6, xt: [0, 1, 2, 3], yt: [0, 0.5, 1, 1.5], xl: "r" });
            curve(g, f, function (r) { return Benc(P.type, r).B; }, 0.05, 3, A, 2, null, 500);
            curve(g, f, function (r) { return Benc(P.type, r).I; }, 0.01, 3, B, 2, null, 500);
            var e = Benc(P.type, P.r); dot(g.ctx, f.X(P.r), f.Y(e.B), 4, A); dot(g.ctx, f.X(P.r), f.Y(e.I), 4, B);
          }
        }],
      readout: function (P) { var e = Benc(P.type, P.r); return "r = " + P.r.toFixed(2) + " &nbsp;·&nbsp; enclosed current = " + e.I.toFixed(3) + " I &nbsp;·&nbsp; ∮B·dl = 2πrB = μ₀ I<sub>enc</sub> = " + e.I.toFixed(3) + " μ₀I &nbsp;·&nbsp; B = " + e.B.toFixed(3) + " μ₀I/(2πR)"; }
    });
  };

  D["helmholtz"] = function (root) {
    function Bz(z, d) { return 0.5 / Math.pow(1 + (z - d / 2) * (z - d / 2), 1.5) + 0.5 / Math.pow(1 + (z + d / 2) * (z + d / 2), 1.5); }
    mount(root, {
      sliders: [{ k: "d", label: "Separation of the loops, d / R", min: 0.2, max: 3, step: 0.02, v: 1, fmt: function (v) { return v.toFixed(2); } }],
      panels: [
        {
          aspect: 0.5, cap: "Side view of the two coaxial loops (radius R) and the axis.",
          draw: function (g, P) {
            var ctx = g.ctx, sc = g.w / 8, cx = g.w / 2, cy = g.h / 2;
            ctx.strokeStyle = g.ink; ctx.globalAlpha = 0.4; ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(g.w, cy); ctx.stroke(); ctx.globalAlpha = 1;
            [-1, 1].forEach(function (s) {
              var x = cx + s * P.d / 2 * sc; ctx.strokeStyle = B; ctx.lineWidth = 3;
              ctx.beginPath(); ctx.ellipse(x, cy, 6, sc, 0, 0, P2); ctx.stroke();
            });
            text(g, "d = " + P.d.toFixed(2) + " R", cx, 12, "center", 0.8);
          }
        },
        {
          aspect: 0.7, cap: "B on the axis, in units of μ₀I/R.", legend: [{ label: "both loops", color: A }, { label: "one loop alone", color: REF, kind: "ref" }],
          draw: function (g, P) {
            var f = axes(g, { x0: -3, x1: 3, y0: 0, y1: 1.2, xt: [-3, -2, -1, 0, 1, 2, 3], yt: [0, 0.5, 1], xl: "z / R" });
            curve(g, f, function (z) { return 0.5 / Math.pow(1 + (z - P.d / 2) * (z - P.d / 2), 1.5); }, -3, 3, REF, 1, [5, 4]);
            curve(g, f, function (z) { return Bz(z, P.d); }, -3, 3, A, 2.2, null, 400);
          }
        }],
      cols: "minmax(0,1fr)",
      readout: function (P) {
        var b0 = Bz(0, P.d), zz = 0;
        for (var z = 0; z < 3; z += 0.005) { if (Math.abs(Bz(z, P.d) - b0) / b0 > 0.01) break; zz = z; }
        var curv = (Bz(0.02, P.d) - 2 * b0 + Bz(-0.02, P.d)) / (0.02 * 0.02);
        return "B(0) = " + b0.toFixed(3) + " μ₀I/R &nbsp;·&nbsp; second derivative at the centre: " + curv.toFixed(3) + (Math.abs(curv) < 0.01 ? " (flat: Helmholtz condition d = R)" : curv > 0 ? " (a dip at the centre)" : " (a peak at the centre)") + " &nbsp;·&nbsp; field stays within 1% of B(0) for |z| < " + zz.toFixed(2) + " R";
      }
    });
  };

  D["hysteresis"] = function (root) {
    mount(root, {
      anim: true,
      sliders: [
        { k: "Hm", label: "Peak applied field H<sub>max</sub> (units of M<sub>s</sub>)", min: 0.3, max: 3, step: 0.05, v: 1.5, fmt: function (v) { return v.toFixed(2); }, reset: true },
        { k: "Hc", label: "Coercive field H<sub>c</sub>", min: 0.02, max: 1, step: 0.02, v: 0.3, fmt: function (v) { return v.toFixed(2); }, reset: true },
        { k: "w", label: "Softness of the switching", min: 0.05, max: 0.6, step: 0.01, v: 0.15, fmt: function (v) { return v.toFixed(2); }, reset: true },
        { k: "speed", label: "Speed", min: 0.2, max: 3, step: 0.1, v: 1, fmt: function (v) { return v.toFixed(1) + "×"; } }
      ],
      init: function (P, S) { S.H = 0; S.M = 0; S.pts = []; S.virgin = true; S.area = 0; S.cur = 0; S.prevH = 0; S.loss = null; S.phase = 0; },
      step: function (dt, P, S) {
        var n = 12;
        for (var i = 0; i < n; i++) {
          S.phase += dt / n * 1.2;
          var H = P.Hm * Math.sin(S.phase), dH = H - S.H, tgt;
          if (S.virgin) { tgt = Math.tanh(H / (P.Hc + P.w + 0.05)); if (S.phase > Math.PI / 2) S.virgin = false; }
          else tgt = dH >= 0 ? Math.tanh((H - P.Hc) / P.w) : Math.tanh((H + P.Hc) / P.w);
          var dM = (tgt - S.M) * Math.min(1, Math.abs(dH) / (P.w + 0.02) * 3);
          // only move towards the target in the direction allowed by the branch
          if (!S.virgin) { if (dH >= 0 && dM < 0) dM = 0; if (dH < 0 && dM > 0) dM = 0; }
          S.M += dM; S.cur += H * dM + 0; // dB = mu0 (dH + dM); the H dH part integrates to zero over a cycle
          S.cur += 0;
          if (S.prevH < 0 && H >= 0 && S.phase > Math.PI) { S.loss = S.cur; S.cur = 0; }
          S.prevH = H; S.H = H;
          S.pts.push([H, S.M]); if (S.pts.length > 900) S.pts.shift();
        }
      },
      panels: [{
        aspect: 0.8, cap: "Magnetization M against applied field H. The loop's area is the energy lost per cycle.",
        draw: function (g, P, S) {
          var hm = Math.max(P.Hm, 0.5) * 1.1, f = axes(g, { x0: -hm, x1: hm, y0: -1.2, y1: 1.2, xt: [-hm / 1.1, 0, hm / 1.1], yt: [-1, 0, 1], fx: function (v) { return v.toFixed(1); }, xl: "H / Mₛ", yl: "M / Mₛ" });
          if (S.pts && S.pts.length > 1) {
            clipTo(g, f); g.ctx.strokeStyle = A; g.ctx.lineWidth = 2; g.ctx.beginPath();
            S.pts.forEach(function (p, i) { if (i === 0) g.ctx.moveTo(f.X(p[0]), f.Y(p[1])); else g.ctx.lineTo(f.X(p[0]), f.Y(p[1])); });
            g.ctx.stroke(); g.ctx.restore();
            dot(g.ctx, f.X(S.H), f.Y(S.M), 5, B);
          }
        }
      }],
      readout: function (P, S) { return "Energy dissipated per cycle (per unit volume): " + (S.loss == null ? "(wait for one full cycle)" : (S.loss).toFixed(3) + " μ₀Mₛ²") + " &nbsp;·&nbsp; for a loop with a sharp rectangular shape this tends to 4 H<sub>c</sub> M<sub>s</sub> μ₀ = " + (4 * P.Hc).toFixed(2) + " μ₀Mₛ²."; }
    });
  };

  D["two-voltmeters"] = function (root) {
    mount(root, {
      sliders: [
        { k: "R1", label: "R₁ (Ω)", min: 1, max: 20, step: 1, v: 10, fmt: String },
        { k: "R2", label: "R₂ (Ω)", min: 1, max: 20, step: 1, v: 5, fmt: String },
        { k: "emf", label: "EMF = −dΦ/dt around the ring (V)", min: 0.1, max: 3, step: 0.1, v: 1.5, fmt: function (v) { return v.toFixed(1); } }
      ],
      panels: [
        {
          aspect: 0.85, cap: "A ring of two resistors encircles a changing flux. Both meters touch the same two points a and b, but their leads run on different sides.",
          draw: function (g, P) {
            var ctx = g.ctx, cx = g.w / 2, cy = g.h / 2, R = g.w * 0.22;
            ctx.fillStyle = "rgba(37,125,224,0.12)"; ctx.beginPath(); ctx.arc(cx, cy, R * 0.8, 0, P2); ctx.fill();
            text(g, "changing flux", cx, cy, "center", 0.7);
            ctx.strokeStyle = g.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, R, 0, P2); ctx.stroke();
            var a = [cx - R, cy], b = [cx + R, cy];
            dot(ctx, a[0], a[1], 4, g.ink); dot(ctx, b[0], b[1], 4, g.ink);
            text(g, "a", a[0] - 10, a[1], "center"); text(g, "b", b[0] + 10, b[1], "center");
            // resistors
            ctx.fillStyle = "#fff"; ctx.strokeStyle = g.ink;
            [[cx, cy - R, "R₁"], [cx, cy + R, "R₂"]].forEach(function (r) { ctx.fillStyle = "#fff"; ctx.fillRect(r[0] - 14, r[1] - 6, 28, 12); ctx.strokeRect(r[0] - 14, r[1] - 6, 28, 12); text(g, r[2], r[0], r[1] + (r[1] < cy ? -16 : 18), "center", 0.9); });
            // meter leads
            var top = cy - R - 55, bot = cy + R + 55;
            polyline(ctx, [a, [a[0] - 20, a[1]], [a[0] - 20, top], [b[0] + 20, top], [b[0] + 20, b[1], ], b], g.ink, 1.2, [4, 3]);
            polyline(ctx, [a, [a[0] - 36, a[1]], [a[0] - 36, bot], [b[0] + 36, bot], [b[0] + 36, b[1]], b], g.ink, 1.2, [4, 3]);
            var v1 = P.emf * P.R1 / (P.R1 + P.R2), v2 = -P.emf * P.R2 / (P.R1 + P.R2);
            [[cx, top, "V₁ = " + v1.toFixed(2) + " V", v1], [cx, bot, "V₂ = " + v2.toFixed(2) + " V", v2]].forEach(function (m) {
              ctx.fillStyle = "#fff"; ctx.strokeStyle = g.ink; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(m[0], m[1], 15, 0, P2); ctx.fill(); ctx.stroke();
              text(g, "V", m[0], m[1], "center", 1, "#111"); text(g, m[2], m[0], m[1] + (m[1] < cy ? -26 : 28), "center", 0.95, m[3] > 0 ? A : B);
            });
          }
        },
        {
          aspect: 0.85, cap: "Readings of the two meters and their difference.",
          draw: function (g, P) {
            var v1 = P.emf * P.R1 / (P.R1 + P.R2), v2 = -P.emf * P.R2 / (P.R1 + P.R2), m = 3.2;
            var f = axes(g, { L: 20, x0: 0, x1: 3, y0: -m, y1: m, xt: [], yt: [-3, -2, -1, 0, 1, 2, 3], yl: "V" });
            var ctx = g.ctx, w = f.pw / 6;
            [[0.5, v1, A, "V₁"], [1.5, v2, B, "V₂"], [2.5, v1 - v2, C, "V₁−V₂"]].forEach(function (b) {
              ctx.fillStyle = b[2]; var x = f.X(b[0]) - w / 2, y0 = f.Y(0), y1 = f.Y(b[1]);
              ctx.fillRect(x, Math.min(y0, y1), w, Math.abs(y1 - y0)); text(g, b[3], f.X(b[0]), f.T + f.ph - 8, "center", 0.8);
            });
            text(g, "= EMF", f.X(2.5), f.T + 12, "center", 0.7);
          }
        }],
      readout: function (P) { var i = P.emf / (P.R1 + P.R2); return "Ring current I = EMF/(R₁+R₂) = " + i.toFixed(3) + " A &nbsp;·&nbsp; V₁ = I R₁, V₂ = −I R₂: the meters disagree because ∮E·dl around the whole ring is not zero, so the potential difference between a and b depends on the path (the meter's leads)."; }
    });
  };

  D["rod-rails"] = function (root) {
    mount(root, {
      sliders: [
        { k: "Bl", label: "B l (T·m)", min: 0.2, max: 2, step: 0.1, v: 1, fmt: function (v) { return v.toFixed(1); } },
        { k: "m", label: "Rod mass m (kg)", min: 0.2, max: 2, step: 0.1, v: 1, fmt: function (v) { return v.toFixed(1); } },
        { k: "R", label: "R (Ω)", min: 0.2, max: 5, step: 0.1, v: 1, fmt: function (v) { return v.toFixed(1); } },
        { k: "Cc", label: "C (F)", min: 0.2, max: 5, step: 0.1, v: 1, fmt: function (v) { return v.toFixed(1); } },
        { k: "L", label: "L (H)", min: 0.2, max: 5, step: 0.1, v: 1, fmt: function (v) { return v.toFixed(1); } }
      ],
      panels: [{
        aspect: 0.55, cap: "Speed of the rod after it is given an initial speed v₀ and the circuit is closed on R, on C or on L. No other forces.", legend: [{ label: "R: decays", color: A }, { label: "C: drops, then constant", color: B }, { label: "L: oscillates", color: C }],
        draw: function (g, P) {
          var k2 = P.Bl * P.Bl, tauR = P.m * P.R / k2, w = P.Bl / Math.sqrt(P.m * P.L), tmax = 3 * Math.max(tauR, 2 * Math.PI / w) * 0.9;
          var f = axes(g, { x0: 0, x1: tmax, y0: -1.1, y1: 1.1, xt: [0, tmax / 2, tmax], yt: [-1, 0, 1], fx: function (v) { return v.toFixed(1); }, xl: "time (s)", yl: "v / v₀" });
          var a = k2 * P.Cc / P.m, vinf = 1 / (1 + a), Rs = 0.05, tauC = Rs * P.Cc / (1 + a);
          curve(g, f, function (t) { return Math.exp(-t / tauR); }, 0, tmax, A, 2);
          curve(g, f, function (t) { return vinf + (1 - vinf) * Math.exp(-t / tauC); }, 0, tmax, B, 2, null, 600);
          curve(g, f, function (t) { return Math.cos(w * t); }, 0, tmax, C, 2, null, 600);
        }
      }],
      readout: function (P) {
        var k2 = P.Bl * P.Bl, a = k2 * P.Cc / P.m;
        return "R: τ = mR/(Bl)² = " + (P.m * P.R / k2).toFixed(2) + " s &nbsp;·&nbsp; C: the rod loses speed at once to v₀/(1 + (Bl)²C/m) = " + (1 / (1 + a)).toFixed(3) + " v₀ and then coasts (the capacitor is charged, no current) &nbsp;·&nbsp; L: ω = Bl/√(mL) = " + (P.Bl / Math.sqrt(P.m * P.L)).toFixed(2) + " rad/s (a simple harmonic oscillator)";
      }
    });
  };

  D["phasor"] = function (root) {
    mount(root, {
      anim: true,
      sliders: [
        { k: "w", label: "ω / ω₀  (L = C = 1)", min: 0.2, max: 3, step: 0.01, v: 0.7, fmt: function (v) { return v.toFixed(2); } },
        { k: "R", label: "R (in units of √(L/C))", min: 0.1, max: 3, step: 0.05, v: 0.5, fmt: function (v) { return v.toFixed(2); } },
        { k: "speed", label: "Animation speed", min: 0.2, max: 2, step: 0.1, v: 1, fmt: function (v) { return v.toFixed(1) + "×"; } }
      ],
      panels: [
        {
          aspect: 1, cap: "Phasors rotate counter-clockwise; the current phasor is the reference.", legend: [{ label: "V<sub>R</sub>", color: C }, { label: "V<sub>L</sub>", color: A }, { label: "V<sub>C</sub>", color: B }, { label: "V (sum)", color: "#191919" }],
          draw: function (g, P, S) {
            var ctx = g.ctx, cx = g.w * 0.4, cy = g.h * 0.55, w = P.w, I = 1, vr = P.R * I, vl = w * I, vc = I / w, vt = Math.hypot(vr, vl - vc);
            var sc = g.w * 0.36 / Math.max(vt, vr, vl, 1) * 1.0, th = S.t * 1.2;
            function rot(x, y) { return [cx + (x * Math.cos(th) - y * Math.sin(th)) * sc, cy - (x * Math.sin(th) + y * Math.cos(th)) * sc]; }
            ctx.strokeStyle = "rgba(127,127,127,0.25)"; ctx.beginPath(); ctx.arc(cx, cy, vt * sc, 0, P2); ctx.stroke();
            var o = rot(0, 0), pR = rot(vr, 0), pL = rot(0, vl), pC = rot(0, -vc), pT = rot(vr, vl - vc);
            // chain: R, then L - C
            var pRL = rot(vr, vl), pRLC = rot(vr, vl - vc);
            arrow(ctx, o[0], o[1], pR[0], pR[1], C, 2.5, 8);
            arrow(ctx, pR[0], pR[1], pRL[0], pRL[1], A, 2.5, 8);
            arrow(ctx, pRL[0], pRL[1], pRLC[0], pRLC[1], B, 2.5, 8);
            arrow(ctx, o[0], o[1], pT[0], pT[1], "#191919", 2.5, 9);
            text(g, "φ = " + (Math.atan2(vl - vc, vr) * 180 / Math.PI).toFixed(0) + "°", g.w - 8, 14, "right");
          }
        },
        {
          aspect: 1, cap: "Source voltage and current as functions of time (two periods).", legend: [{ label: "v(t)", color: "#191919" }, { label: "i(t)", color: C }],
          draw: function (g, P, S) {
            var w = P.w, Z = Math.hypot(P.R, w - 1 / w), phi = Math.atan2(w - 1 / w, P.R), ym = Math.max(1.3, 1.15 * Z), f = axes(g, { x0: 0, x1: 4 * Math.PI, y0: -ym, y1: ym, xt: [0, 2 * Math.PI, 4 * Math.PI], fx: function (v) { return v === 0 ? "0" : (v / Math.PI).toFixed(0) + "π"; }, yt: [-1, 0, 1], xl: "ωt" });
            var th = S.t * 1.2;
            curve(g, f, function (x) { return Z * Math.cos(x + th - phi + phi); }, 0, 4 * Math.PI, "#191919", 2, null, 400);
            curve(g, f, function (x) { return Math.cos(x + th - phi); }, 0, 4 * Math.PI, C, 2, null, 400);
          }
        }],
      readout: function (P) {
        var w = P.w, X = w - 1 / w, Z = Math.hypot(P.R, X);
        return "|Z| = " + Z.toFixed(3) + " &nbsp;·&nbsp; phase of V ahead of I: " + (Math.atan2(X, P.R) * 180 / Math.PI).toFixed(1) + "° &nbsp;·&nbsp; " + (Math.abs(X) < 0.02 ? "at resonance: V<sub>L</sub> and V<sub>C</sub> cancel, V = V<sub>R</sub>" : X > 0 ? "above resonance: inductive" : "below resonance: capacitive") + " &nbsp;·&nbsp; current amplitude set to 1, so the source amplitude is |Z|; V<sub>L</sub> = " + w.toFixed(2) + ", V<sub>C</sub> = " + (1 / w).toFixed(2) + " (can exceed V)";
      }
    });
  };

  D["resonance-power"] = function (root) {
    mount(root, {
      sliders: [{ k: "R", label: "R (in units of √(L/C))", min: 0.05, max: 0.8, step: 0.01, v: 0.2, fmt: function (v) { return v.toFixed(2); } }],
      panels: [{
        aspect: 0.6, cap: "Mean power delivered by a source of fixed amplitude V₀ (L = C = 1, so ω₀ = 1). Curves: R, 2R, 4R.", legend: [{ label: "R", color: A }, { label: "2R", color: B }, { label: "4R", color: C }],
        draw: function (g, P) {
          function Pw(w, R) { var X = w - 1 / w; return 0.5 * R / (R * R + X * X); }
          var ymax = 0.5 / P.R * 1.1, f = axes(g, { x0: 0.3, x1: 2.2, y0: 0, y1: ymax, xt: [0.5, 1, 1.5, 2], yt: [0, ymax / 2.2, ymax / 1.1], fy: function (v) { return v.toFixed(1); }, xl: "ω / ω₀", yl: "mean power (V₀² units)" });
          [[4, C], [2, B], [1, A]].forEach(function (c) { curve(g, f, function (w) { return Pw(w, c[0] * P.R); }, 0.3, 2.2, c[1], 2, null, 500); });
          var half = 0.25 / P.R; ctxHalf(g, f, half, P.R);
        }
      }],
      readout: function (P) { var Q = 1 / P.R; return "Quality factor Q = ω₀L/R = " + Q.toFixed(1) + " &nbsp;·&nbsp; bandwidth Δω = R/L = " + P.R.toFixed(2) + " ω₀ = ω₀/Q &nbsp;·&nbsp; half-power points at ω/ω₀ = " + (Math.sqrt(1 + P.R * P.R / 4) - P.R / 2).toFixed(3) + " and " + (Math.sqrt(1 + P.R * P.R / 4) + P.R / 2).toFixed(3) + " &nbsp;·&nbsp; peak power V₀²/2R = " + (0.5 / P.R).toFixed(2); }
    });
    function ctxHalf(g, f, half, R) {
      var ctx = g.ctx, a = Math.sqrt(1 + R * R / 4) - R / 2, b = Math.sqrt(1 + R * R / 4) + R / 2;
      ctx.strokeStyle = REF; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(f.L, f.Y(half)); ctx.lineTo(f.L + f.pw, f.Y(half)); ctx.stroke(); ctx.setLineDash([]);
      [a, b].forEach(function (x) { dot(ctx, f.X(x), f.Y(half), 3.5, A); });
    }
  };

  // =====================================================================
  // Transmission lines
  // =====================================================================
  D["lc-ladder"] = function (root) {
    var V, I, nn, tsim;
    function setup(P) {
      nn = Math.round(P.N); V = new Float64Array(nn + 1); I = new Float64Array(nn + 2); tsim = 0;
    }
    mount(root, {
      anim: true,
      sliders: [
        { k: "N", label: "Number of L\u2013C cells in the line", min: 4, max: 160, step: 1, v: 12, fmt: String, reset: true },
        { k: "speed", label: "Speed", min: 0.2, max: 3, step: 0.1, v: 1, fmt: function (v) { return v.toFixed(1) + "\u00d7"; } }
      ],
      init: function (P, S) { setup(P); },
      step: function (dt, P, S) {
        var N = nn, Lc = 1 / N, Cc = 1 / N, h2 = 0.2 / N, Rt = 1; S.acc = (S.acc || 0) + dt * 0.35 / h2; var steps = Math.floor(S.acc); S.acc -= steps;
        for (var s = 0; s < steps; s++) {
          I[0] = 1;   // placeholder (source node voltage fixed at 1)
          for (var j = 1; j <= N; j++) { var vl = j === 1 ? 1 : V[j - 1]; I[j] += h2 / Lc * (vl - V[j]); }
          I[N + 1] = V[N] / Rt;
          for (j = 1; j <= N; j++) V[j] += h2 / Cc * (I[j] - I[j + 1]);
          tsim += h2;
        }
      },
      panels: [{
        aspect: 0.55, cap: "Voltage along a line with a step applied at the left end (x = 0). The right end is terminated in the low-frequency characteristic impedance. Dashed: where a wave moving at 1/\u221a(LC) would be.",
        draw: function (g, P) {
          var f = axes(g, { x0: 0, x1: 1, y0: -0.4, y1: 1.6, xt: [0, 0.25, 0.5, 0.75, 1], yt: [0, 0.5, 1, 1.5], xl: "position x along the line (in units of its length)", yl: "V" });
          var ctx = g.ctx; clipTo(g, f); ctx.strokeStyle = A; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(f.X(0), f.Y(1));
          for (var j = 1; j <= nn; j++) ctx.lineTo(f.X(j / nn), f.Y(V[j]));
          ctx.stroke();
          for (j = 1; j <= nn; j++) dot(ctx, f.X(j / nn), f.Y(V[j]), nn > 60 ? 1.2 : 2.5, A);
          ctx.restore();
          var xf = tsim; ctx.strokeStyle = REF; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(f.X(Math.min(xf, 1)), f.T); ctx.lineTo(f.X(Math.min(xf, 1)), f.T + f.ph); ctx.stroke(); ctx.setLineDash([]);
        }
      }],
      readout: function (P, S) { var N = nn; return "N = " + N + " cells &nbsp;\u00b7&nbsp; t = " + tsim.toFixed(2) + " (line length / wave speed = 1) &nbsp;\u00b7&nbsp; the lattice cuts off at \u03c9<sub>c</sub> = 2/\u221a(L<sub>cell</sub>C<sub>cell</sub>) = " + (2 * N).toFixed(0) + " in these units: a sharp step contains frequencies above it, which travel slower and trail behind as ripples. As N grows the line becomes a smooth transmission line and the ripples vanish."; }
    });
  };

  D["standing-wave"] = function (root) {
    mount(root, {
      anim: true, cols: "minmax(0,1.6fr) minmax(0,1fr)",
      sliders: [
        { k: "rl", label: "Load resistance R<sub>L</sub> / Z<sub>0</sub>", min: 0.05, max: 5, step: 0.05, v: 3, fmt: function (v) { return v.toFixed(2); } },
        { k: "xl", label: "Load reactance X<sub>L</sub> / Z<sub>0</sub>", min: -5, max: 5, step: 0.05, v: 0, fmt: function (v) { return v.toFixed(2); } },
        { k: "speed", label: "Speed", min: 0.2, max: 2, step: 0.1, v: 1, fmt: function (v) { return v.toFixed(1) + "\u00d7"; } }
      ],
      panels: [
        {
          aspect: 0.6, cap: "Voltage along the line, d = distance from the load (load at d = 0, right). Orange: |V| envelope; blue: V at this instant.", cols: "",
          draw: function (g, P, S) {
            var G = cdiv([P.rl - 1, P.xl], [P.rl + 1, P.xl]);
            function env(d) { var e = cexp([0, -4 * Math.PI * d]); return cabs(cadd([1, 0], cmul(G, e))); }
            var f = axes(g, { x0: 1.5, x1: 0, y0: -2.2, y1: 2.2, xt: [1.5, 1, 0.5, 0], yt: [-2, -1, 0, 1, 2], xl: "d / \u03bb", yl: "V (incident amplitude = 1)" });
            curve(g, f, function (d) { return env(d); }, 0, 1.5, B, 2, null, 500); curve(g, f, function (d) { return -env(d); }, 0, 1.5, B, 2, null, 500);
            var th = S.t * 3;
            curve(g, f, function (d) {
              var inc = [Math.cos(2 * Math.PI * d + th), Math.sin(2 * Math.PI * d + th)], ref = cmul(G, [Math.cos(-2 * Math.PI * d + th), Math.sin(-2 * Math.PI * d + th)]);
              return inc[0] + ref[0];
            }, 0, 1.5, A, 1.6, null, 600);
          }
        },
        {
          aspect: 0.6, cap: "Reflection coefficient \u0393 in the complex plane (unit disc).",
          draw: function (g, P) {
            var ctx = g.ctx, cx = g.w / 2, cy = g.h / 2, R = Math.min(g.w, g.h) * 0.42, G = cdiv([P.rl - 1, P.xl], [P.rl + 1, P.xl]);
            ctx.strokeStyle = g.ink; ctx.globalAlpha = 0.4; ctx.beginPath(); ctx.arc(cx, cy, R, 0, P2); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R); ctx.stroke(); ctx.globalAlpha = 1;
            ctx.strokeStyle = B; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.arc(cx, cy, cabs(G) * R, 0, P2); ctx.stroke(); ctx.setLineDash([]);
            arrow(ctx, cx, cy, cx + G[0] * R, cy - G[1] * R, A, 2, 8); dot(ctx, cx + G[0] * R, cy - G[1] * R, 4, A);
            text(g, "Re \u0393", cx + R + 2, cy - 8, "right", 0.6); text(g, "Im \u0393", cx + 4, cy - R - 2, "left", 0.6);
          }
        }],
      readout: function (P) {
        var G = cdiv([P.rl - 1, P.xl], [P.rl + 1, P.xl]), g = cabs(G), th = Math.atan2(G[1], G[0]);
        var vswr = g > 0.9999 ? Infinity : (1 + g) / (1 - g), dmin = ((th - Math.PI) / (4 * Math.PI)); dmin = dmin - Math.floor(dmin / 0.5) * 0.5;
        return "|\u0393| = " + g.toFixed(3) + " at " + (th * 180 / Math.PI).toFixed(0) + "\u00b0 &nbsp;\u00b7&nbsp; VSWR = " + (isFinite(vswr) ? vswr.toFixed(2) : "\u221e") + " &nbsp;\u00b7&nbsp; first voltage minimum at d = " + dmin.toFixed(3) + " \u03bb from the load &nbsp;\u00b7&nbsp; fraction of power reflected |\u0393|\u00b2 = " + (g * g).toFixed(3);
      }
    });
  };

  D["bounce-diagram"] = function (root) {
    function seq(Rs, RL, K) {
      var Gs = (Rs - 1) / (Rs + 1), GL = (RL - 1) / (RL + 1), a = 1 / (Rs + 1), VL = [], VS = [], vl = 0, vs = a, amp = [];
      VS.push([0, a]);
      for (var m = 1; m <= K; m++) {
        amp.push(a);
        vl += a * (1 + GL); VL.push([2 * m - 1, vl]);
        var b = a * GL; vs += b * (1 + Gs); VS.push([2 * m, vs]);
        a = b * Gs;
      }
      return { VL: VL, VS: VS, amp: amp, Gs: Gs, GL: GL };
    }
    mount(root, {
      sliders: [
        { k: "Rs", label: "Source resistance R<sub>s</sub> / Z<sub>0</sub>", min: 0.1, max: 8, step: 0.1, v: 3, fmt: function (v) { return v.toFixed(1); } },
        { k: "RL", label: "Load resistance R<sub>L</sub> / Z<sub>0</sub> (use 20 for an open end)", min: 0, max: 20, step: 0.1, v: 0.1, fmt: function (v) { return v.toFixed(1); } },
        { k: "K", label: "Round trips shown", min: 1, max: 8, step: 1, v: 4, fmt: String }
      ],
      panels: [
        {
          aspect: 1, cap: "Bounce (lattice) diagram. Time runs downward in units of the one-way delay T; each segment is labelled by the amplitude of the wave it carries.",
          draw: function (g, P) {
            var s = seq(P.Rs, P.RL, P.K), ctx = g.ctx, L = 26, Rr = 26, T0 = 24, Hh = g.h - 36, tmax = 2 * P.K + 1;
            function X(x) { return L + x * (g.w - L - Rr); } function Y(t) { return T0 + t / tmax * Hh; }
            ctx.strokeStyle = g.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(0), T0); ctx.lineTo(X(0), T0 + Hh); ctx.moveTo(X(1), T0); ctx.lineTo(X(1), T0 + Hh); ctx.stroke();
            text(g, "source", X(0), 10, "center", 0.8); text(g, "load", X(1), 10, "center", 0.8);
            for (var k = 0; k < s.amp.length; k++) {
              var fw = 2 * k, a1 = s.amp[k], a2 = a1 * s.GL;
              polyline(ctx, [[X(0), Y(fw)], [X(1), Y(fw + 1)]], A, 1.6); polyline(ctx, [[X(1), Y(fw + 1)], [X(0), Y(fw + 2)]], B, 1.6);
              if (Math.abs(a1) > 0.004) text(g, a1.toFixed(2), X(0.5) - 14, Y(fw + 0.5) - 6, "right", 0.9, A, "11px system-ui");
              if (Math.abs(a2) > 0.004) text(g, a2.toFixed(2), X(0.5) + 14, Y(fw + 1.5) - 6, "left", 0.9, B, "11px system-ui");
            }
          }
        },
        {
          aspect: 1, cap: "Voltage at the two ends of the line against time (V<sub>g</sub> = 1).", legend: [{ label: "load end", color: A }, { label: "source end", color: B }, { label: "final value R<sub>L</sub>/(R<sub>s</sub>+R<sub>L</sub>)", color: REF, kind: "ref" }],
          draw: function (g, P) {
            var s = seq(P.Rs, P.RL, P.K), tmax = 2 * P.K + 1, ymax = 1.1, i;
            for (i = 0; i < s.VL.length; i++) ymax = Math.max(ymax, s.VL[i][1] * 1.1);
            for (i = 0; i < s.VS.length; i++) ymax = Math.max(ymax, s.VS[i][1] * 1.1);
            var f = axes(g, { x0: 0, x1: tmax, y0: 0, y1: ymax, xt: [0, 2, 4, 6, 8, 10, 12, 14, 16].filter(function (v) { return v <= tmax; }), yt: [0, 0.5, 1].filter(function (v) { return v < ymax; }), xl: "t / T", yl: "V" });
            var ctx = g.ctx, vf = P.RL / (P.Rs + P.RL);
            ctx.strokeStyle = REF; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(f.L, f.Y(vf)); ctx.lineTo(f.L + f.pw, f.Y(vf)); ctx.stroke(); ctx.setLineDash([]);
            function stairs(pts, col, t0) {
              ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); var v = 0, t = 0;
              ctx.moveTo(f.X(0), f.Y(0)); if (t0 === 0) { ctx.lineTo(f.X(0), f.Y(pts[0][1])); v = pts[0][1]; t = 0; }
              pts.forEach(function (p, i) { if (t0 === 0 && i === 0) return; ctx.lineTo(f.X(p[0]), f.Y(v)); ctx.lineTo(f.X(p[0]), f.Y(p[1])); v = p[1]; });
              ctx.lineTo(f.X(tmax), f.Y(v)); ctx.stroke();
            }
            stairs(s.VL, A, 1); stairs(s.VS, B, 0);
          }
        }],
      readout: function (P) {
        var Gs = (P.Rs - 1) / (P.Rs + 1), GL = (P.RL - 1) / (P.RL + 1);
        return "\u0393<sub>s</sub> = " + Gs.toFixed(3) + " &nbsp;\u00b7&nbsp; \u0393<sub>L</sub> = " + GL.toFixed(3) + " &nbsp;\u00b7&nbsp; first wave launched: V<sub>g</sub>Z<sub>0</sub>/(R<sub>s</sub>+Z<sub>0</sub>) = " + (1 / (P.Rs + 1)).toFixed(3) + " &nbsp;\u00b7&nbsp; each round trip multiplies the wave by \u0393<sub>s</sub>\u0393<sub>L</sub> = " + (Gs * GL).toFixed(3) + (Gs * GL < 0 ? " (alternating signs: ringing)" : " (monotonic approach)") + " &nbsp;\u00b7&nbsp; final voltage " + (P.RL / (P.Rs + P.RL)).toFixed(3);
      }
    });
  };

  D["poynting-circuit"] = function (root) {
    mount(root, {
      sliders: [
        { k: "RL", label: "Load resistance R (\u03a9)", min: 0.5, max: 10, step: 0.1, v: 2, fmt: function (v) { return v.toFixed(1); } },
        { k: "Rw", label: "Total resistance of the two wires (\u03a9)", min: 0, max: 4, step: 0.1, v: 1, fmt: function (v) { return v.toFixed(1); } }
      ],
      panels: [{
        aspect: 0.55, cap: "A battery (V = 10 volts, left) drives current round a loop of two parallel resistive wires into a resistor (right). Orange arrows: the Poynting vector in the gap, \u221d V(x)I. Blue arrows: energy entering the wire surfaces.",
        draw: function (g, P) {
          var ctx = g.ctx, V = 10, I = V / (P.RL + P.Rw), x0 = 52, x1 = g.w - 52, yt = g.h * 0.28, yb = g.h * 0.72, gap = yb - yt;
          ctx.strokeStyle = g.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0, yt); ctx.lineTo(x1, yt); ctx.moveTo(x0, yb); ctx.lineTo(x1, yb); ctx.stroke();
          ctx.lineWidth = 2;
          ctx.fillStyle = "#fff"; ctx.fillRect(x0 - 8, yt + gap * 0.3, 16, gap * 0.4); ctx.strokeRect(x0 - 8, yt + gap * 0.3, 16, gap * 0.4);
          text(g, "battery", x0 - 10, yb + 20, "center", 0.7);
          ctx.fillStyle = "#fff"; ctx.fillRect(x1 - 8, yt + gap * 0.2, 16, gap * 0.6); ctx.strokeRect(x1 - 8, yt + gap * 0.2, 16, gap * 0.6);
          text(g, "R", x1 + 4, yb + 20, "center", 0.7);
          var n = 9;
          for (var k = 0; k < n; k++) {
            var u = (k + 0.5) / n, x = lerp(x0 + 30, x1 - 30, u), Vx = V - I * P.Rw * u, S = Vx * I;
            var Lx = Math.max(6, 70 * S / (V * I)), ym = (yt + yb) / 2 - 0;
            arrow(ctx, x - Lx / 2, ym, x + Lx / 2, ym, B, 2.5, 8);
            if (P.Rw > 0.01) {
              arrow(ctx, x, ym - 22 - 0, x, yt + 8, A, 1.4, 6); arrow(ctx, x, ym + 22, x, yb - 8, A, 1.4, 6);
            }
          }
          text(g, "I", x0 + 12, yt - 10, "center", 0.8); arrow(ctx, x0 + 24, yt - 10, x0 + 52, yt - 10, g.ink, 1.5, 6);
        }
      }],
      readout: function (P) {
        var V = 10, I = V / (P.RL + P.Rw), Pb = V * I, Pw = I * I * P.Rw, Pl = I * I * P.RL;
        return "I = " + I.toFixed(2) + " A &nbsp;\u00b7&nbsp; battery supplies " + Pb.toFixed(1) + " W &nbsp;\u00b7&nbsp; the field carries " + Pb.toFixed(1) + " W out of the battery into the gap, loses " + Pw.toFixed(1) + " W sideways into the wires, and delivers " + Pl.toFixed(1) + " W to the resistor &nbsp;\u00b7&nbsp; check: " + (Pw + Pl).toFixed(1) + " W";
      }
    });
  };

  // =====================================================================
  // Charged particles in fields
  // =====================================================================
  function project(x, y, z) {
    var az = 0.6, el = 0.4, X = x * Math.cos(az) + y * Math.sin(az), dpt = -x * Math.sin(az) + y * Math.cos(az);
    return [X, z * Math.cos(el) + dpt * Math.sin(el)];
  }

  D["helix-orbit"] = function (root) {
    mount(root, {
      anim: true,
      selects: [{ k: "sign", label: "Charge", v: "1", opts: [["1", "Positive"], ["-1", "Negative"]] }],
      sliders: [
        { k: "al", label: "Pitch angle α between v and B", min: 5, max: 90, step: 1, v: 40, fmt: function (v) { return v + "°"; } },
        { k: "speed", label: "Speed", min: 0.2, max: 3, step: 0.1, v: 1, fmt: function (v) { return v.toFixed(1) + "×"; } }
      ],
      panels: [
        {
          aspect: 1, cap: "Perspective view in the frame that follows the guiding centre along B (up).",
          draw: function (g, P, S) {
            var ctx = g.ctx, al = P.al * Math.PI / 180, s = +P.sign, r = Math.sin(al), vz = Math.cos(al), sc = g.w * 0.28, cx = g.w * 0.5, cy = g.h * 0.5, t = S.t * 2;
            function pt(tt) { var th = tt; var x = s * r * Math.sin(th), y = r * Math.cos(th) - r, z = vz * (tt - t); var p = project(x, y, z); return [cx + p[0] * sc * 1, cy - p[1] * sc]; }
            var tr = [], n = 400, span = 14;
            for (var i = 0; i <= n; i++) { var tt = t - span + span * 1.4 * i / n; tr.push(pt(tt)); }
            ctx.globalAlpha = 0.9; polyline(ctx, tr.slice(0, Math.round(n * span / (span * 1.4))), A, 2);
            polyline(ctx, tr.slice(Math.round(n / 1.4)), "rgba(37,125,224,0.3)", 1.5, [4, 3]); ctx.globalAlpha = 1;
            var pp = pt(t); dot(ctx, pp[0], pp[1], 6, s > 0 ? B : A);
            arrow(ctx, g.w - 40, g.h - 20, g.w - 40, 30, C, 2.5, 9); text(g, "B", g.w - 32, 36, "left", 0.9, C);
            var cp = project(0, -r, 0); ctx.strokeStyle = REF; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(cx + cp[0] * sc, 0); ctx.lineTo(cx + cp[0] * sc, g.h); ctx.stroke(); ctx.setLineDash([]);
          }
        },
        {
          aspect: 1, cap: "Looking down the field: the projected motion is a circle of radius r = m v sinα / |q|B.",
          draw: function (g, P, S) {
            var ctx = g.ctx, al = P.al * Math.PI / 180, s = +P.sign, r = Math.sin(al), cx = g.w / 2, cy = g.h / 2, sc = g.w * 0.4, t = S.t * 2;
            ctx.strokeStyle = g.ink; ctx.globalAlpha = 0.3; ctx.beginPath(); ctx.arc(cx, cy, r * sc, 0, P2); ctx.stroke(); ctx.globalAlpha = 1;
            var x = s * r * Math.sin(t), y = r * Math.cos(t) - r;
            dot(ctx, cx + x * sc, cy - (y + r) * sc + 0 * sc, 6, s > 0 ? B : A);
            var vx = s * r * Math.cos(t), vy = -r * Math.sin(t); arrow(ctx, cx + x * sc, cy - (y + r) * sc, cx + x * sc + vx * sc * 0.6, cy - (y + r) * sc - vy * sc * 0.6, g.ink, 1.5, 7);
            dot(ctx, cx, cy, 3, REF); text(g, "B out of the page", 8, 14, "left", 0.7);
            text(g, s > 0 ? "rotation: clockwise" : "rotation: anticlockwise", 8, 30, "left", 0.7);
          }
        }],
      readout: function (P) { var al = P.al * Math.PI / 180; return "In units m = |q| = B = v = 1: radius " + Math.sin(al).toFixed(2) + ", pitch 2π cosα = " + (2 * Math.PI * Math.cos(al)).toFixed(2) + ", period 2π (independent of v and α). The speed never changes: the magnetic force does no work."; }
    });
  };

  D["crossed-fields"] = function (root) {
    function path(P, T) {
      var E = P.E, pts = [], x = 0, y = 0, vx = P.vx, vy = P.vy, n = 1500, dt = T / n;
      function acc(vx, vy) { return [vy, E - vx]; }
      pts.push([x, y]);
      for (var i = 0; i < n; i++) {
        var k1 = acc(vx, vy), k2 = acc(vx + dt / 2 * k1[0], vy + dt / 2 * k1[1]), k3 = acc(vx + dt / 2 * k2[0], vy + dt / 2 * k2[1]), k4 = acc(vx + dt * k3[0], vy + dt * k3[1]);
        var ax = (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]) / 6, ay = (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]) / 6;
        vx += dt * ax; vy += dt * ay; x += dt * vx; y += dt * vy; pts.push([x, y]);
      }
      return pts;
    }
    mount(root, {
      anim: true,
      sliders: [
        { k: "E", label: "E / B (drift speed)", min: 0.1, max: 1, step: 0.05, v: 0.5, fmt: function (v) { return v.toFixed(2); } },
        { k: "vx", label: "Initial v<sub>x</sub> (units of E/B = 1 at max)", min: -2, max: 2, step: 0.05, v: 0, fmt: function (v) { return v.toFixed(2); } },
        { k: "vy", label: "Initial v<sub>y</sub>", min: -2, max: 2, step: 0.05, v: 0, fmt: function (v) { return v.toFixed(2); } },
        { k: "speed", label: "Speed", min: 0.2, max: 3, step: 0.1, v: 1, fmt: function (v) { return v.toFixed(1) + "×"; } }
      ],
      panels: [{
        aspect: 0.55, cap: "Positive charge in E = E ŷ and B = B ẑ (out of the page). Dashed: the drift velocity E×B/B² along +x, from the starting point.",
        draw: function (g, P, S) {
          var T = 6 * Math.PI, pts = path(P, T), xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
          var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
          var pad = 8, sc = Math.min((g.w - 2 * pad) / Math.max(x1 - x0, 0.5), (g.h - 2 * pad) / Math.max(y1 - y0, 0.5));
          var ox = pad + ((g.w - 2 * pad) - (x1 - x0) * sc) / 2 - x0 * sc, oy = g.h - pad - ((g.h - 2 * pad) - (y1 - y0) * sc) / 2 + y0 * sc;
          function W(p) { return [ox + p[0] * sc, oy - p[1] * sc]; }
          var ctx = g.ctx, sp = pts.map(W);
          polyline(ctx, sp, "rgba(37,125,224,0.35)", 1.5);
          var k = Math.min(pts.length - 1, Math.floor((S.t * 2 % T) / T * pts.length));
          polyline(ctx, sp.slice(0, k + 1), A, 2.2); dot(ctx, sp[k][0], sp[k][1], 6, B);
          var d0 = W([0, 0]), d1 = W([x1, 0]); ctx.strokeStyle = REF; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(d0[0], d0[1]); ctx.lineTo(d1[0], d1[1]); ctx.stroke(); ctx.setLineDash([]);
        }
      }],
      readout: function (P) {
        var ux = P.vx - P.E, uy = P.vy, u = Math.hypot(ux, uy);
        return "Drift speed E/B = " + P.E.toFixed(2) + " &nbsp;·&nbsp; speed in the drifting frame |v₀ − v<sub>d</sub>| = " + u.toFixed(2) + " &nbsp;·&nbsp; " + (u < 0.02 ? "starting at the drift speed: a straight line" : (Math.abs(P.vx) < 1e-9 && Math.abs(P.vy) < 1e-9 ? "starting from rest: a cycloid with cusps" : u > P.E ? "|v₀ − v<sub>d</sub>| > E/B: the path has loops (prolate trochoid)" : "|v₀ − v<sub>d</sub>| < E/B: a wavy path without loops (curtate trochoid)")) + " &nbsp;·&nbsp; the average velocity is always E/B along x.";
      }
    });
  };

  // =====================================================================
  // Waves
  // =====================================================================
  D["plane-wave-3d"] = function (root) {
    mount(root, {
      anim: true,
      sliders: [
        { k: "psi", label: "Polarization angle ψ (E amplitude split between x and y)", min: 0, max: 90, step: 1, v: 45, fmt: function (v) { return v + "°"; } },
        { k: "dl", label: "Phase difference δ between E<sub>y</sub> and E<sub>x</sub>", min: -180, max: 180, step: 5, v: 0, fmt: function (v) { return v + "°"; } },
        { k: "speed", label: "Speed", min: 0.2, max: 2, step: 0.1, v: 1, fmt: function (v) { return v.toFixed(1) + "×"; } }
      ],
      panels: [
        {
          aspect: 0.7, cap: "Plane wave travelling along z (to the right): E (blue) and B (orange) at fixed points along the axis.", legend: [{ label: "E", color: A }, { label: "B", color: B }],
          draw: function (g, P, S) {
            var ctx = g.ctx, psi = P.psi * Math.PI / 180, dl = P.dl * Math.PI / 180, ax = Math.cos(psi), ay = Math.sin(psi), kz = 2 * Math.PI / 3.2, n = 26, L = g.w - 40, y0 = g.h * 0.52, sc = g.h * 0.3;
            var ox = 20, oy = y0;
            function S3(z, ex, ey) { return [ox + z * L + ey * sc * 0.45, oy - ex * sc - ey * sc * 0.3]; }
            arrow(ctx, ox, oy, ox + L + 12, oy, g.ink, 1.2, 7); text(g, "z", ox + L + 14, oy + 10, "left", 0.6);
            var Et = [], Bt = [];
            for (var i = 0; i <= 120; i++) {
              var z = i / 120, ph = kz * z * 3.2 - S.t * 3, ex = ax * Math.cos(ph), ey = ay * Math.cos(ph + dl);
              Et.push(S3(z, ex, ey)); Bt.push(S3(z, -ey, ex));
            }
            polyline(ctx, Et, "rgba(37,125,224,0.6)", 1.2); polyline(ctx, Bt, "rgba(244,114,48,0.6)", 1.2);
            for (i = 0; i < n; i++) {
              z = (i + 0.5) / n; ph = kz * z * 3.2 - S.t * 3; ex = ax * Math.cos(ph); ey = ay * Math.cos(ph + dl);
              var o = S3(z, 0, 0), e = S3(z, ex, ey), b = S3(z, -ey, ex);
              arrow(ctx, o[0], o[1], e[0], e[1], A, 1.6, 6); arrow(ctx, o[0], o[1], b[0], b[1], B, 1.6, 6);
            }
          }
        },
        {
          aspect: 0.7, cap: "Tip of E in the x–y plane over one period (looking against the propagation direction).",
          draw: function (g, P, S) {
            var ctx = g.ctx, psi = P.psi * Math.PI / 180, dl = P.dl * Math.PI / 180, ax = Math.cos(psi), ay = Math.sin(psi), cx = g.w / 2, cy = g.h / 2, sc = Math.min(g.w, g.h) * 0.38;
            ctx.strokeStyle = g.ink; ctx.globalAlpha = 0.3; ctx.beginPath(); ctx.moveTo(cx - sc * 1.1, cy); ctx.lineTo(cx + sc * 1.1, cy); ctx.moveTo(cx, cy - sc * 1.1); ctx.lineTo(cx, cy + sc * 1.1); ctx.stroke(); ctx.globalAlpha = 1;
            var pts = []; for (var i = 0; i <= 100; i++) { var ph = i / 100 * P2; pts.push([cx + ax * Math.cos(ph) * sc, cy - ay * Math.cos(ph + dl) * sc]); }
            polyline(ctx, pts, "rgba(37,125,224,0.6)", 2);
            var ph0 = -S.t * 3, cur = [cx + ax * Math.cos(ph0) * sc, cy - ay * Math.cos(ph0 + dl) * sc]; arrow(ctx, cx, cy, cur[0], cur[1], A, 2, 8); dot(ctx, cur[0], cur[1], 4, B);
            text(g, "x", cx + sc * 1.1 + 2, cy - 8, "right", 0.6); text(g, "y", cx + 6, cy - sc * 1.1, "left", 0.6);
          }
        }],
      readout: function (P) {
        var psi = P.psi * Math.PI / 180, dl = P.dl * Math.PI / 180, ax = Math.cos(psi), ay = Math.sin(psi), s = Math.sin(dl);
        var lin = Math.abs(s) < 0.03 || P.psi === 0 || P.psi === 90, circ = Math.abs(ax - ay) < 0.03 && Math.abs(Math.abs(s) - 1) < 0.03, st;
        st = lin ? "linear" : circ ? (s > 0 ? "circular (E rotates from x towards −y... seen looking at the source: anticlockwise)" : "circular (clockwise)") : "elliptical";
        return "Polarization: " + st + " &nbsp;·&nbsp; E, B and the direction of travel are mutually perpendicular, |B| = |E|/c, and E×B always points along +z.";
      }
    });
  };

  D["plasma-slab"] = function (root) {
    function RT(w, d) {
      var eps = 1 - 1 / (w * w), n = eps >= 0 ? [Math.sqrt(eps), 0] : [0, Math.sqrt(-eps)], k0 = w;
      var r12 = cdiv(csub([1, 0], n), cadd([1, 0], n)), e2 = cexp(cmul([0, 2 * k0 * d], n));
      var den = csub([1, 0], cmul(cmul(r12, r12), e2)), r = cdiv(cmul(r12, csub([1, 0], e2)), den);
      var ph = cexp(cmul([0, k0 * d], n)), t = cdiv(cmul(csub([1, 0], cmul(r12, r12)), ph), den);
      // t above defined relative to the exit phase: remove the vacuum propagation phase
      return { r: r, t: t, n: n };
    }
    mount(root, {
      sliders: [
        { k: "w", label: "Frequency ω / ω<sub>p</sub>", min: 0.1, max: 3, step: 0.01, v: 0.7, fmt: function (v) { return v.toFixed(2); } },
        { k: "d", label: "Slab thickness d (in units of c/ω<sub>p</sub>)", min: 0.1, max: 4, step: 0.05, v: 1, fmt: function (v) { return v.toFixed(2); } }
      ],
      panels: [
        {
          aspect: 0.75, cap: "Reflected and transmitted fractions of the power against frequency.", legend: [{ label: "transmitted T", color: A }, { label: "reflected R", color: B }],
          draw: function (g, P) {
            var f = axes(g, { x0: 0.1, x1: 3, y0: 0, y1: 1.05, xt: [0.5, 1, 1.5, 2, 2.5, 3], yt: [0, 0.5, 1], xl: "ω / ωₚ" });
            curve(g, f, function (w) { var q = RT(w, P.d); return Math.pow(cabs(q.t), 2); }, 0.1, 3, A, 2, null, 500);
            curve(g, f, function (w) { var q = RT(w, P.d); return Math.pow(cabs(q.r), 2); }, 0.1, 3, B, 2, null, 500);
            g.ctx.strokeStyle = REF; g.ctx.setLineDash([4, 3]); g.ctx.beginPath(); g.ctx.moveTo(f.X(1), f.T); g.ctx.lineTo(f.X(1), f.T + f.ph); g.ctx.stroke(); g.ctx.setLineDash([]);
            g.ctx.strokeStyle = g.ink; g.ctx.beginPath(); g.ctx.moveTo(f.X(P.w), f.T); g.ctx.lineTo(f.X(P.w), f.T + f.ph); g.ctx.stroke();
          }
        },
        {
          aspect: 0.75, cap: "|E|² along the line of travel for the chosen ω. The shaded region is the plasma.",
          draw: function (g, P) {
            var w = P.w, q = RT(w, P.d), n = q.n, d = P.d, xa = -2.5, xb = d + 2.5;
            var a = cmul([0.5, 0], cadd(cadd([1, 0], q.r), cdiv(csub([1, 0], q.r), n))), b = cmul([0.5, 0], csub(cadd([1, 0], q.r), cdiv(csub([1, 0], q.r), n)));
            // transmitted amplitude from continuity at x = d
            var ed = cadd(cmul(a, cexp(cmul([0, w * d], n))), cmul(b, cexp(cmul([0, -w * d], n))));
            function E2(x) {
              var e;
              if (x < 0) e = cadd(cexp([0, w * x]), cmul(q.r, cexp([0, -w * x])));
              else if (x <= d) e = cadd(cmul(a, cexp(cmul([0, w * x], n))), cmul(b, cexp(cmul([0, -w * x], n))));
              else e = cmul(ed, cexp([0, w * (x - d)]));
              return e[0] * e[0] + e[1] * e[1];
            }
            var ym = 4.2, f = axes(g, { x0: xa, x1: xb, y0: 0, y1: ym, xt: [0, d], fx: function (v) { return v === 0 ? "0" : "d"; }, yt: [0, 1, 2, 3, 4], xl: "x (c/ωₚ)", yl: "|E|² (incident = 1)" });
            g.ctx.fillStyle = "rgba(244,114,48,0.14)"; g.ctx.fillRect(f.X(0), f.T, f.X(d) - f.X(0), f.ph);
            curve(g, f, E2, xa, xb, A, 2, null, 900);
          }
        }],
      readout: function (P) {
        var q = RT(P.w, P.d), T = Math.pow(cabs(q.t), 2), R = Math.pow(cabs(q.r), 2);
        return "ω/ωₚ = " + P.w.toFixed(2) + ": n² = ε = " + (1 - 1 / (P.w * P.w)).toFixed(2) + (P.w < 1 ? " (negative: the wave in the slab is evanescent with decay length " + (1 / Math.sqrt(1 / (P.w * P.w) - 1)).toFixed(2) + " c/ωₚ)" : " (positive: a propagating wave)") + " &nbsp;·&nbsp; T = " + T.toFixed(3) + ", R = " + R.toFixed(3) + ", R + T = " + (R + T).toFixed(3);
      }
    });
  };

  D["gauge-compare"] = function (root) {
    // plane wave E_y = E0 sin(kx - wt), k = w = 1.  Gauge 1: phi = 0, A = (0, A_y, 0).  Gauge 2 adds grad(chi), chi = lam cos(kx - wt).
    mount(root, {
      anim: true,
      sliders: [
        { k: "lam", label: "Gauge function amplitude λ  (χ = λ cos(kx − ωt))", min: 0, max: 1.5, step: 0.05, v: 0.8, fmt: function (v) { return v.toFixed(2); } },
        { k: "speed", label: "Speed", min: 0.2, max: 2, step: 0.1, v: 1, fmt: function (v) { return v.toFixed(1) + "×"; } }
      ],
      panels: [
        {
          aspect: 0.7, cap: "Potentials in the two gauges at this instant.", legend: [{ label: "A<sub>y</sub> (both gauges)", color: A }, { label: "A<sub>x</sub> (gauge 2 only)", color: B }, { label: "φ (gauge 2 only)", color: C }],
          draw: function (g, P, S) {
            var f = axes(g, { x0: 0, x1: 4 * Math.PI, y0: -2, y1: 2, xt: [0, 2 * Math.PI, 4 * Math.PI], fx: function (v) { return v === 0 ? "0" : (v / Math.PI).toFixed(0) + "π"; }, yt: [-1, 0, 1], xl: "kx" }), t = S.t * 2;
            curve(g, f, function (x) { return -Math.cos(x - t); }, 0, 4 * Math.PI, A, 2, null, 400);
            curve(g, f, function (x) { return -P.lam * Math.sin(x - t); }, 0, 4 * Math.PI, B, 2, null, 400);
            curve(g, f, function (x) { return -P.lam * Math.sin(x - t); }, 0, 4 * Math.PI, C, 2, [5, 3], 400);
          }
        },
        {
          aspect: 0.7, cap: "Fields computed from the potentials by E = −∇φ − ∂A/∂t and B = ∇×A.", legend: [{ label: "E<sub>y</sub> (both gauges, identical)", color: A }, { label: "E<sub>x</sub> from gauge 2", color: B }, { label: "B<sub>z</sub>", color: C }],
          draw: function (g, P, S) {
            var f = axes(g, { x0: 0, x1: 4 * Math.PI, y0: -2, y1: 2, xt: [0, 2 * Math.PI, 4 * Math.PI], fx: function (v) { return v === 0 ? "0" : (v / Math.PI).toFixed(0) + "π"; }, yt: [-1, 0, 1], xl: "kx" }), t = S.t * 2, e = 1e-4;
            function Ay(x, tt) { return -Math.cos(x - tt); }
            // gauge 2: chi = lam cos(x - t); A' = A + grad chi = (-lam sin, Ay, 0); phi' = -d chi/dt = -lam sin(x - t)
            function Ax(x, tt) { return -P.lam * Math.sin(x - tt); } function Ph(x, tt) { return -P.lam * Math.sin(x - tt); }
            curve(g, f, function (x) { return -(Ay(x, t + e) - Ay(x, t - e)) / (2 * e); }, 0, 4 * Math.PI, A, 2, null, 400);
            curve(g, f, function (x) { return -(Ph(x + e, t) - Ph(x - e, t)) / (2 * e) - (Ax(x, t + e) - Ax(x, t - e)) / (2 * e); }, 0, 4 * Math.PI, B, 2.5, null, 400);
            curve(g, f, function (x) { return (Ay(x + e, t) - Ay(x - e, t)) / (2 * e); }, 0, 4 * Math.PI, C, 2, [5, 3], 400);
          }
        }],
      readout: function (P) { return "Gauge 1: φ = 0, A = A<sub>y</sub>(x − t) (transverse; this is both Coulomb and Lorenz gauge). Gauge 2: add ∇χ to A and subtract ∂χ/∂t from φ, giving a longitudinal A<sub>x</sub> and a scalar potential &nbsp;·&nbsp; the Lorenz condition ∇·A + ∂φ/∂t = 0 still holds (χ solves the wave equation) but the Coulomb condition ∇·A = 0 does not, for λ ≠ 0 &nbsp;·&nbsp; E and B are the same in both."; }
    });
  };

  // =====================================================================
  // Radiation and relativity
  // =====================================================================
  D["radiation-kink"] = function (root) {
    mount(root, {
      anim: true,
      sliders: [
        { k: "beta", label: "Speed β = v/c of the charge before it stops", min: 0.1, max: 0.9, step: 0.05, v: 0.5, fmt: function (v) { return v.toFixed(2); } },
        { k: "speed", label: "Speed", min: 0.2, max: 2, step: 0.1, v: 1, fmt: function (v) { return v.toFixed(1) + "×"; } }
      ],
      panels: [{
        aspect: 0.62, cap: "A charge moving to the right stops suddenly at the origin at t = 0. Inside the circle of radius ct the field is that of a charge at rest at the origin; outside, it is still that of the charge that carries on (hollow circle). The shell in between carries the radiation.",
        draw: function (g, P, S) {
          var ctx = g.ctx, t = 0.12 + ((S.t * 0.25) % 0.9), b = P.beta, sc = g.w / 3.2, ox = g.w * 0.4, oy = g.h / 2, n = 14;
          function W(x, y) { return [ox + x * sc, oy - y * sc]; }
          var c0 = W(0, 0); ctx.strokeStyle = REF; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.arc(c0[0], c0[1], t * sc, 0, P2); ctx.stroke(); ctx.setLineDash([]);
          for (var k = 0; k < n; k++) {
            var gam = P2 * (k + 0.5) / n, e = [b * t, 0], cg = Math.cos(gam), sg = Math.sin(gam);
            var s = -b * t * cg + t * Math.sqrt(1 - b * b * sg * sg), P1 = [e[0] + s * cg, s * sg];
            var far = 1.6, Pf = [P1[0] + far * cg, P1[1] + far * sg];
            polyline(ctx, [W(0, 0), W(P1[0], P1[1]), W(Pf[0], Pf[1])], g.ink, 1.3);
            var a = W(P1[0] + 0.35 * cg, P1[1] + 0.35 * sg), a2 = W(P1[0] + 0.4 * cg, P1[1] + 0.4 * sg); arrow(ctx, a[0], a[1], a2[0], a2[1], g.ink, 1.3, 6);
          }
          dot(ctx, c0[0], c0[1], 5, B); var ep = W(b * t, 0); ctx.strokeStyle = B; ctx.beginPath(); ctx.arc(ep[0], ep[1], 5, 0, P2); ctx.stroke();
          text(g, "ct = " + t.toFixed(2), g.w - 8, 14, "right", 0.7);
        }
      }],
      readout: function () { return "The kink in each line is transverse to the radial direction: it is the radiation pulse, travelling outward at c. Its transverse field grows in proportion to the distance from the charge to the shell's direction, so it falls only as 1/r, while the Coulomb field falls as 1/r\u00b2. Non-relativistic construction: it is exact for small \u03b2 and shows the geometry for larger \u03b2."; }
    });
  };

  D["moving-charge"] = function (root) {
    function Fl(th, b) { return 0.5 * (1 - Math.cos(th) / Math.sqrt(1 - b * b * Math.sin(th) * Math.sin(th))); }
    function ang(F, b) { var lo = 0, hi = Math.PI; for (var i = 0; i < 50; i++) { var m = (lo + hi) / 2; if (Fl(m, b) < F) lo = m; else hi = m; } return (lo + hi) / 2; }
    mount(root, {
      sliders: [{ k: "beta", label: "Speed β = v/c", min: 0, max: 0.99, step: 0.01, v: 0.8, fmt: function (v) { return v.toFixed(2); } }],
      panels: [
        {
          aspect: 0.8, cap: "Field lines of a charge moving to the right, drawn at the instant it is at the centre. Equal flux between neighbouring lines.",
          draw: function (g, P) {
            var ctx = g.ctx, cx = g.w / 2, cy = g.h / 2, R = g.w * 0.46, N = 16, b = P.beta;
            for (var k = 1; k < N; k++) {
              var th = ang(k / N, b);
              [1, -1].forEach(function (s) { arrow(ctx, cx + Math.cos(th) * R * 0.5, cy - s * Math.sin(th) * R * 0.5, cx + Math.cos(th) * R * 0.56, cy - s * Math.sin(th) * R * 0.56, g.ink, 1.2, 6); polyline(ctx, [[cx, cy], [cx + Math.cos(th) * R, cy - s * Math.sin(th) * R]], g.ink, 1.1); });
            }
            polyline(ctx, [[cx, cy], [cx + R, cy]], g.ink, 1.1); polyline(ctx, [[cx, cy], [cx - R, cy]], g.ink, 1.1);
            arrow(ctx, cx + 12, cy, cx + 12 + 50 * Math.max(b, 0.05), cy, B, 3, 9); dot(ctx, cx, cy, 6, B);
          }
        },
        {
          aspect: 0.8, cap: "Strength of E at a fixed distance, by direction (angle from the velocity), relative to the static value.",
          draw: function (g, P) {
            var ctx = g.ctx, cx = g.w / 2, cy = g.h / 2, b = P.beta, mx = 1 / Math.pow(1 - b * b, 0.5) * 0 + (1 - b * b) / Math.pow(1 - b * b, 1.5) * 1, sc = Math.min(g.w, g.h) * 0.4 / Math.max(1, 1 / Math.sqrt(1 - b * b));
            function Er(th) { return (1 - b * b) / Math.pow(1 - b * b * Math.sin(th) * Math.sin(th), 1.5); }
            ctx.strokeStyle = REF; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.arc(cx, cy, sc, 0, P2); ctx.stroke(); ctx.setLineDash([]);
            var pts = []; for (var i = 0; i <= 200; i++) { var th = i / 200 * P2, r = Er(th) * sc; pts.push([cx + r * Math.cos(th), cy - r * Math.sin(th)]); }
            polyline(ctx, pts, A, 2.2);
            text(g, "dashed: E for a charge at rest", 8, 14, "left", 0.7);
          }
        }],
      readout: function (P) { var b = P.beta, g = 1 / Math.sqrt(1 - b * b); return "γ = " + g.toFixed(2) + " &nbsp;·&nbsp; along the direction of motion E is reduced to 1/γ² = " + (1 / (g * g)).toFixed(3) + " of the static value; perpendicular to it E is enhanced by γ = " + g.toFixed(2) + " &nbsp;·&nbsp; E always points away from the present position of the charge."; }
    });
  };

  // ---------- boot ----------
  function boot() {
    document.querySelectorAll(".eq-demo[data-demo]").forEach(function (el) {
      var f = D[el.getAttribute("data-demo")];
      if (f && !el.dataset.ready) { el.dataset.ready = "1"; f(el); }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
