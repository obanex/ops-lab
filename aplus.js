// Ops Lab · A+ exam prep track (#aplus). Prepares learners for CompTIA A+ Core 1 (220-1201) and Core 2 (220-1202):
//   #aplus              the track page: both exams, every domain and objective, the PBQs and mock exam results
//   #aplus-c1-2.1       a lesson for one exam objective, ending in a quick check (80% to complete it)
//   #aplus-practice     practice questions by exam and domain, with instant feedback
//   #aplus-exam-c1      a timed mock exam: 90 questions, 90 minutes, scored on the 100–900 scale
//   #aplus-pbq-ID       a performance-based question (matching, ordering, select-all or device configuration)
// Content lives in aplus-c1*.js, aplus-c2*.js (objectives and questions) and aplus-pbq.js. Progress (finished objectives,
// solved PBQs and passed mocks) is the OpsAPlus id set; question history and mock results stay on this device.
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked */ } };
const drop = k => { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } };
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const shuffle = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const emit = (id, source = 'local') => window.dispatchEvent(new CustomEvent('ops-aplus', { detail: { source, id } }));
const toast = (...a) => window.OpsShell?.toast(...a);
const tick = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16v12H4z"/><path d="M8 20h8M12 16v4"/><path d="M9.5 7.5l-2 2.5 2 2.5M14.5 7.5l2 2.5-2 2.5"/></svg>';
const done = () => OpsAPlus.get();

// ── Exams, objectives and questions ─────────────────────────────────────────
const EXAMS = {
  c1: { id: 'c1', code: '220-1201', name: 'Core 1', pass: 675, mix: [12, 21, 22, 10, 25],
    doms: [['Mobile devices', 13], ['Networking', 23], ['Hardware', 25], ['Virtualization and cloud computing', 11], ['Hardware and network troubleshooting', 28]],
    blurb: 'Laptops and mobile devices, networking, hardware, virtualization and cloud, and troubleshooting hardware and networks.' },
  c2: { id: 'c2', code: '220-1202', name: 'Core 2', pass: 700, mix: [25, 25, 21, 19],
    doms: [['Operating systems', 28], ['Security', 28], ['Software troubleshooting', 23], ['Operational procedures', 21]],
    blurb: 'Windows, macOS and Linux, security, software troubleshooting, and operational procedures.' },
};
const EXAM_Q = 90, EXAM_MIN = 90;
const cmpNo = (a, b) => { const [x1, y1] = a.split('.').map(Number), [x2, y2] = b.split('.').map(Number); return x1 - x2 || y1 - y2; };
const OBJ = [...(window.OpsAPlusObj || [])];
OBJ.forEach(o => { const [ex, no] = o.id.split('-'); o.exam = ex; o.no = no; o.dom = +no.split('.')[0]; });
OBJ.sort((a, b) => a.exam.localeCompare(b.exam) || cmpNo(a.no, b.no));
const Q = [], QI = {};
for (const o of OBJ) o.q.forEach((q, i) => {
  const multi = typeof q[2] === 'number', n = multi ? q[2] : 1;
  const item = { id: `${o.id}:${i}`, obj: o.id, exam: o.exam, dom: o.dom, text: q[0].replace(/\s*\(Choose (two|three)\.\)\s*$/i, ''), opts: q[1], n, expl: multi ? q[3] : q[2] };
  Q.push(item); QI[item.id] = item;
});
const PBQ = window.OpsAPlusPBQ || [];
const objOf = id => OBJ.find(o => o.id === id);
const qsOf = (ex, dom) => Q.filter(q => q.exam === ex && (dom == null || q.dom === dom));
const TYPE = { match: 'Matching', order: 'Ordering', pick: 'Select all that apply', config: 'Device configuration' };

// Question history: { qid: [times right, times wrong, last answer right 1/0] }.
const STATS = 'ops-aplus-q', MOCKS = 'ops-aplus-mocks', RUN = 'ops-aplus-run';
const stats = () => { const v = load(STATS, {}); return v && typeof v === 'object' ? v : {}; };
const record = results => { const s = stats(); for (const [id, ok] of results) { const r = s[id] || [0, 0, 0]; r[ok ? 0 : 1]++; r[2] = ok ? 1 : 0; s[id] = r; } save(STATS, s); };
const mocks = () => { const v = load(MOCKS, {}); return v && typeof v === 'object' ? v : {}; };
const readiness = (ex, dom) => { const s = stats(), qs = qsOf(ex, dom), seen = qs.filter(q => s[q.id]); return { seen: seen.length, of: qs.length, right: seen.filter(q => s[q.id][2]).length }; };
const scaled = (right, of) => Math.round(100 + 800 * (of ? right / of : 0));

// ── Progress helpers ────────────────────────────────────────────────────────
const nextObj = ex => { const d = done(); return OBJ.find(o => (!ex || o.exam === ex) && !d.has(o.id)); };
const counts = () => { const d = done(); return { obj: OBJ.filter(o => d.has(o.id)).length, pbq: PBQ.filter(p => d.has('pbq-' + p.id)).length, mock: ['c1', 'c2'].filter(e => d.has('mock-' + e)).length }; };
const ITEMS = () => [...OBJ.map(o => ({ id: o.id, title: `${EXAMS[o.exam].name} ${o.no} ${o.title}` })), ...PBQ.map(p => ({ id: 'pbq-' + p.id, title: `PBQ: ${p.title}` })), { id: 'mock-c1', title: 'Pass the Core 1 mock exam' }, { id: 'mock-c2', title: 'Pass the Core 2 mock exam' }];
const finishObj = o => {
  if (done().has(o.id)) return;
  OpsAPlus.add(o.id); emit(o.id);
  const ex = EXAMS[o.exam], ds = OBJ.filter(x => x.exam === o.exam && x.dom === o.dom);
  if (ds.every(x => done().has(x.id))) toast(`Domain ${o.dom}.0 complete · ${ex.doms[o.dom - 1][0]}`, `${ex.name}: ${OBJ.filter(x => x.exam === o.exam && done().has(x.id)).length} of ${OBJ.filter(x => x.exam === o.exam).length} objectives done.`, { tag: 'DONE', link: ['#aplus', 'See the track'], ms: 8000 });
};

