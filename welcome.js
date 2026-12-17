// Ops Lab welcome page: the first thing a new visitor sees. A short line on what the site is, then every course
// straight away, so they can pick where to start. On the public site, starting offers a free account first (with a way
// to skip it); once they sign up they land in the case or lesson they picked. Returning learners get the board.
(() => {
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } } };
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const { CASES, LEVELS } = OpsCases;
const NAME = { it: 'IT Support', sys: 'Sysadmin', net: 'Network', sec: 'Security' };
const LINE = {
  it: 'Lockouts, printers, mailboxes and new starters',
  sys: 'Keep Linux servers up: disks, services, certificates',
  net: 'Cables, addresses, routing and DNS',
  sec: 'Read the attack in the logs and close the hole',
};

// Someone has "started" once they have any progress, are signed in, or have picked a place to start.
function started() {
  if (store.get('ops-welcomed')) return true;
  if (window.OpsAccount?.user) return true;
  try { return OpsCases.solved().length > 0 || OpsLinux.get().size > 0 || OpsPhoto.get().size > 0 || OpsMarketing.get().size > 0 || OpsDesign.get().size > 0 || OpsCanva.get().size > 0 || OpsEntre.get().size > 0 || OpsLead.get().size > 0 || OpsPM.get().size > 0 || OpsAPlus.get().size > 0 || OpsNetPlus.get().size > 0 || OpsSecPlus.get().size > 0 || Object.keys(OpsScores.get()).length > 0; } catch (e) { return false; }
}
// Accounts exist on the public site only (inside Claude, the Claude account keeps progress). accounts.js loads after
// this page first renders, so decide from where we are rather than whether OpsAccount is there yet.
const publicSite = typeof window.claude?.use !== 'function';
const offersAccounts = () => publicSite && window.OpsAccount?.state !== 'unavailable';
const acct = () => offersAccounts() && window.OpsAccount ? window.OpsAccount : null;

const order = LEVELS.flatMap(l => l.ids);
function firstFor(t) {
  const done = new Set(OpsCases.solved());
  const ids = order.filter(id => CASES.find(c => c.id === id)?.track === t && OpsCases.isUnlocked(id));
  const id = ids.find(x => !done.has(x)) || ids[0];
  const c = CASES.find(x => x.id === id);
  return { dest: '#case-' + id, title: c.title, next: done.size > 0 && ids.some(x => done.has(x)) };
}
// Where a course stands: the next lesson to open, and how many are done.
function course(get, L, prefix) {
  const done = get(), l = L.find(x => !done.has(x.id)) || L[0];
  return { dest: `#${prefix}-${l.id}`, title: l.title, done: L.filter(x => done.has(x.id)).length, of: L.length };
}
function track(t) {
  const f = firstFor(t), solved = new Set(OpsCases.solved()), ids = CASES.filter(c => c.track === t).map(c => c.id);
  return { ...f, done: ids.filter(id => solved.has(id)).length, of: ids.length };
}

function go(dest) {
  store.set('ops-welcomed', '1');
  if (location.hash === dest) window.dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = dest;
}
// Start somewhere: offer an account first when accounts are available and the visitor isn't signed in.
function start(dest, title) {
  const a = acct();
  if (a && !a.user) a.open('signup', { then: () => go(dest), skip: 'Skip for now and start without an account', intro: `Create a free account to save your progress, then you’ll go straight to ${title ? `“${title}”` : 'your first case'}.` });
  else go(dest);
}
function toPick() {
  const el = $('#wl-pick'); if (!el) return;
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
}

