// Ops Lab · Learn Entrepreneurship: the business tools, the course page (#entrepreneur) and the lesson screen
// (#entrepreneur-ID). Each lesson opens one tool for Bloom Bowls; press the tool's button and the lesson's tasks
// are checked against the result.
(() => {
const D = OpsEntreData;
const { MODULES, LESSONS, REF } = D;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tick = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const rocket = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19l3-1 8-8a7 7 0 0 0 3-7 7 7 0 0 0-7 3l-8 8-1 3z"/><path d="M14 6l4 4M8 12l-3 1-2-2 4-3M12 16l-1 3 2 2 3-4"/></svg>';
const done = () => OpsEntre.get();
const emit = (id, source = 'local') => window.dispatchEvent(new CustomEvent('ops-entre', { detail: { source, id } }));
const nextUp = () => LESSONS.find(l => !done().has(l.id)) || null;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const clone = o => JSON.parse(JSON.stringify(o));
const getPath = (o, p) => p.split('.').reduce((x, k) => x?.[k], o);
const setPath = (o, p, v) => { const ks = p.split('.'), last = ks.pop(); ks.reduce((x, k) => (x[k] ??= {}), o)[last] = v; };
const money = v => !Number.isFinite(v) ? '—' : `${v < 0 ? '−' : ''}$${Math.abs(v) >= 100 ? Math.round(Math.abs(v)).toLocaleString('en-US') : Math.abs(v).toFixed(2)}`;
const pct = (v, d = 1) => `${(v * 100).toFixed(d)}%`;
const lab = (text, forId) => `<label class="mk-lab"${forId ? ` for="${forId}"` : ''}>${text}</label>`;
const choiceBtn = (path, v, html, cur, extra = '') => `<button type="button" class="en-opt" role="radio" data-set="${path}" data-v="${esc(v)}" aria-checked="${String(cur) === String(v)}"${extra}>${html}</button>`;
const kpis = list => `<dl class="mk-kpis">${list.map(([a, b, c]) => `<div class="${c || ''}"><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
const quizHTML = (L, s) => !L.quiz ? '' : `<div class="mk-quiz">${L.quiz.map(q => `<label class="mk-q"><span>${esc(q.label)}</span><span class="mk-in">${q.pre ? `<i>${q.pre}</i>` : ''}<input type="text" inputmode="decimal" autocomplete="off" data-k="ans.${q.id}" value="${esc(s.ans?.[q.id] ?? '')}">${q.unit ? `<i>${esc(q.unit)}</i>` : ''}</span></label>`).join('')}</div>`;

// ── The tools ───────────────────────────────────────────────────────────────
const TOOLS = {
  canvas: {
    title: () => 'Lean canvas · Bloom Bowls',
    body: (L, s) => `<div class="en-canvas">${D.CANVAS.map(([k, name, hint, opts]) => `<section class="en-box"><h3>${name}</h3><p class="mk-note">${hint}</p><div class="en-opts" role="radiogroup" aria-label="${name}">${opts.map(([v, t]) => choiceBtn(k, v, esc(t), s[k])).join('')}</div></section>`).join('')}</div>`,
    live() {},
    log: r => [[r.specific ? 'Specific customer' : 'Customer too broad', r.specific ? 'ok' : 'bad'], [r.problemFits ? 'Problem fits the customer' : 'Problem doesn’t fit', r.problemFits ? 'ok' : 'bad'], ...(r.picked ? [[r.solutionFits ? 'Solution and value fit' : 'Solution or value off-story', r.solutionFits ? 'ok' : 'bad']] : [])],
  },

  interview: {
    title: () => 'Customer interviews · 5 gym-goers',
    body: (L, s) => `<fieldset class="mk-field"><legend class="mk-lab">Questions to ask</legend>${D.QUESTIONS.map(([id, q]) => `<label class="mk-check"><input type="checkbox" data-k="asked.${id}"${s.asked?.[id] ? ' checked' : ''}><span>${esc(q)}</span></label>`).join('')}</fieldset>
      <button type="button" class="btn ghost en-run" data-set="ran" data-v="true">Run the interviews</button>
      <div class="en-notes" data-notes aria-live="polite"></div>`,
    live(host, L, s) {
      const el = $('[data-notes]', host), asked = D.QUESTIONS.filter(q => s.asked?.[q[0]]);
      $('.en-run', host).disabled = !asked.length;
      if (!s.ran) { el.innerHTML = `<p class="mk-note">${asked.length ? `${asked.length} question${asked.length > 1 ? 's' : ''} chosen. Run the interviews to hear the answers.` : 'Tick the questions you want to ask.'}</p>`; return; }
      el.innerHTML = `<h3 class="mk-h">What you heard</h3><ul class="en-heard">${asked.map(([, q, good, a]) => `<li class="${good ? '' : 'weak'}"><b>${esc(q)}</b><span>${esc(a)}</span></li>`).join('')}</ul>
        <div class="mk-field">${lab('What did you learn?')}<div class="en-opts" role="radiogroup" aria-label="What did you learn">${Object.entries(D.CONCLUSIONS).map(([v, t]) => choiceBtn('conclusion', v, esc(t), s.conclusion)).join('')}</div></div>`;
    },
    onSet(path, s) { if (path.startsWith('asked.')) { s.ran = false; s.conclusion = ''; } },
    log: r => [[`${r.good} about the past · ${r.bad} leading or “would you”`, r.bad ? 'bad' : r.good >= 3 ? 'ok' : ''], [r.ran ? (r.conclusion ? `Conclusion: ${D.CONCLUSIONS[r.conclusion]}` : 'No conclusion yet') : 'Interviews not run yet']],
  },

  calc: {
    title: L => L.table ? 'Numbers sheet · Bloom Bowls' : 'Fact sheet · Bloom Bowls',
    body: (L, s) => `${L.facts ? `<dl class="mk-facts">${L.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
      ${L.table ? `<div class="mk-scroll"><table class="mk-table en-table"><thead><tr>${L.table.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${L.table.rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
      <h3 class="mk-h">Your answers</h3>${quizHTML(L, s)}
      ${L.choice ? `<div class="mk-field">${lab(esc(L.choice.label))}<div class="mk-seg" role="radiogroup" aria-label="${esc(L.choice.label)}">${L.choice.options.map(([v, t]) => `<button type="button" role="radio" data-set="choice" data-v="${v}" aria-checked="${s.choice === v}">${esc(t)}</button>`).join('')}</div></div>` : ''}`,
    live() {},
    log: (r, L) => [[`${Object.values(r.ans).filter(v => String(v).trim()).length} of ${(L.quiz || []).length} answered${L.choice ? r.choice ? ' · choice made' : ' · no choice yet' : ''}`]],
  },

  pricing: {
    title: () => 'Pricing model · one bowl',
    body: (L, s) => `<div class="en-costs">${D.COSTS.map(([k, v]) => `<div><dt>${k}</dt><dd data-cost="${k}">${money(v)}</dd></div>`).join('')}<div class="tot"><dt>Cost per bowl</dt><dd data-unit></dd></div></div>
      <label class="mk-check"><input type="checkbox" data-k="bulk"${s.bulk ? ' checked' : ''}><span>Bulk-buy fruit from a wholesaler (fruit $0.80 a bowl)</span></label>
      <div class="mk-field">${lab('Price <output data-out="price"></output>', 'en-price')}<input type="range" id="en-price" class="en-range" min="3" max="9" step="0.05" data-k="price"></div>
      <div class="en-chart" data-chart aria-hidden="true"></div>
      <div data-kpis></div>`,
    live(host, L, s) {
      const r = D.pricing(s);
      $('[data-cost="Fruit"]', host).textContent = money(s.bulk ? 0.8 : 1.1); $('[data-unit]', host).textContent = money(r.cost);
      $('[data-out="price"]', host).textContent = money(s.price);
      // Weekly gross profit across prices, with the current price marked.
      const W = 600, H = 170, xs = p => (p - 3) / 6 * W, pts = []; let max = 0;
      for (let p = 3; p <= 9.001; p += 0.1) { const v = D.profitAt(p, r.cost); max = Math.max(max, v); pts.push([p, v]); }
      const ys = v => H - 14 - v / (max * 1.1) * (H - 28);
      $('[data-chart]', host).innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="M0 ${H - 14}H${W}" class="ax"/><path d="${pts.map(([p, v], i) => `${i ? 'L' : 'M'}${xs(p).toFixed(1)} ${ys(v).toFixed(1)}`).join('')}" class="ln"/><line x1="${xs(s.price)}" x2="${xs(s.price)}" y1="0" y2="${H - 14}" class="cur"/><circle cx="${xs(s.price)}" cy="${ys(r.profit)}" r="6" class="dot"/>${[3, 4, 5, 6, 7, 8, 9].map(p => `<text x="${xs(p)}" y="${H - 1}" text-anchor="${p === 3 ? 'start' : p === 9 ? 'end' : 'middle'}">$${p}</text>`).join('')}</svg><p class="mk-note">Weekly gross profit at each price</p>`;
      $('[data-kpis]', host).innerHTML = kpis([['Gross margin', pct(r.margin), r.margin >= 0.6 ? 'ok' : 'bad'], ['Bowls a week', Math.round(r.units)], ['Gross profit a week', money(r.profit)]]);
    },
    log: r => [[`${money(r.price)} · margin ${pct(r.margin)}`, r.margin >= 0.6 ? 'ok' : 'bad'], [`${Math.round(r.units)} bowls · ${money(r.profit)} a week${r.bulk ? ' · bulk fruit' : ''}`]],
  },

  cash: {
    title: () => 'Cash-flow plan · six months',
    body: (L, s) => `<div class="mk-grid">
        <div class="mk-field">${lab('Buy the blender and fridge ($4,000) in', 'en-buy')}<select id="en-buy" data-k="buy" data-num>${[[0, 'Don’t buy'], [1, 'Month 1'], [2, 'Month 2'], [3, 'Month 3'], [4, 'Month 4'], [5, 'Month 5'], [6, 'Month 6']].map(([v, t]) => `<option value="${v}"${+s.buy === v ? ' selected' : ''}>${t}</option>`).join('')}</select></div>
        <label class="mk-check en-loan"><input type="checkbox" data-k="loan"${s.loan ? ' checked' : ''}><span>Take the $2,000 loan (repay $200 a month from month 2)</span></label></div>
      <div class="en-bars" data-bars aria-hidden="true"></div>
      <div class="mk-scroll"><table class="mk-table en-table" data-table></table></div>`,
    live(host, L, s) {
      const r = D.cash(s), top = Math.max(...r.rows.map(x => Math.abs(x.bal)), 1);
      $('[data-bars]', host).innerHTML = r.rows.map(x => `<div class="${x.bal < 0 ? 'neg' : ''}"><span class="b" style="height:${Math.abs(x.bal) / top * 100}%"></span><b>${money(x.bal)}</b><small>Month ${x.m}</small></div>`).join('');
      $('[data-table]', host).innerHTML = `<thead><tr><th></th>${r.rows.map(x => `<th>M${x.m}</th>`).join('')}</tr></thead><tbody><tr><th scope="row">Money in</th>${r.rows.map(x => `<td>${money(x.rev)}</td>`).join('')}</tr><tr><th scope="row">Money out</th>${r.rows.map(x => `<td>${money(x.costs)}</td>`).join('')}</tr><tr><th scope="row">Bank balance</th>${r.rows.map(x => `<td class="${x.bal < 0 ? 'neg' : ''}">${money(x.bal)}</td>`).join('')}</tr></tbody>`;
    },
    log: r => [[r.buy ? `Equipment in month ${r.buy}${r.loan ? ' · with loan' : ''}` : `No equipment${r.loan ? ' · with loan' : ''}`], [`Lowest balance ${money(r.low)}`, r.low < 0 ? 'bad' : 'ok'], [`Month 6: ${money(r.end)}`]],
  },

  experiment: {
    title: () => 'Experiment board · riskiest assumption',
    body: (L, s) => `<p class="en-assume"><b>Riskiest assumption:</b> gym-goers will actually pre-order breakfast.</p>
      <div class="en-exps" role="radiogroup" aria-label="Experiments">${D.EXPERIMENTS.map(([v, t, cost, time]) => choiceBtn('exp', v, `<b>${esc(t)}</b><span>${money(cost)} · ${time}</span>`, s.exp)).join('')}</div>
      <p class="mk-note" data-why></p>
      <div class="en-run-row"><label class="mk-q"><span>Pass mark: pre-orders in one week that mean “go”</span><span class="mk-in"><input type="text" inputmode="numeric" data-k="bar" value="${esc(s.bar)}" autocomplete="off"><i>pre-orders</i></span></label><button type="button" class="btn ghost" data-set="ran" data-v="true">Run the test</button></div>
      <div data-result aria-live="polite"></div>`,
    live(host, L, s) {
      const r = D.experiment(s), e = D.EXPERIMENTS.find(x => x[0] === s.exp);
      $('[data-why]', host).textContent = e ? `Evidence: ${e[4]}. ${e[5]}` : 'Pick an experiment.';
      $('[data-set="ran"]', host).disabled = !e || !r.barSet;
      const el = $('[data-result]', host);
      if (!s.ran) { el.innerHTML = ''; return; }
      el.innerHTML = r.result == null ? `<p class="en-res weak">You ran “${esc(e[1])}”. ${esc(e[5])}</p>` : `<p class="en-res"><b>${r.result}</b> people paid in advance (your pass mark: ${r.bar}).</p>
        <div class="mk-field">${lab('Your decision')}<div class="mk-seg" role="radiogroup" aria-label="Decision">${[['go', 'Go ahead'], ['rethink', 'Rethink the idea']].map(([v, t]) => `<button type="button" role="radio" data-set="decision" data-v="${v}" aria-checked="${s.decision === v}">${t}</button>`).join('')}</div></div>`;
    },
    onSet(path, s) { if (path === 'exp' || path === 'bar') { s.ran = false; s.decision = ''; } },
    log: r => [[r.exp ? `${D.EXPERIMENTS.find(x => x[0] === r.exp)[1]} · evidence ${r.evidence}` : 'No experiment chosen'], ...(r.ran ? [[r.result != null ? `${r.result} pre-orders · pass mark ${r.bar}` : 'Test run'], ...(r.decision ? [[`Decision: ${r.decision === 'go' ? 'go ahead' : 'rethink'}`, D.rightCall(r) ? 'ok' : 'bad']] : [])] : [])],
  },

  pitch: {
    title: () => 'Pitch builder · 30 seconds',
    body: (L, s) => `<div class="en-pitch">${D.PITCH.map(([k, name, opts], i) => `<section><h3><span>${i + 1}</span>${name}</h3><div class="en-opts" role="radiogroup" aria-label="${name}">${opts.map(([v, t]) => choiceBtn(k, v, esc(t), s[k])).join('')}</div></section>`).join('')}</div>
      <div class="en-script"><h3 class="mk-h">Your pitch</h3><p data-script></p><div class="en-time"><span class="mk-tbar"><i data-tbar></i></span><b data-secs></b></div></div>`,
    live(host, L, s) {
      const r = D.pitch(s), text = D.PITCH.map(([k, , opts]) => opts.find(o => o[0] === s[k])?.[1]).filter(Boolean).join(' ');
      $('[data-script]', host).textContent = text || 'Pick an option for each part.';
      const t = $('[data-tbar]', host); t.style.width = `${Math.min(100, r.seconds / 40 * 100)}%`; t.classList.toggle('over', r.seconds > 30);
      $('[data-secs]', host).textContent = `${r.words} words · about ${Math.round(r.seconds)} s`;
    },
    log: r => [[`${r.words} words · ${Math.round(r.seconds)} seconds`, r.seconds > 30 ? 'bad' : 'ok'], [`${r.hasNumber ? 'Proof with a number' : 'Proof without numbers'} · ${r.clearAsk ? 'clear ask' : 'vague ask'}`]],
  },

  equity: {
    title: () => 'Funding calculator · equity round',
    body: (L, s) => `<div class="en-eq"><div class="en-pie" data-pie aria-hidden="true"><span data-pielab></span></div>
        <div class="en-eqc"><div class="mk-field">${lab('Raise <output data-out="raise"></output>', 'en-raise')}<input type="range" id="en-raise" class="en-range" min="10000" max="150000" step="5000" data-k="raise"></div>
        <div class="mk-field">${lab('Pre-money valuation <output data-out="pre"></output>', 'en-pre')}<input type="range" id="en-pre" class="en-range" min="50000" max="500000" step="10000" data-k="pre"></div>
        <div data-kpis></div></div></div>
      <h3 class="mk-h">Question</h3>${quizHTML(L, s)}`,
    live(host, L, s) {
      const r = D.equity(s);
      $('[data-out="raise"]', host).textContent = money(s.raise); $('[data-out="pre"]', host).textContent = money(s.pre);
      $('[data-pie]', host).style.setProperty('--f', `${r.founder * 360}deg`);
      $('[data-pielab]', host).innerHTML = `<b>${pct(r.founder, 0)}</b>you keep`;
      $('[data-kpis]', host).innerHTML = kpis([['Post-money', money(r.post)], ['Investor owns', pct(r.investor)], ['You keep', pct(r.founder), r.founder >= 0.75 ? 'ok' : '']]);
    },
    log: r => [[`${money(r.raise)} at ${money(r.pre)} pre-money`], [`You keep ${pct(r.founder)}`, r.founder >= 0.75 ? 'ok' : '']],
  },
};

// ── The tool panel ──────────────────────────────────────────────────────────
function Tool(host, L, onRun) {
  const T = TOOLS[L.tool];
  let s = clone(L.start), runs = 0;
  host.innerHTML = `<div class="mk en" data-tool="${L.tool}">
    <div class="con-bar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="con-title">${esc(T.title(L))}</span><span class="con-state" data-state>ready</span></div>
    <div class="mk-body" data-body></div>
    <div class="mk-go"><button type="button" class="btn mk-run" data-run>${esc(L.action)}</button></div>
    <ol class="mk-log" data-log aria-label="Results" aria-live="polite"><li class="mk-empty">Results appear here.</li></ol></div>`;
  const body = $('[data-body]', host), log = $('[data-log]', host);
  const live = () => {
    $$('input[type="range"][data-k]', body).forEach(i => { const v = getPath(s, i.dataset.k); if (v !== undefined && +i.value !== v) i.value = v; });
    $$('[data-set]', body).forEach(b => b.setAttribute('aria-checked', String(String(getPath(s, b.dataset.set)) === b.dataset.v)));
    T.live(body, L, s);
  };
  const draw = () => { body.innerHTML = T.body(L, s); live(); };
  function run() {
    const r = D.run(L.tool, s); runs++;
    const met = L.tasks.map((t, k) => { try { return t.check(r) ? k + 1 : 0; } catch (e) { return 0; } }).filter(Boolean);
    const li = document.createElement('li');
    li.innerHTML = `<b>Check ${runs}</b>${T.log(r, L).map(([t, c]) => `<span class="${c || ''}">${esc(t)}</span>`).join('')}<span class="${met.length ? 'ok' : 'dim'}">${met.length ? `Meets task${met.length > 1 ? 's' : ''} ${met.join(', ')}` : 'Meets none of the tasks yet'}</span>`;
    $('.mk-empty', log)?.remove(); log.prepend(li); while (log.children.length > 6) log.lastElementChild.remove();
    onRun(r);
  }
  const set = (p, v) => { setPath(s, p, v); T.onSet?.(p, s); };
  body.addEventListener('input', e => { const el = e.target, k = el.dataset.k; if (!k || el.tagName === 'SELECT' || el.type === 'checkbox') return; set(k, el.type === 'range' ? +el.value : el.value); if (el.type === 'range') live(); else T.live(body, L, s); $$('[data-set]', body).forEach(b => b.setAttribute('aria-checked', String(String(getPath(s, b.dataset.set)) === b.dataset.v))); });
  body.addEventListener('change', e => {
    const el = e.target, k = el.dataset.k; if (!k) return;
    if (el.type === 'checkbox') set(k, el.checked); else if (el.tagName === 'SELECT') set(k, 'num' in el.dataset ? +el.value : el.value); else return;
    live();
  });
  body.addEventListener('click', e => {
    const b = e.target.closest('[data-set]'); if (!b || b.disabled) return;
    const cur = getPath(s, b.dataset.set), v = b.dataset.v;
    set(b.dataset.set, typeof cur === 'boolean' ? v === 'true' : typeof cur === 'number' ? +v : v); live();
  });
  body.addEventListener('keydown', e => {
    const b = e.target.closest('[role="radio"]'); if (!b || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    const all = $$('[role="radio"]', b.parentElement).filter(x => !x.disabled), i = all.indexOf(b), n = all[(i + (e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 1) + all.length) % all.length];
    e.preventDefault(); n.focus(); n.click();
  });
  $('[data-run]', host).addEventListener('click', run);
  this.reset = () => { s = clone(L.start); runs = 0; log.innerHTML = '<li class="mk-empty">Results appear here.</li>'; draw(); };
  this.setState = t => { $('[data-state]', host).textContent = t; };
  this.apply = patch => { for (const [k, v] of Object.entries(patch)) s[k] = clone(v); draw(); };
  this.run = run;
  this.state = () => s;
  this.focus = () => $('input, select, button', body)?.focus({ preventScroll: true });
  host.tool = this;
  draw();
}

// ── Course page ─────────────────────────────────────────────────────────────
function renderCourse(root) {
  const d = done(), n = LESSONS.filter(l => d.has(l.id)).length, next = nextUp(), cert = OpsCerts.get().entre;
  const go = next ? `<a class="btn${cert ? ' ghost' : ''}" href="#entrepreneur-${next.id}">${n ? `Continue: ${next.no} ${esc(next.title)}` : 'Start lesson 1.1'}</a>` : `<a class="btn ghost" href="#entrepreneur-${LESSONS[0].id}">Start again</a>`;
  root.innerHTML = `<div class="lx en-course" data-track="ent">
    <div class="thead lx-head"><div class="wrap">
      <div class="thead-row"><span class="hb-ico t-ico">${rocket}</span>
        <div class="t-text"><p class="pg-eye">Business · Course</p><h1>Learn Entrepreneurship</h1><p>Take a small business idea from the first sketch to raising money. ${LESSONS.length} lessons in working tools: a lean canvas, customer interviews, market size, pricing, break-even, cash flow, a cheap test, a pitch, a P&amp;L and a funding calculator.</p></div>
        <dl class="t-stats"><div><dt>lessons done</dt><dd>${n}/${LESSONS.length}</dd></div><div><dt>modules</dt><dd>${MODULES.length}</dd></div><div><dt>minutes in all</dt><dd>${LESSONS.reduce((x, l) => x + l.mins, 0)}</dd></div></dl></div>
      <div class="lx-sum">
        <div class="lx-prog"><div class="lx-bar" aria-hidden="true">${MODULES.map(md => { const ls = LESSONS.filter(l => l.mod === md.id); return `<span><i style="width:${ls.filter(l => d.has(l.id)).length / ls.length * 100}%"></i></span>`; }).join('')}</div>
          <p><b>${n} of ${LESSONS.length}</b> lessons done${n === LESSONS.length ? ' · course complete' : ''}</p></div>
        <div class="lx-go">${cert ? '<a class="btn" href="#cert-entre">Your certificate</a>' : ''}${go}<button type="button" class="btn ghost" data-ref>Quick reference</button></div>
      </div>
    </div></div>
    <div class="wrap lx-body">
      <ol class="lx-mods">${MODULES.map((md, i) => {
        const ls = LESSONS.filter(l => l.mod === md.id), k = ls.filter(l => d.has(l.id)).length;
        return `<li class="lx-mod${k === ls.length ? ' full' : ''}"><header><span class="lx-mn">${String(i + 1).padStart(2, '0')}</span><div><h2>${esc(md.name)}</h2><p>${esc(md.blurb)}</p></div><span class="lx-mc">${k}/${ls.length}</span></header>
          <ol class="lx-ls">${ls.map(l => { const ok = d.has(l.id), isNext = next && l.id === next.id; return `<li><a href="#entrepreneur-${l.id}" class="${ok ? 'ok' : ''}${isNext ? ' next' : ''}"><span class="no">${l.no}</span><b>${esc(l.title)}</b><span class="min">${l.mins} min</span><span class="st">${ok ? tick + '<span class="vh">done</span>' : isNext ? 'Next' : ''}</span></a></li>`; }).join('')}</ol></li>`;
      }).join('')}</ol>
      <section class="lx-cheat" id="en-ref" aria-labelledby="en-ref-h">
        <div class="tpanel-intro"><h2 id="en-ref-h">Quick reference</h2><p>The formulas and rules of thumb from the course.</p></div>
        <div class="lx-cheat-grid">${REF.map(([h, rows]) => `<div class="g-cmds"><table><caption>${esc(h)}</caption><tbody>${rows.map(([c, t]) => `<tr><td>${esc(c)}</td><td>${esc(t)}</td></tr>`).join('')}</tbody></table></div>`).join('')}</div>
      </section>
      <section class="lx-after">
        <div><p class="kick">After the course</p><h2>Try it on your own idea</h2><p>Sketch your idea on one page, talk to five possible customers this week, work out your break-even point, and run one test where people pay before you build. Also in Business: <a href="#marketing">Learn Digital Marketing</a>. Finish all ${LESSONS.length} lessons here to earn your Entrepreneurship certificate.</p></div>
        <div class="lx-after-go"><a class="btn" href="#cert-entre">Entrepreneurship certificate</a><a class="btn ghost" href="#marketing">Digital marketing course</a></div>
      </section>
      <p class="en-note">This course teaches general business ideas with made-up numbers. It is not financial, legal or tax advice; rules for registering a business, tax and borrowing differ by country.</p>
    </div></div>`;
  root.querySelector('[data-ref]').addEventListener('click', () => $('#en-ref').scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }));
}

// ── Lesson ──────────────────────────────────────────────────────────────────
function openLesson(l, root) {
  const i = LESSONS.indexOf(l), prev = LESSONS[i - 1], next = LESSONS[i + 1], md = MODULES[l.modIndex];
  const RUN = 'ops-run:en-' + l.id;
  const load = () => { try { const v = JSON.parse(localStorage.getItem(RUN)); return v && v.v === 1 && Array.isArray(v.done) ? v.done : null; } catch (e) { return null; } };
  const save = () => { try { localStorage.setItem(RUN, JSON.stringify({ v: 1, done: st.done })); } catch (e) { /* storage blocked */ } };
  const clearRun = () => { try { localStorage.removeItem(RUN); } catch (e) { /* ignore */ } };
  const st = { done: l.tasks.map((t, k) => !!load()?.[k]), shown: new Set(), complete: false };
  root.innerHTML = `<div class="wrap"><div class="case lx-lesson mk-lesson en-lesson" data-track="ent">
    <aside class="ticket">
      <a class="tk-back" href="#entrepreneur">← All lessons</a>
      <div class="tk-id"><span>Lesson ${l.no}</span><span>${esc(md.name)}</span><span>~${l.mins} min</span>${done().has(l.id) ? '<span class="lx-badge">Completed</span>' : ''}</div>
      <h1 class="tk-title">${esc(l.title)}</h1>
      <div class="tk-body">${l.intro.map(p => `<p>${p}</p>`).join('')}</div>
      <div class="g-cmds lx-keys ph-keys"><table><caption>In this lesson</caption><tbody>${l.keys.map(([c, t]) => `<tr><td>${esc(c)}</td><td>${esc(t)}</td></tr>`).join('')}</tbody></table></div>
      <h2 class="tk-h">Your turn <span id="en-count"></span></h2>
      <button type="button" class="btn sm lx-jump" data-jump>Go to the tool ↓</button>
      <ol class="tk-obj lx-tasks" id="en-tasks"></ol>
      <p class="tk-how">Each task is checked when you press <b>${esc(l.action)}</b>. Stuck? <b>Show me</b> gives the answer.</p>
      <section class="tk-learned" id="en-done" hidden><h2 class="tk-h">Lesson complete</h2><ul class="lx-recap">${l.recap.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
        ${next ? `<a class="btn" href="#entrepreneur-${next.id}">Next: ${next.no} ${esc(next.title)} →</a>` : `<a class="btn" href="#cert-entre">You finished the course · get your certificate</a>`}</section>
      <nav class="lx-pn" aria-label="Lessons">${prev ? `<a href="#entrepreneur-${prev.id}"><small>Previous</small>${prev.no} ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="nx" href="#entrepreneur-${next.id}"><small>Next</small>${next.no} ${esc(next.title)}</a>` : ''}</nav>
      <div class="tk-actions"><button type="button" class="btn ghost sm" id="en-reset">Reset the tool</button></div>
    </aside>
    <section class="mk-wrap" aria-label="Business tool" id="en-tool"></section>
  </div></div>`;
  const list = root.querySelector('#en-tasks');
  let tool = null;
  const render = () => {
    list.innerHTML = l.tasks.map((t, k) => { const ok = st.done[k]; const help = ok ? '' : st.shown.has(k) ? `<span class="lx-ans ph-ans">${esc(t.how)}</span>` : `<button type="button" class="lx-show" data-show="${k}">Show me</button>`; return `<li class="${ok ? 'done' : ''}"><span class="tk-box" aria-hidden="true"></span><span>${t.text}${help}</span><span class="vh">${ok ? '(done)' : '(to do)'}</span></li>`; }).join('');
    const n = st.done.filter(Boolean).length; root.querySelector('#en-count').textContent = `${n}/${l.tasks.length}`;
    tool?.setState(n === l.tasks.length ? 'complete' : `${n}/${l.tasks.length} done`);
    if (n === l.tasks.length && !st.complete) finish();
  };
  const finish = () => {
    st.complete = true; root.querySelector('#en-done').hidden = false; clearRun();
    if (!done().has(l.id)) {
      OpsEntre.add(l.id); emit(l.id);
      const ls = LESSONS.filter(x => x.mod === l.mod);
      if (ls.every(x => done().has(x.id))) window.OpsShell?.toast(`Module ${l.modIndex + 1} complete · ${md.name}`, next ? `${LESSONS.filter(x => done().has(x.id)).length} of ${LESSONS.length} lessons done.` : 'You finished every entrepreneurship lesson.', { tag: 'DONE', link: ['#entrepreneur', 'See the course'], ms: 8000 });
    }
    setTimeout(() => { const t = root.querySelector('.ticket'), d = root.querySelector('#en-done'); if (t && d && t.scrollHeight > t.clientHeight + 4) t.scrollTo({ top: d.offsetTop - t.offsetTop - 12, behavior: 'smooth' }); }, 60);
  };
  const onRun = r => { let changed = false; l.tasks.forEach((t, k) => { if (!st.done[k]) { try { if (t.check(r)) { st.done[k] = true; changed = true; } } catch (e) { console.error(e); } } }); if (changed) { save(); render(); } };
  tool = new Tool(root.querySelector('#en-tool'), l, onRun);
  render();
  list.addEventListener('click', e => { const s = e.target.closest('[data-show]'); if (s) { st.shown.add(+s.dataset.show); render(); } });
  root.querySelector('#en-reset').addEventListener('click', () => tool.reset());
  root.querySelector('[data-jump]').addEventListener('click', () => { root.querySelector('.mk-wrap').scrollIntoView({ block: 'start' }); tool.focus(); });
}

// ── Home page banner ────────────────────────────────────────────────────────
function promo(el) {
  if (!el) return;
  const n = LESSONS.filter(l => done().has(l.id)).length, next = nextUp();
  el.innerHTML = `<a class="lx-promo" data-track="ent" href="#entrepreneur${next && n ? '-' + next.id : ''}">
    <div class="lx-pt"><div><h2>${n ? (next ? 'Keep learning entrepreneurship' : 'Entrepreneurship course complete') : 'New: learn entrepreneurship'}</h2>
      <p>${n ? (next ? `${n} of ${LESSONS.length} lessons done. Next: <b>${next.no} ${esc(next.title)}</b>.` : `All ${LESSONS.length} lessons done. The quick reference is always there.`) : `${LESSONS.length} lessons taking a small business from idea to funding: customers, pricing, break-even, cash flow, testing and pitching.`}</p></div></div>
    <div class="lx-pm"><span class="lx-bar" aria-hidden="true">${MODULES.map(md => { const ls = LESSONS.filter(l => l.mod === md.id); return `<span><i style="width:${ls.filter(l => done().has(l.id)).length / ls.length * 100}%"></i></span>`; }).join('')}</span><span class="btn">${n ? (next ? 'Continue' : 'Open the course') : 'Start lesson 1'}</span></div>
  </a>`;
}

function render(root, id) {
  const l = id && LESSONS.find(x => x.id === id);
  if (l) openLesson(l, root); else renderCourse(root);
  return l ? `${l.title} · Learn Entrepreneurship` : 'Learn Entrepreneurship';
}
window.OpsEntreCourse = { render, promo, LESSONS, MODULES, count: () => LESSONS.filter(l => done().has(l.id)).length, Tool };
})();
