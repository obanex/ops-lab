// Ops Lab · Learn Graphic Design: the design tools, the course page (#design) and the lesson screen (#design-ID).
// Each lesson opens one tool on a job for Juniper Bakery. Change the settings, press the tool's button, and the
// lesson's tasks are checked against the result.
(() => {
const D = OpsDesignData;
const { MODULES, LESSONS, REF } = D;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tick = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const palette = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-.9-.7-1.3-.7-2.2 0-.8.7-1.4 1.6-1.4H17a4 4 0 0 0 4-4C21 6.9 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/></svg>';
const done = () => OpsDesign.get();
const emit = (id, source = 'local') => window.dispatchEvent(new CustomEvent('ops-design', { detail: { source, id } }));
const nextUp = () => LESSONS.find(l => !done().has(l.id)) || null;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const clone = o => JSON.parse(JSON.stringify(o));
const getPath = (o, p) => p.split('.').reduce((x, k) => x?.[k], o);
const setPath = (o, p, v) => { const ks = p.split('.'), last = ks.pop(); ks.reduce((x, k) => x[k], o)[last] = v; };
const opt = (v, label, cur) => `<option value="${esc(v)}"${String(cur) === String(v) ? ' selected' : ''}>${esc(label)}</option>`;
const lab = (text, locked, forId) => `<label class="mk-lab"${forId ? ` for="${forId}"` : ''}>${text}${locked ? ' <small>fixed</small>' : ''}</label>`;
const chip = ([ok, t]) => `<li class="${ok ? 'ok' : ''}">${ok ? tick : '<i aria-hidden="true"></i>'}${t}<span class="vh">${ok ? ' (passes)' : ' (not yet)'}</span></li>`;
const ratio = v => `${v.toFixed(2)}:1`;
const kb = v => v == null ? '—' : v >= 1000 ? `${(v / 1000).toFixed(1)} MB` : `${Math.round(v)} KB`;
const seg = (path, items, cur, locked, label) => `<div class="mk-seg" role="radiogroup" aria-label="${esc(label)}">${items.map(([v, t]) => `<button type="button" role="radio" data-set="${path}" data-v="${esc(v)}" aria-checked="${String(cur) === String(v)}"${locked ? ' disabled' : ''}>${esc(t)}</button>`).join('')}</div>`;
const stepper = (path, label, min, max, step, locked, unit = '') => `<div class="mk-field gd-num">${lab(label, locked)}<div class="mk-step"><button type="button" data-inc="${path}" data-d="${-step}" data-min="${min}" data-max="${max}" aria-label="${esc(label)} down"${locked ? ' disabled' : ''}>−</button><output data-out="${path}" data-unit="${unit}"></output><button type="button" data-inc="${path}" data-d="${step}" data-min="${min}" data-max="${max}" aria-label="${esc(label)} up"${locked ? ' disabled' : ''}>+</button></div></div>`;
const slider = (path, label, min, max, step, locked, unit = '') => `<div class="mk-field gd-sl">${lab(`${label} <output data-out="${path}" data-unit="${unit}"></output>`, locked, 'gd-' + path.replace(/\./g, '-'))}<input type="range" id="gd-${path.replace(/\./g, '-')}" data-k="${path}" min="${min}" max="${max}" step="${step}"${locked ? ' disabled' : ''}></div>`;

// ── The café scene for the crop tool (scene units 1600 × 1000) ──────────────
const scene = (vb, extra = '') => `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" class="gd-scene">
  <defs><linearGradient id="gd-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9d6bd"/><stop offset="1" stop-color="#d7b996"/></linearGradient><linearGradient id="gd-win" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdf6e3"/><stop offset="1" stop-color="#cfe3ea"/></linearGradient></defs>
  <rect width="1600" height="1000" fill="url(#gd-wall)"/>
  <rect x="90" y="110" width="420" height="520" rx="10" fill="url(#gd-win)" stroke="#8a6a4c" stroke-width="16"/><path d="M300 110v520M90 370h420" stroke="#8a6a4c" stroke-width="10"/>
  <rect x="1360" y="240" width="200" height="14" fill="#7a5638"/><ellipse cx="1410" cy="222" rx="38" ry="20" fill="#c98a4a"/><ellipse cx="1500" cy="224" rx="44" ry="18" fill="#b8763b"/>
  <rect x="1360" y="420" width="200" height="14" fill="#7a5638"/><ellipse cx="1420" cy="402" rx="44" ry="20" fill="#d39a58"/><ellipse cx="1510" cy="404" rx="32" ry="18" fill="#a9682f"/>
  <path d="M600 760q-30-120 30-200q-80 40-70 150q-40-90-110-80q60 40 70 140z" fill="#5f8a4e"/><rect x="560" y="740" width="90" height="90" rx="8" fill="#b65f3a"/>
  <rect x="0" y="820" width="1600" height="180" fill="#6b4a32"/><rect x="0" y="820" width="1600" height="18" fill="#7f5a3e"/>
  <image href="img/person.webp" x="${D.SCENE.person.x}" y="${D.SCENE.person.y}" width="${D.SCENE.person.w}" height="${D.SCENE.person.h}"/>${extra}</svg>`;

// ── The tools ───────────────────────────────────────────────────────────────
const TOOLS = {
  colour: {
    title: () => 'Colour editor · Juniper Bakery homepage',
    body(L, s, lock) {
      const role = ([k, name, hint]) => `<fieldset class="gd-role" data-role="${k}"${lock.has(k) ? ' disabled' : ''}><legend><i class="gd-sw" data-sw="${k}"></i><b>${name}</b> <small>${hint}${lock.has(k) ? ' · fixed' : ''}</small><code data-hex="${k}"></code></legend>
        ${[['h', 'Hue', 359, '°'], ['s', 'Saturation', 100, ''], ['l', 'Lightness', 100, '']].map(([c, n, max, u]) => `<label class="gd-hsl"><span>${n}</span><input type="range" min="0" max="${max}" step="1" data-k="${k}.${c}" class="gd-r-${c}" aria-label="${name} ${n.toLowerCase()}"><output data-out="${k}.${c}" data-unit="${u}"></output></label>`).join('')}</fieldset>`;
      return `<div class="gd-colour">
        <div class="gd-preview"><div class="gd-mock" data-mock><p class="gd-eye">Juniper Bakery</p><h3>Fresh bread, every morning</h3>
          <div class="gd-card"><b>Sourdough of the week</b><p>Slow-fermented for 36 hours with rye from a local mill. Baked at six, usually gone by noon.</p><span class="gd-btn">Order for pickup</span></div></div>
          ${L.wheel ? '<div class="gd-wheel" data-wheel aria-hidden="true"><i data-dot="bg"></i><i data-dot="surface"></i><i data-dot="accent"></i></div><ul class="gd-legend"><li><i class="k-bg"></i>Background</li><li><i class="k-surface"></i>Card</li><li><i class="k-accent"></i>Accent</li></ul>' : ''}
          <ul class="mk-chips gd-ratios" data-ratios aria-live="polite"></ul></div>
        <div class="gd-roles">${D.ROLES.map(role).join('')}<div class="mk-field">${lab('Button label', lock.has('label'))}${seg('label', [['light', 'Light'], ['dark', 'Dark']], s.label, lock.has('label'), 'Button label')}</div></div></div>`;
    },
    live(host, L, s) {
      const r = D.colour(s), m = $('[data-mock]', host);
      m.style.background = r.hex.bg; $('h3', m).style.color = r.hex.text; $('.gd-eye', m).style.color = r.hex.accent;
      const card = $('.gd-card', m); card.style.background = r.hex.surface; card.style.color = r.hex.text;
      const b = $('.gd-btn', m); b.style.background = r.hex.accent; b.style.color = r.hex.label;
      for (const [k] of D.ROLES) {
        $(`[data-sw="${k}"]`, host).style.background = r.hex[k]; $(`[data-hex="${k}"]`, host).textContent = r.hex[k];
        const c = s[k]; $(`[data-role="${k}"]`, host).style.setProperty('--h', c.h); $(`[data-role="${k}"]`, host).style.setProperty('--s', c.s + '%'); $(`[data-role="${k}"]`, host).style.setProperty('--l', c.l + '%');
      }
      $('[data-ratios]', host).innerHTML = [[r.title >= 7, `Title on background ${ratio(r.title)}`], [r.body >= 4.5, `Body text on card ${ratio(r.body)}`], [r.button >= 4.5, `Button label ${ratio(r.button)}`], [r.accentCard >= 3, `Accent on card ${ratio(r.accentCard)}`]].map(chip).join('');
      const w = $('[data-wheel]', host);
      if (w) for (const k of ['bg', 'surface', 'accent']) { const d = $(`[data-dot="${k}"]`, w), a = (s[k].h - 90) * Math.PI / 180; d.style.left = `${50 + 40 * Math.cos(a)}%`; d.style.top = `${50 + 40 * Math.sin(a)}%`; d.style.background = r.hex[k]; }
    },
    log: r => [[`Body ${ratio(r.body)} · title ${ratio(r.title)}`], [`Button ${ratio(r.button)} · accent on card ${ratio(r.accentCard)}`], [`Accent ${Math.round(r.gapAccent)}° from background`]],
  },

  type: {
    title: () => 'Type settings · “Our story” page',
    body(L, s, lock) {
      const fonts = Object.entries(D.FONTS).map(([k, [n, , c]]) => [k, `${n} · ${D.CLASSES[c]}`]);
      return `<div class="gd-typebox"><div class="gd-paper" data-paper><article class="gd-article" data-article><p class="gd-cap" data-cap>Juniper Bakery · since 1998</p><h3 data-h1>Our story</h3><h4 data-h2>Baked before sunrise</h4>
          <p>Juniper started in a garage with one oven, a sack of flour and a sourdough starter borrowed from a neighbour. Twenty-five years later the starter is still going, and so are we.</p>
          <p>Every loaf is shaped by hand and baked between four and six in the morning, so it reaches the shelves while it is still warm. We use flour from two mills within forty miles, and nothing we would not eat ourselves.</p>
          <p>Come early: the cardamom buns are usually gone by nine.</p></article></div>
        <p class="mk-note" data-sizes></p></div>
        <div class="mk-grid">
          <div class="mk-field">${lab('Heading font', lock.has('head'), 'gd-head')}<select id="gd-head" data-k="head"${lock.has('head') ? ' disabled' : ''}>${fonts.map(([k, n]) => opt(k, n, s.head)).join('')}</select></div>
          <div class="mk-field">${lab('Body font', lock.has('body'), 'gd-body')}<select id="gd-body" data-k="body"${lock.has('body') ? ' disabled' : ''}>${fonts.map(([k, n]) => opt(k, n, s.body)).join('')}</select></div>
          ${stepper('base', 'Body size', 10, 24, 1, lock.has('base'), ' px')}
          <div class="mk-field">${lab('Scale ratio', lock.has('ratio'), 'gd-ratio')}<select id="gd-ratio" data-k="ratio" data-num${lock.has('ratio') ? ' disabled' : ''}>${D.RATIOS.map(([v, n]) => opt(v, `${v} · ${n}`, s.ratio)).join('')}</select></div>
          ${slider('lh', 'Line height', 1, 2, 0.05, lock.has('lh'), '')}
          ${slider('measure', 'Line length', 30, 110, 5, lock.has('measure'), ' characters')}
          ${slider('para', 'Paragraph spacing', 0, 2, 0.25, lock.has('para'), ' em')}
        </div>`;
    },
    live(host, L, s) {
      const r = D.type(s), F = D.FONTS, a = $('[data-article]', host), paper = $('[data-paper]', host);
      a.style.fontFamily = F[s.body][1]; a.style.fontSize = `${s.base}px`; a.style.lineHeight = s.lh; a.style.width = `${s.measure}ch`;
      $$('p:not([data-cap])', a).forEach(p => { p.style.margin = `${s.para}em 0 0`; });
      const h1 = $('[data-h1]', a), h2 = $('[data-h2]', a);
      h1.style.fontFamily = h2.style.fontFamily = F[s.head][1]; h1.style.fontSize = `${r.h1}px`; h2.style.fontSize = `${r.h2}px`;
      $('[data-cap]', a).style.fontSize = `${r.small}px`;
      $('[data-sizes]', host).textContent = `Headline ${Math.round(r.h1)} px · subheading ${Math.round(r.h2)} px · body ${s.base} px · caption ${Math.round(r.small)} px · about ${s.measure} characters a line`;
      // The page is drawn at full size and scaled down to fit, so the line length is real.
      requestAnimationFrame(() => { a.style.transform = ''; const k = Math.min(1, (paper.clientWidth - 48) / a.offsetWidth); a.style.transform = k < 1 ? `scale(${k})` : ''; paper.style.height = `${a.offsetHeight * k + 48}px`; });
    },
    log: r => [[`${D.FONTS[r.head][0]} / ${D.FONTS[r.body][0]}`], [`Body ${r.base} px · headline ${Math.round(r.h1)} px`], [`Line height ${r.lh.toFixed(2)} · ${r.measure} characters · ${r.para} em`]],
  },

  layout: {
    title: () => 'Layout · homepage hero',
    body(L, s, lock) {
      const cols = D.ELS.map(([k, n]) => `<div class="gd-elrow"><b>${n}</b>${stepper(`cols.${k}.0`, 'Start column', 1, 12, 1, lock.has('cols'))}${stepper(`cols.${k}.1`, 'Span', 1, 12, 1, lock.has('cols'))}</div>`).join('');
      const gaps = D.GAPS.map(([k, n]) => stepper(`gaps.${k}`, n, 0, 160, 4, lock.has('gaps'), ' px')).join('');
      return `<div class="gd-pagewrap" data-wrap><div class="gd-page" data-page>
          <div class="gd-cols" aria-hidden="true">${'<i></i>'.repeat(12)}</div>
          <div class="gd-hero" data-hero><div data-el="head"><p class="gd-eyeb">Fresh every morning</p><h3 data-gap="eye">Bread worth getting up for</h3></div>
            <p data-el="text" data-gap="h2t">Sourdough, buns and pastries baked by hand before sunrise, a short walk from your door.</p>
            <div data-el="btn" data-gap="t2b"><span class="gd-cta">Order for pickup</span></div>
            <div data-el="img" class="gd-photo"></div></div>
          <div class="gd-next" data-gap="sec"><div>Sourdough</div><div>Pastries</div><div>Cakes to order</div></div>
        </div></div>
        ${lock.has('cols') ? '' : `<div class="gd-els">${cols}</div>`}
        ${lock.has('gaps') ? '' : `<div class="mk-grid gd-gaps">${gaps}</div>`}
        <ul class="mk-chips" data-checks></ul>`;
    },
    live(host, L, s) {
      const r = D.layout(s), page = $('[data-page]', host), wrap = $('[data-wrap]', host);
      page.style.padding = `${s.gaps.pad}px`;
      for (const [k] of D.ELS) { const e = $(`[data-el="${k}"]`, host), [st, sp] = s.cols[k]; e.style.gridColumn = `${st} / span ${sp}`; }
      ['head', 'text', 'btn'].forEach((k, i) => { $(`[data-el="${k}"]`, host).style.gridRow = String(i + 1); });
      $('[data-el="img"]', host).style.gridRow = '1 / span 3';
      $$('[data-gap]', host).forEach(e => { e.style.marginTop = `${s.gaps[e.dataset.gap]}px`; });
      $('.gd-cols', host).style.inset = `${s.gaps.pad}px`;
      const lockCols = (L.lock || []).includes('cols');
      $('[data-checks]', host).innerHTML = (lockCols ? [[r.on8, 'every gap a multiple of 8'], [r.grouped, 'related items grouped'], [r.apart, 'sections clearly apart']] : [[r.sameStart, 'left edges line up'], [r.imgStart === 7 && r.imgEnd === 12, 'photo in columns 7–12'], [!r.overlap && r.inGrid, 'no overlap, inside the grid']]).map(chip).join('');
      requestAnimationFrame(() => { page.style.transform = ''; const k = Math.min(1, wrap.clientWidth / 960); page.style.transform = `scale(${k})`; wrap.style.height = `${page.offsetHeight * k}px`; });
    },
    log: (r, L) => (L.lock || []).includes('cols') ? [[`Gaps ${D.GAPS.map(([k]) => r.gaps[k]).join(' · ')} px`], [r.on8 ? 'All on the 8-point scale' : 'Some gaps off the scale', r.on8 ? 'ok' : 'bad']] : [[`Left edges ${r.sameStart ? 'aligned' : 'not aligned'}`, r.sameStart ? 'ok' : 'bad'], [`Photo: columns ${r.imgStart}–${r.imgEnd}`], [r.overlap ? 'Text and photo overlap' : 'No overlap', r.overlap ? 'bad' : 'ok']],
  },

  crop: {
    title: () => 'Crop · café portrait',
    body(L, s) {
      return `<div class="gd-crop"><div class="gd-full" data-full></div><div class="gd-out"><span class="mk-lab">Result</span><div class="gd-res" data-res></div></div></div>
        <div class="mk-field">${lab('Shape')}${seg('aspect', Object.keys(D.ASPECTS).map(k => [k, { '1:1': '1:1 square', '4:5': '4:5 feed post', '9:16': '9:16 story', '16:9': '16:9 banner' }[k]]), s.aspect, false, 'Crop shape')}</div>
        <div class="mk-grid">${slider('size', 'Zoom', 20, 100, 1, false, '%')}${slider('x', 'Left – right', 0, 100, 1, false, '%')}${slider('y', 'Up – down', 0, 100, 1, false, '%')}</div>
        <ul class="mk-chips" data-checks></ul>`;
    },
    live(host, L, s) {
      const r = D.crop(s), { w: W, h: H } = D.SCENE;
      const thirds = [1, 2].map(i => `<line x1="${r.x + r.w * i / 3}" y1="${r.y}" x2="${r.x + r.w * i / 3}" y2="${r.y + r.h}"/><line x1="${r.x}" y1="${r.y + r.h * i / 3}" x2="${r.x + r.w}" y2="${r.y + r.h * i / 3}"/>`).join('');
      const safe = s.aspect === '9:16' ? `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h * 0.14}" class="gd-unsafe"/><rect x="${r.x}" y="${r.y + r.h * 0.75}" width="${r.w}" height="${r.h * 0.25}" class="gd-unsafe"/>` : '';
      $('[data-full]', host).innerHTML = scene(`0 0 ${W} ${H}`, `<path d="M0 0H${W}V${H}H0Z M${r.x} ${r.y}v${r.h}h${r.w}v${-r.h}Z" fill="rgba(10,12,20,.55)" fill-rule="evenodd"/>${safe}<g class="gd-thirds">${thirds}</g><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" class="gd-frame"/>`);
      const out = $('[data-res]', host); out.innerHTML = scene(`${r.x} ${r.y} ${r.w} ${r.h}`);
      requestAnimationFrame(() => { const box = out.parentElement, a = r.w / r.h, w = Math.min(box.clientWidth, 300 * a); out.style.width = `${w}px`; out.style.height = `${w / a}px`; });
      $('[data-checks]', host).innerHTML = [[r.inFrame, 'face well inside'], [Math.abs(r.v - 1 / 3) <= 0.05, 'face on the top third'], [r.thirds <= 0.05, 'face on a thirds crossing'], ...(s.aspect === '9:16' ? [[r.v >= 0.14 && r.v <= 0.75, 'face in the safe zone']] : [])].map(chip).join('');
    },
    log: r => [[`${r.aspect} · ${Math.round(r.w)} × ${Math.round(r.h)}`], [`Face at ${Math.round(r.u * 100)}% across, ${Math.round(r.v * 100)}% down`]],
  },

  res: {
    title: () => 'Image check · resolution',
    body(L, s) {
      return `<div class="mk-field">${lab('Job', false, 'gd-doc')}<select id="gd-doc" data-k="doc">${Object.entries(D.DOCS).map(([k, [n]]) => opt(k, n, s.doc)).join('')}</select></div>
        <fieldset class="mk-field"><legend class="mk-lab">Photo</legend><div class="gd-imgs">${Object.entries(D.IMAGES).map(([k, [n, w, h]]) => `<button type="button" class="gd-img" data-set="img" data-v="${k}" role="radio" aria-checked="${s.img === k}"><b>${esc(n)}</b><span>${w.toLocaleString('en-US')} × ${h.toLocaleString('en-US')} px</span><small>${(w * h / 1e6).toFixed(1)} megapixels</small></button>`).join('')}</div></fieldset>
        <div class="gd-meter" data-meter aria-live="polite"></div>`;
    },
    live(host, L, s) {
      $$('[data-set="img"]', host).forEach(b => b.setAttribute('aria-checked', String(b.dataset.v === s.img)));
      const r = D.res(s), el = $('[data-meter]', host);
      if (r.kind === 'print') {
        const zone = r.ppi >= 300 ? ['ok', 'Sharp in the hand'] : r.ppi >= 240 ? ['ok', 'Fine for a poster'] : r.ppi >= 150 ? ['warn', 'Soft up close: posters only'] : ['bad', 'Blurry and pixelated'];
        el.innerHTML = `<div class="gd-big ${zone[0]}"><b>${Math.round(r.ppi)}</b><span>pixels per inch</span></div><p>${r.px.toLocaleString('en-US')} px ÷ ${r.inches.toFixed(1)} in = <b>${Math.round(r.ppi)} PPI</b>. ${zone[1]}.</p>
          <div class="gd-scale" aria-hidden="true"><i style="left:${Math.min(100, r.ppi / 400 * 100)}%"></i><span>0</span><span>150</span><span>240</span><span>300</span><span>400+</span></div>`;
      } else {
        const zone = r.ratio < 1 ? ['bad', 'Too small: it will be stretched and blurry'] : r.ratio <= 2 ? ['ok', 'Sharp, even on high-density screens'] : ['warn', 'Bigger than needed: slow to download'];
        el.innerHTML = `<div class="gd-big ${zone[0]}"><b>${r.ratio.toFixed(2)}×</b><span>the display width</span></div><p>${r.px.toLocaleString('en-US')} px for a 1920 px banner, about <b>${kb(r.kb)}</b> as a JPEG. ${zone[1]}.</p>`;
      }
    },
    log: r => [[D.DOCS[r.doc][0]], [`${D.IMAGES[r.img][0]}: ${r.kind === 'print' ? `${Math.round(r.ppi)} PPI` : `${r.ratio.toFixed(2)}× · ${kb(r.kb)}`}`]],
  },

  print: {
    title: () => 'Print preflight · A5 flyer',
    body(L, s) {
      return `<div class="gd-print"><div class="gd-flyer" data-flyer></div>
        <div class="gd-pctrl">
          <div class="mk-field">${lab('Colour mode')}${seg('mode', [['rgb', 'RGB (screen)'], ['cmyk', 'CMYK (print)']], s.mode, false, 'Colour mode')}</div>
          <div class="mk-field">${lab('Bleed', false, 'gd-bleed')}<select id="gd-bleed" data-k="bleed" data-num>${[0, 1, 3, 5].map(v => opt(v, `${v} mm`, s.bleed)).join('')}</select></div>
          <label class="mk-check"><input type="checkbox" data-k="extend"${s.extend ? ' checked' : ''}><span>Background fills the bleed</span></label>
          ${slider('safe', 'Text distance from the edge', 0, 10, 1, false, ' mm')}
          <div class="mk-field">${lab('Fonts')}${seg('fonts', [['embed', 'Embedded'], ['missing', 'Not embedded']], s.fonts, false, 'Fonts')}</div>
          <div class="mk-field">${lab('Export as', false, 'gd-fmt')}<select id="gd-fmt" data-k="format">${Object.entries(D.FORMATS_PRINT).map(([k, n]) => opt(k, n, s.format)).join('')}</select></div>
        </div></div>
        <ul class="gd-pre" data-pre aria-live="polite"></ul>`;
    },
    live(host, L, s) {
      $$('[data-set]', host).forEach(b => b.setAttribute('aria-checked', String(String(s[b.dataset.set]) === b.dataset.v)));
      const r = D.print(s), k = 1.5, W = 148, H = 210, B = 5, bl = s.bleed, sf = s.safe;
      const bgCol = s.mode === 'cmyk' ? '#3f7a5a' : '#21b36b';
      const bx = s.extend ? B - bl : B, bw = s.extend ? W + 2 * bl : W;
      $('[data-flyer]', host).innerHTML = `<svg viewBox="0 0 ${(W + 2 * B) * k} ${(H + 2 * B) * k}" role="img" aria-label="Flyer with trim, bleed and safe lines"><g transform="scale(${k})">
        <rect x="0" y="0" width="${W + 2 * B}" height="${H + 2 * B}" fill="#f3f1ec"/>
        <rect x="${bx}" y="${bx}" width="${bw}" height="${s.extend ? H + 2 * bl : H}" fill="${bgCol}"/>
        <circle cx="${B + W * 0.72}" cy="${B + H * 0.3}" r="38" fill="#f2c14e" opacity=".9"/>
        <text x="${B + sf}" y="${B + sf + 14}" font-family="Georgia, serif" font-size="15" font-weight="700" fill="#fff">Juniper Bakery</text>
        <text x="${B + sf}" y="${B + H - sf - 16}" font-family="Helvetica, Arial, sans-serif" font-size="8.5" fill="#fff">Fresh bread every morning</text>
        <text x="${B + sf}" y="${B + H - sf - 4}" font-family="Helvetica, Arial, sans-serif" font-size="8.5" fill="#fff">12 Mill Lane · 7 a.m. – 2 p.m.</text>
        ${bl ? `<rect x="${B - bl}" y="${B - bl}" width="${W + 2 * bl}" height="${H + 2 * bl}" class="gd-bleedl"/>` : ''}
        <rect x="${B}" y="${B}" width="${W}" height="${H}" class="gd-trim"/>
        <rect x="${B + 5}" y="${B + 5}" width="${W - 10}" height="${H - 10}" class="gd-safel"/></g></svg>
        <ul class="gd-key"><li><i class="k-bleed"></i>Bleed</li><li><i class="k-trim"></i>Trim</li><li><i class="k-safe"></i>Safe area (5 mm)</li></ul>`;
      $('[data-pre]', host).innerHTML = r.issues.length ? r.issues.map(t => `<li class="bad">${esc(t)}</li>`).join('') : '<li class="ok">All preflight checks passed.</li>';
    },
    log: r => [[`${r.mode.toUpperCase()} · bleed ${r.bleed} mm · ${D.FORMATS_PRINT[r.format]}`], [r.issues.length ? `${r.issues.length} problem${r.issues.length > 1 ? 's' : ''} found` : 'Accepted by the printer', r.issues.length ? 'bad' : 'ok']],
  },

  web: {
    title: () => 'Export · bakery homepage images',
    body(L, s) {
      return `<div class="mk-scroll"><table class="mk-table gd-web"><thead><tr><th>Image</th><th>Format</th><th>Quality</th><th>Size</th></tr></thead><tbody>${D.ASSETS.map(a => `<tr data-asset="${a.id}"><th scope="row"><b>${esc(a.name)}</b><small>${esc(a.note)}</small><span class="gd-issue" data-warn="${a.id}"></span></th>
          <td><select data-k="${a.id}.f" aria-label="${esc(a.name)} format">${Object.entries(D.WEBFMT).map(([k, n]) => opt(k, n, s[a.id].f)).join('')}</select></td>
          <td><span class="gd-q"><input type="range" min="10" max="100" step="5" data-k="${a.id}.q" aria-label="${esc(a.name)} quality"><output data-out="${a.id}.q"></output></span></td>
          <td data-size="${a.id}"></td></tr>`).join('')}</tbody></table></div>
        <div class="mk-total"><span class="mk-lab">Page weight</span><span class="mk-tbar" aria-hidden="true"><i data-tbar></i></span><b data-total></b></div>`;
    },
    live(host, L, s) {
      const r = D.web(s);
      for (const row of r.rows) {
        $(`[data-size="${row.id}"]`, host).textContent = row.kb == null ? 'not possible' : kb(row.kb);
        $(`[data-warn="${row.id}"]`, host).textContent = row.issues.join(' · ');
        const q = $(`[data-k="${row.id}.q"]`, host); q.disabled = !(row.f === 'jpg' || row.f === 'webp');
      }
      const t = $('[data-tbar]', host); t.style.width = `${Math.min(100, r.total / 1000 * 100)}%`; t.classList.toggle('over', r.total >= 500);
      $('[data-total]', host).textContent = `${kb(r.total)} · budget 500 KB`;
    },
    log: r => [[`Total ${kb(r.total)}`, r.total < 500 ? 'ok' : 'bad'], [r.rows.map(x => `${x.name.split(' ')[0]} ${D.WEBFMT[x.f]}`).join(' · ')], ...(r.clean ? [] : [[r.rows.find(x => x.issues.length).issues[0], 'bad']])],
  },
};

// ── The tool panel ──────────────────────────────────────────────────────────
function Tool(host, L, onRun) {
  const T = TOOLS[L.tool], lock = new Set(L.lock || []);
  let s = clone(L.start), runs = 0;
  host.innerHTML = `<div class="mk gdt" data-tool="${L.tool}">
    <div class="con-bar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="con-title">${esc(T.title(L))}</span><span class="con-state" data-state>ready</span></div>
    <div class="mk-body" data-body></div>
    <div class="mk-go"><button type="button" class="btn mk-run" data-run>${esc(L.action)}</button></div>
    <ol class="mk-log" data-log aria-label="Results" aria-live="polite"><li class="mk-empty">Results appear here.</li></ol></div>`;
  const body = $('[data-body]', host), log = $('[data-log]', host);
  const locked = p => lock.has(p.split('.')[0]);
  const live = () => {
    // Every slider and readout shows the current value.
    $$('input[type="range"][data-k]', body).forEach(i => { const v = getPath(s, i.dataset.k); if (v !== undefined && +i.value !== v) i.value = v; });
    $$('[data-out]', body).forEach(o => { const v = getPath(s, o.dataset.out); o.textContent = `${typeof v === 'number' && !Number.isInteger(v) ? +v.toFixed(2) : v}${o.dataset.unit || ''}`; });
    $$('[data-set]', body).forEach(b => b.setAttribute('aria-checked', String(String(getPath(s, b.dataset.set)) === b.dataset.v)));
    T.live(body, L, s);
  };
  const draw = () => { body.innerHTML = T.body(L, s, lock); live(); };
  function run() {
    const r = D.run(L.tool, s); runs++;
    const met = L.tasks.map((t, k) => { try { return t.check(r) ? k + 1 : 0; } catch (e) { return 0; } }).filter(Boolean);
    const li = document.createElement('li');
    li.innerHTML = `<b>Check ${runs}</b>${T.log(r, L).map(([t, c]) => `<span class="${c || ''}">${esc(t)}</span>`).join('')}<span class="${met.length ? 'ok' : 'dim'}">${met.length ? `Meets task${met.length > 1 ? 's' : ''} ${met.join(', ')}` : 'Meets none of the tasks yet'}</span>`;
    $('.mk-empty', log)?.remove(); log.prepend(li); while (log.children.length > 6) log.lastElementChild.remove();
    onRun(r);
  }
  body.addEventListener('input', e => {
    const el = e.target, k = el.dataset.k; if (!k || locked(k) || el.tagName === 'SELECT' || el.type === 'checkbox') return;
    setPath(s, k, el.type === 'range' ? +el.value : el.value); live();
  });
  body.addEventListener('change', e => {
    const el = e.target, k = el.dataset.k; if (!k || locked(k)) return;
    if (el.type === 'checkbox') setPath(s, k, el.checked);
    else if (el.tagName === 'SELECT') setPath(s, k, 'num' in el.dataset ? +el.value : el.value);
    else return;
    live();
  });
  body.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.set) { if (locked(b.dataset.set)) return; const cur = getPath(s, b.dataset.set); setPath(s, b.dataset.set, typeof cur === 'number' ? +b.dataset.v : b.dataset.v); live(); }
    else if (b.dataset.inc) { const p = b.dataset.inc; if (locked(p)) return; setPath(s, p, Math.min(+b.dataset.max, Math.max(+b.dataset.min, getPath(s, p) + +b.dataset.d))); live(); }
  });
  body.addEventListener('keydown', e => {
    const b = e.target.closest('[role="radio"]'); if (!b || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    const all = $$('[role="radio"]', b.parentElement).filter(x => !x.disabled), i = all.indexOf(b), n = all[(i + (e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 1) + all.length) % all.length];
    e.preventDefault(); n.focus(); n.click();
  });
  $('[data-run]', host).addEventListener('click', run);
  let rt = 0; const onResize = () => { clearTimeout(rt); rt = setTimeout(() => { if (host.isConnected) live(); else removeEventListener('resize', onResize); }, 120); };
  addEventListener('resize', onResize);
  this.reset = () => { s = clone(L.start); runs = 0; log.innerHTML = '<li class="mk-empty">Results appear here.</li>'; draw(); };
  this.setState = t => { $('[data-state]', host).textContent = t; };
  this.apply = patch => { for (const [k, v] of Object.entries(patch)) s[k] = clone(v); draw(); };
  this.run = run;
  this.state = () => s;
  this.focus = () => $('input:not([disabled]), select:not([disabled]), button:not([disabled])', body)?.focus({ preventScroll: true });
  host.tool = this;
  draw();
}

