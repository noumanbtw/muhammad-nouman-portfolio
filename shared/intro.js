/* First-open half-screen (top 50dvh) B&W radial web spider-drop intro (Design 5 Minimal Luxury).
   - Top 50dvh espresso-black (#1a1916) panel with crisp alabaster (#faf9f5) radial web + spider drop.
   - Bottom half of page stays visible, with faint continuing espresso/bronze radial web lines over it.
   - Zero external libraries; pure inline SVG + requestAnimationFrame (~1.5s).
   - Plays once per visitor via localStorage ('mn-intro-seen-v7'); ?intro=1 forces replay. */
(function () {
  'use strict';

  var STORAGE_KEY = 'mn-intro-seen-v7';
  var DURATION_MS = 1500;
  var FAILSAFE_MS = 2200;

  function safeGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function safeSet(key, val) {
    try { window.localStorage.setItem(key, val); } catch (e) {}
  }

  var reduced = false;
  try {
    reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (e) {}

  var forceReplay = false;
  try {
    forceReplay = new URLSearchParams(window.location.search).get('intro') === '1';
  } catch (e) {}

  if (reduced) {
    if (!forceReplay) safeSet(STORAGE_KEY, '1');
    return;
  }

  if (!forceReplay && safeGet(STORAGE_KEY) === '1') {
    return;
  }

  // Top 50dvh panel crisp white/alabaster radial web (viewBox 1200x450 = exact top half of 1200x900)
  var TOP_WEB_SVG = [
    '<svg viewBox="0 0 1200 450" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
    '  <g stroke="#faf9f5" stroke-linecap="round">',
    '    <line x1="600" y1="0" x2="600" y2="450" stroke-width="2.4" stroke-opacity="0.72"/>',
    '    <line x1="600" y1="0" x2="455" y2="450" stroke-width="2.2" stroke-opacity="0.62"/>',
    '    <line x1="600" y1="0" x2="745" y2="450" stroke-width="2.2" stroke-opacity="0.62"/>',
    '    <line x1="600" y1="0" x2="268" y2="450" stroke-width="2" stroke-opacity="0.54"/>',
    '    <line x1="600" y1="0" x2="932" y2="450" stroke-width="2" stroke-opacity="0.54"/>',
    '    <line x1="600" y1="0" x2="0" y2="360" stroke-width="1.8" stroke-opacity="0.46"/>',
    '    <line x1="600" y1="0" x2="1200" y2="360" stroke-width="1.8" stroke-opacity="0.46"/>',
    '    <line x1="600" y1="0" x2="0" y2="120" stroke-width="1.6" stroke-opacity="0.38"/>',
    '    <line x1="600" y1="0" x2="1200" y2="120" stroke-width="1.6" stroke-opacity="0.38"/>',
    '    <path d="M440 32 Q520 74 600 64 Q680 74 760 32" stroke-width="2.0" stroke-opacity="0.62"/>',
    '    <path d="M310 62 Q455 154 600 138 Q745 154 890 62" stroke-width="2.1" stroke-opacity="0.58"/>',
    '    <path d="M160 110 Q380 256 600 232 Q820 256 1040 110" stroke-width="2.2" stroke-opacity="0.54"/>',
    '    <path d="M20 190 Q310 388 600 356 Q890 388 1180 190" stroke-width="2.2" stroke-opacity="0.48"/>',
    '  </g>',
    '</svg>'
  ].join('');

  // Full-viewport faint espresso/bronze continuation web extending through the lower half (450..900)
  var LOWER_WEB_SVG = [
    '<svg viewBox="0 0 1200 900" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
    '  <g stroke="#3b3022" stroke-linecap="round">',
    '    <line x1="600" y1="450" x2="600" y2="900" stroke-width="2.0" stroke-opacity="0.22"/>',
    '    <line x1="455" y1="450" x2="310" y2="900" stroke-width="1.8" stroke-opacity="0.20"/>',
    '    <line x1="745" y1="450" x2="890" y2="900" stroke-width="1.8" stroke-opacity="0.20"/>',
    '    <line x1="268" y1="450" x2="0" y2="812" stroke-width="1.8" stroke-opacity="0.18"/>',
    '    <line x1="932" y1="450" x2="1200" y2="812" stroke-width="1.8" stroke-opacity="0.18"/>',
    '    <path d="M0 390 Q300 580 600 544 Q900 580 1200 390" stroke-width="1.9" stroke-opacity="0.20"/>',
    '    <path d="M0 530 Q300 740 600 698 Q900 740 1200 530" stroke-width="1.8" stroke-opacity="0.16"/>',
    '    <path d="M60 720 Q330 880 600 842 Q870 880 1140 720" stroke-width="1.6" stroke-opacity="0.12"/>',
    '  </g>',
    '</svg>'
  ].join('');

  var SPIDER_SVG = [
    '<svg viewBox="0 0 160 180" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Original geometric white spider dropping on a web strand">',
    '  <g stroke="#faf9f5" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round">',
    '    <path d="M68 62 L44 36 L52 14"/><path d="M92 62 L116 36 L108 14"/>',
    '    <path d="M64 74 L30 62 L16 42"/><path d="M96 74 L130 62 L144 42"/>',
    '    <path d="M64 88 L32 104 L26 142"/><path d="M96 88 L128 104 L134 142"/>',
    '    <path d="M70 98 L50 128 L54 166"/><path d="M90 98 L110 128 L106 166"/>',
    '  </g>',
    '  <ellipse cx="80" cy="64" rx="18" ry="22" fill="#faf9f5" stroke="#1a1916" stroke-width="2.4"/>',
    '  <circle cx="80" cy="94" r="13" fill="#faf9f5" stroke="#1a1916" stroke-width="2.4"/>',
    '  <path d="M80 54 L85 64 L80 74 L75 64 Z" fill="#1a1916"/>',
    '</svg>'
  ].join('');

  var overlay = document.createElement('div');
  overlay.id = 'mn-intro';
  overlay.className = 'mn-intro';
  overlay.setAttribute('aria-label', 'Intro animation');
  overlay.innerHTML = [
    '<div class="mn-intro-lower-web" id="mn-intro-lower-web">' + LOWER_WEB_SVG + '</div>',
    '<div class="mn-intro-panel" id="mn-intro-panel">',
    '  <div class="mn-intro-radial" id="mn-intro-radial">' + TOP_WEB_SVG + '</div>',
    '  <svg class="mn-intro-strand" aria-hidden="true">',
    '    <line id="mn-web-strand" stroke="#faf9f5" stroke-width="2.2" stroke-linecap="round"/>',
    '    <circle id="mn-web-dot" r="3" fill="#9a7a50"/>',
    '  </svg>',
    '  <div class="mn-intro-spider" id="mn-intro-spider">' + SPIDER_SVG + '</div>',
    '  <div class="mn-intro-wordmark" aria-hidden="true">',
    '    <span class="mn-intro-name">It’s Muhammad <em>Nouman</em></span>',
    '  </div>',
    '  <button type="button" class="mn-intro-skip" id="mn-intro-skip" aria-label="Skip intro animation">Skip</button>',
    '</div>'
  ].join('');

  document.body.appendChild(overlay);

  var panelEl = document.getElementById('mn-intro-panel');
  var lowerWebEl = document.getElementById('mn-intro-lower-web');
  var radialEl = document.getElementById('mn-intro-radial');
  var spiderEl = document.getElementById('mn-intro-spider');
  var strandEl = document.getElementById('mn-web-strand');
  var dotEl = document.getElementById('mn-web-dot');

  var finished = false;
  var rafId = 0;
  var failsafe = null;
  var paused = document.hidden;
  var startTime = performance.now();
  var pauseStartedAt = 0;

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function renderFrame(p) {
    var t = clamp01(p);
    var ms = t * DURATION_MS;
    var vw = Math.max(320, window.innerWidth);
    var panelH = panelEl.offsetHeight || Math.round(window.innerHeight * 0.5);

    var radIn = easeOutCubic(clamp01(ms / 350));
    var fadeOut = ms > 1260 ? 1 - clamp01((ms - 1260) / 240) : 1;
    var scaleWeb = lerp(0.9, 1.03, easeOutCubic(clamp01(ms / 900))).toFixed(3);

    radialEl.style.opacity = (radIn * fadeOut).toFixed(3);
    radialEl.style.transform = 'scale(' + scaleWeb + ')';
    lowerWebEl.style.opacity = (radIn * fadeOut).toFixed(3);
    lowerWebEl.style.transform = 'scale(' + scaleWeb + ')';

    var dropRaw = clamp01((ms - 150) / 600);
    var dropEase = easeOutCubic(dropRaw);
    var settleT = clamp01((ms - 750) / 220);
    var bounce = (ms >= 750 && ms <= 970) ? Math.sin(settleT * Math.PI) * 5 : 0;

    var spW = spiderEl.offsetWidth || (vw <= 640 ? 62 : 82);
    var spH = spW * (180 / 160);
    var sx = vw * 0.5 - spW * 0.5;
    var targetY = vw <= 640 ? panelH * 0.24 : panelH * 0.28;
    var sy = lerp(-spH * 0.65, targetY, dropEase) + bounce;
    var scale = lerp(0.84, 1.0, dropEase);

    spiderEl.style.opacity = (clamp01((ms - 120) / 140) * fadeOut).toFixed(3);
    spiderEl.style.transform = 'translate3d(' + sx.toFixed(1) + 'px, ' + sy.toFixed(1) + 'px, 0) scale(' + scale.toFixed(3) + ')';

    var attachX = vw * 0.5;
    var attachY = sy + spH * 0.28;
    strandEl.setAttribute('x1', attachX.toFixed(1));
    strandEl.setAttribute('y1', attachY.toFixed(1));
    strandEl.setAttribute('x2', attachX.toFixed(1));
    strandEl.setAttribute('y2', '-4');
    strandEl.setAttribute('stroke-opacity', (0.92 * fadeOut).toFixed(2));

    dotEl.setAttribute('cx', attachX.toFixed(1));
    dotEl.setAttribute('cy', attachY.toFixed(1));
    dotEl.setAttribute('fill-opacity', (0.95 * fadeOut).toFixed(2));
  }

  function finish(immediate) {
    if (finished) return;
    finished = true;
    safeSet(STORAGE_KEY, '1');
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (failsafe) {
      clearTimeout(failsafe);
      failsafe = null;
    }
    window.removeEventListener('keydown', onKeyDown);
    document.removeEventListener('visibilitychange', onVisibility);

    if (immediate) {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      return;
    }
    overlay.classList.add('is-fading');
    setTimeout(function () {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    }, 260);
  }

  function tick(now) {
    if (finished) return;
    if (paused) {
      rafId = requestAnimationFrame(tick);
      return;
    }
    var elapsed = now - startTime;
    var p = Math.min(1, elapsed / DURATION_MS);
    renderFrame(p);

    if (p >= 1) {
      finish(false);
    } else {
      rafId = requestAnimationFrame(tick);
    }
  }

  function onVisibility() {
    if (document.hidden) {
      paused = true;
      pauseStartedAt = performance.now();
    } else if (paused) {
      paused = false;
      if (pauseStartedAt) {
        startTime += performance.now() - pauseStartedAt;
        pauseStartedAt = 0;
      }
    }
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') finish(true);
  }

  panelEl.addEventListener('pointerdown', function (e) {
    if (e.target && e.target.id === 'mn-intro-skip') return;
    finish(false);
  }, { passive: true });

  var skipBtn = document.getElementById('mn-intro-skip');
  if (skipBtn) {
    skipBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      finish(true);
    });
  }

  window.addEventListener('keydown', onKeyDown);
  document.addEventListener('visibilitychange', onVisibility);

  failsafe = setTimeout(function () {
    finish(true);
  }, FAILSAFE_MS);

  renderFrame(0);
  rafId = requestAnimationFrame(tick);
})();
