// Ops Lab admin dashboard (#admin): every learner with an account, what they have enrolled in, what they have
// finished, their IT level, stars, badges and certificates. Website only. Access is checked in the database:
// the ops_admin_learners() function (supabase/admin.sql) only answers accounts listed in public.admins, so
// this page shows nothing to anyone else even if they open #admin.
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const publicSite = typeof window.claude?.use !== 'function';
const DAY = 864e5;

// ── Courses and tracks, in the order the site shows them ───────────────────
const { CASES, LEVELS } = OpsCases;
const order = LEVELS.flatMap(l => l.ids);
const casesOf = t => order.map(id => CASES.find(c => c.id === id)).filter(c => c && c.track === t).map(c => ({ id: c.id, title: c.title }));
const lessonsOf = C => C.LESSONS.map(l => ({ id: l.id, title: `${l.no ? l.no + ' ' : ''}${l.title}` }));
const COURSES = [
  { id: 'linux', name: 'Learn Linux', g: 'IT & Linux', t: 'lnx', key: 'linux', items: lessonsOf(OpsLinuxCourse), href: '#linux' },
  { id: 'it', name: 'IT Support', g: 'IT & Linux', t: 'it', key: 'solved', cases: true, items: casesOf('it'), href: '#support' },
  { id: 'sys', name: 'Sysadmin', g: 'IT & Linux', t: 'sys', key: 'solved', cases: true, items: casesOf('sys'), href: '#sysadmin' },
  { id: 'net', name: 'Network', g: 'IT & Linux', t: 'net', key: 'solved', cases: true, items: casesOf('net'), href: '#network' },
  { id: 'sec', name: 'Security', g: 'IT & Linux', t: 'sec', key: 'solved', cases: true, items: casesOf('sec'), href: '#security' },
  { id: 'aplus', name: 'A+ Exam Prep', g: 'IT & Linux', t: 'apl', key: 'aplus', items: OpsAPlusCourse.ITEMS(), href: '#aplus' },
  { id: 'netplus', name: 'Network+ Exam Prep', g: 'IT & Linux', t: 'npl', key: 'netplus', items: OpsNetPlusCourse.ITEMS(), href: '#netplus' },
  { id: 'secplus', name: 'Security+ Exam Prep', g: 'IT & Linux', t: 'spl', key: 'secplus', items: OpsSecPlusCourse.ITEMS(), href: '#secplus' },
  { id: 'design', name: 'Graphic Design', g: 'Creative', t: 'gfx', key: 'design', items: lessonsOf(OpsDesignCourse), href: '#design' },
  { id: 'canva', name: 'Designing in Canva', g: 'Creative', t: 'gfx', key: 'canva', items: lessonsOf(OpsCanvaCourse), href: '#canva' },
  { id: 'photo', name: 'Photography', g: 'Creative', t: 'pho', key: 'photo', items: lessonsOf(OpsPhotoCourse), href: '#photo' },
  { id: 'entre', name: 'Entrepreneurship', g: 'Business', t: 'ent', key: 'entre', items: lessonsOf(OpsEntreCourse), href: '#entrepreneur' },
  { id: 'lead', name: 'Business Leadership', g: 'Business', t: 'ldr', key: 'lead', items: lessonsOf(OpsLeadCourse), href: '#leadership' },
  { id: 'pm', name: 'Project Management', g: 'Business', t: 'pm', key: 'pm', items: lessonsOf(OpsPMCourse), href: '#projects' },
  { id: 'marketing', name: 'Digital Marketing', g: 'Business', t: 'mkt', key: 'marketing', items: lessonsOf(OpsMarketingCourse), href: '#marketing' },
];
const CERT_NAME = Object.fromEntries((window.OpsCertsUI?.CERTS || []).map(c => [c.id, c.title]));
const isStar = s => [1, 2, 3].includes(s?.stars);
const date = v => { const d = v ? new Date(v) : null; return d && !isNaN(d) ? d : null; };

