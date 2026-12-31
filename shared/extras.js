/* Shared HTML builders for expanded App sections, About builder details,
   and fixed mobile bottom bar (Download + WhatsApp). Pure English, single-source data. */
window.MN_EXTRAS = {
  WA_URL: 'https://wa.me/923363745165',
  EMAIL: 'noumanbtw@gmail.com',
  GITHUB: 'https://github.com/noumanbtw',

  beastBlock(app) {
    if (!app.isStar) return '';
    const stats = (app.beastStats || []).map((s, idx) =>
      `<div class="mn-beast-stat" style="--sd:${idx}" data-reveal><span class="mn-beast-val"${s.count ? ` data-counter="${s.count}" data-suffix=""` : ''}>${s.val}</span><span class="mn-beast-lbl">${s.label}</span></div>`
    ).join('');
    return `
      <div class="mn-beast" data-observe-anim data-reveal aria-label="Caliber batch and parallel downloader highlights">
        <span class="mn-beast-kicker"><i class="mn-live-dot" aria-hidden="true"></i>${app.beastBadge || 'High-Speed Parallel Downloader'}</span>
        <h4 class="mn-beast-title">${app.beastHeadline || ''}</h4>
        <p class="mn-beast-lead">${app.beastLead || ''}</p>
        <div class="mn-beast-grid">${stats}</div>
      </div>`;
  },

  howBlock(app) {
    const steps = app.howItWorks || [];
    if (!steps.length) return '';
    return `
      <div class="mn-how">
        <span class="mn-how-label">How ${app.name} Works</span>
        <div class="mn-how-grid">
          ${steps.map((s, idx) => `
            <div class="mn-step" style="--sd:${idx}" data-reveal>
              <div class="mn-step-top"><span class="mn-step-num">${s.step}</span><strong class="mn-step-title">${s.title}</strong></div>
              <p>${s.desc}</p>
            </div>`).join('')}
        </div>
      </div>`;
  },

  aboutDetails() {
    const D = window.PORTFOLIO_DATA;
    const pillars = (D && D.about && D.about.pillars) || [];
    return `
      ${pillars.length ? `
        <div class="mn-about-pillars" aria-label="Apps built by Muhammad Nouman">
          ${pillars.map((p, idx) => `
            <div class="mn-pillar" style="--sd:${idx}" data-reveal>
              <span class="mn-pillar-idx">${p.idx}</span>
              <h4>${p.name}</h4>
              <small>${p.role}</small>
              <p>${p.desc}</p>
            </div>`).join('')}
        </div>` : ''}
      <div class="mn-contact-row" aria-label="Direct contact links">
        <a class="mn-contact-btn is-mail" href="mailto:${this.EMAIL}">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
          <span>${this.EMAIL}</span>
        </a>
        <a class="mn-contact-btn is-wa" href="${this.WA_URL}" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
          <span>WhatsApp ↗</span>
        </a>
        <a class="mn-contact-btn" href="${this.GITHUB}" target="_blank" rel="noopener noreferrer">
          <span>GitHub / noumanbtw ↗</span>
        </a>
      </div>`;
  },

  mountStickyBar(dlHref) {
    if (document.querySelector('.mn-sticky-bar')) return;
    const target = dlHref || (document.querySelector('#downloads') ? '#downloads' : '#hub-apps');
    const bar = document.createElement('nav');
    bar.className = 'mn-sticky-bar';
    bar.setAttribute('aria-label', 'Quick mobile actions');
    bar.innerHTML = `
      <a class="mn-bar-btn mn-bar-dl" href="${target}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="m7 11 5 5 5-5"/><path d="M5 20h14"/></svg>
        <span>Download</span>
      </a>
      <a class="mn-bar-btn mn-bar-wa" href="${this.WA_URL}" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
        <span>WhatsApp</span>
      </a>`;
    document.body.appendChild(bar);
  },

  mountAboutExtras() {
    document.querySelectorAll('[data-mn-about-extras]').forEach(el => {
      if (!el.innerHTML.trim()) el.innerHTML = this.aboutDetails();
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.MN_EXTRAS.mountAboutExtras();
  window.MN_EXTRAS.mountStickyBar();
});
