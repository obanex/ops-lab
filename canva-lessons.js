// Ops Lab · Designing in Canva: the practice editor's model and the 10 lessons.
// Canva itself cannot be embedded, so the course uses a practice editor that works the way Canva does, with the
// same menu names (Create a design, Templates, Elements, Position, Effects, BG Remover, Brand Kit, Resize, Download,
// Share). Ops Lab is independent and not affiliated with Canva. Every change is a pure operation on a plain state
// object, so the lessons can be tested without a browser; canva.js draws the editor.
(() => {
const clone = o => JSON.parse(JSON.stringify(o));
const BRAND = { orange: '#B4532A', cream: '#F6EBDD', cocoa: '#3B2A20' };

// ── Design sizes (pixels, as Canva lists them) ──────────────────────────────
const SIZES = {
  igpost: ['Instagram post (square)', 1080, 1080], igstory: ['Instagram story', 1080, 1920], fbpost: ['Facebook post', 940, 788],
  yt: ['YouTube thumbnail', 1280, 720], pres: ['Presentation (16:9)', 1920, 1080], a5: ['A5 flyer (148 × 210 mm)', 1748, 2480], logo: ['Logo', 500, 500],
};
const sizeOf = id => ({ id, name: SIZES[id][0], w: SIZES[id][1], h: SIZES[id][2] });

// ── Fonts and colours ───────────────────────────────────────────────────────
const FONTS = {
  georgia: ['Georgia', 'Georgia, "Times New Roman", serif', 'serif'],
  helv: ['Helvetica', '"Helvetica Neue", Helvetica, Arial, sans-serif', 'sans'],
  verdana: ['Verdana', 'Verdana, Geneva, sans-serif', 'sans'],
  impact: ['Impact', 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif', 'display'],
  script: ['Brush Script', '"Brush Script MT", "Segoe Script", cursive', 'script'],
  mono: ['Courier', '"Courier New", Courier, monospace', 'mono'],
};
const DEFAULT_COLOURS = ['#FFFFFF', '#000000', '#3B2A20', '#B4532A', '#F6EBDD', '#E8B04B', '#7C3AED', '#2563EB', '#16A34A', '#DC2626', '#9CA3AF', '#FDE68A'];
const EFFECTS = { none: 'None', shadow: 'Shadow', lift: 'Lift', hollow: 'Hollow', outline: 'Outline', background: 'Background', neon: 'Neon' };
const ANIMS = { none: 'None', rise: 'Rise', fade: 'Fade', pan: 'Pan', pop: 'Pop', typewriter: 'Typewriter' };
const hexRgb = h => { const n = parseInt(String(h).replace('#', ''), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const normHex = h => { const m = String(h || '').trim().replace(/^#?/, '#').toUpperCase(); return /^#[0-9A-F]{6}$/.test(m) ? m : null; };
const lumOf = h => { const [r, g, b] = hexRgb(h).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const nearest = (h, list) => list.reduce((best, c) => { const [a, b2, c2] = hexRgb(h), [x, y, z] = hexRgb(c), d = (a - x) ** 2 + (b2 - y) ** 2 + (c2 - z) ** 2; return d < best[1] ? [c, d] : best; }, [list[0], Infinity])[0];

// ── Elements ────────────────────────────────────────────────────────────────
// kind: text | shape | image | icon | logo. Images: cafe, bread, portrait. Icons: wheat, croissant, cup, star.
const ELEMENTS = {
  shapes: [['square', 'Square'], ['circle', 'Circle'], ['pill', 'Rounded rectangle']],
  graphics: [['wheat', 'Wheat'], ['croissant', 'Croissant'], ['cup', 'Coffee cup'], ['star', 'Starburst badge']],
  photos: [['bread', 'Loaves on a table'], ['cafe', 'Café interior']],
};
const TEXT_PRESETS = { heading: ['Add a heading', 96, 700], sub: ['Add a subheading', 56, 600], body: ['Add a little bit of body text', 32, 400] };
function el(kind, props) {
  const base = { kind, x: 0, y: 0, w: 200, h: 200, z: 1, opacity: 100, locked: false, group: null, effect: 'none', flip: false };
  if (kind === 'text') Object.assign(base, { text: 'Text', font: 'helv', fs: 40, weight: 400, color: '#000000', align: 'left' });
  if (kind === 'shape') Object.assign(base, { shape: 'square', fill: '#9CA3AF' });
  return Object.assign(base, props);
}
// An estimate of a text box's height, for checks that need it (the editor measures the real thing).
const textH = e => { const perLine = Math.max(1, Math.floor(e.w / (e.fs * 0.55))); return Math.ceil(String(e.text).length / perLine) * e.fs * 1.2; };
const box = e => ({ x: e.x, y: e.y, w: e.w, h: e.kind === 'text' ? textH(e) : e.h });

// ── Operations (each changes the state in place and returns it) ─────────────
const nextId = s => 'e' + (s.seq = (s.seq || 0) + 1);
const topZ = s => s.els.reduce((m, e) => Math.max(m, e.z), 0);
const find = (s, id) => s.els.find(e => e.id === id);
const editable = (s, id) => { const e = find(s, id); return e && !e.locked ? e : null; };
const O = {
  create(s, id, custom) {
    s.size = id === 'custom' ? { id: 'custom', name: 'Custom size', w: Math.round(custom.w), h: Math.round(custom.h) } : sizeOf(id);
    s.els = []; s.page = { bg: '#FFFFFF' }; s.template = null; s.copies = []; return s;
  },
  template(s, tid) { const t = TEMPLATES[tid]; s.template = tid; s.page = { bg: t.bg }; s.els = t.els.map(e => ({ ...clone(e), id: nextId(s) })); return s; },
  add(s, kind, what) {
    const W = s.size.w, H = s.size.h, z = topZ(s) + 1, id = nextId(s);
    let e;
    if (kind === 'text') { const [t, fs, weight] = TEXT_PRESETS[what]; e = el('text', { text: t, fs, weight, w: Math.min(W * 0.8, t.length * fs * 0.55), x: 0, y: H * 0.4 }); e.x = (W - e.w) / 2; }
    else if (kind === 'shape') { const d = Math.min(W, H) * 0.3; e = el('shape', { shape: what, fill: '#9CA3AF', w: what === 'pill' ? d * 1.8 : d, h: d, x: 0, y: (H - d) / 2 }); e.x = (W - e.w) / 2; }
    else if (kind === 'icon') { const d = Math.min(W, H) * 0.22; e = el('icon', { icon: what, w: d, h: d, x: (W - d) / 2, y: (H - d) / 2 }); }
    else if (kind === 'image') { const w = W * 0.6, h = w * 0.66; e = el('image', { src: what, w, h, x: (W - w) / 2, y: (H - h) / 2 }); }
    else if (kind === 'logo') { const w = Math.min(W, H) * 0.3; e = el('logo', { w, h: w * 0.36, x: W - w - W * 0.05, y: H * 0.05 }); }
    Object.assign(e, { id, z }); s.els.push(e); return id;
  },
  set(s, id, patch) { const e = find(s, id); if (!e) return s; if (e.locked && !('locked' in patch)) return s; Object.assign(e, patch); return s; },
  move(s, ids, dx, dy) { const all = O.withGroups(s, ids); for (const e of all) if (!e.locked) { e.x += dx; e.y += dy; } return s; },
  withGroups(s, ids) { const set = new Set(ids), groups = new Set(s.els.filter(e => set.has(e.id) && e.group).map(e => e.group)); return s.els.filter(e => set.has(e.id) || (e.group && groups.has(e.group))); },
  remove(s, id) { const e = editable(s, id); if (e) s.els = s.els.filter(x => x !== e); return s; },
  duplicate(s, id) { const e = find(s, id); if (!e) return null; const c = { ...clone(e), id: nextId(s), x: e.x + 30, y: e.y + 30, z: topZ(s) + 1, locked: false, group: null }; s.els.push(c); return c.id; },
  // Position: align one element to the page.
  alignPage(s, id, how) {
    const e = editable(s, id); if (!e) return s; const b = box(e), W = s.size.w, H = s.size.h;
    if (how === 'left') e.x = 0; if (how === 'center') e.x = (W - b.w) / 2; if (how === 'right') e.x = W - b.w;
    if (how === 'top') e.y = 0; if (how === 'middle') e.y = (H - b.h) / 2; if (how === 'bottom') e.y = H - b.h; return s;
  },
  // Align several selected elements to each other.
  alignSel(s, ids, how) {
    const es = ids.map(id => editable(s, id)).filter(Boolean); if (es.length < 2) return s; const bs = es.map(box);
    const L = Math.min(...bs.map(b => b.x)), R = Math.max(...bs.map(b => b.x + b.w)), T = Math.min(...bs.map(b => b.y)), B = Math.max(...bs.map(b => b.y + b.h));
    es.forEach((e, i) => { const b = bs[i]; if (how === 'left') e.x = L; if (how === 'center') e.x = (L + R) / 2 - b.w / 2; if (how === 'right') e.x = R - b.w; if (how === 'top') e.y = T; if (how === 'middle') e.y = (T + B) / 2 - b.h / 2; if (how === 'bottom') e.y = B - b.h; });
    return s;
  },
  // Tidy up: line the selection up on one row with equal gaps between them.
  tidy(s, ids) {
    const es = ids.map(id => editable(s, id)).filter(Boolean).sort((a, b) => a.x - b.x); if (es.length < 3) return s;
    const bs = es.map(box), L = bs[0].x, R = bs[bs.length - 1].x + bs[bs.length - 1].w, total = bs.reduce((n, b) => n + b.w, 0), gap = (R - L - total) / (es.length - 1);
    const mid = bs.reduce((n, b) => n + b.y + b.h / 2, 0) / bs.length;
    let x = L; es.forEach((e, i) => { e.x = x; e.y = mid - bs[i].h / 2; x += bs[i].w + gap; }); return s;
  },
  layer(s, id, how) {
    const e = find(s, id); if (!e) return s; const order = [...s.els].sort((a, b) => a.z - b.z), i = order.indexOf(e);
    if (how === 'front') { order.splice(i, 1); order.push(e); } else if (how === 'back') { order.splice(i, 1); order.unshift(e); }
    else if (how === 'forward' && i < order.length - 1) [order[i], order[i + 1]] = [order[i + 1], order[i]];
    else if (how === 'backward' && i > 0) [order[i], order[i - 1]] = [order[i - 1], order[i]];
    order.forEach((x, k) => { x.z = k + 1; }); return s;
  },
  group(s, ids) { const g = 'g' + (s.seq = (s.seq || 0) + 1); ids.forEach(id => { const e = find(s, id); if (e) e.group = g; }); return s; },
  ungroup(s, id) { const e = find(s, id); if (e?.group) { const g = e.group; s.els.forEach(x => { if (x.group === g) x.group = null; }); } return s; },
  removeBg(s, id) { const e = editable(s, id); if (e && e.kind === 'image' && e.src === 'portrait') e.removed = true; return s; },
  page(s, patch) { Object.assign(s.page, patch); return s; },
  // Brand Kit
  brandColour(s, hex) { const h = normHex(hex); if (h && !s.brand.colours.includes(h)) s.brand.colours.push(h); return s; },
  brandUncolour(s, hex) { s.brand.colours = s.brand.colours.filter(c => c !== hex); return s; },
  brandFonts(s, head, body) { s.brand.head = head; s.brand.body = body; return s; },
  brandLogo(s) { s.brand.logo = true; return s; },
  applyBrand(s) {
    const cs = s.brand.colours; if (!cs.length) return s;
    for (const e of s.els) {
      if (e.locked) continue;
      if (e.kind === 'text') { e.color = nearest(e.color, cs); if (s.brand.head && e.fs >= 60) e.font = s.brand.head; else if (s.brand.body && e.fs < 60) e.font = s.brand.body; }
      if (e.kind === 'shape') e.fill = nearest(e.fill, cs);
    }
    s.page.bg = nearest(s.page.bg, cs); return s;
  },
  // Resize: copy into a new size (or change this design), scaling positions to the new page.
  resize(s, id, copy) {
    const to = sizeOf(id), sx = to.w / s.size.w, sy = to.h / s.size.h, k = Math.min(sx, sy);
    const els = s.els.map(e => {
      const c = clone(e);
      if (e.x <= 0 && e.y <= 0 && e.w >= s.size.w && e.h >= s.size.h) { c.w = to.w; c.h = to.h; return c; }
      const b = box(e), cx = (b.x + b.w / 2) * sx, cy = (b.y + b.h / 2) * sy;
      c.w = e.w * k; c.h = e.h * k; if (c.fs) c.fs = e.fs * k; c.x = cx - c.w / 2; c.y = cy - (e.kind === 'text' ? textH(c) : c.h) / 2; return c;
    });
    if (copy) s.copies.push({ size: to, els, bg: s.page.bg }); else { s.size = to; s.els = els; }
    return s;
  },
  job(s, j) { const d = JOBS[j]; s.job = j; s.size = sizeOf(d.size); s.page = { bg: d.bg }; s.els = d.els.map(e => ({ ...clone(e), id: nextId(s) })); return s; },
  download(s, opts) { s.downloads.push({ job: s.job, anim: s.anim, ...opts }); return s; },
  animate(s, a) { s.anim = a; return s; },
  invite(s, who, perm) { s.share.people[who] = perm; return s; },
  link(s, access, perm) { s.share.link = access; s.share.perm = perm; return s; },
};

// ── Templates and prebuilt designs ──────────────────────────────────────────
const T = (kind, p) => el(kind, p);
const TEMPLATES = {
  promo: { name: 'Weekend sale', bg: '#FFFFFF', els: [
    T('shape', { shape: 'square', x: 0, y: 0, w: 1080, h: 1080, fill: '#FDE68A', z: 1 }),
    T('image', { src: 'bread', x: 560, y: 150, w: 460, h: 460, z: 2 }),
    T('text', { text: 'WEEKEND SALE', font: 'impact', fs: 88, weight: 700, color: '#1F2937', x: 70, y: 150, w: 460, z: 3 }),
    T('text', { text: 'Your text here', font: 'helv', fs: 38, color: '#1F2937', x: 70, y: 430, w: 440, z: 4 }),
    T('shape', { shape: 'pill', x: 70, y: 820, w: 380, h: 110, fill: '#7C3AED', z: 5 }),
    T('text', { text: 'Shop now', font: 'helv', fs: 40, weight: 700, color: '#FFFFFF', align: 'center', x: 70, y: 848, w: 380, z: 6 }),
  ] },
  menu: { name: 'Simple menu', bg: '#FFFFFF', els: [
    T('text', { text: 'MENU', font: 'georgia', fs: 110, weight: 700, color: '#111827', align: 'center', x: 140, y: 120, w: 800, z: 1 }),
    T('text', { text: 'Your text here', font: 'helv', fs: 40, color: '#374151', align: 'center', x: 140, y: 420, w: 800, z: 2 }),
    T('icon', { icon: 'star', x: 440, y: 700, w: 200, h: 200, z: 3 }),
  ] },
};
const post = (bg, els) => ({ bg, els });
const DESIGNS = {
  layers: post('#FFFFFF', [
    T('image', { src: 'cafe', x: 0, y: 0, w: 1080, h: 1080, z: 1 }),
    T('text', { text: 'Fresh bread daily', font: 'georgia', fs: 92, weight: 700, color: '#3B2A20', x: 120, y: 720, w: 840, z: 2 }),
    T('shape', { shape: 'square', x: 60, y: 640, w: 960, h: 360, fill: '#F6EBDD', z: 3 }),
  ]),
  text: post('#FFFFFF', [
    T('image', { src: 'bread', x: 0, y: 0, w: 1080, h: 1080, z: 1 }),
    T('text', { text: 'Fresh from the oven', font: 'helv', fs: 52, weight: 700, color: '#FFFFFF', x: 80, y: 160, w: 900, z: 2 }),
    T('text', { text: 'Sourdough, buns and pastries, baked every morning at Juniper Bakery.', font: 'helv', fs: 34, color: '#FFFFFF', x: 80, y: 820, w: 900, z: 3 }),
  ]),
  align: post('#F6EBDD', [
    T('text', { text: 'Three ways to order', font: 'georgia', fs: 80, weight: 700, color: '#3B2A20', x: 150, y: 140, w: 820, z: 1 }),
    T('icon', { icon: 'wheat', x: 110, y: 520, w: 200, h: 200, z: 2 }),
    T('icon', { icon: 'croissant', x: 390, y: 580, w: 200, h: 200, z: 3 }),
    T('icon', { icon: 'cup', x: 780, y: 540, w: 200, h: 200, z: 4 }),
    T('text', { text: 'juniperbakery.example', font: 'helv', fs: 34, color: '#3B2A20', x: 330, y: 930, w: 420, align: 'center', z: 5 }),
  ]),
  photo: post('#FFFFFF', [
    T('image', { src: 'portrait', x: 420, y: 140, w: 600, h: 868, z: 1 }),
    T('text', { text: 'Meet our head baker', font: 'georgia', fs: 66, weight: 700, color: '#3B2A20', x: 60, y: 160, w: 400, z: 2 }),
  ]),
  brand: post('#FFFFFF', [
    T('shape', { shape: 'square', x: 0, y: 0, w: 1080, h: 1080, fill: '#E0E7FF', z: 1 }),
    T('image', { src: 'bread', x: 560, y: 160, w: 440, h: 440, z: 2 }),
    T('text', { text: 'New: cardamom buns', font: 'impact', fs: 84, weight: 700, color: '#1E3A8A', x: 70, y: 170, w: 460, z: 3 }),
    T('text', { text: 'Every Saturday from 7 a.m. at Juniper Bakery.', font: 'script', fs: 40, color: '#2563EB', x: 70, y: 520, w: 440, z: 4 }),
    T('shape', { shape: 'pill', x: 70, y: 820, w: 380, h: 110, fill: '#7C3AED', z: 5 }),
    T('text', { text: 'Pre-order', font: 'helv', fs: 40, weight: 700, color: '#FFFFFF', align: 'center', x: 70, y: 848, w: 380, z: 6 }),
  ]),
  resize: post('#F6EBDD', [
    T('image', { src: 'bread', x: 540, y: 120, w: 480, h: 480, z: 1 }),
    T('text', { text: 'Cardamom buns are back', font: 'georgia', fs: 80, weight: 700, color: '#3B2A20', x: 70, y: 140, w: 450, z: 2 }),
    T('shape', { shape: 'pill', x: 70, y: 800, w: 400, h: 110, fill: '#B4532A', z: 3 }),
    T('text', { text: 'Order now', font: 'helv', fs: 40, weight: 700, color: '#FFFFFF', align: 'center', x: 70, y: 828, w: 400, z: 4 }),
    T('logo', { x: 760, y: 900, w: 260, h: 94, z: 5 }),
  ]),
};
const JOBS = {
  logo: { name: 'Juniper logo', size: 'logo', bg: '#FFFFFF', els: [T('logo', { x: 40, y: 192, w: 420, h: 151, z: 1 })] },
  flyer: { name: 'A5 opening-times flyer', size: 'a5', bg: '#F6EBDD', els: [T('text', { text: 'Juniper Bakery', font: 'georgia', fs: 170, weight: 700, color: '#3B2A20', x: 150, y: 260, w: 1450, z: 1 }), T('image', { src: 'bread', x: 274, y: 700, w: 1200, h: 1000, z: 2 }), T('text', { text: 'Open 7 a.m. – 2 p.m., Tuesday to Sunday', font: 'helv', fs: 64, color: '#3B2A20', x: 150, y: 1950, w: 1450, z: 3 })] },
  story: { name: 'Instagram story: new buns', size: 'igstory', bg: '#B4532A', els: [T('text', { text: 'Cardamom buns are back', font: 'georgia', fs: 120, weight: 700, color: '#F6EBDD', x: 90, y: 300, w: 900, z: 1 }), T('image', { src: 'bread', x: 140, y: 820, w: 800, h: 800, z: 2 })] },
};
const FILETYPES = { png: ['PNG', 'Best for images with sharp edges, logos and transparency'], jpg: ['JPG', 'Small files for photos'], pdf: ['PDF Standard', 'Documents for screens and email'], pdfprint: ['PDF Print', 'High quality for printing'], svg: ['SVG', 'Sharp at any size (Canva Pro)'], mp4: ['MP4 Video', 'Animated designs as video'], gif: ['GIF', 'Short, silent animation'] };
const PEOPLE = { sam: ['Sam', 'freelance designer'], ada: ['Ada', 'the bakery owner, your client'] };
const PERMS = { view: 'Can view', comment: 'Can comment', edit: 'Can edit' };

const empty = () => ({ size: null, page: { bg: '#FFFFFF' }, els: [], seq: 0, template: null, copies: [], brand: { colours: [], head: '', body: '', logo: false }, job: null, downloads: [], anim: 'none', share: { link: 'restricted', perm: 'view', people: {} } });
const withDesign = (d, size = 'igpost') => { const s = empty(); s.size = sizeOf(size); s.page = { bg: d.bg }; s.els = d.els.map(e => ({ ...clone(e), id: nextId(s) })); return s; };

// ── Checks ──────────────────────────────────────────────────────────────────
const texts = s => s.els.filter(e => e.kind === 'text');
const byText = (s, re) => s.els.find(e => e.kind === 'text' && re.test(e.text));
const overlaps = (a, b) => { const p = box(a), q = box(b); return p.x < q.x + q.w && q.x < p.x + p.w && p.y < q.y + q.h && q.y < p.y + p.h; };
const inBrand = (s, c) => s.brand.colours.includes(normHex(c));
function run(s) { return { s: clone(s), size: s.size, els: s.els }; }

// ── The course ──────────────────────────────────────────────────────────────
const MODULES = [
  { id: 'start', name: 'Get started', blurb: 'Pick the right size, start from a template, and stack elements in the right order.' },
  { id: 'edit', name: 'Edit like a pro', blurb: 'Text that stands out, everything lined up, and photos with the background removed.' },
  { id: 'brand', name: 'Brand and resize', blurb: 'Set up a Brand Kit once, then turn one design into every size you need.' },
  { id: 'share', name: 'Download and share', blurb: 'The right file for every job, and sharing with the right permissions.' },
];
const P = { create: 'Create a design', templates: 'Templates', elements: 'Elements', text: 'Text', position: 'Position', brand: 'Brand', resize: 'Resize', download: 'Download', share: 'Share', animate: 'Animate' };

const LESSONS = [
  { id: 'sizes', mod: 'start', mins: 4, title: 'Pick the right size', panels: ['create'], start: () => empty(),
    intro: ['Every Canva design starts with <b>Create a design</b>, and the first choice is the size. Each platform shows images at a particular shape: a feed post is square, a story is tall, a thumbnail is wide. Starting at the right size saves fixing it later.',
      'Canva lists ready-made sizes by name, and <b>Custom size</b> lets you type any width and height in pixels, millimetres or inches.',
      'Juniper Bakery wants three things. Create each one, then press <b>Check</b>.'],
    keys: [['Create a design', 'the button on Canva’s home page'], ['Instagram post', '1080 × 1080 px'], ['Instagram story', '1080 × 1920 px'], ['Custom size', 'type your own width and height']],
    tasks: [
      { text: 'Create an <b>Instagram post</b>.', how: 'Create a design → Instagram post (square).', check: r => r.size?.id === 'igpost', do: s => O.create(s, 'igpost') },
      { text: 'Create an <b>Instagram story</b>.', how: 'Create a design → Instagram story.', check: r => r.size?.id === 'igstory', do: s => O.create(s, 'igstory') },
      { text: 'Create a <b>custom size</b> of 1500 × 500 px for the bakery’s X (Twitter) header.', how: 'Create a design → Custom size → 1500 by 500 px → Create new design.', check: r => r.size?.id === 'custom' && r.size.w === 1500 && r.size.h === 500, do: s => O.create(s, 'custom', { w: 1500, h: 500 }) },
    ],
    recap: ['Choose the size before anything else.', 'Use Canva’s named sizes for each platform; Custom size for anything else.', 'Stories are tall (9:16), posts square or 4:5, thumbnails wide (16:9).'] },

  { id: 'templates', mod: 'start', mins: 5, title: 'Start from a template', panels: ['templates', 'text'], start: () => { const s = empty(); s.size = sizeOf('igpost'); return s; },
    intro: ['Canva’s <b>Templates</b> are finished designs you can change. They are a fast start, but a template is only half done until every placeholder is replaced and the colours match the brand.',
      'Click a template to apply it. Then click any text on the page to select it and change the words in the toolbar. Select a shape to change its <b>colour</b>.',
      'The bakery is running a weekend sale on bread.'],
    keys: [['Templates', 'ready-made designs to customise'], ['Placeholder', 'sample text like “Your text here”'], ['Colour', 'select an element, then the colour square in the toolbar']],
    tasks: [
      { text: 'Apply the <b>Weekend sale</b> template.', how: 'Templates → Weekend sale.', check: r => r.s.template === 'promo', do: s => O.template(s, 'promo') },
      { text: 'Replace “Your text here” with a line about what is on sale (mention bread, buns, pastries or cakes).', how: 'Click the text, then type in the Text box: “All bread and buns 20% off”.', check: r => r.s.template === 'promo' && !texts(r.s).some(e => /your text here/i.test(e.text)) && texts(r.s).some(e => /bread|bun|pastr|cake|croissant|sourdough/i.test(e.text)), do: s => { O.template(s, 'promo'); O.set(s, byText(s, /your text here/i).id, { text: 'All bread and buns 20% off' }); } },
      { text: 'Change the purple button to the bakery’s orange, <b>#B4532A</b>.', how: 'Click the purple button shape → Colour → #B4532A.', check: r => r.s.template === 'promo' && r.s.els.some(e => e.kind === 'shape' && e.shape === 'pill' && normHex(e.fill) === BRAND.orange), do: s => { O.template(s, 'promo'); O.set(s, s.els.find(e => e.shape === 'pill').id, { fill: BRAND.orange }); } },
    ],
    recap: ['Templates are a starting point, not a finished design.', 'Replace every placeholder before you share anything.', 'Recolour templates to your brand so they don’t look like everyone else’s.'] },

  { id: 'layers', mod: 'start', mins: 5, title: 'Elements and layers', panels: ['elements', 'position'], start: () => withDesign(DESIGNS.layers),
    intro: ['Canva’s <b>Elements</b> panel holds shapes, graphics, photos and frames. Everything on the page sits in a stack of <b>layers</b>: things added later go on top.',
      'The headline on this post is hidden behind the cream box. Open <b>Position → Layers</b> to see the stack, select the headline there, and move it forward.',
      '<b>Transparency</b> (the chequered icon in the toolbar) lets the photo show through a shape: 100 is solid, lower is more see-through.'],
    keys: [['Elements', 'shapes, graphics, photos, frames'], ['Layers', 'the order elements are stacked'], ['Bring forward / to front', 'move up the stack'], ['Transparency', '100 = solid, 0 = invisible']],
    tasks: [
      { text: 'Add a <b>graphic</b> from Elements (any of them).', how: 'Elements → Graphics → Wheat.', check: r => r.els.some(e => e.kind === 'icon'), do: s => O.add(s, 'icon', 'wheat') },
      { text: 'Bring the <b>headline in front of</b> the cream box.', how: 'Position → Layers → select “Fresh bread daily” → To front.', check: r => { const h = byText(r.s, /fresh bread/i), b = r.els.find(e => e.kind === 'shape'); return h && b && h.z > b.z; }, do: s => O.layer(s, byText(s, /fresh bread/i).id, 'front') },
      { text: 'Set the cream box to a <b>transparency of 60–90</b> so the café shows through.', how: 'Select the cream box → Transparency 75.', check: r => { const b = r.els.find(e => e.kind === 'shape'); return b && b.opacity >= 60 && b.opacity <= 90; }, do: s => O.set(s, s.els.find(e => e.kind === 'shape').id, { opacity: 75 }) },
    ],
    recap: ['Newer elements sit on top; use Position → Layers to reorder.', 'Select hidden elements from the Layers list.', 'Transparency softens a shape so a photo shows through.'] },

  { id: 'text', mod: 'edit', mins: 5, title: 'Text that stands out', panels: ['text', 'position'], start: () => withDesign(DESIGNS.text),
    intro: ['Text on a busy photo is hard to read. Canva’s <b>Effects</b> button (in the toolbar when text is selected) adds a <b>Shadow</b>, <b>Lift</b>, <b>Outline</b> or a solid <b>Background</b> behind the words.',
      'Size makes the order clear: the headline should be at least twice the size of the body text. And pair fonts that contrast, such as a serif or a bold display font for the headline with a plain sans-serif for the body.',
      'Select each text box and use the font, size and Effects controls.'],
    keys: [['Effects', 'Shadow, Lift, Hollow, Outline, Background, Neon'], ['Font size', 'the number box in the toolbar'], ['Font pairing', 'one font for headlines, another for text']],
    tasks: [
      { text: 'Make the headline at least <b>twice</b> the size of the body text.', how: 'Select “Fresh from the oven” → size 96.', check: r => { const h = byText(r.s, /fresh from/i), b = byText(r.s, /sourdough/i); return h && b && h.fs >= 2 * b.fs; }, do: s => O.set(s, byText(s, /fresh from/i).id, { fs: 96 }) },
      { text: 'Make the headline readable on the photo with an effect: <b>Shadow, Lift, Outline or Background</b>.', how: 'Select the headline → Effects → Background (or Shadow).', check: r => ['shadow', 'lift', 'outline', 'background'].includes(byText(r.s, /fresh from/i)?.effect), do: s => O.set(s, byText(s, /fresh from/i).id, { effect: 'background' }) },
      { text: 'Pair the fonts: a <b>serif or display</b> font for the headline, with a <b>sans-serif</b> body.', how: 'Headline font Georgia (or Impact); body stays Helvetica.', check: r => { const h = byText(r.s, /fresh from/i), b = byText(r.s, /sourdough/i); return h && b && ['serif', 'display'].includes(FONTS[h.font][2]) && FONTS[b.font][2] === 'sans'; }, do: s => O.set(s, byText(s, /fresh from/i).id, { font: 'georgia' }) },
    ],
    recap: ['Use Effects to make text readable on photos.', 'Headline at least twice the body size.', 'Two fonts that contrast: one for headings, one for text.'] },

  { id: 'align', mod: 'edit', mins: 5, title: 'Align and position', panels: ['position'], start: () => withDesign(DESIGNS.align),
    intro: ['Canva shows pink <b>guides</b> when you drag something near the centre or another element. For exact results, use <b>Position</b>: <b>Align to page</b> centres an element, and with several elements selected (hold Shift and click), <b>Align elements</b> and <b>Tidy up</b> line them up with even spacing.',
      '<b>Group</b> (also in the toolbar with several selected) keeps elements together so they move as one.',
      'The “how to order” post is a little crooked.'],
    keys: [['Shift + click', 'select several elements'], ['Align to page', 'left, centre, right, top, middle, bottom'], ['Tidy up', 'even spacing between selected elements'], ['Group', 'move several elements as one']],
    tasks: [
      { text: '<b>Centre</b> the headline on the page.', how: 'Select the headline → Position → Align to page: Centre.', check: r => { const h = byText(r.s, /three ways/i), b = box(h); return Math.abs(b.x + b.w / 2 - r.size.w / 2) <= 3; }, do: s => O.alignPage(s, byText(s, /three ways/i).id, 'center') },
      { text: 'Line the three icons up in a row with <b>even gaps</b>.', how: 'Shift-click the wheat, croissant and cup → Position → Tidy up.', check: r => { const ic = r.els.filter(e => e.kind === 'icon').sort((a, b) => a.x - b.x); if (ic.length !== 3) return false; const g1 = ic[1].x - (ic[0].x + ic[0].w), g2 = ic[2].x - (ic[1].x + ic[1].w), mids = ic.map(e => e.y + e.h / 2); return Math.abs(g1 - g2) <= 3 && Math.max(...mids) - Math.min(...mids) <= 3; }, do: s => O.tidy(s, s.els.filter(e => e.kind === 'icon').map(e => e.id)) },
      { text: '<b>Group</b> the three icons so they move together.', how: 'With the three icons selected → Group.', check: r => { const ic = r.els.filter(e => e.kind === 'icon'); return ic.length === 3 && ic[0].group && ic.every(e => e.group === ic[0].group); }, do: s => O.group(s, s.els.filter(e => e.kind === 'icon').map(e => e.id)) },
    ],
    recap: ['Align to page for single elements; Align elements and Tidy up for several.', 'Group things that belong together.', 'Trust the guides, but check with Position.'] },

  { id: 'photos', mod: 'edit', mins: 5, title: 'Photos and BG Remover', panels: ['position'], start: () => withDesign(DESIGNS.photo),
    intro: ['Select a photo and choose <b>Edit</b> (Edit photo), then <b>BG Remover</b> to cut out the subject in one click. (BG Remover is a Canva Pro feature.)',
      'A cut-out looks best on a clean colour. Click an empty part of the page to change the <b>page background</b> colour. A soft <b>Shadow</b> effect on the cut-out lifts it off the page.',
      'Make the “Meet our baker” post look professional.'],
    keys: [['BG Remover', 'Edit photo → BG Remover (Canva Pro)'], ['Background colour', 'click the empty page, then the colour square'], ['Shadows', 'photo effects that lift a cut-out']],
    tasks: [
      { text: 'Remove the background from the portrait.', how: 'Select the photo → Edit → BG Remover.', check: r => r.els.some(e => e.src === 'portrait' && e.removed), do: s => O.removeBg(s, s.els.find(e => e.src === 'portrait').id) },
      { text: 'Put the cut-out on a <b>coloured</b> page: any background except white.', how: 'Click the empty page → Colour → #F6EBDD (cream).', check: r => normHex(r.s.page.bg) !== '#FFFFFF' && r.els.some(e => e.src === 'portrait' && e.removed), do: s => { O.removeBg(s, s.els.find(e => e.src === 'portrait').id); O.page(s, { bg: BRAND.cream }); } },
      { text: 'Add a <b>Shadow</b> effect to the cut-out.', how: 'Select the photo → Effects → Shadow.', check: r => r.els.some(e => e.src === 'portrait' && e.removed && e.effect === 'shadow'), do: s => { const p = s.els.find(e => e.src === 'portrait'); O.removeBg(s, p.id); O.set(s, p.id, { effect: 'shadow' }); } },
    ],
    recap: ['BG Remover cuts out a subject in one click.', 'Cut-outs look best on a plain colour.', 'A soft shadow makes a cut-out feel real.'] },

  { id: 'brandkit', mod: 'brand', mins: 6, title: 'Set up a Brand Kit', panels: ['brand', 'position'], start: () => withDesign(DESIGNS.brand),
    intro: ['A <b>Brand Kit</b> stores a business’s colours, fonts and logos, so every design uses the same ones in a click. (Brand Kit is part of Canva Pro, Teams and the free Canva for Nonprofits and Education plans.)',
      'Juniper’s brand: orange <b>#B4532A</b>, cream <b>#F6EBDD</b> and cocoa <b>#3B2A20</b>, a serif for headings and a sans-serif for text, and their logo.',
      'Fill in the Brand panel, then <b>apply the brand</b> to this off-brand post and add the logo.'],
    keys: [['Brand Kit', 'saved colours, fonts and logos'], ['Brand colours', 'show at the top of every colour picker'], ['Brand fonts', 'heading, subheading and body styles'], ['Apply', 'recolour and refont a design to the brand']],
    tasks: [
      { text: 'Add the three brand colours: <b>#B4532A</b>, <b>#F6EBDD</b> and <b>#3B2A20</b>.', how: 'Brand → Colours → type each hex code → Add.', check: r => Object.values(BRAND).every(c => r.s.brand.colours.includes(c)), do: s => Object.values(BRAND).forEach(c => O.brandColour(s, c)) },
      { text: 'Set the brand fonts: a <b>serif</b> heading and a <b>sans-serif</b> body.', how: 'Brand → Fonts → Heading Georgia, Body Helvetica.', check: r => FONTS[r.s.brand.head]?.[2] === 'serif' && FONTS[r.s.brand.body]?.[2] === 'sans', do: s => O.brandFonts(s, 'georgia', 'helv') },
      { text: 'Make the post on-brand: <b>apply the brand</b> (every colour and font from the kit) and <b>add the logo</b>.', how: 'Brand → Apply brand to this design, then Brand → Logos → add the logo.', check: r => { const s = r.s; if (!s.brand.colours.length || !s.brand.head) return false; const ok = s.els.every(e => (e.kind !== 'text' || (inBrand(s, e.color) && [s.brand.head, s.brand.body].includes(e.font))) && (e.kind !== 'shape' || inBrand(s, e.fill))); return ok && inBrand(s, s.page.bg) && s.els.some(e => e.kind === 'logo'); }, do: s => { Object.values(BRAND).forEach(c => O.brandColour(s, c)); O.brandFonts(s, 'georgia', 'helv'); O.brandLogo(s); O.applyBrand(s); O.add(s, 'logo'); } },
    ],
    recap: ['Set up the Brand Kit once; use it in every design.', 'Brand colours appear first in every colour picker.', 'Consistent colours and fonts make a small business look established.'] },

  { id: 'resize', mod: 'brand', mins: 4, title: 'Resize for every channel', panels: ['resize'], start: () => withDesign(DESIGNS.resize),
    intro: ['One announcement usually needs several sizes: a feed post, a story, a printed flyer. <b>Resize</b> (Resize & Magic Switch, a Canva Pro feature) turns a design into other sizes.',
      'Choose <b>Copy & resize</b> to keep the original and make new copies. Choosing just <b>Resize</b> changes the design you are in, and the original size is gone.',
      'Turn the bakery’s square post into the other formats they need, keeping the post.'],
    keys: [['Resize', 'change this design to a new size'], ['Copy & resize', 'keep this one, make resized copies'], ['Check after', 'always review copies: some layouts need a nudge']],
    tasks: [
      { text: 'Make an <b>Instagram story</b> copy.', how: 'Resize → Instagram story → Copy & resize.', check: r => r.s.copies.some(c => c.size.id === 'igstory'), do: s => O.resize(s, 'igstory', true) },
      { text: 'Make an <b>A5 flyer</b> copy for print.', how: 'Resize → A5 flyer → Copy & resize.', check: r => r.s.copies.some(c => c.size.id === 'a5'), do: s => O.resize(s, 'a5', true) },
      { text: 'Have both copies <b>and</b> still have the original square post.', how: 'Use Copy & resize each time, never plain Resize. (Reset the tool if the post changed size.)', check: r => r.size.id === 'igpost' && ['igstory', 'a5'].every(id => r.s.copies.some(c => c.size.id === id)), do: s => { O.resize(s, 'igstory', true); O.resize(s, 'a5', true); } },
    ],
    recap: ['Design once, resize for each channel.', 'Copy & resize keeps your original.', 'Check every resized copy before you publish.'] },

  { id: 'download', mod: 'share', mins: 5, title: 'Download the right file', panels: ['download', 'animate'], start: () => { const s = empty(); O.job(s, 'logo'); return s; },
    intro: ['<b>Share → Download</b> offers several file types. <b>PNG</b> keeps logos and text sharp and, with <b>Transparent background</b> (Canva Pro), has no white box. <b>JPG</b> is small, for photos. <b>PDF Print</b> is for printers: tick <b>Crop marks and bleed</b>. <b>MP4 Video</b> exports animation.',
      'To animate a design, use <b>Animate</b> and pick a page animation such as Rise or Fade.',
      'Three designs need to go out. Pick each one with the “Design” menu, then download it correctly.'],
    keys: [['PNG', 'sharp; transparency with Canva Pro'], ['JPG', 'small files for photos'], ['PDF Print', 'for printing; add crop marks and bleed'], ['MP4 Video', 'for animated designs']],
    tasks: [
      { text: '<b>Logo</b> for the website: a PNG with a <b>transparent background</b>.', how: 'Design: Juniper logo → Download → PNG → tick Transparent background → Download.', check: r => r.s.downloads.some(d => d.job === 'logo' && d.type === 'png' && d.transparent), do: s => { O.job(s, 'logo'); O.download(s, { type: 'png', transparent: true }); } },
      { text: '<b>A5 flyer</b> for the printer: <b>PDF Print</b> with <b>crop marks and bleed</b>.', how: 'Design: A5 flyer → Download → PDF Print → tick Crop marks and bleed.', check: r => r.s.downloads.some(d => d.job === 'flyer' && d.type === 'pdfprint' && d.marks), do: s => { O.job(s, 'flyer'); O.download(s, { type: 'pdfprint', marks: true }); } },
      { text: '<b>Story</b>: animate it (any animation) and download an <b>MP4 video</b>.', how: 'Design: Instagram story → Animate → Rise → Download → MP4 Video.', check: r => r.s.downloads.some(d => d.job === 'story' && d.type === 'mp4' && d.anim !== 'none'), do: s => { O.job(s, 'story'); O.animate(s, 'rise'); O.download(s, { type: 'mp4' }); } },
    ],
    recap: ['PNG for logos and graphics, JPG for photos.', 'PDF Print with crop marks and bleed for printers.', 'Animate, then MP4 for stories and reels.'] },

  { id: 'share', mod: 'share', mins: 4, title: 'Share and collaborate', panels: ['share'], start: () => { const s = withDesign(DESIGNS.resize); return s; },
    intro: ['Canva designs are shared, not emailed back and forth. <b>Share</b> lets you invite people by email with a permission each: <b>Can view</b>, <b>Can comment</b> or <b>Can edit</b>. The <b>collaboration link</b> can be limited to invited people or opened to anyone with the link.',
      'Give each person the least access they need. A client who should give feedback needs to comment, not edit.',
      'Set up sharing for the bakery post.'],
    keys: [['Can view', 'see the design only'], ['Can comment', 'see and leave comments'], ['Can edit', 'change the design'], ['Collaboration link', 'Only you can access / anyone with the link']],
    tasks: [
      { text: 'Invite <b>Sam</b>, a designer helping you, so they can <b>edit</b>.', how: 'Share → add Sam → Can edit → Invite.', check: r => r.s.share.people.sam === 'edit', do: s => O.invite(s, 'sam', 'edit') },
      { text: 'Invite <b>Ada</b>, the client, so she can leave feedback but <b>not change</b> the design.', how: 'Share → add Ada → Can comment.', check: r => r.s.share.people.ada === 'comment', do: s => O.invite(s, 'ada', 'comment') },
      { text: 'Make a link the bakery can post in a group chat: <b>anyone with the link can view</b>.', how: 'Collaboration link → Anyone with the link → Can view.', check: r => r.s.share.link === 'anyone' && r.s.share.perm === 'view', do: s => O.link(s, 'anyone', 'view') },
    ],
    recap: ['Invite people with the least access they need.', 'Clients comment; collaborators edit.', 'Public links should usually be view-only.'] },
];
LESSONS.forEach((l, i) => { l.modIndex = MODULES.findIndex(m => m.id === l.mod); const inMod = LESSONS.filter(x => x.mod === l.mod); l.no = `${l.modIndex + 1}.${inMod.indexOf(l) + 1}`; l.index = i; });

const REF = [
  ['Sizes', [['Instagram post', '1080 × 1080'], ['Story or reel', '1080 × 1920'], ['YouTube thumbnail', '1280 × 720'], ['Presentation', '1920 × 1080']]],
  ['Editing', [['Shift + click', 'select several'], ['Position', 'align, layers, tidy up'], ['Effects', 'shadow, outline, background'], ['Edit photo', 'BG Remover (Pro)']]],
  ['Downloads', [['PNG', 'logos, graphics, transparency (Pro)'], ['JPG', 'photos, small files'], ['PDF Print', 'printers; crop marks and bleed'], ['MP4', 'animated designs']]],
  ['Sharing', [['Can view', 'look only'], ['Can comment', 'feedback'], ['Can edit', 'collaborators']]],
];

window.OpsCanvaData = { MODULES, LESSONS, REF, SIZES, FONTS, DEFAULT_COLOURS, EFFECTS, ANIMS, ELEMENTS, TEXT_PRESETS, TEMPLATES, JOBS, FILETYPES, PEOPLE, PERMS, BRAND, P, O, run, box, textH, normHex, lumOf, empty, clone };
})();
