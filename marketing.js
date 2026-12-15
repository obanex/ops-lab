// Ops Lab · Learn Digital Marketing: the marketing tools, the course page (#marketing) and the lesson screen
// (#marketing-ID). Each lesson opens one tool on Fernhill Coffee's accounts. You change the settings, press the
// tool's button (Run, Send, Publish…), and the lesson's tasks are checked against that result.
(() => {
const D = OpsMarketingData;
const { MODULES, LESSONS, REF } = D;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tick = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const megaphone = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11v2a1 1 0 0 0 1 1h2l6 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M16 9.5a3.5 3.5 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10"/></svg>';
const done = () => OpsMarketing.get();
const emit = (id, source = 'local') => window.dispatchEvent(new CustomEvent('ops-marketing', { detail: { source, id } }));
const nextUp = () => LESSONS.find(l => !done().has(l.id)) || null;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const clone = o => JSON.parse(JSON.stringify(o));

// ── Formatting ──────────────────────────────────────────────────────────────
const int = v => Math.round(v).toLocaleString('en-US');
const money = v => !Number.isFinite(v) ? '—' : `$${v >= 100 || Number.isInteger(v) ? int(v) : v.toFixed(2)}`;
const pct = (v, d = 1) => `${(v * 100).toFixed(d)}%`;
const big = v => v >= 1e6 ? `${(v / 1e6).toFixed(v >= 1e7 ? 0 : 1)}M` : v >= 1e4 ? `${Math.round(v / 1e3)}k` : int(v);
const opt = (v, label, cur) => `<option value="${esc(v)}"${String(cur) === String(v) ? ' selected' : ''}>${esc(label)}</option>`;

// A field label, with "fixed" when the lesson locks it.
const lab = (text, locked, forId) => `<label class="mk-lab"${forId ? ` for="${forId}"` : ''}>${text}${locked ? ' <small>fixed</small>' : ''}</label>`;
const quizHTML = (L, s) => !L.quiz ? '' : `<div class="mk-quiz">${L.quiz.map(q => `<label class="mk-q"><span>${esc(q.label)}</span><span class="mk-in">${q.pre ? `<i>${q.pre}</i>` : ''}<input type="text" inputmode="decimal" autocomplete="off" data-q="${q.id}" value="${esc(s.ans?.[q.id] ?? '')}">${q.unit ? `<i>${esc(q.unit)}</i>` : ''}</span></label>`).join('')}</div>`;

// Small pictures for the social ad preview.
const ADIMG = {
  product: '<svg viewBox="0 0 160 90" aria-hidden="true"><rect width="160" height="90" fill="#f4f1ec"/><path d="M62 24h36l4 8v42H58V32z" fill="#6b4a32"/><rect x="66" y="42" width="28" height="18" rx="2" fill="#f4f1ec"/><path d="M70 49h20M72 54h16" stroke="#6b4a32" stroke-width="2"/><ellipse cx="80" cy="78" rx="30" ry="3" fill="#00000014"/></svg>',
  life: '<svg viewBox="0 0 160 90" aria-hidden="true"><defs><linearGradient id="mk-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6c98b"/><stop offset="1" stop-color="#c9774a"/></linearGradient></defs><rect width="160" height="90" fill="url(#mk-g)"/><rect x="0" y="66" width="160" height="24" fill="#7a4a2e"/><path d="M60 46h34v14a12 12 0 0 1-12 12h-10a12 12 0 0 1-12-12z" fill="#fffaf2"/><path d="M94 50h5a6 6 0 0 1 0 12h-5" fill="none" stroke="#fffaf2" stroke-width="4"/><path d="M98 10l-8 6v4h8z" fill="#3b2a20"/><path d="M92 20q-6 12-14 26" stroke="#5a3520" stroke-width="3" fill="none"/><path d="M70 40q3-6 0-12M80 38q3-6 0-12" stroke="#fffaf2" stroke-width="2" fill="none" opacity=".7"/></svg>',
  logo: '<svg viewBox="0 0 160 90" aria-hidden="true"><rect width="160" height="90" fill="#2f3b2a"/><circle cx="80" cy="45" r="22" fill="none" stroke="#e9dcc3" stroke-width="3"/><text x="80" y="54" text-anchor="middle" font-family="Georgia, serif" font-size="26" fill="#e9dcc3">F</text></svg>',
};

// ── The tools ───────────────────────────────────────────────────────────────
// body: the controls, live: refresh what depends on the settings, log: the lines for one result.
const TOOLS = {
  report: {
    title: L => L.table ? 'Ads report · last month' : 'Pricing and customer numbers',
    body(L, s) {
      const table = L.table ? `<div class="mk-scroll"><table class="mk-table"><thead><tr><th>Campaign</th><th>Spend</th><th>Impressions</th><th>Clicks</th><th>Orders</th><th>Revenue</th>${L.toggles ? '<th>Status</th>' : ''}</tr></thead><tbody>${L.table.map(c => `<tr><th scope="row">${esc(c.name)}</th><td>${money(c.spend)}</td><td>${int(c.imp)}</td><td>${int(c.clicks)}</td><td>${int(c.conv)}</td><td>${money(c.rev)}</td>${L.toggles ? `<td><button type="button" class="mk-switch" data-pause="${c.id}" aria-pressed="false" aria-label="${esc(c.name)} running"><span></span><b></b></button></td>` : ''}</tr>`).join('')}</tbody></table></div>` : '';
      const facts = L.facts ? `<dl class="mk-facts">${L.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : '';
      return `${table}${facts}<h3 class="mk-h">Your answers</h3>${quizHTML(L, s)}`;
    },
    live(host, L, s) { $$('[data-pause]', host).forEach(b => { const off = s.paused.includes(b.dataset.pause); b.setAttribute('aria-pressed', String(!off)); b.querySelector('b').textContent = off ? 'Paused' : 'Active'; b.closest('tr').classList.toggle('off', off); }); },
    log: (r, L) => [[`${Object.values(r.ans).filter(v => String(v).trim()).length} of ${(L.quiz || []).length} answered`], ...(L.toggles ? [[r.paused.length ? `Paused: ${r.paused.map(id => L.table.find(c => c.id === id).name).join(', ')}` : 'Nothing paused']] : [])],
  },

  funnel: {
    title: () => 'Shop analytics · checkout funnel',
    body(L, s) {
      const F = D.FUNNEL;
      return `<div class="mk-funnel" data-funnel></div>
        <div class="mk-row2"><div class="mk-field">${lab('Diagnosis: the leakiest step', false, 'mk-diag')}<select id="mk-diag" data-k="diag">${opt('', 'Choose a step…', s.diag)}${F.steps.map(st => opt(st.id, st.name, s.diag)).join('')}</select></div></div>
        <fieldset class="mk-field mk-fixes"><legend class="mk-lab">This month’s website changes <small>pick up to ${F.max}</small></legend>${F.fixes.map(f => `<label class="mk-check"><input type="checkbox" data-k="fixes" data-v="${f.id}"${s.fixes.includes(f.id) ? ' checked' : ''}><span>${esc(f.name)}</span></label>`).join('')}</fieldset>`;
    },
    live(host, L, s) {
      const n = s.fixes.length;
      $$('[data-k="fixes"]', host).forEach(c => { c.disabled = !c.checked && n >= D.FUNNEL.max; });
      if (!host._funnel) host._funnel = D.funnel({ fixes: [] });
      const f = host._funnel, el = $('[data-funnel]', host);
      el.innerHTML = `<div class="mk-fhead"><span>${int(D.FUNNEL.visits)} visits a week</span><b>${int(f.orders)} orders · ${pct(f.conv, 2)} conversion</b></div>${f.rows.map(r => `<div class="mk-fstep${r.gap > 0.05 ? ' leak' : ''}"><span class="mk-fname">${esc(r.name)}</span><span class="mk-fbar" aria-hidden="true"><i style="width:${r.rate * 100}%"></i><u style="left:${r.bench * 100}%" title="Benchmark"></u></span><span class="mk-fnum"><b>${pct(r.rate, 0)}</b> <small>benchmark ${pct(r.bench, 0)}</small></span><span class="mk-fcount">${int(r.from)} → ${int(r.to)}</span></div>`).join('')}<p class="mk-note">Bars show each step’s pass rate; the line marks the benchmark.${f.fixes.length ? ` With: ${f.fixes.map(id => D.FUNNEL.fixes.find(x => x.id === id).name.toLowerCase()).join('; ')}.` : ' This is last week, before any changes.'}</p>`;
    },
    after(host, r) { host._funnel = r; },
    log: r => [[`${int(r.orders)} orders · ${pct(r.conv, 2)} conversion`, r.conv >= 0.025 ? 'ok' : ''], [r.diag ? `Diagnosis: ${D.FUNNEL.steps.find(x => x.id === r.diag).name}` : 'No diagnosis chosen'], [r.fixes.length ? `${r.fixes.length} change${r.fixes.length > 1 ? 's' : ''} shipped` : 'No changes shipped']],
  },

  serp: {
    title: () => 'Page settings · /subscribe',
    body(L, s) {
      return `<div class="mk-serp" aria-label="Search results preview"><p class="mk-q-bar"><span aria-hidden="true">⌕</span>coffee subscription</p>
          <div class="mk-res"><span class="mk-site"><i aria-hidden="true">F</i><span><b>${esc(D.BRAND)}</b><small data-live="url"></small></span></span><a data-live="title" tabindex="-1"></a><p data-live="desc"></p></div></div>
        <div class="mk-field">${lab('Title tag <output data-count="title"></output>', false, 'mk-title')}<input id="mk-title" type="text" data-k="title" value="${esc(s.title)}" autocomplete="off" spellcheck="true"><ul class="mk-chips" data-checks="title"></ul></div>
        <div class="mk-field">${lab('Meta description <output data-count="desc"></output>', false, 'mk-desc')}<textarea id="mk-desc" rows="3" data-k="desc" spellcheck="true">${esc(s.desc)}</textarea><ul class="mk-chips" data-checks="desc"></ul></div>
        <div class="mk-field">${lab('URL slug', false, 'mk-slug')}<span class="mk-in mk-url"><i>${esc(D.SITE)}/</i><input id="mk-slug" type="text" data-k="slug" value="${esc(s.slug)}" autocomplete="off" spellcheck="false"></span><ul class="mk-chips" data-checks="slug"></ul></div>`;
    },
    live(host, L, s) {
      const r = D.seo(s), cut = (t, n) => t.length > n ? t.slice(0, n - 1).trimEnd() + ' …' : t;
      $('[data-live="title"]', host).textContent = cut(s.title.trim(), 60) || 'Untitled page';
      $('[data-live="desc"]', host).textContent = cut(s.desc.trim(), 160) || 'No description: the search engine will pick some text from the page.';
      $('[data-live="url"]', host).textContent = `https://${D.SITE} › ${s.slug.trim().replace(/\//g, ' › ')}`;
      $('[data-count="title"]', host).textContent = `${r.title.len}/60`; $('[data-count="desc"]', host).textContent = `${r.desc.len}/160`;
      const chip = ([ok, t]) => `<li class="${ok ? 'ok' : ''}">${ok ? tick : '<i aria-hidden="true"></i>'}${t}<span class="vh">${ok ? ' (passes)' : ' (not yet)'}</span></li>`;
      $('[data-checks="title"]', host).innerHTML = [[r.title.len >= 30 && r.title.len <= 60, '30–60 characters'], [r.title.kw, 'has “coffee subscription”'], [r.title.brand, 'has the brand']].map(chip).join('');
      $('[data-checks="desc"]', host).innerHTML = [[r.desc.len >= 120 && r.desc.len <= 160, '120–160 characters'], [r.desc.kw, 'has “coffee subscription”'], [r.desc.cta, 'has an action word']].map(chip).join('');
      $('[data-checks="slug"]', host).innerHTML = [[r.slug.clean, 'lowercase-with-hyphens'], [r.slug.kw, 'has coffee-subscription'], [r.slug.clean && r.slug.words <= 5, '5 words or fewer']].map(chip).join('');
    },
    log: r => [[`Title ${r.title.len} characters · description ${r.desc.len}`], [`/${r.s.slug.trim()}`]],
  },

  keywords: {
    title: () => 'Keyword planner · coffee',
    body(L, s) {
      return `<div class="mk-seg" role="radiogroup" aria-label="Choosing keywords for">${[['product', 'Product page'], ['blog', 'Blog post']].map(([v, t]) => `<button type="button" role="radio" data-set="page" data-v="${v}" aria-checked="${s.page === v}">${t}</button>`).join('')}</div>
        <div class="mk-scroll"><table class="mk-table mk-kw"><thead><tr><th><span class="vh">Pick</span></th><th>Keyword</th><th>Intent</th><th>Searches / month</th><th>Difficulty</th></tr></thead><tbody>${D.KEYWORDS.map(k => `<tr><td><input type="checkbox" data-kw="${k.id}" aria-label="${esc(k.kw)}"></td><th scope="row">${esc(k.kw)}</th><td><span class="mk-pill i-${k.intent}">${k.intent}</span></td><td>${int(k.vol)}</td><td><span class="mk-kd" style="--kd:${k.kd}"><i></i>${k.kd}</span></td></tr>`).join('')}</tbody></table></div>
        <p class="mk-sum" data-live="sum" aria-live="polite"></p>`;
    },
    live(host, L, s) {
      const ids = s[s.page];
      $$('[data-kw]', host).forEach(c => { c.checked = ids.includes(c.dataset.kw); c.closest('tr').classList.toggle('on', c.checked); });
      $$('[data-set="page"]', host).forEach(b => b.setAttribute('aria-checked', String(b.dataset.v === s.page)));
      const r = D.keywords(s);
      $('[data-live="sum"]', host).innerHTML = r.n ? `<b>${r.n}</b> keyword${r.n > 1 ? 's' : ''} for the ${s.page === 'blog' ? 'blog post' : 'product page'} · <b>${int(r.vol)}</b> searches a month · average difficulty <b>${Math.round(r.kd)}</b> · ${r.intents.join(', ')}` : `No keywords picked for the ${s.page === 'blog' ? 'blog post' : 'product page'} yet.`;
    },
    log: r => [[`${r.page === 'blog' ? 'Blog post' : 'Product page'}: ${r.n} keyword${r.n === 1 ? '' : 's'}`], [`${int(r.vol)} searches · difficulty ${Math.round(r.kd)}`]],
  },

  auction: {
    title: () => 'Search ads · keyword “coffee subscription”',
    body(L, s) {
      return `<div class="mk-ad" aria-label="Your ad"><small>Sponsored</small><span class="mk-site"><i aria-hidden="true">F</i><span><b>${esc(D.BRAND)}</b><small>https://${esc(D.SITE)}</small></span></span><a data-live="head" tabindex="-1"></a><p data-live="links" class="mk-links">Coffee Subscription · Roast Guide · Gift Boxes · Our Story</p></div>
        <div class="mk-grid">
          <div class="mk-field">${lab('Max bid per click', false)}<div class="mk-step"><button type="button" data-bid="-0.1" aria-label="Bid down">−</button><output data-live="bid"></output><button type="button" data-bid="0.1" aria-label="Bid up">+</button></div></div>
          <div class="mk-field">${lab('Headline', false, 'mk-head')}<select id="mk-head" data-k="head">${Object.entries(D.HEADS).map(([k, h]) => opt(k, h.name, s.head)).join('')}</select></div>
          <div class="mk-field">${lab('Landing page', false, 'mk-land')}<select id="mk-land" data-k="land">${Object.entries(D.LANDS).map(([k, [n]]) => opt(k, n, s.land)).join('')}</select></div>
          <div class="mk-field">${lab('Extensions', false)}<button type="button" class="mk-tog" data-flip="links" aria-pressed="false">Sitelinks</button></div>
        </div>
        <div class="mk-qs"><div><span class="mk-lab">Quality Score</span><b data-live="qs"></b></div><ul data-live="parts"></ul></div>
        <div data-live="table"></div>`;
    },
    live(host, L, s) {
      const r = D.auction(s);
      $('[data-live="bid"]', host).textContent = `$${s.bid.toFixed(2)}`;
      $('[data-bid="-0.1"]', host).disabled = s.bid <= 0.3; $('[data-bid="0.1"]', host).disabled = s.bid >= 4;
      $('[data-live="head"]', host).textContent = D.HEADS[s.head].name;
      $('[data-live="links"]', host).hidden = !s.links;
      $('[data-flip="links"]', host).setAttribute('aria-pressed', String(!!s.links));
      $('[data-live="qs"]', host).textContent = `${r.qs}/10`;
      const bar = (n, of, t) => `<li><span>${t}</span><span class="mk-dots" aria-label="${n} of ${of}">${Array.from({ length: of }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span></li>`;
      $('[data-live="parts"]', host).innerHTML = bar(r.parts.ctr, 3, 'Expected CTR') + bar(r.parts.rel, 3, 'Ad relevance') + bar(r.parts.land, 3, 'Landing page');
      const t = host._last;
      $('[data-live="table"]', host).innerHTML = !t ? '<p class="mk-note">Enter the auction to see where your ad lands.</p>' : `<div class="mk-scroll"><table class="mk-table mk-rank"><caption>Last auction</caption><thead><tr><th>Position</th><th>Advertiser</th><th>Ad rank</th></tr></thead><tbody>${t.table.map((a, i) => `<tr class="${a.you ? 'you' : ''}"><td>${i + 1}</td><th scope="row">${esc(a.name)}</th><td>${a.rank.toFixed(2)}</td></tr>`).join('')}</tbody></table></div>`;
    },
    after(host, r) { host._last = r; },
    log: r => [[`Position ${r.pos} · Quality Score ${r.qs}`, r.pos === 1 ? 'ok' : ''], [`Bid $${r.bid.toFixed(2)} · you pay $${r.cpc.toFixed(2)} a click`], [`${r.clicks} clicks a day`]],
  },

  social: {
    title: () => 'Social ads manager · $500 a week',
    body(L, s) {
      const lock = new Set(L.lock || []), dis = k => lock.has(k) ? ' disabled' : '';
      const C = D.CREATIVE;
      return `<div class="mk-social">
        <div class="mk-panel"><h3 class="mk-h">Audience</h3>
          <div class="mk-field">${lab('Audience type', lock.has('type'))}<div class="mk-seg" role="radiogroup" aria-label="Audience type">${[['interests', 'Interests'], ['lookalike', 'Lookalike of customers']].map(([v, t]) => `<button type="button" role="radio" data-set="type" data-v="${v}"${dis('type')}>${t}</button>`).join('')}</div></div>
          <div class="mk-grid2">
            <div class="mk-field">${lab('Location', lock.has('loc'), 'mk-loc')}<select id="mk-loc" data-k="loc"${dis('loc')}>${Object.entries(D.LOCS).map(([k, [n]]) => opt(k, n, s.loc)).join('')}</select></div>
            <div class="mk-field">${lab('Ages', lock.has('age'), 'mk-age')}<select id="mk-age" data-k="age"${dis('age')}>${Object.entries(D.AGES).map(([k, [n]]) => opt(k, n, s.age)).join('')}</select></div>
          </div>
          <fieldset class="mk-field" data-ints><legend class="mk-lab">Interests${lock.has('ints') ? ' <small>fixed</small>' : ' <small>none = everyone</small>'}</legend><div class="mk-chipset">${D.INTERESTS.map(i => `<button type="button" class="mk-chip" data-int="${i.id}" aria-pressed="false"${dis('ints')}>${esc(i.name)}</button>`).join('')}</div></fieldset>
          <p class="mk-size" data-live="size" aria-live="polite"></p>
        </div>
        <div class="mk-panel"><h3 class="mk-h">Advert</h3>
          <figure class="mk-post"><figcaption><i aria-hidden="true">F</i><span><b>${esc(D.BRAND)}</b><small>Sponsored</small></span></figcaption><p data-live="headtxt"></p><div class="mk-img" data-live="img"></div><div class="mk-postf"><span>${esc(D.SITE)}</span><span class="mk-cta" data-live="cta"></span></div></figure>
          <div class="mk-field">${lab('Headline', lock.has('head'), 'mk-hd')}<select id="mk-hd" data-k="head"${dis('head')}>${Object.entries(C.head).map(([k, [n]]) => opt(k, n, s.head)).join('')}</select></div>
          <div class="mk-grid2">
            <div class="mk-field">${lab('Picture', lock.has('img'), 'mk-img')}<select id="mk-img" data-k="img"${dis('img')}>${Object.entries(C.img).map(([k, [n]]) => opt(k, n, s.img)).join('')}</select></div>
            <div class="mk-field">${lab('Button', lock.has('cta'), 'mk-cta')}<select id="mk-cta" data-k="cta"${dis('cta')}>${Object.entries(C.cta).map(([k, [n]]) => opt(k, n, s.cta)).join('')}</select></div>
          </div>
          <div class="mk-field">${lab('Landing page', lock.has('land'), 'mk-ld')}<select id="mk-ld" data-k="land"${dis('land')}>${Object.entries(C.land).map(([k, n]) => opt(k, n, s.land)).join('')}</select></div>
        </div></div>
        <dl class="mk-kpis" data-live="kpis"></dl>`;
    },
    live(host, L, s) {
      const lock = new Set(L.lock || []), lal = s.type === 'lookalike', C = D.CREATIVE;
      $$('[data-set="type"]', host).forEach(b => b.setAttribute('aria-checked', String(b.dataset.v === (s.type || 'interests'))));
      $$('[data-int]', host).forEach(b => { b.setAttribute('aria-pressed', String(!lal && s.ints.includes(b.dataset.int))); b.disabled = lock.has('ints') || lal; });
      const r = D.social(s);
      $('[data-live="size"]', host).innerHTML = `Estimated audience: <b>${big(r.size)}</b> people${lal ? ' who resemble your customers' : ''}`;
      $('[data-live="headtxt"]', host).textContent = C.head[s.head][0];
      $('[data-live="img"]', host).innerHTML = ADIMG[s.img] || '';
      $('[data-live="cta"]', host).textContent = C.cta[s.cta][0];
      const k = host._last;
      $('[data-live="kpis"]', host).innerHTML = (k ? [['Reach', big(k.reach)], ['Frequency', k.freq.toFixed(1)], ['CPM', money(k.cpm)], ['CTR', pct(k.ctr, 2)], ['Clicks', int(k.clicks)], ['Orders', int(k.conv)], ['CPA', money(k.cpa)], ['ROAS', `${k.roas.toFixed(1)}×`]] : [['Reach', '—'], ['Frequency', '—'], ['CPM', '—'], ['CTR', '—'], ['Clicks', '—'], ['Orders', '—'], ['CPA', '—'], ['ROAS', '—']]).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    },
    after(host, r) { host._last = r; },
    log: r => [[`${r.type === 'lookalike' ? 'Lookalike' : r.ints.length ? r.ints.map(id => D.INTERESTS.find(i => i.id === id).name).join(' + ') : 'Everyone'} · ${big(r.size)} people`], [`CTR ${pct(r.ctr, 2)} · ${int(r.clicks)} clicks · ${int(r.conv)} orders`], [`CPA ${money(r.cpa)}`, r.cpa <= 25 ? 'ok' : r.cpa > 50 ? 'bad' : '']],
  },

  email: {
    title: () => 'Email campaign · spring roast',
    body(L, s) {
      return `<div class="mk-mail">
        <fieldset class="mk-field"><legend class="mk-lab">Send to</legend>${D.SEGMENTS.map(g => `<label class="mk-check"><input type="checkbox" data-k="segs" data-v="${g.id}"${s.segs.includes(g.id) ? ' checked' : ''}><span>${esc(g.name)} <small>${int(g.size)}</small></span></label>`).join('')}<p class="mk-note" data-live="sent"></p></fieldset>
        <div>
          <div class="mk-field">${lab('Subject line <output data-count="subj"></output>', false, 'mk-subj')}<input id="mk-subj" type="text" data-k="subject" value="${esc(s.subject)}" autocomplete="off" spellcheck="true"><ul class="mk-chips" data-checks="subj"></ul><p class="mk-hint">Type <code>{first_name}</code> to insert each person’s name.</p></div>
          <div class="mk-field">${lab('Preview text', false, 'mk-prev')}<input id="mk-prev" type="text" data-k="preview" value="${esc(s.preview)}" autocomplete="off" spellcheck="true" placeholder="The line shown after the subject in the inbox"></div>
          <div class="mk-field">${lab('Offer', false, 'mk-offer')}<select id="mk-offer" data-k="offer">${Object.entries(D.OFFERS).map(([k, n]) => opt(k, n, s.offer)).join('')}</select></div>
        </div></div>
        <div class="mk-inbox" aria-label="Inbox preview"><span class="mk-av" aria-hidden="true">F</span><div><b>${esc(D.BRAND)}</b><p><span data-live="subj"></span> <small data-live="prev"></small></p></div><time>9:41</time></div>
        <dl class="mk-kpis" data-live="kpis"></dl>`;
    },
    live(host, L, s) {
      const c = D.subjectCheck(s.subject, s.preview), sent = D.SEGMENTS.filter(g => s.segs.includes(g.id)).reduce((a, g) => a + g.size, 0);
      $('[data-live="sent"]', host).innerHTML = `<b>${int(sent)}</b> people`;
      $('[data-count="subj"]', host).textContent = `${c.len} characters`;
      const chip = ([ok, t]) => `<li class="${ok ? 'ok' : ''}">${ok ? tick : '<i aria-hidden="true"></i>'}${t}<span class="vh">${ok ? ' (passes)' : ' (not yet)'}</span></li>`;
      $('[data-checks="subj"]', host).innerHTML = [[c.lenOk, '20–50 characters'], [c.personal, 'personalised'], [!c.spam, c.caps ? 'no shouting in capitals' : 'no spam triggers']].map(chip).join('');
      $('[data-live="subj"]', host).textContent = s.subject.replace(/\{first_name\}/gi, 'Sam') || '(no subject)';
      $('[data-live="prev"]', host).textContent = s.preview ? `– ${s.preview}` : '';
      const k = host._last;
      $('[data-live="kpis"]', host).innerHTML = (k ? [['Sent', int(k.sent)], ['Open rate', pct(k.openRate)], ['Click rate', pct(k.clickRate, 2)], ['Complaints', pct(k.complaintRate, 2), k.complaintRate >= 0.001 ? 'bad' : 'ok'], ['Unsubscribes', pct(k.unsubRate, 2)], ['Orders', int(k.orders)]] : [['Sent', '—'], ['Open rate', '—'], ['Click rate', '—'], ['Complaints', '—'], ['Unsubscribes', '—'], ['Orders', '—']]).map(([a, b, cl]) => `<div class="${cl || ''}"><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    },
    after(host, r) { host._last = r; },
    log: r => [[`${int(r.sent)} sent · ${pct(r.openRate)} opened · ${pct(r.clickRate, 2)} clicked`], [`Complaints ${pct(r.complaintRate, 2)}`, r.complaintRate >= 0.001 ? 'bad' : 'ok'], [`Subject: ${r.subj.len} characters${r.subj.spam ? ', looks like spam' : ''}`, r.subj.spam ? 'bad' : '']],
  },

  utm: {
    title: () => 'Campaign link builder',
    body(L, s) {
      return `<div class="mk-field">${lab('Page address', false, 'mk-url')}<input id="mk-url" type="url" data-k="url" value="${esc(s.url)}" autocomplete="off" spellcheck="false"></div>
        <div class="mk-grid2">${D.UTM_FIELDS.map(([k, p, hint, ph]) => `<div class="mk-field">${lab(`<code>${p}</code>`, false, 'mk-' + k)}<input id="mk-${k}" type="text" data-k="${k}" value="${esc(s[k])}" autocomplete="off" spellcheck="false" placeholder="${esc(ph)}"><small class="mk-hint">${esc(hint)}</small></div>`).join('')}</div>
        <div class="mk-link"><span class="mk-lab">Your link</span><code data-live="link"></code><ul class="mk-issues" data-live="issues"></ul></div>
        <h3 class="mk-h">Last month’s report</h3>
        <div class="mk-scroll"><table class="mk-table mk-utmt"><thead><tr><th>Source</th><th>Medium</th><th>Sessions</th></tr></thead><tbody>${D.UTM_REPORT.map(([a, b, n]) => `<tr><td><code>${esc(a)}</code></td><td><code>${esc(b)}</code></td><td>${int(n)}</td></tr>`).join('')}</tbody></table></div>
        ${quizHTML(L, s)}`;
    },
    live(host, L, s) {
      const r = D.utm(s);
      $('[data-live="link"]', host).textContent = r.url;
      $('[data-live="issues"]', host).innerHTML = r.issues.map(t => `<li>${esc(t)}</li>`).join('');
    },
    log: r => [[r.source || r.medium || r.campaign ? `${r.source || '?'} / ${r.medium || '?'} / ${r.campaign || '?'}${r.content ? ' / ' + r.content : ''}` : 'No UTM tags yet'], ...(r.issues.length ? [[r.issues[0], 'bad']] : [])],
  },

  abtest: {
    title: () => 'A/B test · subscription page headline',
    body(L, s) {
      return `<div class="mk-variants"><div><span class="mk-vl">A · current</span><b>Coffee, delivered.</b></div><div><span class="mk-vl">B · new</span><b>Roasted on Monday. In your cup by Thursday.</b></div></div>
        <div class="mk-field">${lab('Visitors per version', false)}<div class="mk-seg" role="radiogroup" aria-label="Visitors per version">${D.AB.sizes.map(n => `<button type="button" role="radio" data-set="n" data-v="${n}">${int(n)}</button>`).join('')}</div></div>
        <button type="button" class="btn ghost mk-abrun" data-abrun>Run the test</button>
        <div class="mk-ab" data-live="ab" aria-live="polite"></div>
        <div class="mk-decide" data-decide-row hidden><span class="mk-lab">Your decision</span><div><button type="button" class="btn ghost" data-decide="wait">Keep testing</button><button type="button" class="btn ghost" data-decide="keep">Keep A</button><button type="button" class="btn" data-decide="ship">Ship B</button></div></div>`;
    },
    live(host, L, s) {
      $$('[data-set="n"]', host).forEach(b => b.setAttribute('aria-checked', String(+b.dataset.v === s.n)));
      const t = s.test, el = $('[data-live="ab"]', host);
      $('[data-decide-row]', host).hidden = !t;
      if (!t) { el.innerHTML = '<p class="mk-note">Choose a sample size and run the test.</p>'; return; }
      const max = Math.max(t.pa, t.pb) * 1.35, w = v => `${v / max * 100}%`, sig = t.p < 0.05;
      el.innerHTML = `<div class="mk-abbars">${[['A', t.ca, t.pa], ['B', t.cb, t.pb]].map(([k, c, p]) => `<div><span>${k}</span><span class="mk-abbar"><i style="width:${w(p)}"></i></span><b>${pct(p, 2)}</b><small>${int(c)} of ${int(t.n)}</small></div>`).join('')}</div>
        <dl class="mk-kpis"><div><dt>Lift</dt><dd>${t.lift >= 0 ? '+' : ''}${pct(t.lift, 0)}</dd></div><div><dt>p-value</dt><dd>${t.p < 0.001 ? '< 0.001' : t.p.toFixed(3)}</dd></div><div class="${sig ? 'ok' : 'bad'}"><dt>Verdict</dt><dd>${sig ? 'Significant' : 'Not yet'}</dd></div></dl>
        <p class="mk-note">${sig ? `A gap this big would happen by chance less than ${t.p < 0.01 ? '1' : '5'}% of the time.` : `A gap this big happens by chance ${pct(t.p, 0)} of the time, so it could easily be luck.`}</p>`;
    },
    log: r => {
      const t = r.test, name = { wait: 'Keep testing', keep: 'Keep A', ship: 'Ship B' }[r.decision];
      const right = r.decision === 'wait' ? t.p >= 0.05 : r.decision === 'ship' ? t.p < 0.05 : false;
      return [[`${int(t.n)} each · p = ${t.p.toFixed(3)}`], [`Decision: ${name}`, right ? 'ok' : 'bad'], ...(right ? [] : [[r.decision === 'ship' ? 'Too early: this could still be luck.' : r.decision === 'wait' ? 'It is already significant: time to decide.' : 'B is better: keeping A leaves sales on the table.', 'bad']])];
    },
  },

  budget: {
    title: () => 'Budget planner · next month',
    body(L, s) {
      return `<div class="mk-budget">${D.CHANNELS.map(c => `<div class="mk-chan"><label class="mk-lab" for="mk-b-${c.id}">${esc(c.name)} <output data-live="v-${c.id}"></output></label><input id="mk-b-${c.id}" type="range" min="0" max="${D.TOTAL}" step="${D.STEP}" data-k="${c.id}" value="${s[c.id]}"><p class="mk-note" data-live="n-${c.id}"></p></div>`).join('')}</div>
        <div class="mk-total"><span class="mk-lab">Spent</span><span class="mk-tbar" aria-hidden="true"><i data-live="tbar"></i></span><b data-live="total"></b></div>
        <dl class="mk-kpis" data-live="kpis"></dl>`;
    },
    live(host, L, s) {
      const r = D.budget(s), over = r.spend > D.TOTAL;
      for (const row of r.rows) { $(`[data-live="v-${row.id}"]`, host).textContent = money(row.spend); $(`[data-live="n-${row.id}"]`, host).innerHTML = `≈ ${row.conv.toFixed(0)} conversions · next $100 buys <b>${row.next.toFixed(1)}</b>`; }
      $('[data-live="tbar"]', host).style.width = `${Math.min(100, r.spend / D.TOTAL * 100)}%`; $('[data-live="tbar"]', host).classList.toggle('over', over);
      $('[data-live="total"]', host).textContent = `${money(r.spend)} of ${money(D.TOTAL)}${over ? ' · over budget' : ''}`;
      const k = host._last;
      $('[data-live="kpis"]', host).innerHTML = [['Conversions', k ? k.conv.toFixed(0) : '—'], ['Blended CPA', k ? money(k.cpa) : '—'], ['Spent', k ? money(k.spend) : '—']].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
      const go = $('[data-run]', host.closest('.mk')); if (go) go.disabled = over;
    },
    after(host, r) { host._last = r; },
    log: r => [[`${r.conv.toFixed(1)} conversions · CPA ${money(r.cpa)}`], [r.rows.map(x => `${x.name.split(' ')[0]} ${money(x.spend)}`).join(' · ')]],
  },
};

// ── The tool panel ──────────────────────────────────────────────────────────
function Tool(host, L, onRun) {
  const T = TOOLS[L.tool], lock = new Set(L.lock || []);
  let s = clone(L.start), runs = 0;
  host.innerHTML = `<div class="mk" data-tool="${L.tool}">
    <div class="con-bar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="con-title">${esc(T.title(L))}</span><span class="con-state" data-state>ready</span></div>
    <div class="mk-body" data-body></div>
    ${L.action ? `<div class="mk-go"><button type="button" class="btn mk-run" data-run>${esc(L.action)}</button></div>` : ''}
    <ol class="mk-log" data-log aria-label="Results" aria-live="polite"><li class="mk-empty">Results appear here.</li></ol></div>`;
  const body = $('[data-body]', host), log = $('[data-log]', host);
  const draw = () => { body._funnel = null; body._last = null; body.innerHTML = T.body(L, s); T.live(body, L, s); };
  const live = () => T.live(body, L, s);
  function run(extra) {
    if (extra) Object.assign(s, extra);
    const r = D.run(L.tool, s); runs++;
    T.after?.(body, r); live();
    const met = L.tasks.map((t, k) => { try { return t.check(r) ? k + 1 : 0; } catch (e) { return 0; } }).filter(Boolean);
    const li = document.createElement('li');
    li.innerHTML = `<b>Run ${runs}</b>${T.log(r, L).map(([t, c]) => `<span class="${c || ''}">${esc(t)}</span>`).join('')}<span class="${met.length ? 'ok' : 'dim'}">${met.length ? `Meets task${met.length > 1 ? 's' : ''} ${met.join(', ')}` : 'Meets none of the tasks yet'}</span>`;
    $('.mk-empty', log)?.remove(); log.prepend(li); while (log.children.length > 6) log.lastElementChild.remove();
    onRun(r);
  }
  // Settings
  body.addEventListener('input', e => {
    const el = e.target, k = el.dataset.k, q = el.dataset.q;
    if (q) { s.ans = { ...(s.ans || {}), [q]: el.value }; return; }
    if (!k || lock.has(k) || el.type === 'checkbox' || el.tagName === 'SELECT') return;
    s[k] = el.type === 'range' ? +el.value : el.value; live();
  });
  body.addEventListener('change', e => {
    const el = e.target, k = el.dataset.k;
    if (el.dataset.kw) { const list = s[s.page]; s[s.page] = el.checked ? [...new Set([...list, el.dataset.kw])] : list.filter(x => x !== el.dataset.kw); live(); return; }
    if (!k || lock.has(k)) return;
    if (el.type === 'checkbox') { const v = el.dataset.v; s[k] = el.checked ? [...new Set([...(s[k] || []), v])] : (s[k] || []).filter(x => x !== v); }
    else if (el.tagName === 'SELECT') s[k] = el.value;
    live();
  });
  body.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.pause) { const id = b.dataset.pause; s.paused = s.paused.includes(id) ? s.paused.filter(x => x !== id) : [...s.paused, id]; live(); }
    else if (b.dataset.set) { if (lock.has(b.dataset.set)) return; const v = b.dataset.v; s[b.dataset.set] = /^\d+$/.test(v) ? +v : v; if (b.dataset.set === 'n') { s.test = null; s.decision = ''; } live(); }
    else if (b.dataset.int) { if (lock.has('ints')) return; const id = b.dataset.int; s.ints = s.ints.includes(id) ? s.ints.filter(x => x !== id) : [...s.ints, id]; live(); }
    else if (b.dataset.bid) { s.bid = Math.round(Math.min(4, Math.max(0.3, s.bid + +b.dataset.bid)) * 100) / 100; live(); }
    else if (b.dataset.flip) { s[b.dataset.flip] = !s[b.dataset.flip]; live(); }
    else if ('abrun' in b.dataset) { s.test = D.abtest(s.n); s.decision = ''; live(); }
    else if (b.dataset.decide) run({ decision: b.dataset.decide });
  });
  // Arrow keys move between options in a radio group, as they do for native radio buttons.
  body.addEventListener('keydown', e => {
    const b = e.target.closest('[role="radio"]'); if (!b || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    const all = $$('[role="radio"]', b.parentElement).filter(x => !x.disabled), i = all.indexOf(b), n = all[(i + (e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 1) + all.length) % all.length];
    e.preventDefault(); n.focus(); n.click();
  });
  $('[data-run]', host)?.addEventListener('click', () => run());
  this.reset = () => { s = clone(L.start); runs = 0; log.innerHTML = '<li class="mk-empty">Results appear here.</li>'; draw(); };
  this.setState = t => { $('[data-state]', host).textContent = t; };
  this.apply = patch => { for (const [k, v] of Object.entries(patch)) { if (k === 'ans') s.ans = { ...(s.ans || {}), ...v }; else s[k] = clone(v); } if (L.tool === 'abtest' && 'n' in patch) s.test = D.abtest(s.n); draw(); };
  this.run = run;
  this.state = () => s;
  this.focus = () => $('input:not([disabled]), select:not([disabled]), button:not([disabled])', body)?.focus({ preventScroll: true });
  host.tool = this; // lets the page (and tests) reach the tool
  draw();
}

// ── Course page ─────────────────────────────────────────────────────────────
function renderCourse(root) {
  const d = done(), n = LESSONS.filter(l => d.has(l.id)).length, next = nextUp(), cert = OpsCerts.get().marketing;
  const go = next ? `<a class="btn${cert ? ' ghost' : ''}" href="#marketing-${next.id}">${n ? `Continue: ${next.no} ${esc(next.title)}` : 'Start lesson 1.1'}</a>` : `<a class="btn ghost" href="#marketing-${LESSONS[0].id}">Start again</a>`;
  root.innerHTML = `<div class="lx mk-course" data-track="mkt">
    <div class="thead lx-head"><div class="wrap">
      <div class="thead-row"><span class="hb-ico t-ico">${megaphone}</span>
        <div class="t-text"><p class="pg-eye">Course</p><h1>Learn Digital Marketing</h1><p>Run the marketing for a small online coffee roaster. ${LESSONS.length} short lessons in working tools: an ads report, search results, a keyword planner, the ad auction, a social ads manager, email, tracking links, A/B tests and a budget planner.</p></div>
        <dl class="t-stats"><div><dt>lessons done</dt><dd>${n}/${LESSONS.length}</dd></div><div><dt>modules</dt><dd>${MODULES.length}</dd></div><div><dt>minutes in all</dt><dd>${LESSONS.reduce((x, l) => x + l.mins, 0)}</dd></div></dl></div>
      <div class="lx-sum">
        <div class="lx-prog"><div class="lx-bar" aria-hidden="true">${MODULES.map(md => { const ls = LESSONS.filter(l => l.mod === md.id); return `<span><i style="width:${ls.filter(l => d.has(l.id)).length / ls.length * 100}%"></i></span>`; }).join('')}</div>
          <p><b>${n} of ${LESSONS.length}</b> lessons done${n === LESSONS.length ? ' · course complete' : ''}</p></div>
        <div class="lx-go">${cert ? '<a class="btn" href="#cert-marketing">Your certificate</a>' : ''}${go}<button type="button" class="btn ghost" data-ref>Quick reference</button></div>
      </div>
    </div></div>
    <div class="wrap lx-body">
      <ol class="lx-mods">${MODULES.map((md, i) => {
        const ls = LESSONS.filter(l => l.mod === md.id), k = ls.filter(l => d.has(l.id)).length;
        return `<li class="lx-mod${k === ls.length ? ' full' : ''}"><header><span class="lx-mn">${String(i + 1).padStart(2, '0')}</span><div><h2>${esc(md.name)}</h2><p>${esc(md.blurb)}</p></div><span class="lx-mc">${k}/${ls.length}</span></header>
          <ol class="lx-ls">${ls.map(l => { const ok = d.has(l.id), isNext = next && l.id === next.id; return `<li><a href="#marketing-${l.id}" class="${ok ? 'ok' : ''}${isNext ? ' next' : ''}"><span class="no">${l.no}</span><b>${esc(l.title)}</b><span class="min">${l.mins} min</span><span class="st">${ok ? tick + '<span class="vh">done</span>' : isNext ? 'Next' : ''}</span></a></li>`; }).join('')}</ol></li>`;
      }).join('')}</ol>
      <section class="lx-cheat" id="mk-ref" aria-labelledby="mk-ref-h">
        <div class="tpanel-intro"><h2 id="mk-ref-h">Quick reference</h2><p>The formulas and rules of thumb from the course.</p></div>
        <div class="lx-cheat-grid">${REF.map(([h, rows]) => `<div class="g-cmds"><table><caption>${esc(h)}</caption><tbody>${rows.map(([c, t]) => `<tr><td>${esc(c)}</td><td>${esc(t)}</td></tr>`).join('')}</tbody></table></div>`).join('')}</div>
      </section>
      <section class="lx-after">
        <div><p class="kick">After the course</p><h2>Try it on a real business</h2><p>Pick a shop you know, or your own side project, and do the lessons for real: work out its break-even CPA, write the title for its best page, tag every link, and test one change at a time. Finish all ${LESSONS.length} lessons here to earn your Digital Marketing certificate.</p></div>
        <div class="lx-after-go"><a class="btn" href="#cert-marketing">Digital Marketing certificate</a><a class="btn ghost" href="#certificates">All certificates</a></div>
      </section>
    </div></div>`;
  root.querySelector('[data-ref]').addEventListener('click', () => $('#mk-ref').scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }));
}

// ── Lesson ──────────────────────────────────────────────────────────────────
function openLesson(l, root) {
  const i = LESSONS.indexOf(l), prev = LESSONS[i - 1], next = LESSONS[i + 1], md = MODULES[l.modIndex];
  const RUN = 'ops-run:mk-' + l.id;
  const load = () => { try { const v = JSON.parse(localStorage.getItem(RUN)); return v && v.v === 1 && Array.isArray(v.done) ? v.done : null; } catch (e) { return null; } };
  const save = () => { try { localStorage.setItem(RUN, JSON.stringify({ v: 1, done: st.done })); } catch (e) { /* storage blocked */ } };
  const clearRun = () => { try { localStorage.removeItem(RUN); } catch (e) { /* ignore */ } };
  const st = { done: l.tasks.map((t, k) => !!load()?.[k]), shown: new Set(), complete: false };
  root.innerHTML = `<div class="wrap"><div class="case lx-lesson mk-lesson" data-track="mkt">
    <aside class="ticket">
      <a class="tk-back" href="#marketing">← All lessons</a>
      <div class="tk-id"><span>Lesson ${l.no}</span><span>${esc(md.name)}</span><span>~${l.mins} min</span>${done().has(l.id) ? '<span class="lx-badge">Completed</span>' : ''}</div>
      <h1 class="tk-title">${esc(l.title)}</h1>
      <div class="tk-body">${l.intro.map(p => `<p>${p}</p>`).join('')}</div>
      <div class="g-cmds lx-keys ph-keys"><table><caption>In this lesson</caption><tbody>${l.keys.map(([c, t]) => `<tr><td>${esc(c)}</td><td>${esc(t)}</td></tr>`).join('')}</tbody></table></div>
      <h2 class="tk-h">Your turn <span id="mk-count"></span></h2>
      <button type="button" class="btn sm lx-jump" data-jump>Go to the tool ↓</button>
      <ol class="tk-obj lx-tasks" id="mk-tasks"></ol>
      <p class="tk-how">Each task is checked when you press <b>${esc(l.action || 'a decision button')}</b>. Stuck? <b>Show me</b> gives the answer.</p>
      <section class="tk-learned" id="mk-done" hidden><h2 class="tk-h">Lesson complete</h2><ul class="lx-recap">${l.recap.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
        ${next ? `<a class="btn" href="#marketing-${next.id}">Next: ${next.no} ${esc(next.title)} →</a>` : `<a class="btn" href="#cert-marketing">You finished the course · get your certificate</a>`}</section>
      <nav class="lx-pn" aria-label="Lessons">${prev ? `<a href="#marketing-${prev.id}"><small>Previous</small>${prev.no} ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="nx" href="#marketing-${next.id}"><small>Next</small>${next.no} ${esc(next.title)}</a>` : ''}</nav>
      <div class="tk-actions"><button type="button" class="btn ghost sm" id="mk-reset">Reset the tool</button></div>
    </aside>
    <section class="mk-wrap" aria-label="Marketing tool" id="mk-tool"></section>
  </div></div>`;
  const list = root.querySelector('#mk-tasks');
  let tool = null;
  const render = () => {
    list.innerHTML = l.tasks.map((t, k) => { const ok = st.done[k]; const help = ok ? '' : st.shown.has(k) ? `<span class="lx-ans ph-ans">${esc(t.how)}</span>` : `<button type="button" class="lx-show" data-show="${k}">Show me</button>`; return `<li class="${ok ? 'done' : ''}"><span class="tk-box" aria-hidden="true"></span><span>${t.text}${help}</span><span class="vh">${ok ? '(done)' : '(to do)'}</span></li>`; }).join('');
    const n = st.done.filter(Boolean).length; root.querySelector('#mk-count').textContent = `${n}/${l.tasks.length}`;
    tool?.setState(n === l.tasks.length ? 'complete' : `${n}/${l.tasks.length} done`);
    if (n === l.tasks.length && !st.complete) finish();
  };
  const finish = () => {
    st.complete = true; root.querySelector('#mk-done').hidden = false; clearRun();
    if (!done().has(l.id)) {
      OpsMarketing.add(l.id); emit(l.id);
      const ls = LESSONS.filter(x => x.mod === l.mod);
      if (ls.every(x => done().has(x.id))) window.OpsShell?.toast(`Module ${l.modIndex + 1} complete · ${md.name}`, next ? `${LESSONS.filter(x => done().has(x.id)).length} of ${LESSONS.length} lessons done.` : 'You finished every marketing lesson.', { tag: 'DONE', link: ['#marketing', 'See the course'], ms: 8000 });
    }
    setTimeout(() => { const t = root.querySelector('.ticket'), d = root.querySelector('#mk-done'); if (t && d && t.scrollHeight > t.clientHeight + 4) t.scrollTo({ top: d.offsetTop - t.offsetTop - 12, behavior: 'smooth' }); }, 60);
  };
  const onRun = r => { let changed = false; l.tasks.forEach((t, k) => { if (!st.done[k]) { try { if (t.check(r)) { st.done[k] = true; changed = true; } } catch (e) { console.error(e); } } }); if (changed) { save(); render(); } };
  tool = new Tool(root.querySelector('#mk-tool'), l, onRun);
  render();
  list.addEventListener('click', e => { const s = e.target.closest('[data-show]'); if (s) { st.shown.add(+s.dataset.show); render(); } });
  root.querySelector('#mk-reset').addEventListener('click', () => tool.reset());
  root.querySelector('[data-jump]').addEventListener('click', () => { root.querySelector('.mk-wrap').scrollIntoView({ block: 'start' }); tool.focus(); });
}

// ── Home page banner ────────────────────────────────────────────────────────
function promo(el) {
  if (!el) return;
  const n = LESSONS.filter(l => done().has(l.id)).length, next = nextUp();
  el.innerHTML = `<a class="lx-promo" data-track="mkt" href="#marketing${next && n ? '-' + next.id : ''}">
    <div class="lx-pt"><div><h2>${n ? (next ? 'Keep learning digital marketing' : 'Digital marketing course complete') : 'New: learn digital marketing'}</h2>
      <p>${n ? (next ? `${n} of ${LESSONS.length} lessons done. Next: <b>${next.no} ${esc(next.title)}</b>.` : `All ${LESSONS.length} lessons done. The quick reference is always there.`) : `${LESSONS.length} lessons in working tools: ad reports, SEO, keyword research, search and social ads, email, tracking, A/B tests and budgets.`}</p></div></div>
    <div class="lx-pm"><span class="lx-bar" aria-hidden="true">${MODULES.map(md => { const ls = LESSONS.filter(l => l.mod === md.id); return `<span><i style="width:${ls.filter(l => done().has(l.id)).length / ls.length * 100}%"></i></span>`; }).join('')}</span><span class="btn">${n ? (next ? 'Continue' : 'Open the course') : 'Start lesson 1'}</span></div>
  </a>`;
}

function render(root, id) {
  const l = id && LESSONS.find(x => x.id === id);
  if (l) openLesson(l, root); else renderCourse(root);
  return l ? `${l.title} · Learn Digital Marketing` : 'Learn Digital Marketing';
}
window.OpsMarketingCourse = { render, promo, LESSONS, MODULES, count: () => LESSONS.filter(l => done().has(l.id)).length, Tool };
})();
