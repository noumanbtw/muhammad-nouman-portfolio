/* Design B — Editorial Kinetic (Production Script)
   Reads single-source window.PORTFOLIO_DATA. Zero WebGL/canvas.
   Order: 01 Caliber v11.4 (84 quality tools) → 02 Pico → 03 ClipPulse v2.3. */
(function () {
  'use strict';

  const D = window.PORTFOLIO_DATA;
  if (!D) return;

  const esc = (str) => String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const apps = D.apps || [];

  // Hero pitch & stats
  document.getElementById('db-pitch').textContent = D.owner.pitch;
  document.getElementById('db-stats').innerHTML = D.stats.map((s) => `
    <div class="db-stat"><strong>${esc(s.value)}${esc(s.suffix || '')}</strong><span>${esc(s.label)}</span></div>`
  ).join('');

  document.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.querySelector(btn.getAttribute('data-jump'));
      if (target) target.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth' });
    });
  });

  // Render full broadsheet spreads (Caliber v11.4 -> Pico -> ClipPulse v2.3)
  document.getElementById('db-apps').innerHTML = apps.map((app, i) => {
    const statusBadge = app.statusTag ? `<span class="db-status-tag">${esc(app.statusTag)}</span>` : '';
    const quote = app.isStar
      ? `<blockquote class="db-pullquote">“${esc(app.beastHeadline)}” — ${esc(app.beastLead)}</blockquote>`
      : `<blockquote class="db-pullquote">“${esc(app.tagline)}”</blockquote>`;
    const feats = (app.features || []).slice(0, 6).map((f) => `
      <div class="db-feat"><strong>${esc(f.title)}</strong><p>${esc(f.desc)}</p></div>`).join('');
    const crops = app.crops || [];
    const shots = crops.map((c, cIdx) => `
      <button type="button" class="db-shot" data-app-idx="${i}" data-crop-idx="${cIdx}" aria-label="Open ${esc(c.title)}">
        <img src="${esc(c.src)}?v=20270102-4" alt="${esc(c.alt)}" width="${esc(c.w || 720)}" height="${esc(c.h || 1451)}" loading="${i === 0 ? 'eager' : 'lazy'}">
        <span>${esc(c.label)}</span>
      </button>`).join('');
    const repoBtn = app.repoUrl
      ? `<a class="db-btn db-btn-rule" href="${esc(app.repoUrl)}" target="_blank" rel="noopener">${esc(app.name)} on GitHub ↗</a>`
      : '';
    return `
      <article class="db-spread" id="db-app-${i}">
        <div class="db-spread-top">
          <span class="db-idx">${esc(app.index)}</span>
          <div class="db-spread-title-wrap">
            <img class="db-app-icon" src="${esc(app.icon)}?v=20270102-4" alt="${esc(app.iconAlt)}" width="48" height="48">
            <h2 class="db-spread-title">${esc(app.name)}</h2>
          </div>
          <span class="db-spread-cat">${esc(app.category)}</span>
        </div>
        <div class="db-spread-grid">
          <div>
            ${statusBadge}
            <p class="db-summary">${esc(app.summary)}</p>
            ${quote}
            <div class="db-feat-cols">${feats}</div>
            <div class="db-spread-actions">
              <a class="db-btn db-btn-ink" href="${esc(app.apkUrl)}" target="_blank" rel="noopener">Download ${esc(app.name)} APK</a>
              ${repoBtn}
            </div>
          </div>
          <div class="db-gallery">${shots}</div>
        </div>
      </article>`;
  }).join('');

  // About & Skills
  document.getElementById('db-about-heading').textContent = D.about.heading;
  document.getElementById('db-about-intro').textContent = D.about.intro;
  document.getElementById('db-about-detail').textContent = D.about.detail;
  document.getElementById('db-pillars').innerHTML = D.about.pillars.map((p) => `
    <div class="db-pillar"><b>${esc(p.idx)}</b><div><strong>${esc(p.name)} — ${esc(p.role)}</strong><p class="db-para">${esc(p.desc)}</p></div></div>`).join('');
  document.getElementById('db-skills').innerHTML = D.skills.map((sk) => `
    <div class="db-box" id="${sk.index === '01' ? 'db-skills-first' : ''}"><span class="db-kicker">${esc(sk.index)} · DISCIPLINE</span><h3>${esc(sk.title)}</h3><p class="db-para">${esc(sk.desc)}</p><ul>${sk.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul></div>`).join('');

  // Ensure #db-skills anchor exists cleanly
  const skillsEl = document.getElementById('db-skills');
  if (skillsEl) skillsEl.style.scrollMarginTop = '24px';

  // Process & FAQ accordion
  document.getElementById('db-process-grid').innerHTML = D.process.map((pr) => `
    <div class="db-box"><span class="db-kicker">STEP ${esc(pr.num)}</span><h3>${esc(pr.title)}</h3><p class="db-para">${esc(pr.desc)}</p></div>`).join('');
  document.getElementById('db-faq').innerHTML = D.faqs.map((f, idx) => `
    <div class="db-faq-item">
      <button type="button" class="db-faq-btn" data-faq-btn="1" aria-expanded="false" aria-controls="db-faq-p-${idx}">
        <span>${esc(f.q)}</span><span aria-hidden="true">+</span>
      </button>
      <div class="db-faq-panel" id="db-faq-p-${idx}" hidden>${esc(f.a)}</div>
    </div>`).join('');

  document.querySelectorAll('[data-faq-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      btn.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
      const sym = btn.querySelector('span[aria-hidden="true"]');
      if (sym) sym.textContent = expanded ? '+' : '−';
    });
  });

  // Downloads index (preserving exact APK + GitHub repo links)
  document.getElementById('db-dl-list').innerHTML = apps.map((app) => {
    const repoLink = app.repoUrl
      ? `<a class="db-btn db-btn-rule" href="${esc(app.repoUrl)}" target="_blank" rel="noopener">GitHub Repo ↗</a>`
      : '';
    return `
      <div class="db-dl-row">
        <img src="${esc(app.icon)}?v=20270102-4" alt="${esc(app.iconAlt)}" width="52" height="52">
        <div><h3>${esc(app.index)} · ${esc(app.name)}</h3><p>${esc(app.category)} — ${esc(app.tagline)}</p></div>
        <div class="db-dl-actions">
          <a class="db-btn db-btn-ink" href="${esc(app.apkUrl)}" target="_blank" rel="noopener">Download APK ↗</a>
          ${repoLink}
        </div>
      </div>`;
  }).join('');

  // Footer contact links (profile vs app repos distinctly labeled)
  document.getElementById('db-footer-links').innerHTML = [
    `<a href="mailto:${esc(D.owner.email)}">${esc(D.owner.email)}</a>`,
    `<a href="${esc(D.owner.whatsappUrl)}" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>`,
    `<a href="${esc(D.owner.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub Profile ↗</a>`,
    `<a href="${esc(apps[0].repoUrl)}" target="_blank" rel="noopener">Caliber GitHub ↗</a>`,
    `<a href="${esc(apps[2].repoUrl)}" target="_blank" rel="noopener">ClipPulse GitHub ↗</a>`
  ].join('');

  // Accessible Lightbox with prev/next keyboard navigation
  const lb = document.getElementById('db-lightbox');
  const lbImg = document.getElementById('db-lb-img');
  const lbIdx = document.getElementById('db-lb-idx');
  const lbTitle = document.getElementById('db-lb-title');
  const lbDesc = document.getElementById('db-lb-desc');
  let lbList = [];
  let lbPos = 0;
  let lastFocus = null;

  function renderLightbox() {
    const item = lbList[lbPos];
    if (!item) return;
    lbImg.src = item.src + '?v=20270102-4';
    lbImg.alt = item.alt || item.title || 'App screenshot';
    lbIdx.textContent = `${lbPos + 1} / ${lbList.length}`;
    lbTitle.textContent = item.title || '';
    lbDesc.textContent = item.caption || '';
  }

  function openLightbox(appIdx, cropIdx) {
    const app = apps[appIdx];
    if (!app || !app.crops || !app.crops.length) return;
    lbList = app.crops;
    lbPos = Math.max(0, Math.min(cropIdx, lbList.length - 1));
    lastFocus = document.activeElement;
    renderLightbox();
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const closeBtn = lb.querySelector('.db-lb-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  document.querySelectorAll('.db-shot').forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox(Number(btn.getAttribute('data-app-idx')), Number(btn.getAttribute('data-crop-idx')));
    });
  });

  lb.addEventListener('click', (e) => {
    if (e.target && e.target.getAttribute('data-lb-close') === '1') closeLightbox();
  });
  document.getElementById('db-lb-prev').addEventListener('click', () => {
    lbPos = (lbPos - 1 + lbList.length) % lbList.length;
    renderLightbox();
  });
  document.getElementById('db-lb-next').addEventListener('click', () => {
    lbPos = (lbPos + 1) % lbList.length;
    renderLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') { lbPos = (lbPos - 1 + lbList.length) % lbList.length; renderLightbox(); }
    if (e.key === 'ArrowRight') { lbPos = (lbPos + 1) % lbList.length; renderLightbox(); }
  });

  // Kinetic scroll-linked horizontal type shift (GPU transform only, throttled with rAF)
  const kineticLines = Array.from(document.querySelectorAll('.db-kinetic-line'));
  if (!prefersReduced() && kineticLines.length) {
    let ticking = false;
    function updateKinetic() {
      const y = window.scrollY || 0;
      const shift = Math.min(180, y * 0.14);
      kineticLines.forEach((line) => {
        const dir = Number(line.getAttribute('data-dir') || 1);
        line.style.transform = `translate3d(${(dir * -shift).toFixed(1)}px, 0, 0)`;
      });
      ticking = false;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateKinetic);
      }
    }, { passive: true });
    updateKinetic();
  }
})();
