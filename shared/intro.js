/* First-open 3-beat original chibi vector hero intro (Design 5 Minimal Luxury).
   Beat 1 (0.00-0.28): Original chibi spider-hero hangs upside down from a single web strand, swaying gently.
   Beat 2 (0.28-0.72): Chibi hero swings on dual webs across a minimal Design 5 city skyline silhouette.
   Beat 3 (0.72-1.00): Geometric crimson-bronze spider drops down a radial web-burst reveal into the portfolio.
   Original art only; zero external libraries; pure inline SVG + requestAnimationFrame.
   Plays once per visitor via localStorage ('mn-intro-seen-v4'); ?intro=1 forces replay. */
(function () {
  'use strict';

  var STORAGE_KEY = 'mn-intro-seen-v4';
  var DURATION_MS = 4600;
  var FAILSAFE_MS = 5500;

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

  // Beat 1: Original upside-down hanging hero (single vertical strand, diamond-bent legs, hands gripping ankle/strand)
  var HANG_SVG = [
    '<svg viewBox="0 0 240 280" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Original chibi hero hanging upside down on a web strand">',
    '  <defs>',
    '    <linearGradient id="mnHRed" x1="0.1" y1="0.1" x2="0.9" y2="0.9">',
    '      <stop offset="0%" stop-color="#dc2830"/><stop offset="55%" stop-color="#b61820"/><stop offset="100%" stop-color="#760d13"/>',
    '    </linearGradient>',
    '    <linearGradient id="mnHBlue" x1="0.1" y1="0.1" x2="0.9" y2="0.9">',
    '      <stop offset="0%" stop-color="#244894"/><stop offset="60%" stop-color="#173168"/><stop offset="100%" stop-color="#0c1a3c"/>',
    '    </linearGradient>',
    '    <linearGradient id="mnHBronze" x1="0" y1="0" x2="1" y2="1">',
    '      <stop offset="0%" stop-color="#e3c38f"/><stop offset="100%" stop-color="#8b6938"/>',
    '    </linearGradient>',
    '    <clipPath id="mnHHeadClip">',
    '      <ellipse cx="120" cy="222" rx="28" ry="30"/>',
    '    </clipPath>',
    '  </defs>',
    '  <!-- Bent knees & red boots at top gripping the strand -->',
    '  <path d="M112 24 L62 66 L94 94 L118 52 Z" fill="url(#mnHBlue)" stroke="#141210" stroke-width="2.5" stroke-linejoin="round"/>',
    '  <path d="M128 24 L178 66 L146 94 L122 52 Z" fill="url(#mnHBlue)" stroke="#141210" stroke-width="2.5" stroke-linejoin="round"/>',
    '  <path d="M112 24 L106 42 L120 46 L120 24 Z" fill="url(#mnHRed)" stroke="#141210" stroke-width="2.3" stroke-linejoin="round"/>',
    '  <path d="M128 24 L134 42 L120 46 L120 24 Z" fill="url(#mnHRed)" stroke="#141210" stroke-width="2.3" stroke-linejoin="round"/>',
    '  <!-- Inverted compact torso -->',
    '  <path d="M96 92 C106 82, 134 82, 144 92 L148 158 C134 172, 106 172, 92 158 Z" fill="url(#mnHBlue)" stroke="#141210" stroke-width="2.6" stroke-linejoin="round"/>',
    '  <path d="M100 110 C112 106, 128 106, 140 110 L144 164 C132 176, 108 176, 96 164 Z" fill="url(#mnHRed)" stroke="#141210" stroke-width="2.5" stroke-linejoin="round"/>',
    '  <!-- Original bronze diamond mark on chest -->',
    '  <path d="M120 128 L126 140 L120 152 L114 140 Z" fill="url(#mnHBronze)" stroke="#141210" stroke-width="1.4"/>',
    '  <!-- Arms tucked up holding the knees/strand -->',
    '  <path d="M96 154 C74 136, 74 102, 96 86 L108 96 C92 108, 92 130, 106 144 Z" fill="url(#mnHBlue)" stroke="#141210" stroke-width="2.4" stroke-linejoin="round"/>',
    '  <path d="M144 154 C166 136, 166 102, 144 86 L132 96 C148 108, 148 130, 134 144 Z" fill="url(#mnHBlue)" stroke="#141210" stroke-width="2.4" stroke-linejoin="round"/>',
    '  <path d="M96 86 L112 72 L120 82 L106 96 Z" fill="url(#mnHRed)" stroke="#141210" stroke-width="2.2" stroke-linejoin="round"/>',
    '  <path d="M144 86 L128 72 L120 82 L134 96 Z" fill="url(#mnHRed)" stroke="#141210" stroke-width="2.2" stroke-linejoin="round"/>',
    '  <!-- Chibi inverted head at bottom -->',
    '  <rect x="112" y="168" width="16" height="24" rx="6" fill="url(#mnHRed)" stroke="#141210" stroke-width="2.2"/>',
    '  <ellipse cx="120" cy="222" rx="28" ry="30" fill="url(#mnHRed)" stroke="#141210" stroke-width="2.8"/>',
    '  <g clip-path="url(#mnHHeadClip)" stroke="#240b0d" stroke-width="1.25" opacity="0.68">',
    '    <path d="M120 222 L120 190 M120 222 L144 200 M120 222 L150 222 M120 222 L144 244 M120 222 L120 254 M120 222 L96 244 M120 222 L90 222 M120 222 L96 200"/>',
    '    <circle cx="120" cy="222" r="12" fill="none"/><circle cx="120" cy="222" r="22" fill="none"/>',
    '  </g>',
    '  <!-- Sharp expressive white eyes (inverted) -->',
    '  <path d="M98 228 C102 216, 113 214, 116 224 C112 232, 103 234, 98 228 Z" fill="#ffffff" stroke="#141210" stroke-width="3" stroke-linejoin="round"/>',
    '  <path d="M142 228 C138 216, 127 214, 124 224 C128 232, 137 234, 142 228 Z" fill="#ffffff" stroke="#141210" stroke-width="3" stroke-linejoin="round"/>',
    '</svg>'
  ].join('');

  // Beat 2: Original chibi swinging hero (large expressive webbed head, compact dynamic body)
  var CHIBI_SWING_SVG = [
    '<svg viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Original chibi hero swinging across a minimal city skyline">',
    '  <defs>',
    '    <linearGradient id="mnCRed" x1="0.1" y1="0.1" x2="0.9" y2="0.9">',
    '      <stop offset="0%" stop-color="#e02c34"/><stop offset="55%" stop-color="#b81820"/><stop offset="100%" stop-color="#750c12"/>',
    '    </linearGradient>',
    '    <linearGradient id="mnCBlue" x1="0.1" y1="0.1" x2="0.9" y2="0.9">',
    '      <stop offset="0%" stop-color="#254c9b"/><stop offset="58%" stop-color="#173168"/><stop offset="100%" stop-color="#0b1838"/>',
    '    </linearGradient>',
    '    <linearGradient id="mnCBronze" x1="0" y1="0" x2="1" y2="1">',
    '      <stop offset="0%" stop-color="#e6c896"/><stop offset="100%" stop-color="#8b6938"/>',
    '    </linearGradient>',
    '    <clipPath id="mnCHeadClip">',
    '      <circle cx="152" cy="118" r="64"/>',
    '    </clipPath>',
    '  </defs>',
    '  <!-- Trailing leg -->',
    '  <path d="M138 206 C116 226, 98 248, 86 274 L106 280 C118 258, 134 240, 152 222 Z" fill="url(#mnCBlue)" stroke="#141210" stroke-width="2.6" stroke-linejoin="round"/>',
    '  <path d="M86 274 L74 294 L98 296 L106 280 Z" fill="url(#mnCRed)" stroke="#141210" stroke-width="2.4" stroke-linejoin="round"/>',
    '  <!-- Overhead gripping arm -->',
    '  <path d="M186 176 C204 150, 214 114, 218 76 L236 80 C232 122, 222 158, 202 186 Z" fill="url(#mnCBlue)" stroke="#141210" stroke-width="2.5" stroke-linejoin="round"/>',
    '  <path d="M214 96 L218 64 L236 68 L232 100 Z" fill="url(#mnCRed)" stroke="#141210" stroke-width="2.3" stroke-linejoin="round"/>',
    '  <circle cx="228" cy="60" r="11" fill="url(#mnCRed)" stroke="#141210" stroke-width="2.3"/>',
    '  <!-- Compact chibi torso -->',
    '  <path d="M132 168 C154 162, 186 168, 198 186 C202 206, 188 226, 166 230 C144 232, 124 218, 124 196 C124 182, 126 172, 132 168 Z" fill="url(#mnCBlue)" stroke="#141210" stroke-width="2.6"/>',
    '  <path d="M140 168 C160 164, 184 170, 194 186 C184 202, 158 206, 136 196 C132 184, 134 174, 140 168 Z" fill="url(#mnCRed)" stroke="#141210" stroke-width="2.4"/>',
    '  <path d="M164 176 L170 186 L164 196 L158 186 Z" fill="url(#mnCBronze)" stroke="#141210" stroke-width="1.3"/>',
    '  <!-- Tucked lead leg -->',
    '  <path d="M168 204 C196 202, 224 216, 234 242 L208 254 C196 236, 178 226, 158 222 Z" fill="url(#mnCBlue)" stroke="#141210" stroke-width="2.6" stroke-linejoin="round"/>',
    '  <path d="M234 242 C244 256, 256 268, 270 278 L250 290 C232 276, 218 262, 208 254 Z" fill="url(#mnCRed)" stroke="#141210" stroke-width="2.5" stroke-linejoin="round"/>',
    '  <path d="M222 252 L248 258 M234 266 L258 272" stroke="#240b0d" stroke-width="1.4" opacity="0.68"/>',
    '  <!-- Forward web-shooting arm -->',
    '  <path d="M134 182 C110 186, 86 194, 62 204 L70 220 C94 212, 118 206, 140 200 Z" fill="url(#mnCRed)" stroke="#141210" stroke-width="2.5" stroke-linejoin="round"/>',
    '  <path d="M62 204 L38 198 L42 208 L56 212 L40 218 L44 226 L70 220 Z" fill="url(#mnCRed)" stroke="#141210" stroke-width="2.2" stroke-linejoin="round"/>',
    '  <!-- Oversized expressive chibi head -->',
    '  <circle cx="152" cy="118" r="64" fill="url(#mnCRed)" stroke="#141210" stroke-width="3"/>',
    '  <g clip-path="url(#mnCHeadClip)" stroke="#240b0d" stroke-width="1.4" opacity="0.72">',
    '    <path d="M158 118 L152 50 M158 118 L194 60 M158 118 L218 92 M158 118 L218 134 M158 118 L196 172 M158 118 L154 184 M158 118 L112 170 M158 118 L86 138 M158 118 L88 94 M158 118 L116 58"/>',
    '    <circle cx="158" cy="118" r="18" fill="none"/><circle cx="158" cy="118" r="36" fill="none"/><circle cx="158" cy="118" r="54" fill="none"/>',
    '  </g>',
    '  <!-- Warm bronze rim highlight on head -->',
    '  <path d="M110 74 C128 58, 160 54, 184 66" stroke="#f0d7b1" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>',
    '  <!-- Big expressive white chibi eye lenses with thick dark frames -->',
    '  <path d="M106 104 C118 96, 144 110, 148 132 C132 138, 108 128, 106 104 Z" fill="#ffffff" stroke="#141210" stroke-width="4.5" stroke-linejoin="round"/>',
    '  <path d="M206 100 C192 94, 168 110, 166 132 C182 138, 204 126, 206 100 Z" fill="#ffffff" stroke="#141210" stroke-width="4.5" stroke-linejoin="round"/>',
    '</svg>'
  ].join('');

  // Beat 2 minimal city skyline silhouette in Design 5 warm alabaster-bronze-stone tones
  var SKYLINE_SVG = [
    '<svg viewBox="0 0 1440 320" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
    '  <!-- Soft clouds -->',
    '  <path d="M80 96 H220 C220 82 204 74 190 78 C184 64 162 60 148 70 C134 64 112 72 108 84 C94 82 80 88 80 96 Z" fill="#ebe5d8" opacity="0.8"/>',
    '  <path d="M1140 84 H1310 C1310 68 1292 60 1276 66 C1268 48 1242 44 1226 58 C1210 50 1184 58 1178 72 C1160 68 1140 74 1140 84 Z" fill="#ebe5d8" opacity="0.8"/>',
    '  <!-- Distant skyline layer -->',
    '  <path d="M0 320 V220 H60 V170 H110 V200 H155 V118 H172 V84 H180 V118 H198 V210 H245 V165 H305 V224 H355 V146 H415 V208 H475 V132 H498 V96 H506 V132 H532 V214 H590 V178 H645 V226 H700 V154 H762 V212 H820 V126 H880 V202 H935 V168 H995 V218 H1050 V142 H1112 V206 H1175 V112 H1198 V74 H1206 V112 H1232 V196 H1295 V158 H1355 V210 H1440 V320 Z" fill="#e6dfd0"/>',
    '  <!-- Foreground architectural skyline -->',
    '  <path d="M0 320 V248 H42 V192 H96 V242 H142 V154 H204 V252 H260 V198 H326 V248 H382 V176 H440 V256 H510 V188 H566 V244 H622 V168 H686 V250 H748 V192 H804 V246 H862 V164 H926 V252 H984 V186 H1046 V242 H1102 V172 H1164 V248 H1228 V160 H1288 V238 H1350 V194 H1404 V242 H1440 V320 Z" fill="#d7cdba"/>',
    '  <!-- Subtle bronze architectural trim line -->',
    '  <line x1="0" y1="319" x2="1440" y2="319" stroke="#9a7a50" stroke-width="2" stroke-opacity="0.35"/>',
    '</svg>'
  ].join('');

  // Beat 3: Radial web-burst backdrop + stylized original crimson-bronze geometric spider
  var RADIAL_WEB_SVG = [
    '<svg viewBox="0 0 1200 900" preserveAspectRatio="xMidYMin slice" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
    '  <g stroke="#2a2218" stroke-linecap="round">',
    '    <!-- Radial spokes from top-center -->',
    '    <line x1="600" y1="0" x2="600" y2="900" stroke-width="3.2" stroke-opacity="0.78"/>',
    '    <line x1="600" y1="0" x2="310" y2="900" stroke-width="2.8" stroke-opacity="0.65"/>',
    '    <line x1="600" y1="0" x2="890" y2="900" stroke-width="2.8" stroke-opacity="0.65"/>',
    '    <line x1="600" y1="0" x2="40" y2="760" stroke-width="2.5" stroke-opacity="0.58"/>',
    '    <line x1="600" y1="0" x2="1160" y2="760" stroke-width="2.5" stroke-opacity="0.58"/>',
    '    <line x1="600" y1="0" x2="0" y2="360" stroke-width="2.2" stroke-opacity="0.5"/>',
    '    <line x1="600" y1="0" x2="1200" y2="360" stroke-width="2.2" stroke-opacity="0.5"/>',
    '    <line x1="600" y1="0" x2="0" y2="120" stroke-width="2" stroke-opacity="0.42"/>',
    '    <line x1="600" y1="0" x2="1200" y2="120" stroke-width="2" stroke-opacity="0.42"/>',
    '    <!-- Concentric scalloped web rings -->',
    '    <path d="M440 32 Q520 74 600 64 Q680 74 760 32" stroke-width="2.4" stroke-opacity="0.62"/>',
    '    <path d="M310 62 Q455 154 600 138 Q745 154 890 62" stroke-width="2.5" stroke-opacity="0.62"/>',
    '    <path d="M160 110 Q380 256 600 232 Q820 256 1040 110" stroke-width="2.6" stroke-opacity="0.6"/>',
    '    <path d="M20 190 Q310 388 600 356 Q890 388 1180 190" stroke-width="2.8" stroke-opacity="0.58"/>',
    '    <path d="M0 340 Q300 546 600 510 Q900 546 1200 340" stroke-width="3" stroke-opacity="0.54"/>',
    '  </g>',
    '</svg>'
  ].join('');

  var SPIDER_SVG = [
    '<svg viewBox="0 0 160 180" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stylized geometric spider dropping on a web strand">',
    '  <defs>',
    '    <linearGradient id="mnSRed" x1="0" y1="0" x2="1" y2="1">',
    '      <stop offset="0%" stop-color="#dc2830"/><stop offset="100%" stop-color="#8b1016"/>',
    '    </linearGradient>',
    '    <linearGradient id="mnSBronze" x1="0" y1="0" x2="1" y2="1">',
    '      <stop offset="0%" stop-color="#e3c38f"/><stop offset="100%" stop-color="#9a7a50"/>',
    '    </linearGradient>',
    '  </defs>',
    '  <!-- 8 sharp geometric legs -->',
    '  <g stroke="url(#mnSRed)" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">',
    '    <path d="M68 62 L44 36 L52 14"/><path d="M92 62 L116 36 L108 14"/>',
    '    <path d="M64 74 L30 62 L16 42"/><path d="M96 74 L130 62 L144 42"/>',
    '    <path d="M64 88 L32 104 L26 142"/><path d="M96 88 L128 104 L134 142"/>',
    '    <path d="M70 98 L50 128 L54 166"/><path d="M90 98 L110 128 L106 166"/>',
    '  </g>',
    '  <!-- Faceted abdomen & cephalothorax -->',
    '  <ellipse cx="80" cy="64" rx="18" ry="22" fill="url(#mnSRed)" stroke="#141210" stroke-width="2.2"/>',
    '  <circle cx="80" cy="94" r="13" fill="url(#mnSRed)" stroke="#141210" stroke-width="2.2"/>',
    '  <path d="M80 54 L85 64 L80 74 L75 64 Z" fill="url(#mnSBronze)"/>',
    '</svg>'
  ].join('');

  var overlay = document.createElement('div');
  overlay.id = 'mn-intro';
  overlay.className = 'mn-intro';
  overlay.setAttribute('aria-label', 'Intro animation');
  overlay.innerHTML = [
    '<div class="mn-intro-skyline" id="mn-intro-skyline">' + SKYLINE_SVG + '</div>',
    '<svg class="mn-intro-webs" id="mn-intro-webs" aria-hidden="true">',
    '  <line id="mn-web-1" stroke="#3b3022" stroke-width="2.2" stroke-linecap="round"/>',
    '  <line id="mn-web-2" stroke="#7c613d" stroke-width="2.0" stroke-linecap="round"/>',
    '  <circle id="mn-dot-1" r="4" fill="#9a7a50"/>',
    '  <circle id="mn-dot-2" r="4" fill="#9a7a50"/>',
    '</svg>',
    '<div class="mn-intro-radial" id="mn-intro-radial">' + RADIAL_WEB_SVG + '</div>',
    '<div class="mn-intro-shadow" id="mn-intro-shadow" aria-hidden="true"></div>',
    '<div class="mn-intro-actor mn-intro-hang" id="mn-intro-hang">' + HANG_SVG + '</div>',
    '<div class="mn-intro-actor mn-intro-chibi" id="mn-intro-chibi">' + CHIBI_SWING_SVG + '</div>',
    '<div class="mn-intro-actor mn-intro-spider" id="mn-intro-spider">' + SPIDER_SVG + '</div>',
    '<div class="mn-intro-wordmark" aria-hidden="true">',
    '  <span class="mn-intro-name">It’s Muhammad <em>Nouman</em></span>',
    '</div>',
    '<button type="button" class="mn-intro-skip" id="mn-intro-skip" aria-label="Skip intro animation">Skip</button>'
  ].join('');

  document.body.appendChild(overlay);

  var skylineEl = document.getElementById('mn-intro-skyline');
  var radialEl = document.getElementById('mn-intro-radial');
  var shadowEl = document.getElementById('mn-intro-shadow');
  var hangEl = document.getElementById('mn-intro-hang');
  var chibiEl = document.getElementById('mn-intro-chibi');
  var spiderEl = document.getElementById('mn-intro-spider');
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

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function setWeb(line, dot, x1, y1, x2, y2, op) {
    line.setAttribute('x1', x1.toFixed(1));
    line.setAttribute('y1', y1.toFixed(1));
    line.setAttribute('x2', x2.toFixed(1));
    line.setAttribute('y2', y2.toFixed(1));
    line.setAttribute('stroke-opacity', op.toFixed(2));
    dot.setAttribute('cx', x1.toFixed(1));
    dot.setAttribute('cy', y1.toFixed(1));
    dot.setAttribute('fill-opacity', op.toFixed(2));
  }

  function hideWeb(line, dot) {
    line.setAttribute('stroke-opacity', '0');
    dot.setAttribute('fill-opacity', '0');
  }

  function renderFrame(p) {
    var t = clamp01(p);
    var vw = Math.max(320, window.innerWidth);
    var vh = Math.max(480, window.innerHeight);

    // Beat 1: 0.00 -> 0.28 | Beat 2: 0.28 -> 0.72 | Beat 3: 0.72 -> 1.00
    if (t < 0.28) {
      var b1 = clamp01(t / 0.28);
      var dropEase = easeOutCubic(clamp01(b1 / 0.55));
      var sway = Math.sin(b1 * Math.PI * 2.4) * (1 - b1 * 0.45) * 6;
      var hangW = hangEl.offsetWidth || (vw <= 640 ? 152 : 200);
      var hangH = hangW * (280 / 240);
      var hx = vw * 0.5 - hangW * 0.5;
      var hy = lerp(-hangH * 0.85, vh * 0.16, dropEase);
      var fadeOut1 = b1 > 0.82 ? 1 - (b1 - 0.82) / 0.18 : 1;

      hangEl.style.opacity = fadeOut1.toFixed(3);
      hangEl.style.transform = 'translate3d(' + hx.toFixed(1) + 'px, ' + hy.toFixed(1) + 'px, 0) rotate(' + sway.toFixed(2) + 'deg)';
      shadowEl.style.opacity = (dropEase * fadeOut1 * 0.85).toFixed(3);

      chibiEl.style.opacity = '0';
      spiderEl.style.opacity = '0';
      skylineEl.style.opacity = '0';
      radialEl.style.opacity = '0';

      var anchorTop = { x: vw * 0.5, y: -4 };
      var gripTop = { x: vw * 0.5 - Math.sin(sway * Math.PI / 180) * (hangH * 0.1), y: hy + hangH * 0.12 };
      setWeb(web1, dot1, gripTop.x, gripTop.y, anchorTop.x, anchorTop.y, 0.9 * fadeOut1);
      hideWeb(web2, dot2);
    } else if (t < 0.72) {
      var b2 = clamp01((t - 0.28) / 0.44);
      var skyIn = clamp01(b2 / 0.18);
      var skyOut = b2 > 0.84 ? 1 - (b2 - 0.84) / 0.16 : 1;
      var skyOp = skyIn * skyOut;

      hangEl.style.opacity = '0';
      shadowEl.style.opacity = '0';
      spiderEl.style.opacity = '0';
      radialEl.style.opacity = '0';

      skylineEl.style.opacity = skyOp.toFixed(3);
      skylineEl.style.transform = 'translate3d(0, ' + lerp(16, 0, skyIn).toFixed(1) + 'px, 0)';

      var chibiW = chibiEl.offsetWidth || (vw <= 640 ? 184 : 250);
      var chibiH = chibiW;
      var travel = easeInOutSine(b2);
      var cx = lerp(-chibiW * 0.7, vw + chibiW * 0.12, travel);
      var arc = Math.pow((b2 - 0.5) * 2, 2);
      var baseY = vw <= 640 ? vh * 0.2 : vh * 0.17;
      var cy = baseY - (1 - arc) * (vh * 0.03) + arc * (vh * 0.14);
      var tilt = lerp(-15, 14, travel);
      var scale = 0.92 + Math.sin(b2 * Math.PI) * 0.14;

      chibiEl.style.opacity = (skyOp).toFixed(3);
      chibiEl.style.transform = 'translate3d(' + cx.toFixed(1) + 'px, ' + cy.toFixed(1) + 'px, 0) rotate(' + tilt.toFixed(2) + 'deg) scale(' + scale.toFixed(3) + ')';

      var rad = tilt * (Math.PI / 180);
      var cos = Math.cos(rad);
      var sin = Math.sin(rad);
      var pivX = chibiW * 0.56;
      var pivY = chibiH * 0.24;

      function chibiPt(ux, uy) {
        var lx = (ux / 320) * chibiW - pivX;
        var ly = (uy / 320) * chibiH - pivY;
        return {
          x: cx + pivX + (lx * cos - ly * sin) * scale,
          y: cy + pivY + (lx * sin + ly * cos) * scale
        };
      }

      var topGrip = chibiPt(228, 60);
      var fwdShoot = chibiPt(42, 208);
      var anchorL = { x: vw * 0.24, y: -4 };
      var anchorR = { x: vw * 0.82, y: -4 };

      setWeb(web1, dot1, topGrip.x, topGrip.y, anchorR.x, anchorR.y, 0.9 * skyOp);
      if (b2 < 0.7) {
        setWeb(web2, dot2, fwdShoot.x, fwdShoot.y, anchorL.x, anchorL.y, 0.72 * skyOp);
      } else {
        hideWeb(web2, dot2);
      }
    } else {
      var b3 = clamp01((t - 0.72) / 0.28);
      var radIn = easeOutCubic(clamp01(b3 / 0.35));
      var radOut = b3 > 0.78 ? 1 - (b3 - 0.78) / 0.22 : 1;
      var radOp = radIn * radOut;

      hangEl.style.opacity = '0';
      chibiEl.style.opacity = '0';
      skylineEl.style.opacity = '0';
      shadowEl.style.opacity = '0';

      radialEl.style.opacity = radOp.toFixed(3);
      radialEl.style.transform = 'scale(' + lerp(0.92, 1.08, b3).toFixed(3) + ')';

      var spW = spiderEl.offsetWidth || (vw <= 640 ? 96 : 124);
      var spH = spW * (180 / 160);
      var sx = vw * 0.5 - spW * 0.5;
      var sy = lerp(-spH * 0.4, vw <= 640 ? vh * 0.3 : vh * 0.26, easeOutCubic(clamp01(b3 / 0.7)));
      var spRot = Math.sin(b3 * Math.PI * 2) * 4;

      spiderEl.style.opacity = radOp.toFixed(3);
      spiderEl.style.transform = 'translate3d(' + sx.toFixed(1) + 'px, ' + sy.toFixed(1) + 'px, 0) rotate(' + spRot.toFixed(2) + 'deg) scale(' + lerp(0.85, 1.06, b3).toFixed(3) + ')';

      setWeb(web1, dot1, vw * 0.5, sy + spH * 0.28, vw * 0.5, -4, 0.92 * radOp);
      hideWeb(web2, dot2);
    }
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
    window.removeEventListener('pointerdown', onPointerDismiss);
    document.removeEventListener('visibilitychange', onVisibility);

    if (immediate) {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      return;
    }
    overlay.classList.add('is-fading');
    setTimeout(function () {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    }, 460);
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

  function onPointerDismiss(e) {
    if (e.target && e.target.id === 'mn-intro-skip') return;
    finish(false);
  }

  var skipBtn = document.getElementById('mn-intro-skip');
  if (skipBtn) {
    skipBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      finish(true);
    });
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('pointerdown', onPointerDismiss, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);

  failsafe = setTimeout(function () {
    finish(true);
  }, FAILSAFE_MS);

  renderFrame(0);
  rafId = requestAnimationFrame(tick);
})();
