// Ops Lab · Learn Digital Marketing: the lessons, the pretend business and the models behind each tool.
// Every lesson works on Fernhill Coffee, a small online coffee roaster. Each tool (an ads report, a funnel,
// a search results preview, a keyword planner, a search ad auction, a social ads manager, an email sender,
// a link builder, an A/B test and a budget planner) is a small model: you change the settings, run it,
// and the numbers come back. Everything here is plain data and maths, so it can be tested without a
// browser; marketing.js draws it.
(() => {
const BRAND = 'Fernhill Coffee', SITE = 'fernhill.coffee', AOV = 36;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const num = v => { const n = parseFloat(String(v ?? '').replace(/[,$£€%×x\s]/g, '')); return Number.isFinite(n) ? n : NaN; };
const near = (v, want, tol) => Math.abs(num(v) - want) <= tol;

// ── 1.1 The campaign report ─────────────────────────────────────────────────
const REPORT = [
  { id: 'brand', name: 'Search · Brand', spend: 400, imp: 8000, clicks: 960, conv: 48, rev: 1920 },
  { id: 'generic', name: 'Search · Generic', spend: 1200, imp: 60000, clicks: 1800, conv: 40, rev: 1600 },
  { id: 'social', name: 'Social · Prospecting', spend: 900, imp: 150000, clicks: 1350, conv: 15, rev: 540 },
  { id: 'email', name: 'Email · Newsletter', spend: 100, imp: 20000, clicks: 600, conv: 30, rev: 1080 },
];

// ── 1.3 The checkout funnel ─────────────────────────────────────────────────
const FUNNEL = {
  visits: 10000,
  steps: [
    { id: 'view', name: 'Landing page → product page', rate: 0.55, bench: 0.55 },
    { id: 'cart', name: 'Product page → add to cart', rate: 0.17, bench: 0.18 },
    { id: 'checkout', name: 'Cart → start checkout', rate: 0.62, bench: 0.60 },
    { id: 'pay', name: 'Checkout → payment complete', rate: 0.24, bench: 0.45 },
  ],
  fixes: [
    { id: 'guest', name: 'Allow guest checkout (no forced account)', eff: { pay: 0.14 } },
    { id: 'ship', name: 'Show the shipping cost on the product page', eff: { pay: 0.09 } },
    { id: 'reviews', name: 'Add customer reviews to product pages', eff: { cart: 0.02 } },
    { id: 'popup', name: 'Add a newsletter pop-up on arrival', eff: { view: -0.06 } },
    { id: 'fields', name: 'Ask four more questions at checkout', eff: { pay: -0.06 } },
    { id: 'logo', name: 'Redesign the logo', eff: {} },
  ],
  max: 2,
};
function funnel(s) {
  const fixes = FUNNEL.fixes.filter(f => (s.fixes || []).includes(f.id));
  let n = FUNNEL.visits; const rows = [];
  for (const st of FUNNEL.steps) {
    const rate = clamp(st.rate + fixes.reduce((a, f) => a + (f.eff[st.id] || 0), 0), 0.01, 0.95);
    const from = n; n = Math.round(n * rate);
    rows.push({ ...st, rate, from, to: n, gap: st.bench - rate });
  }
  return { rows, orders: n, conv: n / FUNNEL.visits, fixes: fixes.map(f => f.id), diag: s.diag || '' };
}

// ── 2.1 Search results preview ──────────────────────────────────────────────
const CTA_WORDS = ['order', 'start', 'try', 'get', 'shop', 'subscribe', 'join', 'buy', 'choose', 'discover'];
function seo(s) {
  const title = String(s.title || '').trim(), desc = String(s.desc || '').trim(), slug = String(s.slug || '').trim();
  const kw = 'coffee subscription';
  const words = slug.split('-').filter(Boolean);
  return {
    title: { len: title.length, kw: title.toLowerCase().includes(kw), brand: /fernhill/i.test(title) },
    desc: { len: desc.length, kw: desc.toLowerCase().includes(kw), cta: CTA_WORDS.some(w => new RegExp(`\\b${w}`, 'i').test(desc)) },
    slug: { clean: /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug), kw: slug.includes('coffee-subscription'), words: words.length },
  };
}

// ── 2.2 Keyword planner ─────────────────────────────────────────────────────
const KEYWORDS = [
  { id: 'k1', kw: 'coffee subscription', vol: 9900, kd: 68, intent: 'commercial' },
  { id: 'k2', kw: 'best coffee subscription', vol: 4400, kd: 55, intent: 'commercial' },
  { id: 'k3', kw: 'coffee gift box', vol: 2900, kd: 38, intent: 'commercial' },
  { id: 'k4', kw: 'monthly coffee delivery', vol: 1600, kd: 31, intent: 'transactional' },
  { id: 'k5', kw: 'fresh coffee beans delivery', vol: 1300, kd: 28, intent: 'transactional' },
  { id: 'k6', kw: 'whole bean coffee subscription', vol: 880, kd: 24, intent: 'transactional' },
  { id: 'k7', kw: 'single origin coffee subscription', vol: 590, kd: 18, intent: 'transactional' },
  { id: 'k8', kw: 'how to brew pour over coffee', vol: 12100, kd: 35, intent: 'informational' },
  { id: 'k9', kw: 'french press coffee ratio', vol: 6600, kd: 22, intent: 'informational' },
  { id: 'k10', kw: 'what is single origin coffee', vol: 1900, kd: 15, intent: 'informational' },
  { id: 'k11', kw: 'coffee', vol: 1220000, kd: 100, intent: 'informational' },
  { id: 'k12', kw: 'starbucks coffee', vol: 201000, kd: 92, intent: 'navigational' },
];
function keywords(s) {
  const page = s.page || 'product', ids = s[page] || [];
  const list = KEYWORDS.filter(k => ids.includes(k.id));
  const vol = list.reduce((a, k) => a + k.vol, 0), kd = list.length ? list.reduce((a, k) => a + k.kd, 0) / list.length : 0;
  return { page, n: list.length, vol, kd, intents: [...new Set(list.map(k => k.intent))], list };
}

// ── 2.3 The search ad auction ───────────────────────────────────────────────
// Ad rank = max bid × Quality Score. You pay just enough to beat the ad below you: its rank ÷ your QS + $0.01.
const RIVALS = [{ name: 'BeanBox', bid: 1.5, qs: 7 }, { name: 'CafeDirect', bid: 2.0, qs: 5 }, { name: 'MegaMart', bid: 1.2, qs: 6 }];
const HEADS = {
  brand: { name: 'Fernhill Coffee · Roasted in Small Batches', rel: 1, ctr: 1 },
  kw: { name: 'Coffee Subscription · Fresh Beans Monthly', rel: 3, ctr: 2 },
  off: { name: 'Kitchen Gadgets on Sale · Shop Now', rel: 0, ctr: 1 },
};
const LANDS = { home: ['Home page', 1], sub: ['Subscription page', 3], blog: ['Blog post', 0] };
const POS_CTR = [0.065, 0.042, 0.026, 0.014];
function auction(s) {
  const h = HEADS[s.head] || HEADS.brand, land = (LANDS[s.land] || LANDS.home)[1];
  const parts = { ctr: Math.min(3, h.ctr + (s.links ? 1 : 0)), rel: h.rel, land };
  const qs = clamp(1 + parts.ctr + parts.rel + parts.land, 1, 10);
  const bid = Math.round(s.bid * 100) / 100, rank = Math.round(bid * qs * 100) / 100;
  const all = [...RIVALS.map(r => ({ name: r.name, rank: Math.round(r.bid * r.qs * 100) / 100, you: false })), { name: 'Fernhill (you)', rank, you: true }].sort((a, b) => b.rank - a.rank || (a.you ? 1 : -1));
  const pos = all.findIndex(a => a.you) + 1, below = all[pos];
  const cpc = Math.min(bid, below ? Math.round((below.rank / qs + 0.01) * 100) / 100 : 0.3);
  const clicks = Math.round(1000 * POS_CTR[pos - 1] * (s.links ? 1.15 : 1) * (0.7 + parts.ctr * 0.15));
  return { qs, parts, bid, rank, pos, cpc, clicks, cost: Math.round(clicks * cpc * 100) / 100, table: all };
}

// ── 3.1 / 3.2 The social ads manager ────────────────────────────────────────
const LOCS = { country: ['Whole country', 20e6], cities: ['Big cities only', 8e6] };
const AGES = { all: ['18–65+', 1, 1], mid: ['25–54', 0.6, 1.1], young: ['18–24', 0.15, 0.8] };
const INTERESTS = [
  { id: 'coffee', name: 'Coffee', frac: 0.12, rel: 1.6 },
  { id: 'specialty', name: 'Specialty coffee', frac: 0.02, rel: 2.6 },
  { id: 'baking', name: 'Home baking', frac: 0.06, rel: 1.2 },
  { id: 'fitness', name: 'Fitness', frac: 0.15, rel: 0.8 },
  { id: 'gaming', name: 'Video games', frac: 0.12, rel: 0.6 },
  { id: 'travel', name: 'Travel', frac: 0.18, rel: 0.9 },
];
const CREATIVE = {
  head: { brand: ['Fernhill Coffee', 0.8, 'none'], fresh: ['Fresh-roasted beans, delivered every month', 1.15, 'sub'], offer: ['Your first bag free when you subscribe', 1.4, 'offer'], shout: ['BEST COFFEE EVER!!! BUY NOW', 0.7, 'none'] },
  img: { product: ['Bag of beans on a white background', 0.9], life: ['Someone pouring a morning coffee', 1.2], logo: ['The logo on its own', 0.7] },
  cta: { learn: ['Learn more', 1.0], shop: ['Shop now', 1.05], sub: ['Subscribe', 1.08] },
  land: { home: 'Home page', sub: 'Subscription page', offer: 'Subscription page with the free-bag offer' },
};
// How well the page someone lands on keeps the ad's promise.
const MATCH = { none: { home: 0.85, sub: 1, offer: 1.1 }, sub: { home: 0.8, sub: 1.15, offer: 1.15 }, offer: { home: 0.5, sub: 0.6, offer: 1.35 } };
const BUDGET = 500;
function social(s) {
  const [, pop] = LOCS[s.loc] || LOCS.country, [, ageFrac, ageRel] = AGES[s.age] || AGES.all;
  let size, rel;
  if (s.type === 'lookalike') { size = pop * ageFrac * 0.01; rel = 3; }
  else {
    const ints = INTERESTS.filter(i => (s.ints || []).includes(i.id));
    if (!ints.length) { size = pop * ageFrac; rel = 0.7; }
    else { const f = Math.min(1, ints.reduce((a, i) => a + i.frac, 0)); size = pop * ageFrac * f; rel = ints.reduce((a, i) => a + i.frac * i.rel, 0) / ints.reduce((a, i) => a + i.frac, 0); }
  }
  rel *= ageRel; size = Math.round(size);
  const head = CREATIVE.head[s.head] || CREATIVE.head.brand, img = CREATIVE.img[s.img] || CREATIVE.img.product, cta = CREATIVE.cta[s.cta] || CREATIVE.cta.learn;
  const cpm = 5 + 4 * Math.max(0, Math.log10(2e6 / size));
  const imp = Math.round(BUDGET / cpm * 1000), reach = Math.round(size * (1 - Math.exp(-imp / size))), freq = imp / Math.max(1, reach);
  const fatigue = freq > 3 ? 3 / freq : 1;
  const ctr = 0.0045 * rel * head[1] * img[1] * cta[1] * fatigue;
  const clicks = Math.round(imp * ctr);
  const match = (MATCH[head[2]] || MATCH.none)[s.land] ?? 1;
  const cvr = 0.015 * Math.pow(rel, 0.7) * match;
  const conv = Math.round(clicks * cvr * 10) / 10;
  return { type: s.type === 'lookalike' ? 'lookalike' : 'interests', ints: s.type === 'lookalike' ? [] : [...(s.ints || [])], size, rel, cpm, imp, reach, freq, ctr, clicks, match, cvr, conv, spend: BUDGET, cpa: conv > 0 ? BUDGET / conv : Infinity, roas: conv * AOV / BUDGET };
}

// ── 3.3 Email ───────────────────────────────────────────────────────────────
const SEGMENTS = [
  { id: 'recent', name: 'Bought in the last 90 days', size: 3000, open: 0.42, ctor: 0.14, complain: 0.0002, unsub: 0.001, offer: { pct: 1.15, ship: 1.1 } },
  { id: 'lapsed', name: 'Bought before, not for 90+ days', size: 6000, open: 0.24, ctor: 0.09, complain: 0.0004, unsub: 0.003, offer: { pct: 1.5, ship: 1.3 } },
  { id: 'never', name: 'Signed up, never bought', size: 9000, open: 0.18, ctor: 0.08, complain: 0.0006, unsub: 0.004, offer: { pct: 1.5, ship: 1.3 } },
  { id: 'inactive', name: 'Not opened anything for a year', size: 6000, open: 0.04, ctor: 0.05, complain: 0.004, unsub: 0.012, offer: { pct: 1.1, ship: 1.05 } },
];
const OFFERS = { none: 'No offer', pct: '10% off the next order', ship: 'Free shipping this week' };
const SPAM = /\bfree\b|!!|\$\$|act now|100%|winner|urgent|click here/i;
function subjectCheck(subject, preview) {
  const raw = String(subject || ''), personal = /\{first_name\}/i.test(raw);
  const len = raw.replace(/\{first_name\}/gi, 'Sam').trim().length;
  const caps = (raw.replace(/\{first_name\}/gi, '').match(/\b[A-Z]{4,}\b/g) || []).length > 0;
  const spam = SPAM.test(raw) || caps;
  return { len, lenOk: len >= 20 && len <= 50, personal, spam, caps, preview: String(preview || '').trim().length >= 20 };
}
function email(s) {
  const segs = SEGMENTS.filter(g => (s.segs || []).includes(g.id));
  const sc = subjectCheck(s.subject, s.preview);
  const mult = (sc.lenOk ? 1 : 0.85) * (sc.personal ? 1.1 : 1) * (sc.spam ? 0.55 : 1) * (sc.preview ? 1.05 : 1);
  let sent = 0, opens = 0, clicks = 0, complaints = 0, unsubs = 0, orders = 0;
  for (const g of segs) {
    const o = g.size * Math.min(0.9, g.open * mult), c = o * g.ctor * (s.offer && s.offer !== 'none' ? g.offer[s.offer] : 1);
    sent += g.size; opens += o; clicks += c; complaints += g.size * g.complain * (sc.spam ? 3 : 1); unsubs += g.size * g.unsub; orders += c * (g.id === 'recent' ? 0.12 : 0.1);
  }
  const r = x => sent ? x / sent : 0;
  return { segs: segs.map(g => g.id), offer: s.offer || 'none', subj: sc, sent, opens: Math.round(opens), clicks: Math.round(clicks), orders: Math.round(orders), openRate: r(opens), clickRate: r(clicks), complaintRate: r(complaints), unsubRate: r(unsubs), revenue: Math.round(orders) * AOV };
}

// ── 4.1 Tracking links ──────────────────────────────────────────────────────
const UTM_FIELDS = [['source', 'utm_source', 'Where the click comes from', 'instagram'], ['medium', 'utm_medium', 'The type of channel', 'paid_social'], ['campaign', 'utm_campaign', 'The campaign name', 'spring_launch'], ['content', 'utm_content', 'Which ad or link (optional)', 'story']];
const UTM_REPORT = [['instagram', 'paid_social', 1240], ['Instagram', 'Paid Social', 380], ['IG', 'paid_social', 95], ['newsletter', 'email', 860], ['facebook', 'paid_social', 410]];
function utm(s) {
  const v = k => String(s[k] || '').trim();
  const params = UTM_FIELDS.filter(([k]) => v(k)).map(([k, p]) => `${p}=${encodeURIComponent(v(k))}`);
  const base = v('url') || `https://${SITE}/subscribe`;
  const issues = [];
  for (const [k, p] of UTM_FIELDS) { const x = v(k); if (!x) continue; if (/[A-Z]/.test(x)) issues.push(`${p} has capital letters`); if (/\s/.test(x)) issues.push(`${p} has spaces`); if (/[^a-z0-9_\-\s]/i.test(x)) issues.push(`${p} has symbols`); }
  return { url: params.length ? `${base}${base.includes('?') ? '&' : '?'}${params.join('&')}` : base, source: v('source'), medium: v('medium'), campaign: v('campaign'), content: v('content'), issues, ans: s.ans || {} };
}

// ── 4.2 A/B test ────────────────────────────────────────────────────────────
const AB = { a: 0.030, b: 0.036, sizes: [1000, 2500, 5000, 10000, 20000] };
// Normal cumulative distribution (Abramowitz and Stegun 7.1.26), accurate to about 1e-7.
function phi(z) { const t = 1 / (1 + 0.3275911 * Math.abs(z)); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z / 2); return z >= 0 ? (1 + y) / 2 : (1 - y) / 2; }
function abtest(n) {
  const ca = Math.round(n * AB.a), cb = Math.round(n * AB.b), pa = ca / n, pb = cb / n, pool = (ca + cb) / (2 * n);
  const se = Math.sqrt(pool * (1 - pool) * 2 / n), z = (pb - pa) / se, p = 2 * (1 - phi(Math.abs(z)));
  const ci = 1.96 * Math.sqrt(pa * (1 - pa) / n + pb * (1 - pb) / n);
  return { n, ca, cb, pa, pb, lift: (pb - pa) / pa, z, p, lo: pb - pa - ci, hi: pb - pa + ci };
}

