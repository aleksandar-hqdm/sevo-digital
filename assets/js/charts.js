/* SEvO data visualizations (Chart.js v4).
   Every chart is anonymized and labelled. Representative/modeled series are
   marked as such in the on-page note, never presented as audited fact. */
(function () {
  'use strict';
  if (typeof Chart === 'undefined') return;

  var C = {
    text: '#F4F6FB', muted: '#99A1B3', faint: 'rgba(255,255,255,0.06)',
    mint: '#34E5A4', mintSoft: 'rgba(52,229,164,0.18)',
    violet: '#8B7CFF', violetSoft: 'rgba(139,124,255,0.18)',
    amber: '#FFC861', rose: '#FF7A8A', grid: 'rgba(255,255,255,0.05)'
  };

  Chart.defaults.font.family = "'Inter', system-ui, sans-serif";
  Chart.defaults.font.size = 12;
  Chart.defaults.color = C.muted;
  Chart.defaults.plugins.legend.display = false;
  Chart.defaults.plugins.tooltip.backgroundColor = '#171A25';
  Chart.defaults.plugins.tooltip.borderColor = 'rgba(255,255,255,0.12)';
  Chart.defaults.plugins.tooltip.borderWidth = 1;
  Chart.defaults.plugins.tooltip.titleColor = C.text;
  Chart.defaults.plugins.tooltip.bodyColor = C.muted;
  Chart.defaults.plugins.tooltip.padding = 12;
  Chart.defaults.plugins.tooltip.cornerRadius = 10;
  Chart.defaults.plugins.tooltip.displayColors = false;
  Chart.defaults.maintainAspectRatio = false;

  function grad(ctx, area, c1, c2) {
    if (!area) return c1;
    var g = ctx.createLinearGradient(0, area.top, 0, area.bottom);
    g.addColorStop(0, c1); g.addColorStop(1, c2);
    return g;
  }
  var axis = function (extra) {
    return Object.assign({
      grid: { color: C.grid, drawBorder: false },
      border: { display: false },
      ticks: { color: C.muted, padding: 8 }
    }, extra || {});
  };

  /* ---- Chart factories, keyed by canvas id --------------------------- */
  var F = {};

  // Results: indexed organic sessions + leads, before/after engagement
  F['chart-results'] = function (cv) {
    var labels = ['Wk 1','Wk 3','Wk 5','Wk 7','Wk 9','Wk 11','Wk 13','Wk 15','Wk 17','Wk 19','Wk 21','Wk 24'];
    return new Chart(cv, {
      type: 'line',
      data: { labels: labels, datasets: [
        { label: 'Organic sessions', data: [100,94,82,79,96,128,150,171,188,206,221,234],
          borderColor: C.mint, borderWidth: 2.5, tension: 0.4, pointRadius: 0, pointHoverRadius: 5, pointHoverBackgroundColor: C.mint,
          fill: true, backgroundColor: function (c) { return grad(c.chart.ctx, c.chart.chartArea, 'rgba(52,229,164,0.22)', 'rgba(52,229,164,0)'); } },
        { label: 'Leads', data: [100,97,88,84,101,120,144,168,192,214,240,264],
          borderColor: C.violet, borderWidth: 2.5, tension: 0.4, pointRadius: 0, pointHoverRadius: 5, pointHoverBackgroundColor: C.violet,
          fill: false, borderDash: [] }
      ]},
      options: {
        interaction: { mode: 'index', intersect: false },
        scales: { x: axis({ grid: { display: false } }), y: axis({ suggestedMin: 60, ticks: { color: C.muted, callback: function (v) { return v; } } }) },
        plugins: { tooltip: { callbacks: { label: function (c) { return c.dataset.label + ': index ' + c.parsed.y; } } },
          annotationLine: true }
      },
      plugins: [engagedMarker(3)]
    });
  };

  // Recovery: algorithmic demotion then recovery (indexed visibility)
  F['chart-recovery'] = function (cv) {
    return new Chart(cv, {
      type: 'line',
      data: { labels: ['Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr'],
        datasets: [{ label: 'Search visibility', data: [100,103,101,62,58,60,74,92,118,141],
          borderColor: C.mint, borderWidth: 2.5, tension: 0.4, pointRadius: 0, pointHoverRadius: 5,
          fill: true, backgroundColor: function (c) { return grad(c.chart.ctx, c.chart.chartArea, 'rgba(52,229,164,0.20)', 'rgba(52,229,164,0)'); } }]},
      options: { scales: { x: axis({ grid: { display: false } }), y: axis({ suggestedMin: 40 }) },
        plugins: { tooltip: { callbacks: { label: function (c) { return 'Visibility index ' + c.parsed.y; } } } } },
      plugins: [engagedMarker(3, 'Core update hit'), engagedMarker(6, 'SEvO engaged', C.violet)]
    });
  };

  // Opportunity by market: PPC-equivalent value (modeled, representative)
  F['chart-opportunity'] = function (cv) {
    return new Chart(cv, {
      type: 'bar',
      data: { labels: ['Market A','Market B','Market C','Market D','Market E'],
        datasets: [
          { label: 'Captured today', data: [0.6,0.9,0.7,1.1,0.5], backgroundColor: 'rgba(255,255,255,0.10)', borderRadius: 6, stack: 's' },
          { label: 'Unclaimed opportunity', data: [1.2,1.9,2.4,4.1,1.5],
            backgroundColor: function (c) { return grad(c.chart.ctx, c.chart.chartArea, C.violet, 'rgba(52,229,164,0.85)'); }, borderRadius: 6, stack: 's' }
        ]},
      options: {
        scales: { x: axis({ grid: { display: false }, stacked: true }),
          y: axis({ stacked: true, ticks: { color: C.muted, callback: function (v) { return '$' + v + 'M'; } } }) },
        plugins: { tooltip: { callbacks: { label: function (c) { return c.dataset.label + ': $' + c.parsed.y.toFixed(1) + 'M PPC-equivalent / yr'; } } } }
      }
    });
  };

  // Revenue attribution by channel (representative, one engagement)
  F['chart-attribution'] = function (cv) {
    return new Chart(cv, {
      type: 'doughnut',
      data: { labels: ['Organic search','Direct','Paid','Social','Referral'],
        datasets: [{ data: [58,16,12,8,6], borderWidth: 0, hoverOffset: 8,
          backgroundColor: [C.mint, C.violet, 'rgba(255,200,97,0.85)', 'rgba(255,122,138,0.8)', 'rgba(255,255,255,0.16)'] }]},
      options: { cutout: '66%', plugins: { tooltip: { callbacks: { label: function (c) { return c.label + ': ' + c.parsed + '% of attributed revenue'; } } } } }
    });
  };

  // Ranking wins by service line (top-3 positions surfaced)
  F['chart-rankwins'] = function (cv) {
    return new Chart(cv, {
      type: 'bar',
      data: { labels: ['Flagship service','Service line 2','Service line 3','Service line 4','Service line 5'],
        datasets: [{ data: [47,21,14,9,5], borderRadius: 6,
          backgroundColor: function (c) { var i = c.dataIndex; return i === 0 ? grad(c.chart.ctx, c.chart.chartArea, C.mint, C.violet) : 'rgba(139,124,255,0.45)'; } }]},
      options: { indexAxis: 'y',
        scales: { x: axis({ ticks: { color: C.muted, precision: 0 } }), y: axis({ grid: { display: false } }) },
        plugins: { tooltip: { callbacks: { label: function (c) { return c.parsed.x + ' keyword cells ranking top-3'; } } } } }
    });
  };

  // Coverage radar: typical SEO vs SEvO
  F['chart-coverage'] = function (cv) {
    return new Chart(cv, {
      type: 'radar',
      data: { labels: ['Classic\nGoogle','AI Overviews\n& AI Mode','Maps &\nLocal','ChatGPT &\nPerplexity','Reddit &\ncommunities','YouTube\n& video'],
        datasets: [
          { label: 'Typical SEO agency', data: [82,24,55,18,12,30], borderColor: 'rgba(255,122,138,0.8)', backgroundColor: 'rgba(255,122,138,0.10)', borderWidth: 2, pointRadius: 0, pointHoverRadius: 4 },
          { label: 'SEvO', data: [90,86,92,84,76,80], borderColor: C.mint, backgroundColor: 'rgba(52,229,164,0.14)', borderWidth: 2, pointRadius: 0, pointHoverRadius: 4 }
        ]},
      options: { scales: { r: {
        angleLines: { color: 'rgba(255,255,255,0.07)' }, grid: { color: 'rgba(255,255,255,0.07)' },
        suggestedMin: 0, suggestedMax: 100, ticks: { display: false, stepSize: 25 },
        pointLabels: { color: C.muted, font: { size: 10.5 } } } },
        plugins: { tooltip: { callbacks: { label: function (c) { return c.dataset.label + ': ' + c.parsed.r + '/100 coverage'; } } } } }
    });
  };

  // Agency: capability coverage in-house vs with SEvO white-label
  F['chart-agency'] = function (cv) {
    return new Chart(cv, {
      type: 'bar',
      data: { labels: ['Classic SEO','Local / Maps','AI answer engines','Community (Reddit)','Video / YouTube','Revenue attribution'],
        datasets: [
          { label: 'Generalist in-house', data: [70,48,22,15,28,30], backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 5 },
          { label: 'With SEvO white-label', data: [92,90,86,78,80,88],
            backgroundColor: function (c) { return grad(c.chart.ctx, c.chart.chartArea, C.violet, C.mint); }, borderRadius: 5 }
        ]},
      options: { indexAxis: 'y', interaction: { mode: 'index', intersect: false },
        scales: { x: axis({ suggestedMax: 100, ticks: { color: C.muted, callback: function (v) { return v + '%'; } } }), y: axis({ grid: { display: false } }) },
        plugins: { tooltip: { callbacks: { label: function (c) { return c.dataset.label + ': ' + c.parsed.x + '% coverage'; } } } } }
    });
  };

  // Where discovery happens now (illustrative spread, not sourced stats)
  F['chart-surfaces'] = function (cv) {
    return new Chart(cv, {
      type: 'bar',
      data: { labels: ['Google\nclassic','Maps /\nlocal pack','AI Overviews\n/ AI Mode','ChatGPT /\nPerplexity','Reddit &\nforums','YouTube'],
        datasets: [{ data: [88,64,57,41,46,52], borderRadius: 7,
          backgroundColor: function (c) { return grad(c.chart.ctx, c.chart.chartArea, C.mint, C.violet); } }]},
      options: { scales: { x: axis({ grid: { display: false }, ticks: { color: C.muted, font: { size: 10 } } }),
        y: axis({ suggestedMax: 100, ticks: { display: false } }) },
        plugins: { tooltip: { callbacks: { title: function (i) { return (i[0].label || '').replace(/\n/g, ' '); }, label: function () { return 'Increasingly part of buyer research'; } } } } }
    });
  };

  // Mini sparklines for case-study preview cards
  function mini(cv, data, color) {
    return new Chart(cv, {
      type: 'line',
      data: { labels: data.map(function (_, i) { return i; }),
        datasets: [{ data: data, borderColor: color, borderWidth: 2, tension: 0.45, pointRadius: 0,
          fill: true, backgroundColor: function (c) { return grad(c.chart.ctx, c.chart.chartArea, color.replace('1)', '0.18)').replace('rgb', 'rgba').replace(')', ',0.18)'), 'rgba(0,0,0,0)'); } }]},
      options: { plugins: { tooltip: { enabled: false } }, scales: { x: { display: false }, y: { display: false } }, elements: { line: { capBezierPoints: true } } }
    });
  }
  F['mini-1'] = function (cv) { return mini(cv, [100,92,80,96,140,180,210,234], C.mint); };
  F['mini-2'] = function (cv) { return mini(cv, [12,16,18,30,38,44,47,47], C.violet); };
  F['mini-3'] = function (cv) { return mini(cv, [100,101,62,60,80,110,141], C.mint); };

  /* ---- "engaged" vertical marker plugin ------------------------------ */
  function engagedMarker(index, label, color) {
    color = color || C.violet;
    return {
      id: 'mk' + index + (label || ''),
      afterDraw: function (chart) {
        var x = chart.scales.x, y = chart.scales.y, ctx = chart.ctx;
        if (!x || !y) return;
        var px = x.getPixelForValue(index);
        ctx.save();
        ctx.strokeStyle = color; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(px, y.top); ctx.lineTo(px, y.bottom); ctx.stroke();
        if (label) {
          ctx.setLineDash([]); ctx.globalAlpha = 1; ctx.fillStyle = color;
          ctx.font = "600 10px 'Inter', sans-serif"; ctx.textAlign = px > chart.width * 0.6 ? 'right' : 'left';
          ctx.fillText(label, px + (px > chart.width * 0.6 ? -6 : 6), y.top + 12);
        }
        ctx.restore();
      }
    };
  }

  /* ---- Lazy init each chart when it scrolls into view ---------------- */
  var built = {};
  function build(cv) {
    var id = cv.id;
    if (built[id] || !F[id]) return;
    built[id] = true;
    try { F[id](cv); } catch (e) { /* fail silent on a single chart */ }
  }
  var canvases = document.querySelectorAll('canvas[id]');
  function buildAll() { canvases.forEach(build); }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { build(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.2, rootMargin: '0px 0px 80px 0px' });
    canvases.forEach(function (cv) { io.observe(cv); });
    // Some embedded/headless renderers expose IntersectionObserver but never
    // fire it. Probe once; if it is inert, build every chart up front.
    ioHealthCheck(function (ok) { if (!ok) buildAll(); });
  } else {
    buildAll();
  }

  function ioHealthCheck(cb) {
    try {
      var probe = document.createElement('div');
      probe.setAttribute('aria-hidden', 'true');
      probe.style.cssText = 'position:fixed;top:0;left:0;width:2px;height:2px;opacity:0;pointer-events:none';
      document.body.appendChild(probe);
      var done = false;
      var pio = new IntersectionObserver(function () {
        if (done) return; done = true; pio.disconnect(); probe.remove(); cb(true);
      });
      pio.observe(probe);
      setTimeout(function () {
        if (done) return; done = true;
        try { pio.disconnect(); probe.remove(); } catch (e) {}
        cb(false);
      }, 400);
    } catch (e) { cb(false); }
  }
})();
