// Ops Lab · Designing in Canva: the practice editor, the course page (#canva) and the lesson screen (#canva-ID).
// The editor works the way Canva does (side panels, a toolbar for the selected element, Position, Effects, Brand,
// Resize, Download and Share) using the operations in canva-lessons.js. Ops Lab is not affiliated with Canva.
(() => {
const D = OpsCanvaData;
const { MODULES, LESSONS, REF, O, FONTS } = D;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tick = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const done = () => OpsCanva.get();
const emit = (id, source = 'local') => window.dispatchEvent(new CustomEvent('ops-canva', { detail: { source, id } }));
const nextUp = () => LESSONS.find(l => !done().has(l.id)) || null;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const opt = (v, label, cur) => `<option value="${esc(v)}"${String(cur) === String(v) ? ' selected' : ''}>${esc(label)}</option>`;
const editIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 16l2.5-6 2 4 1.5-2.5L16 16z"/><circle cx="9" cy="8" r="1.2"/></svg>';
const PANEL_ICONS = {
  create: '<path d="M12 5v14M5 12h14"/>', templates: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  elements: '<circle cx="8" cy="8" r="3.5"/><rect x="13" y="4.5" width="7" height="7" rx="1.5"/><path d="M8 13l4 7H4z"/><path d="M16.5 13.5l3.5 3.5-3.5 3.5-3.5-3.5z"/>', text: '<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
  position: '<path d="M12 3v18M3 12h18"/><rect x="7" y="7" width="10" height="10" rx="1.5"/>', brand: '<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.2l5.9-.9z"/>',
  resize: '<path d="M4 9V4h5M20 15v5h-5M4 4l7 7M20 20l-7-7"/>', download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 11l7.6-4M8.2 13l7.6 4"/>', animate: '<path d="M5 19c4-1 6-5 7-9s3-6 7-6"/><circle cx="5" cy="19" r="1.5"/>',
};
const ico = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PANEL_ICONS[k]}</svg>`;

// ── Pictures used in designs ────────────────────────────────────────────────
const PIC = {
  bread: '<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice"><rect width="400" height="400" fill="#c98f5a"/><rect y="250" width="400" height="150" fill="#8a5a36"/><path d="M0 250h400" stroke="#6e4528" stroke-width="6"/><ellipse cx="140" cy="255" rx="110" ry="58" fill="#b8763b"/><ellipse cx="140" cy="240" rx="104" ry="50" fill="#d39a58"/><path d="M80 225q20-12 40 0M120 218q20-12 40 0M160 222q20-12 40 0" stroke="#f3d29b" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="285" cy="275" rx="80" ry="46" fill="#9c5f2c"/><ellipse cx="285" cy="262" rx="74" ry="40" fill="#c1813f"/><path d="M240 255l90-10" stroke="#ecc48a" stroke-width="7" stroke-linecap="round"/><circle cx="330" cy="90" r="60" fill="#f6e3c4" opacity=".35"/></svg>',
  cafe: '<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice"><rect width="400" height="400" fill="#dcc2a2"/><rect x="30" y="40" width="150" height="190" rx="6" fill="#f6efe0" stroke="#7a5638" stroke-width="8"/><path d="M105 40v190M30 135h150" stroke="#7a5638" stroke-width="6"/><rect x="230" y="90" width="150" height="8" fill="#7a5638"/><ellipse cx="265" cy="80" rx="22" ry="11" fill="#c98a4a"/><ellipse cx="330" cy="81" rx="26" ry="10" fill="#b8763b"/><rect x="230" y="170" width="150" height="8" fill="#7a5638"/><ellipse cx="270" cy="160" rx="26" ry="11" fill="#d39a58"/><circle cx="335" cy="160" r="12" fill="#a9682f"/><rect y="300" width="400" height="100" fill="#6b4a32"/><path d="M220 300q-10-60 20-90q-40 20-30 90z" fill="#5f8a4e"/></svg>',
};
const ICONS = {
  wheat: '<path d="M50 92V30M50 40c-10-4-14-14-12-22 10 2 14 12 12 22zM50 40c10-4 14-14 12-22-10 2-14 12-12 22zM50 58c-12-4-17-16-14-25 11 3 16 14 14 25zM50 58c12-4 17-16 14-25-11 3-16 14-14 25zM50 76c-12-4-17-16-14-25 11 3 16 14 14 25zM50 76c12-4 17-16 14-25-11 3-16 14-14 25z"/>',
  croissant: '<path d="M12 64c6-22 22-36 38-36s32 14 38 36c-8 6-18 4-22-4-4 10-12 14-16 14s-12-4-16-14c-4 8-14 10-22 4z"/><path d="M34 44l8 24M50 30v40M66 44l-8 24"/>',
  cup: '<path d="M22 40h48v22a20 20 0 0 1-20 20h-8a20 20 0 0 1-20-20z"/><path d="M70 46h6a10 10 0 0 1 0 20h-8M30 88h44M40 30c0-6 6-6 6-12M52 30c0-6 6-6 6-12"/>',
  star: '<path d="M50 6l9 16 18-4-3 18 16 9-16 9 3 18-18-4-9 16-9-16-18 4 3-18-16-9 16-9-3-18 18 4z" fill="#E8B04B"/><text x="50" y="57" text-anchor="middle" font-family="Georgia, serif" font-size="17" font-weight="700" fill="#3B2A20" stroke="none">NEW</text>',
};
const LOGO = '<svg viewBox="0 0 300 108" aria-label="Juniper Bakery logo"><circle cx="50" cy="54" r="44" fill="#B4532A"/><path d="M50 84V30M50 40c-8-3-11-11-9-18 8 2 11 10 9 18zM50 40c8-3 11-11 9-18-8 2-11 10-9 18zM50 56c-9-3-13-12-11-20 9 2 13 11 11 20zM50 56c9-3 13-12 11-20-9 2-13 11-11 20z" fill="none" stroke="#F6EBDD" stroke-width="3.5" stroke-linecap="round"/><text x="108" y="62" font-family="Georgia, serif" font-size="46" font-weight="700" fill="#3B2A20">Juniper</text><text x="110" y="88" font-family="Helvetica, Arial, sans-serif" font-size="16" letter-spacing="6" fill="#B4532A">BAKERY</text></svg>';
const effectCSS = (e, k) => {
  if (e.kind === 'text') {
    switch (e.effect) {
      case 'shadow': return `text-shadow:${4 * k}px ${6 * k}px ${10 * k}px rgba(0,0,0,.55);`;
      case 'lift': return `text-shadow:0 ${6 * k}px ${22 * k}px rgba(0,0,0,.45);`;
      case 'hollow': return `color:transparent;-webkit-text-stroke:${Math.max(1, 3 * k)}px ${e.color};`;
      case 'outline': return `-webkit-text-stroke:${Math.max(1, 6 * k)}px #000;paint-order:stroke fill;`;
      case 'background': return `background:rgba(20,14,10,.72);padding:${8 * k}px ${14 * k}px;box-decoration-break:clone;-webkit-box-decoration-break:clone;`;
      case 'neon': return `text-shadow:0 0 ${8 * k}px ${e.color},0 0 ${24 * k}px ${e.color};`;
    }
    return '';
  }
  return e.effect === 'shadow' ? `filter:drop-shadow(${8 * k}px ${14 * k}px ${18 * k}px rgba(0,0,0,.4));` : '';
};
function elHTML(e, k, opts = {}) {
  const pos = `left:${e.x * k}px;top:${e.y * k}px;width:${e.w * k}px;${e.kind === 'text' ? '' : `height:${e.h * k}px;`}z-index:${e.z};opacity:${e.opacity / 100};${e.flip ? 'transform:scaleX(-1);' : ''}`;
  const sel = opts.sel?.includes(e.id) ? ' sel' : '';
  const attrs = opts.static ? '' : ` data-el="${e.id}"`;
  let inner = '';
  if (e.kind === 'text') {
    const t = `font-family:${FONTS[e.font][1].replace(/"/g, "'")};font-size:${e.fs * k}px;font-weight:${e.weight};color:${e.color};text-align:${e.align};`;
    return `<div class="cv-el cv-text${sel}${e.locked ? ' locked' : ''}"${attrs} style="${pos}${t}"><span style="${effectCSS(e, k)}">${esc(e.text)}</span></div>`;
  }
  if (e.kind === 'shape') inner = `<i class="cv-shape s-${e.shape}" style="background:${e.fill}"></i>`;
  if (e.kind === 'image') inner = e.src === 'portrait' ? (e.removed ? '<img src="img/person.webp" alt="" draggable="false">' : `${PIC.cafe}<img src="img/person.webp" alt="" draggable="false">`) : PIC[e.src];
  if (e.kind === 'icon') inner = `<svg viewBox="0 0 100 100" fill="none" stroke="#3B2A20" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${ICONS[e.icon]}</svg>`;
  if (e.kind === 'logo') inner = LOGO;
  return `<div class="cv-el cv-${e.kind}${e.kind === 'image' && e.src === 'portrait' ? ' cv-portrait' + (e.removed ? ' cut' : '') : ''}${sel}${e.locked ? ' locked' : ''}"${attrs} style="${pos}${effectCSS(e, k)}">${inner}</div>`;
}
const boardHTML = (size, bg, els, k, opts = {}) => `<div class="cv-board${opts.anim && opts.anim !== 'none' ? ' anim-' + opts.anim : ''}" ${opts.static ? '' : 'data-board '}style="width:${size.w * k}px;height:${size.h * k}px;background:${bg}">${els.map(e => elHTML(e, k, opts)).join('')}</div>`;
const nameOf = e => e.kind === 'text' ? `“${e.text.length > 26 ? e.text.slice(0, 25) + '…' : e.text}”` : e.kind === 'shape' ? `${{ square: 'Square', circle: 'Circle', pill: 'Rounded rectangle' }[e.shape]}` : e.kind === 'image' ? { bread: 'Photo: loaves', cafe: 'Photo: café', portrait: 'Photo: baker' }[e.src] : e.kind === 'icon' ? `Graphic: ${e.icon}` : 'Logo';