// ── Course page ─────────────────────────────────────────────────────────────
function renderCourse(root) {
  const d = done(), n = LESSONS.filter(l => d.has(l.id)).length, next = nextUp(), cert = OpsCerts.get().design;
  const go = next ? `<a class="btn${cert ? ' ghost' : ''}" href="#design-${next.id}">${n ? `Continue: ${next.no} ${esc(next.title)}` : 'Start lesson 1.1'}</a>` : `<a class="btn ghost" href="#design-${LESSONS[0].id}">Start again</a>`;
  root.innerHTML = `<div class="lx gd-course" data-track="gfx">
    <div class="thead lx-head"><div class="wrap">
      <div class="thead-row"><span class="hb-ico t-ico">${palette}</span>
        <div class="t-text"><p class="pg-eye">Graphic Design track · Course</p><h1>Learn Graphic Design</h1><p>Design for a small bakery and learn the rules professionals use. ${LESSONS.length} short lessons in working tools: colour and contrast, type, grids and spacing, cropping, print files and web images.</p></div>
        <dl class="t-stats"><div><dt>lessons done</dt><dd>${n}/${LESSONS.length}</dd></div><div><dt>modules</dt><dd>${MODULES.length}</dd></div><div><dt>minutes in all</dt><dd>${LESSONS.reduce((x, l) => x + l.mins, 0)}</dd></div></dl></div>
      <div class="lx-sum">
        <div class="lx-prog"><div class="lx-bar" aria-hidden="true">${MODULES.map(md => { const ls = LESSONS.filter(l => l.mod === md.id); return `<span><i style="width:${ls.filter(l => d.has(l.id)).length / ls.length * 100}%"></i></span>`; }).join('')}</div>
          <p><b>${n} of ${LESSONS.length}</b> lessons done${n === LESSONS.length ? ' · course complete' : ''}</p></div>
        <div class="lx-go">${cert ? '<a class="btn" href="#cert-design">Your certificate</a>' : ''}${go}<button type="button" class="btn ghost" data-ref>Quick reference</button></div>
      </div>
    </div></div>
    <div class="wrap lx-body">
      <ol class="lx-mods">${MODULES.map((md, i) => {
        const ls = LESSONS.filter(l => l.mod === md.id), k = ls.filter(l => d.has(l.id)).length;
        return `<li class="lx-mod${k === ls.length ? ' full' : ''}"><header><span class="lx-mn">${String(i + 1).padStart(2, '0')}</span><div><h2>${esc(md.name)}</h2><p>${esc(md.blurb)}</p></div><span class="lx-mc">${k}/${ls.length}</span></header>
          <ol class="lx-ls">${ls.map(l => { const ok = d.has(l.id), isNext = next && l.id === next.id; return `<li><a href="#design-${l.id}" class="${ok ? 'ok' : ''}${isNext ? ' next' : ''}"><span class="no">${l.no}</span><b>${esc(l.title)}</b><span class="min">${l.mins} min</span><span class="st">${ok ? tick + '<span class="vh">done</span>' : isNext ? 'Next' : ''}</span></a></li>`; }).join('')}</ol></li>`;
      }).join('')}</ol>
      <div class="gd-cvpromo" data-cvpromo></div>
      <section class="lx-cheat" id="gd-ref" aria-labelledby="gd-ref-h">
        <div class="tpanel-intro"><h2 id="gd-ref-h">Quick reference</h2><p>The numbers and rules of thumb from the course.</p></div>
        <div class="lx-cheat-grid">${REF.map(([h, rows]) => `<div class="g-cmds"><table><caption>${esc(h)}</caption><tbody>${rows.map(([c, t]) => `<tr><td>${esc(c)}</td><td>${esc(t)}</td></tr>`).join('')}</tbody></table></div>`).join('')}</div>
      </section>
      <section class="lx-after">
        <div><p class="kick">After the course</p><h2>Design something real</h2><p>Make a flyer or a social post for a local shop, a club or yourself, using what you learned: a quiet palette with one accent, two fonts, a grid, and files the printer or the web will accept. Finish all ${LESSONS.length} lessons here to earn your Graphic Design certificate.</p></div>
        <div class="lx-after-go"><a class="btn" href="#cert-design">Graphic Design certificate</a><a class="btn ghost" href="#certificates">All certificates</a></div>
      </section>
    </div></div>`;
  window.OpsCanvaCourse?.promo(root.querySelector('[data-cvpromo]'));
  root.querySelector('[data-ref]').addEventListener('click', () => $('#gd-ref').scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }));
}

