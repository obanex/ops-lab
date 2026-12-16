// Ops Lab · Learn Business Leadership: the leadership tools, the course page (#leadership) and the lesson screen
// (#leadership-ID). Each lesson opens one tool; press its button and the lesson's tasks are checked.
(() => {
const D = OpsLeadData;
const { MODULES, LESSONS, REF } = D;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tick = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const flag = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="3"/><path d="M3 20c.8-3.6 3.2-5.5 6-5.5s5.2 1.9 6 5.5"/><path d="M16 4v8M16 4h5l-1.5 2L21 8h-5"/></svg>';
const done = () => OpsLead.get();
const emit = (id, source = 'local') => window.dispatchEvent(new CustomEvent('ops-lead', { detail: { source, id } }));
const nextUp = () => LESSONS.find(l => !done().has(l.id)) || null;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const clone = o => JSON.parse(JSON.stringify(o));
const getPath = (o, p) => p.split('.').reduce((x, k) => x?.[k], o);
const setPath = (o, p, v) => { const ks = p.split('.'), last = ks.pop(); ks.reduce((x, k) => (x[k] ??= {}), o)[last] = v; };
const seg = (path, items, cur, label) => `<div class="mk-seg" role="radiogroup" aria-label="${esc(label)}">${items.map(([v, t]) => `<button type="button" role="radio" data-set="${path}" data-v="${esc(v)}" aria-checked="${String(cur) === String(v)}">${esc(t)}</button>`).join('')}</div>`;
const opt = (path, v, html, cur) => `<button type="button" class="en-opt" role="radio" data-set="${path}" data-v="${esc(v)}" aria-checked="${String(cur) === String(v)}">${html}</button>`;

// ── The tools ───────────────────────────────────────────────────────────────
const TOOLS = {
  assign: {
    title: L => L.load ? 'Delegation planner · this week' : L.id === 'styles' ? 'Team planner · your four people' : 'Monday’s list',
    body: (L, s) => `${L.load ? '<div class="ld-cap" data-cap></div>' : ''}<ol class="ld-rows">${L.rows.map(([id, name, desc]) => `<li><div class="ld-rt"><b>${esc(name)}</b>${desc ? `<span>${esc(desc)}</span>` : ''}</div>${seg(`map.${id}`, L.choices, s.map?.[id], name)}</li>`).join('')}</ol>`,
    live(host, L, s) {
      if (!L.load) return;
      const r = D.load(s);
      $('[data-cap]', host).innerHTML = D.PEOPLE.map(([p, n, cap]) => `<div class="${r.hours[p] > cap ? 'over' : ''}"><span><b>${n}</b><small>${esc(D.PEOPLE_NOTES[p])}</small></span><span class="mk-tbar"><i style="width:${Math.min(100, r.hours[p] / cap * 100)}%"></i></span><em>${r.hours[p]} of ${cap} h</em></div>`).join('');
    },
    log: (r, L) => L.load ? [[`${Object.keys(r.map).length} of ${D.TASKS.length} tasks given out`], [r.over.length ? `Over capacity: ${r.over.map(D.who).join(', ')}` : 'Nobody over capacity', r.over.length ? 'bad' : 'ok']] : [[`${Object.keys(r.map).length} of ${L.rows.length} chosen`]],
  },

  compose: {
    title: L => L.id === 'okrs' ? 'Goal setter · next quarter' : 'Feedback builder · talking to Dev',
    body: (L, s) => `<div class="ld-parts">${L.parts.map(([k, name, opts], i) => `<section><h3><span>${i + 1}</span>${esc(name)}</h3><div class="en-opts" role="radiogroup" aria-label="${esc(name)}">${opts.map(([v, t]) => opt(k, v, esc(t), s[k])).join('')}</div></section>`).join('')}</div>
      <div class="en-script"><h3 class="mk-h">${L.id === 'okrs' ? 'Your OKR' : 'What you’ll say'}</h3><div data-out></div></div>`,
    live(host, L, s) {
      const text = k => L.parts.find(p => p[0] === k)[2].find(o => o[0] === s[k])?.[1];
      $('[data-out]', host).innerHTML = L.id === 'okrs'
        ? `<p class="ld-o">${esc(text('objective') || 'Choose an objective…')}</p><ol class="ld-krs">${['kr1', 'kr2', 'kr3'].map(k => `<li>${esc(text(k) || '…')}</li>`).join('')}</ol>`
        : `<p class="ld-say">${esc(L.parts.map(([k]) => text(k)).filter(Boolean).join(' ') || 'Choose one option for each part.')}</p>`;
    },
    log: (r, L) => [[`${r.scores.filter(v => v != null).length} of ${L.parts.length} parts chosen`], [`${r.scores.filter(v => v === 1).length} strong`, r.scores.every(v => v === 1) ? 'ok' : '']],
  },

  talk: {
    title: () => 'One-to-one · Dev',
    body: () => `<div class="ld-chat" data-chat aria-live="polite"></div><div data-replies></div><button type="button" class="btn ghost sm ld-restart" data-restart>Start the conversation again</button>`,
    live(host, L, s) {
      const r = D.talk(s), lines = [];
      D.TALK.forEach((t, i) => { if (i <= s.turns.length) lines.push(['dev', t.dev]); const mine = t.opts.find(o => o[0] === s.turns[i]); if (mine) lines.push(['you', mine[1]]); });
      const finished = s.turns.length === D.TALK.length;
      if (finished) lines.push(['dev', r.rootFound ? D.ROOT : 'Look, it’s fine. Can we just get on with it?']);
      const act = D.ACTIONS.find(a => a[0] === s.action);
      if (act) { lines.push(['you', act[1]]); lines.push(['dev', s.action === 'ask' ? (r.rootFound ? 'Could I swap two closing shifts a week for mornings with Chloe for a month? I’d pick it up fast.' : 'Nothing, really.') : s.action === 'tell' ? 'Oh. OK, I suppose.' : 'Right.']); }
      $('[data-chat]', host).innerHTML = lines.map(([w, t]) => `<p class="ld-msg ${w}"><b>${w === 'dev' ? 'Dev' : 'You'}</b>${esc(t)}</p>`).join('') + `<p class="ld-trust">Trust <span>${'●'.repeat(Math.max(0, r.trust))}${'○'.repeat(Math.max(0, 3 - Math.max(0, r.trust)))}</span></p>`;
      const el = $('[data-replies]', host);
      if (!finished) el.innerHTML = `<p class="mk-lab">Your reply</p><div class="en-opts">${D.TALK[s.turns.length].opts.map(([id, t]) => `<button type="button" class="en-opt" data-say="${id}">${esc(t)}</button>`).join('')}</div>`;
      else if (!s.action) el.innerHTML = `<p class="mk-lab">How do you close?</p><div class="en-opts">${D.ACTIONS.map(([id, t]) => `<button type="button" class="en-opt" data-set="action" data-v="${id}">${esc(t)}</button>`).join('')}</div>`;
      else el.innerHTML = '';
    },
    click(b, s) {
      if (b.dataset.say) { s.turns = [...s.turns, b.dataset.say]; return true; }
      if ('restart' in b.dataset) { s.turns = []; s.action = ''; return true; }
      return false;
    },
    log: r => [[`Trust ${Math.max(0, r.trust)} of 3`, r.trust >= 3 ? 'ok' : ''], [r.rootFound ? 'Real reason found' : r.turns.length === 3 ? 'Dev closed up' : 'Conversation not finished', r.rootFound ? 'ok' : r.turns.length === 3 ? 'bad' : ''], ...(r.action ? [[`Close: ${D.ACTIONS.find(a => a[0] === r.action)[1]}`]] : [])],
  },

  pick: {
    title: L => L.id === 'hiring' ? 'Interview plan · shop assistant' : 'Meeting planner · weekend rota',
    body: (L, s) => `${L.groups.map(([g, name, items]) => `<fieldset class="mk-field"><legend class="mk-lab">${esc(name)}</legend><div class="${g === 'people' ? 'ld-people' : ''}">${items.map(([id, t]) => `<label class="mk-check"><input type="checkbox" data-k="pick.${id}"${s.pick?.[id] ? ' checked' : ''}><span>${esc(t)}</span></label>`).join('')}</div></fieldset>`).join('')}
      <p class="mk-note ld-sum" data-sum aria-live="polite"></p>
      ${L.table ? `<div class="mk-scroll"><table class="mk-table en-table"><thead><tr>${L.table.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${L.table.rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
      ${L.choice ? `<div class="mk-field"><span class="mk-lab">${esc(L.choice.label)}</span>${seg('choice', L.choice.options, s.choice, L.choice.label)}</div>` : ''}`,
    live(host, L, s) {
      const el = $('[data-sum]', host);
      if (L.id === 'meetings') { const mins = D.MEETING.agenda.filter(a => s.pick?.[a[0]]).reduce((n, a) => n + a[2], 0), ppl = D.MEETING.people.filter(p => s.pick?.[p[0]]).length; el.innerHTML = `<b>${ppl}</b> people · <b>${mins}</b> minutes${mins > 30 ? ' · over 30 minutes' : ''}`; el.classList.toggle('bad', mins > 30); }
      else el.innerHTML = `<b>${D.HIRING.questions.filter(q => s.pick?.[q[0]]).length}</b> questions chosen`;
    },
    log: (r, L) => L.id === 'meetings' ? [[`${D.MEETING.people.filter(p => r.pick[p[0]]).length} people · ${D.MEETING.agenda.filter(a => r.pick[a[0]]).reduce((n, a) => n + a[2], 0)} minutes`], [r.choice ? `Purpose: ${D.MEETING.outcomes.find(o => o[0] === r.choice)[1]}` : 'No purpose set']] : [[`${D.HIRING.questions.filter(q => r.pick[q[0]]).length} questions`], ...(D.HIRING.questions.some(([id, , k]) => k !== 'good' && r.pick[id]) ? [['Includes unfair or irrelevant questions', 'bad']] : []), [r.choice ? D.HIRING.choices.find(c => c[0] === r.choice)[1] : 'No decision yet']],
  },

  sequence: {
    title: () => 'Conflict plan · Ben and Chloe',
    body: () => `<div class="ld-seq"><section><h3 class="mk-h">Your plan</h3><ol class="ld-plan" data-plan></ol></section><section><h3 class="mk-h">Possible steps</h3><ul class="ld-pool" data-pool></ul></section></div>`,
    live(host, L, s) {
      const name = id => D.STEPS.find(x => x[0] === id)[1];
      $('[data-plan]', host).innerHTML = s.order.length ? s.order.map((id, i) => `<li><span>${esc(name(id))}</span><span class="ld-ctl"><button type="button" data-mv="${i}" data-d="-1" aria-label="Move up"${i ? '' : ' disabled'}>↑</button><button type="button" data-mv="${i}" data-d="1" aria-label="Move down"${i < s.order.length - 1 ? '' : ' disabled'}>↓</button><button type="button" data-rm="${i}" aria-label="Remove">×</button></span></li>`).join('') : '<li class="dim">Add steps from the list.</li>';
      $('[data-pool]', host).innerHTML = D.STEPS.filter(([id]) => !s.order.includes(id)).map(([id, t]) => `<li><button type="button" class="en-opt" data-add="${id}"><span class="ld-plus" aria-hidden="true">+</span> ${esc(t)}</button></li>`).join('') || '<li class="dim">All steps are in your plan.</li>';
    },
    click(b, s) {
      if (b.dataset.add) { s.order = [...s.order, b.dataset.add]; return true; }
      if (b.dataset.rm) { s.order = s.order.filter((x, i) => i !== +b.dataset.rm); return true; }
      if (b.dataset.mv) { const i = +b.dataset.mv, j = i + +b.dataset.d, o = [...s.order]; [o[i], o[j]] = [o[j], o[i]]; s.order = o; return true; }
      return false;
    },
    log: r => [[`${r.order.length} steps`], ...(r.order.some(x => !D.GOOD_ORDER.includes(x)) ? [['Includes a step that makes it worse', 'bad']] : [])],
  },

  raci: {
    title: () => 'RACI chart · summer menu launch',
    body: () => `<div class="mk-scroll"><table class="mk-table ld-raci"><thead><tr><th>Task</th>${D.RACI_COLS.map(([, n]) => `<th>${n}</th>`).join('')}</tr></thead><tbody data-grid></tbody></table></div>
      <ul class="mk-chips" data-checks></ul><p class="mk-note">Click a cell to cycle: R → A → C → I → blank.</p>`,
    live(host, L, s) {
      const g = s.grid || {}, r = D.raci(s);
      $('[data-grid]', host).innerHTML = D.RACI_ROWS.map(([rid, t], i) => `<tr class="${r.rows[i].A !== 1 || !r.rows[i].R ? 'warn' : ''}"><th scope="row">${esc(t)}</th>${D.RACI_COLS.map(([cid, n]) => { const v = g[`${rid}.${cid}`] || ''; return `<td><button type="button" class="ld-cell k-${v || 'none'}" data-cell="${rid}.${cid}" aria-label="${esc(t)}, ${n}: ${v ? { R: 'Responsible', A: 'Accountable', C: 'Consulted', I: 'Informed' }[v] : 'none'}">${v || '·'}</button></td>`; }).join('')}</tr>`).join('');
      const chip = ([ok, t]) => `<li class="${ok ? 'ok' : ''}">${ok ? tick : '<i aria-hidden="true"></i>'}${t}<span class="vh">${ok ? ' (passes)' : ' (not yet)'}</span></li>`;
      $('[data-checks]', host).innerHTML = [[r.oneA, 'one A on every task'], [r.someR, 'an R on every task'], [r.youR <= 1 && r.maxR <= 2, 'work shared out']].map(chip).join('');
    },
    click(b, s) {
      if (!b.dataset.cell) return false;
      const k = b.dataset.cell, cur = (s.grid || {})[k] || '', i = D.RACI_KEYS.indexOf(cur), nxt = D.RACI_KEYS[(i + 1) % D.RACI_KEYS.length];
      s.grid = { ...(s.grid || {}) }; if (nxt) s.grid[k] = nxt; else delete s.grid[k]; return true;
    },
    log: r => [[r.oneA ? 'One Accountable per task' : 'Some tasks lack a single A', r.oneA ? 'ok' : 'bad'], [r.someR ? 'Every task has an R' : 'Some tasks have no R', r.someR ? 'ok' : 'bad'], [`You are R on ${r.youR}`]],
  },
};

// ── The tool panel ──────────────────────────────────────────────────────────
function Tool(host, L, onRun) {
  const T = TOOLS[L.tool];
  let s = clone(L.start), runs = 0;
  host.innerHTML = `<div class="mk ld" data-tool="${L.tool}">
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
  body.addEventListener('change', e => { const el = e.target, k = el.dataset.k; if (!k || el.type !== 'checkbox') return; setPath(s, k, el.checked); live(); });
  body.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (T.click?.(b, s)) {
      // Redraw what changed and keep keyboard focus on an equivalent control.
      const key = b.dataset.cell ? `[data-cell="${b.dataset.cell}"]` : null; live();
      (key && $(key, body) || $('[data-say], [data-set="action"], [data-add], [data-plan] button:not([disabled])', body) || $('[data-restart]', body))?.focus({ preventScroll: true });
      return;
    }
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
  const d = done(), n = LESSONS.filter(l => d.has(l.id)).length, next = nextUp(), cert = OpsCerts.get().lead;
  const go = next ? `<a class="btn${cert ? ' ghost' : ''}" href="#leadership-${next.id}">${n ? `Continue: ${next.no} ${esc(next.title)}` : 'Start lesson 1.1'}</a>` : `<a class="btn ghost" href="#leadership-${LESSONS[0].id}">Start again</a>`;
  root.innerHTML = `<div class="lx ld-course" data-track="ldr">
    <div class="thead lx-head"><div class="wrap">
      <div class="thead-row"><span class="hb-ico t-ico">${flag}</span>
        <div class="t-text"><p class="pg-eye">Business · Course</p><h1>Learn Business Leadership</h1><p>Become the manager your team needs. ${LESSONS.length} hands-on lessons leading a real-feeling team of four: adapting your style, priorities, feedback, one-to-ones, meetings, delegation, goals, fair hiring, conflict and clear roles.</p></div>
        <dl class="t-stats"><div><dt>lessons done</dt><dd>${n}/${LESSONS.length}</dd></div><div><dt>modules</dt><dd>${MODULES.length}</dd></div><div><dt>minutes in all</dt><dd>${LESSONS.reduce((x, l) => x + l.mins, 0)}</dd></div></dl></div>
      <div class="lx-sum">
        <div class="lx-prog"><div class="lx-bar" aria-hidden="true">${MODULES.map(md => { const ls = LESSONS.filter(l => l.mod === md.id); return `<span><i style="width:${ls.filter(l => d.has(l.id)).length / ls.length * 100}%"></i></span>`; }).join('')}</div>
          <p><b>${n} of ${LESSONS.length}</b> lessons done${n === LESSONS.length ? ' · course complete' : ''}</p></div>
        <div class="lx-go">${cert ? '<a class="btn" href="#cert-lead">Your certificate</a>' : ''}${go}<button type="button" class="btn ghost" data-ref>Quick reference</button></div>
      </div>
    </div></div>
    <div class="wrap lx-body">
      <ol class="lx-mods">${MODULES.map((md, i) => {
        const ls = LESSONS.filter(l => l.mod === md.id), k = ls.filter(l => d.has(l.id)).length;
        return `<li class="lx-mod${k === ls.length ? ' full' : ''}"><header><span class="lx-mn">${String(i + 1).padStart(2, '0')}</span><div><h2>${esc(md.name)}</h2><p>${esc(md.blurb)}</p></div><span class="lx-mc">${k}/${ls.length}</span></header>
          <ol class="lx-ls">${ls.map(l => { const ok = d.has(l.id), isNext = next && l.id === next.id; return `<li><a href="#leadership-${l.id}" class="${ok ? 'ok' : ''}${isNext ? ' next' : ''}"><span class="no">${l.no}</span><b>${esc(l.title)}</b><span class="min">${l.mins} min</span><span class="st">${ok ? tick + '<span class="vh">done</span>' : isNext ? 'Next' : ''}</span></a></li>`; }).join('')}</ol></li>`;
      }).join('')}</ol>
      <section class="lx-cheat" id="ld-ref" aria-labelledby="ld-ref-h">
        <div class="tpanel-intro"><h2 id="ld-ref-h">Quick reference</h2><p>The models and habits from the course.</p></div>
        <div class="lx-cheat-grid">${REF.map(([h, rows]) => `<div class="g-cmds"><table><caption>${esc(h)}</caption><tbody>${rows.map(([c, t]) => `<tr><td>${esc(c)}</td><td>${esc(t)}</td></tr>`).join('')}</tbody></table></div>`).join('')}</div>
      </section>
      <section class="lx-after">
        <div><p class="kick">After the course</p><h2>Try it with a real team</h2><p>Book a one-to-one with each person you work with, give one piece of SBI feedback this week, and put your important-but-not-urgent work in the diary. Also in Business: <a href="#entrepreneur">Learn Entrepreneurship</a> and <a href="#marketing">Learn Digital Marketing</a>. Finish all ${LESSONS.length} lessons to earn your Business Leadership certificate.</p></div>
        <div class="lx-after-go"><a class="btn" href="#cert-lead">Business Leadership certificate</a><a class="btn ghost" href="#certificates">All certificates</a></div>
      </section>
      <p class="en-note">Employment law (including what you may ask in interviews) differs by country. This course teaches general good practice, not legal advice.</p>
    </div></div>`;
  root.querySelector('[data-ref]').addEventListener('click', () => $('#ld-ref').scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }));
}

// ── Lesson ──────────────────────────────────────────────────────────────────
function openLesson(l, root) {
  const i = LESSONS.indexOf(l), prev = LESSONS[i - 1], next = LESSONS[i + 1], md = MODULES[l.modIndex];
  const RUN = 'ops-run:ld-' + l.id;
  const load = () => { try { const v = JSON.parse(localStorage.getItem(RUN)); return v && v.v === 1 && Array.isArray(v.done) ? v.done : null; } catch (e) { return null; } };
  const save = () => { try { localStorage.setItem(RUN, JSON.stringify({ v: 1, done: st.done })); } catch (e) { /* storage blocked */ } };
  const clearRun = () => { try { localStorage.removeItem(RUN); } catch (e) { /* ignore */ } };
  const st = { done: l.tasks.map((t, k) => !!load()?.[k]), shown: new Set(), complete: false };
  root.innerHTML = `<div class="wrap"><div class="case lx-lesson mk-lesson ld-lesson" data-track="ldr">
    <aside class="ticket">
      <a class="tk-back" href="#leadership">← All lessons</a>
      <div class="tk-id"><span>Lesson ${l.no}</span><span>${esc(md.name)}</span><span>~${l.mins} min</span>${done().has(l.id) ? '<span class="lx-badge">Completed</span>' : ''}</div>
      <h1 class="tk-title">${esc(l.title)}</h1>
      <div class="tk-body">${l.intro.map(p => `<p>${p}</p>`).join('')}</div>
      <div class="g-cmds lx-keys ph-keys"><table><caption>In this lesson</caption><tbody>${l.keys.map(([c, t]) => `<tr><td>${esc(c)}</td><td>${esc(t)}</td></tr>`).join('')}</tbody></table></div>
      <h2 class="tk-h">Your turn <span id="ld-count"></span></h2>
      <button type="button" class="btn sm lx-jump" data-jump>Go to the tool ↓</button>
      <ol class="tk-obj lx-tasks" id="ld-tasks"></ol>
      <p class="tk-how">Each task is checked when you press <b>${esc(l.action)}</b>. Stuck? <b>Show me</b> gives the answer.</p>
      <section class="tk-learned" id="ld-done" hidden><h2 class="tk-h">Lesson complete</h2><ul class="lx-recap">${l.recap.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
        ${next ? `<a class="btn" href="#leadership-${next.id}">Next: ${next.no} ${esc(next.title)} →</a>` : `<a class="btn" href="#cert-lead">You finished the course · get your certificate</a>`}</section>
      <nav class="lx-pn" aria-label="Lessons">${prev ? `<a href="#leadership-${prev.id}"><small>Previous</small>${prev.no} ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="nx" href="#leadership-${next.id}"><small>Next</small>${next.no} ${esc(next.title)}</a>` : ''}</nav>
      <div class="tk-actions"><button type="button" class="btn ghost sm" id="ld-reset">Reset the tool</button></div>
    </aside>
    <section class="mk-wrap" aria-label="Business leadership tool" id="ld-tool"></section>
  </div></div>`;
  const list = root.querySelector('#ld-tasks');
  let tool = null;
  const render = () => {
    list.innerHTML = l.tasks.map((t, k) => { const ok = st.done[k]; const help = ok ? '' : st.shown.has(k) ? `<span class="lx-ans ph-ans">${esc(t.how)}</span>` : `<button type="button" class="lx-show" data-show="${k}">Show me</button>`; return `<li class="${ok ? 'done' : ''}"><span class="tk-box" aria-hidden="true"></span><span>${t.text}${help}</span><span class="vh">${ok ? '(done)' : '(to do)'}</span></li>`; }).join('');
    const n = st.done.filter(Boolean).length; root.querySelector('#ld-count').textContent = `${n}/${l.tasks.length}`;
    tool?.setState(n === l.tasks.length ? 'complete' : `${n}/${l.tasks.length} done`);
    if (n === l.tasks.length && !st.complete) finish();
  };
  const finish = () => {
    st.complete = true; root.querySelector('#ld-done').hidden = false; clearRun();
    if (!done().has(l.id)) {
      OpsLead.add(l.id); emit(l.id);
      const ls = LESSONS.filter(x => x.mod === l.mod);
      if (ls.every(x => done().has(x.id))) window.OpsShell?.toast(`Module ${l.modIndex + 1} complete · ${md.name}`, next ? `${LESSONS.filter(x => done().has(x.id)).length} of ${LESSONS.length} lessons done.` : 'You finished every business leadership lesson.', { tag: 'DONE', link: ['#leadership', 'See the course'], ms: 8000 });
    }
    setTimeout(() => { const t = root.querySelector('.ticket'), d = root.querySelector('#ld-done'); if (t && d && t.scrollHeight > t.clientHeight + 4) t.scrollTo({ top: d.offsetTop - t.offsetTop - 12, behavior: 'smooth' }); }, 60);
  };
  const onRun = r => { let changed = false; l.tasks.forEach((t, k) => { if (!st.done[k]) { try { if (t.check(r)) { st.done[k] = true; changed = true; } } catch (e) { console.error(e); } } }); if (changed) { save(); render(); } };
  tool = new Tool(root.querySelector('#ld-tool'), l, onRun);
  render();
  list.addEventListener('click', e => { const s = e.target.closest('[data-show]'); if (s) { st.shown.add(+s.dataset.show); render(); } });
  root.querySelector('#ld-reset').addEventListener('click', () => tool.reset());
  root.querySelector('[data-jump]').addEventListener('click', () => { root.querySelector('.mk-wrap').scrollIntoView({ block: 'start' }); tool.focus(); });
}

// ── Home page banner ────────────────────────────────────────────────────────
function promo(el) {
  if (!el) return;
  const n = LESSONS.filter(l => done().has(l.id)).length, next = nextUp();
  el.innerHTML = `<a class="lx-promo" data-track="ldr" href="#leadership${next && n ? '-' + next.id : ''}">
    <div class="lx-pt"><div><h2>${n ? (next ? 'Keep learning business leadership' : 'Business leadership course complete') : 'New: learn business leadership'}</h2>
      <p>${n ? (next ? `${n} of ${LESSONS.length} lessons done. Next: <b>${next.no} ${esc(next.title)}</b>.` : `All ${LESSONS.length} lessons done. The quick reference is always there.`) : `${LESSONS.length} lessons leading a team of four: style, priorities, feedback, one-to-ones, meetings, delegation, goals, hiring and conflict.`}</p></div></div>
    <div class="lx-pm"><span class="lx-bar" aria-hidden="true">${MODULES.map(md => { const ls = LESSONS.filter(l => l.mod === md.id); return `<span><i style="width:${ls.filter(l => done().has(l.id)).length / ls.length * 100}%"></i></span>`; }).join('')}</span><span class="btn">${n ? (next ? 'Continue' : 'Open the course') : 'Start lesson 1'}</span></div>
  </a>`;
}

function render(root, id) {
  const l = id && LESSONS.find(x => x.id === id);
  if (l) openLesson(l, root); else renderCourse(root);
  return l ? `${l.title} · Learn Business Leadership` : 'Learn Business Leadership';
}
window.OpsLeadCourse = { render, promo, LESSONS, MODULES, count: () => LESSONS.filter(l => done().has(l.id)).length, Tool };
})();
