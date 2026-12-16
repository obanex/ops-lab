// Ops Lab · Learn Project Management: the project tools, the course page (#projects) and the lesson screen
// (#projects-ID). Each lesson opens one tool on the Riverside shop project; press its button and the tasks are checked.
(() => {
const D = OpsPMData;
const { MODULES, LESSONS, REF } = D;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tick = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const gantt = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4v16h16"/><rect x="7" y="6" width="7" height="3" rx="1"/><rect x="10" y="11" width="8" height="3" rx="1"/><rect x="8" y="16" width="5" height="2.5" rx="1"/></svg>';
const done = () => OpsPM.get();
const emit = (id, source = 'local') => window.dispatchEvent(new CustomEvent('ops-pm', { detail: { source, id } }));
const nextUp = () => LESSONS.find(l => !done().has(l.id)) || null;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const clone = o => JSON.parse(JSON.stringify(o));
const getPath = (o, p) => p.split('.').reduce((x, k) => x?.[k], o);
const setPath = (o, p, v) => { const ks = p.split('.'), last = ks.pop(); ks.reduce((x, k) => (x[k] ??= {}), o)[last] = v; };
const seg = (path, items, cur, label) => `<div class="mk-seg" role="radiogroup" aria-label="${esc(label)}">${items.map(([v, t]) => `<button type="button" role="radio" data-set="${path}" data-v="${esc(v)}" aria-checked="${String(cur) === String(v)}">${esc(t)}</button>`).join('')}</div>`;
const opt = (path, v, html, cur) => `<button type="button" class="en-opt" role="radio" data-set="${path}" data-v="${esc(v)}" aria-checked="${String(cur) === String(v)}">${html}</button>`;
const quizHTML = (L, s) => !L.quiz ? '' : `<div class="mk-quiz">${L.quiz.map(q => `<label class="mk-q"><span>${esc(q.label)}</span><span class="mk-in">${q.pre ? `<i>${q.pre}</i>` : ''}<input type="text" inputmode="decimal" autocomplete="off" data-k="ans.${q.id}" value="${esc(s.ans?.[q.id] ?? '')}">${q.unit ? `<i>${esc(q.unit)}</i>` : ''}</span></label>`).join('')}</div>`;
const tableHTML = t => `<div class="mk-scroll"><table class="mk-table en-table"><thead><tr>${t.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const choiceHTML = (L, s) => L.choice ? `<div class="mk-field"><span class="mk-lab">${esc(L.choice.label)}</span><div class="en-opts" role="radiogroup" aria-label="${esc(L.choice.label)}">${L.choice.options.map(([v, t]) => opt('choice', v, esc(t), s.choice)).join('')}</div></div>` : '';

// ── The tools ───────────────────────────────────────────────────────────────
const TOOLS = {
  assign: {
    title: L => ({ scope: 'Project charter · Riverside shop', stakeholders: 'Stakeholder map', risks: 'Risk register' })[L.id],
    body: (L, s) => `${L.choice ? choiceHTML(L, s) : ''}${L.grid ? '<div class="pm-grid" data-grid aria-hidden="true"></div>' : ''}
      <ol class="ld-rows">${L.rows.map(([id, name, desc]) => `<li><div class="ld-rt"><b>${esc(name)}</b>${desc ? `<span>${L.risk ? desc : esc(desc)}</span>` : ''}</div>${seg(`map.${id}`, L.choices, s.map?.[id], name)}</li>`).join('')}</ol>`,
    live(host, L, s) {
      if (!L.grid) return;
      $('[data-grid]', host).innerHTML = `<span class="ax y">Power ↑</span><span class="ax x">Interest →</span>${[['satisfied', 'Keep satisfied'], ['close', 'Manage closely'], ['monitor', 'Monitor'], ['informed', 'Keep informed']].map(([q, n]) => `<div class="q q-${q}"><b>${n}</b>${D.STAKE.filter(x => s.map?.[x[0]] === q).map(x => `<i>${esc(x[1])}</i>`).join('')}</div>`).join('')}`;
    },
    log: (r, L) => [[`${Object.keys(r.map).length} of ${L.rows.length} sorted`], ...(L.choice ? [[r.choice ? 'Objective chosen' : 'No objective yet']] : [])],
  },

  calc: {
    title: L => ({ estimate: 'Estimates · riskiest tasks', budget: 'Budget sheet · Riverside shop', earned: 'Progress report · week 4 of 8', change: 'Change request · juice bar' })[L.id],
    body: (L, s) => `${L.facts ? `<dl class="mk-facts">${L.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}${L.table ? tableHTML(L.table) : ''}<h3 class="mk-h">Your answers</h3>${quizHTML(L, s)}${choiceHTML(L, s)}`,
    live() {},
    log: (r, L) => [[`${Object.values(r.ans).filter(v => String(v).trim()).length} of ${(L.quiz || []).length} answered${L.choice ? r.choice ? ' · choice made' : ' · no choice yet' : ''}`]],
  },

  compose: {
    title: () => 'Status report · to the owners',
    body: (L, s) => `<div class="ld-parts">${L.parts.map(([k, name, opts], i) => `<section><h3><span>${i + 1}</span>${esc(name)}</h3><div class="en-opts" role="radiogroup" aria-label="${esc(name)}">${opts.map(([v, t]) => opt(k, v, esc(t), s[k])).join('')}</div></section>`).join('')}</div>
      <div class="en-script pm-report"><h3 class="mk-h">This week’s report</h3><div data-out></div></div>`,
    live(host, L, s) {
      const pick = k => L.parts.find(p => p[0] === k)[2].find(o => o[0] === s[k]);
      const st = pick('status');
      $('[data-out]', host).innerHTML = `<p class="pm-rag ${st ? 'r-' + st[0] : ''}"><i></i>${esc(st?.[1] || 'Choose a status…')}</p><p>${esc(pick('summary')?.[1] || '')}</p><p><b>${esc(pick('ask')?.[1] || '')}</b></p>`;
    },
    log: (r, L) => [[`${r.scores.filter(v => v != null).length} of ${L.parts.length} parts chosen`], [`${r.scores.filter(v => v === 1).length} strong`, r.scores.every(v => v === 1) ? 'ok' : '']],
  },

  cpm: {
    title: () => 'Project plan · weeks to opening',
    body: (L, s) => `<div class="pm-gantt" data-gantt></div>
      <div class="pm-two"><fieldset class="mk-field"><legend class="mk-lab">Tick the critical tasks</legend><div class="pm-crit">${D.TASKS.map(([id, n]) => `<label class="mk-check"><input type="checkbox" data-k="crit.${id}"${s.crit?.[id] ? ' checked' : ''}><span><b>${id}</b> ${esc(n)}</span></label>`).join('')}</div></fieldset>
      <div class="pm-side"><label class="mk-q"><span>Project length</span><span class="mk-in"><input type="text" inputmode="numeric" data-k="ans.length" value="${esc(s.ans?.length ?? '')}" autocomplete="off"><i>weeks</i></span></label>
        <fieldset class="mk-field"><legend class="mk-lab">Speed-ups you could buy</legend>${D.SPEEDUPS.map(([id, t, cost]) => `<label class="mk-check"><input type="checkbox" data-k="speed.${id}"${s.speed?.[id] ? ' checked' : ''}><span>${esc(t)} <small>$${cost.toLocaleString('en-US')}</small></span></label>`).join('')}</fieldset>
        <p class="mk-note" data-cost></p></div></div>`,
    live(host, L, s) {
      const r = D.cpm(s), W = Math.max(r.end, 7);
      $('[data-gantt]', host).innerHTML = `<div class="pm-weeks" aria-hidden="true"><span></span>${Array.from({ length: W }, (_, i) => `<span>W${i + 1}</span>`).join('')}</div>${D.TASKS.map(([id, n, , dep]) => `<div class="pm-row"><span class="pm-name"><b>${id}</b> ${esc(n)}${dep.length ? `<small>after ${dep.join(', ')}</small>` : ''}</span><span class="pm-track" style="--w:${W}"><i style="left:${r.es[id] / W * 100}%;width:${r.dur[id] / W * 100}%" title="${r.dur[id]} weeks"></i></span></div>`).join('')}<p class="pm-end">Opening: end of week ${r.end}</p>`;
      $('[data-cost]', host).textContent = r.cost ? `Speed-ups cost $${r.cost.toLocaleString('en-US')}` : 'No speed-ups bought.';
    },
    log: r => [[`Plan: ${r.end} weeks${r.speeds.length ? ` · ${r.speeds.length} speed-up${r.speeds.length > 1 ? 's' : ''} ($${r.cost.toLocaleString('en-US')})` : ''}`], [r.length ? `Your answer: ${r.length} weeks` : 'No length entered'], [`${r.picked.length} task${r.picked.length === 1 ? '' : 's'} ticked as critical`]],
  },

  kanban: {
    title: () => 'Kanban board · fit-out team',
    body: () => '<div class="pm-board" data-board></div>',
    live(host, L, s) {
      const k = D.kanban(s);
      $('[data-board]', host).innerHTML = D.COLS.map(([c, n], ci) => { const cards = D.CARDS.filter(([id]) => s.at[id] === c); const over = c === 'doing' && cards.length > D.WIP; return `<section class="pm-col${over ? ' over' : ''}" aria-label="${n}"><h3>${n} <span>${cards.length}${c === 'doing' ? ` / ${D.WIP}` : ''}</span></h3>${over ? '<p class="pm-warn">Over the WIP limit</p>' : ''}<ul>${cards.map(([id, t, note]) => `<li class="${note.startsWith('Urgent') ? 'urgent' : ''}"><b>${esc(t)}</b>${note ? `<small>${esc(note)}</small>` : ''}<span class="pm-mv"><button type="button" data-move="${id}" data-d="-1" aria-label="Move ${esc(t)} left"${ci ? '' : ' disabled'}>←</button><button type="button" data-move="${id}" data-d="1" aria-label="Move ${esc(t)} right"${ci < 2 ? '' : ' disabled'}>→</button></span></li>`).join('')}</ul></section>`; }).join('');
    },
    click(b, s) {
      if (!b.dataset.move) return false;
      const id = b.dataset.move, i = D.COLS.findIndex(c => c[0] === s.at[id]), j = Math.max(0, Math.min(2, i + +b.dataset.d));
      s.at = { ...s.at, [id]: D.COLS[j][0] }; return true;
    },
    log: r => [[`Doing ${r.doing.length} / ${D.WIP}`, r.doing.length > D.WIP ? 'bad' : 'ok'], [`Done ${r.done.length} · To do ${r.todo.length}`]],
  },
};

// ── The tool panel ──────────────────────────────────────────────────────────
function Tool(host, L, onRun) {
  const T = TOOLS[L.tool];
  let s = clone(L.start), runs = 0;
  host.innerHTML = `<div class="mk pm" data-tool="${L.tool}">
    <div class="con-bar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="con-title">${esc(T.title(L))}</span><span class="con-state" data-state>ready</span></div>
    <div class="mk-body" data-body></div>
    <div class="mk-go"><button type="button" class="btn mk-run" data-run>${esc(L.action)}</button></div>
    <ol class="mk-log" data-log aria-label="Results" aria-live="polite"><li class="mk-empty">Results appear here.</li></ol></div>`;
  const body = $('[data-body]', host), log = $('[data-log]', host);
  const live = () => { $$('[data-set]', body).forEach(b => b.setAttribute('aria-checked', String(String(getPath(s, b.dataset.set)) === b.dataset.v))); T.live(body, L, s); };
  const draw = () => { body.innerHTML = T.body(L, s); live(); };
  function run() {
    const r = D.run(L.tool, s, L); runs++;
    const met = L.tasks.map((t, k) => { try { return t.check(r) ? k + 1 : 0; } catch (e) { return 0; } }).filter(Boolean);
    const li = document.createElement('li');
    li.innerHTML = `<b>Check ${runs}</b>${T.log(r, L).map(([t, c]) => `<span class="${c || ''}">${esc(t)}</span>`).join('')}<span class="${met.length ? 'ok' : 'dim'}">${met.length ? `Meets task${met.length > 1 ? 's' : ''} ${met.join(', ')}` : 'Meets none of the tasks yet'}</span>`;
    $('.mk-empty', log)?.remove(); log.prepend(li); while (log.children.length > 6) log.lastElementChild.remove();
    onRun(r);
  }
  body.addEventListener('input', e => { const el = e.target, k = el.dataset.k; if (!k || el.type === 'checkbox') return; setPath(s, k, el.value); });
  body.addEventListener('change', e => { const el = e.target, k = el.dataset.k; if (!k || el.type !== 'checkbox') return; setPath(s, k, el.checked); live(); });
  body.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (T.click?.(b, s)) { const sel = `[data-move="${b.dataset.move}"][data-d="${b.dataset.d}"]`; live(); ($(sel, body) && !$(sel, body).disabled ? $(sel, body) : $(`[data-move="${b.dataset.move}"]:not([disabled])`, body))?.focus({ preventScroll: true }); return; }
    if (b.dataset.set) { setPath(s, b.dataset.set, b.dataset.v); live(); }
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
  this.focus = () => $('button, input', body)?.focus({ preventScroll: true });
  host.tool = this;
  draw();
}

// ── Course page ─────────────────────────────────────────────────────────────
function renderCourse(root) {
  const d = done(), n = LESSONS.filter(l => d.has(l.id)).length, next = nextUp(), cert = OpsCerts.get().pm;
  const go = next ? `<a class="btn${cert ? ' ghost' : ''}" href="#projects-${next.id}">${n ? `Continue: ${next.no} ${esc(next.title)}` : 'Start lesson 1.1'}</a>` : `<a class="btn ghost" href="#projects-${LESSONS[0].id}">Start again</a>`;
  root.innerHTML = `<div class="lx pm-course" data-track="pm">
    <div class="thead lx-head"><div class="wrap">
      <div class="thead-row"><span class="hb-ico t-ico">${gantt}</span>
        <div class="t-text"><p class="pg-eye">Business · Course</p><h1>Learn Project Management</h1><p>Run a real-feeling project from start to finish: opening a new shop by 1 March on a $60,000 budget. ${LESSONS.length} lessons in working tools: scope, stakeholders, estimates, the critical path, budgets, risks, Kanban, earned value, status reports and change control.</p></div>
        <dl class="t-stats"><div><dt>lessons done</dt><dd>${n}/${LESSONS.length}</dd></div><div><dt>modules</dt><dd>${MODULES.length}</dd></div><div><dt>minutes in all</dt><dd>${LESSONS.reduce((x, l) => x + l.mins, 0)}</dd></div></dl></div>
      <div class="lx-sum">
        <div class="lx-prog"><div class="lx-bar" aria-hidden="true">${MODULES.map(md => { const ls = LESSONS.filter(l => l.mod === md.id); return `<span><i style="width:${ls.filter(l => d.has(l.id)).length / ls.length * 100}%"></i></span>`; }).join('')}</div>
          <p><b>${n} of ${LESSONS.length}</b> lessons done${n === LESSONS.length ? ' · course complete' : ''}</p></div>
        <div class="lx-go">${cert ? '<a class="btn" href="#cert-pm">Your certificate</a>' : ''}${go}<button type="button" class="btn ghost" data-ref>Quick reference</button></div>
      </div>
    </div></div>
    <div class="wrap lx-body">
      <ol class="lx-mods">${MODULES.map((md, i) => {
        const ls = LESSONS.filter(l => l.mod === md.id), k = ls.filter(l => d.has(l.id)).length;
        return `<li class="lx-mod${k === ls.length ? ' full' : ''}"><header><span class="lx-mn">${String(i + 1).padStart(2, '0')}</span><div><h2>${esc(md.name)}</h2><p>${esc(md.blurb)}</p></div><span class="lx-mc">${k}/${ls.length}</span></header>
          <ol class="lx-ls">${ls.map(l => { const ok = d.has(l.id), isNext = next && l.id === next.id; return `<li><a href="#projects-${l.id}" class="${ok ? 'ok' : ''}${isNext ? ' next' : ''}"><span class="no">${l.no}</span><b>${esc(l.title)}</b><span class="min">${l.mins} min</span><span class="st">${ok ? tick + '<span class="vh">done</span>' : isNext ? 'Next' : ''}</span></a></li>`; }).join('')}</ol></li>`;
      }).join('')}</ol>
      <section class="lx-cheat" id="pm-ref" aria-labelledby="pm-ref-h">
        <div class="tpanel-intro"><h2 id="pm-ref-h">Quick reference</h2><p>The formulas and habits from the course.</p></div>
        <div class="lx-cheat-grid">${REF.map(([h, rows]) => `<div class="g-cmds"><table><caption>${esc(h)}</caption><tbody>${rows.map(([c, t]) => `<tr><td>${esc(c)}</td><td>${esc(t)}</td></tr>`).join('')}</tbody></table></div>`).join('')}</div>
      </section>
      <section class="lx-after">
        <div><p class="kick">After the course</p><h2>Run a small project for real</h2><p>Pick something with a deadline (an event, a move, a launch) and write its objective, scope and risks on one page, then track it on a simple Kanban board. Also in Business: <a href="#leadership">Learn Business Leadership</a> and <a href="#entrepreneur">Learn Entrepreneurship</a>. Finish all ${LESSONS.length} lessons to earn your Project Management certificate.</p></div>
        <div class="lx-after-go"><a class="btn" href="#cert-pm">Project Management certificate</a><a class="btn ghost" href="#certificates">All certificates</a></div>
      </section>
    </div></div>`;
  root.querySelector('[data-ref]').addEventListener('click', () => $('#pm-ref').scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }));
}