// ── 4.3 Budget planner ──────────────────────────────────────────────────────
// Each channel has diminishing returns: conversions = most × (1 − e^(−spend ÷ scale)).
const CHANNELS = [
  { id: 'search', name: 'Search ads', most: 120, scale: 1500 },
  { id: 'social', name: 'Social ads', most: 150, scale: 2500 },
  { id: 'retarget', name: 'Retargeting', most: 40, scale: 400 },
];
const TOTAL = 3000, STEP = 100;
const convOf = (c, spend) => c.most * (1 - Math.exp(-spend / c.scale));
function budget(s) {
  const rows = CHANNELS.map(c => { const sp = s[c.id] || 0, cv = convOf(c, sp); return { ...c, spend: sp, conv: cv, next: convOf(c, sp + STEP) - cv }; });
  const spend = rows.reduce((a, r) => a + r.spend, 0), conv = rows.reduce((a, r) => a + r.conv, 0);
  return { rows, spend, conv, cpa: conv ? spend / conv : Infinity, best: BEST_CONV };
}
const BEST_CONV = (() => { let best = 0; for (let a = 0; a <= TOTAL; a += STEP) for (let b = 0; a + b <= TOTAL; b += STEP) { const c = TOTAL - a - b; best = Math.max(best, convOf(CHANNELS[0], a) + convOf(CHANNELS[1], b) + convOf(CHANNELS[2], c)); } return best; })();