// ── A question, drawn for answering ─────────────────────────────────────────
// Each drawn question keeps its own option order: order[i] is the index of the original option shown in place i.
const draw = q => ({ q, order: shuffle(q.opts.map((_, i) => i)) });
const choose = q => q.n > 1 ? `<small class="ap-choose">Choose ${['', 'one', 'two', 'three', 'four'][q.n]}.</small>` : '';
function qHTML(d, k, opts = {}) {
  const { q, order } = d, type = q.n > 1 ? 'checkbox' : 'radio', name = `apq-${k}`;
  return `<div class="ap-q" data-k="${k}">
    <p class="ap-qt">${opts.num ? `<span class="ap-qn">${opts.num}</span>` : ''}${q.text}${choose(q)}</p>
    <div class="ap-opts" role="${type === 'radio' ? 'radiogroup' : 'group'}">${order.map((oi, i) => `<label class="ap-o"><input type="${type}" name="${name}" value="${oi}"${opts.sel?.includes(oi) ? ' checked' : ''}><span class="ap-ol">${'ABCDEF'[i]}</span><span>${q.opts[oi]}</span></label>`).join('')}</div>
    <div class="ap-ex" hidden></div></div>`;
}
const picked = el => $$('input:checked', el).map(i => +i.value);
const isRight = (q, sel) => sel.length === q.n && sel.every(i => i < q.n);
// Limit multiple-answer questions to the number asked for.
function limit(el, q) {
  if (q.n < 2) return;
  el.addEventListener('change', () => { const on = picked(el).length >= q.n; $$('input', el).forEach(i => { if (!i.checked) i.disabled = on; }); });
}
function reveal(el, q, sel) {
  const ok = isRight(q, sel);
  $$('.ap-o', el).forEach(l => { const i = +$('input', l).value, right = i < q.n; l.classList.toggle('right', right); l.classList.toggle('wrong', sel.includes(i) && !right); $('input', l).disabled = true; });
  const ex = $('.ap-ex', el); ex.hidden = false;
  ex.innerHTML = `<b class="${ok ? 'ok' : 'bad'}">${ok ? 'Correct.' : sel.length ? 'Not quite.' : 'No answer.'}</b> ${q.expl}`;
  el.classList.add(ok ? 'is-right' : 'is-wrong');
  return ok;
}

// ── Track page ──────────────────────────────────────────────────────────────
function renderTrack(root) {
  const d = done(), c = counts(), next = nextObj(), cert = OpsCerts.get().aplus, m = mocks();
  const allItems = OBJ.length + PBQ.length + 2, have = c.obj + c.pbq + c.mock;
  const segs = Object.values(EXAMS).flatMap(ex => ex.doms.map((_, i) => { const os = OBJ.filter(o => o.exam === ex.id && o.dom === i + 1); return os.filter(o => d.has(o.id)).length / os.length; }));
  const examHTML = ex => {
    const os = OBJ.filter(o => o.exam === ex.id), k = os.filter(o => d.has(o.id)).length, hist = m[ex.id] || [], best = hist.reduce((b, r) => Math.max(b, r.score), 0), passed = d.has('mock-' + ex.id);
    const run = load(RUN, null), inRun = run && run.exam === ex.id && run.ends > Date.now();
    const pb = PBQ.filter(p => p.exam === ex.id);
    return `<section class="ap-exam" id="ap-${ex.id}" aria-labelledby="ap-${ex.id}-h">
      <header class="ap-eh">
        <div class="ap-eh-t"><p class="pg-eye">CompTIA A+ · ${ex.code}</p><h2 id="ap-${ex.id}-h">${ex.name}</h2><p>${esc(ex.blurb)}</p>
          <ul class="ap-facts"><li><b>${EXAM_Q}</b> questions max</li><li><b>${EXAM_MIN}</b> minutes</li><li>Pass <b>${ex.pass}</b> / 900</li><li><b>${os.length}</b> objectives</li></ul></div>
        <div class="ap-eh-s">
          <div class="ap-score${passed ? ' pass' : ''}"><span>Best mock score</span><b>${best || '—'}</b><small>${hist.length ? `${hist.length} attempt${hist.length > 1 ? 's' : ''} · ${passed ? 'passed' : `pass mark ${ex.pass}`}` : 'Not taken yet'}</small></div>
          <div class="ap-eh-go"><a class="btn" href="#aplus-exam-${ex.id}">${inRun ? 'Resume mock exam' : 'Take a mock exam'}</a><a class="btn ghost" href="#aplus-practice-${ex.id}">Practise questions</a></div>
        </div>
      </header>
      <div class="ap-ready" aria-label="Readiness by domain">${ex.doms.map(([name, w], i) => { const r = readiness(ex.id, i + 1), pct = r.seen ? Math.round(r.right / r.seen * 100) : null; return `<a href="#aplus-practice-${ex.id}-${i + 1}" class="ap-rd"><span class="ap-rd-n">${i + 1}.0 ${esc(name)}<small>${w}% of exam</small></span><span class="ap-rd-b" aria-hidden="true"><i style="width:${pct ?? 0}%" class="${pct == null ? '' : pct >= 80 ? 'hi' : pct >= 60 ? 'mid' : 'lo'}"></i></span><span class="ap-rd-p">${pct == null ? 'Not practised' : `${pct}% right · ${r.seen}/${r.of} seen`}</span></a>`; }).join('')}</div>
      <p class="ap-k">${k} of ${os.length} objectives done</p>
      <ol class="lx-mods ap-mods">${ex.doms.map(([name, w], i) => {
        const ls = os.filter(o => o.dom === i + 1), n = ls.filter(o => d.has(o.id)).length;
        return `<li class="lx-mod${n === ls.length ? ' full' : ''}"><header><span class="lx-mn">${i + 1}.0</span><div><h2>${esc(name)}</h2><p>${w}% of the exam · ${qsOf(ex.id, i + 1).length} questions</p></div><span class="lx-mc">${n}/${ls.length}</span></header>
          <ol class="lx-ls">${ls.map(o => { const ok = d.has(o.id), isNext = next && next.id === o.id; return `<li><a href="#aplus-${o.id}" class="${ok ? 'ok' : ''}${isNext ? ' next' : ''}"><span class="no">${o.no}</span><b>${esc(o.title)}</b><span class="min">${o.mins} min</span><span class="st">${ok ? tick + '<span class="vh">done</span>' : isNext ? 'Next' : ''}</span></a></li>`; }).join('')}</ol></li>`;
      }).join('')}</ol>
      <div class="ap-pbqs"><h3>Performance-based questions <span>${pb.filter(p => d.has('pbq-' + p.id)).length}/${pb.length}</span></h3>
        <div class="ap-pbq-grid">${pb.map(p => { const ok = d.has('pbq-' + p.id); return `<a class="ap-pbq-card${ok ? ' ok' : ''}" href="#aplus-pbq-${p.id}"><span class="ap-pt">${TYPE[p.type]} · ${p.mins} min</span><b>${esc(p.title)}</b><span class="ap-pst">${ok ? tick + ' Solved' : 'Objective ' + p.obj.split('-')[1]}</span></a>`; }).join('')}</div></div>
    </section>`;
  };
  const go = next ? `<a class="btn${cert ? ' ghost' : ''}" href="#aplus-${next.id}">${c.obj ? `Continue: ${EXAMS[next.exam].name} ${next.no}` : 'Start with Core 1, objective 1.1'}</a>` : '<a class="btn ghost" href="#aplus-practice">Keep practising</a>';
  root.innerHTML = `<div class="lx ap ap-track" data-track="apl">
    <div class="thead lx-head"><div class="wrap">
      <div class="thead-row"><span class="hb-ico t-ico">${icon}</span>
        <div class="t-text"><p class="pg-eye">IT &amp; Linux · Exam prep</p><h1>A+ Exam Prep</h1><p>Everything you need for CompTIA A+ Core 1 (220-1201) and Core 2 (220-1202): a lesson for every one of the ${OBJ.length} exam objectives, ${Q.length} practice questions with explanations, ${PBQ.length} hands-on performance-based questions and full timed mock exams scored like the real thing.</p></div>
        <dl class="t-stats"><div><dt>objectives done</dt><dd>${c.obj}/${OBJ.length}</dd></div><div><dt>PBQs solved</dt><dd>${c.pbq}/${PBQ.length}</dd></div><div><dt>mocks passed</dt><dd>${c.mock}/2</dd></div></dl></div>
      <div class="lx-sum">
        <div class="lx-prog"><div class="lx-bar" aria-hidden="true">${segs.map(f => `<span><i style="width:${f * 100}%"></i></span>`).join('')}</div>
          <p><b>${have} of ${allItems}</b> steps to your A+ prep certificate${have === allItems ? ' · complete' : ''}</p></div>
        <div class="lx-go">${cert ? '<a class="btn" href="#cert-aplus">Your certificate</a>' : ''}${go}<a class="btn ghost" href="#aplus-practice">Practice questions</a></div>
      </div>
    </div></div>
    <div class="wrap lx-body ap-body">
      <section class="ap-plan" aria-labelledby="ap-plan-h"><h2 id="ap-plan-h">How to use this track</h2>
        <ol><li><b>Learn each objective</b><span>Read the short lesson, then pass its quick check (80% or better).</span></li>
          <li><b>Practise by domain</b><span>Drill questions with instant explanations. The bars below show how you are doing in each domain.</span></li>
          <li><b>Do the PBQs</b><span>The real exam opens with hands-on questions. Solve every simulation here.</span></li>
          <li><b>Sit the mock exams</b><span>90 questions in 90 minutes. Book the real exam once you pass both mocks comfortably.</span></li></ol></section>
      ${examHTML(EXAMS.c1)}
      ${examHTML(EXAMS.c2)}
      <section class="lx-after"><div><p class="kick">After the track</p><h2>Book the real exams</h2><p>You need to pass both Core 1 and Core 2 to become A+ certified. Book them through CompTIA’s official site once you score above the pass mark on the mocks, more than once and with time to spare. Keep practising the domains with the lowest bars. Finish every objective, solve every PBQ and pass both mocks to earn the Ops Lab A+ Exam Prep certificate.</p></div>
        <div class="lx-after-go"><a class="btn" href="#cert-aplus">A+ Exam Prep certificate</a><a class="btn ghost" href="#support">Practise on IT Support cases</a></div></section>
      <p class="ap-disc">An independent study course by Ops Lab. Not affiliated with, endorsed by or sponsored by CompTIA. CompTIA and A+ are trademarks of CompTIA, Inc. All questions are original and are not taken from the real exams. Mock scores are estimates on the 100–900 scale.</p>
    </div></div>`;
}