// ── Lesson ──────────────────────────────────────────────────────────────────
function openLesson(l, root) {
  const i = LESSONS.indexOf(l), prev = LESSONS[i - 1], next = LESSONS[i + 1], md = MODULES[l.modIndex];
  const RUN = 'ops-run:pm-' + l.id;
  const load = () => { try { const v = JSON.parse(localStorage.getItem(RUN)); return v && v.v === 1 && Array.isArray(v.done) ? v.done : null; } catch (e) { return null; } };
  const save = () => { try { localStorage.setItem(RUN, JSON.stringify({ v: 1, done: st.done })); } catch (e) { /* storage blocked */ } };
  const clearRun = () => { try { localStorage.removeItem(RUN); } catch (e) { /* ignore */ } };
  const st = { done: l.tasks.map((t, k) => !!load()?.[k]), shown: new Set(), complete: false };
  root.innerHTML = `<div class="wrap"><div class="case lx-lesson mk-lesson pm-lesson" data-track="pm">
    <aside class="ticket">
      <a class="tk-back" href="#projects">← All lessons</a>
      <div class="tk-id"><span>Lesson ${l.no}</span><span>${esc(md.name)}</span><span>~${l.mins} min</span>${done().has(l.id) ? '<span class="lx-badge">Completed</span>' : ''}</div>
      <h1 class="tk-title">${esc(l.title)}</h1>
      <div class="tk-body">${l.intro.map(p => `<p>${p}</p>`).join('')}</div>
      <div class="g-cmds lx-keys ph-keys"><table><caption>In this lesson</caption><tbody>${l.keys.map(([c, t]) => `<tr><td>${esc(c)}</td><td>${esc(t)}</td></tr>`).join('')}</tbody></table></div>
      <h2 class="tk-h">Your turn <span id="pm-count"></span></h2>
      <button type="button" class="btn sm lx-jump" data-jump>Go to the tool ↓</button>
      <ol class="tk-obj lx-tasks" id="pm-tasks"></ol>
      <p class="tk-how">Each task is checked when you press <b>${esc(l.action)}</b>. Stuck? <b>Show me</b> gives the answer.</p>
      <section class="tk-learned" id="pm-done" hidden><h2 class="tk-h">Lesson complete</h2><ul class="lx-recap">${l.recap.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
        ${next ? `<a class="btn" href="#projects-${next.id}">Next: ${next.no} ${esc(next.title)} →</a>` : `<a class="btn" href="#cert-pm">You finished the course · get your certificate</a>`}</section>
      <nav class="lx-pn" aria-label="Lessons">${prev ? `<a href="#projects-${prev.id}"><small>Previous</small>${prev.no} ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="nx" href="#projects-${next.id}"><small>Next</small>${next.no} ${esc(next.title)}</a>` : ''}</nav>
      <div class="tk-actions"><button type="button" class="btn ghost sm" id="pm-reset">Reset the tool</button></div>
    </aside>
    <section class="mk-wrap" aria-label="Project tool" id="pm-tool"></section>
  </div></div>`;
  const list = root.querySelector('#pm-tasks');
  let tool = null;
  const render = () => {
    list.innerHTML = l.tasks.map((t, k) => { const ok = st.done[k]; const help = ok ? '' : st.shown.has(k) ? `<span class="lx-ans ph-ans">${esc(t.how)}</span>` : `<button type="button" class="lx-show" data-show="${k}">Show me</button>`; return `<li class="${ok ? 'done' : ''}"><span class="tk-box" aria-hidden="true"></span><span>${t.text}${help}</span><span class="vh">${ok ? '(done)' : '(to do)'}</span></li>`; }).join('');
    const n = st.done.filter(Boolean).length; root.querySelector('#pm-count').textContent = `${n}/${l.tasks.length}`;
    tool?.setState(n === l.tasks.length ? 'complete' : `${n}/${l.tasks.length} done`);
    if (n === l.tasks.length && !st.complete) finish();
  };
  const finish = () => {
    st.complete = true; root.querySelector('#pm-done').hidden = false; clearRun();
    if (!done().has(l.id)) {
      OpsPM.add(l.id); emit(l.id);
      const ls = LESSONS.filter(x => x.mod === l.mod);
      if (ls.every(x => done().has(x.id))) window.OpsShell?.toast(`Module ${l.modIndex + 1} complete · ${md.name}`, next ? `${LESSONS.filter(x => done().has(x.id)).length} of ${LESSONS.length} lessons done.` : 'You finished every project management lesson.', { tag: 'DONE', link: ['#projects', 'See the course'], ms: 8000 });
    }
    setTimeout(() => { const t = root.querySelector('.ticket'), d = root.querySelector('#pm-done'); if (t && d && t.scrollHeight > t.clientHeight + 4) t.scrollTo({ top: d.offsetTop - t.offsetTop - 12, behavior: 'smooth' }); }, 60);
  };
  const onRun = r => { let changed = false; l.tasks.forEach((t, k) => { if (!st.done[k]) { try { if (t.check(r)) { st.done[k] = true; changed = true; } } catch (e) { console.error(e); } } }); if (changed) { save(); render(); } };
  tool = new Tool(root.querySelector('#pm-tool'), l, onRun);
  render();
  list.addEventListener('click', e => { const s = e.target.closest('[data-show]'); if (s) { st.shown.add(+s.dataset.show); render(); } });
  root.querySelector('#pm-reset').addEventListener('click', () => tool.reset());
  root.querySelector('[data-jump]').addEventListener('click', () => { root.querySelector('.mk-wrap').scrollIntoView({ block: 'start' }); tool.focus(); });
}

