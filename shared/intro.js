/* First-open 3D intro gatekeeper (Design 5 Minimal Luxury).
   - Uses localStorage 'mn-intro-seen-v2' so every visitor sees the 3D intro once.
   - Test override: ?intro=1 forces replay.
   - Lazy-loads Three.js r170 (via shared/intro-3d.js) ONLY when the intro will play.
   - Returning visitors & prefers-reduced-motion never download/execute Three.js or create a canvas.
   - Skip via Skip button, Escape key, or tap/click; failsafe auto-removes & releases WebGL context. */
(function () {
  'use strict';

  var STORAGE_KEY = 'mn-intro-seen-v2';
  var DURATION_MS = 4000;
  var FAILSAFE_MS = 4900;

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

  // Quick WebGL probe before creating overlay or importing Three.js
  var testCanvas = document.createElement('canvas');
  var glOk = false;
  try {
    var gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
    glOk = !!gl;
    if (gl && typeof gl.getExtension === 'function') {
      var ext = gl.getExtension('WEBGL_lose_context');
      if (ext) ext.loseContext();
    }
  } catch (e) {
    glOk = false;
  }
  if (!glOk) {
    safeSet(STORAGE_KEY, '1');
    return;
  }

  var overlay = document.createElement('div');
  overlay.id = 'mn-intro';
  overlay.className = 'mn-intro';
  overlay.setAttribute('aria-label', 'Intro animation');
  overlay.innerHTML = [
    '<canvas id="mn-intro-canvas" class="mn-intro-canvas" aria-hidden="true"></canvas>',
    '<div class="mn-intro-wordmark" aria-hidden="true">',
    '  <span class="mn-intro-name">It’s Muhammad <em>Nouman</em></span>',
    '</div>',
    '<button type="button" class="mn-intro-skip" id="mn-intro-skip" aria-label="Skip intro animation">Skip</button>'
  ].join('');
  document.body.appendChild(overlay);

  var finished = false;
  var controller = null;
  var timer = null;

  function cleanup() {
    if (finished) return;
    finished = true;
    safeSet(STORAGE_KEY, '1');
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    if (controller && typeof controller.dispose === 'function') {
      controller.dispose();
      controller = null;
    }
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('click', onTapSkip);
    if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
  }

  function onKey(e) {
    if (e.key === 'Escape') cleanup();
  }

  function onTapSkip(e) {
    if (!overlay.parentNode) return;
    if (e.target && e.target.id === 'mn-intro-skip') return;
    cleanup();
  }

  var skipBtn = document.getElementById('mn-intro-skip');
  if (skipBtn) skipBtn.addEventListener('click', cleanup);
  document.addEventListener('keydown', onKey);
  setTimeout(function () {
    if (!finished) document.addEventListener('click', onTapSkip);
  }, 200);
  timer = setTimeout(cleanup, FAILSAFE_MS);

  var canvas = document.getElementById('mn-intro-canvas');
  import('./intro-3d.js?v=20270102-7').then(function (mod) {
    if (finished) return;
    if (!mod || typeof mod.startHeroIntro !== 'function') {
      cleanup();
      return;
    }
    controller = mod.startHeroIntro(canvas, {
      durationMs: DURATION_MS,
      onComplete: cleanup
    });
    if (!controller) cleanup();
  }).catch(function () {
    cleanup();
  });
})();