// ── Lesson ──────────────────────────────────────────────────────────────────
function renderLesson(root, o) {
  const ex = EXAMS[o.exam], i = OBJ.indexOf(o), prev = OBJ[i - 1], next = OBJ[i + 1], qs = Q.filter(q => q.obj === o.id);
  const isDone = done().has(o.id);
  let drawn = shuffle(qs).map(draw);
  root.innerHTML = `<div class="wrap ap ap-lesson" data-track="apl">
    <nav class="ap-crumb"><a href="#aplus">← A+ Exam Prep</a><span>${ex.name} · ${ex.code}</span></nav>
    <header class="ap-lh"><p class="pg-eye">Domain ${o.dom}.0 · ${esc(ex.doms[o.dom - 1][0])}</p>
      <h1><span class="ap-no">${o.no}</span>${esc(o.title)}</h1><p class="ap-sum">${esc(o.sum)}</p>
      <p class="ap-meta"><span>~${o.mins} min</span><span>${qs.length} quick-check questions</span>${isDone ? '<span class="lx-badge">Completed</span>' : ''}</p></header>
    <div class="ap-lgrid">
      <article class="ap-art">${o.sec.map(([h, items]) => `<section class="ap-sec"><h2>${esc(h)}</h2><ul>${items.map(t => `<li>${t}</li>`).join('')}</ul></section>`).join('')}</article>
      <aside class="ap-side">
        <div class="g-cmds ap-keys"><table><caption>Key facts</caption><tbody>${o.key.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</tbody></table></div>
        <div class="ap-tips"><h2>Exam tips</h2><ul>${o.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
        <button type="button" class="btn sm ap-jump" data-jump>Go to the quick check ↓</button>
      </aside>
    </div>
    <section class="ap-quiz" id="ap-quiz" aria-labelledby="ap-quiz-h">
      <div class="ap-quiz-h"><h2 id="ap-quiz-h">Quick check</h2><p>Answer at least 80% correctly to complete objective ${o.no}. You can retry as often as you like.</p></div>
      <div class="ap-qs"></div>
      <div class="ap-qbar"><button type="button" class="btn" data-check>Check answers</button><button type="button" class="btn ghost" data-retry hidden>Try again with the questions shuffled</button><p class="ap-res" role="status"></p></div>
      <div class="ap-pass" hidden></div>
    </section>
    <nav class="lx-pn" aria-label="Objectives">${prev ? `<a href="#aplus-${prev.id}"><small>Previous</small>${EXAMS[prev.exam].name} ${prev.no} ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="nx" href="#aplus-${next.id}"><small>Next</small>${EXAMS[next.exam].name} ${next.no} ${esc(next.title)}</a>` : ''}</nav>
  </div>`;
  const box = $('.ap-qs', root), res = $('.ap-res', root), pass = $('.ap-pass', root), check = $('[data-check]', root), retry = $('[data-retry]', root);
  const paint = () => {
    box.innerHTML = drawn.map((d, k) => qHTML(d, k, { num: k + 1 })).join('');
    $$('.ap-q', box).forEach((el, k) => limit(el, drawn[k].q));
    res.textContent = ''; check.hidden = false; retry.hidden = true; pass.hidden = true;
  };
  paint();
  check.addEventListener('click', () => {
    const els = $$('.ap-q', box), sels = els.map(picked);
    const missing = sels.findIndex(s => !s.length);
    if (missing >= 0 && !check.dataset.warned) { check.dataset.warned = '1'; res.textContent = `Question ${missing + 1} has no answer yet. Press Check answers again to mark anyway.`; els[missing].scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' }); return; }
    delete check.dataset.warned;
    const results = drawn.map((d, k) => [d.q.id, reveal(els[k], d.q, sels[k])]);
    record(results);
    const right = results.filter(r => r[1]).length, pct = Math.round(right / results.length * 100), ok = pct >= 80;
    res.innerHTML = `<b class="${ok ? 'ok' : 'bad'}">${right} of ${results.length} correct (${pct}%).</b> ${ok ? 'Objective complete.' : 'You need 80% to complete it: read the explanations, then try again.'}`;
    check.hidden = true; retry.hidden = false;
    if (ok) {
      finishObj(o);
      pass.hidden = false;
      pass.innerHTML = `<p>${tick} <b>Objective ${o.no} complete.</b></p>${next ? `<a class="btn" href="#aplus-${next.id}">Next: ${EXAMS[next.exam].name} ${next.no} ${esc(next.title)} →</a>` : `<a class="btn" href="#aplus-exam-c2">Take the Core 2 mock exam</a>`}<a class="btn ghost" href="#aplus">Back to the track</a>`;
    }
  });
  retry.addEventListener('click', () => { drawn = shuffle(qs).map(draw); paint(); $('#ap-quiz', root).scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }); });
  $('[data-jump]', root).addEventListener('click', () => $('#ap-quiz', root).scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }));
}