// ── One learner, worked out from their saved progress ──────────────────────
function learner(r) {
  const d = r.progress && typeof r.progress === 'object' ? r.progress : {};
  const set = k => new Set(Array.isArray(d[k]) ? d[k].filter(x => typeof x === 'string') : []);
  const sets = {}; for (const C of COURSES) sets[C.key] ||= set(C.key);
  const scores = d.scores && typeof d.scores === 'object' ? d.scores : {};
  const certs = {}; if (d.certs && typeof d.certs === 'object') for (const [k, v] of Object.entries(d.certs)) if (typeof v === 'string') certs[k] = v;
  const courses = {}; let done = 0, of = 0, started = 0, finished = 0, lessons = 0;
  for (const C of COURSES) {
    const s = sets[C.key], n = C.items.filter(i => s.has(i.id)).length, cert = certs[C.id] || null;
    let stars = null;
    if (C.cases) { const got = C.items.map(i => scores[i.id]).filter(isStar).map(x => x.stars); stars = got.length ? got.reduce((a, b) => a + b, 0) / got.length : null; }
    const status = n >= C.items.length || cert ? 'done' : n > 0 ? 'active' : 'none';
    courses[C.id] = { done: n, of: C.items.length, pct: n / C.items.length, status, stars, cert };
    done += n; of += C.items.length; if (status !== 'none') started++; if (status === 'done') finished++; if (!C.cases) lessons += n;
  }
  const solved = [...sets.solved].filter(id => CASES.some(c => c.id === id)).length;
  const level = Math.min(LEVELS.length, 1 + Math.floor(solved / 5));
  const runs = Object.values(scores).filter(isStar);
  const name = typeof d.profile?.name === 'string' ? d.profile.name.trim().slice(0, 48) : '';
  const active = date(r.progress_updated);
  return {
    id: String(r.user_id || ''), email: String(r.email || ''), name, joined: date(r.joined), signIn: date(r.last_sign_in), active, confirmed: !!r.confirmed,
    courses, solved, level, stars: runs.reduce((n, x) => n + x.stars, 0), avgStars: runs.length ? runs.reduce((n, x) => n + x.stars, 0) / runs.length : null,
    lessons, badges: set('ach'), certs, overall: of ? done / of : 0, started, finished, hasData: !!r.progress, sets,
  };
}

// ── State ───────────────────────────────────────────────────────────────────
const st = { user: null, admin: null, setup: false, loading: false, err: null, list: null, at: null, q: '', filter: 'all', sort: 'active', dir: -1, root: null, sub: '' };
const acct = () => window.OpsAccount || null;
function setButton() { const b = $('#admin-btn'); if (b) b.hidden = !st.admin; }

// Ask the database once per signed-in account whether it is an admin.
let pending = null;
function checkAccess() {
  const a = acct(), u = a?.user || null, id = u?.id || null;
  if (id === st.user && (st.admin !== null || pending)) return pending || Promise.resolve();
  st.user = id; st.admin = null; st.setup = false; st.list = null; st.err = null; setButton();
  if (!u || typeof a.rpc !== 'function') { st.admin = u ? false : null; setButton(); return Promise.resolve(); }
  const p = pending = (async () => {
    const { data, error } = await a.rpc('ops_is_admin');
    if (id !== st.user) return; // signed out or switched while we waited
    if (error) { st.admin = false; st.setup = error.code === 'PGRST202' || /ops_is_admin/.test(error.message || ''); }
    else st.admin = data === true;
    setButton(); paint();
  })().catch(() => { if (id === st.user) { st.admin = false; setButton(); paint(); } }).finally(() => { if (pending === p) pending = null; });
  return p;
}
async function load() {
  const a = acct(); if (!a || st.loading) return;
  st.loading = true; st.err = null; paint();
  try {
    const rows = [], page = 1000;
    for (let from = 0; ; from += page) {
      const { data, error } = await a.rpc('ops_admin_learners', undefined, [from, from + page - 1]);
      if (error) throw error;
      rows.push(...(data || []));
      if (!data || data.length < page) break;
    }
    st.list = rows.map(learner); st.at = new Date();
  } catch (e) { st.err = e?.message || 'Couldn’t load learners.'; }
  st.loading = false; paint();
}