// ── The editor ──────────────────────────────────────────────────────────────
function Editor(host, L, onRun) {
  let s = L.start(), sel = [], tab = L.panels[0], runs = 0, k = 1, drag = null;
  const panels = L.panels;
  host.innerHTML = `<div class="mk cv" data-tool="canva">
    <div class="con-bar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="con-title">Practice editor · works like Canva</span><span class="con-state" data-state>ready</span></div>
    <div class="cv-app">
      <nav class="cv-rail" role="tablist" aria-label="Editor panels">${panels.map(p => `<button type="button" role="tab" data-tab="${p}" aria-selected="${p === tab}">${ico(p)}<span>${D.P[p]}</span></button>`).join('')}</nav>
      <section class="cv-panel" data-panel aria-live="polite"></section>
      <div class="cv-main"><div class="cv-bar" data-bar role="toolbar" aria-label="Edit the selection"></div><div class="cv-stage" data-stage></div><p class="cv-hint" data-hint></p></div>
    </div>
    <div class="mk-go"><button type="button" class="btn mk-run" data-run>Check my design</button></div>
    <ol class="mk-log" data-log aria-label="Results" aria-live="polite"><li class="mk-empty">Results appear here.</li></ol></div>`;
  const P = $('[data-panel]', host), bar = $('[data-bar]', host), stage = $('[data-stage]', host), log = $('[data-log]', host);
  const find = id => s.els.find(e => e.id === id);
  const selEls = () => sel.map(find).filter(Boolean);

  // Canvas
  function drawCanvas() {
    if (!s.size) { stage.innerHTML = '<div class="cv-empty"><b>No design yet</b><span>Choose a size in Create a design.</span></div>'; return; }
    const availW = Math.max(200, stage.clientWidth - 32), maxH = Math.min(520, Math.max(300, innerHeight * 0.6));
    k = Math.min(availW / s.size.w, maxH / s.size.h);
    stage.innerHTML = boardHTML(s.size, s.page.bg, s.els, k, { sel, anim: L.panels.includes('animate') ? s.anim : null }) + `<p class="cv-size">${esc(s.size.name)} · ${s.size.w} × ${s.size.h} px${sel[0] === 'page' ? ' · page selected' : ''}</p>`;
    $('[data-board]', stage).classList.toggle('page-sel', sel[0] === 'page');
  }
  // Toolbar for the selection
  function colourPicker(target, cur) {
    const group = (title, list) => list.length ? `<p>${title}</p><div class="cv-sws">${list.map(c => `<button type="button" class="cv-sw" data-colour="${c}" data-target="${target}" style="background:${c}" aria-label="${c}" title="${c}"></button>`).join('')}</div>` : '';
    return `<details class="cv-pick"><summary aria-label="Colour"><i style="background:${cur}"></i>Colour</summary><div class="cv-pop">${group('Brand colours', s.brand.colours)}${group('Default colours', D.DEFAULT_COLOURS)}<form data-hexform="${target}"><input type="text" name="hex" placeholder="#B4532A" aria-label="Hex colour code" autocomplete="off" spellcheck="false"><button type="submit" class="btn sm">Apply</button></form></div></details>`;
  }
  const common = e => `<label class="cv-tr" title="Transparency">${editIconT}<input type="range" min="0" max="100" step="5" value="${e.opacity}" data-prop="opacity" aria-label="Transparency"><output>${e.opacity}</output></label>
    <button type="button" class="cv-tb" data-act="lock" aria-pressed="${e.locked}">${e.locked ? 'Unlock' : 'Lock'}</button><button type="button" class="cv-tb" data-act="dup">Duplicate</button><button type="button" class="cv-tb" data-act="del">Delete</button>`;
  const editIconT = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2h4v4H2zM10 2h4v4h-4zM6 6h4v4H6zM2 10h4v4H2zM10 10h4v4h-4z" fill="currentColor" opacity=".7"/></svg>';
  function drawBar() {
    const es = selEls();
    if (!s.size) { bar.innerHTML = ''; return; }
    if (sel[0] === 'page') { bar.innerHTML = `<span class="cv-what">Page</span>${colourPicker('page', s.page.bg)}`; return; }
    if (!es.length) { bar.innerHTML = '<span class="cv-what dim">Click something on the page to edit it. Shift-click to select several; click the empty page for its colour.</span>'; return; }
    if (es.length > 1) {
      const grouped = es[0].group && es.every(e => e.group === es[0].group);
      bar.innerHTML = `<span class="cv-what">${es.length} selected</span><button type="button" class="cv-tb" data-act="tidy"${es.length < 3 ? ' disabled' : ''}>Tidy up</button><button type="button" class="cv-tb" data-act="${grouped ? 'ungroup' : 'group'}">${grouped ? 'Ungroup' : 'Group'}</button><span class="cv-note">Align elements is in Position</span>`;
      return;
    }
    const e = es[0];
    if (e.locked) { bar.innerHTML = `<span class="cv-what">${esc(nameOf(e))} · locked</span><button type="button" class="cv-tb" data-act="lock" aria-pressed="true">Unlock</button>`; return; }
    if (e.kind === 'text') {
      bar.innerHTML = `<input type="text" class="cv-txt" data-prop="text" value="${esc(e.text)}" aria-label="Text">
        <select data-prop="font" aria-label="Font">${Object.entries(FONTS).map(([id, [n]]) => opt(id, n, e.font)).join('')}</select>
        <span class="cv-num"><button type="button" data-fs="-4" aria-label="Smaller">−</button><input type="number" min="8" max="400" value="${Math.round(e.fs)}" data-prop="fs" aria-label="Font size"><button type="button" data-fs="4" aria-label="Bigger">+</button></span>
        ${colourPicker('color', e.color)}
        <button type="button" class="cv-tb b" data-act="bold" aria-pressed="${e.weight >= 700}" aria-label="Bold">B</button>
        <select data-prop="align" aria-label="Alignment">${['left', 'center', 'right'].map(a => opt(a, { left: 'Align left', center: 'Centre', right: 'Align right' }[a], e.align)).join('')}</select>
        <select data-prop="effect" aria-label="Effects">${Object.entries(D.EFFECTS).map(([v, n]) => opt(v, v === 'none' ? 'Effects: none' : `Effects: ${n}`, e.effect)).join('')}</select>${common(e)}`;
    } else if (e.kind === 'shape') bar.innerHTML = `<span class="cv-what">${esc(nameOf(e))}</span>${colourPicker('fill', e.fill)}${common(e)}`;
    else if (e.kind === 'image') bar.innerHTML = `<span class="cv-what">${esc(nameOf(e))}</span>${e.src === 'portrait' ? `<button type="button" class="cv-tb" data-act="bgremove"${e.removed ? ' disabled' : ''}>${editIcon}${e.removed ? 'Background removed' : 'Edit: BG Remover'}</button>` : ''}<select data-prop="effect" aria-label="Effects">${opt('none', 'Effects: none', e.effect)}${opt('shadow', 'Effects: Shadow', e.effect)}</select><button type="button" class="cv-tb" data-act="flip" aria-pressed="${e.flip}">Flip</button>${common(e)}`;
    else bar.innerHTML = `<span class="cv-what">${esc(nameOf(e))}</span>${common(e)}`;
  }
  // Side panels
  function drawPanel() {
    $$('[data-tab]', host).forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
    const one = selEls().length === 1 ? selEls()[0] : null, many = selEls().length > 1;
    let h = '';
    if (tab === 'create') h = `<h3>Create a design</h3><div class="cv-list">${Object.entries(D.SIZES).map(([id, [n, w, ht]]) => `<button type="button" class="cv-item" data-create="${id}"><b>${esc(n)}</b><small>${w} × ${ht} px</small></button>`).join('')}</div>
      <h4>Custom size</h4><form class="cv-custom" data-custom><label>Width<input type="number" name="w" min="40" max="8000" value="1080"></label><span>×</span><label>Height<input type="number" name="h" min="40" max="8000" value="1080"></label><span>px</span><button type="submit" class="btn sm">Create new design</button></form>`;
    if (tab === 'templates') h = `<h3>Templates</h3>${s.size?.id === 'igpost' ? `<div class="cv-tpls">${Object.entries(D.TEMPLATES).map(([id, t]) => `<button type="button" class="cv-tpl" data-tpl="${id}"><span class="cv-mini">${boardHTML({ w: 1080, h: 1080 }, t.bg, t.els, 0.13, { static: true })}</span><b>${esc(t.name)}</b></button>`).join('')}</div>` : '<p class="cv-p">Templates shown here are for Instagram posts.</p>'}`;
    if (tab === 'elements') h = `<h3>Elements</h3><h4>Shapes</h4><div class="cv-grid">${D.ELEMENTS.shapes.map(([id, n]) => `<button type="button" class="cv-chip" data-add="shape" data-what="${id}"><i class="cv-shape s-${id}"></i><span>${n}</span></button>`).join('')}</div>
      <h4>Graphics</h4><div class="cv-grid">${D.ELEMENTS.graphics.map(([id, n]) => `<button type="button" class="cv-chip" data-add="icon" data-what="${id}"><svg viewBox="0 0 100 100" fill="none" stroke="#3B2A20" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${ICONS[id]}</svg><span>${n}</span></button>`).join('')}</div>
      <h4>Photos</h4><div class="cv-grid">${D.ELEMENTS.photos.map(([id, n]) => `<button type="button" class="cv-chip ph" data-add="image" data-what="${id}">${PIC[id]}<span>${n}</span></button>`).join('')}</div>`;
    if (tab === 'text') h = `<h3>Text</h3>${Object.entries(D.TEXT_PRESETS).map(([id, [t, fs, w]]) => `<button type="button" class="cv-textadd" data-add="text" data-what="${id}" style="font-size:${fs / 4.4}px;font-weight:${w}">${esc(t)}</button>`).join('')}<p class="cv-p">Click any text on the page to change its words, font, size, colour and effects in the toolbar.</p>`;
    if (tab === 'position') {
      const layers = [...s.els].sort((a, b) => b.z - a.z);
      h = `<h3>Position</h3><h4>Align to page</h4><div class="cv-aligns">${[['left', 'Left'], ['center', 'Centre'], ['right', 'Right'], ['top', 'Top'], ['middle', 'Middle'], ['bottom', 'Bottom']].map(([a, n]) => `<button type="button" class="cv-tb" data-alignpage="${a}"${one ? '' : ' disabled'}>${n}</button>`).join('')}</div>
        <h4>Align elements <small>select several first</small></h4><div class="cv-aligns">${[['left', 'Left'], ['center', 'Centre'], ['right', 'Right'], ['top', 'Top'], ['middle', 'Middle'], ['bottom', 'Bottom']].map(([a, n]) => `<button type="button" class="cv-tb" data-alignsel="${a}"${many ? '' : ' disabled'}>${n}</button>`).join('')}<button type="button" class="cv-tb" data-act="tidy"${selEls().length >= 3 ? '' : ' disabled'}>Tidy up</button></div>
        <h4>Layers <small>top of the list is in front</small></h4><ol class="cv-layers">${layers.map(e => `<li class="${sel.includes(e.id) ? 'on' : ''}"><button type="button" class="cv-layer" data-pick="${e.id}">${esc(nameOf(e))}${e.locked ? ' <small>locked</small>' : ''}${e.group ? ' <small>grouped</small>' : ''}</button></li>`).join('')}</ol>
        <div class="cv-aligns">${[['forward', 'Forward'], ['backward', 'Backward'], ['front', 'To front'], ['back', 'To back']].map(([a, n]) => `<button type="button" class="cv-tb" data-layer="${a}"${one ? '' : ' disabled'}>${n}</button>`).join('')}</div>`;
    }
    if (tab === 'brand') h = `<h3>Brand Kit</h3><h4>Brand colours</h4><div class="cv-sws big">${s.brand.colours.map(c => `<span class="cv-bc"><i style="background:${c}"></i><code>${c}</code><button type="button" data-uncolour="${c}" aria-label="Remove ${c}">×</button></span>`).join('') || '<span class="cv-p">No colours yet.</span>'}</div>
      <form class="cv-hexadd" data-brandcolour><input type="text" name="hex" placeholder="#B4532A" aria-label="Brand colour hex code" autocomplete="off" spellcheck="false"><button type="submit" class="btn sm">Add colour</button></form>
      <h4>Brand fonts</h4><label class="cv-f">Heading<select data-brandfont="head">${opt('', 'Choose…', s.brand.head)}${Object.entries(FONTS).map(([id, [n]]) => opt(id, n, s.brand.head)).join('')}</select></label><label class="cv-f">Body<select data-brandfont="body">${opt('', 'Choose…', s.brand.body)}${Object.entries(FONTS).map(([id, [n]]) => opt(id, n, s.brand.body)).join('')}</select></label>
      <h4>Logos</h4>${s.brand.logo ? `<div class="cv-logoprev">${LOGO}</div><button type="button" class="btn sm ghost" data-add="logo">Add logo to design</button>` : '<button type="button" class="btn sm ghost" data-act="uploadlogo">Upload logo (juniper-logo.svg)</button>'}
      <h4>Use it</h4><button type="button" class="btn sm" data-act="applybrand"${s.brand.colours.length ? '' : ' disabled'}>Apply brand to this design</button><p class="cv-p">Recolours text and shapes to the nearest brand colour and sets headings and body text to the brand fonts.</p>`;
    if (tab === 'resize') h = `<h3>Resize</h3><fieldset class="cv-radios"><legend>Resize to</legend>${['igstory', 'fbpost', 'yt', 'a5'].map(id => `<label><input type="radio" name="cv-rs" value="${id}"${id === host._rs ? ' checked' : ''}> ${esc(D.SIZES[id][0])} <small>${D.SIZES[id][1]} × ${D.SIZES[id][2]}</small></label>`).join('')}</fieldset>
      <div class="cv-aligns"><button type="button" class="btn sm" data-resize="copy">Copy & resize</button><button type="button" class="btn sm ghost" data-resize="this">Resize</button></div>
      <h4>Your designs</h4><div class="cv-copies"><figure><span class="cv-mini">${boardHTML(s.size, s.page.bg, s.els, 150 / Math.max(s.size.w, s.size.h), { static: true })}</span><figcaption>${esc(s.size.name)}<small>this design</small></figcaption></figure>${s.copies.map(c => `<figure><span class="cv-mini">${boardHTML(c.size, c.bg, c.els, 150 / Math.max(c.size.w, c.size.h), { static: true })}</span><figcaption>${esc(c.size.name)}<small>copy</small></figcaption></figure>`).join('')}</div>`;
    if (tab === 'download') {
      const ft = host._ft || 'png';
      h = `<h3>Download</h3><h4>Design</h4><div class="cv-aligns">${Object.entries(D.JOBS).map(([id, j]) => `<button type="button" class="cv-tb" data-job="${id}" aria-pressed="${s.job === id}">${esc(j.name)}</button>`).join('')}</div>
        <label class="cv-f">File type<select data-ft>${Object.entries(D.FILETYPES).map(([id, [n]]) => opt(id, n, ft)).join('')}</select></label><p class="cv-p">${esc(D.FILETYPES[ft][1])}</p>
        ${ft === 'png' || ft === 'svg' ? `<label class="mk-check"><input type="checkbox" data-opt="transparent"${host._tr ? ' checked' : ''}><span>Transparent background <small>Canva Pro</small></span></label>` : ''}
        ${ft === 'pdfprint' ? `<label class="mk-check"><input type="checkbox" data-opt="marks"${host._mk ? ' checked' : ''}><span>Crop marks and bleed</span></label>` : ''}
        <button type="button" class="btn sm" data-act="download">Download</button>
        <h4>Downloaded</h4><ul class="cv-dl">${s.downloads.map(d => `<li><b>${esc(D.JOBS[d.job].name)}</b>${esc(D.FILETYPES[d.type][0])}${d.transparent ? ' · transparent' : ''}${d.marks ? ' · crop marks and bleed' : ''}${d.type === 'mp4' || d.type === 'gif' ? ` · ${d.anim === 'none' ? 'no animation' : D.ANIMS[d.anim]}` : ''}</li>`).join('') || '<li class="dim">Nothing yet.</li>'}</ul>`;
    }
    if (tab === 'animate') h = `<h3>Animate</h3><p class="cv-p">Page animations play when the design is shown as a video or presentation.</p><div class="cv-aligns">${Object.entries(D.ANIMS).map(([id, n]) => `<button type="button" class="cv-tb" data-anim="${id}" aria-pressed="${s.anim === id}">${n}</button>`).join('')}</div>`;
    if (tab === 'share') h = `<h3>Share</h3><h4>People</h4>${Object.entries(D.PEOPLE).map(([id, [n, role]]) => `<div class="cv-person"><span class="cv-av">${n[0]}</span><span><b>${n}</b><small>${esc(role)}</small></span><select data-perm="${id}" aria-label="${n}’s access">${opt('', s.share.people[id] ? 'Remove' : 'Not invited', '')}${Object.entries(D.PERMS).map(([p, pn]) => opt(p, pn, s.share.people[id] || '')).join('')}</select></div>`).join('')}
      <h4>Collaboration link</h4><label class="cv-f">Access<select data-link>${opt('restricted', 'Only people invited', s.share.link)}${opt('anyone', 'Anyone with the link', s.share.link)}</select></label>${s.share.link === 'anyone' ? `<label class="cv-f">They<select data-linkperm>${Object.entries(D.PERMS).map(([p, pn]) => opt(p, pn.toLowerCase(), s.share.perm)).join('')}</select></label>` : ''}<p class="cv-p">${s.share.link === 'anyone' ? `Anyone with the link ${D.PERMS[s.share.perm].toLowerCase()}.` : 'Only you and the people invited can open it.'}</p>`;
    P.innerHTML = h;
  }
  const hint = () => { $('[data-hint]', host).textContent = s.size ? 'Drag to move. Arrow keys nudge the selection (Shift for bigger steps). Delete removes it.' : ''; };
  const redraw = () => { drawCanvas(); drawBar(); drawPanel(); hint(); };
  const change = () => { drawCanvas(); drawPanel(); };

  // Selection and dragging on the page
  stage.addEventListener('pointerdown', e => {
    const elx = e.target.closest('[data-el]'), board = e.target.closest('[data-board]'); if (!board) return;
    if (!elx) { sel = ['page']; drawCanvas(); drawBar(); drawPanel(); return; }
    const id = elx.dataset.el;
    if (e.shiftKey) { sel = sel.filter(x => x !== 'page'); sel = sel.includes(id) ? sel.filter(x => x !== id) : [...sel, id]; drawCanvas(); drawBar(); drawPanel(); return; }
    if (!sel.includes(id)) { sel = [id]; drawCanvas(); drawBar(); drawPanel(); }
    const moving = O.withGroups(s, sel).filter(x => !x.locked); if (!moving.length) return;
    drag = { x0: e.clientX, y0: e.clientY, start: moving.map(m => [m, m.x, m.y]), moved: false };
    stage.setPointerCapture?.(e.pointerId); e.preventDefault();
  });
  stage.addEventListener('pointermove', e => {
    if (!drag) return; let dx = (e.clientX - drag.x0) / k, dy = (e.clientY - drag.y0) / k;
    if (!drag.moved && Math.hypot(dx * k, dy * k) < 4) return; drag.moved = true;
    // Snap the moving group's centre to the page centre, as Canva's guides do.
    const [m0, x0, y0] = drag.start[0], b = D.box(m0), snap = 8 / k; let gx = false, gy = false;
    if (drag.start.length === 1) { const cx = x0 + dx + b.w / 2, cy = y0 + dy + b.h / 2; if (Math.abs(cx - s.size.w / 2) < snap) { dx += s.size.w / 2 - cx; gx = true; } if (Math.abs(cy - s.size.h / 2) < snap) { dy += s.size.h / 2 - cy; gy = true; } }
    for (const [m, x, y] of drag.start) { m.x = Math.round(x + dx); m.y = Math.round(y + dy); const node = $(`[data-el="${m.id}"]`, stage); if (node) { node.style.left = `${m.x * k}px`; node.style.top = `${m.y * k}px`; } }
    const board = $('[data-board]', stage); board.classList.toggle('gx', gx); board.classList.toggle('gy', gy);
  });
  const endDrag = () => { if (!drag) return; const moved = drag.moved; drag = null; if (moved) { drawCanvas(); drawPanel(); } };
  stage.addEventListener('pointerup', endDrag); stage.addEventListener('pointercancel', endDrag);
  stage.tabIndex = 0;
  stage.setAttribute('aria-label', 'Design page');
  stage.addEventListener('keydown', e => {
    const es = O.withGroups(s, sel.filter(x => x !== 'page')).filter(x => !x.locked); if (!es.length) return;
    const step = e.shiftKey ? 10 : 1, mv = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (mv) { e.preventDefault(); es.forEach(x => { x.x += mv[0]; x.y += mv[1]; }); drawCanvas(); }
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); sel.forEach(id => O.remove(s, id)); sel = []; redraw(); }
  });

  // Toolbar
  bar.addEventListener('input', e => {
    const p = e.target.dataset.prop, el0 = selEls()[0]; if (!p || !el0) return;
    if (p === 'text') { O.set(s, el0.id, { text: e.target.value }); change(); }
    else if (p === 'opacity') { O.set(s, el0.id, { opacity: +e.target.value }); e.target.nextElementSibling.textContent = e.target.value; drawCanvas(); }
    else if (p === 'fs') { const v = +e.target.value; if (v >= 8) { O.set(s, el0.id, { fs: v }); drawCanvas(); } }
  });
  bar.addEventListener('change', e => { const p = e.target.dataset.prop, el0 = selEls()[0]; if (!p || !el0 || !['font', 'align', 'effect'].includes(p)) return; O.set(s, el0.id, { [p]: e.target.value }); drawCanvas(); drawPanel(); });
  function setColour(target, hex) {
    const h = D.normHex(hex); if (!h) return false;
    if (target === 'page') O.page(s, { bg: h }); else { const el0 = selEls()[0]; if (el0) O.set(s, el0.id, { [target]: h }); }
    redraw(); return true;
  }
  host.addEventListener('submit', e => {
    e.preventDefault(); const f = e.target;
    if (f.dataset.hexform) { if (!setColour(f.dataset.hexform, f.hex.value)) f.hex.setCustomValidity('Use a 6-digit hex code like #B4532A'), f.hex.reportValidity(); }
    else if ('custom' in f.dataset) { const w = +f.w.value, h = +f.h.value; if (w >= 40 && h >= 40) { O.create(s, 'custom', { w, h }); sel = []; redraw(); } }
    else if ('brandcolour' in f.dataset) { if (D.normHex(f.hex.value)) { O.brandColour(s, f.hex.value); drawPanel(); $('[data-brandcolour] input', host)?.focus(); } else { f.hex.setCustomValidity('Use a 6-digit hex code like #B4532A'); f.hex.reportValidity(); } }
  });
  host.addEventListener('input', e => { if (e.target.name === 'hex') e.target.setCustomValidity(''); });
  host.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled || !host.contains(b)) return;
    const el0 = selEls()[0], d = b.dataset;
    if (d.tab) { tab = d.tab; drawPanel(); return; }
    if (d.colour) { setColour(d.target, d.colour); return; }
    if (d.fs) { if (el0) { O.set(s, el0.id, { fs: Math.max(8, el0.fs + +d.fs) }); drawCanvas(); drawBar(); } return; }
    if (d.create) { O.create(s, d.create); sel = []; redraw(); return; }
    if (d.tpl) { O.template(s, d.tpl); sel = []; redraw(); return; }
    if (d.add) { const id = O.add(s, d.add, d.what); sel = [id]; redraw(); return; }
    if (d.pick) { sel = [d.pick]; redraw(); return; }
    if (d.alignpage && el0) { O.alignPage(s, el0.id, d.alignpage); change(); return; }
    if (d.alignsel) { O.alignSel(s, sel, d.alignsel); change(); return; }
    if (d.layer && el0) { O.layer(s, el0.id, d.layer); change(); return; }
    if (d.uncolour) { O.brandUncolour(s, d.uncolour); drawPanel(); return; }
    if (d.resize) { const id = $('input[name="cv-rs"]:checked', host)?.value; if (!id) { P.querySelector('fieldset')?.classList.add('need'); return; } host._rs = id; O.resize(s, id, d.resize === 'copy'); sel = []; redraw(); return; }
    if (d.job) { O.job(s, d.job); sel = []; redraw(); return; }
    if (d.anim) { O.animate(s, d.anim); drawCanvas(); drawPanel(); return; }
    const a = d.act; if (!a) return;
    if (a === 'lock' && el0) O.set(s, el0.id, { locked: !el0.locked });
    else if (a === 'dup' && el0) sel = [O.duplicate(s, el0.id)];
    else if (a === 'del' && el0) { O.remove(s, el0.id); sel = []; }
    else if (a === 'bold' && el0) O.set(s, el0.id, { weight: el0.weight >= 700 ? 400 : 700 });
    else if (a === 'flip' && el0) O.set(s, el0.id, { flip: !el0.flip });
    else if (a === 'bgremove' && el0) O.removeBg(s, el0.id);
    else if (a === 'tidy') O.tidy(s, sel);
    else if (a === 'group') O.group(s, sel);
    else if (a === 'ungroup' && el0) O.ungroup(s, el0.id);
    else if (a === 'uploadlogo') O.brandLogo(s);
    else if (a === 'applybrand') O.applyBrand(s);
    else if (a === 'download') { if (!s.job) return; O.download(s, { type: host._ft || 'png', transparent: !!host._tr && ['png', 'svg'].includes(host._ft || 'png'), marks: !!host._mk && host._ft === 'pdfprint' }); }
    redraw();
  });
  P.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.brandfont) { s.brand[t.dataset.brandfont] = t.value; return; }
    if ('ft' in t.dataset) { host._ft = t.value; drawPanel(); return; }
    if (t.dataset.opt === 'transparent') { host._tr = t.checked; return; }
    if (t.dataset.opt === 'marks') { host._mk = t.checked; return; }
    if (t.dataset.perm) { if (t.value) O.invite(s, t.dataset.perm, t.value); else delete s.share.people[t.dataset.perm]; drawPanel(); return; }
    if ('link' in t.dataset) { O.link(s, t.value, s.share.perm); drawPanel(); return; }
    if ('linkperm' in t.dataset) { O.link(s, s.share.link, t.value); drawPanel(); return; }
    if (t.name === 'cv-rs') host._rs = t.value;
  });
  $$('[role="tab"]', host).forEach(t => t.addEventListener('keydown', e => { if (!['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return; const all = $$('[role="tab"]', host), i = all.indexOf(t), n = all[(i + (e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 1) + all.length) % all.length]; e.preventDefault(); n.focus(); n.click(); }));

  function run() {
    const r = D.run(s); runs++;
    const met = L.tasks.map((t, i) => { try { return t.check(r) ? i + 1 : 0; } catch (err) { return 0; } }).filter(Boolean);
    const li = document.createElement('li');
    const lines = [s.size ? `${s.size.name} · ${s.els.length} element${s.els.length === 1 ? '' : 's'}` : 'No design yet'];
    if (s.copies.length) lines.push(`Copies: ${s.copies.map(c => c.size.name).join(', ')}`);
    if (s.downloads.length) lines.push(`${s.downloads.length} download${s.downloads.length > 1 ? 's' : ''}`);
    if (Object.keys(s.share.people).length) lines.push(`Shared with ${Object.entries(s.share.people).map(([p, v]) => `${D.PEOPLE[p][0]} (${D.PERMS[v].toLowerCase()})`).join(', ')}`);
    li.innerHTML = `<b>Check ${runs}</b>${lines.map(t => `<span>${esc(t)}</span>`).join('')}<span class="${met.length ? 'ok' : 'dim'}">${met.length ? `Meets task${met.length > 1 ? 's' : ''} ${met.join(', ')}` : 'Meets none of the tasks yet'}</span>`;
    $('.mk-empty', log)?.remove(); log.prepend(li); while (log.children.length > 6) log.lastElementChild.remove();
    onRun(r);
  }
  $('[data-run]', host).addEventListener('click', run);
  let rt = 0; const onResize = () => { clearTimeout(rt); rt = setTimeout(() => { if (host.isConnected) drawCanvas(); else removeEventListener('resize', onResize); }, 120); };
  addEventListener('resize', onResize);
  this.reset = () => { s = L.start(); sel = []; runs = 0; host._ft = host._tr = host._mk = host._rs = undefined; log.innerHTML = '<li class="mk-empty">Results appear here.</li>'; redraw(); };
  this.setState = t => { $('[data-state]', host).textContent = t; };
  this.apply = fn => { fn(s); sel = []; redraw(); };
  this.run = run;
  this.state = () => s;
  this.focus = () => $('[role="tab"]', host)?.focus({ preventScroll: true });
  host.tool = this;
  requestAnimationFrame(redraw);
}

// ── Course page ─────────────────────────────────────────────────────────────
function renderCourse(root) {
  const d = done(), n = LESSONS.filter(l => d.has(l.id)).length, next = nextUp(), cert = OpsCerts.get().canva;
  const go = next ? `<a class="btn${cert ? ' ghost' : ''}" href="#canva-${next.id}">${n ? `Continue: ${next.no} ${esc(next.title)}` : 'Start lesson 1.1'}</a>` : `<a class="btn ghost" href="#canva-${LESSONS[0].id}">Start again</a>`;
  root.innerHTML = `<div class="lx cv-course" data-track="gfx">
    <div class="thead lx-head"><div class="wrap">
      <div class="thead-row"><span class="hb-ico t-ico">${editIcon}</span>
        <div class="t-text"><p class="pg-eye">Graphic Design track · Course</p><h1>Designing in Canva</h1><p>Learn the Canva features designers use every day: sizes, templates, layers, text effects, alignment, BG Remover, Brand Kit, resizing, downloads and sharing. ${LESSONS.length} lessons in a practice editor that works like Canva, so you can learn before you open it.</p></div>
        <dl class="t-stats"><div><dt>lessons done</dt><dd>${n}/${LESSONS.length}</dd></div><div><dt>modules</dt><dd>${MODULES.length}</dd></div><div><dt>minutes in all</dt><dd>${LESSONS.reduce((x, l) => x + l.mins, 0)}</dd></div></dl></div>
      <div class="lx-sum">
        <div class="lx-prog"><div class="lx-bar" aria-hidden="true">${MODULES.map(md => { const ls = LESSONS.filter(l => l.mod === md.id); return `<span><i style="width:${ls.filter(l => d.has(l.id)).length / ls.length * 100}%"></i></span>`; }).join('')}</div>
          <p><b>${n} of ${LESSONS.length}</b> lessons done${n === LESSONS.length ? ' · course complete' : ''}</p></div>
        <div class="lx-go">${cert ? '<a class="btn" href="#cert-canva">Your certificate</a>' : ''}${go}<button type="button" class="btn ghost" data-ref>Quick reference</button></div>
      </div>
    </div></div>
    <div class="wrap lx-body">
      <p class="cv-disclaim">Ops Lab is independent and not affiliated with, endorsed by or sponsored by Canva. “Canva” is a trademark of Canva Pty Ltd. Menu names match Canva at the time of writing and may move as Canva updates its editor. Features marked Pro need a paid Canva plan.</p>
      <ol class="lx-mods">${MODULES.map((md, i) => {
        const ls = LESSONS.filter(l => l.mod === md.id), k = ls.filter(l => d.has(l.id)).length;
        return `<li class="lx-mod${k === ls.length ? ' full' : ''}"><header><span class="lx-mn">${String(i + 1).padStart(2, '0')}</span><div><h2>${esc(md.name)}</h2><p>${esc(md.blurb)}</p></div><span class="lx-mc">${k}/${ls.length}</span></header>
          <ol class="lx-ls">${ls.map(l => { const ok = d.has(l.id), isNext = next && l.id === next.id; return `<li><a href="#canva-${l.id}" class="${ok ? 'ok' : ''}${isNext ? ' next' : ''}"><span class="no">${l.no}</span><b>${esc(l.title)}</b><span class="min">${l.mins} min</span><span class="st">${ok ? tick + '<span class="vh">done</span>' : isNext ? 'Next' : ''}</span></a></li>`; }).join('')}</ol></li>`;
      }).join('')}</ol>
      <section class="lx-cheat" id="cv-ref" aria-labelledby="cv-ref-h">
        <div class="tpanel-intro"><h2 id="cv-ref-h">Quick reference</h2><p>Sizes, shortcuts and which file to download.</p></div>
        <div class="lx-cheat-grid">${REF.map(([h, rows]) => `<div class="g-cmds"><table><caption>${esc(h)}</caption><tbody>${rows.map(([c, t]) => `<tr><td>${esc(c)}</td><td>${esc(t)}</td></tr>`).join('')}</tbody></table></div>`).join('')}</div>
      </section>
      <section class="lx-after">
        <div><p class="kick">After the course</p><h2>Open Canva and make it real</h2><p>Sign up free at canva.com, set up a Brand Kit for a real business or project, and make a post, a story and a flyer from one design. Also in this track: <a href="#design">Learn Graphic Design</a>, the rules behind good layouts. Finish all ${LESSONS.length} lessons here to earn your certificate.</p></div>
        <div class="lx-after-go"><a class="btn" href="#cert-canva">Canva course certificate</a><a class="btn ghost" href="#design">Graphic design fundamentals</a></div>
      </section>
    </div></div>`;
  root.querySelector('[data-ref]').addEventListener('click', () => $('#cv-ref').scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }));
}

// ── Lesson ──────────────────────────────────────────────────────────────────
function openLesson(l, root) {
  const i = LESSONS.indexOf(l), prev = LESSONS[i - 1], next = LESSONS[i + 1], md = MODULES[l.modIndex];
  const RUN = 'ops-run:cv-' + l.id;
  const load = () => { try { const v = JSON.parse(localStorage.getItem(RUN)); return v && v.v === 1 && Array.isArray(v.done) ? v.done : null; } catch (e) { return null; } };
  const save = () => { try { localStorage.setItem(RUN, JSON.stringify({ v: 1, done: st.done })); } catch (e) { /* storage blocked */ } };
  const clearRun = () => { try { localStorage.removeItem(RUN); } catch (e) { /* ignore */ } };
  const st = { done: l.tasks.map((t, k) => !!load()?.[k]), shown: new Set(), complete: false };
  root.innerHTML = `<div class="wrap"><div class="case lx-lesson mk-lesson cv-lesson" data-track="gfx">
    <aside class="ticket">
      <a class="tk-back" href="#canva">← All lessons</a>
      <div class="tk-id"><span>Lesson ${l.no}</span><span>${esc(md.name)}</span><span>~${l.mins} min</span>${done().has(l.id) ? '<span class="lx-badge">Completed</span>' : ''}</div>
      <h1 class="tk-title">${esc(l.title)}</h1>
      <div class="tk-body">${l.intro.map(p => `<p>${p}</p>`).join('')}</div>
      <div class="g-cmds lx-keys ph-keys"><table><caption>In Canva</caption><tbody>${l.keys.map(([c, t]) => `<tr><td>${esc(c)}</td><td>${esc(t)}</td></tr>`).join('')}</tbody></table></div>
      <h2 class="tk-h">Your turn <span id="cv-count"></span></h2>
      <button type="button" class="btn sm lx-jump" data-jump>Go to the editor ↓</button>
      <ol class="tk-obj lx-tasks" id="cv-tasks"></ol>
      <p class="tk-how">Tasks are checked when you press <b>Check my design</b>. Stuck? <b>Show me</b> tells you where to click.</p>
      <section class="tk-learned" id="cv-done" hidden><h2 class="tk-h">Lesson complete</h2><ul class="lx-recap">${l.recap.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
        ${next ? `<a class="btn" href="#canva-${next.id}">Next: ${next.no} ${esc(next.title)} →</a>` : `<a class="btn" href="#cert-canva">You finished the course · get your certificate</a>`}</section>
      <nav class="lx-pn" aria-label="Lessons">${prev ? `<a href="#canva-${prev.id}"><small>Previous</small>${prev.no} ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="nx" href="#canva-${next.id}"><small>Next</small>${next.no} ${esc(next.title)}</a>` : ''}</nav>
      <div class="tk-actions"><button type="button" class="btn ghost sm" id="cv-reset">Reset the editor</button></div>
    </aside>
    <section class="mk-wrap" aria-label="Practice editor" id="cv-tool"></section>
  </div></div>`;
  const list = root.querySelector('#cv-tasks');
  let tool = null;
  const render = () => {
    list.innerHTML = l.tasks.map((t, k) => { const ok = st.done[k]; const help = ok ? '' : st.shown.has(k) ? `<span class="lx-ans ph-ans">${esc(t.how)}</span>` : `<button type="button" class="lx-show" data-show="${k}">Show me</button>`; return `<li class="${ok ? 'done' : ''}"><span class="tk-box" aria-hidden="true"></span><span>${t.text}${help}</span><span class="vh">${ok ? '(done)' : '(to do)'}</span></li>`; }).join('');
    const n = st.done.filter(Boolean).length; root.querySelector('#cv-count').textContent = `${n}/${l.tasks.length}`;
    tool?.setState(n === l.tasks.length ? 'complete' : `${n}/${l.tasks.length} done`);
    if (n === l.tasks.length && !st.complete) finish();
  };
  const finish = () => {
    st.complete = true; root.querySelector('#cv-done').hidden = false; clearRun();
    if (!done().has(l.id)) {
      OpsCanva.add(l.id); emit(l.id);
      const ls = LESSONS.filter(x => x.mod === l.mod);
      if (ls.every(x => done().has(x.id))) window.OpsShell?.toast(`Module ${l.modIndex + 1} complete · ${md.name}`, next ? `${LESSONS.filter(x => done().has(x.id)).length} of ${LESSONS.length} lessons done.` : 'You finished every Canva lesson.', { tag: 'DONE', link: ['#canva', 'See the course'], ms: 8000 });
    }
    setTimeout(() => { const t = root.querySelector('.ticket'), d = root.querySelector('#cv-done'); if (t && d && t.scrollHeight > t.clientHeight + 4) t.scrollTo({ top: d.offsetTop - t.offsetTop - 12, behavior: 'smooth' }); }, 60);
  };
  const onRun = r => { let changed = false; l.tasks.forEach((t, k) => { if (!st.done[k]) { try { if (t.check(r)) { st.done[k] = true; changed = true; } } catch (e) { console.error(e); } } }); if (changed) { save(); render(); } };
  tool = new Editor(root.querySelector('#cv-tool'), l, onRun);
  render();
  list.addEventListener('click', e => { const s = e.target.closest('[data-show]'); if (s) { st.shown.add(+s.dataset.show); render(); } });
  root.querySelector('#cv-reset').addEventListener('click', () => tool.reset());
  root.querySelector('[data-jump]').addEventListener('click', () => { root.querySelector('.mk-wrap').scrollIntoView({ block: 'start' }); tool.focus(); });
}

// ── Banner (on the graphic design course page and the home board) ───────────
function promo(el) {
  if (!el) return;
  const n = LESSONS.filter(l => done().has(l.id)).length, next = nextUp();
  el.innerHTML = `<a class="lx-promo" data-track="gfx" href="#canva${next && n ? '-' + next.id : ''}">
    <div class="lx-pt"><div><h2>${n ? (next ? 'Keep going with Canva' : 'Canva course complete') : 'New: designing in Canva'}</h2>
      <p>${n ? (next ? `${n} of ${LESSONS.length} lessons done. Next: <b>${next.no} ${esc(next.title)}</b>.` : `All ${LESSONS.length} lessons done.`) : `${LESSONS.length} lessons in a practice editor that works like Canva: templates, layers, BG Remover, Brand Kit, resizing, downloads and sharing.`}</p></div></div>
    <div class="lx-pm"><span class="lx-bar" aria-hidden="true">${MODULES.map(md => { const ls = LESSONS.filter(l => l.mod === md.id); return `<span><i style="width:${ls.filter(l => done().has(l.id)).length / ls.length * 100}%"></i></span>`; }).join('')}</span><span class="btn">${n ? (next ? 'Continue' : 'Open the course') : 'Start lesson 1'}</span></div>
  </a>`;
}

function render(root, id) {
  const l = id && LESSONS.find(x => x.id === id);
  if (l) openLesson(l, root); else renderCourse(root);
  return l ? `${l.title} · Designing in Canva` : 'Designing in Canva';
}
window.OpsCanvaCourse = { render, promo, LESSONS, MODULES, count: () => LESSONS.filter(l => done().has(l.id)).length, Editor };
})();
