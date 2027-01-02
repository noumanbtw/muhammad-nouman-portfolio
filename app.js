(() => {
  const D = window.PORTFOLIO_DATA;
  const MK = window.MotionKit;
  const romans = ['I', 'II', 'III', 'IV'];

  document.getElementById('hero-stats').innerHTML = D.stats.map((s, idx) => `
    <div class="ls-cell" style="--sd:${idx}" data-reveal>
      <div class="ls-num" data-counter="${s.value}" data-suffix="${s.suffix}">${s.value}${s.suffix}</div>
      <div class="ls-label">${s.label}</div>
    </div>
  `).join('');

  document.getElementById('exhibitions').innerHTML = D.apps.map((a, i) => `
    <section class="exhibition ${i % 2 === 1 ? 'stone is-rev' : ''} ${a.id === 'caliber' ? 'is-flagship-sec' : ''}" id="${a.id}" data-observe-anim>
      <div class="container ex-grid">
        <div class="ex-visual" data-parallax-y="${i % 2 === 1 ? -14 : 18}" data-reveal>
          <div class="plinth">
            <div class="phone-float" style="--fd:${i}">
              <button type="button" class="phone-trigger" data-lb-src="${a.screenshot}" data-lb-title="${a.name} — Full Screenshot" data-lb-cap="${a.summary}" aria-label="View full ${a.name} screenshot">
                <div class="phone-frame" data-tilt>
                  <div class="glare" aria-hidden="true"></div>
                  <img src="${a.screenshot}" alt="${a.screenshotAlt}" width="${a.id === 'caliber' ? 720 : 640}" height="${a.id === 'caliber' ? 1448 : 1294}" loading="lazy">
                </div>
              </button>
            </div>
            <span class="ex-cap">Plate ${romans[i]} · ${a.category}</span>
          </div>
        </div>
        <div class="ex-copy">
          <p class="eyebrow" data-reveal>Exhibition ${romans[i]}${a.isStar ? ' · Flagship' : ''}</p>
          <div class="ex-title-row" data-reveal>
            <img src="${a.icon}" alt="${a.iconAlt}" width="52" height="52">
            <h2 class="ex-title">${a.name} <em>${a.accentWord}</em></h2>
          </div>
          <p class="body-p" data-reveal>${a.summary}</p>
          ${window.MN_EXTRAS ? window.MN_EXTRAS.beastBlock(a) : ''}
          ${a.updateNote ? `<div class="update-note" data-reveal><b>${a.statusTag}</b><span>${a.updateNote}</span></div>` : ''}
          <div class="ex-specs" data-reveal>${a.specs.map((s, si) => `<div style="--sd:${si}"><span>${s.k}</span><strong>${s.v}</strong></div>`).join('')}</div>
          <div class="ex-feats">${a.features.map((f, fi) => `<div class="ex-feat" style="--sd:${fi}" data-reveal><h4>${f.title}</h4><p>${f.desc}</p></div>`).join('')}</div>
          ${window.MN_EXTRAS ? window.MN_EXTRAS.howBlock(a) : ''}
          <div class="ex-crops ${a.id === 'pico' ? 'is-pico' : ''} ${a.id === 'caliber' ? 'is-caliber' : ''}">
            ${a.crops.map((c, ci) => `<button type="button" class="ex-crop" style="--sd:${ci}" data-reveal data-lb-src="${c.src}" data-lb-title="${c.title}" data-lb-cap="${c.caption}"><div class="img-box"><img src="${c.src}" alt="${c.alt}" width="${c.w}" height="${c.h}" loading="lazy"></div><span>${c.label} ↗</span></button>`).join('')}
          </div>
          <div class="ex-cta-row" data-reveal>
            <a class="btn-lux" href="${a.apkUrl}" target="_blank" rel="noopener noreferrer" data-magnetic="0.18"><span>Download ${a.name} APK</span></a>
            ${a.repoUrl ? `<a class="btn-quiet" href="${a.repoUrl}" target="_blank" rel="noopener" data-magnetic="0.14">${a.name} on GitHub ↗</a>` : ''}
          </div>
        </div>
      </div>
    </section>
  `).join('');

  document.getElementById('skills-ledger').innerHTML = D.skills.map((s, i) => `
    <div class="ll-col" style="--sd:${i}" data-reveal><p class="eyebrow">${romans[i]}</p><h3>${s.title}</h3><p>${s.desc}</p><ul>${s.items.map(x => `<li>${x}</li>`).join('')}</ul></div>
  `).join('');
  document.getElementById('process-list').innerHTML = D.process.map((p, i) => `
    <div class="lp-item" style="--sd:${i}" data-reveal><p class="eyebrow">${romans[i]}</p><h4>${p.title}</h4><p>${p.desc}</p></div>
  `).join('');
  document.getElementById('faq-list').innerHTML = D.faqs.map((f, i) => `
    <div class="faq-item" style="--sd:${i}" data-reveal><button type="button" class="faq-btn" aria-expanded="false" aria-controls="d5-faq-${i}"><span>${f.q}</span><span class="faq-plus" style="color:var(--bronze)">+</span></button><div class="faq-panel" id="d5-faq-${i}" hidden>${f.a}</div></div>
  `).join('');
  document.getElementById('dl-list').innerHTML = D.apps.map((a, i) => `
    <div class="dl-row ${a.isStar ? 'is-flagship-dl' : ''}" style="--sd:${i}" data-reveal><div class="dl-info"><img src="${a.icon}" alt="${a.iconAlt}" width="52" height="52"><div><p class="eyebrow" style="margin-bottom:2px">${romans[i]} · ${a.category}</p><h3>${a.name}</h3><p>${a.tagline}</p></div></div><div class="dl-actions"><a class="btn-quiet" href="${a.apkUrl}" target="_blank" rel="noopener noreferrer" data-magnetic="0.14">Download APK ↗</a>${a.repoUrl ? `<a class="btn-quiet dl-repo" href="${a.repoUrl}" target="_blank" rel="noopener" data-magnetic="0.14">${a.name} GitHub repository ↗</a>` : ''}</div></div>
  `).join('');

  if (window.MN_EXTRAS) window.MN_EXTRAS.mountAboutExtras();
  MK.initSplitText();
  const s = MK.initScrollFX({ processHost: '#process' });
  MK.initMarquees(s);
  MK.initReveals();
  MK.initCounters();
  MK.initTilt('[data-tilt]', 8);
  MK.initMagnetic('[data-magnetic]');
  MK.initLightbox();
  MK.initAccordion();
  MK.initMobileMenu();
  if (MK.initViewportPause) MK.initViewportPause('[data-observe-anim]');
  MK.initSectionSpy(['caliber', 'pico', 'clippulse', 'skills', 'about', 'faq', 'downloads']);
})();