// ── Running a tool ──────────────────────────────────────────────────────────
function run(tool, s) {
  switch (tool) {
    case 'report': return { ans: s.ans || {}, paused: [...(s.paused || [])] };
    case 'funnel': return funnel(s);
    case 'serp': return { ...seo(s), s };
    case 'keywords': return keywords(s);
    case 'auction': return auction(s);
    case 'social': return social(s);
    case 'email': return email(s);
    case 'utm': return utm(s);
    case 'abtest': return { test: s.test || null, decision: s.decision || '' };
    case 'budget': return budget(s);
  }
  return {};
}

// ── The course ──────────────────────────────────────────────────────────────
const MODULES = [
  { id: 'basics', name: 'Marketing numbers', blurb: 'Read a campaign report, know what a customer is worth, and find where buyers drop out.' },
  { id: 'search', name: 'Search', blurb: 'Get found on search engines: page titles, keyword research and the paid search auction.' },
  { id: 'social', name: 'Social and email', blurb: 'Target the right people, write ads that get clicked, and send email people want to open.' },
  { id: 'measure', name: 'Measure and grow', blurb: 'Track every link, run fair A/B tests, and split a budget for the most sales.' },
];

const LESSONS = [
  { id: 'metrics', mod: 'basics', mins: 5, title: 'Read a campaign report', tool: 'report',
    intro: [`You have just joined <b>${BRAND}</b>, a small online roaster selling coffee beans and subscriptions. Last month it spent $2,600 on four campaigns. Your first job: work out which ones are earning their keep.`,
      'Every ad platform reports the same raw numbers: <b>spend</b>, <b>impressions</b> (times the ad was shown), <b>clicks</b>, <b>conversions</b> (here, orders) and <b>revenue</b>. The useful numbers are the ratios you build from them.',
      'Work out the answers below from the report, then pause any campaign that loses money.'],
    keys: [['CTR', 'click-through rate = clicks ÷ impressions'], ['Conversion rate', 'conversions ÷ clicks'], ['CPA', 'cost per acquisition = spend ÷ conversions'], ['ROAS', 'return on ad spend = revenue ÷ spend']],
    table: REPORT, toggles: true,
    quiz: [{ id: 'ctr', label: 'CTR of Search · Generic', unit: '%' }, { id: 'cpa', label: 'CPA of Search · Generic', pre: '$' }, { id: 'roas', label: 'ROAS of Search · Brand', unit: '×' }],
    start: { ans: {}, paused: [] }, action: 'Check and save',
    tasks: [
      { text: 'What is the <b>CTR</b> of Search · Generic? Enter it as a percentage.', how: '1,800 clicks ÷ 60,000 impressions = 0.03, so 3%.', check: r => near(r.ans.ctr, 3, 0.05), try: { ans: { ctr: '3' } } },
      { text: 'What does Search · Generic pay for each order (<b>CPA</b>)?', how: '$1,200 ÷ 40 orders = $30.', check: r => near(r.ans.cpa, 30, 0.5), try: { ans: { cpa: '30' } } },
      { text: 'What is the <b>ROAS</b> of Search · Brand?', how: '$1,920 revenue ÷ $400 spend = 4.8×.', check: r => near(r.ans.roas, 4.8, 0.05), try: { ans: { roas: '4.8' } } },
      { text: 'Pause the campaign that brings in <b>less revenue than it costs</b> (ROAS under 1), and only that one.', how: 'Social · Prospecting: $540 back for $900 spent, a ROAS of 0.6. Switch it off.', check: r => r.paused.length === 1 && r.paused[0] === 'social', try: { paused: ['social'] } },
    ],
    recap: ['CTR shows if the ad interests people; conversion rate shows if the page sells.', 'CPA and ROAS tell you if a campaign makes money.', 'A high click count means nothing if those clicks do not turn into sales.'] },

  { id: 'numbers', mod: 'basics', mins: 5, title: 'Know what a customer is worth', tool: 'report',
    intro: ['Before you spend on ads you need two numbers: the most you can pay for a sale without losing money, and what a customer is worth over time.',
      'The <b>break-even CPA</b> is the profit on one order before advertising. Pay more than that per order and every sale loses money.',
      '<b>Lifetime value (LTV)</b> is the profit a customer brings over their whole time with you. Subscribers order again and again, so you can afford to pay more to win one. A common rule is to keep LTV at least <b>three times</b> what you pay to get the customer.'],
    keys: [['Gross profit per order', 'price − product cost − shipping'], ['Break-even CPA', 'the gross profit on one order'], ['LTV', 'profit per month × months a customer stays'], ['LTV:CAC 3:1', 'pay no more than a third of LTV to win a customer']],
    facts: [['A bag of beans sells for', '$36'], ['Beans and bag cost', '$13'], ['Shipping and packing', '$8'], ['A subscription costs', '$32 a month'], ['Margin on a subscription', '45%'], ['Subscribers stay, on average', '5 months']],
    quiz: [{ id: 'be', label: 'Break-even CPA for one bag', pre: '$' }, { id: 'ltv', label: 'Lifetime value of a subscriber', pre: '$' }, { id: 'max', label: 'Most to pay for a new subscriber (3:1)', pre: '$' }],
    start: { ans: {} }, action: 'Check answers',
    tasks: [
      { text: 'What is the <b>break-even CPA</b> for selling one bag?', how: '$36 − $13 − $8 = $15 profit, so $15.', check: r => near(r.ans.be, 15, 0.5), try: { ans: { be: '15' } } },
      { text: 'What is the <b>lifetime value</b> of a subscriber?', how: '$32 × 45% = $14.40 profit a month, × 5 months = $72.', check: r => near(r.ans.ltv, 72, 1), try: { ans: { ltv: '72' } } },
      { text: 'With a 3:1 LTV to cost ratio, what is the <b>most you should pay</b> to win a subscriber?', how: '$72 ÷ 3 = $24.', check: r => near(r.ans.max, 24, 0.5), try: { ans: { max: '24' } } },
    ],
    recap: ['Know your break-even CPA before you spend anything.', 'Customers who come back are worth more, so you can pay more to win them.', 'Judge campaigns on profit, not just on revenue.'] },

  { id: 'funnel', mod: 'basics', mins: 5, title: 'Find the leak in the funnel', tool: 'funnel',
    intro: ['A <b>funnel</b> follows visitors step by step from the first page to the order. At each step some leave. Ads bring people in; the funnel decides how many buy.',
      'Compare each step with a <b>benchmark</b> (what similar shops achieve). The step furthest below its benchmark is the leak, and fixing it is usually cheaper than buying more traffic.',
      'Diagnose the leak, then pick <b>two changes</b> for this month’s website work and run a week to see the effect.'],
    keys: [['Funnel', 'the steps from visit to purchase'], ['Drop-off', 'visitors who leave at a step'], ['Conversion rate', 'orders ÷ visits'], ['Benchmark', 'what is typical for similar sites']],
    start: { diag: '', fixes: [] }, action: 'Run a week',
    tasks: [
      { text: 'Diagnose: choose the step that is <b>furthest below its benchmark</b> and run a week.', how: 'Checkout → payment: 24% against a benchmark of 45%.', check: r => r.diag === 'pay', try: { diag: 'pay' } },
      { text: 'With at most two changes, lift the overall conversion rate to <b>2.5% or more</b> (from 1.4%).', how: 'Guest checkout and showing the shipping cost up front: both fix the checkout step.', check: r => r.fixes.length <= 2 && r.conv >= 0.025, try: { diag: 'pay', fixes: ['guest', 'ship'] } },
    ],
    recap: ['Find the worst step against a benchmark before changing anything.', 'Fixing a leak can double sales without spending more on ads.', 'Some popular ideas, like pop-ups and longer forms, make things worse.'] },

  { id: 'seo', mod: 'search', mins: 5, title: 'Titles and descriptions for search', tool: 'serp',
    intro: ['<b>SEO</b> (search engine optimisation) is how you get found without paying for each click. The first thing people see in the results is your page’s <b>title</b> and <b>meta description</b>.',
      'Search engines cut titles at about <b>60 characters</b> and descriptions at about <b>160</b>. Put the words people search for near the start, and give them a reason to click.',
      'Fernhill’s subscription page still has its developer’s placeholder text. Rewrite it for the search <b>coffee subscription</b>, watching the preview.'],
    keys: [['Title tag', 'the blue headline in search results, about 60 characters'], ['Meta description', 'the grey text under it, about 120–160 characters'], ['Slug', 'the end of the web address: short, lowercase, with hyphens'], ['Keyword', 'the phrase people type into the search box']],
    start: { title: 'Home | Products', slug: 'Products/Subscribe?id=482', desc: '' }, action: 'Publish the page',
    tasks: [
      { text: 'Write a <b>title</b> of 30–60 characters that includes “coffee subscription” and the brand name Fernhill.', how: 'For example: Coffee Subscription · Fresh Beans Monthly | Fernhill', check: r => r.title.len >= 30 && r.title.len <= 60 && r.title.kw && r.title.brand, try: { title: 'Coffee Subscription · Fresh Beans Monthly | Fernhill' } },
      { text: 'Write a <b>meta description</b> of 120–160 characters that includes “coffee subscription” and an action word such as start, try or order.', how: 'For example: A coffee subscription of beans roasted to order and delivered every month. Pick your roast, skip or pause any time. Start with your first bag today.', check: r => r.desc.len >= 120 && r.desc.len <= 160 && r.desc.kw && r.desc.cta, try: { desc: 'A coffee subscription of beans roasted to order and delivered every month. Pick your roast, skip or pause any time. Start with your first bag today.' } },
      { text: 'Clean up the <b>slug</b>: lowercase words joined by hyphens, including “coffee-subscription”, five words at most.', how: 'coffee-subscription', check: r => r.slug.clean && r.slug.kw && r.slug.words <= 5, try: { slug: 'coffee-subscription' } },
    ],
    recap: ['Lead the title with the search phrase; keep it under 60 characters.', 'The description is your advert in the results: say what you offer and what to do next.', 'Short, readable addresses are easier to trust and to share.'] },

  { id: 'keywords', mod: 'search', mins: 5, title: 'Keyword research', tool: 'keywords',
    intro: ['Not every search is worth chasing. For each keyword, look at how many people search for it each month (<b>volume</b>), how hard it is to rank for (<b>difficulty</b>, 0–100), and what the searcher wants (<b>intent</b>).',
      'A small shop cannot outrank giants on “coffee”. It can win on longer, more specific phrases (<b>long-tail keywords</b>) where the searcher is ready to buy.',
      'Build two lists: one for the subscription <b>product page</b>, one for a new <b>blog post</b>.'],
    keys: [['Search volume', 'searches per month'], ['Keyword difficulty', 'how hard it is to reach page one, 0–100'], ['Intent', 'informational (learn), commercial (compare), transactional (buy), navigational (find a brand)'], ['Long tail', 'longer, specific phrases: less volume, easier, more likely to buy']],
    start: { page: 'product', product: ['k1', 'k11'], blog: [] }, action: 'Save the list',
    tasks: [
      { text: 'Product page: choose <b>3 to 5</b> keywords, all with commercial or transactional intent, average difficulty <b>40 or lower</b> and <b>4,000+</b> searches in total.', how: 'Coffee gift box, monthly coffee delivery, fresh coffee beans delivery and whole bean coffee subscription.', check: r => r.page === 'product' && r.n >= 3 && r.n <= 5 && r.intents.every(i => i === 'commercial' || i === 'transactional') && r.kd <= 40 && r.vol >= 4000, try: { page: 'product', product: ['k3', 'k4', 'k5', 'k6'] } },
      { text: 'Blog post: choose <b>one</b> informational keyword with <b>1,000+</b> searches and difficulty <b>25 or lower</b>.', how: 'Switch to Blog post, then pick “french press coffee ratio”.', check: r => r.page === 'blog' && r.n === 1 && r.intents[0] === 'informational' && r.vol >= 1000 && r.kd <= 25, try: { page: 'blog', blog: ['k9'] } },
    ],
    recap: ['Match the keyword’s intent to the page: buying words for product pages, questions for articles.', 'Small sites win with specific, lower-difficulty keywords.', 'Blog posts that answer questions bring in people who may buy later.'] },

  { id: 'auction', mod: 'search', mins: 5, title: 'Win the search ad auction', tool: 'auction',
    intro: ['Paid search ads are sold in an <b>auction</b> every time someone searches. The highest bid does not simply win: the position is set by <b>ad rank = your bid × Quality Score</b>.',
      '<b>Quality Score</b> (1–10) rates how likely people are to click, how relevant the ad is to the search, and how good the page behind it is. A better score means a better position for less money.',
      'Fernhill bids on “coffee subscription” against three rivals. You pay just enough to beat the ad below you, not your full bid.'],
    keys: [['Max bid', 'the most you will pay for a click'], ['Quality Score', 'expected CTR + ad relevance + landing page, scored 1–10'], ['Ad rank', 'bid × Quality Score'], ['Actual CPC', 'rank of the ad below ÷ your Quality Score + $0.01']],
    start: { bid: 1.0, head: 'brand', land: 'home', links: false }, action: 'Enter the auction',
    tasks: [
      { text: 'Get to <b>position 1</b>, whatever it costs.', how: 'Raise the bid to $2.70 with the current ad.', check: r => r.pos === 1, try: { bid: 2.7 } },
      { text: 'Hold position 1 while paying <b>$1.40 or less</b> per click.', how: 'Use the “Coffee Subscription” headline and the subscription page: Quality Score 9. Then $1.20 is enough.', check: r => r.pos === 1 && r.cpc <= 1.4, try: { head: 'kw', land: 'sub', bid: 1.2 } },
      { text: 'Add sitelinks for a <b>Quality Score of 10</b>, and stay in position 1 for <b>$1.10 or less</b> a click.', how: 'Turn sitelinks on, keep the relevant headline and page, bid $1.10.', check: r => r.qs === 10 && r.pos === 1 && r.cpc <= 1.1, try: { head: 'kw', land: 'sub', links: true, bid: 1.1 } },
    ],
    recap: ['Ad rank is bid × Quality Score, so a relevant ad beats a big budget.', 'Send people to the page that matches the search, not the home page.', 'You pay just enough to beat the next ad, not your maximum bid.'] },

  { id: 'audience', mod: 'social', mins: 5, title: 'Target the right audience', tool: 'social', lock: ['head', 'img', 'cta', 'land'],
    intro: ['Social ads are paid for by the thousand views (<b>CPM</b>), and you choose who sees them. Show an ad to everyone and most of the money goes on people who will never buy.',
      'Target too narrowly, though, and each view costs more and the same people see the ad again and again (<b>frequency</b>). The aim is the cheapest cost per order, not the smallest audience.',
      'A <b>lookalike audience</b> asks the platform to find people similar to your existing customers. The budget is $500 for a week; the advert itself is fixed.'],
    keys: [['CPM', 'cost per 1,000 impressions'], ['Reach', 'how many different people saw the ad'], ['Frequency', 'average views per person'], ['Lookalike', 'people who resemble your customers']],
    start: { loc: 'country', age: 'all', type: 'interests', ints: [], head: 'fresh', img: 'product', cta: 'learn', land: 'sub' }, action: 'Run for a week',
    tasks: [
      { text: 'Run the campaign to <b>everyone</b> (no interests) and note the cost per order.', how: 'Just press Run for a week as it is.', check: r => r.type !== 'lookalike' && r.ints.length === 0, try: {} },
      { text: 'Choose interests that bring the <b>CPA down to $25 or less</b>, keeping the audience at <b>100,000 people or more</b>.', how: 'Interest: Specialty coffee, ages 25–54, whole country.', check: r => r.type !== 'lookalike' && r.cpa <= 25 && r.size >= 100000, try: { ints: ['specialty'], age: 'mid' } },
      { text: 'Try a <b>lookalike</b> audience and get the CPA to <b>$20 or less</b>.', how: 'Audience type: Lookalike, whole country.', check: r => r.type === 'lookalike' && r.cpa <= 20, try: { type: 'lookalike', loc: 'country' } },
    ],
    recap: ['Broad audiences are cheap to reach but rarely buy.', 'Relevant interests and lookalikes cost more per view and much less per sale.', 'Judge targeting on cost per order, not on reach or clicks.'] },

  { id: 'creative', mod: 'social', mins: 5, title: 'Ads that get clicked', tool: 'social', lock: ['loc', 'age', 'type', 'ints'],
    intro: ['The audience is set. Now the <b>creative</b>: the headline, the picture and the button. A clear benefit and a picture of the product in use stop people scrolling.',
      'Clicks are only half of it. The page people land on has to keep the ad’s promise (<b>message match</b>). An ad that offers a free bag and lands on a page with no mention of it loses the sale.',
      'Try combinations and watch CTR and CPA.'],
    keys: [['Creative', 'the words and pictures in the ad'], ['CTA', 'call to action: the button'], ['Message match', 'the landing page repeats the ad’s promise'], ['Clickbait', 'shouting gets ignored, and hurts trust']],
    start: { loc: 'country', age: 'mid', type: 'interests', ints: ['specialty'], head: 'brand', img: 'logo', cta: 'learn', land: 'home' }, action: 'Run for a week',
    tasks: [
      { text: 'Get the click-through rate to <b>2.0% or higher</b>.', how: 'Headline “Your first bag free when you subscribe” with the picture of someone pouring coffee.', check: r => r.ctr >= 0.02, try: { head: 'offer', img: 'life' } },
      { text: 'Keep CTR at 2.0% or more and bring the <b>CPA down to $12 or less</b>.', how: 'Send the ad to the subscription page with the free-bag offer, so the page keeps the ad’s promise.', check: r => r.ctr >= 0.02 && r.cpa <= 12, try: { head: 'offer', img: 'life', land: 'offer' } },
    ],
    recap: ['Lead with a clear benefit or offer, and show the product in use.', 'The landing page must repeat the ad’s promise, or the clicks are wasted.', 'Change one thing at a time to learn what works.'] },

  { id: 'email', mod: 'social', mins: 6, title: 'Email that gets opened', tool: 'email',
    intro: ['Email is the cheapest channel you own: no auction, no algorithm. But the inbox decides fast, on the <b>subject line</b> and who you send to.',
      'Good subject lines are short (about <b>20–50 characters</b>), personal, and free of the shouting that spam filters look for: capitals, “FREE”, “!!!”. The <b>preview text</b> after the subject is a second chance.',
      'Sending to everyone is tempting but risky. People who have not opened anything for a year mark you as spam, and if <b>complaints</b> pass about <b>0.1%</b>, inbox providers start filtering all your mail. <b>Segment</b> the list and send each group what suits them.'],
    keys: [['Open rate', 'opens ÷ emails sent'], ['Click rate', 'clicks ÷ emails sent'], ['Complaint rate', 'spam reports ÷ emails sent: keep under 0.1%'], ['Segment', 'a part of the list with something in common'], ['{first_name}', 'a merge tag replaced by each person’s name']],
    start: { segs: ['recent', 'lapsed', 'never', 'inactive'], subject: 'BIG NEWS FROM FERNHILL!!!', preview: '', offer: 'none' }, action: 'Send',
    tasks: [
      { text: 'Write a subject line that passes every check: <b>20–50 characters</b>, personalised with <code>{first_name}</code>, and no spam triggers. Then send.', how: 'For example: {first_name}, your spring roast is here', check: r => r.subj.lenOk && r.subj.personal && !r.subj.spam, try: { subject: '{first_name}, your spring roast is here' } },
      { text: 'Win back lapsed customers: send <b>only</b> to people who have not bought for 90+ days, with an offer, and get a <b>click rate of 3% or more</b>.', how: 'Tick only “Bought before, not for 90+ days”, choose 10% off, keep a good subject line.', check: r => r.segs.length === 1 && r.segs[0] === 'lapsed' && r.offer !== 'none' && r.clickRate >= 0.03, try: { segs: ['lapsed'], offer: 'pct', subject: '{first_name}, we saved you a bag' } },
      { text: 'Protect your sender reputation: send to <b>15,000 people or more</b> with a complaint rate <b>under 0.1%</b>.', how: 'Everyone except “Not opened anything for a year”, with a subject line that has no spam triggers.', check: r => r.sent >= 15000 && r.complaintRate < 0.001, try: { segs: ['recent', 'lapsed', 'never'], offer: 'none', subject: '{first_name}, your spring roast is here' } },
    ],
    recap: ['Short, personal subject lines get opened; shouting gets filtered.', 'Segment your list and give each group a reason to click.', 'Stop mailing people who never open: they damage delivery for everyone else.'] },

  { id: 'utm', mod: 'measure', mins: 5, title: 'Track every link', tool: 'utm',
    intro: ['Analytics can only credit a sale to the right campaign if the link says where it came from. <b>UTM parameters</b> are labels added to the end of a link, like <code>?utm_source=instagram</code>.',
      'They only work if everyone writes them the same way. Analytics treats <code>Instagram</code>, <code>instagram</code> and <code>IG</code> as three different sources, and the numbers split.',
      'Fernhill’s rule: <b>lowercase, underscores instead of spaces</b>. Sources: <code>instagram</code>, <code>facebook</code>, <code>newsletter</code>, <code>google</code>. Mediums: <code>paid_social</code>, <code>email</code>, <code>cpc</code>. The spring campaign is <code>spring_launch</code>.'],
    keys: [['utm_source', 'the site or sender: instagram, newsletter'], ['utm_medium', 'the type of channel: paid_social, email, cpc'], ['utm_campaign', 'the campaign: spring_launch'], ['utm_content', 'which ad or link, to tell variations apart']],
    quiz: [{ id: 'ig', label: 'Sessions from Instagram ads, all spellings', unit: 'sessions' }],
    start: { url: 'https://fernhill.coffee/subscribe', source: '', medium: '', campaign: '', content: '', ans: {} }, action: 'Save the link',
    tasks: [
      { text: 'Build the link for the <b>Instagram story ad</b> in the spring launch campaign, with the content label <code>story</code>.', how: 'source instagram, medium paid_social, campaign spring_launch, content story.', check: r => r.source === 'instagram' && r.medium === 'paid_social' && r.campaign === 'spring_launch' && r.content === 'story', try: { source: 'instagram', medium: 'paid_social', campaign: 'spring_launch', content: 'story' } },
      { text: 'Build the link for the <b>newsletter</b> button in the same campaign.', how: 'source newsletter, medium email, campaign spring_launch (content optional).', check: r => r.source === 'newsletter' && r.medium === 'email' && r.campaign === 'spring_launch' && !r.issues.length, try: { source: 'newsletter', medium: 'email', campaign: 'spring_launch', content: '' } },
      { text: 'Last month’s links were messy. From the report, how many sessions <b>really</b> came from Instagram ads?', how: '1,240 + 380 + 95 = 1,715: three spellings of the same thing.', check: r => near(r.ans.ig, 1715, 0.5), try: { ans: { ig: '1715' } } },
    ],
    recap: ['Tag every link you control: ads, emails, social posts.', 'Agree a naming convention and stick to it: lowercase, no spaces.', 'Messy tags split one channel into many and hide what works.'] },

  { id: 'abtest', mod: 'measure', mins: 5, title: 'Run a fair A/B test', tool: 'abtest',
    intro: ['An <b>A/B test</b> shows half the visitors the current page (A) and half a new version (B), then compares conversion rates. It is the honest way to settle “which is better?”.',
      'Small tests are noisy. B can look 20% better by luck. The <b>p-value</b> says how likely a gap this big is if there were really no difference; below <b>0.05</b> (95% confidence) is the usual bar.',
      'Fernhill is testing a new headline on the subscription page. Choose how many visitors each version gets, run the test, then decide.'],
    keys: [['Variant', 'one version in the test'], ['Lift', 'how much better B did than A'], ['p-value', 'chance of a gap this big by luck alone'], ['Significant', 'p below 0.05: unlikely to be chance'], ['Sample size', 'visitors per version: small tests miss real differences']],
    start: { n: 1000, test: null, decision: '' }, action: null,
    tasks: [
      { text: 'Run a small test, see that the result is <b>not significant</b> yet, and decide to <b>keep testing</b>.', how: 'Run with 1,000 visitors each, then press Keep testing.', check: r => r.decision === 'wait' && r.test && r.test.p >= 0.05, try: { n: 1000, decision: 'wait' } },
      { text: 'Run the test until the result is <b>significant</b> (p under 0.05), then <b>ship the winner</b>.', how: '10,000 visitors each gives p ≈ 0.02. Then press Ship B.', check: r => r.decision === 'ship' && r.test && r.test.p < 0.05, try: { n: 10000, decision: 'ship' } },
    ],
    recap: ['Decide the sample size before you start, and do not stop at the first good-looking number.', 'A p-value under 0.05 means the difference is unlikely to be luck.', 'Small real improvements need large tests to prove.'] },

  { id: 'budget', mod: 'measure', mins: 6, title: 'Split the budget', tool: 'budget',
    intro: ['Every channel has <b>diminishing returns</b>: the first $500 on retargeting buys lots of sales, the next $500 far fewer, because you run out of the best people to reach.',
      'So the best split is not “all on the cheapest channel”. Keep moving money to whichever channel gets the most from the <b>next</b> $100 (its <b>marginal</b> return) until they are roughly even.',
      'You have <b>$3,000</b> for the month. Right now it all goes on social ads.'],
    keys: [['Diminishing returns', 'each extra dollar buys less than the one before'], ['Marginal return', 'what the next $100 would buy'], ['Blended CPA', 'total spend ÷ total conversions']],
    start: { search: 0, social: 3000, retarget: 0 }, action: 'Run the month',
    tasks: [
      { text: 'Spend the whole budget (at least $2,900) and get <b>140 or more</b> conversions.', how: '$1,000 on each channel gives about 145.', check: r => r.spend >= 2900 && r.conv >= 140, try: { search: 1000, social: 1000, retarget: 1000 } },
      { text: 'Find a split within <b>1% of the best possible</b> result.', how: 'About $1,200 search, $1,400 social, $400 retargeting: the next $100 buys about the same everywhere.', check: r => r.spend <= 3000 && r.conv >= r.best * 0.99, try: { search: 1200, social: 1400, retarget: 400 } },
    ],
    recap: ['Spend where the next dollar works hardest, not where the average looks best.', 'Small channels like retargeting fill up fast: cap them.', 'Recheck the split as results change.'] },
];
LESSONS.forEach((l, i) => { l.modIndex = MODULES.findIndex(m => m.id === l.mod); const inMod = LESSONS.filter(x => x.mod === l.mod); l.no = `${l.modIndex + 1}.${inMod.indexOf(l) + 1}`; l.index = i; });

