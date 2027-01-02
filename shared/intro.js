/* First-open intro animation (Design 5 Minimal Luxury).
   Original minimalist 2D inline SVG character (cap + mask/hoodie) on a thin thread.
   - Plays once per visitor via localStorage ('mn-intro-seen-v1').
   - Test override: ?intro=1 forces replay.
   - Non-blocking (overlay pointer-events: none except Skip button), zero scroll lock.
   - Dismiss via Skip button, Escape key, or tap/click anywhere; failsafe auto-removes.
   - Respects prefers-reduced-motion (no animation, immediate content). */
(function () {
  'use strict';

  var STORAGE_KEY = 'mn-intro-seen-v1';
  var FAILSAFE_MS = 3900;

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

  var overlay = document.createElement('div');
  overlay.id = 'mn-intro';
  overlay.className = 'mn-intro';
  overlay.setAttribute('aria-label', 'Intro animation');
  overlay.innerHTML = [
    '<div class="mn-intro-stage" aria-hidden="true">',
    '  <div class="mn-intro-mover" id="mn-intro-mover">',
    '    <div class="mn-intro-pendulum">',
    '      <span class="mn-intro-web"></span>',
    '      <svg class="mn-intro-char" viewBox="0 0 120 142" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stylized character swinging on a thread">',
    '        <!-- Extended hand holding thread -->',
    '        <path d="M60 4 L60 22" stroke="#9a7a50" stroke-width="2.5" stroke-linecap="round"/>',
    '        <path d="M56 36 C55 24, 57 18, 60 15 C63 18, 65 24, 64 36" fill="#1a1916"/>',
    '        <circle cx="60" cy="14" r="4.5" fill="#9a7a50"/>',
    '        <!-- Hoodie torso -->',
    '        <path d="M40 54 C40 44, 49 38, 60 38 C71 38, 80 44, 80 54 L84 86 C84 90, 80 93, 75 93 L45 93 C40 93, 36 90, 36 86 Z" fill="#1a1916"/>',
    '        <!-- Hoodie chest accent band & drawcords -->',
    '        <path d="M44 63 Q60 69 76 63" stroke="#9a7a50" stroke-width="2" stroke-linecap="round"/>',
    '        <path d="M54 54 L53 68 M66 54 L67 68" stroke="#faf9f5" stroke-width="1.6" stroke-linecap="round" opacity="0.85"/>',
    '        <!-- Trailing arm -->',
    '        <path d="M40 56 C30 61, 22 68, 18 76" stroke="#1a1916" stroke-width="9" stroke-linecap="round"/>',
    '        <circle cx="17" cy="78" r="4.2" fill="#9a7a50"/>',
    '        <!-- Legs (sway separately) -->',
    '        <g class="mn-intro-legs">',
    '          <path d="M50 90 C46 106, 40 116, 33 125" stroke="#1a1916" stroke-width="10" stroke-linecap="round"/>',
    '          <path d="M70 90 C75 104, 83 112, 91 118" stroke="#1a1916" stroke-width="10" stroke-linecap="round"/>',
    '          <ellipse cx="30" cy="127" rx="8" ry="4.2" transform="rotate(-16 30 127)" fill="#9a7a50"/>',
    '          <ellipse cx="94" cy="120" rx="8" ry="4.2" transform="rotate(24 94 120)" fill="#9a7a50"/>',
    '        </g>',
    '        <!-- Hood collar & masked head -->',
    '        <ellipse cx="60" cy="39" rx="19" ry="18" fill="#2b2823"/>',
    '        <circle cx="60" cy="40" r="14.5" fill="#1a1916"/>',
    '        <!-- Minimal geometric eye visor (original style) -->',
    '        <path d="M48 39 C51 35, 56 35, 58 39 C55 42, 51 42, 48 39 Z" fill="#faf9f5"/>',
    '        <path d="M72 39 C69 35, 64 35, 62 39 C65 42, 69 42, 72 39 Z" fill="#faf9f5"/>',
    '        <!-- Tilted bronze cap & brim -->',
    '        <path d="M44 33 C45 20, 75 19, 76 32 Z" fill="#9a7a50"/>',
    '        <path d="M44 32 L78 29 C84 28.5, 88 30.5, 86 33 L44 35 Z" fill="#c1a277"/>',
    '        <circle cx="60" cy="21" r="2.2" fill="#faf9f5"/>',
    '      </svg>',
    '    </div>',
    '  </div>',
    '</div>',
    '<div class="mn-intro-wordmark" aria-hidden="true">',
    '  <span class="mn-intro-name">It’s Muhammad <em>Nouman</em></span>',
    '</div>',
    '<button type="button" class="mn-intro-skip" id="mn-intro-skip" aria-label="Skip intro animation">Skip</button>'
  ].join('');

  document.body.appendChild(overlay);

  var finished = false;
  var timer = null;

  function cleanup() {
    if (finished) return;
    finished = true;
    safeSet(STORAGE_KEY, '1');
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('click', onTapSkip);
    document.removeEventListener('visibilitychange', onVis);
    if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
  }

  function onKey(e) {
    if (e.key === 'Escape') cleanup();
  }

  function onTapSkip(e) {
    if (!overlay.parentNode) return;
    // Any click/tap skips cleanly on first open
    if (e.target && e.target.id === 'mn-intro-skip') return;
    cleanup();
  }

  function onVis() {
    overlay.classList.toggle('is-paused', document.hidden);
  }

  var skipBtn = document.getElementById('mn-intro-skip');
  if (skipBtn) skipBtn.addEventListener('click', cleanup);
  overlay.addEventListener('animationend', function (e) {
    if (e.target === overlay && e.animationName === 'mnIntroFadeOut') cleanup();
  });
  document.addEventListener('keydown', onKey);
  // Delay document tap-to-skip slightly so any synthetic focus click doesn't cancel at t=0
  setTimeout(function () {
    if (!finished) document.addEventListener('click', onTapSkip);
  }, 180);
  document.addEventListener('visibilitychange', onVis);
  timer = setTimeout(cleanup, FAILSAFE_MS);
})();
