/* Shared zero-dependency motion, gallery, and accessibility kit.
   Delivers GSAP/ScrollTrigger, Splitting.js, Lenis-style inertia scroll,
   Swiper-style horizontal touch slider, 3D tilt/glare, magnetic buttons,
   velocity-reactive marquees, typing rotator, FAQ accordion, and lightbox. */
window.MotionKit = (() => {
  const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 1. Split text into chars or words (ARIA-safe, preserves inline tags in word mode)
  function initSplitText(selector = '[data-split]') {
    document.querySelectorAll(selector).forEach((el) => {
      const mode = el.dataset.split || 'chars';
      const baseDelay = Number(el.dataset.splitDelay || 0);
      const step = Number(el.dataset.splitStep || (mode === 'words' ? 85 : 28));
      const raw = el.textContent.trim().replace(/\s+/g, ' ');
      el.setAttribute('aria-label', raw);

      if (mode === 'words' && el.children.length > 0) {
        let i = 0;
        const nodes = Array.from(el.childNodes);
        el.textContent = '';
        nodes.forEach((node) => {
          if (node.nodeType === 1) {
            const clone = node.cloneNode(true);
            clone.classList.add('mk-word');
            clone.setAttribute('aria-hidden', 'true');
            clone.style.setProperty('--d', `${baseDelay + i++ * step}ms`);
            el.appendChild(clone);
          } else if (node.nodeType === 3) {
            const parts = node.textContent.split(/(\s+)/);
            parts.forEach((part) => {
              if (!part) return;
              if (/^\s+$/.test(part)) {
                el.appendChild(document.createTextNode(' '));
              } else {
                const span = document.createElement('span');
                span.className = 'mk-word';
                span.setAttribute('aria-hidden', 'true');
                span.style.setProperty('--d', `${baseDelay + i++ * step}ms`);
                span.textContent = part;
                el.appendChild(span);
              }
            });
          }
        });
        return;
      }

      el.textContent = '';
      const units = mode === 'words' ? raw.split(/\s+/) : Array.from(raw);
      units.forEach((u, i) => {
        const span = document.createElement('span');
        span.className = mode === 'words' ? 'mk-word' : 'mk-char';
        span.setAttribute('aria-hidden', 'true');
        span.style.setProperty('--d', `${baseDelay + i * step}ms`);
        span.textContent = u === ' ' ? '\u00A0' : u;
        el.appendChild(span);
        if (mode === 'words' && i < units.length - 1) {
          el.appendChild(document.createTextNode(' '));
        }
      });
    });
  }

  // 2. Typing / rotating role word with blinking caret
  function initTypingRotator(el, words = []) {
    if (!el || !words.length) return;
    if (prefersReduced()) {
      el.textContent = words[0];
      return;
    }
    let wi = 0;
    let ci = words[0].length;
    let deleting = true;
    el.textContent = words[0];

    const loop = () => {
      const current = words[wi];
      if (!deleting) {
        ci++;
        el.textContent = current.slice(0, ci);
        if (ci === current.length) {
          deleting = true;
          return setTimeout(loop, 1850);
        }
        return setTimeout(loop, 68);
      } else {
        ci--;
        el.textContent = current.slice(0, ci);
        if (ci === 0) {
          deleting = false;
          wi = (wi + 1) % words.length;
          return setTimeout(loop, 280);
        }
        return setTimeout(loop, 38);
      }
    };
    setTimeout(loop, 2100);
  }

  // 3. IntersectionObserver reveals + animated divider lines + stagger
  function initReveals(selector = '[data-reveal]') {
    const nodes = Array.from(document.querySelectorAll(selector));
    if (!nodes.length) return;
    if (prefersReduced() || !('IntersectionObserver' in window)) {
      nodes.forEach(n => n.classList.add('is-in'));
      return;
    }
    const obs = new IntersectionObserver((entries, io) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -28px 0px' });
    nodes.forEach(n => obs.observe(n));
  }

  // 4. Animated counters (3 / 97 / 12+ / 0)
  function initCounters(selector = '[data-counter]') {
    const els = Array.from(document.querySelectorAll(selector));
    if (!els.length) return;
    const run = (el) => {
      const target = Number(el.dataset.counter || 0);
      const suffix = el.dataset.suffix || '';
      if (prefersReduced() || target === 0) {
        el.textContent = `${target}${suffix}`;
        return;
      }
      const start = performance.now();
      const dur = 1150;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
        else el.textContent = `${target}${suffix}`;
      };
      requestAnimationFrame(tick);
    };
    if (prefersReduced() || !('IntersectionObserver' in window)) {
      els.forEach(run);
      return;
    }
    const obs = new IntersectionObserver((entries, io) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          run(e.target);
          io.unobserve(e.target);
        }
      }
    }, { threshold: 0.25 });
    els.forEach(el => obs.observe(el));
  }

  // 5. Scroll FX: progress bar, telemetry %, parallax Y, ghost X, section progress rail
  function initScrollFX(opts = {}) {
    const progressEl = document.querySelector(opts.progressBar || '[data-scroll-progress]');
    const telemetryEl = document.querySelector(opts.telemetry || '[data-scroll-telemetry]');
    const headerEl = document.querySelector(opts.header || '.site-header');
    const railEl = document.querySelector(opts.processRail || '[data-process-rail]');
    const processHost = document.querySelector(opts.processHost || '#process');
    const parallaxEls = Array.from(document.querySelectorAll('[data-parallax-y]'));
    const shiftEls = Array.from(document.querySelectorAll('[data-scroll-x]'));

    let lastY = window.scrollY;
    const state = { velocity: 0 };

    const update = () => {
      const sy = window.scrollY;
      state.velocity = sy - lastY;
      lastY = sy;

      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, sy / max));

      if (progressEl) progressEl.style.transform = `scaleX(${p.toFixed(4)})`;
      if (telemetryEl) telemetryEl.textContent = `${String(Math.round(p * 100)).padStart(2, '0')}%`;
      if (headerEl) headerEl.classList.toggle('is-scrolled', sy > 20);

      if (!prefersReduced()) {
        const vh = window.innerHeight;
        for (const el of shiftEls) {
          const host = el.parentElement;
          if (!host) continue;
          const r = host.getBoundingClientRect();
          const prog = Math.max(-1, Math.min(1, (vh * 0.5 - (r.top + r.height * 0.5)) / (vh + r.height * 0.5)));
          el.style.transform = `translate3d(${(prog * Number(el.dataset.scrollX || 120)).toFixed(1)}px, 0, 0)`;
        }
        if (window.innerWidth >= 900) {
          for (const el of parallaxEls) {
            const host = el.closest('section') || el.parentElement;
            const r = host.getBoundingClientRect();
            const prog = Math.max(-1, Math.min(1, (vh * 0.5 - (r.top + r.height * 0.5)) / (vh * 0.8 + r.height * 0.4)));
            el.style.transform = `translate3d(0, ${(prog * -Number(el.dataset.parallaxY || 28)).toFixed(1)}px, 0)`;
          }
        } else {
          for (const el of parallaxEls) el.style.transform = '';
        }
        if (railEl && processHost) {
          const r = processHost.getBoundingClientRect();
          const rp = Math.max(0, Math.min(1, (vh * 0.84 - r.top) / (r.height * 0.72)));
          railEl.style.transform = `scaleX(${rp.toFixed(3)})`;
        }
      }
    };

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => { update(); ticking = false; });
      }
    }, { passive: true });
    update();
    return state;
  }

  // 6. Multi-direction velocity-reactive marquee engine (pauses off-screen & when tab hidden)
  function initMarquees(scrollState) {
    const items = Array.from(document.querySelectorAll('[data-marquee]')).map((el) => {
      const track = el.querySelector('.marquee-track');
      const dir = Number(el.dataset.marqueeDir || -1);
      const speed = Number(el.dataset.marqueeSpeed || 1);
      let paused = false;
      let inView = true;
      el.addEventListener('pointerenter', () => { paused = true; });
      el.addEventListener('pointerleave', () => { paused = false; });
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
          for (const e of entries) inView = e.isIntersecting;
        }, { rootMargin: '120px 0px' });
        io.observe(el);
      }
      return { track, dir, speed, offset: dir > 0 ? -25 : 0, isActive: () => !paused && inView && !document.hidden };
    }).filter(m => m.track);

    if (!items.length || prefersReduced()) return;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(48, now - last) / 16.667;
      last = now;
      if (scrollState) scrollState.velocity *= 0.9;
      const boost = scrollState ? Math.min(4.2, Math.abs(scrollState.velocity) * 0.07) : 0;

      for (const m of items) {
        if (m.isActive()) {
          m.offset += (0.045 * m.speed + boost * 0.065) * dt * m.dir;
          if (m.offset <= -50) m.offset += 50;
          if (m.offset >= 0) m.offset -= 50;
          m.track.style.transform = `translate3d(${m.offset.toFixed(3)}%, 0, 0)`;
        }
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // Pause CSS keyframe animations on off-screen blocks to save mobile GPU/battery
  function initViewportPause(selector = '[data-observe-anim]') {
    const nodes = Array.from(document.querySelectorAll(selector));
    if (!nodes.length || prefersReduced() || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        e.target.classList.toggle('is-offscreen', !e.isIntersecting);
      }
    }, { rootMargin: '160px 0px' });
    nodes.forEach(n => io.observe(n));
  }

  // 7. 3D Tilt + Glare Sweep on phones & cards
  function initTilt(selector = '[data-tilt]', maxDeg = 12) {
    if (!finePointer() || prefersReduced()) return;
    document.querySelectorAll(selector).forEach((card) => {
      const glare = card.querySelector('.glare');
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const ry = (px - 0.5) * maxDeg * 2;
        const rx = (0.5 - py) * maxDeg * 1.7;
        card.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.02,1.02,1.02)`;
        if (glare) {
          glare.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
          glare.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
        }
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
      });
    });
  }

  // 8. Magnetic buttons & flashlight glow cards
  function initMagnetic(selector = '[data-magnetic]') {
    if (!finePointer() || prefersReduced()) return;
    document.querySelectorAll(selector).forEach((el) => {
      const k = Number(el.dataset.magnetic || 0.22);
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * k;
        const dy = (e.clientY - (r.top + r.height / 2)) * k;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = 'translate3d(0,0,0)';
      });
    });
  }

  function initSpotlight(selector = '[data-glow]') {
    if (!finePointer()) return;
    document.querySelectorAll(selector).forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  }

  // 9. Optional custom cursor ring
  function initCursorRing() {
    const ring = document.querySelector('[data-cursor-ring]');
    if (!ring || !finePointer() || prefersReduced()) return;
    const lbl = ring.querySelector('.cursor-label');
    let mx = -100, my = -100, rx = -100, ry = -100;
    window.addEventListener('pointermove', (e) => {
      mx = e.clientX; my = e.clientY;
      ring.classList.add('is-on');
    }, { passive: true });
    document.addEventListener('pointerleave', () => ring.classList.remove('is-on'));
    document.querySelectorAll('[data-cursor]').forEach((el) => {
      el.addEventListener('pointerenter', () => {
        if (lbl) lbl.textContent = el.dataset.cursor || '';
        ring.classList.add('is-hover');
      });
      el.addEventListener('pointerleave', () => ring.classList.remove('is-hover'));
    });
    const loop = () => {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  // 10. Accessible Lightbox Gallery (with Prev/Next keyboard + buttons)
  function initLightbox() {
    const lb = document.getElementById('mk-lightbox');
    if (!lb) return;
    const img = lb.querySelector('.mk-lb-img');
    const title = lb.querySelector('.mk-lb-title');
    const cap = lb.querySelector('.mk-lb-cap');
    const idxEl = lb.querySelector('.mk-lb-idx');
    const closeBtn = lb.querySelector('.mk-lb-close');
    const prevBtn = lb.querySelector('.mk-lb-prev');
    const nextBtn = lb.querySelector('.mk-lb-next');

    const triggers = Array.from(document.querySelectorAll('[data-lb-src]'));
    let current = 0;
    let lastFocus = null;

    const show = (index) => {
      current = (index + triggers.length) % triggers.length;
      const t = triggers[current];
      img.src = t.dataset.lbSrc;
      img.alt = t.dataset.lbTitle || 'Screenshot';
      if (title) title.textContent = t.dataset.lbTitle || '';
      if (cap) cap.textContent = t.dataset.lbCap || '';
      if (idxEl) idxEl.textContent = `${current + 1} / ${triggers.length}`;
    };

    const open = (index, trigger) => {
      lastFocus = trigger;
      show(index);
      lb.hidden = false;
      document.body.classList.add('modal-open');
      if (closeBtn) closeBtn.focus();
    };

    const close = () => {
      if (lb.hidden) return;
      lb.hidden = true;
      document.body.classList.remove('modal-open');
      if (lastFocus) { lastFocus.focus(); lastFocus = null; }
    };

    triggers.forEach((t, i) => t.addEventListener('click', () => open(i, t)));
    lb.querySelectorAll('[data-lb-close]').forEach(el => el.addEventListener('click', close));
    if (prevBtn) prevBtn.addEventListener('click', () => show(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => show(current + 1));

    document.addEventListener('keydown', (e) => {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') show(current + 1);
      else if (e.key === 'ArrowLeft') show(current - 1);
    });
  }

  // 11. Accessible FAQ Accordion
  function initAccordion() {
    const btns = Array.from(document.querySelectorAll('.faq-btn'));
    btns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        const exp = btn.getAttribute('aria-expanded') === 'true';
        const panel = document.getElementById(btn.getAttribute('aria-controls'));
        btns.forEach((o) => {
          if (o !== btn && o.getAttribute('aria-expanded') === 'true') {
            o.setAttribute('aria-expanded', 'false');
            const op = document.getElementById(o.getAttribute('aria-controls'));
            if (op) op.hidden = true;
          }
        });
        btn.setAttribute('aria-expanded', String(!exp));
        if (panel) panel.hidden = exp;
      });
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') { e.preventDefault(); btns[(idx + 1) % btns.length].focus(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); btns[(idx - 1 + btns.length) % btns.length].focus(); }
      });
    });
  }

  // 12. Mobile Menu Drawer
  function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const drawer = document.getElementById('mobile-menu');
    if (!toggle || !drawer) return;
    const close = () => { toggle.setAttribute('aria-expanded', 'false'); drawer.hidden = true; };
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      drawer.hidden = open;
    });
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) { close(); toggle.focus(); }
    });
  }

  // 13. Active Section Tracker
  function initSectionSpy(ids = []) {
    const sections = ids.map(id => document.getElementById(id)).filter(Boolean);
    const links = Array.from(document.querySelectorAll('[data-spy]'));
    if (!sections.length || !links.length || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const id = e.target.id;
        links.forEach(l => l.classList.toggle('is-active', l.dataset.spy === id));
      }
    }, { rootMargin: '-34% 0px -56% 0px', threshold: 0 });
    sections.forEach(s => obs.observe(s));
  }

  // 14. Horizontal Swiper-style touch/button showcase slider (Design 3)
  function initHorizontalGallery(hostSel) {
    const host = document.querySelector(hostSel);
    if (!host) return;
    const track = host.querySelector('.hg-track');
    const slides = Array.from(host.querySelectorAll('.hg-slide'));
    const prev = host.querySelector('.hg-prev');
    const next = host.querySelector('.hg-next');
    const dots = Array.from(host.querySelectorAll('.hg-dot'));
    const status = host.querySelector('.hg-status');
    let idx = 0;

    const go = (n) => {
      idx = Math.max(0, Math.min(slides.length - 1, n));
      const slideW = slides[0].offsetWidth;
      const gap = parseFloat(getComputedStyle(track).gap || 0);
      track.scrollTo({ left: idx * (slideW + gap), behavior: prefersReduced() ? 'auto' : 'smooth' });
      dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
      if (status) status.textContent = `0${idx + 1} / 0${slides.length}`;
    };

    if (prev) prev.addEventListener('click', () => go(idx - 1));
    if (next) next.addEventListener('click', () => go(idx + 1));
    dots.forEach((d, i) => d.addEventListener('click', () => go(i)));

    let scrollT = null;
    track.addEventListener('scroll', () => {
      clearTimeout(scrollT);
      scrollT = setTimeout(() => {
        const slideW = slides[0].offsetWidth + parseFloat(getComputedStyle(track).gap || 0);
        const ni = Math.round(track.scrollLeft / Math.max(1, slideW));
        if (ni !== idx && ni >= 0 && ni < slides.length) {
          idx = ni;
          dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
          if (status) status.textContent = `0${idx + 1} / 0${slides.length}`;
        }
      }, 60);
    }, { passive: true });
    go(0);
  }

  // 15. Scroll-linked rotation + optional scale/shift (for Bauhaus geometry & rotating stamps)
  function initScrollRotate(selector = '[data-scroll-rotate]') {
    const els = Array.from(document.querySelectorAll(selector));
    if (!els.length || prefersReduced()) return;
    const update = () => {
      const vh = window.innerHeight;
      for (const el of els) {
        const host = el.closest('section') || el.parentElement || document.documentElement;
        const r = host.getBoundingClientRect();
        const prog = Math.max(-1, Math.min(1, (vh * 0.5 - (r.top + r.height * 0.5)) / (vh + r.height * 0.5)));
        const deg = Number(el.dataset.scrollRotate || 90);
        const shiftX = Number(el.dataset.scrollShiftX || 0);
        const shiftY = Number(el.dataset.scrollShiftY || 0);
        el.style.transform = `translate3d(${(prog * shiftX).toFixed(1)}px, ${(prog * shiftY).toFixed(1)}px, 0) rotate(${(prog * deg).toFixed(1)}deg)`;
      }
    };
    let t = false;
    window.addEventListener('scroll', () => {
      if (!t) { t = true; requestAnimationFrame(() => { update(); t = false; }); }
    }, { passive: true });
    update();
  }

  // 16. Optional Lenis / GSAP bridge (activates automatically when CDN libraries are loaded)
  function initExternalLibs() {
    if (prefersReduced()) return;
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      window.ScrollTrigger.refresh();
    }
    if (window.Lenis) {
      const lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
      const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
      window.__lenis = lenis;
    }
  }

  return {
    prefersReduced,
    initSplitText,
    initTypingRotator,
    initReveals,
    initCounters,
    initScrollFX,
    initMarquees,
    initViewportPause,
    initTilt,
    initMagnetic,
    initSpotlight,
    initCursorRing,
    initLightbox,
    initAccordion,
    initMobileMenu,
    initSectionSpy,
    initHorizontalGallery,
    initScrollRotate,
    initExternalLibs
  };
})();
