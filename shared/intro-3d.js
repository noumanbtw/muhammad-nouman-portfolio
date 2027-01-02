/* Original low-poly 3D web-swinging hero intro module (lazy-loaded only on first open or ?intro=1).
   Vendored Three.js r170 (MIT) — zero external CDN calls, zero external textures/models,
   zero shadows/postprocessing. Original geometry & generic bronze diamond chest mark only. */
import * as THREE from './vendor/three.module.min.js?v=20270102-7';

function createOutlineShell(geometry, thickness) {
  const mat = new THREE.MeshBasicMaterial({ color: 0x1a1916, side: THREE.BackSide });
  const mesh = new THREE.Mesh(geometry, mat);
  mesh.scale.setScalar(thickness || 1.055);
  return mesh;
}

function buildHeroRig() {
  const root = new THREE.Group();

  // Original stylized satin-matte materials (red/blue hero + dark ink accents + bronze geometric mark)
  const redMat = new THREE.MeshStandardMaterial({ color: 0xc92229, roughness: 0.42, metalness: 0.08 });
  const blueMat = new THREE.MeshStandardMaterial({ color: 0x1c4696, roughness: 0.46, metalness: 0.1 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1a1916, roughness: 0.6, metalness: 0.12 });
  const seamMat = new THREE.MeshBasicMaterial({ color: 0x3b0f12 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.25, roughness: 0.18 });
  const bronzeMat = new THREE.MeshStandardMaterial({ color: 0xc99a52, roughness: 0.35, metalness: 0.55 });

  // Torso (red chest + cobalt waist/sides + original bronze diamond mark)
  const body = new THREE.Group();
  root.add(body);

  const chestGeo = new THREE.CylinderGeometry(0.41, 0.28, 0.68, 14);
  const chest = new THREE.Mesh(chestGeo, redMat);
  chest.position.set(0, 0.36, 0);
  chest.scale.set(1.04, 1, 0.74);
  chest.add(createOutlineShell(chestGeo, 1.05));
  body.add(chest);

  // Rounded trapezius/shoulder cap so chest transitions organically into arms & neck
  const capGeo = new THREE.SphereGeometry(0.41, 14, 10);
  const cap = new THREE.Mesh(capGeo, redMat);
  cap.position.set(0, 0.66, 0);
  cap.scale.set(1.06, 0.36, 0.72);
  cap.add(createOutlineShell(capGeo, 1.05));
  body.add(cap);

  const waistGeo = new THREE.CylinderGeometry(0.28, 0.3, 0.36, 12);
  const waist = new THREE.Mesh(waistGeo, blueMat);
  waist.position.set(0, -0.1, 0);
  waist.scale.set(1.0, 1, 0.72);
  waist.add(createOutlineShell(waistGeo, 1.055));
  body.add(waist);

  // Subtle side blue panels on torso for bold color-blocking
  const sideGeo = new THREE.SphereGeometry(0.22, 10, 8);
  [-1, 1].forEach((side) => {
    const panel = new THREE.Mesh(sideGeo, blueMat);
    panel.position.set(side * 0.28, 0.2, 0);
    panel.scale.set(0.54, 1.3, 0.74);
    body.add(panel);
  });

  // Original generic bronze diamond chest mark (no spider emblem)
  const markGeo = new THREE.OctahedronGeometry(0.11, 0);
  const mark = new THREE.Mesh(markGeo, bronzeMat);
  mark.position.set(0, 0.42, 0.305);
  mark.scale.set(0.85, 1.25, 0.35);
  body.add(mark);

  // Belt seam
  const beltGeo = new THREE.TorusGeometry(0.29, 0.025, 8, 18);
  const belt = new THREE.Mesh(beltGeo, darkMat);
  belt.rotation.x = Math.PI / 2;
  belt.position.set(0, 0.04, 0);
  belt.scale.set(1.02, 0.74, 1);
  body.add(belt);

  // Red masked head + large expressive angled white eye lenses + subtle web-seam rings
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.86, 0.03);
  body.add(headPivot);

  const neckGeo = new THREE.CylinderGeometry(0.125, 0.16, 0.22, 10);
  const neck = new THREE.Mesh(neckGeo, redMat);
  neck.position.set(0, -0.09, 0);
  headPivot.add(neck);

  const headGeo = new THREE.SphereGeometry(0.365, 18, 16);
  const head = new THREE.Mesh(headGeo, redMat);
  head.position.set(0, 0.22, 0);
  head.scale.set(0.92, 1.1, 0.98);
  head.add(createOutlineShell(headGeo, 1.055));
  headPivot.add(head);

  // Subtle original geometric mask seam rings (horizontal + vertical meridians)
  const eqGeo = new THREE.TorusGeometry(0.35, 0.008, 6, 28);
  const eq1 = new THREE.Mesh(eqGeo, seamMat);
  eq1.position.set(0, 0.23, 0);
  eq1.rotation.x = Math.PI / 2;
  eq1.scale.set(0.92, 0.98, 1);
  headPivot.add(eq1);

  const merGeo = new THREE.TorusGeometry(0.37, 0.007, 6, 28);
  [-0.55, 0, 0.55].forEach((rotY) => {
    const m = new THREE.Mesh(merGeo, seamMat);
    m.position.set(0, 0.22, 0);
    m.rotation.y = rotY;
    m.scale.set(0.96, 1.07, 0.96);
    headPivot.add(m);
  });

  // Oversized expressive white eye lenses with thick dark rims
  const rimGeo = new THREE.SphereGeometry(0.148, 14, 12);
  const lensGeo = new THREE.SphereGeometry(0.128, 14, 12);
  [-1, 1].forEach((side) => {
    const eyeGrp = new THREE.Group();
    eyeGrp.position.set(side * 0.148, 0.25, 0.285);
    eyeGrp.rotation.y = side * 0.38;
    eyeGrp.rotation.z = side * 0.32;
    eyeGrp.rotation.x = -0.14;

    const rim = new THREE.Mesh(rimGeo, darkMat);
    rim.scale.set(1.22, 0.72, 0.32);
    eyeGrp.add(rim);

    const lens = new THREE.Mesh(lensGeo, eyeMat);
    lens.position.z = 0.018;
    lens.scale.set(1.14, 0.64, 0.28);
    eyeGrp.add(lens);

    headPivot.add(eyeGrp);
  });

  // Helper to build articulated arms (shoulder -> upper -> elbow -> forearm -> hand anchor)
  function makeArm(side) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.4, 0.62, 0);
    body.add(shoulder);

    const jointGeo = new THREE.SphereGeometry(0.135, 10, 8);
    const shBall = new THREE.Mesh(jointGeo, redMat);
    shBall.add(createOutlineShell(jointGeo, 1.06));
    shoulder.add(shBall);

    const upperGeo = new THREE.CylinderGeometry(0.115, 0.098, 0.48, 10);
    const upper = new THREE.Mesh(upperGeo, blueMat);
    upper.position.set(0, 0.24, 0);
    upper.add(createOutlineShell(upperGeo, 1.07));
    shoulder.add(upper);

    const elbow = new THREE.Group();
    elbow.position.set(0, 0.48, 0);
    shoulder.add(elbow);

    const foreGeo = new THREE.CylinderGeometry(0.1, 0.085, 0.46, 10);
    const fore = new THREE.Mesh(foreGeo, redMat);
    fore.position.set(0, 0.23, 0);
    fore.add(createOutlineShell(foreGeo, 1.07));
    elbow.add(fore);

    const cuffGeo = new THREE.TorusGeometry(0.092, 0.016, 6, 14);
    const cuff = new THREE.Mesh(cuffGeo, darkMat);
    cuff.position.set(0, 0.02, 0);
    cuff.rotation.x = Math.PI / 2;
    elbow.add(cuff);

    const handGeo = new THREE.SphereGeometry(0.095, 10, 8);
    const hand = new THREE.Mesh(handGeo, redMat);
    hand.position.set(0, 0.49, 0);
    hand.add(createOutlineShell(handGeo, 1.08));
    elbow.add(hand);

    return { shoulder, elbow, hand };
  }

  // Helper to build articulated legs (hip -> cobalt thigh -> knee -> cobalt shin -> red boot)
  function makeLeg(side) {
    const hip = new THREE.Group();
    hip.position.set(side * 0.2, -0.26, 0);
    body.add(hip);

    const thighGeo = new THREE.CylinderGeometry(0.155, 0.12, 0.56, 10);
    const thigh = new THREE.Mesh(thighGeo, blueMat);
    thigh.position.set(0, -0.28, 0);
    thigh.add(createOutlineShell(thighGeo, 1.07));
    hip.add(thigh);

    const knee = new THREE.Group();
    knee.position.set(0, -0.56, 0);
    hip.add(knee);

    const kneeBallGeo = new THREE.SphereGeometry(0.115, 8, 8);
    knee.add(new THREE.Mesh(kneeBallGeo, blueMat));

    const shinGeo = new THREE.CylinderGeometry(0.118, 0.095, 0.42, 10);
    const shin = new THREE.Mesh(shinGeo, blueMat);
    shin.position.set(0, -0.21, 0);
    shin.add(createOutlineShell(shinGeo, 1.07));
    knee.add(shin);

    const bootGeo = new THREE.CylinderGeometry(0.105, 0.095, 0.24, 10);
    const boot = new THREE.Mesh(bootGeo, redMat);
    boot.position.set(0, -0.5, 0);
    boot.add(createOutlineShell(bootGeo, 1.08));
    knee.add(boot);

    const footGeo = new THREE.BoxGeometry(0.16, 0.1, 0.28);
    const foot = new THREE.Mesh(footGeo, redMat);
    foot.position.set(0, -0.62, 0.08);
    foot.add(createOutlineShell(footGeo, 1.08));
    knee.add(foot);

    return { hip, knee };
  }

  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);
  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);

  return { root, body, headPivot, leftArm, rightArm, leftLeg, rightLeg };
}