const ICON = {
  term: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 9l3 3-3 3M12 15h5"/>',
  book: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/>',
  guide: '<path d="M12 3v18"/><path d="M12 5h6l2 2.5L18 10h-6M12 12H6l-2 2.5L6 17h6"/>',
  hw: '<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M7 12h.01M10 12h.01M14 11v2M17 11v2"/>',
  star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
  cert: '<circle cx="12" cy="9" r="5"/><path d="M9 13.5L7.5 21l4.5-2.5 4.5 2.5-1.5-7.5"/>',
  it: '<path d="M4 6h16v10H4z"/><path d="M9 20h6M12 16v4"/>',
  sys: '<rect x="4" y="4" width="16" height="6" rx="1.5"/><rect x="4" y="14" width="16" height="6" rx="1.5"/><path d="M8 7h.01M8 17h.01"/>',
  net: '<circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v5M12 12l-6 5M12 12l6 5"/>',
  sec: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  lnx: '<path d="M5 7l4 4-4 4M11 17h8"/>',
  pho: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  gfx: '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-.9-.7-1.3-.7-2.2 0-.8.7-1.4 1.6-1.4H17a4 4 0 0 0 4-4C21 6.9 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
  cnv: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 16l2.5-6 2 4 1.5-2.5L16 16z"/><circle cx="9" cy="8" r="1.2"/>',
  pm: '<path d="M4 4v16h16"/><rect x="7" y="6" width="7" height="3" rx="1"/><rect x="10" y="11" width="8" height="3" rx="1"/><rect x="8" y="16" width="5" height="2.5" rx="1"/>',
  ldr: '<circle cx="9" cy="7" r="3"/><path d="M3 20c.8-3.6 3.2-5.5 6-5.5s5.2 1.9 6 5.5"/><path d="M16 4v8M16 4h5l-1.5 2L21 8h-5"/>',
  ent: '<path d="M5 19l3-1 8-8a7 7 0 0 0 3-7 7 7 0 0 0-7 3l-8 8-1 3z"/><path d="M14 6l4 4M8 12l-3 1-2-2 4-3M12 16l-1 3 2 2 3-4"/>',
  steps: '<path d="M4 6h4v4H4zM10 14h4v4h-4zM16 6h4v4h-4z"/><path d="M8 8h8M12 10v4"/>',
  drill: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8"/>',
  cmp: '<rect x="3" y="5" width="7" height="14" rx="1.5"/><rect x="14" y="5" width="7" height="14" rx="1.5"/><path d="M5.5 9h2M16.5 9h2M5.5 12h2M16.5 12h2"/>',
  sync: '<path d="M20 11a8 8 0 0 0-14.6-4.5L4 8"/><path d="M4 4v4h4M4 13a8 8 0 0 0 14.6 4.5L20 16"/><path d="M20 20v-4h-4"/>',
  mkt: '<path d="M3 11v2a1 1 0 0 0 1 1h2l6 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M16 9.5a3.5 3.5 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10"/>',
};
const svg = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

let tab = 'all';
const GROUPS = [['all', 'All'], ['it', 'IT & Linux'], ['cr', 'Creative'], ['bz', 'Business']];

