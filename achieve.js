// Ops Lab achievements: milestones earned from solved cases, best scores, Linux lessons and what you have explored.
// Each is checked whenever progress changes; new ones are stored, announced with a toast and drawn on
// the home page. Progress that already existed when this loads is granted quietly, without toasts.
(() => {
const { CASES } = OpsCases;
const { toast, esc } = OpsShell;
const $ = s => document.querySelector(s);
const caseOf = id => CASES.find(c => c.id === id);
const TRACK = { it: 'IT Support', sys: 'Sysadmin', net: 'Network', sec: 'Security' };

function ctx() {
  const solved = new Set(OpsProgress.get()), sc = OpsScores.get();
  const runs = Object.entries(sc).map(([id, s]) => ({ ...s, cs: caseOf(id) })).filter(r => r.cs);
  return { solved, runs, n: solved.size, threeStars: runs.filter(r => r.stars === 3).length, guides: OpsSeen.guides.get().size, devices: OpsSeen.devices.get().size, lx: OpsLinux.get().size, ph: OpsPhoto.get().size, mk: OpsMarketing.get().size, gd: OpsDesign.get().size, cv: OpsCanva.get().size, en: OpsEntre.get().size, ld: OpsLead.get().size, pm: OpsPM.get().size, ap: OpsAPlus.get(), np: OpsNetPlus.get(), sp: OpsSecPlus.get() };
}
const trackDone = (c, t) => CASES.filter(x => x.track === t).every(x => c.solved.has(x.id));
const solvedWhere = (c, f) => CASES.filter(x => c.solved.has(x.id) && f(x)).length;

// [id, name, how to earn it, badge text, colour, test, progress text]
const LX = OpsLinuxData.LESSONS.length, PHN = OpsPhotoData.LESSONS.length, MKN = OpsMarketingData.LESSONS.length, GDN = OpsDesignData.LESSONS.length, CVN = OpsCanvaData.LESSONS.length, ENN = OpsEntreData.LESSONS.length, LDN = OpsLeadData.LESSONS.length, PMN = OpsPMData.LESSONS.length;
const APO = OpsAPlusCourse.LESSONS, APP = OpsAPlusCourse.PBQ, NPO = OpsNetPlusCourse.LESSONS, NPP = OpsNetPlusCourse.PBQ, SPO = OpsSecPlusCourse.LESSONS, SPP = OpsSecPlusCourse.PBQ;
const LIST = [
  ['lx-first', 'Hello, shell', 'Finish your first Linux lesson.', '>_', 'lnx', c => c.lx >= 1],
  ['first', 'First ticket', 'Solve your first case.', '1', 'brand', c => c.n >= 1],
  ['clean', 'No hints needed', 'Solve a case without opening a single hint.', '✦', 'gold', c => c.runs.some(r => r.hints === 0 && !r.guided)],
  ['fast', 'Beat the clock', 'Solve a case on your own, faster than its time estimate.', '⏱', 'brand', c => c.runs.some(r => !r.guided && r.secs <= r.cs.minutes * 60)],
  ['calm', 'Cool under pressure', 'Solve a P1 incident with no hints.', 'P1', 'sec', c => c.runs.some(r => r.cs.sev === 'P1' && r.hints === 0 && !r.guided)],
  ['allround', 'All-rounder', 'Solve a case in every track.', '4', 'brand', c => ['it', 'sys', 'net', 'sec'].every(t => solvedWhere(c, x => x.track === t) > 0)],
  ['five', 'Shift done', 'Solve 5 cases.', '5', 'brand', c => c.n >= 5, c => `${Math.min(c.n, 5)}/5`],
  ['twenty', 'Halfway there', 'Solve 20 cases.', '20', 'brand', c => c.n >= 20, c => `${Math.min(c.n, 20)}/20`],
  ['advanced', 'In the deep end', 'Solve 5 Advanced cases.', 'A', 'violet', c => solvedWhere(c, x => x.level === 'Advanced') >= 5, c => `${Math.min(solvedWhere(c, x => x.level === 'Advanced'), 5)}/5`],
  ['lv5', 'Shift lead', 'Unlock level 5.', 'L5', 'brand', () => OpsCases.unlockedLevels() >= 5, () => `${Math.min(OpsCases.unlockedLevels(), 5)}/5`],
  ['it', 'Helpdesk hero', 'Solve every IT Support case.', 'IT', 'it', c => trackDone(c, 'it'), c => `${solvedWhere(c, x => x.track === 'it')}/10`],
  ['sys', 'Server whisperer', 'Solve every Sysadmin case.', 'SYS', 'sys', c => trackDone(c, 'sys'), c => `${solvedWhere(c, x => x.track === 'sys')}/10`],
  ['net', 'Packet tracer', 'Solve every Network case.', 'NET', 'net', c => trackDone(c, 'net'), c => `${solvedWhere(c, x => x.track === 'net')}/10`],
  ['sec', 'Threat hunter', 'Solve every Security case.', 'SEC', 'sec', c => trackDone(c, 'sec'), c => `${solvedWhere(c, x => x.track === 'sec')}/10`],
  ['perfect', 'Perfectionist', 'Earn three stars on 10 cases.', '★', 'gold', c => c.threeStars >= 10, c => `${Math.min(c.threeStars, 10)}/10`],
  ['lx-all', 'Fluent in shell', `Finish all ${LX} Linux lessons.`, '$', 'lnx', c => c.lx >= LX, c => `${Math.min(c.lx, LX)}/${LX}`],
  ['ph-first', 'First frame', 'Finish your first photography lesson.', '◉', 'pho', c => c.ph >= 1],
  ['ph-all', 'Behind the lens', `Finish all ${PHN} photography lessons.`, 'f/', 'pho', c => c.ph >= PHN, c => `${Math.min(c.ph, PHN)}/${PHN}`],
  ['mk-first', 'First campaign', 'Finish your first digital marketing lesson.', '%', 'mkt', c => c.mk >= 1],
  ['mk-all', 'Growth engine', `Finish all ${MKN} digital marketing lessons.`, '↗', 'mkt', c => c.mk >= MKN, c => `${Math.min(c.mk, MKN)}/${MKN}`],
  ['gd-first', 'First draft', 'Finish your first graphic design lesson.', '✎', 'gfx', c => c.gd >= 1],
  ['gd-all', 'Pixel perfect', `Finish all ${GDN} graphic design lessons.`, '◐', 'gfx', c => c.gd >= GDN, c => `${Math.min(c.gd, GDN)}/${GDN}`],
  ['cv-first', 'First layout', 'Finish your first Canva lesson.', '▦', 'gfx', c => c.cv >= 1],
  ['cv-all', 'Canva confident', `Finish all ${CVN} Canva lessons.`, '★', 'gfx', c => c.cv >= CVN, c => `${Math.min(c.cv, CVN)}/${CVN}`],
  ['en-first', 'First step', 'Finish your first entrepreneurship lesson.', '↗', 'ent', c => c.en >= 1],
  ['en-all', 'Founder', `Finish all ${ENN} entrepreneurship lessons.`, '$', 'ent', c => c.en >= ENN, c => `${Math.min(c.en, ENN)}/${ENN}`],
  ['ld-first', 'First team talk', 'Finish your first business leadership lesson.', '◎', 'ldr', c => c.ld >= 1],
  ['ld-all', 'Team leader', `Finish all ${LDN} business leadership lessons.`, '▲', 'ldr', c => c.ld >= LDN, c => `${Math.min(c.ld, LDN)}/${LDN}`],
  ['pm-first', 'Kick-off', 'Finish your first project management lesson.', '▶', 'pm', c => c.pm >= 1],
  ['pm-all', 'Delivered', `Finish all ${PMN} project management lessons.`, '✓', 'pm', c => c.pm >= PMN, c => `${Math.min(c.pm, PMN)}/${PMN}`],
  ['ap-first', 'Exam prep begins', 'Complete your first A+ exam objective.', 'A+', 'apl', c => APO.some(o => c.ap.has(o.id))],
  ['ap-pbq', 'Hands-on ready', `Solve all ${APP.length} A+ performance-based questions.`, '⌨', 'apl', c => APP.every(p => c.ap.has('pbq-' + p.id)), c => `${APP.filter(p => c.ap.has('pbq-' + p.id)).length}/${APP.length}`],
  ['np-first', 'Packets in flight', 'Complete your first Network+ exam objective.', 'N+', 'npl', c => NPO.some(o => c.np.has(o.id))],
  ['np-pbq', 'Network builder', `Solve all ${NPP.length} Network+ performance-based questions.`, '⌗', 'npl', c => NPP.every(p => c.np.has('pbq-' + p.id)), c => `${NPP.filter(p => c.np.has('pbq-' + p.id)).length}/${NPP.length}`],
  ['np-mock', 'Network ready', 'Pass the Network+ mock exam.', '720', 'npl', c => c.np.has('mock-n1')],
  ['sp-first', 'First line of defence', 'Complete your first Security+ exam objective.', 'S+', 'spl', c => SPO.some(o => c.sp.has(o.id))],
  ['sp-pbq', 'Defender', `Solve all ${SPP.length} Security+ performance-based questions.`, '⛨', 'spl', c => SPP.every(p => c.sp.has('pbq-' + p.id)), c => `${SPP.filter(p => c.sp.has('pbq-' + p.id)).length}/${SPP.length}`],
  ['sp-mock', 'Security ready', 'Pass the Security+ mock exam.', '750', 'spl', c => c.sp.has('mock-s1')],
  ['ap-mocks', 'Exam ready', 'Pass both A+ mock exams (Core 1 and Core 2).', '900', 'apl', c => c.ap.has('mock-c1') && c.ap.has('mock-c2'), c => `${['mock-c1', 'mock-c2'].filter(x => c.ap.has(x)).length}/2`],
  ['reader', 'Well read', 'Open 10 field guides.', '¶', 'brand', c => c.guides >= 10, c => `${Math.min(c.guides, 10)}/10`],
  ['hardware', 'Hands on the hardware', 'Open 8 devices in the hardware viewer.', '⚙', 'brand', c => c.devices >= 8, c => `${Math.min(c.devices, 8)}/8`],
  ['all', 'Incident lead', `Solve all ${CASES.length} cases.`, String(CASES.length), 'gold', c => c.n >= CASES.length, c => `${c.n}/${CASES.length}`],
  ['flawless', 'Flawless', 'Earn three stars on every case.', '★★★', 'gold', c => c.threeStars >= CASES.length, c => `${c.threeStars}/${CASES.length}`],
];

function check(quiet) {
  const c = ctx(), have = OpsAch.get();
  const fresh = LIST.filter(a => !have.has(a[0]) && a[5](c));
  if (!fresh.length) return;
  OpsAch.add(...fresh.map(a => a[0]));
  window.dispatchEvent(new CustomEvent('ops-ach', { detail: { source: 'local' } }));
  if (!quiet) for (const a of fresh) toast(a[1], a[2], { tag: 'ACHIEVED', link: ['#profile', 'See your badges'], ms: 7000, onLink: () => setTimeout(() => $('#achievements')?.scrollIntoView({ behavior: 'smooth' }), 120) });
}

function render() {
  const grid = $('#ach-grid'); if (!grid) return;
  const c = ctx(), have = OpsAch.get();
  $('#ach-count').textContent = `${have.size} of ${LIST.length} earned · ${OpsScores.totalStars()} of ${CASES.length * 3} stars`;
  // Earned badges first, so the short list on the board shows what you have.
  grid.innerHTML = [...LIST].sort((x, y) => have.has(y[0]) - have.has(x[0])).map(([id, name, how, glyph, colour, , prog]) => {
    const got = have.has(id);
    return `<li class="ach-b${got ? ' got' : ''}" data-c="${colour}"><span class="ach-ico" aria-hidden="true">${esc(glyph)}</span><span class="ach-t"><b>${esc(name)}</b><span>${esc(how)}</span></span><span class="ach-s">${got ? 'Earned' : prog ? esc(prog(c)) : 'Locked'}</span></li>`;
  }).join('');
}

window.OpsAchievements = { list: LIST, check, render, TRACK };
check(true); render();
// The footer was drawn before this file loaded; redraw it now that the achievement count is known.
OpsShell.footer?.();
// A solve counts once the score is stored; scores and solves from another device are granted quietly.
window.addEventListener('ops-solved', () => { check(false); render(); });
window.addEventListener('ops-seen', () => { check(false); render(); });
window.addEventListener('ops-linux', e => { check(e.detail?.source !== 'local'); render(); });
window.addEventListener('ops-photo', e => { check(e.detail?.source !== 'local'); render(); });
window.addEventListener('ops-marketing', e => { check(e.detail?.source !== 'local'); render(); });
window.addEventListener('ops-design', e => { check(e.detail?.source !== 'local'); render(); });
window.addEventListener('ops-canva', e => { check(e.detail?.source !== 'local'); render(); });
window.addEventListener('ops-entre', e => { check(e.detail?.source !== 'local'); render(); });
window.addEventListener('ops-lead', e => { check(e.detail?.source !== 'local'); render(); });
window.addEventListener('ops-pm', e => { check(e.detail?.source !== 'local'); render(); });
window.addEventListener('ops-aplus', e => { check(e.detail?.source !== 'local'); render(); });
window.addEventListener('ops-netplus', e => { check(e.detail?.source !== 'local'); render(); });
window.addEventListener('ops-secplus', e => { check(e.detail?.source !== 'local'); render(); });
window.addEventListener('ops-progress', e => { check(e.detail?.source !== 'local'); render(); });
window.addEventListener('ops-scores', e => { check(e.detail?.source !== 'local'); render(); });
window.addEventListener('ops-ach', render);
window.addEventListener('hashchange', () => { if (location.hash === '#home' || location.hash === '#board' || !location.hash) render(); });
})();
