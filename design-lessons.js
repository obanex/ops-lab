// Ops Lab · Learn Graphic Design: the lessons and the models behind each design tool.
// The learner designs for Juniper Bakery, a made-up neighbourhood bakery. Each tool (a colour editor, a type
// setter, a layout grid, a crop tool, a print resolution checker, a print preflight and a web exporter) is a
// small model that turns the settings into numbers: contrast ratios, type sizes, grid positions, pixels per
// inch, file sizes. Plain data and maths, so it can be tested without a browser; design.js draws it.
(() => {
const CLIENT = 'Juniper Bakery';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// ── Colour ──────────────────────────────────────────────────────────────────
// HSL to RGB, relative luminance and contrast ratio exactly as WCAG 2 defines them.
function rgb({ h, s, l }) {
  s /= 100; l /= 100; const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
  return [f(0), f(8), f(4)].map(v => Math.round(v * 255));
}
const hex = c => '#' + rgb(c).map(v => v.toString(16).padStart(2, '0')).join('');
const lum = c => { const [r, g, b] = rgb(c).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const hueGap = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };
const LABELS = { light: { h: 0, s: 0, l: 100 }, dark: { h: 0, s: 0, l: 10 } };
const ROLES = [['bg', 'Background', '60% of the design'], ['surface', 'Card', '30%'], ['accent', 'Accent', '10%: buttons and highlights'], ['text', 'Text', 'headings and body copy']];
function colour(s) {
  const label = LABELS[s.label] || LABELS.light;
  return {
    title: contrast(s.text, s.bg), body: contrast(s.text, s.surface), button: contrast(label, s.accent), accentCard: contrast(s.accent, s.surface),
    gapAccent: hueGap(s.accent.h, s.bg.h), gapSurface: hueGap(s.surface.h, s.bg.h), gapAccSurf: hueGap(s.accent.h, s.surface.h),
    sat: { bg: s.bg.s, surface: s.surface.s, accent: s.accent.s, text: s.text.s }, hex: { bg: hex(s.bg), surface: hex(s.surface), accent: hex(s.accent), text: hex(s.text), label: hex(label) },
  };
}

// ── Typography ──────────────────────────────────────────────────────────────
const FONTS = {
  georgia: ['Georgia', 'Georgia, "Times New Roman", serif', 'serif'],
  times: ['Times New Roman', '"Times New Roman", Times, serif', 'serif'],
  helv: ['Helvetica / Arial', '"Helvetica Neue", Helvetica, Arial, sans-serif', 'sans'],
  verdana: ['Verdana', 'Verdana, Geneva, sans-serif', 'sans'],
  system: ['System sans', 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif', 'sans'],
  mono: ['Courier', '"Courier New", Courier, monospace', 'mono'],
  impact: ['Impact', 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif', 'display'],
  script: ['Brush Script', '"Brush Script MT", "Segoe Script", "Snell Roundhand", cursive', 'script'],
  comic: ['Comic Sans', '"Comic Sans MS", "Chalkboard SE", "Comic Neue", cursive', 'casual'],
};
const CLASSES = { serif: 'Serif', sans: 'Sans-serif', mono: 'Monospace', display: 'Display', script: 'Script', casual: 'Casual' };
const RATIOS = [[1.067, 'Minor second'], [1.125, 'Major second'], [1.2, 'Minor third'], [1.25, 'Major third'], [1.333, 'Perfect fourth'], [1.5, 'Perfect fifth'], [1.618, 'Golden ratio']];
function type(s) {
  const r = s.ratio, b = s.base;
  return { base: b, ratio: r, h1: b * r ** 4, h2: b * r ** 2, small: b / r, lh: s.lh, measure: s.measure, para: s.para, head: s.head, body: s.body, headClass: FONTS[s.head][2], bodyClass: FONTS[s.body][2] };
}

// ── Layout grid and spacing ─────────────────────────────────────────────────
const ELS = [['head', 'Headline'], ['text', 'Intro text'], ['btn', 'Button'], ['img', 'Photo']];
const GAPS = [['eye', 'Label → headline'], ['h2t', 'Headline → text'], ['t2b', 'Text → button'], ['sec', 'Hero → next section'], ['pad', 'Page padding']];
function layout(s) {
  const c = s.cols, end = k => c[k][0] + c[k][1] - 1, left = ['head', 'text', 'btn'];
  const g = s.gaps, inside = Math.max(g.eye, g.h2t, g.t2b);
  return {
    cols: c, gaps: g, sameStart: left.every(k => c[k][0] === c.head[0]), leftEnd: Math.max(...left.map(end)), imgStart: c.img[0], imgEnd: end('img'),
    inGrid: ELS.every(([k]) => c[k][0] >= 1 && end(k) <= 12), overlap: Math.max(...left.map(end)) >= c.img[0] && Math.min(...left.map(k => c[k][0])) <= end('img'),
    on8: GAPS.every(([k]) => g[k] % 8 === 0), inside, grouped: g.eye <= 16 && g.h2t <= 24 && g.t2b >= 1.5 * g.h2t, apart: g.sec >= 64 && g.sec >= 2 * inside && g.pad >= 32,
  };
}

// ── Cropping ────────────────────────────────────────────────────────────────
// The scene is 1600 × 1000. The person's face sits at (1000, 300).
const SCENE = { w: 1600, h: 1000, face: [1000, 300], person: { x: 721, y: 120, w: 609, h: 880 } };
const ASPECTS = { '1:1': 1, '4:5': 0.8, '9:16': 9 / 16, '16:9': 16 / 9 };
function crop(s) {
  const a = ASPECTS[s.aspect] || 1, W = SCENE.w, H = SCENE.h;
  const maxH = W / H > a ? H : W / a, h = maxH * clamp(s.size, 20, 100) / 100, w = h * a;
  const x = (W - w) * clamp(s.x, 0, 100) / 100, y = (H - h) * clamp(s.y, 0, 100) / 100;
  const [fx, fy] = SCENE.face, u = (fx - x) / w, v = (fy - y) / h;
  const thirds = Math.min(...[1 / 3, 2 / 3].flatMap(a1 => [1 / 3, 2 / 3].map(b1 => Math.hypot(u - a1, v - b1))));
  return { aspect: s.aspect, x, y, w, h, u, v, inFrame: u > 0.08 && u < 0.92 && v > 0.08 && v < 0.92, thirds, cover: h / H };
}

// ── Resolution ──────────────────────────────────────────────────────────────
const DOCS = { a5: ['A5 flyer, landscape (210 × 148 mm)', 210, 'print'], a2: ['A2 poster, landscape (594 × 420 mm)', 594, 'print'], web: ['Website banner, 1920 px wide', 1920, 'screen'] };
const IMAGES = { stock: ['Free stock photo', 1280, 853], web: ['Photo resized for the web', 2400, 1600], phone: ['Phone camera', 4032, 3024], pro: ['Pro camera', 6000, 4000] };
function res(s) {
  const [, width, kind] = DOCS[s.doc], [, pw, ph] = IMAGES[s.img];
  const kb = Math.round(pw * ph * 0.12 / 1000);
  if (kind === 'screen') return { doc: s.doc, img: s.img, kind, px: pw, ratio: pw / width, kb };
  const inches = width / 25.4;
  return { doc: s.doc, img: s.img, kind, px: pw, inches, ppi: pw / inches, kb };
}

// ── Print preflight ─────────────────────────────────────────────────────────
const FORMATS_PRINT = { png: 'PNG image', jpg: 'JPEG image', pdf: 'PDF', pdfx: 'PDF/X (print standard)' };
function print(s) {
  const issues = [];
  if (s.bleed < 3) issues.push('No bleed: a white sliver may show at the trimmed edge.');
  else if (!s.extend) issues.push('Bleed is set, but the background stops at the trim line.');
  if (s.mode !== 'cmyk') issues.push('RGB colours: bright greens and blues will print duller than on screen.');
  if (s.safe < 5) issues.push(`Text is ${s.safe} mm from the edge: it may be trimmed off.`);
  if (s.fonts !== 'embed') issues.push('Fonts are not embedded: the printer may swap them.');
  if (s.format === 'png' || s.format === 'jpg') issues.push('Images flatten the text and lose print settings: send a PDF.');
  return { ...s, issues };
}

// ── Web export ──────────────────────────────────────────────────────────────
const ASSETS = [
  { id: 'logo', name: 'Logo', note: 'flat shapes, needs a transparent background', kind: 'vector', alpha: true },
  { id: 'hero', name: 'Hero photo', note: 'a 2400 px photo of bread', kind: 'photo', alpha: false },
  { id: 'icon', name: 'Cut-out croissant', note: 'a photo on a transparent background', kind: 'photo', alpha: true },
  { id: 'shot', name: 'Menu screenshot', note: 'sharp text and flat colour', kind: 'text', alpha: false },
];
const WEBFMT = { svg: 'SVG', png: 'PNG', jpg: 'JPEG', webp: 'WebP' };
function sizeOf(a, f, q) {
  const k = q / 100;
  if (a.id === 'logo') return { svg: 6, png: 42, jpg: 38, webp: 20 }[f];
  if (a.id === 'hero') { const j = 80 + 1100 * k ** 3; return { svg: null, png: 4800, jpg: j, webp: 0.7 * j }[f]; }
  if (a.id === 'icon') return { svg: null, png: 180, jpg: 30 + 60 * k ** 2, webp: 40 + 60 * k ** 2 }[f];
  return { svg: null, png: 140, jpg: 40 + 120 * k ** 2, webp: 30 + 90 * k ** 2 }[f];
}
function web(s) {
  const rows = ASSETS.map(a => {
    const { f, q } = s[a.id], kb = sizeOf(a, f, q), issues = [];
    if (kb === null) issues.push(`${WEBFMT[f]} cannot hold a photo`);
    if (a.alpha && f === 'jpg') issues.push('JPEG has no transparency: it gets a white box');
    if (a.id === 'hero' && (f === 'jpg' || f === 'webp') && q < 60) issues.push('Blocky: quality below 60');
    if (a.id === 'shot' && f === 'jpg') issues.push('JPEG blurs small text');
    if (a.id === 'shot' && f === 'webp' && q < 75) issues.push('Text goes fuzzy below quality 75');
    return { ...a, f, q, kb, issues };
  });
  const total = rows.reduce((n, r) => n + (r.kb || 0), 0);
  const right = { logo: ['svg'], hero: ['jpg', 'webp'], icon: ['png', 'webp'], shot: ['png', 'webp'] };
  return { rows, total, ok: rows.every(r => right[r.id].includes(r.f)), clean: rows.every(r => !r.issues.length) };
}

function run(tool, s) {
  switch (tool) {
    case 'colour': return colour(s);
    case 'type': return type(s);
    case 'layout': return layout(s);
    case 'crop': return crop(s);
    case 'res': return res(s);
    case 'print': return print(s);
    case 'web': return web(s);
  }
  return {};
}

// ── The course ──────────────────────────────────────────────────────────────
const MODULES = [
  { id: 'colour', name: 'Colour', blurb: 'Colours people can read, colours that belong together, and how much of each to use.' },
  { id: 'type', name: 'Typography', blurb: 'Sizes that show what matters, text that is easy to read, and fonts that work together.' },
  { id: 'layout', name: 'Layout', blurb: 'Line things up on a grid, use space to group, and crop pictures for every screen.' },
  { id: 'output', name: 'Production', blurb: 'Enough pixels for print, files a printer can use, and light, sharp images for the web.' },
];
const C = (h, s, l) => ({ h, s, l });

const LESSONS = [
  { id: 'contrast', mod: 'colour', mins: 5, title: 'Contrast you can read', tool: 'colour', lock: ['bg', 'surface'],
    intro: [`Your first client is <b>${CLIENT}</b>. Their old designer loved pale, delicate colours, and customers keep saying the website is hard to read.`,
      'Readability depends on <b>contrast</b>: how different the text is in lightness from what is behind it. It is measured as a ratio from 1:1 (invisible) to 21:1 (black on white). The accessibility standard (WCAG) asks for at least <b>4.5:1</b> for normal text and <b>7:1</b> for its stricter level.',
      'Hue barely matters: it is lightness that does the work. Adjust the text, the accent colour and the button label.'],
    keys: [['Contrast ratio', '1:1 to 21:1, from the lightness of two colours'], ['4.5:1', 'minimum for body text (WCAG AA)'], ['3:1', 'minimum for large text and shapes'], ['7:1', 'enhanced contrast (WCAG AAA)']],
    start: { bg: C(38, 40, 93), surface: C(40, 30, 98), text: C(30, 12, 62), accent: C(45, 95, 58), label: 'light' }, action: 'Check the design',
    tasks: [
      { text: 'Make the body text on the card readable: contrast of <b>4.5:1 or more</b>.', how: 'Drag the Text lightness down to about 30.', check: r => r.body >= 4.5, try: { text: C(30, 12, 30) } },
      { text: 'Make the button label readable on the accent colour: <b>4.5:1 or more</b>.', how: 'Switch the button label to Dark (or darken the accent a lot).', check: r => r.button >= 4.5, try: { label: 'dark' } },
      { text: 'Go further for the big title: <b>7:1 or more</b> against the background.', how: 'Text lightness 20 or lower.', check: r => r.title >= 7, try: { text: C(30, 12, 18) } },
    ],
    recap: ['Contrast comes from lightness, not hue.', 'Body text needs at least 4.5:1; aim higher for long reading.', 'Check button labels too: white on yellow almost always fails.'] },

  { id: 'harmony', mod: 'colour', mins: 5, title: 'Colours that work together', tool: 'colour', lock: ['text'], wheel: true,
    intro: ['Colours look planned when their <b>hues</b> (positions on the colour wheel) have a clear relationship. Three classic schemes:',
      '<b>Complementary</b>: opposite on the wheel, about 180° apart. Strong and energetic. <b>Analogous</b>: neighbours, 20–45° apart. Calm and natural. <b>Triadic</b>: three hues evenly spaced, 120° apart. Lively but balanced.',
      'The wheel shows where your background, card and accent hues sit. Move the hue sliders to build each scheme.'],
    keys: [['Hue', 'the colour itself, as an angle on the wheel'], ['Saturation', 'how vivid it is, 0 = grey'], ['Lightness', '0 = black, 100 = white'], ['Complementary', 'opposite hues, 180°'], ['Analogous', 'neighbouring hues'], ['Triadic', 'three hues 120° apart']],
    start: { bg: C(200, 50, 88), surface: C(200, 25, 97), text: C(210, 30, 15), accent: C(210, 70, 45), label: 'light' }, action: 'Check the design',
    tasks: [
      { text: '<b>Complementary</b>: put the accent hue 165–195° away from the background hue, with both saturations at 40 or more.', how: 'Background hue 200, accent hue 25 (an orange against blue).', check: r => r.gapAccent >= 165 && r.gapAccent <= 195 && r.sat.bg >= 40 && r.sat.accent >= 40, try: { accent: C(25, 80, 45) } },
      { text: '<b>Analogous</b>: an accent 20–45° from the background hue, both saturations at 40 or more.', how: 'Background hue 200, accent hue 235.', check: r => r.gapAccent >= 20 && r.gapAccent <= 45 && r.sat.bg >= 40 && r.sat.accent >= 40, try: { accent: C(235, 70, 45) } },
      { text: '<b>Triadic</b>: card, background and accent hues all about 120° apart (±15°), each with saturation 30 or more.', how: 'Background 200, card 320, accent 80.', check: r => [r.gapSurface, r.gapAccent, r.gapAccSurf].every(g => g >= 105 && g <= 135) && Object.entries(r.sat).filter(([k]) => k !== 'text').every(([, v]) => v >= 30), try: { surface: C(320, 40, 95), accent: C(80, 70, 40) } },
    ],
    recap: ['Pick colours by their relationship on the wheel, not one by one.', 'Complementary colours make the accent jump out; analogous ones feel calm.', 'Lightness and saturation still need adjusting so text stays readable.'] },

  { id: 'balance', mod: 'colour', mins: 5, title: 'The 60-30-10 rule', tool: 'colour', lock: ['text'],
    intro: ['When every colour shouts, nothing stands out. Interior designers and graphic designers use the <b>60-30-10 rule</b>: about 60% of the design in a quiet main colour, 30% in a second colour, and just 10% in a bold accent.',
      'Here the background is 60%, the card 30%, and the button and highlights are the 10%. Right now the two big areas are the loudest colours on the page.',
      'Calm the big areas down, let the accent do the shouting, and keep everything readable.'],
    keys: [['60%', 'the dominant, quiet colour'], ['30%', 'a supporting colour'], ['10%', 'the accent that draws the eye'], ['Saturation', 'turn it down for large areas']],
    start: { bg: C(330, 85, 62), surface: C(55, 90, 62), text: C(30, 20, 14), accent: C(210, 12, 60), label: 'light' }, action: 'Check the design',
    tasks: [
      { text: 'Quiet the big areas: background and card both at saturation <b>25 or less</b>.', how: 'Saturation 15 for both, and raise their lightness to 90+.', check: r => r.sat.bg <= 25 && r.sat.surface <= 25, try: { bg: C(35, 15, 92), surface: C(40, 15, 98) } },
      { text: 'Let the accent pop: saturation <b>60 or more</b>, and at least <b>3:1</b> against the card.', how: 'Accent hue 15, saturation 80, lightness 42.', check: r => r.sat.accent >= 60 && r.accentCard >= 3, try: { accent: C(15, 80, 42) } },
      { text: 'All of it at once, still readable: body text and button label both <b>4.5:1 or more</b>.', how: 'Quiet background and card, a vivid dark accent with a light label.', check: r => r.sat.bg <= 25 && r.sat.surface <= 25 && r.sat.accent >= 60 && r.accentCard >= 3 && r.body >= 4.5 && r.button >= 4.5, try: { bg: C(35, 15, 92), surface: C(40, 15, 98), accent: C(15, 80, 42), label: 'light' } },
    ],
    recap: ['Big areas want quiet colours; save strong colour for small things.', 'An accent works because there is little of it.', 'Always recheck contrast after changing colours.'] },

  { id: 'scale', mod: 'type', mins: 5, title: 'Type hierarchy', tool: 'type', lock: ['head', 'body', 'lh', 'measure', 'para'],
    intro: ['<b>Hierarchy</b> tells the reader what to read first. The simplest tool is size: the headline biggest, then subheadings, then body text.',
      'Rather than guessing sizes, designers use a <b>type scale</b>: start from the body size and multiply by the same ratio for each step up. A bigger ratio gives more drama.',
      'Here the headline is body size × ratio⁴, the subheading × ratio². Right now everything is small and nearly the same size.'],
    keys: [['Hierarchy', 'the order the eye reads things in'], ['Body size', '16–20 px for reading on screen'], ['Type scale', 'sizes that grow by a fixed ratio'], ['Ratio', '1.2–1.333 for most websites, 1.5+ for posters']],
    start: { head: 'georgia', body: 'helv', base: 13, ratio: 1.067, lh: 1.5, measure: 62, para: 1 }, action: 'Check the type',
    tasks: [
      { text: 'Set the body text to a comfortable <b>16–20 px</b>.', how: 'Body size 17 px.', check: r => r.base >= 16 && r.base <= 20, try: { base: 17 } },
      { text: 'Make the headline at least <b>twice</b> the body size.', how: 'Ratio 1.25 (Major third) or more.', check: r => r.h1 >= 2 * r.base, try: { base: 17, ratio: 1.25 } },
      { text: 'Keep it tasteful: body 16–20 px with a headline between <b>2× the body and 64 px</b>.', how: 'Body 17 px with a ratio of 1.333: the headline is about 54 px.', check: r => r.base >= 16 && r.base <= 20 && r.h1 >= 2 * r.base && r.h1 <= 64, try: { base: 17, ratio: 1.333 } },
    ],
    recap: ['Pick the body size first, then build the other sizes from it.', 'A consistent ratio makes sizes feel related.', 'Bigger is not always better: the headline should lead, not swamp.'] },

  { id: 'reading', mod: 'type', mins: 5, title: 'Text that is easy to read', tool: 'type', lock: ['head', 'body', 'base', 'ratio'],
    intro: ['Even at a good size, text can be tiring. Three settings decide how comfortable a paragraph is.',
      '<b>Line height</b> (leading): too tight and lines blur together; around <b>1.4–1.6</b> times the font size is right for body text. <b>Line length</b> (the measure): <b>45–75 characters</b> per line. Longer and the eye loses its place going back. <b>Paragraph spacing</b> separates ideas.',
      'The bakery’s “Our story” page has text crammed into one long block.'],
    keys: [['Leading', 'space between lines, as a multiple of the font size'], ['Measure', 'characters per line: 45–75 is ideal'], ['Paragraph spacing', 'the gap between paragraphs'], ['ch', 'a CSS unit: the width of one character']],
    start: { head: 'georgia', body: 'georgia', base: 17, ratio: 1.25, lh: 1.0, measure: 110, para: 0 }, action: 'Check the type',
    tasks: [
      { text: 'Set the line height to <b>1.4–1.7</b>.', how: 'Line height 1.5.', check: r => r.lh >= 1.4 && r.lh <= 1.7, try: { lh: 1.5 } },
      { text: 'Bring the line length to <b>45–75 characters</b>.', how: 'Line length 65 characters.', check: r => r.measure >= 45 && r.measure <= 75, try: { measure: 65 } },
      { text: 'Separate the paragraphs with at least <b>0.75 em</b> of space, keeping the other two settings right.', how: 'Paragraph spacing 1 em, line height 1.5, line length 65.', check: r => r.para >= 0.75 && r.lh >= 1.4 && r.lh <= 1.7 && r.measure >= 45 && r.measure <= 75, try: { para: 1, lh: 1.5, measure: 65 } },
    ],
    recap: ['Body text wants a line height of about 1.5.', 'Keep lines between 45 and 75 characters: narrow columns read faster.', 'White space is part of the design, not wasted room.'] },

  { id: 'pairing', mod: 'type', mins: 4, title: 'Pairing fonts', tool: 'type', lock: ['base', 'ratio', 'lh', 'measure', 'para'],
    intro: ['Most good designs use <b>one or two</b> font families. A common recipe is contrast: a <b>serif</b> (with small strokes on the letter ends) paired with a <b>sans-serif</b> (without).',
      'Fonts also have jobs. <b>Display</b> fonts like Impact are built to be big and loud, so they suit headlines only. <b>Script</b> and casual fonts are hard to read in a paragraph. Body text needs a plain serif or sans-serif.',
      'The bakery’s menu uses a casual font for headings and a script font for everything else.'],
    keys: [['Serif', 'Georgia, Times: small strokes at the letter ends'], ['Sans-serif', 'Helvetica, Verdana: clean, no strokes'], ['Display', 'made for large sizes only'], ['Script', 'handwriting style: short phrases only']],
    start: { head: 'comic', body: 'script', base: 17, ratio: 1.25, lh: 1.5, measure: 62, para: 1 }, action: 'Check the type',
    tasks: [
      { text: 'Give the body text a font made for reading: a <b>serif or sans-serif</b>.', how: 'Body font: Georgia, Helvetica or Verdana.', check: r => ['serif', 'sans'].includes(r.bodyClass), try: { body: 'helv' } },
      { text: 'A classic pair: a <b>serif with a sans-serif</b>, either way round.', how: 'Heading Georgia with body Helvetica (or Helvetica headings with Georgia body).', check: r => ['serif', 'sans'].includes(r.headClass) && ['serif', 'sans'].includes(r.bodyClass) && r.headClass !== r.bodyClass, try: { head: 'georgia', body: 'helv' } },
      { text: 'A louder look: a <b>display</b> font for the heading with a readable body font.', how: 'Heading Impact with body Georgia or Helvetica.', check: r => r.headClass === 'display' && ['serif', 'sans'].includes(r.bodyClass), try: { head: 'impact', body: 'georgia' } },
    ],
    recap: ['Use one or two font families.', 'Pair fonts that contrast: serif and sans-serif.', 'Keep display and script fonts for short, large text.'] },

  { id: 'grid', mod: 'layout', mins: 5, title: 'Work on a grid', tool: 'layout', lock: ['gaps'],
    intro: ['Designs that feel tidy are almost always built on a <b>grid</b>: invisible columns that every element lines up to. Websites commonly use <b>12 columns</b>, because 12 splits evenly into halves, thirds and quarters.',
      'Each element starts on a column and spans a number of columns. Line up the left edges and the eye reads the page as one clear shape.',
      'The bakery’s homepage hero has drifted: nothing quite lines up. The faint stripes are the columns.'],
    keys: [['Grid', 'columns that elements snap to'], ['Column span', 'how many columns an element covers'], ['Gutter', 'the gap between columns'], ['Alignment', 'shared edges make a layout feel calm']],
    start: { cols: { head: [2, 6], text: [1, 7], btn: [3, 3], img: [6, 6] }, gaps: { eye: 8, h2t: 16, t2b: 32, sec: 96, pad: 48 } }, action: 'Check the layout',
    tasks: [
      { text: 'Give the headline, text and button the <b>same starting column</b>.', how: 'Start all three on column 1.', check: r => r.sameStart, try: { cols: { head: [1, 6], text: [1, 7], btn: [1, 3], img: [6, 6] } } },
      { text: 'Put the photo in the <b>right half</b>: columns 7 to 12.', how: 'Photo: start 7, span 6.', check: r => r.imgStart === 7 && r.imgEnd === 12, try: { cols: { head: [1, 6], text: [1, 7], btn: [1, 3], img: [7, 6] } } },
      { text: 'All of it, with <b>no overlap</b>: the left elements end before the photo starts, and nothing runs past column 12.', how: 'Headline and text span 6 columns, button 3, all from column 1; photo 7–12.', check: r => r.sameStart && r.imgStart === 7 && r.imgEnd === 12 && !r.overlap && r.inGrid, try: { cols: { head: [1, 6], text: [1, 6], btn: [1, 3], img: [7, 6] } } },
    ],
    recap: ['Lay elements on a grid and share edges wherever you can.', 'Twelve columns split into halves, thirds and quarters.', 'Leave the gutters empty: overlapping by accident looks like a mistake.'] },

  { id: 'spacing', mod: 'layout', mins: 5, title: 'Spacing and proximity', tool: 'layout', lock: ['cols'],
    intro: ['Space is how a design says what belongs together. The <b>law of proximity</b>: things close together are read as a group, things far apart as separate.',
      'Designers pick spacing from a <b>scale</b>, often multiples of <b>8 px</b> (8, 16, 24, 32, 48, 64…), instead of random numbers. The result looks deliberate and lines up on every screen.',
      'Right now the gaps on the bakery hero are random, and the headline is closer to the button than to its own text.'],
    keys: [['Proximity', 'close = related, far = separate'], ['8-point scale', 'spacing in multiples of 8 px'], ['Padding', 'space inside the edge of the page or a box'], ['White space', 'empty space that gives content room']],
    start: { cols: { head: [1, 6], text: [1, 6], btn: [1, 3], img: [7, 6] }, gaps: { eye: 14, h2t: 30, t2b: 10, sec: 20, pad: 12 } }, action: 'Check the layout',
    tasks: [
      { text: 'Put every gap on the <b>8-point scale</b> (a multiple of 8).', how: 'For example 8, 16, 32, 96 and 48.', check: r => r.on8, try: { gaps: { eye: 8, h2t: 32, t2b: 8, sec: 24, pad: 16 } } },
      { text: 'Group what belongs together: label → headline <b>16 or less</b>, headline → text <b>24 or less</b>, and the button at least <b>1.5×</b> further from the text.', how: 'Label → headline 8, headline → text 16, text → button 32.', check: r => r.grouped, try: { gaps: { eye: 8, h2t: 16, t2b: 32, sec: 24, pad: 16 } } },
      { text: 'Separate the sections: the next section at least <b>64 px</b> and twice any gap inside the hero, page padding <b>32 or more</b>, everything on the 8-point scale.', how: 'Hero → next section 96, page padding 48.', check: r => r.apart && r.on8 && r.grouped, try: { gaps: { eye: 8, h2t: 16, t2b: 32, sec: 96, pad: 48 } } },
    ],
    recap: ['Small gaps inside groups, bigger gaps between them.', 'Take spacing from a scale such as multiples of 8.', 'Generous padding and section gaps make a page feel calm.'] },

  { id: 'crop', mod: 'layout', mins: 5, title: 'Crop for every format', tool: 'crop',
    intro: ['One photo has to work in many shapes: a square, a tall phone story, a wide banner. Each <b>aspect ratio</b> needs its own crop.',
      'Keep the subject well inside the frame, and use the <b>rule of thirds</b>: a face on a third line or where two lines cross usually looks better than one dead centre.',
      'Tall stories have <b>safe zones</b>: the app puts its own buttons over the top and bottom, so keep faces out of them. Change the shape, zoom and position of the crop.'],
    keys: [['Aspect ratio', 'width : height. 4:5 feed post, 9:16 story, 16:9 banner'], ['Rule of thirds', 'put the subject on a third line or crossing'], ['Safe zone', 'the area no buttons or captions cover'], ['Headroom', 'space above the head: not too much, not cut off']],
    start: { aspect: '1:1', size: 100, x: 50, y: 50 }, action: 'Export the crop',
    tasks: [
      { text: '<b>4:5 feed post</b>: the face on the top third line (within 5%), well inside the frame.', how: '4:5, zoom 100%, left–right around 75%.', check: r => r.aspect === '4:5' && Math.abs(r.v - 1 / 3) <= 0.05 && r.inFrame, try: { aspect: '4:5', size: 100, x: 75, y: 0 } },
      { text: '<b>9:16 story</b>: the face inside the safe zone (not in the top 14% or the bottom 25%), and the crop at least 70% of the photo’s height.', how: '9:16, zoom 100%, left–right around 70%.', check: r => r.aspect === '9:16' && r.v >= 0.14 && r.v <= 0.75 && r.u > 0.1 && r.u < 0.9 && r.cover >= 0.7, try: { aspect: '9:16', size: 100, x: 70, y: 0 } },
      { text: '<b>16:9 banner</b>: the face on a <b>thirds crossing</b> (within 5%).', how: '16:9, zoom 66%, left–right 54%, up–down 25%.', check: r => r.aspect === '16:9' && r.thirds <= 0.05, try: { aspect: '16:9', size: 66, x: 54, y: 25 } },
    ],
    recap: ['Crop separately for each shape instead of squashing one image.', 'A face on a third line feels balanced and leaves room to breathe.', 'Respect safe zones on stories and reels.'] },

  { id: 'resolution', mod: 'output', mins: 5, title: 'Resolution: pixels and print', tool: 'res',
    intro: ['On paper, sharpness is measured in <b>pixels per inch</b> (PPI): how many image pixels are squeezed into each inch once printed. <b>300 PPI</b> is the standard for things held in the hand; large posters seen from further away can use less, about <b>150–240 PPI</b>.',
      'To work it out: image width in pixels ÷ printed width in inches (millimetres ÷ 25.4).',
      'On screens, more pixels are not free: a huge image is slow to download. For a banner shown 1920 px wide, an image 1–2× that width is plenty.'],
    keys: [['PPI', 'image pixels per printed inch'], ['300 PPI', 'sharp print for flyers and cards'], ['1 inch', '25.4 mm'], ['2×', 'enough for sharp high-density (retina) screens']],
    start: { doc: 'a5', img: 'stock' }, action: 'Check the file',
    tasks: [
      { text: '<b>A5 flyer</b>: choose a photo that prints at <b>300 PPI or more</b>.', how: 'The phone camera photo: 4032 px over 8.3 inches is about 488 PPI.', check: r => r.doc === 'a5' && r.ppi >= 300, try: { doc: 'a5', img: 'phone' } },
      { text: '<b>A2 poster</b>: a photo that prints at <b>240 PPI or more</b>.', how: 'Only the pro camera photo: 6000 px over 23.4 inches is about 256 PPI.', check: r => r.doc === 'a2' && r.ppi >= 240, try: { doc: 'a2', img: 'pro' } },
      { text: '<b>Website banner</b>: a photo at least 1920 px wide but no more than <b>2×</b> that, so it is sharp without being slow.', how: 'The photo resized for the web: 2400 px.', check: r => r.doc === 'web' && r.ratio >= 1 && r.ratio <= 2, try: { doc: 'web', img: 'web' } },
    ],
    recap: ['Print needs about 300 PPI up close; posters can use less.', 'PPI = pixels ÷ inches. You cannot add real detail by enlarging.', 'For screens, size images to the display, at most 2×.'] },

  { id: 'print', mod: 'output', mins: 5, title: 'Ready for the printer', tool: 'print',
    intro: ['Printers cut stacks of paper with a blade, and the cut moves by a millimetre or two. So print files have three lines: the <b>trim</b> (the finished size), the <b>bleed</b> (about 3 mm beyond it, where the background carries on so no white sliver shows) and the <b>safe area</b> (about 5 mm inside, where text is never cut off).',
      'Screens mix red, green and blue light (<b>RGB</b>); printers mix cyan, magenta, yellow and black ink (<b>CMYK</b>). Design for print in CMYK so you see the real colours.',
      'The usual file to send is a <b>PDF/X</b>, with fonts embedded so nothing gets swapped. Get the bakery’s flyer through the printer’s checks.'],
    keys: [['Trim', 'where the paper is cut'], ['Bleed', 'extra background beyond the trim, usually 3 mm'], ['Safe area', 'keep text 5 mm or more inside the trim'], ['CMYK', 'the four print inks'], ['PDF/X', 'the PDF standard for printing']],
    start: { mode: 'rgb', bleed: 0, extend: false, safe: 2, fonts: 'missing', format: 'png' }, action: 'Send to the printer',
    tasks: [
      { text: 'Add <b>3 mm of bleed</b> and extend the background into it.', how: 'Bleed 3 mm, then tick “Background fills the bleed”.', check: r => r.bleed >= 3 && r.extend, try: { bleed: 3, extend: true } },
      { text: 'Set the colours to <b>CMYK</b> and export a <b>PDF/X</b>.', how: 'Colour mode CMYK, format PDF/X.', check: r => r.mode === 'cmyk' && r.format === 'pdfx', try: { mode: 'cmyk', format: 'pdfx' } },
      { text: 'Pass every check: text <b>5 mm or more</b> from the edge and fonts embedded, as well as the above.', how: 'Safe margin 5 mm, fonts embedded, plus bleed, CMYK and PDF/X.', check: r => r.issues.length === 0, try: { bleed: 3, extend: true, mode: 'cmyk', format: 'pdfx', safe: 5, fonts: 'embed' } },
    ],
    recap: ['Bleed past the trim, keep text inside the safe area.', 'Design print in CMYK and send a PDF/X with fonts embedded.', 'Ask the printer for their specification before you start.'] },

  { id: 'export', mod: 'output', mins: 6, title: 'Export for the web', tool: 'web',
    intro: ['Every image format is good at something. <b>SVG</b> is drawn from shapes, so logos stay razor sharp at any size and weigh almost nothing. <b>JPEG</b> squeezes photos small but has no transparency and smudges text. <b>PNG</b> is lossless and transparent but heavy for photos. <b>WebP</b> does nearly everything, smaller.',
      '<b>Quality</b> (0–100) trades file size against detail. Most photos look fine from about 60–80.',
      'The bakery’s new homepage loads slowly. Choose a format for each image, keep everything looking right, and get the page under <b>500 KB</b>.'],
    keys: [['SVG', 'vector: logos, icons, illustrations'], ['JPEG', 'photos with no transparency'], ['PNG', 'lossless; transparency and screenshots'], ['WebP', 'modern: photos or transparency, smaller files'], ['KB', 'kilobytes: smaller loads faster']],
    start: { logo: { f: 'png', q: 80 }, hero: { f: 'png', q: 90 }, icon: { f: 'jpg', q: 80 }, shot: { f: 'jpg', q: 70 } }, action: 'Export the images',
    tasks: [
      { text: 'Give each image a format that suits it: a <b>vector</b> logo, a <b>lossy</b> photo, <b>transparency</b> for the cut-out, and <b>crisp text</b> for the screenshot.', how: 'Logo SVG, hero JPEG or WebP, croissant PNG or WebP, screenshot PNG or WebP.', check: r => r.ok, try: { logo: { f: 'svg', q: 80 }, hero: { f: 'webp', q: 80 }, icon: { f: 'webp', q: 80 }, shot: { f: 'png', q: 80 } } },
      { text: 'Get the whole page under <b>500 KB</b> with right formats and <b>no warnings</b> (nothing blocky or blurry).', how: 'Logo SVG, hero WebP at 65, croissant WebP at 80, screenshot WebP at 80.', check: r => r.ok && r.clean && r.total < 500, try: { logo: { f: 'svg', q: 80 }, hero: { f: 'webp', q: 65 }, icon: { f: 'webp', q: 80 }, shot: { f: 'webp', q: 80 } } },
    ],
    recap: ['Logos and icons: SVG. Photos: JPEG or WebP. Transparency or screenshots: PNG or WebP.', 'Quality 60–80 is usually indistinguishable from 100 and far smaller.', 'Light pages load faster and rank better.'] },
];
LESSONS.forEach((l, i) => { l.modIndex = MODULES.findIndex(m => m.id === l.mod); const inMod = LESSONS.filter(x => x.mod === l.mod); l.no = `${l.modIndex + 1}.${inMod.indexOf(l) + 1}`; l.index = i; });

const REF = [
  ['Colour', [['Body text', 'contrast 4.5:1 or more'], ['Large text, icons', '3:1 or more'], ['60-30-10', 'quiet main, supporting, bold accent'], ['Schemes', 'complementary 180°, analogous 30°, triadic 120°']]],
  ['Type', [['Body', '16–20 px on screen'], ['Line height', '1.4–1.6'], ['Line length', '45–75 characters'], ['Fonts', 'one or two families']]],
  ['Layout', [['Grid', '12 columns on the web'], ['Spacing', 'multiples of 8 px'], ['Proximity', 'related = close'], ['Crops', '1:1, 4:5, 9:16, 16:9']]],
  ['Output', [['Print', '300 PPI, 3 mm bleed, 5 mm safe area, CMYK, PDF/X'], ['Web', 'SVG logos, JPEG/WebP photos, quality 60–80']]],
];

window.OpsDesignData = { CLIENT, MODULES, LESSONS, REF, ROLES, LABELS, FONTS, CLASSES, RATIOS, ELS, GAPS, SCENE, ASPECTS, DOCS, IMAGES, FORMATS_PRINT, ASSETS, WEBFMT, run, colour, type, layout, crop, res, print, web, rgb, hex, contrast, hueGap, sizeOf };
})();