const REF = [
  ['Ad metrics', [['CTR', 'clicks ÷ impressions'], ['CPC', 'spend ÷ clicks'], ['CPM', 'spend ÷ impressions × 1,000'], ['Conversion rate', 'conversions ÷ clicks']]],
  ['Profit', [['CPA', 'spend ÷ conversions'], ['ROAS', 'revenue ÷ spend'], ['Break-even CPA', 'profit per order before ads'], ['LTV:CAC', 'aim for 3:1 or better']]],
  ['Search', [['Title', '≤ 60 characters, keyword first'], ['Description', '120–160 characters with an action'], ['Ad rank', 'bid × Quality Score']]],
  ['Email', [['Subject', '20–50 characters, personal, no shouting'], ['Complaints', 'under 0.1%'], ['List', 'segment it; drop people who never open']]],
];

window.OpsMarketingData = { BRAND, SITE, AOV, MODULES, LESSONS, REF, REPORT, FUNNEL, KEYWORDS, RIVALS, HEADS, LANDS, LOCS, AGES, INTERESTS, CREATIVE, SEGMENTS, OFFERS, UTM_FIELDS, UTM_REPORT, AB, CHANNELS, TOTAL, STEP, BUDGET, run, funnel, seo, keywords, auction, social, email, subjectCheck, utm, abtest, budget, num };
})();