// ── Practice questions ──────────────────────────────────────────────────────
function renderPractice(root, sub) {
  const [exArg, domArg] = (sub || '').split('-');
  const set = { ex: EXAMS[exArg] ? exArg : 'c1', dom: EXAMS[exArg] && +domArg ? +domArg : 0, n: 20, mode: 'mix' };
  const setup = () => {
    const ex = EXAMS[set.ex], s = stats();
    const pool = qsOf(set.ex, set.dom || null), wrong = pool.filter(q => s[q.id] && !s[q.id][2]).length, unseen = pool.filter(q => !s[q.id]).length;
    root.innerHTML = `<div class="wrap ap ap-prac" data-track="apl">
      <nav class="ap-crumb"><a href="#aplus">← A+ Exam Prep</a><span>Practice questions</span></nav>
      <header class="ap-lh"><p class="pg-eye">Practice</p><h1>Practice questions</h1><p class="ap-sum">Pick an exam and a domain. You see the answer and an explanation after every question, and your results feed the readiness bars on the track page.</p></header>
      <div class="ap-setup">
        <fieldset><legend>Exam</legend><div class="ap-seg">${Object.values(EXAMS).map(e => `<button type="button" data-ex="${e.id}" aria-pressed="${set.ex === e.id}">${e.name}<small>${e.code}</small></button>`).join('')}</div></fieldset>
        <fieldset><legend>Domain</legend><div class="ap-seg ap-doms"><button type="button" data-dom="0" aria-pressed="${!set.dom}">All domains<small>${qsOf(set.ex).length} questions</small></button>${ex.doms.map(([name], i) => `<button type="button" data-dom="${i + 1}" aria-pressed="${set.dom === i + 1}">${i + 1}.0 ${esc(name)}<small>${qsOf(set.ex, i + 1).length} questions</small></button>`).join('')}</div></fieldset>
        <fieldset><legend>Questions</legend><div class="ap-seg">${[10, 20, 30].map(n => `<button type="button" data-n="${n}" aria-pressed="${set.n === n}">${n}</button>`).join('')}</div></fieldset>
        <fieldset><legend>Which questions</legend><div class="ap-seg">
          <button type="button" data-mode="mix" aria-pressed="${set.mode === 'mix'}">Mixed<small>Unseen first</small></button>
          <button type="button" data-mode="wrong" aria-pressed="${set.mode === 'wrong'}"${wrong ? '' : ' disabled'}>My mistakes<small>${wrong} to retry</small></button></div></fieldset>
        <div class="ap-qbar"><button type="button" class="btn" data-go>Start ${Math.min(set.n, set.mode === 'wrong' ? wrong : pool.length)} questions</button><p class="ap-res">${unseen} of ${pool.length} not seen yet in this selection.</p></div>
      </div></div>`;
    root.querySelector('.ap-setup').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      if (b.dataset.ex) { set.ex = b.dataset.ex; set.dom = 0; set.mode = 'mix'; setup(); }
      else if (b.dataset.dom) { set.dom = +b.dataset.dom; set.mode = 'mix'; setup(); }
      else if (b.dataset.n) { set.n = +b.dataset.n; setup(); }
      else if (b.dataset.mode) { set.mode = b.dataset.mode; setup(); }
      else if ('go' in b.dataset) start();
    });
  };
  const start = () => {
    const s = stats(), pool = qsOf(set.ex, set.dom || null);
    let list;
    if (set.mode === 'wrong') list = shuffle(pool.filter(q => s[q.id] && !s[q.id][2]));
    else { const unseen = shuffle(pool.filter(q => !s[q.id])), weak = shuffle(pool.filter(q => s[q.id] && !s[q.id][2])), rest = shuffle(pool.filter(q => s[q.id] && s[q.id][2])); list = [...unseen, ...weak, ...rest]; }
    run(list.slice(0, set.n).map(draw));
  };
  const run = items => {
    let k = 0; const results = [];
    const ex = EXAMS[set.ex];
    const step = () => {
      if (k >= items.length) return summary(items, results);
      const d = items[k];
      root.innerHTML = `<div class="wrap ap ap-prac" data-track="apl">
        <nav class="ap-crumb"><a href="#aplus">← A+ Exam Prep</a><span>${ex.name} · ${set.dom ? `Domain ${set.dom}.0` : 'All domains'}</span></nav>
        <div class="ap-run-h"><span>Question ${k + 1} of ${items.length}</span><span class="ap-run-b" aria-hidden="true"><i style="width:${k / items.length * 100}%"></i></span><span>${results.filter(r => r[1]).length} right</span><button type="button" class="ap-link" data-stop>End set</button></div>
        <div class="ap-card">${qHTML(d, 0)}<p class="ap-from">From objective <a href="#aplus-${d.q.obj}">${d.q.obj.split('-')[1]} ${esc(objOf(d.q.obj).title)}</a></p>
          <div class="ap-qbar"><button type="button" class="btn" data-sub>Submit answer</button><button type="button" class="btn" data-next hidden>${k + 1 < items.length ? 'Next question →' : 'See results'}</button></div></div></div>`;
      const el = $('.ap-q', root), sub = $('[data-sub]', root), nx = $('[data-next]', root);
      limit(el, d.q);
      el.addEventListener('change', () => { sub.disabled = !picked(el).length; });
      sub.disabled = true;
      sub.addEventListener('click', () => { const ok = reveal(el, d.q, picked(el)); results.push([d.q.id, ok]); record([[d.q.id, ok]]); sub.hidden = true; nx.hidden = false; nx.focus(); });
      nx.addEventListener('click', () => { k++; step(); window.scrollTo(0, 0); });
      $('[data-stop]', root).addEventListener('click', () => summary(items.slice(0, results.length), results));
    };
    step();
  };
  const summary = (items, results) => {
    const right = results.filter(r => r[1]).length, pct = results.length ? Math.round(right / results.length * 100) : 0;
    const wrongItems = items.filter((d, i) => results[i] && !results[i][1]);
    root.innerHTML = `<div class="wrap ap ap-prac" data-track="apl">
      <nav class="ap-crumb"><a href="#aplus">← A+ Exam Prep</a><span>Practice results</span></nav>
      <div class="ap-sumbox ${pct >= 80 ? 'pass' : pct >= 60 ? 'mid' : 'fail'}"><p class="pg-eye">${EXAMS[set.ex].name}${set.dom ? ` · Domain ${set.dom}.0 ${esc(EXAMS[set.ex].doms[set.dom - 1][0])}` : ''}</p>
        <p class="ap-big">${right}<small>/${results.length}</small></p><p>${pct}% correct. ${pct >= 80 ? 'Strong result. Try another domain or a mock exam.' : pct >= 60 ? 'Getting there. Review the questions you missed below, then try again.' : 'Revisit the lessons for the objectives you missed, then practise again.'}</p>
        <div class="ap-qbar"><button type="button" class="btn" data-again>Another set</button><a class="btn ghost" href="#aplus">Back to the track</a></div></div>
      ${wrongItems.length ? `<section class="ap-review"><h2>Review your mistakes</h2>${wrongItems.map(d => `<div class="ap-rv"><p class="ap-qt">${d.q.text}</p><p class="ap-rv-a"><b>Answer:</b> ${d.q.opts.slice(0, d.q.n).join(' · ')}</p><p class="ap-rv-e">${d.q.expl}</p><a href="#aplus-${d.q.obj}">Lesson ${d.q.obj.split('-')[1]}: ${esc(objOf(d.q.obj).title)} →</a></div>`).join('')}</section>` : ''}
    </div>`;
    $('[data-again]', root).addEventListener('click', setup);
    window.scrollTo(0, 0);
  };
  setup();
}

