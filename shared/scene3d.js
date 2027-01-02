/* Three.js Golden Particle Background & Interactive 3D Phone Showcase.
   - Lazy-initializes after first paint so LCP/text is never blocked.
   - Caps DPR (<=1.5 mobile, <=2 desktop), scales particle/geometry complexity for mobile.
   - Pauses rendering when tab hidden (visibilitychange) or canvas off-screen (IntersectionObserver).
   - Respects prefers-reduced-motion (renders one static crisp frame, zero animation loop).
   - Gracefully falls back to GPU-friendly 2D Canvas gold dust + CSS 3D floating phones if CDN/WebGL fails. */
(() => {
  const isMobile = () => window.matchMedia('(max-width: 820px)').matches || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
  const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const THREE_CDNS = [
    'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.min.js',
    'https://unpkg.com/three@0.170.0/build/three.min.js',
  ];

  function loadScript(src, timeoutMs = 4000) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      let done = false;
      const timer = setTimeout(() => {
        if (done) return;
        done = true;
        s.remove();
        reject(new Error('timeout'));
      }, timeoutMs);
      s.src = src;
      s.async = true;
      s.crossOrigin = 'anonymous';
      s.onload = () => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        if (window.THREE) resolve(window.THREE);
        else reject(new Error('THREE missing'));
      };
      s.onerror = () => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        s.remove();
        reject(new Error('load failed'));
      };
      document.head.appendChild(s);
    });
  }

  async function loadThree() {
    if (window.THREE) return window.THREE;
    for (const url of THREE_CDNS) {
      try {
        return await loadScript(url, 3800);
      } catch {
        // Try next CDN or fall back cleanly
      }
    }
    return null;
  }

  function hasWebGL() {
    try {
      const c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
    } catch {
      return false;
    }
  }

  // Create soft radial golden glow sprite texture
  function createGoldSprite(THREE) {
    const size = 64;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(255, 240, 198, 1)');
    g.addColorStop(0.28, 'rgba(226, 187, 108, 0.85)');
    g.addColorStop(0.65, 'rgba(168, 126, 56, 0.22)');
    g.addColorStop(1, 'rgba(168, 126, 56, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  // === 1A. THREE.JS GOLDEN PARTICLE BACKGROUND ===
  function startThreeParticles(THREE, canvas) {
    const mobile = isMobile();
    const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      return false;
    }
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    canvas.dataset.engine = 'threejs';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 100);
    camera.position.z = 14;

    const sprite = createGoldSprite(THREE);
    const dustCount = mobile ? 150 : 480;
    const bokehCount = mobile ? 10 : 26;

    const palette = [
      new THREE.Color('#f7e2b2'),
      new THREE.Color('#d8b267'),
      new THREE.Color('#b4883e'),
      new THREE.Color('#e6c98a'),
    ];

    function buildLayer(count, spreadX, spreadY, spreadZ, size, baseOpacity) {
      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);
      const speeds = new Float32Array(count);
      const phases = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * spreadX;
        pos[i * 3 + 1] = (Math.random() - 0.5) * spreadY;
        pos[i * 3 + 2] = (Math.random() - 0.5) * spreadZ;
        const c = palette[i % palette.length];
        col[i * 3] = c.r;
        col[i * 3 + 1] = c.g;
        col[i * 3 + 2] = c.b;
        speeds[i] = 0.004 + Math.random() * 0.011;
        phases[i] = Math.random() * Math.PI * 2;
      }
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const mat = new THREE.PointsMaterial({
        size,
        map: sprite,
        vertexColors: true,
        transparent: true,
        opacity: baseOpacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      });
      const points = new THREE.Points(geo, mat);
      points.userData = { speeds, phases, spreadY, baseOpacity };
      scene.add(points);
      return points;
    }

    const dust = buildLayer(dustCount, 30, 22, 16, mobile ? 0.24 : 0.26, 0.85);
    const bokeh = buildLayer(bokehCount, 26, 18, 10, mobile ? 1.1 : 1.45, 0.2);

    // === Design 1 (approved): Obsidian Gold Orbit — gold core + orbit rings ===
    const orbit = new THREE.Group();
    const orbitRings = [];
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.95, roughness: 0.22 });
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.85, mobile ? 32 : 48, mobile ? 32 : 48), goldMat);
    orbit.add(core);
    [0, 0.7, 1.4].forEach((r, i) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.45 + i * 0.28, 0.018, 12, mobile ? 90 : 140), goldMat);
      ring.rotation.set(1.2 + r, r * 0.6, 0);
      ring.userData.speed = 0.25 + i * 0.12;
      orbit.add(ring); orbitRings.push(ring);
    });
    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const orbitKey = new THREE.PointLight(0xffe9a8, 220); orbitKey.position.set(4, 3, 4); scene.add(orbitKey);
    const orbitFill = new THREE.PointLight(0xffffff, 90); orbitFill.position.set(-4, -2, 3); scene.add(orbitFill);
    function placeOrbit() {
      const m = window.innerWidth < 760;
      orbit.position.set(m ? 2.9 : 7.2, m ? 5.4 : 4.2, -0.6);
      orbit.scale.setScalar(m ? 1.55 : 2.1);
    }
    placeOrbit(); scene.add(orbit);
    canvas.dataset.design = 'obsidian-gold-orbit';

    let px = 0, py = 0, tpx = 0, tpy = 0, scrollRatio = 0;
    if (finePointer() && !prefersReduced()) {
      window.addEventListener('pointermove', (e) => {
        tpx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
        tpy = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      }, { passive: true });
    }
    window.addEventListener('scroll', () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRatio = window.scrollY / max;
    }, { passive: true });

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const w = window.innerWidth;
        const h = Math.max(1, window.innerHeight);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile() ? 1.5 : 2));
        renderer.setSize(w, h, false);
        placeOrbit();
        if (prefersReduced()) renderer.render(scene, camera);
      }, 150);
    }, { passive: true });

    const renderOnce = () => renderer.render(scene, camera);
    renderOnce();
    if (prefersReduced()) return true;

    let rafId = null;
    let running = true;
    const t0 = performance.now();

    const tick = (now) => {
      if (!running || document.hidden) {
        rafId = null;
        return;
      }
      const elapsed = (now - t0) * 0.001;
      px += (tpx - px) * 0.035;
      py += (tpy - py) * 0.035;

      // Subtle depth & scroll parallax
      camera.position.x = px * 0.85;
      camera.position.y = -py * 0.55 - scrollRatio * 2.4;
      camera.lookAt(0, -scrollRatio * 1.4, 0);

      for (const layer of [dust, bokeh]) {
        const posAttr = layer.geometry.attributes.position;
        const arr = posAttr.array;
        const { speeds, phases, spreadY, baseOpacity } = layer.userData;
        const halfY = spreadY * 0.5;
        for (let i = 0; i < speeds.length; i++) {
          arr[i * 3 + 1] += speeds[i];
          arr[i * 3] += Math.sin(elapsed * 0.4 + phases[i]) * 0.0022;
          if (arr[i * 3 + 1] > halfY) arr[i * 3 + 1] = -halfY;
        }
        posAttr.needsUpdate = true;
        layer.material.opacity = baseOpacity + Math.sin(elapsed * 0.9) * 0.06;
      }
      dust.rotation.y = elapsed * 0.015;
      orbitRings.forEach((ring, i) => {
        ring.rotation.y = elapsed * ring.userData.speed;
        ring.rotation.x = Math.sin(elapsed * 0.6 + i) * 0.35 + 1.2;
        ring.position.y = Math.sin(elapsed * 1.1 + i * 1.7) * 0.14;
      });
      core.rotation.y = elapsed * 0.18;
      orbit.position.y += Math.sin(elapsed * 0.8) * 0.0015;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      } else if (running && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    });

    rafId = requestAnimationFrame(tick);
    return true;
  }

  // === 1B. OFFLINE / NO-WEBGL 2D CANVAS GOLDEN DUST FALLBACK ===
  function startCanvas2DParticles(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;
    const mobile = isMobile();
    let w = window.innerWidth;
    let h = Math.max(1, window.innerHeight);
    let dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);

    const resize = () => {
      w = window.innerWidth;
      h = Math.max(1, window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, isMobile() ? 1.5 : 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    canvas.dataset.engine = 'canvas2d-fallback';

    const count = mobile ? 90 : 210;
    const colors = [
      [247, 226, 178],
      [216, 178, 103],
      [180, 136, 62],
      [230, 201, 138],
    ];
    const stars = Array.from({ length: count }, (_, i) => {
      const depth = 0.25 + Math.random() * 0.95;
      const isBokeh = i % 15 === 0;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: isBokeh ? (8 + Math.random() * 14) : (0.9 + Math.random() * 2.1) * depth,
        vx: (Math.random() - 0.5) * 0.14 * depth,
        vy: -(0.12 + Math.random() * 0.34) * depth,
        depth,
        alpha: isBokeh ? (0.05 + Math.random() * 0.06) : (0.28 + Math.random() * 0.58),
        phase: Math.random() * Math.PI * 2,
        isBokeh,
        col: colors[i % colors.length],
      };
    });

    let px = 0, py = 0, tpx = 0, tpy = 0, scrollY = window.scrollY;
    if (finePointer() && !prefersReduced()) {
      window.addEventListener('pointermove', (e) => {
        tpx = (e.clientX / Math.max(1, w) - 0.5) * 28;
        tpy = (e.clientY / Math.max(1, h) - 0.5) * 22;
      }, { passive: true });
    }
    window.addEventListener('scroll', () => { scrollY = window.scrollY; }, { passive: true });

    let rt;
    window.addEventListener('resize', () => {
      clearTimeout(rt);
      rt = setTimeout(() => { resize(); if (prefersReduced()) draw(0); }, 150);
    }, { passive: true });

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      px += (tpx - px) * 0.04;
      py += (tpy - py) * 0.04;
      const scrollShift = (scrollY * 0.12) % h;

      for (const s of stars) {
        if (!prefersReduced()) {
          s.x += s.vx + Math.sin(t * 0.55 + s.phase) * 0.08;
          s.y += s.vy;
          if (s.y < -24) s.y = h + 24;
          if (s.x < -24) s.x = w + 24;
          if (s.x > w + 24) s.x = -24;
        }
        const drawX = s.x + px * s.depth;
        let drawY = (s.y - scrollShift * s.depth * 0.45) % (h + 48);
        if (drawY < -24) drawY += h + 48;
        drawY += py * s.depth;

        const twinkle = prefersReduced() ? 1 : (0.72 + Math.sin(t * 1.4 + s.phase) * 0.28);
        const a = Math.max(0.02, s.alpha * twinkle);
        const [r, g, b] = s.col;

        if (s.isBokeh) {
          const grad = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, s.r);
          grad.addColorStop(0, `rgba(${r},${g},${b},${a.toFixed(3)})`);
          grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(drawX, drawY, s.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const grad = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, s.r * 2.4);
          grad.addColorStop(0, `rgba(255,244,210,${Math.min(1, a * 1.15).toFixed(3)})`);
          grad.addColorStop(0.45, `rgba(${r},${g},${b},${(a * 0.6).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(drawX, drawY, s.r * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    draw(0);
    if (prefersReduced()) return true;

    let rafId = null;
    const t0 = performance.now();
    const loop = (now) => {
      if (document.hidden) { rafId = null; return; }
      draw((now - t0) * 0.001);
      rafId = requestAnimationFrame(loop);
    };
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      } else if (!rafId) {
        rafId = requestAnimationFrame(loop);
      }
    });
    rafId = requestAnimationFrame(loop);
    return true;
  }

  // === 2A. THREE.JS 3D INTERACTIVE PHONE SHOWCASE ===
  function roundedRectShape(THREE, w, h, r) {
    const s = new THREE.Shape();
    const x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
  }

  function roundedRectPlane(THREE, w, h, r) {
    const geo = new THREE.ShapeGeometry(roundedRectShape(THREE, w, h, r), 12);
    const pos = geo.attributes.position;
    const uvs = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      uvs.setXY(i, (pos.getX(i) + w / 2) / w, (pos.getY(i) + h / 2) / h);
    }
    uvs.needsUpdate = true;
    return geo;
  }

  function startThreePhones(THREE, stage, canvas) {
    const mobile = isMobile();
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: mobile ? 'low-power' : 'default',
      });
    } catch {
      return false;
    }

    const rect = stage.getBoundingClientRect();
    const width = Math.max(300, Math.round(rect.width));
    const height = Math.max(260, Math.round(rect.height));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
    renderer.setSize(width, height, false);
    if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) {
      renderer.outputColorSpace = THREE.SRGBColorSpace;
    }
    if ('toneMapping' in renderer && THREE.ACESFilmicToneMapping) {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 60);
    camera.position.set(0, 0.1, mobile ? 8.8 : 8.4);

    // 3-point luxury obsidian & gold studio lighting
    scene.add(new THREE.AmbientLight(0xfff4df, 0.95));
    const keyLight = new THREE.DirectionalLight(0xffdfb0, 2.1);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd4af6a, 1.5);
    rimLight.position.set(-5, 2, -4);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xffffff, 0.75, 20);
    fillLight.position.set(-3, -3, 6);
    scene.add(fillLight);

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4af6a,
      metalness: 0.9,
      roughness: 0.24,
    });
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x151411,
      metalness: 0.65,
      roughness: 0.35,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.08,
      roughness: 0.08,
      metalness: 0.1,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
    });

    const loader = new THREE.TextureLoader();

    function buildPhone({ texUrl, scale, x, y, z, rx, ry, rz, phase }) {
      const group = new THREE.Group();
      const pw = 1.58, ph = 3.18, depth = 0.12, corner = 0.22;

      // Titanium body
      const bodyGeo = new THREE.ExtrudeGeometry(roundedRectShape(THREE, pw, ph, corner), {
        depth,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.025,
        bevelSegments: mobile ? 2 : 4,
      });
      bodyGeo.center();
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      group.add(body);

      // Gold metallic outer rim bezel
      const rimGeo = new THREE.ExtrudeGeometry(roundedRectShape(THREE, pw + 0.036, ph + 0.036, corner + 0.015), {
        depth: depth * 0.72,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.012,
        bevelSegments: mobile ? 1 : 2,
      });
      rimGeo.center();
      const rim = new THREE.Mesh(rimGeo, goldMat);
      rim.position.z = -0.005;
      group.add(rim);

      // Screen texture (real local screenshot — zero CORS taint)
      const screenGeo = roundedRectPlane(THREE, pw - 0.11, ph - 0.12, corner - 0.06);
      const tex = loader.load(texUrl, () => {
        if ('colorSpace' in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
        tex.needsUpdate = true;
        renderer.render(scene, camera);
      });
      const screenMat = new THREE.MeshBasicMaterial({ map: tex, color: 0xffffff });
      const screen = new THREE.Mesh(screenGeo, screenMat);
      screen.position.z = depth / 2 + 0.028;
      group.add(screen);

      // Glossy top glass sheet
      const glass = new THREE.Mesh(screenGeo, glassMat);
      glass.position.z = depth / 2 + 0.032;
      group.add(glass);

      // Side gold power button
      const btn = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.34, 0.045), goldMat);
      btn.position.set(pw / 2 + 0.036, 0.45, 0);
      group.add(btn);

      // Subtle glowing halo ring beneath flagship phone
      group.position.set(x, y, z);
      group.rotation.set(rx, ry, rz);
      group.scale.setScalar(scale);
      group.userData = { baseX: x, baseY: y, baseRx: rx, baseRy: ry, baseRz: rz, phase };
      return group;
    }

    const rig = new THREE.Group();
    const phones = [
      // Center flagship: Caliber
      buildPhone({
        texUrl: 'assets/caliber-shot-home.jpg',
        scale: mobile ? 0.96 : 1.06,
        x: 0, y: 0.06, z: 0.55,
        rx: -0.04, ry: -0.14, rz: 0.0, phase: 0,
      }),
      // Left: Pico
      buildPhone({
        texUrl: 'assets/pico-glass-chat.jpg',
        scale: mobile ? 0.72 : 0.84,
        x: mobile ? -1.42 : -2.18, y: -0.14, z: -0.65,
        rx: 0.04, ry: 0.38, rz: 0.07, phase: 1.9,
      }),
      // Right: ClipPulse
      buildPhone({
        texUrl: 'assets/clippulse-studio.jpg',
        scale: mobile ? 0.72 : 0.84,
        x: mobile ? 1.42 : 2.18, y: -0.12, z: -0.65,
        rx: 0.02, ry: -0.38, rz: -0.07, phase: 3.6,
      }),
    ];
    phones.forEach(p => rig.add(p));
    scene.add(rig);

    stage.classList.add('is-threejs-active');
    canvas.dataset.engine = 'threejs';

    let targetRx = 0, targetRy = 0, curRx = 0, curRy = 0;
    let dragging = false, lastX = 0, lastY = 0;

    stage.addEventListener('pointermove', (e) => {
      if (prefersReduced()) return;
      const r = stage.getBoundingClientRect();
      if (dragging) {
        const dx = (e.clientX - lastX) / Math.max(1, r.width);
        const dy = (e.clientY - lastY) / Math.max(1, r.height);
        targetRy = Math.max(-0.55, Math.min(0.55, targetRy + dx * 1.4));
        targetRx = Math.max(-0.28, Math.min(0.28, targetRx + dy * 1.1));
        lastX = e.clientX;
        lastY = e.clientY;
      } else if (finePointer()) {
        const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
        const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
        targetRy = nx * 0.42;
        targetRx = ny * 0.22;
      }
    }, { passive: true });
    stage.addEventListener('pointerdown', (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    }, { passive: true });
    const endDrag = () => { dragging = false; };
    window.addEventListener('pointerup', endDrag, { passive: true });
    stage.addEventListener('pointerleave', () => {
      if (!dragging) { targetRx = 0; targetRy = 0; }
    }, { passive: true });

    let rt;
    window.addEventListener('resize', () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        const r = stage.getBoundingClientRect();
        const nw = Math.max(300, Math.round(r.width));
        const nh = Math.max(260, Math.round(r.height));
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile() ? 1.5 : 2));
        renderer.setSize(nw, nh, false);
        renderer.render(scene, camera);
      }, 150);
    }, { passive: true });

    renderer.render(scene, camera);
    if (prefersReduced()) return true;

    let inView = true;
    let rafId = null;
    const t0 = performance.now();

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        for (const e of entries) inView = e.isIntersecting;
        if (inView && !document.hidden && !rafId) rafId = requestAnimationFrame(loop);
      }, { rootMargin: '120px 0px' });
      io.observe(stage);
    }

    const loop = (now) => {
      if (!inView || document.hidden) { rafId = null; return; }
      const elapsed = (now - t0) * 0.001;
      curRx += (targetRx - curRx) * 0.07;
      curRy += (targetRy - curRy) * 0.07;
      rig.rotation.x = curRx;
      rig.rotation.y = curRy;

      for (const p of phones) {
        const u = p.userData;
        p.position.y = u.baseY + Math.sin(elapsed * 1.15 + u.phase) * 0.11;
        p.rotation.y = u.baseRy + Math.sin(elapsed * 0.72 + u.phase) * 0.08;
        p.rotation.z = u.baseRz + Math.cos(elapsed * 0.65 + u.phase) * 0.015;
      }
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(loop);
    };

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      } else if (inView && !rafId) {
        rafId = requestAnimationFrame(loop);
      }
    });

    rafId = requestAnimationFrame(loop);
    return true;
  }

  // === 2B. CSS 3D FALLBACK PHONE SHOWCASE INTERACTIVITY ===
  function drawFallbackStageGlow(canvas) {
    const ctx = canvas && canvas.getContext && canvas.getContext('2d');
    if (!ctx) return;
    const r = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(300, Math.round(r.width));
    const h = Math.max(260, Math.round(r.height));
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile() ? 1.5 : 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // Subtle luxury champagne-gold ambient spotlight
    const halo = ctx.createRadialGradient(w * 0.5, h * 0.48, 8, w * 0.5, h * 0.48, Math.min(w, h) * 0.62);
    halo.addColorStop(0, 'rgba(212, 175, 106, 0.24)');
    halo.addColorStop(0.45, 'rgba(154, 122, 66, 0.10)');
    halo.addColorStop(1, 'rgba(9, 8, 7, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, w, h);

    // Crisp hairline golden orbital ring behind phones
    ctx.strokeStyle = 'rgba(212, 175, 106, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.86, w * 0.34, Math.max(14, h * 0.055), 0, 0, Math.PI * 2);
    ctx.stroke();

    // Soft elliptical pedestal shadow/glow on floor
    const floor = ctx.createRadialGradient(w * 0.5, h * 0.86, 4, w * 0.5, h * 0.86, w * 0.32);
    floor.addColorStop(0, 'rgba(212, 175, 106, 0.22)');
    floor.addColorStop(0.6, 'rgba(212, 175, 106, 0.05)');
    floor.addColorStop(1, 'rgba(9, 8, 7, 0)');
    ctx.fillStyle = floor;
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.86, w * 0.32, Math.max(14, h * 0.055), 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function initFallbackPhones(stage, canvas) {
    stage.classList.add('is-fallback-active');
    drawFallbackStageGlow(canvas);
    let rt;
    window.addEventListener('resize', () => {
      clearTimeout(rt);
      rt = setTimeout(() => drawFallbackStageGlow(canvas), 150);
    }, { passive: true });
    const rig = stage.querySelector('.css3d-rig');
    if (!rig || prefersReduced()) return;

    let rx = 0, ry = 0, trx = 0, try_ = 0;
    let inView = true;
    let rafId = null;

    const apply = () => {
      rx += (trx - rx) * 0.08;
      ry += (try_ - ry) * 0.08;
      rig.style.setProperty('--rig-rx', `${rx.toFixed(2)}deg`);
      rig.style.setProperty('--rig-ry', `${ry.toFixed(2)}deg`);
      if (Math.abs(trx - rx) > 0.05 || Math.abs(try_ - ry) > 0.05) {
        rafId = inView && !document.hidden ? requestAnimationFrame(apply) : null;
      } else {
        rafId = null;
      }
    };
    const kick = () => { if (!rafId && inView && !document.hidden) rafId = requestAnimationFrame(apply); };

    if (finePointer()) {
      stage.addEventListener('pointermove', (e) => {
        const r = stage.getBoundingClientRect();
        const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
        const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
        try_ = nx * 16;
        trx = -ny * 10;
        kick();
      }, { passive: true });
      stage.addEventListener('pointerleave', () => {
        trx = 0; try_ = 0; kick();
      }, { passive: true });
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        for (const e of entries) inView = e.isIntersecting;
        stage.classList.toggle('is-offscreen', !inView);
      }, { rootMargin: '120px 0px' });
      io.observe(stage);
    }
  }

  // === LAZY INITIALIZATION AFTER FIRST PAINT ===
  async function boot() {
    const bgCanvas = document.getElementById('gold-particles-canvas');
    const stage = document.getElementById('hero-3d-stage');
    const phoneCanvas = document.getElementById('hero-3d-phones');

    // Start instant lightweight 2D gold dust immediately while Three.js loads (zero blank flash!)
    const canWebGL = hasWebGL();
    let three = null;
    if (canWebGL) {
      three = await loadThree();
    }

    if (bgCanvas) {
      const ok = three ? startThreeParticles(three, bgCanvas) : false;
      if (!ok) startCanvas2DParticles(bgCanvas);
    }

    if (stage && phoneCanvas) {
      const ok = three ? startThreePhones(three, stage, phoneCanvas) : false;
      if (!ok) {
        phoneCanvas.dataset.engine = 'css3d-fallback';
        initFallbackPhones(stage, phoneCanvas);
      }
    }
  }

  const scheduleBoot = () => {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(() => { boot(); }, { timeout: 350 });
    } else {
      setTimeout(boot, 80);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => requestAnimationFrame(scheduleBoot), { once: true });
  } else {
    requestAnimationFrame(scheduleBoot);
  }
})();
