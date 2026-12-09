/* Central limit theorem demo.
 * Usage: <div class="clt-sim"></div> in the page, then load this script.
 * Builds its own controls, injects its own CSS, no dependencies. */
(function () {
  'use strict';

  var NB = 40;
  var SQ = Math.sqrt;

  var CSS = [
    '.clt-sim{margin:1.5rem 0;padding:1rem;border:1px solid rgba(128,128,128,.35);border-radius:8px;font-size:.95rem;line-height:1.4}',
    '.clt-sim .clt-title{font-weight:700;margin:0 0 .6rem}',
    '.clt-sim .clt-controls{display:flex;flex-wrap:wrap;gap:.75rem 1.25rem;align-items:flex-end;margin-bottom:.75rem}',
    '.clt-sim .clt-ctl{display:flex;flex-direction:column;gap:.2rem;font-weight:600;font-size:.85rem}',
    '.clt-sim select,.clt-sim button{font:inherit;padding:.3rem .5rem}',
    '.clt-sim input[type=range]{width:13rem;margin:0}',
    '.clt-sim .clt-nrow{display:flex;align-items:center;gap:.5rem}',
    '.clt-sim .c-speedout{min-width:6.5em}',
    '.clt-sim output{min-width:2.2em;font-variant-numeric:tabular-nums}',
    '.clt-sim canvas{display:block;width:100%}',
    '.clt-sim .clt-status{font-size:.8rem;opacity:.75;margin:.25rem 0 .5rem}',
    '.clt-sim .clt-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:.5rem}',
    '.clt-sim .clt-stat{border:1px solid rgba(128,128,128,.3);border-radius:6px;padding:.4rem .6rem}',
    '.clt-sim .clt-stat .l{font-size:.75rem;opacity:.75}',
    '.clt-sim .clt-stat .v{font-size:1.1rem;font-weight:700;font-variant-numeric:tabular-nums}',
    '.clt-sim .clt-stat .e{font-size:.75rem;opacity:.75}',
    '.clt-sim .clt-note{margin:.75rem 0 0;font-size:.9rem}'
  ].join('\n');

  var DISTS = {
    uniform: { label: 'Uniform on [0, 1]', mu: 0.5, sd: SQ(1 / 12), skew: 0, kurt: -1.2,
      draw: function () { return Math.random(); },
      note: 'Flat and symmetric. For N = 2 the sum is a triangle, and by N = 10 the histogram is already Gaussian to the eye.' },
    exp: { label: 'Exponential (skewed)', mu: 1, sd: 1, skew: 2, kurt: 6,
      draw: function () { return -Math.log(1 - Math.random()); },
      note: 'Skewed (single-variable skewness 2). The skewness of the sum only falls as 1/\u221AN, so a lopsided tail survives to N of order 30.' },
    coin: { label: 'Coin flip, \u00B11', mu: 0, sd: 1, skew: 0, kurt: -2,
      draw: function () { return Math.random() < 0.5 ? -1 : 1; },
      note: 'Discrete: for small N the sum takes only a few values, so the bars are uneven. The envelope still follows the Gaussian, and the symmetry makes it converge quickly.' },
    die: { label: 'Fair die, 1 to 6', mu: 3.5, sd: SQ(35 / 12), skew: 0, kurt: -1.2686,
      draw: function () { return 1 + Math.floor(6 * Math.random()); },
      note: 'Discrete and symmetric, like the coin. Exercise 1 uses N = 100 throws, so try that.' },
    rare: { label: 'Rare event: 1 with prob. 0.05, else 0', mu: 0.05, sd: SQ(0.05 * 0.95),
      skew: 0.9 / SQ(0.05 * 0.95), kurt: (1 - 6 * 0.05 * 0.95) / (0.05 * 0.95),
      draw: function () { return Math.random() < 0.05 ? 1 : 0; },
      note: 'Very skewed (single-variable skewness about 4.1). N = 100 is still visibly lopsided: this is the Poisson regime, and it needs N of several hundred to look Gaussian near the peak.' },
    lorentz: { label: 'Lorentzian (infinite variance)', heavy: true,
      draw: function () { return Math.tan(Math.PI * (Math.random() - 0.5)); },
      note: 'The variance is infinite. Here the histogram shows the sample mean of the N values, and it is the same Lorentzian for every N: averaging does not narrow it. The sample variance and kurtosis never settle (press Run again).' }
  };

  function Phi(x) {
    var t = 1 / (1 + 0.2316419 * Math.abs(x));
    var d = 0.3989422804 * Math.exp(-x * x / 2);
    var p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return x > 0 ? 1 - p : p;
  }
  function cauchyCdf(x) { return 0.5 + Math.atan(x) / Math.PI; }
  function fmt(x, d) { return isFinite(x) ? x.toFixed(d) : '-'; }
  function niceStep(raw) {
    var p = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10));
    var m = raw / p;
    return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
  }

  function stat(cls, label) {
    return '<div class="clt-stat"><div class="l ' + cls + '-l">' + label + '</div>' +
           '<div class="v ' + cls + '-v">-</div><div class="e ' + cls + '-e"></div></div>';
  }

  function init(root) {
    var opts = '';
    for (var key in DISTS) opts += '<option value="' + key + '">' + DISTS[key].label + '</option>';
    root.innerHTML =
      '<p class="clt-title">Simulation: add up random numbers and watch the Gaussian appear</p>' +
      '<div class="clt-controls">' +
        '<div class="clt-ctl"><label>Distribution of a single variable<br><select class="c-dist">' + opts + '</select></label></div>' +
        '<div class="clt-ctl"><label>Terms in each sum, N<div class="clt-nrow">' +
          '<input type="range" class="c-n" min="1" max="100" value="1"><output class="c-nout">1</output></div></label></div>' +
        '<div class="clt-ctl"><label>Number of sums<br><select class="c-trials">' +
          '<option value="1000">1,000</option><option value="10000" selected>10,000</option><option value="50000">50,000</option></select></label></div>' +
        '<div class="clt-ctl"><label>Speed<div class="clt-nrow">' +
          '<input type="range" class="c-speed" min="1" max="10" value="5"><output class="c-speedout"></output></div></label></div>' +
        '<button type="button" class="c-run">Run</button>' +
        '<button type="button" class="c-reset">Reset</button>' +
      '</div>' +
      '<canvas role="img" aria-label="Histogram of the simulated standardised sums with the limiting curve overlaid"></canvas>' +
      '<div class="clt-status"></div>' +
      '<div class="clt-stats">' +
        stat('s-mean', 'mean of Z') + stat('s-var', 'variance of Z') + stat('s-skew', 'skewness') +
        stat('s-kurt', 'excess kurtosis') + stat('s-in', 'fraction with |Z| &lt; 1.96') +
        stat('s-gap', 'max gap to Gaussian CDF') +
      '</div>' +
      '<p class="clt-note"></p>';

    var q = function (sel) { return root.querySelector(sel); };
    var canvas = q('canvas'), ctx = canvas.getContext('2d');
    var st = null, raf = 0;

    /* Speed 1..10 -> sums drawn per animation frame (about 60 frames/s). */
    function perFrame() {
      var lv = +q('.c-speed').value;
      return lv >= 10 ? Infinity : Math.round(5 * Math.pow(2.371, lv - 1));
    }
    function showSpeed() {
      var b = perFrame();
      q('.c-speedout').textContent = b === Infinity ? 'max' : (b * 60).toLocaleString() + ' sums/s';
    }

    /* The y-scale is fixed when the settings change (from a small pilot
       sample), so it never moves while a run is in progress. */
    function pilotScale(D, N, R) {
      if (D.heavy) return { ymax: 0.4, ys: 0.1 };
      var M = Math.max(2000, Math.min(20000, Math.floor(1e6 / N)));
      var norm = D.sd * SQ(N), bw = 2 * R / NB, c = new Float64Array(NB), peak = 0;
      for (var t = 0; t < M; t++) {
        var sum = 0;
        for (var i = 0; i < N; i++) sum += D.draw();
        var z = (sum - N * D.mu) / norm;
        if (z >= -R && z < R) c[Math.min(NB - 1, Math.floor((z + R) / bw))]++;
      }
      for (var j = 0; j < NB; j++) peak = Math.max(peak, c[j] / (M * bw));
      var top = Math.max(0.42, peak * 1.25);
      var ys = niceStep(top / 4);
      return { ymax: Math.ceil(top / ys - 1e-9) * ys, ys: ys };
    }

    function setup(go) {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      var D = DISTS[q('.c-dist').value];
      var N = +q('.c-n').value;
      var T = +q('.c-trials').value;
      q('.c-nout').textContent = N;
      st = { D: D, N: N, T: T, R: D.heavy ? 10 : 4, counts: new Float64Array(NB),
             under: 0, t: 0, ymax: 0.4, ys: 0.1, s1: 0, s2: 0, s3: 0, s4: 0, in196: 0 };
      var sc = pilotScale(D, N, st.R);
      st.ymax = sc.ymax; st.ys = sc.ys;
      q('.clt-note').textContent = D.note;
      q('.s-gap-l').textContent = 'max gap to ' + (D.heavy ? 'Lorentzian' : 'Gaussian') + ' CDF';
      q('.s-gap-e').textContent = 'smaller is closer';
      if (D.heavy) {
        q('.s-mean-e').textContent = 'undefined';
        q('.s-var-e').textContent = 'infinite';
        q('.s-skew-e').textContent = 'undefined';
        q('.s-kurt-e').textContent = 'undefined';
        q('.s-in-e').textContent = 'Gaussian would give 0.95';
      } else {
        q('.s-mean-e').textContent = 'expected 0';
        q('.s-var-e').textContent = 'expected 1';
        q('.s-skew-e').textContent = 'CLT correction: ' + fmt(D.skew / SQ(N), 3);
        q('.s-kurt-e').textContent = 'CLT correction: ' + fmt(D.kurt / N, 3);
        q('.s-in-e').textContent = 'Gaussian: 0.950';
      }
      if (go) raf = requestAnimationFrame(frame); else draw();
    }

    function frame() {
      var s = st;
      if (!s) return;
      var N = s.N, D = s.D, norm = D.sd * SQ(N);
      var stop = Math.min(s.T, s.t + Math.min(perFrame(), Math.max(50, Math.floor(2e5 / N))));
      var bw = 2 * s.R / NB;
      for (; s.t < stop; s.t++) {
        var sum = 0;
        for (var i = 0; i < N; i++) sum += D.draw();
        var z = D.heavy ? sum / N : (sum - N * D.mu) / norm;
        var z2 = z * z;
        s.s1 += z; s.s2 += z2; s.s3 += z2 * z; s.s4 += z2 * z2;
        if (Math.abs(z) < 1.96) s.in196++;
        if (z < -s.R) s.under++;
        else if (z < s.R) s.counts[Math.min(NB - 1, Math.floor((z + s.R) / bw))]++;
      }
      draw();
      raf = (s.t < s.T) ? requestAnimationFrame(frame) : 0;
    }

    function draw() {
      var s = st, heavy = s.D.heavy;
      var dpr = window.devicePixelRatio || 1;
      var w = canvas.parentNode.clientWidth || 600;
      var h = Math.round(Math.min(340, Math.max(240, w * 0.5)));
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        canvas.style.height = h + 'px';
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      var cs = getComputedStyle(root);
      var fg = cs.color || '#222', font = cs.fontFamily || 'sans-serif';
      var m = { l: 48, r: 12, t: 14, b: 44 };
      var pw = w - m.l - m.r, ph = h - m.t - m.b;
      var R = s.R, bw = 2 * R / NB, tt = Math.max(1, s.t);

      var ymax = s.ymax, dens = [];
      for (var i = 0; i < NB; i++) dens[i] = Math.min(ymax, s.counts[i] / (tt * bw));
      var X = function (x) { return m.l + (x + R) / (2 * R) * pw; };
      var Y = function (y) { return m.t + ph * (1 - y / ymax); };

      ctx.font = '12px ' + font;
      ctx.fillStyle = fg; ctx.strokeStyle = 'rgba(128,128,128,.6)'; ctx.lineWidth = 1;

      var ys = s.ys;
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      for (var yv = 0; yv <= ymax + 1e-9; yv += ys) {
        ctx.globalAlpha = 0.15; ctx.beginPath(); ctx.moveTo(m.l, Y(yv)); ctx.lineTo(m.l + pw, Y(yv)); ctx.stroke();
        ctx.globalAlpha = 1; ctx.fillText(yv.toFixed(ys < 0.1 ? 2 : (ys < 1 ? 1 : 0)), m.l - 6, Y(yv));
      }
      var xs = heavy ? 2 : 1;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (var xv = -R; xv <= R + 1e-9; xv += xs) {
        ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.moveTo(X(xv), m.t + ph); ctx.lineTo(X(xv), m.t + ph + 4); ctx.stroke();
        ctx.globalAlpha = 1; ctx.fillText(String(xv), X(xv), m.t + ph + 6);
      }
      ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.moveTo(m.l, m.t + ph); ctx.lineTo(m.l + pw, m.t + ph); ctx.stroke(); ctx.globalAlpha = 1;

      ctx.fillText(heavy ? 'sample mean of the N values (clipped to \u00B110)'
                         : 'standardised sum  Z = (S \u2212 N\u03BC) / (\u03C3\u221AN)', m.l + pw / 2, h - 18);
      ctx.save(); ctx.translate(13, m.t + ph / 2); ctx.rotate(-Math.PI / 2);
      ctx.textBaseline = 'middle'; ctx.fillText('probability density', 0, 0); ctx.restore();

      ctx.fillStyle = 'rgba(59,110,165,.55)'; ctx.strokeStyle = 'rgba(40,80,130,.9)';
      for (var j = 0; j < NB; j++) {
        var x0 = X(-R + j * bw), x1 = X(-R + (j + 1) * bw), yt = Y(dens[j]);
        ctx.fillRect(x0, yt, x1 - x0, m.t + ph - yt);
        ctx.strokeRect(x0 + 0.5, yt + 0.5, x1 - x0 - 1, m.t + ph - yt - 1);
      }

      ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.beginPath();
      for (var k = 0; k <= 200; k++) {
        var xx = -R + 2 * R * k / 200;
        var yy = heavy ? 1 / (Math.PI * (1 + xx * xx)) : Math.exp(-xx * xx / 2) / SQ(2 * Math.PI);
        if (k === 0) ctx.moveTo(X(xx), Y(yy)); else ctx.lineTo(X(xx), Y(yy));
      }
      ctx.stroke(); ctx.setLineDash([]);

      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      var lx = m.l + pw - 150, ly = m.t + 10;
      ctx.fillStyle = 'rgba(59,110,165,.55)'; ctx.fillRect(lx, ly - 5, 14, 10);
      ctx.fillStyle = fg; ctx.fillText('simulation', lx + 20, ly);
      ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 2; ctx.setLineDash([5, 3]);
      ctx.beginPath(); ctx.moveTo(lx, ly + 18); ctx.lineTo(lx + 14, ly + 18); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = fg; ctx.fillText(heavy ? 'Lorentzian' : 'Gaussian', lx + 20, ly + 18);

      if (s.t === 0) {
        ctx.fillStyle = fg; ctx.globalAlpha = 0.7; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = '15px ' + font;
        ctx.fillText('Choose the settings, then press Run', m.l + pw / 2, m.t + ph / 2);
        ctx.globalAlpha = 1;
      }
      stats(tt);
    }

    function stats(tt) {
      var s = st;
      if (s.t === 0) {
        var ids = ['mean', 'var', 'skew', 'kurt', 'in', 'gap'];
        for (var u = 0; u < ids.length; u++) q('.s-' + ids[u] + '-v').textContent = '-';
        q('.clt-status').textContent = 'Not run yet.';
        return;
      }
      var m1 = s.s1 / tt, m2 = s.s2 / tt, m3 = s.s3 / tt, m4 = s.s4 / tt;
      var v = m2 - m1 * m1;
      var mu3 = m3 - 3 * m1 * m2 + 2 * m1 * m1 * m1;
      var mu4 = m4 - 4 * m1 * m3 + 6 * m1 * m1 * m2 - 3 * m1 * m1 * m1 * m1;
      var sk = mu3 / Math.pow(v, 1.5), ek = mu4 / (v * v) - 3;
      q('.s-mean-v').textContent = fmt(m1, 3);
      q('.s-var-v').textContent = v > 1e6 ? v.toExponential(1) : fmt(v, 3);
      q('.s-skew-v').textContent = Math.abs(sk) > 1e3 ? 'huge' : fmt(sk, 3);
      q('.s-kurt-v').textContent = Math.abs(ek) > 1e4 ? 'huge' : fmt(ek, 3);
      q('.s-in-v').textContent = fmt(s.in196 / tt, 3);
      var cdf = s.D.heavy ? cauchyCdf : Phi, bw = 2 * s.R / NB;
      var cum = s.under, gap = Math.abs(cum / tt - cdf(-s.R));
      for (var i = 0; i < NB; i++) {
        cum += s.counts[i];
        gap = Math.max(gap, Math.abs(cum / tt - cdf(-s.R + (i + 1) * bw)));
      }
      q('.s-gap-v').textContent = fmt(gap, 3);
      q('.clt-status').textContent = s.t.toLocaleString() + ' of ' + s.T.toLocaleString() +
        ' sums, each of N = ' + s.N + ' terms' + (s.t < s.T ? ' (running)' : '');
    }

    /* Changing a setting clears the plot; nothing runs until Run is pressed. */
    q('.c-dist').addEventListener('change', function () { setup(false); });
    q('.c-n').addEventListener('input', function () { setup(false); });
    q('.c-trials').addEventListener('change', function () { setup(false); });
    q('.c-speed').addEventListener('input', showSpeed);
    q('.c-run').addEventListener('click', function () { setup(true); });
    q('.c-reset').addEventListener('click', function () {
      q('.c-dist').value = 'uniform';
      q('.c-n').value = 1;
      q('.c-trials').value = '10000';
      q('.c-speed').value = 5;
      showSpeed();
      setup(false);
    });
    window.addEventListener('resize', function () { if (st && !raf) draw(); });
    showSpeed();
    setup(false);
  }

  var styled = false;
  function scan() {
    var roots = document.querySelectorAll('.clt-sim:not([data-clt-ready])');
    if (!roots.length) return;
    if (!styled) {
      var style = document.createElement('style');
      style.textContent = CSS;
      document.head.appendChild(style);
      styled = true;
    }
    for (var i = 0; i < roots.length; i++) {
      roots[i].setAttribute('data-clt-ready', '1');
      init(roots[i]);
    }
  }

  /* Wait for the page, then keep watching: the div may be added later
     (layout scripts, dynamic section loading). */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan);
  else scan();
  window.addEventListener('load', scan);
  if (window.MutationObserver) {
    var start = function () {
      new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
    };
    if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  }
})();