// ── Lesson ──────────────────────────────────────────────────────────────────
function openLesson(l, root) {
  const i = LESSONS.indexOf(l), prev = LESSONS[i - 1], next = LESSONS[i + 1], md = MODULES[l.modIndex];
  const RUN = 'ops-run:gd-' + l.id;
  const load = () => { try { const v = JSON.parse(localStorage.getItem(RUN)); return v && v.v === 1 && Array.isArray(v.done) ? v.done : null; } catch (e) { return null; } };
  const save = () => { try { localStorage.setItem(RUN, JSON.stringify({ v: 1, done: st.done })); } catch (e) { /* storage blocked */ } };
  const clearRun = () => { try { localStorage.removeItem(RUN); } catch (e) { /* ignore */ } };
  const st = { done: l.tasks.map((t, k) => !!load()?.[k]), shown: new Set(), complete: false };
  root.innerHTML = `<div class="wrap"><div class="case lx-lesson mk-lesson gd-lesson" data-track="gfx">
    <aside class="ticket">
      <a class="tk-back" href="#design">← All lessons</a>
      <div class="tk-id"><span>Lesson ${l.no}</span><span>${esc(md.name)}</span><span>~${l.mins} min</span>${done().has(l.id) ? '<span class="lx-badge">Completed</span>' : ''}</div>
      <h1 class="tk-title">${esc(l.title)}</h1>
      <div class="tk-body">${l.intro.map(p => `<p>${p}</p>`).join('')}</div>
      <div class="g-cmds lx-keys ph-keys"><table><caption>In this lesson</caption><tbody>${l.keys.map(([c, t]) => `<tr><td>${esc(c)}</td><td>${esc(t)}</td></tr>`).join('')}</tbody></table></div>
      <h2 class="tk-h">Your turn <span id="gd-count"></span></h2>
      <button type="button" class="btn sm lx-jump" data-jump>Go to the tool ↓</button>
      <ol class="tk-obj lx-tasks" id="gd-tasks"></ol>
      <p class="tk-how">Each task is checked when you press <b>${esc(l.action)}</b>. Stuck? <b>Show me</b> gives the answer.</p>
      <section class="tk-learned" id="gd-done" hidden><h2 class="tk-h">Lesson complete</h2><ul class="lx-recap">${l.recap.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
        ${next ? `<a class="btn" href="#design-${next.id}">Next: ${next.no} ${esc(next.title)} →</a>` : `<a class="btn" href="#cert-design">You finished the course · get your certificate</a>`}</section>
      <nav class="lx-pn" aria-label="Lessons">${prev ? `<a href="#design-${prev.id}"><small>Previous</small>${prev.no} ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="nx" href="#design-${next.id}"><small>Next</small>${next.no} ${esc(next.title)}</a>` : ''}</nav>
      <div class="tk-actions"><button type="button" class="btn ghost sm" id="gd-reset">Reset the tool</button></div>
    </aside>
    <section class="mk-wrap" aria-label="Design tool" id="gd-tool"></section>
  </div></div>`;
  const list = root.querySelector('#gd-tasks');
  let tool = null;
  const render = () => {
    list.innerHTML = l.tasks.map((t, k) => { const ok = st.done[k]; const help = ok ? '' : st.shown.has(k) ? `<span class="lx-ans ph-ans">${esc(t.how)}</span>` : `<button type="button" class="lx-show" data-show="${k}">Show me</button>`; return `<li class="${ok ? 'done' : ''}"><span class="tk-box" aria-hidden="true"></span><span>${t.text}${help}</span><span class="vh">${ok ? '(done)' : '(to do)'}</span></li>`; }).join('');
    const n = st.done.filter(Boolean).length; root.querySelector('#gd-count').textContent = `${n}/${l.tasks.length}`;
    tool?.setState(n === l.tasks.length ? 'complete' : `${n}/${l.tasks.length} done`);
    if (n === l.tasks.length && !st.complete) finish();
  };
  const finish = () => {
    st.complete = true; root.querySelector('#gd-done').hidden = false; clearRun();
    if (!done().has(l.id)) {
      OpsDesign.add(l.id); emit(l.id);
      const ls = LESSONS.filter(x => x.mod === l.mod);
      if (ls.every(x => done().has(x.id))) window.OpsShell?.toast(`Module ${l.modIndex + 1} complete · ${md.name}`, next ? `${LESSONS.filter(x => done().has(x.id)).length} of ${LESSONS.length} lessons done.` : 'You finished every design lesson.', { tag: 'DONE', link: ['#design', 'See the course'], ms: 8000 });
    }
    setTimeout(() => { const t = root.querySelector('.ticket'), d = root.querySelector('#gd-done'); if (t && d && t.scrollHeight > t.clientHeight + 4) t.scrollTo({ top: d.offsetTop - t.offsetTop - 12, behavior: 'smooth' }); }, 60);
  };
  const onRun = r => { let changed = false; l.tasks.forEach((t, k) => { if (!st.done[k]) { try { if (t.check(r)) { st.done[k] = true; changed = true; } } catch (e) { console.error(e); } } }); if (changed) { save(); render(); } };
  tool = new Tool(root.querySelector('#gd-tool'), l, onRun);
  render();
  list.addEventListener('click', e => { const s = e.target.closest('[data-show]'); if (s) { st.shown.add(+s.dataset.show); render(); } });
  root.querySelector('#gd-reset').addEventListener('click', () => tool.reset());
  root.querySelector('[data-jump]').addEventListener('click', () => { root.querySelector('.mk-wrap').scrollIntoView({ block: 'start' }); tool.focus(); });
}

