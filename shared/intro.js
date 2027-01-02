/* First-open original athletic vector spider-hero intro (Design 5 Minimal Luxury).
   - Detailed custom inline SVG illustration (~7.5-head athletic crouch/swing pose,
     muscle cel-shading, crimson/indigo web-pattern suit, sharp eye lenses, bronze chest mark).
   - Zero external assets or heavy libraries; pure rAF transform + SVG web-line tracking.
   - Plays once per visitor via localStorage ('mn-intro-seen-v3'); ?intro=1 forces replay.
   - Skippable via Skip button, Escape key, or tap/click; respects prefers-reduced-motion. */
(function () {
  'use strict';

  var STORAGE_KEY = 'mn-intro-seen-v3';
  var DURATION_MS = 3550;
  var FAILSAFE_MS = 4400;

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

  // Detailed athletic ~7.5-head original character in a dynamic crouched aerial swing
  var HERO_SVG = [
    '<svg viewBox="0 0 360 400" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Original athletic hero swinging across the screen">',
    '  <defs>',
    '    <linearGradient id="mnRedGrad" x1="0.15" y1="0.05" x2="0.85" y2="0.95">',
    '      <stop offset="0%" stop-color="#dc2830"/>',
    '      <stop offset="52%" stop-color="#b81820"/>',
    '      <stop offset="100%" stop-color="#750c12"/>',
    '    </linearGradient>',
    '    <linearGradient id="mnBlueGrad" x1="0.1" y1="0.1" x2="0.9" y2="0.9">',
    '      <stop offset="0%" stop-color="#234894"/>',
    '      <stop offset="55%" stop-color="#173168"/>',
    '      <stop offset="100%" stop-color="#0c1a3c"/>',
    '    </linearGradient>',
    '    <linearGradient id="mnBronzeGrad" x1="0" y1="0" x2="1" y2="1">',
    '      <stop offset="0%" stop-color="#e3c38f"/>',
    '      <stop offset="55%" stop-color="#b58d52"/>',
    '      <stop offset="100%" stop-color="#7d5d30"/>',
    '    </linearGradient>',
    '    <linearGradient id="mnEyeShade" x1="0" y1="0" x2="0" y2="1">',
    '      <stop offset="0%" stop-color="#ffffff"/>',
    '      <stop offset="100%" stop-color="#e7e3da"/>',
    '    </linearGradient>',
    '    <clipPath id="mnHeadClip">',
    '      <path d="M180 76 C198 76, 211 91, 210 112 C209 128, 198 142, 185 144 C172 142, 161 129, 159 112 C158 91, 166 76, 180 76 Z"/>',
    '    </clipPath>',
    '    <clipPath id="mnTorsoClip">',
    '      <path d="M153 142 C168 134, 206 135, 224 148 C232 162, 227 188, 210 202 C192 214, 168 214, 156 198 C144 182, 142 154, 153 142 Z"/>',
    '    </clipPath>',
    '  </defs>',

    '  <!-- TRAILING LEG (swept back dynamically) -->',
    '  <g>',
    '    <path d="M164 212 C142 230, 122 260, 114 292 L134 296 C142 270, 158 248, 178 228 Z" fill="url(#mnBlueGrad)" stroke="#141210" stroke-width="2.4" stroke-linejoin="round"/>',
    '    <path d="M114 292 C102 316, 86 334, 68 348 L79 360 C102 344, 122 324, 134 296 Z" fill="url(#mnRedGrad)" stroke="#141210" stroke-width="2.4" stroke-linejoin="round"/>',
    '    <!-- Boot web lines & sole highlight -->',
    '    <path d="M108 308 L126 314 M94 326 L112 332 M78 342 L94 348" stroke="#220d0e" stroke-width="1.4" opacity="0.7"/>',
    '    <path d="M68 348 L60 356 L79 360 Z" fill="#8b1016" stroke="#141210" stroke-width="2"/>',
    '  </g>',

    '  <!-- OVERHEAD GRIP ARM (reaching up to grip web line 1) -->',
    '  <g>',
    '    <!-- Deltoid + Bicep -->',
    '    <path d="M160 144 C144 134, 138 112, 142 90 L158 84 C162 104, 168 122, 178 134 Z" fill="url(#mnRedGrad)" stroke="#141210" stroke-width="2.4" stroke-linejoin="round"/>',
    '    <!-- Blue inner forearm transition + red gauntlet -->',
    '    <path d="M142 90 C138 72, 142 54, 149 34 L163 38 C159 56, 158 70, 158 84 Z" fill="url(#mnBlueGrad)" stroke="#141210" stroke-width="2.4" stroke-linejoin="round"/>',
    '    <path d="M146 56 L150 32 L164 36 L160 60 Z" fill="url(#mnRedGrad)" stroke="#141210" stroke-width="2.2" stroke-linejoin="round"/>',
    '    <!-- Gripping hand -->',
    '    <path d="M149 32 C148 20, 156 14, 163 18 C168 22, 167 32, 162 36 Z" fill="url(#mnRedGrad)" stroke="#141210" stroke-width="2.2"/>',
    '    <path d="M150 44 L162 46 M148 52 L160 54" stroke="#220d0e" stroke-width="1.3" opacity="0.68"/>',
    '  </g>',

    '  <!-- PELVIS & NARROW WAIST (indigo) -->',
    '  <path d="M156 196 C174 206, 198 206, 212 194 L218 228 C202 242, 172 242, 156 226 Z" fill="url(#mnBlueGrad)" stroke="#141210" stroke-width="2.5" stroke-linejoin="round"/>',
    '  <!-- Crimson waist chevron -->',
    '  <path d="M160 198 Q184 214 210 196" stroke="#c41e26" stroke-width="5" stroke-linecap="round"/>',
    '  <path d="M160 198 Q184 214 210 196" stroke="#141210" stroke-width="1.4" fill="none"/>',

    '  <!-- LEAD CROUCHED LEG (bent knee tucked dynamically) -->',
    '  <g>',
    '    <!-- Sculpted quad -->',
    '    <path d="M192 222 C216 218, 240 230, 246 254 L222 268 C210 250, 194 242, 180 236 Z" fill="url(#mnBlueGrad)" stroke="#141210" stroke-width="2.5" stroke-linejoin="round"/>',
    '    <!-- Quad muscle shading -->',
    '    <path d="M204 230 C220 232, 232 242, 238 254" stroke="#3662ba" stroke-width="2.2" stroke-linecap="round" opacity="0.55"/>',
    '    <!-- Shin + red athletic boot -->',
    '    <path d="M246 254 C244 276, 232 294, 214 314 L198 302 C212 284, 218 272, 222 264 Z" fill="url(#mnBlueGrad)" stroke="#141210" stroke-width="2.4" stroke-linejoin="round"/>',
    '    <path d="M226 284 C218 302, 206 318, 192 332 L214 342 C228 326, 238 304, 242 286 Z" fill="url(#mnRedGrad)" stroke="#141210" stroke-width="2.4" stroke-linejoin="round"/>',
    '    <path d="M192 332 L182 346 L212 344 L214 342 Z" fill="#9a131a" stroke="#141210" stroke-width="2.2" stroke-linejoin="round"/>',
    '    <path d="M214 300 L232 306 M204 316 L222 322" stroke="#220d0e" stroke-width="1.4" opacity="0.7"/>',
    '  </g>',

    '  <!-- SCULPTED CHEST & SHOULDERS (tapered V-torso) -->',
    '  <g>',
    '    <path d="M153 142 C168 134, 206 135, 224 148 C232 162, 227 188, 210 202 C192 214, 168 214, 156 198 C144 182, 142 154, 153 142 Z" fill="url(#mnRedGrad)" stroke="#141210" stroke-width="2.6" stroke-linejoin="round"/>',
    '    <!-- Detailed torso web pattern clipped cleanly -->',
    '    <g clip-path="url(#mnTorsoClip)" stroke="#240b0d" stroke-width="1.35" opacity="0.72">',
    '      <path d="M188 135 L184 214 M170 136 L166 210 M208 138 L202 210 M152 146 L154 198 M224 150 L214 202"/>',
    '      <path d="M142 156 Q186 164 232 156 M142 174 Q186 184 230 174 M148 192 Q186 202 220 192"/>',
    '    </g>',
    '    <!-- Pectoral & oblique muscle shading -->',
    '    <path d="M160 162 C172 172, 186 172, 192 162 C198 172, 212 172, 220 160" stroke="#5e0a0e" stroke-width="2" stroke-linecap="round" opacity="0.6"/>',
    '    <!-- Warm bronze rim highlight on shoulder/chest edge -->',
    '    <path d="M158 142 C176 136, 204 137, 220 147" stroke="#f0d7b1" stroke-width="2.2" stroke-linecap="round" opacity="0.65"/>',
    '    <!-- Original bronze geometric diamond-star emblem -->',
    '    <path d="M189 156 L195 168 L189 182 L183 168 Z" fill="url(#mnBronzeGrad)" stroke="#141210" stroke-width="1.4"/>',
    '    <path d="M178 164 L189 168 L200 164 M179 174 L189 170 L199 174" stroke="url(#mnBronzeGrad)" stroke-width="2" stroke-linecap="round"/>',
    '  </g>',

    '  <!-- LEAD SHOOTING ARM (extended forward shooting web line 2) -->',
    '  <g>',
    '    <path d="M214 148 C234 144, 254 150, 268 162 L258 178 C242 170, 226 168, 210 166 Z" fill="url(#mnRedGrad)" stroke="#141210" stroke-width="2.5" stroke-linejoin="round"/>',
    '    <path d="M268 162 C286 160, 304 158, 322 154 L320 170 C302 174, 282 176, 258 178 Z" fill="url(#mnBlueGrad)" stroke="#141210" stroke-width="2.4" stroke-linejoin="round"/>',
    '    <!-- Red gauntlet cuff + web-shoot hand (2 fingers extended) -->',
    '    <path d="M292 159 L322 154 L320 170 L290 174 Z" fill="url(#mnRedGrad)" stroke="#141210" stroke-width="2.2" stroke-linejoin="round"/>',
    '    <path d="M321 154 L344 146 L346 153 L328 160 L345 162 L344 168 L320 170 Z" fill="url(#mnRedGrad)" stroke="#141210" stroke-width="2.1" stroke-linejoin="round"/>',
    '    <path d="M300 158 L299 173 M311 156 L310 171" stroke="#220d0e" stroke-width="1.35" opacity="0.68"/>',
    '  </g>',

    '  <!-- NECK & SCULPTED HEAD WITH JAW/CHIN + SHARP WHITE EYE LENSES -->',
    '  <g>',
    '    <path d="M174 134 L176 146 L194 146 L194 132 Z" fill="url(#mnRedGrad)" stroke="#141210" stroke-width="2"/>',
    '    <path d="M180 76 C198 76, 211 91, 210 112 C209 128, 198 142, 185 144 C172 142, 161 129, 159 112 C158 91, 166 76, 180 76 Z" fill="url(#mnRedGrad)" stroke="#141210" stroke-width="2.6" stroke-linejoin="round"/>',
    '    <!-- Radial + concentric mask web pattern -->',
    '    <g clip-path="url(#mnHeadClip)" stroke="#220b0d" stroke-width="1.2" opacity="0.72">',
    '      <path d="M188 110 L180 74 M188 110 L199 78 M188 110 L212 96 M188 110 L212 118 M188 110 L200 140 M188 110 L185 146 M188 110 L166 136 M188 110 L156 114 M188 110 L160 90"/>',
    '      <ellipse cx="188" cy="110" rx="14" ry="16" fill="none"/>',
    '      <ellipse cx="188" cy="110" rx="25" ry="29" fill="none"/>',
    '      <ellipse cx="188" cy="110" rx="37" ry="42" fill="none"/>',
    '    </g>',
    '    <!-- Crown rim highlight -->',
    '    <path d="M167 84 C174 78, 188 77, 197 82" stroke="#f0d7b1" stroke-width="2" stroke-linecap="round" opacity="0.65"/>',
    '    <!-- Expressive sharp swept white eye lenses with thick dark frames -->',
    '    <path d="M170 100 C176 96, 183 102, 184 111 C179 113, 171 109, 170 100 Z" fill="url(#mnEyeShade)" stroke="#141210" stroke-width="3.2" stroke-linejoin="round"/>',
    '    <path d="M206 98 C199 95, 191 102, 191 111 C197 113, 205 108, 206 98 Z" fill="url(#mnEyeShade)" stroke="#141210" stroke-width="3.2" stroke-linejoin="round"/>',
    '  </g>',
    '</svg>'
  ].join('');

  var overlay = document.createElement('div');
  overlay.id = 'mn-intro';
  overlay.className = 'mn-intro';
  overlay.setAttribute('aria-label', 'Intro animation');
  overlay.innerHTML = [
    '<svg class="mn-intro-webs" id="mn-intro-webs" aria-hidden="true">',
    '  <line id="mn-web-1" stroke="#3b3022" stroke-width="2.2" stroke-linecap="round"/>',
    '  <line id="mn-web-2" stroke="#7c613d" stroke-width="2.0" stroke-linecap="round"/>',
    '  <circle id="mn-dot-1" r="4" fill="#9a7a50"/>',
    '  <circle id="mn-dot-2" r="4" fill="#9a7a50"/>',
    '</svg>',
    '<div class="mn-intro-hero" id="mn-intro-hero">' + HERO_SVG + '</div>',
    '<div class="mn-intro-wordmark" aria-hidden="true">',
    '  <span class="mn-intro-name">It’s Muhammad <em>Nouman</em></span>',
    '</div>',
    '<button type="button" class="mn-intro-skip" id="mn-intro-skip" aria-label="Skip intro animation">Skip</button>'
  ].join('');

  document.body.appendChild(overlay);

  var heroEl = document.getElementById('mn-intro-hero');
  var web1 = document.getElementById('mn-web-1');
  var web2 = document.getElementById('mn-web-2');
  var dot1 = document.getElementById('mn-dot-1');
  var dot2 = document.getElementById('mn-dot-2');

  var finished = false;
  var rafId = 0;
  var failsafe = null;
  var paused = document.hidden;
  var startTime = performance.now();
  var pauseStartedAt = 0;

  function easeInOutSine(t) {
    return -(Math.cos(Math.PI * t) - 1) / 2;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(edge0, edge1, x) {
    var t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  function renderFrame(p) {
    var clamped = Math.max(0, Math.min(1, p));
    var vw = Math.max(320, window.innerWidth);
    var vh = Math.max(480, window.innerHeight);
    var heroW = heroEl.offsetWidth || (vw <= 640 ? 196 : 270);
    var heroH = heroW * (400 / 360);

    var travel = easeInOutSine(clamped);
    // Sweep cleanly across the screen from left entry to right exit
    var x = lerp(-heroW * 0.72, vw + heroW * 0.14, travel);
    var arc = Math.pow((clamped - 0.48) * 2.02, 2);
    var baseTop = vw <= 640 ? vh * 0.27 : vh * 0.22;
    var y = baseTop - (1 - arc) * (vh * 0.03) + arc * (vh * 0.16);

    var tilt = lerp(-17, 15, travel);
    var scale = 0.92 + Math.sin(clamped * Math.PI) * 0.16;

    heroEl.style.transform = 'translate3d(' + x.toFixed(1) + 'px, ' + y.toFixed(1) + 'px, 0) rotate(' + tilt.toFixed(2) + 'deg) scale(' + scale.toFixed(3) + ')';

    // Approximate transformed hand coordinates in viewport pixels for exact web lock
    var rad = tilt * (Math.PI / 180);
    var cos = Math.cos(rad);
    var sin = Math.sin(rad);
    var pivX = heroW * 0.55;
    var pivY = heroH * 0.18;

    function worldPt(ux, uy) {
      var lx = (ux / 360) * heroW - pivX;
      var ly = (uy / 400) * heroH - pivY;
      return {
        x: x + pivX + (lx * cos - ly * sin) * scale,
        y: y + pivY + (lx * sin + ly * cos) * scale
      };
    }

    var gripPt = worldPt(156, 20);
    var shootPt = worldPt(342, 152);
    var anchorL = { x: vw * 0.18, y: -4 };
    var anchorR = { x: vw * 0.84, y: -4 };

    // Web line 1: top-left anchor -> overhead gripping hand
    var op1 = clamped < 0.46 ? 0.92 : Math.max(0, 1 - (clamped - 0.46) / 0.15) * 0.92;
    web1.setAttribute('x1', gripPt.x.toFixed(1));
    web1.setAttribute('y1', gripPt.y.toFixed(1));
    web1.setAttribute('x2', anchorL.x.toFixed(1));
    web1.setAttribute('y2', anchorL.y.toFixed(1));
    web1.setAttribute('stroke-opacity', op1.toFixed(2));
    dot1.setAttribute('cx', anchorL.x.toFixed(1));
    dot1.setAttribute('cy', '6');
    dot1.setAttribute('fill-opacity', op1.toFixed(2));

    // Web line 2: shoots out from lead hand -> top-right anchor mid-flight
    if (clamped >= 0.28) {
      var shootT = smoothstep(0.28, 0.39, clamped);
      var tipX = lerp(shootPt.x, anchorR.x, shootT);
      var tipY = lerp(shootPt.y, anchorR.y, shootT);
      var op2 = clamped > 0.84 ? Math.max(0, (1 - clamped) / 0.16) * 0.9 : 0.9;
      web2.setAttribute('x1', shootPt.x.toFixed(1));
      web2.setAttribute('y1', shootPt.y.toFixed(1));
      web2.setAttribute('x2', tipX.toFixed(1));
      web2.setAttribute('y2', tipY.toFixed(1));
      web2.setAttribute('stroke-opacity', op2.toFixed(2));
      dot2.setAttribute('cx', anchorR.x.toFixed(1));
      dot2.setAttribute('cy', '6');
      dot2.setAttribute('fill-opacity', (shootT > 0.85 ? op2 : 0).toFixed(2));
    } else {
      web2.setAttribute('stroke-opacity', '0');
      dot2.setAttribute('fill-opacity', '0');
    }

    if (clamped >= 0.86) {
      overlay.classList.add('is-fading');
    }
  }

  function cleanup() {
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
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('click', onTapSkip);
    document.removeEventListener('visibilitychange', onVis);
    if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
  }

  function tick(now) {
    if (finished || paused) return;
    var p = (now - startTime) / DURATION_MS;
    renderFrame(p);
    if (p >= 1) {
      cleanup();
      return;
    }
    rafId = requestAnimationFrame(tick);
  }

  function onKey(e) {
    if (e.key === 'Escape') cleanup();
  }

  function onTapSkip(e) {
    if (!overlay.parentNode) return;
    if (e.target && e.target.id === 'mn-intro-skip') return;
    cleanup();
  }

  function onVis() {
    if (finished) return;
    if (document.hidden) {
      paused = true;
      pauseStartedAt = performance.now();
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    } else {
      if (pauseStartedAt) {
        startTime += performance.now() - pauseStartedAt;
        pauseStartedAt = 0;
      }
      paused = false;
      rafId = requestAnimationFrame(tick);
    }
  }

  var skipBtn = document.getElementById('mn-intro-skip');
  if (skipBtn) skipBtn.addEventListener('click', cleanup);
  document.addEventListener('keydown', onKey);
  setTimeout(function () {
    if (!finished) document.addEventListener('click', onTapSkip);
  }, 180);
  document.addEventListener('visibilitychange', onVis);
  failsafe = setTimeout(cleanup, FAILSAFE_MS);

  renderFrame(0.05);
  if (!paused) rafId = requestAnimationFrame(tick);
})();