// ── Mock exam ───────────────────────────────────────────────────────────────
let timer = null;
const clock = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
function buildExam(exId) {
  const ex = EXAMS[exId], ids = [];
  ex.mix.forEach((n, i) => { shuffle(qsOf(exId, i + 1)).slice(0, n).forEach(q => ids.push(q.id)); });
  const qs = shuffle(ids).map(id => ({ id, order: shuffle(QI[id].opts.map((_, i) => i)), a: [], f: 0 }));
  return { v: 1, exam: exId, qs, cur: 0, started: Date.now(), ends: Date.now() + EXAM_MIN * 60000 };
}
function renderExam(root, exId) {
  const ex = EXAMS[exId]; if (!ex) return renderTrack(root);
  clearInterval(timer);
  const r0 = load(RUN, null);
  if (r0 && r0.v === 1 && r0.exam === exId && Array.isArray(r0.qs) && r0.qs.every(x => QI[x.id])) {
    if (r0.ends <= Date.now()) return finishExam(root, r0, true);
    return sitExam(root, r0);
  }
  const hist = mocks()[exId] || [], other = r0 && r0.exam !== exId && r0.ends > Date.now() ? EXAMS[r0.exam] : null;
  root.innerHTML = `<div class="wrap ap ap-mock" data-track="apl">
    <nav class="ap-crumb"><a href="#aplus">← A+ Exam Prep</a><span>Mock exam</span></nav>
    <header class="ap-lh"><p class="pg-eye">CompTIA A+ ${ex.code} · Mock exam</p><h1>${ex.name} mock exam</h1><p class="ap-sum">A full-length practice exam weighted like the real one. Questions are drawn at random from ${qsOf(exId).length}, so every attempt is different.</p></header>
    <div class="ap-intro">
      <ul class="ap-rules"><li><b>${EXAM_Q} questions</b>, drawn by the official domain weights: ${ex.doms.map(([n, w], i) => `${n} ${ex.mix[i]}`).join(', ')}.</li>
        <li><b>${EXAM_MIN} minutes.</b> The clock keeps running if you leave the page; your answers are saved on this device.</li>
        <li>Flag questions to come back to. You can change any answer until you submit.</li>
        <li>Scored on CompTIA’s <b>100–900</b> scale. The pass mark for ${ex.name} is <b>${ex.pass}</b>. Ops Lab’s score is an estimate, not CompTIA’s exact scoring.</li>
        <li>No explanations during the exam. You get a full review afterwards.</li></ul>
      ${other ? `<p class="ap-warn">You have a ${other.name} mock exam in progress. Starting this one will end it unscored. <a href="#aplus-exam-${other.id}">Go back to it</a>.</p>` : ''}
      <div class="ap-qbar"><button type="button" class="btn" data-start>Start the ${ex.name} mock exam</button><a class="btn ghost" href="#aplus-practice-${exId}">Practise first</a></div>
      ${hist.length ? `<table class="ap-hist"><caption>Your attempts</caption><thead><tr><th>Date</th><th>Score</th><th>Correct</th><th>Result</th></tr></thead><tbody>${hist.slice().reverse().map(h => `<tr><td>${esc(new Date(h.date).toLocaleDateString())}</td><td><b>${h.score}</b></td><td>${h.right}/${h.of}</td><td class="${h.pass ? 'ok' : 'bad'}">${h.pass ? 'Pass' : 'Below pass mark'}</td></tr>`).join('')}</tbody></table>` : ''}
    </div></div>`;
  $('[data-start]', root).addEventListener('click', () => { const r = buildExam(exId); save(RUN, r); sitExam(root, r); window.scrollTo(0, 0); });
}
function sitExam(root, r) {
  const ex = EXAMS[r.exam];
  root.innerHTML = `<div class="ap ap-sit" data-track="apl">
    <div class="ap-bar"><div class="wrap ap-bar-in"><b>${ex.name} · ${ex.code}</b><span class="ap-qpos"></span><span class="ap-time" role="timer" aria-live="off"></span><button type="button" class="btn sm ghost" data-review>Review and submit</button></div></div>
    <div class="wrap ap-sit-grid">
      <div class="ap-card ap-sit-q"></div>
      <aside class="ap-nav" aria-label="Questions"><p>Questions <span class="ap-legend"><i class="a"></i>answered <i class="f"></i>flagged</span></p><div class="ap-nav-grid"></div></aside>
    </div></div>`;
  const qBox = $('.ap-sit-q', root), grid = $('.ap-nav-grid', root), time = $('.ap-time', root), pos = $('.ap-qpos', root);
  const persist = () => save(RUN, r);
  const navPaint = () => { grid.innerHTML = r.qs.map((x, i) => `<button type="button" data-go="${i}" class="${x.a.length ? 'a' : ''}${x.f ? ' f' : ''}${i === r.cur ? ' cur' : ''}" aria-label="Question ${i + 1}${x.a.length ? ', answered' : ''}${x.f ? ', flagged' : ''}">${i + 1}</button>`).join(''); };
  const show = () => {
    const x = r.qs[r.cur], q = QI[x.id];
    pos.textContent = `Question ${r.cur + 1} of ${r.qs.length} · ${r.qs.filter(y => y.a.length).length} answered`;
    qBox.innerHTML = `${qHTML({ q, order: x.order }, 'x', { num: r.cur + 1, sel: x.a })}
      <div class="ap-qbar ap-sit-btns"><button type="button" class="btn ghost" data-prev${r.cur ? '' : ' disabled'}>← Previous</button><button type="button" class="btn ghost ap-flag" data-flag aria-pressed="${!!x.f}">${x.f ? 'Flagged' : 'Flag for review'}</button><button type="button" class="btn" data-next>${r.cur + 1 < r.qs.length ? 'Next →' : 'Review and submit'}</button></div>`;
    const el = $('.ap-q', qBox); limit(el, q);
    if (q.n > 1 && x.a.length >= q.n) $$('input', el).forEach(i => { if (!i.checked) i.disabled = true; });
    el.addEventListener('change', () => { x.a = picked(el); persist(); navPaint(); pos.textContent = `Question ${r.cur + 1} of ${r.qs.length} · ${r.qs.filter(y => y.a.length).length} answered`; });
    navPaint();
  };
  const go = i => { r.cur = Math.max(0, Math.min(r.qs.length - 1, i)); persist(); show(); qBox.scrollIntoView({ block: 'nearest' }); };
  const review = () => {
    const un = r.qs.map((x, i) => [x, i]).filter(([x]) => !x.a.length), fl = r.qs.map((x, i) => [x, i]).filter(([x]) => x.f);
    qBox.innerHTML = `<h2 class="ap-rvh">Review before you submit</h2>
      <p>${r.qs.length - un.length} of ${r.qs.length} answered · ${fl.length} flagged · ${clock(r.ends - Date.now())} left.</p>
      ${un.length ? `<p class="ap-warn">Unanswered questions count as wrong: ${un.map(([, i]) => `<button type="button" class="ap-link" data-go="${i}">${i + 1}</button>`).join(' ')}</p>` : ''}
      ${fl.length ? `<p>Flagged: ${fl.map(([, i]) => `<button type="button" class="ap-link" data-go="${i}">${i + 1}</button>`).join(' ')}</p>` : ''}
      <div class="ap-qbar"><button type="button" class="btn ghost" data-back>Back to the questions</button><button type="button" class="btn" data-submit>Submit the exam</button></div>
      <div class="ap-confirm" hidden><p><b>Submit now?</b> You cannot change answers afterwards.</p><div class="ap-qbar"><button type="button" class="btn" data-yes>Yes, submit</button><button type="button" class="btn ghost" data-no>Keep working</button></div></div>`;
    navPaint();
  };
  $('.ap-sit', root).addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.go != null) go(+b.dataset.go);
    else if ('prev' in b.dataset) go(r.cur - 1);
    else if ('next' in b.dataset) { if (r.cur + 1 < r.qs.length) go(r.cur + 1); else review(); }
    else if ('flag' in b.dataset) { const x = r.qs[r.cur]; x.f = x.f ? 0 : 1; persist(); show(); }
    else if ('review' in b.dataset) review();
    else if ('back' in b.dataset) show();
    else if ('submit' in b.dataset) { $('.ap-confirm', qBox).hidden = false; $('[data-yes]', qBox).focus(); }
    else if ('no' in b.dataset) $('.ap-confirm', qBox).hidden = true;
    else if ('yes' in b.dataset) finishExam(root, r, false);
  });
  // Keep the timer bar just under the site's top bar, whose height changes with the screen width.
  const pin = () => { const hb = $('.bar'), ab = $('.ap-bar', root); if (hb && ab) ab.style.top = `${hb.getBoundingClientRect().height}px`; };
  pin();
  const tickClock = () => {
    if (!root.isConnected || !$('.ap-sit', root)) { clearInterval(timer); return; }
    pin();
    const left = r.ends - Date.now();
    time.textContent = `${clock(left)} left`; time.classList.toggle('low', left < 5 * 60000);
    if (left <= 0) finishExam(root, r, true);
  };
  clearInterval(timer); timer = setInterval(tickClock, 1000); tickClock();
  show();
}
function finishExam(root, r, timedOut) {
  clearInterval(timer);
  const ex = EXAMS[r.exam], marks = r.qs.map(x => [x, isRight(QI[x.id], x.a)]);
  const right = marks.filter(m => m[1]).length, score = scaled(right, r.qs.length), pass = score >= ex.pass;
  const byDom = ex.doms.map((_, i) => { const ms = marks.filter(([x]) => QI[x.id].dom === i + 1); return { of: ms.length, right: ms.filter(m => m[1]).length }; });
  record(marks.map(([x, ok]) => [x.id, ok]));
  const all = mocks(); (all[r.exam] = all[r.exam] || []).push({ date: new Date().toISOString(), score, right, of: r.qs.length, pass, doms: byDom.map(d => [d.right, d.of]) });
  all[r.exam] = all[r.exam].slice(-20); save(MOCKS, all);
  drop(RUN);
  if (pass && !done().has('mock-' + r.exam)) { OpsAPlus.add('mock-' + r.exam); emit('mock-' + r.exam); }
  let only = true;
  const paint = () => {
    root.innerHTML = `<div class="wrap ap ap-mock" data-track="apl">
      <nav class="ap-crumb"><a href="#aplus">← A+ Exam Prep</a><span>Mock exam results</span></nav>
      <div class="ap-sumbox ${pass ? 'pass' : 'fail'}"><p class="pg-eye">${ex.name} · ${ex.code}${timedOut ? ' · time ran out' : ''}</p>
        <p class="ap-big">${score}<small>/900</small></p>
        <p><b>${pass ? 'Pass' : 'Below the pass mark'}</b> (pass mark ${ex.pass}). ${right} of ${r.qs.length} correct (${Math.round(right / r.qs.length * 100)}%).</p>
        <div class="ap-qbar"><a class="btn" href="#aplus-exam-${r.exam}" data-again>Take another ${ex.name} mock</a><a class="btn ghost" href="#aplus">Back to the track</a></div></div>
      <section class="ap-doms"><h2>By domain</h2>${byDom.map((d, i) => { const pct = d.of ? Math.round(d.right / d.of * 100) : 0; return `<div class="ap-rd"><span class="ap-rd-n">${i + 1}.0 ${esc(ex.doms[i][0])}<small>${ex.doms[i][1]}% of exam</small></span><span class="ap-rd-b" aria-hidden="true"><i style="width:${pct}%" class="${pct >= 80 ? 'hi' : pct >= 60 ? 'mid' : 'lo'}"></i></span><span class="ap-rd-p">${d.right}/${d.of} · ${pct}%</span></div>`; }).join('')}</section>
      <section class="ap-review"><div class="ap-review-h"><h2>Review the questions</h2><button type="button" class="btn sm ghost" data-toggle>${only ? 'Show all questions' : 'Show only my mistakes'}</button></div>
        ${marks.map(([x, ok], i) => { const q = QI[x.id]; if (only && ok) return ''; const mine = x.a.length ? x.a.map(a => q.opts[a]).join(' · ') : 'No answer'; return `<div class="ap-rv ${ok ? 'ok' : 'bad'}"><p class="ap-qt"><span class="ap-qn">${i + 1}</span>${q.text}</p><p class="ap-rv-a"><b>Your answer:</b> ${mine}</p>${ok ? '' : `<p class="ap-rv-a"><b>Correct:</b> ${q.opts.slice(0, q.n).join(' · ')}</p>`}<p class="ap-rv-e">${q.expl}</p><a href="#aplus-${q.obj}">Lesson ${q.obj.split('-')[1]}: ${esc(objOf(q.obj).title)} →</a></div>`; }).join('') || '<p>No mistakes. Excellent.</p>'}
      </section></div>`;
    $('[data-toggle]', root).addEventListener('click', () => { only = !only; paint(); });
    // The "take another" link goes to the same address; render the intro directly.
    $('[data-again]', root).addEventListener('click', e => { e.preventDefault(); renderExam(root, r.exam); window.scrollTo(0, 0); });
  };
  paint();
  window.scrollTo(0, 0);
  if (pass) toast(`${ex.name} mock passed · ${score}`, done().has('mock-c1') && done().has('mock-c2') ? 'Both mocks passed. You are ready to book the real exams.' : 'Now pass the other core’s mock too.', { tag: 'PASS', link: ['#aplus', 'See the track'], ms: 8000 });
}