// ── Home page banner ────────────────────────────────────────────────────────
function promo(el) {
  if (!el) return;
  const n = LESSONS.filter(l => done().has(l.id)).length, next = nextUp();
  el.innerHTML = `<a class="lx-promo" data-track="gfx" href="#design${next && n ? '-' + next.id : ''}">
    <div class="lx-pt"><div><h2>${n ? (next ? 'Keep learning graphic design' : 'Graphic design course complete') : 'New: learn graphic design'}</h2>
      <p>${n ? (next ? `${n} of ${LESSONS.length} lessons done. Next: <b>${next.no} ${esc(next.title)}</b>.` : `All ${LESSONS.length} lessons done. The quick reference is always there.`) : `${LESSONS.length} lessons in working tools: colour and contrast, type, grids and spacing, cropping, print files and web images.`}</p></div></div>
    <div class="lx-pm"><span class="lx-bar" aria-hidden="true">${MODULES.map(md => { const ls = LESSONS.filter(l => l.mod === md.id); return `<span><i style="width:${ls.filter(l => done().has(l.id)).length / ls.length * 100}%"></i></span>`; }).join('')}</span><span class="btn">${n ? (next ? 'Continue' : 'Open the course') : 'Start lesson 1'}</span></div>
  </a>`;
}

function render(root, id) {
  const l = id && LESSONS.find(x => x.id === id);
  if (l) openLesson(l, root); else renderCourse(root);
  return l ? `${l.title} · Learn Graphic Design` : 'Learn Graphic Design';
}
window.OpsDesignCourse = { render, promo, LESSONS, MODULES, count: () => LESSONS.filter(l => done().has(l.id)).length, Tool };
})();