// ── Small pieces ────────────────────────────────────────────────────────────
const fmt = d => d ? d.toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
function ago(d) {
  if (!d) return '—';
  const s = (Date.now() - d) / 1000;
  if (s < 60) return 'just now'; if (s < 3600) return `${Math.floor(s / 60)} min ago`; if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  const days = Math.floor(s / 86400); if (days < 30) return `${days} day${days === 1 ? '' : 's'} ago`;
  return fmt(d);
}
const pct = x => `${Math.round(x * 100)}%`;
const starTxt = x => x == null ? '—' : `★ ${x.toFixed(1)}`;
const who = l => l.name || l.email.split('@')[0] || 'Learner';
const initials = l => who(l).split(/[\s._-]+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || '?';
const bar = (x, t) => `<span class="ad-bar"${t ? ` data-track="${t}"` : ''}><i style="width:${Math.max(0, Math.min(100, x * 100)).toFixed(1)}%"></i></span>`;
const STATUS = { done: ['Completed', 'ok'], active: ['In progress', 'mid'], none: ['Not started', 'off'] };
const pill = s => `<span class="ad-pill ${STATUS[s][1]}">${STATUS[s][0]}</span>`;
const lvlName = n => LEVELS[n - 1]?.name || '';

function courseStats(C, list) {
  const rows = list.map(l => l.courses[C.id]);
  const enrolled = rows.filter(r => r.status !== 'none'), completed = rows.filter(r => r.status === 'done');
  const stars = enrolled.map(r => r.stars).filter(x => x != null);
  return {
    enrolled: enrolled.length, completed: completed.length, active: enrolled.length - completed.length,
    rate: enrolled.length ? completed.length / enrolled.length : 0,
    avg: enrolled.length ? enrolled.reduce((n, r) => n + r.pct, 0) / enrolled.length : 0,
    stars: stars.length ? stars.reduce((a, b) => a + b, 0) / stars.length : null,
    certs: rows.filter(r => r.cert).length,
  };
}

// ── Views ───────────────────────────────────────────────────────────────────
function shell(body, tab) {
  const n = st.list?.length ?? 0;
  const tabs = [['', 'Overview'], ['courses', 'Courses'], ['learners', 'Learners']];
  return `<div class="wrap pg ad">
    <header class="ad-head">
      <div><p class="pg-eye">Admin</p><h1 class="pg-h2">Learner dashboard</h1>
        <p class="ad-sub">${n} learner${n === 1 ? '' : 's'} with an account${st.at ? ` · updated ${st.at.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : ''}</p></div>
      <div class="ad-actions"><button type="button" class="btn ghost" data-ad="refresh"${st.loading ? ' disabled' : ''}>${st.loading ? 'Loading…' : 'Refresh'}</button><button type="button" class="btn" data-ad="csv"${n ? '' : ' disabled'}>Export CSV</button></div>
    </header>
    <nav class="ad-tabs" aria-label="Admin sections">${tabs.map(([k, l]) => `<a href="#admin${k ? '-' + k : ''}"${tab === k ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
    ${body}
  </div>`;
}
function note(title, text, extra = '') {
  return `<div class="wrap pg ad"><div class="ad-gate"><p class="pg-eye">Admin</p><h1 class="pg-h2">${title}</h1><p class="pg-sub">${text}</p>${extra}</div></div>`;
}

function overview(list) {
  const now = Date.now();
  const active7 = list.filter(l => l.active && now - l.active < 7 * DAY).length;
  const active30 = list.filter(l => l.active && now - l.active < 30 * DAY).length;
  const new30 = list.filter(l => l.joined && now - l.joined < 30 * DAY).length;
  const stats = COURSES.map(C => [C, courseStats(C, list)]);
  const enrol = stats.reduce((n, [, s]) => n + s.enrolled, 0), comp = stats.reduce((n, [, s]) => n + s.completed, 0);
  const certs = list.reduce((n, l) => n + Object.keys(l.certs).length, 0);
  const noProgress = list.filter(l => l.started === 0).length;
  const kpi = [[list.length, 'Learners', `${new30} joined in the last 30 days`], [active7, 'Active this week', `${active30} in the last 30 days`], [enrol, 'Enrolments', `${noProgress} learner${noProgress === 1 ? ' hasn’t' : 's haven’t'} started anything`], [comp, 'Completions', enrol ? `${pct(comp / enrol)} of enrolments` : '—'], [certs, 'Certificates earned', ''], [list.length ? (list.reduce((n, l) => n + l.level, 0) / list.length).toFixed(1) : '—', 'Average IT level', `of ${LEVELS.length} levels`]];
  // New learners per week, last 12 weeks (weeks start on Monday).
  const start = new Date(); start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - ((start.getDay() + 6) % 7) - 7 * 11);
  const weeks = Array.from({ length: 12 }, (_, i) => ({ from: new Date(+start + i * 7 * DAY), n: 0, a: 0 }));
  for (const l of list) {
    if (l.joined && l.joined >= start) weeks[Math.min(11, Math.floor((l.joined - start) / (7 * DAY)))].n++;
    if (l.active && l.active >= start) weeks[Math.min(11, Math.floor((l.active - start) / (7 * DAY)))].a++;
  }
  const max = Math.max(1, ...weeks.map(w => Math.max(w.n, w.a)));
  const chart = `<div class="ad-chart" role="img" aria-label="New and active learners per week for the last 12 weeks">
      ${weeks.map(w => `<div class="ad-col" title="Week of ${fmt(w.from)}: ${w.n} new, ${w.a} last active"><div class="ad-colbars"><i class="n" style="height:${(w.n / max * 100).toFixed(1)}%"></i><i class="a" style="height:${(w.a / max * 100).toFixed(1)}%"></i></div><span>${w.from.toLocaleDateString([], { day: 'numeric', month: 'short' })}</span></div>`).join('')}
    </div><p class="ad-legend"><span class="n">New learners</span><span class="a">Last active that week</span><span class="ad-max">Top of chart: ${max}</span></p>`;
  const top = Math.max(1, ...stats.map(([, s]) => s.enrolled));
  const pop = stats.map(([C, s]) => `<a class="ad-pop" href="#admin-course-${C.id}" data-track="${C.t}"><span class="ad-pop-n">${esc(C.name)}</span><span class="ad-pop-b"><i class="e" style="width:${(s.enrolled / top * 100).toFixed(1)}%"></i><i class="c" style="width:${(s.completed / top * 100).toFixed(1)}%"></i></span><span class="ad-pop-v"><b>${s.enrolled}</b> / ${s.completed}</span></a>`).join('');
  const recent = list.filter(l => l.active).sort((a, b) => b.active - a.active).slice(0, 8);
  return `<dl class="ad-kpis">${kpi.map(([v, l, s]) => `<div><dt>${l}</dt><dd>${v}</dd>${s ? `<span>${esc(s)}</span>` : ''}</div>`).join('')}</dl>
    <div class="ad-two">
      <section class="ad-card"><h2>Learners per week</h2>${chart}</section>
      <section class="ad-card"><h2>Recently active</h2>${recent.length ? `<ul class="ad-recent">${recent.map(l => `<li><a href="#admin-learner-${esc(l.id)}"><span class="ad-av">${esc(initials(l))}</span><span><b>${esc(who(l))}</b><small>${esc(l.email)}</small></span><span class="ad-when">${ago(l.active)}</span></a></li>`).join('')}</ul>` : '<p class="ad-empty">No activity yet.</p>'}</section>
    </div>
    <section class="ad-card"><div class="ad-card-h"><h2>Enrolled and completed, by course</h2><p class="ad-legend"><span class="e">Enrolled</span><span class="c">Completed</span></p></div><div class="ad-pops">${pop}</div></section>
    <p class="ad-fine">Enrolled means the learner has finished at least one lesson or case in that course. Only learners with an account appear here: people who use the site without signing in keep their progress in their own browser.</p>`;
}

function courses(list) {
  const groups = [...new Set(COURSES.map(C => C.g))];
  return `<section class="ad-card ad-flush"><div class="ad-scroll"><table class="ad-table">
    <thead><tr><th>Course</th><th class="num">Enrolled</th><th class="num">In progress</th><th class="num">Completed</th><th>Completion rate</th><th class="num">Avg progress</th><th class="num">Avg stars</th><th class="num">Certificates</th></tr></thead>
    ${groups.map(g => `<tbody><tr class="ad-grp"><th colspan="8">${esc(g)}</th></tr>${COURSES.filter(C => C.g === g).map(C => { const s = courseStats(C, list); return `<tr data-href="#admin-course-${C.id}" data-track="${C.t}"><td><a href="#admin-course-${C.id}"><i class="ad-dot"></i>${esc(C.name)}</a><small>${C.items.length} ${C.cases ? 'cases' : 'lessons'}</small></td><td class="num">${s.enrolled}</td><td class="num">${s.active}</td><td class="num">${s.completed}</td><td><span class="ad-rate">${bar(s.rate, C.t)}<b>${s.enrolled ? pct(s.rate) : '—'}</b></span></td><td class="num">${s.enrolled ? pct(s.avg) : '—'}</td><td class="num">${C.cases ? starTxt(s.stars) : '<span class="ad-na">n/a</span>'}</td><td class="num">${s.certs}</td></tr>`; }).join('')}</tbody>`).join('')}
  </table></div></section>
  <p class="ad-fine">Course lessons are pass or fail: a lesson counts once every task in it works. IT cases also earn 1 to 3 stars (3 = solved without hints, 1 = solved with the step-by-step walkthrough), so stars are the grade for the IT tracks.</p>`;
}

function course(C, list) {
  const s = courseStats(C, list);
  const rows = list.filter(l => l.courses[C.id].status !== 'none').sort((a, b) => b.courses[C.id].pct - a.courses[C.id].pct || (b.active || 0) - (a.active || 0));
  const funnel = C.items.map(i => [i, list.filter(l => hasItem(l, C, i.id)).length]);
  const fmax = Math.max(1, s.enrolled);
  return `<p class="ad-crumb"><a href="#admin-courses">← All courses</a></p>
    <div class="ad-title" data-track="${C.t}"><i class="ad-dot"></i><h2>${esc(C.name)}</h2><span>${esc(C.g)} · ${C.items.length} ${C.cases ? 'cases' : 'lessons'}</span><a class="ad-open" href="${C.href}">Open the course →</a></div>
    <dl class="ad-kpis">${[[s.enrolled, 'Enrolled'], [s.active, 'In progress'], [s.completed, 'Completed'], [s.enrolled ? pct(s.rate) : '—', 'Completion rate'], [s.enrolled ? pct(s.avg) : '—', 'Average progress'], [C.cases ? starTxt(s.stars) : s.certs, C.cases ? 'Average stars' : 'Certificates']].map(([v, l]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}</dl>
    <div class="ad-two">
      <section class="ad-card"><h2>Learners (${rows.length})</h2>${rows.length ? `<div class="ad-scroll"><table class="ad-table ad-compact"><thead><tr><th>Learner</th><th>Progress</th><th>Status</th>${C.cases ? '<th class="num">Stars</th>' : ''}<th>Certificate</th><th>Last active</th></tr></thead><tbody>
        ${rows.map(l => { const d = l.courses[C.id]; return `<tr data-href="#admin-learner-${esc(l.id)}"><td><a href="#admin-learner-${esc(l.id)}">${esc(who(l))}</a><small>${esc(l.email)}</small></td><td><span class="ad-rate">${bar(d.pct, C.t)}<b>${d.done}/${d.of}</b></span></td><td>${pill(d.status)}</td>${C.cases ? `<td class="num">${starTxt(d.stars)}</td>` : ''}<td>${d.cert ? fmt(date(d.cert)) : '—'}</td><td>${ago(l.active)}</td></tr>`; }).join('')}
        </tbody></table></div>` : '<p class="ad-empty">Nobody has started this course yet.</p>'}</section>
      <section class="ad-card"><h2>Where learners get to</h2><p class="ad-legend">How many of the ${s.enrolled} enrolled learners finished each ${C.cases ? 'case' : 'lesson'}.</p>
        <ol class="ad-funnel">${funnel.map(([i, n]) => `<li><span class="ad-fn">${esc(i.title)}</span>${bar(n / fmax, C.t)}<b>${n}</b></li>`).join('')}</ol></section>
    </div>`;
}
// Whether a learner finished one item (lesson or case) of a course.
const hasItem = (l, C, id) => l.sets[C.key].has(id);

function learnersView() {
  return `<section class="ad-card ad-flush">
      <div class="ad-tools"><label class="vh" for="ad-q">Search learners</label><input id="ad-q" type="search" placeholder="Search by name or email" value="${esc(st.q)}" autocomplete="off" spellcheck="false">
        <div class="ad-filter" role="group" aria-label="Show">${[['all', 'All'], ['active', 'Active this week'], ['cert', 'Has a certificate'], ['idle', 'Not started']].map(([k, l]) => `<button type="button" data-filter="${k}" aria-pressed="${st.filter === k}">${l}</button>`).join('')}</div></div>
      <div class="ad-scroll" id="ad-lt">${learnerTable()}</div>
    </section>`;
}
const SORTS = { name: l => who(l).toLowerCase(), joined: l => +l.joined || 0, active: l => +l.active || 0, level: l => l.level * 1000 + l.solved, stars: l => l.stars, lessons: l => l.lessons, courses: l => l.finished * 100 + l.started, certs: l => Object.keys(l.certs).length, overall: l => l.overall };
function filtered() {
  const q = st.q.trim().toLowerCase(), now = Date.now();
  let rows = st.list.filter(l => !q || l.email.toLowerCase().includes(q) || l.name.toLowerCase().includes(q));
  if (st.filter === 'active') rows = rows.filter(l => l.active && now - l.active < 7 * DAY);
  if (st.filter === 'cert') rows = rows.filter(l => Object.keys(l.certs).length);
  if (st.filter === 'idle') rows = rows.filter(l => l.started === 0);
  const f = SORTS[st.sort] || SORTS.active;
  return rows.sort((a, b) => { const x = f(a), y = f(b); return (x < y ? -1 : x > y ? 1 : 0) * st.dir; });
}
function learnerTable() {
  const rows = filtered();
  const th = (k, l, cls = '') => `<th class="${cls}" aria-sort="${st.sort === k ? (st.dir > 0 ? 'ascending' : 'descending') : 'none'}"><button type="button" data-sort="${k}">${l}${st.sort === k ? (st.dir > 0 ? ' ↑' : ' ↓') : ''}</button></th>`;
  return `<table class="ad-table"><thead><tr>${th('name', 'Learner')}${th('joined', 'Joined')}${th('active', 'Last active')}${th('level', 'IT level')}${th('stars', 'Stars', 'num')}${th('lessons', 'Lessons', 'num')}${th('courses', 'Courses done', 'num')}${th('certs', 'Certificates', 'num')}${th('overall', 'Overall')}</tr></thead>
    <tbody>${rows.length ? rows.map(l => `<tr data-href="#admin-learner-${esc(l.id)}"><td><a class="ad-who" href="#admin-learner-${esc(l.id)}"><span class="ad-av">${esc(initials(l))}</span><span><b>${esc(who(l))}</b><small>${esc(l.email)}${l.confirmed ? '' : ' · unconfirmed'}</small></span></a></td><td>${fmt(l.joined)}</td><td>${ago(l.active)}</td><td>${l.level} <small>${esc(lvlName(l.level))}</small></td><td class="num">${l.stars}</td><td class="num">${l.lessons}</td><td class="num">${l.finished} <small>of ${l.started} started</small></td><td class="num">${Object.keys(l.certs).length}</td><td><span class="ad-rate">${bar(l.overall)}<b>${pct(l.overall)}</b></span></td></tr>`).join('') : '<tr><td colspan="9" class="ad-empty">No learners match.</td></tr>'}</tbody></table>
    <p class="ad-count">${rows.length} of ${st.list.length} learner${st.list.length === 1 ? '' : 's'}</p>`;
}

function learnerView(l) {
  if (!l) return `<p class="ad-crumb"><a href="#admin-learners">← All learners</a></p><p class="ad-empty">That learner isn’t in the list. They may have deleted their account.</p>`;
  const ach = window.OpsAchievements?.list || [];
  const badges = ach.filter(a => l.badges.has(a[0]));
  const certs = Object.entries(l.certs).sort((a, b) => a[1] < b[1] ? -1 : 1);
  return `<p class="ad-crumb"><a href="#admin-learners">← All learners</a></p>
    <div class="ad-person"><span class="ad-av big">${esc(initials(l))}</span><div><h2>${esc(who(l))}</h2><p>${esc(l.email)}${l.confirmed ? '' : ' · <b>email not confirmed</b>'}</p></div>
      <dl class="ad-meta"><div><dt>Joined</dt><dd>${fmt(l.joined)}</dd></div><div><dt>Last active</dt><dd>${ago(l.active)}</dd></div><div><dt>Last sign-in</dt><dd>${ago(l.signIn)}</dd></div></dl></div>
    <dl class="ad-kpis">${[[`${l.level}<small> of ${LEVELS.length}</small>`, 'IT level', lvlName(l.level)], [l.solved, 'Cases solved', `of ${CASES.length}`], [l.stars, 'Stars', l.avgStars == null ? '' : `${l.avgStars.toFixed(1)} per case`], [l.lessons, 'Lessons finished', ''], [badges.length, 'Badges', `of ${ach.length}`], [certs.length, 'Certificates', '']].map(([v, k, s]) => `<div><dt>${k}</dt><dd>${v}</dd>${s ? `<span>${esc(s)}</span>` : ''}</div>`).join('')}</dl>
    <section class="ad-card ad-flush"><div class="ad-scroll"><table class="ad-table"><thead><tr><th>Course</th><th>Progress</th><th>Status</th><th class="num">Grade</th><th>Certificate</th></tr></thead><tbody>
      ${COURSES.map(C => { const d = l.courses[C.id]; return `<tr data-track="${C.t}"><td><a href="#admin-course-${C.id}"><i class="ad-dot"></i>${esc(C.name)}</a></td><td><span class="ad-rate">${bar(d.pct, C.t)}<b>${d.done}/${d.of}</b></span></td><td>${pill(d.status)}</td><td class="num">${C.cases ? starTxt(d.stars) : d.status === 'none' ? '—' : pct(d.pct)}</td><td>${d.cert ? fmt(date(d.cert)) : '—'}</td></tr>`; }).join('')}
    </tbody></table></div></section>
    <div class="ad-two">
      <section class="ad-card"><h2>Certificates</h2>${certs.length ? `<ul class="ad-list">${certs.map(([k, v]) => `<li><b>${esc(CERT_NAME[k] || k)}</b><span>${fmt(date(v))}</span></li>`).join('')}</ul>` : '<p class="ad-empty">None yet.</p>'}</section>
      <section class="ad-card"><h2>Badges</h2>${badges.length ? `<ul class="ad-badges">${badges.map(a => `<li title="${esc(a[2])}">${esc(a[1])}</li>`).join('')}</ul>` : '<p class="ad-empty">None yet.</p>'}</section>
    </div>
    <p class="ad-fine">Grade: stars for IT tracks (average per solved case, out of 3); share of lessons passed for courses.</p>`;
}

// ── Render ──────────────────────────────────────────────────────────────────
function paint() { if (st.root && !$('#v-admin')?.hidden) render(st.root, st.sub); }
function render(root, sub = '') {
  st.root = root; st.sub = sub || '';
  const a = acct();
  if (!publicSite) { root.innerHTML = note('Admin is on the website', 'The learner dashboard reads accounts from the Ops Lab website, so it only works there.', '<div class="pg-cta"><a class="btn" href="https://opslab.franexsolutions.com/#admin" target="_blank" rel="noopener">Open the website</a></div>'); return 'Admin'; }
  if (!a || a.state === 'loading') { root.innerHTML = note('Connecting…', 'Checking your account.'); return 'Admin'; }
  if (a.state === 'unavailable') { root.innerHTML = note('Accounts aren’t reachable', 'The dashboard needs the account service, which isn’t responding right now. Try again in a minute.'); return 'Admin'; }
  if (!a.user) { root.innerHTML = note('Sign in to continue', 'The learner dashboard is for Ops Lab admins. Sign in with an admin account.', '<div class="pg-cta"><button type="button" class="btn" data-ad="signin">Sign in</button></div>'); return 'Admin'; }
  if ((a.user.id !== st.user) || st.admin === null) { root.innerHTML = note('Checking access…', 'One moment.'); checkAccess(); return 'Admin'; }
  if (!st.admin) {
    root.innerHTML = st.setup
      ? note('Finish setting up admin', 'The dashboard’s database functions aren’t installed yet. Open your Supabase project, go to SQL Editor, paste in <code>supabase/admin.sql</code> from the site’s repository with your email in step 4, and run it. Then reload this page.')
      : note('Admins only', `You’re signed in as <b>${esc(a.user.email || '')}</b>, which isn’t an Ops Lab admin account.`, '<div class="pg-cta"><a class="btn ghost" href="#board">Back to the board</a></div>');
    return 'Admin';
  }
  if (!st.list) {
    root.innerHTML = st.err ? note('Couldn’t load learners', esc(st.err), '<div class="pg-cta"><button type="button" class="btn" data-ad="refresh">Try again</button></div>') : note('Loading learners…', 'Reading every account’s progress.');
    if (!st.err) load();
    return 'Admin';
  }
  const list = st.list;
  let body, tab = '', title = 'Admin';
  if (st.sub === 'courses') { body = courses(list); tab = 'courses'; title = 'Courses · Admin'; }
  else if (st.sub.startsWith('course-')) { const C = COURSES.find(c => c.id === st.sub.slice(7)); body = C ? course(C, list) : courses(list); tab = 'courses'; title = `${C ? C.name + ' · ' : ''}Admin`; }
  else if (st.sub === 'learners') { body = learnersView(); tab = 'learners'; title = 'Learners · Admin'; }
  else if (st.sub.startsWith('learner-')) { const l = list.find(x => x.id === st.sub.slice(8)); body = learnerView(l); tab = 'learners'; title = `${l ? who(l) + ' · ' : ''}Admin`; }
  else body = overview(list);
  root.innerHTML = shell(body, tab);
  if (st.err) root.querySelector('.ad-head')?.insertAdjacentHTML('afterend', `<p class="ad-warn" role="status">Couldn’t refresh: ${esc(st.err)}</p>`);
  return title;
}

// ── CSV ─────────────────────────────────────────────────────────────────────
function csv() {
  const q = v => { const s = String(v ?? ''); return /[",\n\r]/.test(s) || /^[=+\-@]/.test(s) ? `"${s.replace(/^([=+\-@])/, "'$1").replace(/"/g, '""')}"` : s; };
  const iso = d => d ? d.toISOString().slice(0, 10) : '';
  const head = ['email', 'name', 'joined', 'last_active', 'last_sign_in', 'confirmed', 'it_level', 'cases_solved', 'stars', 'lessons', 'badges', 'courses_started', 'courses_completed', 'certificates', 'overall_pct', ...COURSES.flatMap(C => [`${C.id}_done`, `${C.id}_of`, `${C.id}_status`])];
  const lines = [head.join(',')].concat(st.list.map(l => [l.email, l.name, iso(l.joined), iso(l.active), iso(l.signIn), l.confirmed ? 'yes' : 'no', l.level, l.solved, l.stars, l.lessons, l.badges.size, l.started, l.finished, Object.keys(l.certs).join(' '), Math.round(l.overall * 100), ...COURSES.flatMap(C => { const d = l.courses[C.id]; return [d.done, d.of, STATUS[d.status][0]]; })].map(q).join(',')));
  const blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob), link = document.createElement('a');
  link.href = url; link.download = `ops-lab-learners-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
}

// ── Events ──────────────────────────────────────────────────────────────────
document.addEventListener('click', e => {
  if (!e.target.closest('#v-admin')) return;
  const b = e.target.closest('[data-ad]');
  if (b) { const k = b.dataset.ad; if (k === 'refresh') { st.err = null; if (st.list) load(); else paint(); } if (k === 'csv' && st.list) csv(); if (k === 'signin') acct()?.open('signin'); return; }
  const s = e.target.closest('[data-sort]');
  if (s) { const k = s.dataset.sort; if (st.sort === k) st.dir *= -1; else { st.sort = k; st.dir = k === 'name' ? 1 : -1; } $('#ad-lt').innerHTML = learnerTable(); $(`#ad-lt [data-sort="${k}"]`)?.focus(); return; }
  const f = e.target.closest('[data-filter]');
  if (f) { st.filter = f.dataset.filter; $$('[data-filter]').forEach(x => x.setAttribute('aria-pressed', String(x === f))); $('#ad-lt').innerHTML = learnerTable(); return; }
  // Whole table rows open the learner or course; links inside still work as links.
  const tr = e.target.closest('tr[data-href]');
  if (tr && !e.target.closest('a, button') && !getSelection().toString()) location.hash = tr.dataset.href;
});
document.addEventListener('input', e => { if (e.target.id === 'ad-q') { st.q = e.target.value; $('#ad-lt').innerHTML = learnerTable(); } });
// Account changes (sign-in, sign-out, sync status) redraw the gate screens; a loaded dashboard stays as it is.
window.addEventListener('ops-account', () => { const before = st.user; checkAccess(); if (st.user !== before || !st.list) paint(); });

window.OpsAdmin = { render, COURSES, learner };
// The router runs before this file loads, so draw the page now if the address is already #admin.
{ const h = decodeURIComponent(location.hash.slice(1)); if ((h === 'admin' || h.startsWith('admin-')) && $('#admin-root')) document.title = `${render($('#admin-root'), h.slice(6))} · Ops Lab`; }
})();