// ── Performance-based questions ─────────────────────────────────────────────
function renderPBQ(root, p) {
  const ex = EXAMS[p.exam], list = PBQ.filter(x => x.exam === p.exam), i = list.indexOf(p), next = list[i + 1] || PBQ.find(x => x.exam !== p.exam && !done().has('pbq-' + x.id));
  const o = objOf(p.obj);
  let state;
  const reset = () => {
    if (p.type === 'match') state = p.rows.map(() => '');
    if (p.type === 'order') { do state = shuffle(p.items.map((_, k) => k)); while (state.every((v, k) => v === k)); }
    if (p.type === 'pick') state = p.items.map(() => false);
    if (p.type === 'config') state = { ...p.start };
  };
  reset();
  root.innerHTML = `<div class="wrap ap ap-pbq-page" data-track="apl">
    <nav class="ap-crumb"><a href="#aplus">← A+ Exam Prep</a><span>${ex.name} · Performance-based question ${i + 1} of ${list.length}</span></nav>
    <header class="ap-lh"><p class="pg-eye">${TYPE[p.type]} · ${ex.name} objective ${o ? o.no : ''}</p><h1>${esc(p.title)}</h1><p class="ap-sum">${p.brief}</p>
      <p class="ap-meta"><span>~${p.mins} min</span>${done().has('pbq-' + p.id) ? '<span class="lx-badge">Solved</span>' : ''}${o ? `<a href="#aplus-${o.id}">Lesson: ${esc(o.title)}</a>` : ''}</p></header>
    <div class="ap-card ap-pbq"></div>
    <div class="ap-qbar"><button type="button" class="btn" data-check>Check my answer</button><button type="button" class="btn ghost" data-reset>Reset</button><button type="button" class="btn ghost" data-show>Show the answer</button><p class="ap-res" role="status"></p></div>
    <div class="ap-pass" hidden></div>
  </div>`;
  const box = $('.ap-pbq', root), res = $('.ap-res', root), pass = $('.ap-pass', root);
  let shown = false;
  const paint = () => {
    if (p.type === 'match') box.innerHTML = `<table class="ap-match"><tbody>${p.rows.map(([label], k) => `<tr data-k="${k}"><th scope="row">${esc(label)}</th><td><select data-k="${k}" aria-label="${esc(label)}"><option value="">Choose…</option>${p.opts.map(v => `<option${state[k] === v ? ' selected' : ''}>${esc(v)}</option>`).join('')}</select><span class="ap-fix"></span></td></tr>`).join('')}</tbody></table>`;
    if (p.type === 'order') box.innerHTML = `<ol class="ap-order">${state.map((it, k) => `<li data-k="${k}"><span class="ap-on">${k + 1}</span><span class="ap-ot">${esc(p.items[it])}</span><span class="ap-ob"><button type="button" data-up="${k}" aria-label="Move up"${k ? '' : ' disabled'}>↑</button><button type="button" data-down="${k}" aria-label="Move down"${k < state.length - 1 ? '' : ' disabled'}>↓</button></span></li>`).join('')}</ol>`;
    if (p.type === 'pick') box.innerHTML = `${p.email ? `<div class="ap-mail"><p><b>From:</b> ${p.email.from}</p><p><b>Subject:</b> ${p.email.subject}</p><div class="ap-mail-b">${p.email.body}</div></div>` : ''}<div class="ap-picks">${p.items.map(([t], k) => `<label class="ap-o"><input type="checkbox" data-k="${k}"${state[k] ? ' checked' : ''}><span>${esc(t)}</span></label>`).join('')}</div>`;
    if (p.type === 'config') box.innerHTML = `<div class="ap-dev"><p class="ap-dev-h">${esc(p.device)}</p><div class="ap-dev-g">${p.fields.map(f => `<label class="ap-fld" data-k="${f.k}"><span>${esc(f.label)}</span>${f.kind === 'select' ? `<select data-f="${f.k}">${f.opts.map(v => `<option${state[f.k] === v ? ' selected' : ''}>${esc(v)}</option>`).join('')}</select>` : `<input type="text" data-f="${f.k}" value="${esc(state[f.k] ?? '')}" placeholder="${esc(f.ph || '')}" autocomplete="off" spellcheck="false">`}<small class="ap-fix"></small></label>`).join('')}</div></div>`;
    res.textContent = ''; shown = false;
  };
  const grade = () => {
    if (p.type === 'match') return p.rows.map(([, a], k) => state[k] === a);
    if (p.type === 'order') return state.map((it, k) => it === k);
    if (p.type === 'pick') return p.items.map(([, ok], k) => state[k] === ok);
    if (p.type === 'config') return p.fields.map(f => { try { return !!f.check(state[f.k] ?? '', state); } catch (e) { return false; } });
  };
  const mark = (marks, withAnswers) => {
    if (p.type === 'match') $$('tr', box).forEach((tr, k) => { tr.className = marks[k] ? 'ok' : 'bad'; $('.ap-fix', tr).textContent = withAnswers && !marks[k] ? `Answer: ${p.rows[k][1]}` : ''; });
    if (p.type === 'order') $$('li', box).forEach((li, k) => { li.classList.toggle('ok', marks[k]); li.classList.toggle('bad', !marks[k]); });
    if (p.type === 'pick') $$('.ap-o', box).forEach((l, k) => { l.classList.toggle('right', p.items[k][1] && (state[k] || withAnswers)); l.classList.toggle('wrong', !marks[k] && state[k]); l.classList.toggle('missed', withAnswers && p.items[k][1] && !state[k]); });
    if (p.type === 'config') p.fields.forEach((f, k) => { const el = $(`[data-k="${f.k}"]`, box); el.classList.toggle('ok', marks[k]); el.classList.toggle('bad', !marks[k]); $('.ap-fix', el).textContent = withAnswers && !marks[k] ? `Should be: ${f.want}` : ''; });
  };
  paint();
  box.addEventListener('change', e => {
    const t = e.target;
    if (p.type === 'match' && t.dataset.k != null) state[+t.dataset.k] = t.value;
    if (p.type === 'pick' && t.dataset.k != null) state[+t.dataset.k] = t.checked;
    if (p.type === 'config' && t.dataset.f) state[t.dataset.f] = t.value;
  });
  box.addEventListener('input', e => { if (p.type === 'config' && e.target.dataset.f) state[e.target.dataset.f] = e.target.value; });
  box.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || p.type !== 'order') return;
    const k = b.dataset.up != null ? +b.dataset.up : +b.dataset.down, j = b.dataset.up != null ? k - 1 : k + 1;
    [state[k], state[j]] = [state[j], state[k]]; paint();
    $(`[data-${b.dataset.up != null ? 'up' : 'down'}="${j}"]`, box)?.focus() || $(`li[data-k="${j}"] button:not([disabled])`, box)?.focus();
  });
  $('[data-check]', root).addEventListener('click', () => {
    const marks = grade(), n = marks.filter(Boolean).length, all = n === marks.length;
    mark(marks, shown);
    res.innerHTML = `<b class="${all ? 'ok' : 'bad'}">${n} of ${marks.length} correct.</b> ${all ? 'Solved.' : 'Fix the ones marked in red and check again.'}`;
    if (all && !shown) {
      if (!done().has('pbq-' + p.id)) { OpsAPlus.add('pbq-' + p.id); emit('pbq-' + p.id); }
      pass.hidden = false;
      pass.innerHTML = `<p>${tick} <b>Solved.</b></p>${next ? `<a class="btn" href="#aplus-pbq-${next.id}">Next PBQ: ${esc(next.title)} →</a>` : ''}<a class="btn ghost" href="#aplus">Back to the track</a>`;
    } else if (all && shown) res.innerHTML += ' Reset and solve it on your own to count it.';
  });
  $('[data-reset]', root).addEventListener('click', () => { reset(); paint(); pass.hidden = true; });
  $('[data-show]', root).addEventListener('click', () => {
    shown = true;
    if (p.type === 'order') { state = p.items.map((_, k) => k); paint(); shown = true; mark(state.map(() => true), true); res.textContent = 'This is the correct order. Reset to try it yourself.'; return; }
    mark(grade(), true); res.textContent = 'The correct answers are shown. Reset to solve it yourself.';
  });
}

