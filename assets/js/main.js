/* SEvO interactions: nav, mobile drawer, scroll reveal, counters */
(function () {
  'use strict';

  // Sticky nav state
  var nav = document.querySelector('.nav');
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Mobile drawer
  var toggle = document.querySelector('.nav__toggle');
  var drawer = document.querySelector('.drawer');
  if (toggle && drawer) {
    var setOpen = function (open) {
      drawer.classList.toggle('is-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    };
    toggle.addEventListener('click', function () { setOpen(true); });
    drawer.addEventListener('click', function (e) {
      if (e.target.matches('.drawer__scrim, .drawer__close, .drawer__panel a')) setOpen(false);
    });
  }

  // Scroll reveal
  var reveals = document.querySelectorAll('.reveal');
  var revealAll = function () { reveals.forEach(function (el) { el.classList.add('is-in'); }); };
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    revealAll();
  }

  // Animated counters
  var counters = document.querySelectorAll('[data-count]');
  var animate = function (el) {
    if (el.dataset.counted) return;
    el.dataset.counted = '1';
    var target = parseFloat(el.getAttribute('data-count'));
    var dec = (target % 1 !== 0) ? 1 : 0;
    var prefix = el.getAttribute('data-prefix') || '';
    var suffix = el.getAttribute('data-suffix') || '';
    var dur = 1400, start = null;
    var step = function (ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = target * eased;
      el.textContent = prefix + val.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  var countAll = function () { counters.forEach(animate); };
  if ('IntersectionObserver' in window && counters.length) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animate(en.target); co.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { co.observe(el); });
  } else {
    countAll();
  }

  // Some embedded/headless renderers expose IntersectionObserver but never fire
  // it. Probe once; if it is inert, reveal everything and run the counters so
  // content is never stuck hidden.
  if ('IntersectionObserver' in window) {
    try {
      var probe = document.createElement('div');
      probe.setAttribute('aria-hidden', 'true');
      probe.style.cssText = 'position:fixed;top:0;left:0;width:2px;height:2px;opacity:0;pointer-events:none';
      document.body.appendChild(probe);
      var settled = false;
      var pio = new IntersectionObserver(function () {
        if (settled) return; settled = true; pio.disconnect(); probe.remove();
      });
      pio.observe(probe);
      setTimeout(function () {
        if (settled) return; settled = true;
        try { pio.disconnect(); probe.remove(); } catch (e) {}
        revealAll(); countAll();
      }, 400);
    } catch (e) { revealAll(); countAll(); }
  }

  // Active nav link by pathname
  var path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__links a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === path || (path === 'index.html' && href === 'index.html')) a.classList.add('is-active');
  });

  // Current year
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