function render(root) {
  const a = offersAccounts(), user = window.OpsAccount?.user || null;
  const nCert = OpsCertsUI.CERTS.length;
  const nGuides = Object.values(window.OpsGuides || {}).reduce((n, g) => n + (Array.isArray(g) ? g.length : 0), 0);
  const nDev = typeof DEVICES !== 'undefined' ? DEVICES.length : 20;
  const arrow = '<span aria-hidden="true">→</span>';

  // [group, track colour, icon, name, one line, progress, unit]
  const C = [
    ['it', 'lnx', 'lnx', 'Linux', 'The command line from zero', course(() => OpsLinux.get(), OpsLinuxCourse.LESSONS, 'linux'), 'lessons'],
    ...['it', 'sys', 'net', 'sec'].map(t => ['it', t, t, NAME[t], LINE[t], track(t), 'cases']),
    ['it', 'apl', 'cert', 'A+ Exam Prep', 'CompTIA Core 1 and Core 2: lessons, PBQs, mocks', course(() => OpsAPlus.get(), OpsAPlusCourse.LESSONS, 'aplus'), 'objectives'],
    ['it', 'npl', 'net', 'Network+ Exam Prep', 'CompTIA N10-009: lessons, PBQs, a mock exam', course(() => OpsNetPlus.get(), OpsNetPlusCourse.LESSONS, 'netplus'), 'objectives'],
    ['it', 'spl', 'sec', 'Security+ Exam Prep', 'CompTIA SY0-701: lessons, PBQs, a mock exam', course(() => OpsSecPlus.get(), OpsSecPlusCourse.LESSONS, 'secplus'), 'objectives'],
    ['cr', 'gfx', 'gfx', 'Graphic Design', 'Colour, type, layout and print', course(() => OpsDesign.get(), OpsDesignCourse.LESSONS, 'design'), 'lessons'],
    ['cr', 'gfx', 'cnv', 'Designing in Canva', 'Templates, layers, Brand Kit and resizing', course(() => OpsCanva.get(), OpsCanvaCourse.LESSONS, 'canva'), 'lessons'],
    ['cr', 'pho', 'pho', 'Photography', 'Exposure, focus and composition', course(() => OpsPhoto.get(), OpsPhotoCourse.LESSONS, 'photo'), 'lessons'],
    ['bz', 'ent', 'ent', 'Entrepreneurship', 'From idea to pricing, cash flow and a pitch', course(() => OpsEntre.get(), OpsEntreCourse.LESSONS, 'entrepreneur'), 'lessons'],
    ['bz', 'ldr', 'ldr', 'Business Leadership', 'Feedback, one-to-ones, delegation and goals', course(() => OpsLead.get(), OpsLeadCourse.LESSONS, 'leadership'), 'lessons'],
    ['bz', 'pm', 'pm', 'Project Management', 'Scope, critical path, risks and budget', course(() => OpsPM.get(), OpsPMCourse.LESSONS, 'projects'), 'lessons'],
    ['bz', 'mkt', 'mkt', 'Digital Marketing', 'Ads, SEO, email and analytics', course(() => OpsMarketing.get(), OpsMarketingCourse.LESSONS, 'marketing'), 'lessons'],
  ];
  const nItems = C.reduce((n, c) => n + c[5].of, 0);
  const cardHTML = ([, t, ic, name, line, p, unit]) => {
    const pct = Math.round(p.done / p.of * 100), going = p.done > 0;
    const meta = going ? `<span class="wl-c-m" title="${p.done} of ${p.of} ${unit} done">${p.done}/${p.of}</span>` : `<span class="wl-c-m">${p.of} ${unit}</span>`;
    return `<button type="button" class="wl-c" data-track="${t}" data-start="${p.dest}" data-title="${esc(p.title)}">
        <span class="wl-ico">${svg(ic)}</span>
        <span class="wl-c-t"><b>${esc(name)}</b><span>${esc(line)}</span></span>
        <span class="wl-c-f">${going ? `<span class="wl-bar" aria-hidden="true"><i style="width:${pct}%"></i></span>` : ''}${meta}<span class="wl-c-go">${pct === 100 ? 'Review' : going ? 'Continue' : 'Start'} ${arrow}</span></span>
      </button>`;
  };
  const groupHTML = (g, h) => {
    const list = C.filter(c => c[0] === g);
    return `<section class="wl-g" id="wg-${g}" aria-labelledby="wg-${g}-h"${tab !== 'all' && tab !== g ? ' hidden' : ''}>
        <h3 class="wl-g-h" id="wg-${g}-h">${h} <span>${list.length}</span></h3>
        <div class="wl-grid">${list.map(cardHTML).join('')}</div>
      </section>`;
  };

  const tools = [
    ['term', 'it', CASES.length, 'Incident cases', '#board'],
    ['guide', 'sys', nGuides, 'Field guides', '#support-guide'],
    ['hw', 'net', nDev, 'Hardware teardowns', '#network-hardware'],
    ['net', 'net', null, 'Network workbench', '#network-workbench'],
    ['drill', 'sec', null, 'Practice drills', '#security-drills'],
    ['cert', 'brand', nCert, 'Certificates', '#certificates'],
  ];

  let cta, note;
  if (user) {
    cta = `<a class="btn" href="#board">Go to your board ${arrow}</a>`;
    note = `Signed in as <b>${esc(user.email || 'your account')}</b>.`;
  } else if (a) {
    cta = `<button type="button" class="btn" data-w="signup">Create a free account</button><button type="button" class="btn ghost" data-w="pick">See the courses</button>`;
    note = `Or just pick a course below. Already have an account? <button type="button" class="acct-link" data-w="signin">Sign in</button>`;
  } else {
    cta = `<button type="button" class="btn" data-w="pick">See the courses ${arrow}</button>`;
    note = 'No sign-up needed: your progress saves as you go.';
  }

  root.innerHTML = `<div class="wrap pg wl">
    <header class="wl-top">
      <h1 class="pg-h1">Learn real skills by <em>doing the job.</em></h1>
      <p class="pg-lede">Free, hands-on courses in IT, design and business. Every lesson is a small real task in a working tool, and it checks your result.</p>
      <ul class="wl-facts"><li><b>${C.length}</b> courses</li><li><b>${nItems}</b> lessons and cases</li><li><b>${nCert}</b> certificates</li><li><b>Free</b>, nothing to install</li></ul>
      <div class="pg-cta">${cta}</div>
      <p class="wl-note">${note}</p>
    </header>

    <section class="wl-courses" id="wl-pick" aria-labelledby="wl-pick-h">
      <div class="wl-bar-h">
        <h2 class="pg-h2" id="wl-pick-h">${user ? 'Your courses' : 'Choose a course'}</h2>
        <div class="wl-tabs" role="group" aria-label="Filter courses">${GROUPS.map(([g, l]) => `<button type="button" data-w="tab" data-g="${g}" aria-pressed="${tab === g}">${l}</button>`).join('')}</div>
      </div>
      ${groupHTML('it', 'IT &amp; Linux')}
      ${groupHTML('cr', 'Creative')}
      ${groupHTML('bz', 'Business')}
    </section>

    <section class="wl-more" aria-labelledby="wl-more-h">
      <h2 class="wl-more-h" id="wl-more-h">More free tools</h2>
      <div class="wl-tools">${tools.map(([ic, t, n, h, to]) => `<a class="wl-tool"${t === 'brand' ? '' : ` data-track="${t}"`} href="${to}"><span class="wl-ico">${svg(ic)}</span><span>${n == null ? '' : `<b>${n}</b> `}${h}</span></a>`).join('')}</div>
    </section>

    ${a && !user ? `<section class="wl-join" aria-labelledby="wl-join-h">
      <div><h2 id="wl-join-h">Keep your progress on any device</h2><p>A free account saves your lessons, badges and certificates. It takes an email and a password.</p></div>
      <div class="pg-cta"><button type="button" class="btn" data-w="signup">Create a free account</button><button type="button" class="btn ghost" data-w="signin">Sign in</button></div>
    </section>` : ''}
  </div>`;
}

function setTab(g) {
  tab = g;
  document.querySelectorAll('#v-welcome .wl-tabs button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.g === g)));
  document.querySelectorAll('#v-welcome .wl-g').forEach(s => { s.hidden = g !== 'all' && s.id !== 'wg-' + g; });
}

document.addEventListener('click', e => {
  const b = e.target.closest('#v-welcome [data-start], #v-welcome [data-w]'); if (!b) return;
  if (b.dataset.start && 'direct' in b.dataset) return go(b.dataset.start);
  if (b.dataset.start) return start(b.dataset.start, b.dataset.title);
  const w = b.dataset.w, a = acct();
  if (w === 'pick') return toPick();
  if (w === 'tab') return setTab(b.dataset.g);
  if (!a) return;
  if (w === 'signup') a.open('signup', { then: () => { store.set('ops-welcomed', '1'); if (location.hash !== '#welcome') location.hash = 'welcome'; setTimeout(toPick, 80); } });
  if (w === 'signin') a.open('signin', { then: () => { store.set('ops-welcomed', '1'); location.hash = 'board'; } });
});

window.OpsWelcome = { render, started };
})();