function makeWebLine(material) {
  // CylinderGeometry stretched dynamically between hand and top anchor (crisp thickness on all GPUs)
  const geo = new THREE.CylinderGeometry(0.022, 0.022, 1, 6);
  const mesh = new THREE.Mesh(geo, material);
  mesh.visible = false;
  return mesh;
}

const _up = new THREE.Vector3(0, 1, 0);
const _mid = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _handPos = new THREE.Vector3();

function updateWebLine(mesh, start, end, opacity) {
  _dir.subVectors(end, start);
  const len = _dir.length();
  if (len < 0.05 || opacity <= 0.01) {
    mesh.visible = false;
    return;
  }
  mesh.visible = true;
  mesh.material.opacity = opacity;
  _mid.addVectors(start, end).multiplyScalar(0.5);
  mesh.position.copy(_mid);
  mesh.scale.set(1, len, 1);
  mesh.quaternion.setFromUnitVectors(_up, _dir.normalize());
}

export function startHeroIntro(canvas, options) {
  const opts = options || {};
  const durationMs = opts.durationMs || 4100;
  const onComplete = typeof opts.onComplete === 'function' ? opts.onComplete : () => {};

  const isMobile = () => window.matchMedia('(max-width: 640px)').matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    });
  } catch (err) {
    return null;
  }

  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);

  // Clean gallery lighting — zero shadows, high clarity on warm alabaster background
  scene.add(new THREE.HemisphereLight(0xfffaf0, 0xcabca4, 1.35));
  const key = new THREE.DirectionalLight(0xffffff, 1.75);
  key.position.set(4, 6, 8);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xe5c38a, 1.0);
  rim.position.set(-5, 3, -3);
  scene.add(rim);

  const hero = buildHeroRig();
  scene.add(hero.root);

  const webMat1 = new THREE.MeshBasicMaterial({ color: 0x2c241b, transparent: true, opacity: 0.92 });
  const webMat2 = new THREE.MeshBasicMaterial({ color: 0x5c4628, transparent: true, opacity: 0.92 });
  const web1 = makeWebLine(webMat1);
  const web2 = makeWebLine(webMat2);
  scene.add(web1, web2);

  // Subtle top anchor glints so both line attachments feel anchored
  const anchorGeo = new THREE.SphereGeometry(0.08, 8, 8);
  const anchorMat = new THREE.MeshBasicMaterial({ color: 0x9a7a50, transparent: true, opacity: 0.8 });
  const anchorLeft = new THREE.Vector3(-4.2, 5.2, -0.6);
  const anchorRight = new THREE.Vector3(4.6, 5.4, -0.3);

  const anchorDotL = new THREE.Mesh(anchorGeo, anchorMat);
  const anchorDotR = new THREE.Mesh(anchorGeo, anchorMat);
  scene.add(anchorDotL, anchorDotR);

  let width = 1;
  let height = 1;
  let spanX = 6;
  let heroScale = 1;

  function resize() {
    const mobile = isMobile();
    width = Math.max(1, window.innerWidth);
    height = Math.max(1, window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.set(0, 0.2, mobile ? 12.2 : 8.4);
    camera.updateProjectionMatrix();

    // Compute exact visible half-width at z=0 so swing arc spans screen nicely on mobile & desktop
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const visibleH = 2 * Math.tan(vFov / 2) * camera.position.z;
    const visibleW = visibleH * camera.aspect;
    spanX = visibleW * (mobile ? 0.46 : 0.56);
    heroScale = mobile ? 0.78 : 1.08;
    hero.root.scale.setScalar(heroScale);

    anchorLeft.set(-visibleW * 0.34, visibleH * 0.52, -0.4);
    anchorRight.set(visibleW * 0.36, visibleH * 0.52, -0.2);
    anchorDotL.position.copy(anchorLeft);
    anchorDotR.position.copy(anchorRight);
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  let rafId = 0;
  let disposed = false;
  let paused = document.hidden;
  let startTime = performance.now();
  let pauseStartedAt = 0;

  function easeInOutQuad(x) {
    return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  }

  function renderFrame(p) {
    // Wide two-anchor pendulum swing across viewport
    const clamped = Math.max(0, Math.min(1, p));
    const travel = easeInOutQuad(clamped);

    // X sweeps from far-left off-center across 0 to far-right exit
    const x = THREE.MathUtils.lerp(-spanX * 1.02, spanX * 1.04, travel);
    // Double-dip arc: dips lowest near x=0 during anchor handoff, rises dynamically on entry/exit
    const primaryArc = Math.pow((clamped - 0.48) * 2.02, 2);
    const y = -0.35 + primaryArc * 2.15 + Math.sin(clamped * Math.PI * 2) * 0.14;
    // Depth parallax: swoops slightly closer to camera through center
    const z = Math.sin(clamped * Math.PI) * 1.35 - 0.35;

    hero.root.position.set(x, y, z);

    // Athletic 3D body pitch, roll, and turn toward camera mid-flight
    const tiltZ = THREE.MathUtils.lerp(-0.38, 0.34, travel) + Math.sin(clamped * Math.PI * 2) * 0.08;
    const turnY = Math.sin((clamped - 0.12) * Math.PI) * 0.58 - 0.14;
    const pitchX = 0.16 + Math.sin(clamped * Math.PI) * -0.12;
    hero.root.rotation.set(pitchX, turnY, tiltZ);

    // Head looks energetically ahead & slightly toward viewer
    hero.headPivot.rotation.set(-0.08, -turnY * 0.32, -tiltZ * 0.2);

    // Articulated arm swing: left arm sweeps outward & up holding anchorLeft; right reaches forward to shoot anchorRight
    const releaseLeft = THREE.MathUtils.smoothstep(clamped, 0.42, 0.62);
    hero.leftArm.shoulder.rotation.set(
      THREE.MathUtils.lerp(-0.18, 0.32, releaseLeft),
      0,
      THREE.MathUtils.lerp(0.28, 1.35, releaseLeft)
    );
    hero.leftArm.elbow.rotation.set(0.18, 0, THREE.MathUtils.lerp(0.08, 0.45, releaseLeft));

    const reachBlend = THREE.MathUtils.smoothstep(clamped, 0.26, 0.46);
    hero.rightArm.shoulder.rotation.set(
      THREE.MathUtils.lerp(0.55, -0.22, reachBlend),
      0,
      THREE.MathUtils.lerp(-1.18, -0.35, reachBlend)
    );
    hero.rightArm.elbow.rotation.set(THREE.MathUtils.lerp(0.55, 0.12, reachBlend), 0, -0.1);

    // Dynamic leg kick & knee tuck (athletic pendulum pose)
    const kick = Math.sin(clamped * Math.PI * 3.1);
    hero.leftLeg.hip.rotation.set(0.62 + kick * 0.32, 0, -0.14);
    hero.leftLeg.knee.rotation.set(0.95 - kick * 0.24, 0, 0);

    hero.rightLeg.hip.rotation.set(-0.45 - kick * 0.3, 0, 0.16);
    hero.rightLeg.knee.rotation.set(0.55 + kick * 0.25, 0, 0);

    // Subtle camera parallax tracking
    camera.position.x = x * 0.08;
    camera.lookAt(x * 0.06, 0.15, 0);

    hero.root.updateMatrixWorld(true);

    // Update web line 1 (top-left anchor -> hero left hand, fades out after mid-flight handoff)
    hero.leftArm.hand.getWorldPosition(_handPos);
    const web1Opacity = clamped < 0.46 ? 0.94 : Math.max(0, 1 - (clamped - 0.46) / 0.14) * 0.94;
    updateWebLine(web1, _handPos, anchorLeft, web1Opacity);
    anchorDotL.visible = web1Opacity > 0.05;

    // Shoot & attach web line 2 (hero right hand -> top-right anchor) starting around 0.34
    hero.rightArm.hand.getWorldPosition(_handPos);
    if (clamped >= 0.32) {
      const shootT = Math.min(1, (clamped - 0.32) / 0.1);
      const tip = new THREE.Vector3().lerpVectors(_handPos, anchorRight, shootT);
      const fadeOut2 = clamped > 0.86 ? Math.max(0, (1 - clamped) / 0.14) : 1;
      updateWebLine(web2, _handPos, tip, 0.92 * fadeOut2);
      anchorDotR.visible = shootT > 0.85 && fadeOut2 > 0.05;
    } else {
      web2.visible = false;
      anchorDotR.visible = false;
    }

    renderer.render(scene, camera);
  }

  function tick(now) {
    if (disposed || paused) return;
    const elapsed = now - startTime;
    const p = elapsed / durationMs;
    renderFrame(p);
    if (p >= 1) {
      dispose();
      onComplete();
      return;
    }
    rafId = requestAnimationFrame(tick);
  }

  function onVis() {
    if (disposed) return;
    if (document.hidden) {
      paused = true;
      pauseStartedAt = performance.now();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    } else {
      if (pauseStartedAt) {
        startTime += performance.now() - pauseStartedAt;
        pauseStartedAt = 0;
      }
      paused = false;
      rafId = requestAnimationFrame(tick);
    }
  }

  document.addEventListener('visibilitychange', onVis);
  renderFrame(0.02);
  if (!paused) {
    rafId = requestAnimationFrame(tick);
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    window.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', onVis);
    scene.traverse((obj) => {
      if (obj.geometry && typeof obj.geometry.dispose === 'function') obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else if (typeof obj.material.dispose === 'function') obj.material.dispose();
      }
    });
    try { renderer.dispose(); } catch (e) {}
    try { renderer.forceContextLoss(); } catch (e) {}
  }

  return { dispose, renderFrame };
}