// ── Home page banner ────────────────────────────────────────────────────────
function promo(el) {
  if (!el) return;
  const n = LESSONS.filter(l => done().has(l.id)).length, next = nextUp();
  el.innerHTML = `<a class="lx-promo" data-track="pm" href="#projects${next && n ? '-' + next.id : ''}">
    <div class="lx-pt"><div><h2>${n ? (next ? 'Keep learning project management' : 'Project management course complete') : 'New: learn project management'}</h2>
      <p>${n ? (next ? `${n} of ${LESSONS.length} lessons done. Next: <b>${next.no} ${esc(next.title)}</b>.` : `All ${LESSONS.length} lessons done. The quick reference is always there.`) : `${LESSONS.length} lessons opening a new shop on time and on budget: scope, the critical path, risks, Kanban, earned value and change control.`}</p></div></div>
    <div class="lx-pm"><span class="lx-bar" aria-hidden="true">${MODULES.map(md => { const ls = LESSONS.filter(l => l.mod === md.id); return `<span><i style="width:${ls.filter(l => done().has(l.id)).length / ls.length * 100}%"></i></span>`; }).join('')}</span><span class="btn">${n ? (next ? 'Continue' : 'Open the course') : 'Start lesson 1'}</span></div>
  </a>`;
}

function render(root, id) {
  const l = id && LESSONS.find(x => x.id === id);
  if (l) openLesson(l, root); else renderCourse(root);
  return l ? `${l.title} · Learn Project Management` : 'Learn Project Management';
}
window.OpsPMCourse = { render, promo, LESSONS, MODULES, count: () => LESSONS.filter(l => done().has(l.id)).length, Tool };
})();
