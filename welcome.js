// Ops Lab welcome page: the first thing a new visitor sees. It says what the site is, shows what a case looks
// like, and lets them pick where to start. On the public site, starting offers a free account first (with a way
// to skip it); once they sign up they land in the case or lesson they picked. Returning learners get the board.
(() => {
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } } };
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const { CASES, LEVELS } = OpsCases;
const NAME = { it: 'IT Support', sys: 'Sysadmin', net: 'Network', sec: 'Security' };
const PICK = {
  it: 'Lockouts, printers, mailboxes and new starters: the front line, where most IT careers begin.',
  sys: 'Keep Linux servers alive: full disks, crashed services, expired certificates and 3 a.m. pages.',
  net: 'Cables, addresses, routing and DNS: why the internet is “down” and how to prove it isn’t.',
  sec: 'Read the attack in the logs, close the hole, evict the intruder and harden what is left.',
};

// Someone has "started" once they have any progress, are signed in, or have picked a place to start.
function started() {
  if (store.get('ops-welcomed')) return true;
  if (window.OpsAccount?.user) return true;
  try { return OpsCases.solved().length > 0 || OpsLinux.get().size > 0 || OpsPhoto.get().size > 0 || OpsMarketing.get().size > 0 || OpsDesign.get().size > 0 || OpsCanva.get().size > 0 || OpsEntre.get().size > 0 || OpsLead.get().size > 0 || OpsPM.get().size > 0 || Object.keys(OpsScores.get()).length > 0; } catch (e) { return false; }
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
function firstLesson() {
  const done = OpsLinux.get(), L = OpsLinuxCourse.LESSONS;
  const l = L.find(x => !done.has(x.id)) || L[0];
  return { dest: '#linux-' + l.id, title: l.title, next: done.size > 0 };
}

function firstPhoto() {
  const done = OpsPhoto.get(), L = OpsPhotoCourse.LESSONS;
  const l = L.find(x => !done.has(x.id)) || L[0];
  return { dest: '#photo-' + l.id, title: l.title, next: done.size > 0 };
}
function firstPM() {
  const done = OpsPM.get(), L = OpsPMCourse.LESSONS;
  const l = L.find(x => !done.has(x.id)) || L[0];
  return { dest: '#projects-' + l.id, title: l.title, next: done.size > 0 };
}
function firstLead() {
  const done = OpsLead.get(), L = OpsLeadCourse.LESSONS;
  const l = L.find(x => !done.has(x.id)) || L[0];
  return { dest: '#leadership-' + l.id, title: l.title, next: done.size > 0 };
}
function firstEntre() {
  const done = OpsEntre.get(), L = OpsEntreCourse.LESSONS;
  const l = L.find(x => !done.has(x.id)) || L[0];
  return { dest: '#entrepreneur-' + l.id, title: l.title, next: done.size > 0 };
}
function firstCanva() {
  const done = OpsCanva.get(), L = OpsCanvaCourse.LESSONS;
  const l = L.find(x => !done.has(x.id)) || L[0];
  return { dest: '#canva-' + l.id, title: l.title, next: done.size > 0 };
}
function firstDesign() {
  const done = OpsDesign.get(), L = OpsDesignCourse.LESSONS;
  const l = L.find(x => !done.has(x.id)) || L[0];
  return { dest: '#design-' + l.id, title: l.title, next: done.size > 0 };
}
function firstMarketing() {
  const done = OpsMarketing.get(), L = OpsMarketingCourse.LESSONS;
  const l = L.find(x => !done.has(x.id)) || L[0];
  return { dest: '#marketing-' + l.id, title: l.title, next: done.size > 0 };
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
  mkt: '<path d="M3 11v2a1 1 0 0 0 1 1h2l6 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M16 9.5a3.5 3.5 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10"/>',
};
const svg = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

function render(root) {
  const a = offersAccounts(), user = window.OpsAccount?.user || null;
  const nCert = OpsCertsUI.CERTS.length, nLessons = OpsLinuxCourse.LESSONS.length, nMods = OpsLinuxCourse.MODULES.length;
  const nPh = OpsPhotoCourse.LESSONS.length, nMk = OpsMarketingCourse.LESSONS.length, nGd = OpsDesignCourse.LESSONS.length, nCv = OpsCanvaCourse.LESSONS.length, nEn = OpsEntreCourse.LESSONS.length, nLd = OpsLeadCourse.LESSONS.length, nPm = OpsPMCourse.LESSONS.length;
  const demo = CASES.find(c => c.id === 'disk-full') || CASES[0];
  const first = firstFor(demo.track);
  const lx = firstLesson();
  const arrow = '<span aria-hidden="true">→</span>';

  let cta, note;
  if (user) {
    cta = `<a class="btn" href="#board">Go to your board ${arrow}</a><button type="button" class="btn ghost" data-w="pick">Pick where to start</button>`;
    note = `Signed in as <b>${esc(user.email || 'your account')}</b>. Your progress is saved to your account.`;
  } else if (a) {
    cta = `<button type="button" class="btn" data-w="signup">Create a free account</button><button type="button" class="btn ghost" data-w="pick">See the tracks</button>`;
    note = `Already have an account? <button type="button" class="acct-link" data-w="signin">Sign in</button>`;
  } else {
    cta = `<button type="button" class="btn" data-w="pick">Pick where to start ${arrow}</button><button type="button" class="btn ghost" data-start="${first.dest}">Try a case first</button>`;
    note = 'No sign-up needed: your progress saves as you go.';
  }

  const feats = [
    ['term', 'sys', 'Real incidents, simulated machines', `${CASES.length} IT cases, each a pretend server with a working terminal and a step-by-step walkthrough if you get stuck.`],
    ['book', 'lnx', 'Learn Linux from zero', `${nLessons} short lessons in ${nMods} modules, from your first <code>ls</code> to scripts that automate the boring parts.`],
    ['mkt', 'mkt', 'Marketing tools that do the maths', `Run the ads, search, email and A/B tests for a small online shop. ${nMk} lessons where every number is worked out as you go.`],
    ['gfx', 'gfx', 'Design with real rules', `Contrast ratios, type scales, grids and print files, then ${nCv} lessons on designing in Canva. The tools check your work.`],
    ['pho', 'pho', 'A camera you can’t break', `${nPh} lessons on a simulated camera: change the settings, take the shot and see exactly what each one did.`],
    ['cert', 'brand', 'Certificates with your name', `Finish a track or a course and download one of ${nCert} certificates as a PDF.`],
  ];
  const card = (t, name, text, f, label, extra = '', ic = t) => `<article class="wl-card${extra}" data-track="${t}">
      <div class="wl-card-top"><span class="wl-ico">${svg(ic)}</span>${extra ? '<span class="wl-badge">New? Start here</span>' : ''}</div>
      <h3>${name}</h3><p>${esc(text)}</p>
      <p class="wl-first"><span>${f.next ? 'Next up' : label}</span>${esc(f.title)}</p>
      <button type="button" class="wl-go" data-start="${f.dest}" data-title="${esc(f.title)}" aria-label="Start here: ${name}">Start here ${arrow}</button>
    </article>`;
  const tracks = ['it', 'sys', 'net', 'sec'].map(t => card(t, NAME[t], PICK[t], firstFor(t), 'First case')).join('');

  root.innerHTML = `<div class="wrap pg wl">
    <header class="wl-hero">
      <div class="wl-intro">
        <p class="wl-pill"><i aria-hidden="true"></i>Free · runs in your browser · nothing to install</p>
        <h1 class="pg-h1">Learn real skills by <em>doing the job.</em></h1>
        <p class="pg-lede">Free, hands-on courses that run in your browser. Fix broken servers in IT support, Linux, networking and security, design for a small bakery, run the marketing for an online shop, plan a business of your own, lead a team, run a project, or learn to use a camera properly. Every lesson is a working simulation, so you practise instead of just watching.</p>
        <div class="pg-cta">${cta}</div>
        <p class="wl-note">${note}</p>
      </div>
      <div class="wl-show">
      <figure class="wl-console" aria-label="What a case looks like">
        <div class="wl-win"><span class="wl-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>${esc(demo.host)} · ${esc(demo.no)}</span></div>
        <div class="wl-ticket"><span class="wl-ticket-k"><span class="sev sev-${esc(demo.sev)}">${esc(demo.sev)}</span>${esc(NAME[demo.track])} · Level 1</span><b>${esc(demo.title)}</b><span>${esc(demo.summary)}</span></div>
        <pre class="wl-term"><span class="p">admin@${esc(demo.host)}:~$</span> df -h /
<span class="d">Filesystem      Size  Used Avail Use%</span>
/dev/sda1        40G   40G     0 <span class="r">100%</span>
<span class="p">admin@${esc(demo.host)}:~$</span> sudo du -sh /var/log/* | sort -h | tail -1
25G	/var/log/app
<span class="p">admin@${esc(demo.host)}:~$</span> <span class="c">▍</span></pre>
        <ul class="wl-check" aria-label="Checklist">${demo.objectives.map(o => `<li>${esc(String(o.text).replace(/<[^>]+>/g, ''))}</li>`).join('')}</ul>
      </figure>
        <div class="wl-mini wl-mini-mk" data-track="mkt" aria-label="Digital marketing lesson preview"><span class="wl-mini-k"><span class="wl-ico">${svg('mkt')}</span>Social ads · Fernhill Coffee</span><b>Cost per order <s>$114</s> $18</b><span class="wl-mini-s">after targeting specialty coffee fans</span></div>
        <div class="wl-mini wl-mini-ph" data-track="pho" aria-label="Photography lesson preview"><span class="wl-mini-k"><span class="wl-ico">${svg('pho')}</span>Camera</span><b>f/2.8 · 1/500 · ISO 400</b><span class="wl-mini-s ok">Exposure correct</span></div>
      </div>
    </header>

    <dl class="wl-stats">
      <div><dt>tracks and courses</dt><dd>12</dd></div><div><dt>IT cases</dt><dd>${CASES.length}</dd></div><div><dt>lessons</dt><dd>${nLessons + nPh + nMk + nGd + nCv + nEn + nLd + nPm}</dd></div><div><dt>certificates</dt><dd>${nCert}</dd></div>
    </dl>

    <section class="pg-sec" aria-labelledby="wl-what-h">
      <div class="pg-head"><p class="pg-eye">What you’ll do</p><h2 class="pg-h2" id="wl-what-h">Hands on from the first minute</h2></div>
      <div class="wl-feats">${feats.map(([ic, t, h, p]) => `<div class="wl-feat"${t === 'brand' ? '' : ` data-track="${t}"`}><span class="wl-ico">${svg(ic)}</span><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
    </section>

    <section class="pg-sec" id="wl-pick" aria-labelledby="wl-pick-h">
      <div class="pg-head"><p class="pg-eye">${user ? 'You’re signed in' : 'Choose a track'}</p><h2 class="pg-h2" id="wl-pick-h">Pick where to start</h2>
        <p class="pg-sub">Every track starts with the basics and builds up from there. Switch any time: progress in each one is kept.</p></div>
      <div class="wl-groups">
        <section class="wl-group" data-track="it" aria-labelledby="wg-it"><div class="wl-gh"><h3 id="wg-it">IT &amp; Linux</h3><p>Real incidents on simulated machines, and the command line from zero.</p></div>
          <div class="wl-pick g-it">
            ${card('lnx', 'Linux', 'Never used a terminal? Start from zero. Most lessons take under five minutes.', lx, 'First lesson', ' wl-lx')}
            ${tracks}
          </div></section>
        <div class="wl-gpair">
          <section class="wl-group" data-track="gfx" aria-labelledby="wg-cr"><div class="wl-gh"><h3 id="wg-cr">Creative</h3><p>Design, Canva and photography in working tools.</p></div>
            <div class="wl-pick g-cr">
              ${card('gfx', 'Graphic Design', 'Colour, type, layout and print-ready files, designed for a small bakery.', firstDesign(), 'First lesson')}
              ${card('gfx', 'Designing in Canva', 'Templates, layers, BG Remover, Brand Kit and resizing, in a practice editor.', firstCanva(), 'First lesson', '', 'cnv')}
              ${card('pho', 'Photography', 'Learn exposure, focus and composition on a simulated camera.', firstPhoto(), 'First lesson')}
            </div></section>
          <section class="wl-group" data-track="mkt" aria-labelledby="wg-bz"><div class="wl-gh"><h3 id="wg-bz">Business</h3><p>Start a business, lead a team, deliver projects and market what you sell.</p></div>
            <div class="wl-pick g-bz">
              ${card('ent', 'Entrepreneurship', 'Take a small business idea from a one-page sketch to pricing, cash flow, a pitch and funding.', firstEntre(), 'First lesson')}
              ${card('ldr', 'Business Leadership', 'Lead a team of four: your style, feedback, one-to-ones, meetings, delegation, goals and conflict.', firstLead(), 'First lesson')}
              ${card('pm', 'Project Management', 'Open a new shop on time and on budget: scope, the critical path, risks, Kanban and earned value.', firstPM(), 'First lesson')}
              ${card('mkt', 'Digital Marketing', 'Run the ads, SEO, email and analytics for a small online shop, in working tools.', firstMarketing(), 'First lesson')}
            </div></section>
        </div>
      </div>
      <p class="wl-all"><a href="#board">Or browse all ${CASES.length} cases on the incident board ${arrow}</a></p>
    </section>

    <section class="pg-sec" aria-labelledby="wl-how-h">
      <div class="pg-head"><p class="pg-eye">How it works</p><h2 class="pg-h2" id="wl-how-h">Four steps to get going</h2></div>
      <ol class="wl-steps">
        <li>${a ? '<b>Create a free account</b><span>An email and a password. Your progress follows you to any device.</span>' : '<b>Open a lesson</b><span>No sign-up and nothing to install. Progress saves as you go.</span>'}</li>
        <li><b>Pick a track</b><span>IT, Linux, design, photography, starting a business, business leadership, project management or marketing. Switch whenever you like.</span></li>
        <li><b>Do the real thing</b><span>Fix the server, design the flyer, run the campaign, take the shot. Only a result that works counts.</span></li>
        <li><b>Level up</b><span>Earn stars and badges, open new levels and collect certificates.</span></li>
      </ol>
    </section>

    <section class="wl-final" aria-labelledby="wl-final-h">
      <h2 class="pg-h2" id="wl-final-h">Start in under a minute.</h2>
      <p>No downloads and no setup: every track runs right here in your browser.</p>
      <div class="pg-cta">${user ? `<button type="button" class="btn" data-w="pick">Pick where to start ${arrow}</button>` : a ? `<button type="button" class="btn" data-w="signup">Create a free account</button><button type="button" class="btn ghost" data-w="pick">Pick where to start</button>` : `<button type="button" class="btn" data-w="pick">Pick where to start ${arrow}</button>`}</div>
    </section>
  </div>`;
}

document.addEventListener('click', e => {
  const b = e.target.closest('#v-welcome [data-start], #v-welcome [data-w]'); if (!b) return;
  if (b.dataset.start && 'direct' in b.dataset) return go(b.dataset.start);
  if (b.dataset.start) return start(b.dataset.start, b.dataset.title);
  const w = b.dataset.w, a = acct();
  if (w === 'pick') return toPick();
  if (!a) return;
  if (w === 'signup') a.open('signup', { then: () => { store.set('ops-welcomed', '1'); if (location.hash !== '#welcome') location.hash = 'welcome'; setTimeout(toPick, 80); } });
  if (w === 'signin') a.open('signin', { then: () => { store.set('ops-welcomed', '1'); location.hash = 'board'; } });
});

window.OpsWelcome = { render, started };
})();