// ── Home page banner ────────────────────────────────────────────────────────
function promo(el) {
  if (!el) return;
  const c = counts(), next = nextObj(), n = c.obj + c.pbq + c.mock, of = OBJ.length + PBQ.length + 2;
  const segs = Object.values(EXAMS).flatMap(ex => ex.doms.map((_, i) => { const os = OBJ.filter(o => o.exam === ex.id && o.dom === i + 1); return os.filter(o => done().has(o.id)).length / os.length; }));
  el.innerHTML = `<a class="lx-promo" data-track="apl" href="#aplus${next && c.obj ? '-' + next.id : ''}">
    <div class="lx-pt"><div><h2>${n ? (n < of ? 'Keep preparing for CompTIA A+' : 'A+ exam prep complete') : 'New: CompTIA A+ exam prep'}</h2>
      <p>${n ? (next ? `${c.obj} of ${OBJ.length} objectives, ${c.pbq} of ${PBQ.length} PBQs, ${c.mock} of 2 mocks passed. Next: <b>${EXAMS[next.exam].name} ${next.no} ${esc(next.title)}</b>.` : `All objectives done. ${c.pbq} of ${PBQ.length} PBQs and ${c.mock} of 2 mocks passed.`) : `Core 1 and Core 2: a lesson for all ${OBJ.length} objectives, ${Q.length} practice questions, ${PBQ.length} hands-on PBQs and timed mock exams.`}</p></div></div>
    <div class="lx-pm"><span class="lx-bar" aria-hidden="true">${segs.map(f => `<span><i style="width:${f * 100}%"></i></span>`).join('')}</span><span class="btn">${n ? 'Continue' : 'Start'}</span></div>
  </a>`;
}

function render(root, sub) {
  clearInterval(timer);
  sub = sub || '';
  const o = OBJ.find(x => x.id === sub);
  if (o) { renderLesson(root, o); return `${EXAMS[o.exam].name} ${o.no} ${o.title} · A+ Exam Prep`; }
  if (sub === 'practice' || sub.startsWith('practice-')) { renderPractice(root, sub.slice(9)); return 'Practice questions · A+ Exam Prep'; }
  if (sub.startsWith('exam-') && EXAMS[sub.slice(5)]) { renderExam(root, sub.slice(5)); return `${EXAMS[sub.slice(5)].name} mock exam · A+ Exam Prep`; }
  const p = sub.startsWith('pbq-') && PBQ.find(x => x.id === sub.slice(4));
  if (p) { renderPBQ(root, p); return `${p.title} · A+ Exam Prep`; }
  renderTrack(root);
  return 'A+ Exam Prep';
}

window.OpsAPlusCourse = { render, promo, LESSONS: OBJ, ITEMS, PBQ, QUESTIONS: Q, EXAMS, count: () => counts().obj, counts, total: () => OBJ.length + PBQ.length + 2 };
})();
