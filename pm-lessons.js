// Ops Lab · Learn Project Management: the lessons and the models behind each tool.
// The learner runs the project to open Bloom Bowls' Riverside shop: by 1 March, on a $60,000 budget. Tools:
// assign (sort each row into a choice), a calculator sheet, a message builder, a critical-path planner and a
// Kanban board. Everything is plain data and maths, so it can be tested without a browser; pm.js draws it.
(() => {
function num(v) {
  const t = String(v ?? '').trim().toLowerCase().replace(/[$£€,\s%]/g, '').replace(/weeks?|wks?|w$/g, '');
  const m = t.match(/^(-?\d*\.?\d+)(k|m)?$/); if (!m) return NaN;
  return +m[1] * ({ k: 1e3, m: 1e6 }[m[2]] || 1);
}
const near = (v, want, tol) => Math.abs(num(v) - want) <= tol;

// ── 1.1 Scope ───────────────────────────────────────────────────────────────
const SCOPE = [
  ['fitout', 'Fit out the shop: counter, plumbing and power', 'in'], ['bigapp', 'Build a delivery app', 'out'],
  ['staff', 'Hire and train four staff', 'in'], ['logo', 'Redesign the Bloom Bowls logo', 'out'],
  ['promo', 'An opening-week promotion', 'in'], ['second', 'Open a second shop in the city centre', 'out'],
  ['safety', 'Health and safety sign-off', 'in'], ['menu', 'A new menu for every shop', 'out'],
];
const OBJECTIVES = [['vague', 'Open a great new shop'], ['smart', 'Open the Riverside shop by 1 March, within $60,000, serving 150 bowls a day by the end of March'], ['fame', 'Make Bloom Bowls famous across the city']];

// ── 1.2 Stakeholders ────────────────────────────────────────────────────────
const GRID = [['close', 'Manage closely'], ['satisfied', 'Keep satisfied'], ['informed', 'Keep informed'], ['monitor', 'Monitor']];
const STAKE = [
  ['owners', 'Bloom Bowls owners', 'Fund the project and approve every big decision. Very interested.', 'high', 'high', 'close'],
  ['landlord', 'The landlord', 'Can end the lease, but only cares that rent is paid and the building is safe.', 'high', 'low', 'satisfied'],
  ['staff', 'The new shop staff', 'Little say over the plan, but it shapes their jobs.', 'low', 'high', 'informed'],
  ['council', 'Council licensing officer', 'Can block the opening, but deals with hundreds of applications.', 'high', 'low', 'satisfied'],
  ['regulars', 'Riverside regulars’ group', 'Excited and chatty online; no say over the plan.', 'low', 'high', 'informed'],
  ['neighbours', 'Neighbouring shops', 'Little say and little interest, unless the works get noisy.', 'low', 'low', 'monitor'],
];

// ── 2.2 Critical path ───────────────────────────────────────────────────────
const TASKS = [
  ['A', 'Sign the lease', 1, []], ['B', 'Licence application', 3, ['A']], ['C', 'Fit-out', 4, ['A']], ['D', 'Hire staff', 3, ['A']],
  ['E', 'Install kitchen equipment', 1, ['C']], ['F', 'Train staff', 1, ['D', 'E']], ['G', 'Health inspection', 1, ['B', 'E']], ['H', 'Opening promotion', 2, ['A']],
];
const SPEEDUPS = [['C', 'Second fit-out crew: fit-out takes 3 weeks', 3000], ['D', 'Recruitment agency: hiring takes 2 weeks', 1500], ['B', 'Licence fast-track: application takes 2 weeks', 800]];
function schedule(speed = {}) {
  const dur = Object.fromEntries(TASKS.map(([id, , d]) => [id, d - (speed[id] ? 1 : 0)])), es = {}, ef = {};
  for (const [id, , , dep] of TASKS) { es[id] = Math.max(0, ...dep.map(x => ef[x])); ef[id] = es[id] + dur[id]; }
  const end = Math.max(...Object.values(ef)), ls = {}, lf = {};
  for (const [id] of [...TASKS].reverse()) { const succ = TASKS.filter(t => t[3].includes(id)).map(t => t[0]); lf[id] = succ.length ? Math.min(...succ.map(x => ls[x])) : end; ls[id] = lf[id] - dur[id]; }
  return { dur, es, ef, end, critical: TASKS.map(t => t[0]).filter(id => ls[id] === es[id]) };
}
function cpm(s) {
  const sp = s.speed || {}, sch = schedule(sp), picked = TASKS.map(t => t[0]).filter(id => s.crit?.[id]);
  const base = schedule();
  return { ...sch, length: s.ans?.length, picked, base, speeds: Object.keys(sp).filter(k => sp[k]), cost: SPEEDUPS.filter(([k]) => sp[k]).reduce((n, x) => n + x[2], 0) };
}

// ── 3.1 Risks ───────────────────────────────────────────────────────────────
const RESPONSES = [['avoid', 'Avoid'], ['reduce', 'Reduce'], ['transfer', 'Transfer'], ['accept', 'Accept']];
const RISKS = [
  ['marathon', 'Opening day clashes with the city marathon road closures', 5, 4, 'avoid', 'Move the opening date.'],
  ['licence', 'The licence is approved late', 4, 5, 'reduce', 'Apply early and book a pre-application meeting.'],
  ['late', 'The fit-out runs late', 3, 4, 'reduce', 'Weekly site checks and a penalty clause.'],
  ['leak', 'A water leak damages the new equipment', 2, 4, 'transfer', 'Insure the equipment.'],
  ['sick', 'Someone is off sick in launch week', 3, 2, 'accept', 'Low score: cover with overtime if it happens.'],
  ['fruit', 'Fruit prices rise by 5%', 3, 1, 'accept', 'Low score: absorb it.'],
];

// ── 3.2 Kanban ──────────────────────────────────────────────────────────────
const CARDS = [
  ['paint', 'Paint the walls', 'Finished yesterday'], ['shelves', 'Install shelves', ''], ['interview', 'Interview candidates', ''],
  ['electric', 'Book the electrician', 'Urgent: blocks the fit-out'], ['signage', 'Order signage', ''], ['ads', 'Write job ads', ''], ['menus', 'Print menus', ''],
];
const COLS = [['todo', 'To do'], ['doing', 'Doing'], ['done', 'Done']];
const WIP = 2;
function kanban(s) {
  const at = s.at || {}, by = c => CARDS.filter(([id]) => at[id] === c).map(x => x[0]);
  return { at: { ...at }, doing: by('doing'), done: by('done'), todo: by('todo') };
}

function run(tool, s, L) {
  switch (tool) {
    case 'assign': return { map: { ...(s.map || {}) }, choice: s.choice || '' };
    case 'calc': return { ans: { ...(s.ans || {}) }, choice: s.choice || '' };
    case 'compose': { const sc = L.parts.map(([k, , opts]) => opts.find(o => o[0] === s[k])?.[2] ?? null); return { scores: sc, all: sc.every(v => v != null) }; }
    case 'cpm': return cpm(s);
    case 'kanban': return kanban(s);
  }
  return {};
}

// ── The course ──────────────────────────────────────────────────────────────
const MODULES = [
  { id: 'start', name: 'Start right', blurb: 'Pin down what the project will and won’t do, and who cares about it.' },
  { id: 'plan', name: 'Plan', blurb: 'Estimate honestly, find the tasks that set the end date, and budget for surprises.' },
  { id: 'deliver', name: 'Deliver', blurb: 'Handle risks, keep work flowing, and measure whether you are on track.' },
  { id: 'control', name: 'Report and control', blurb: 'Tell the truth in status reports and keep changes under control.' },
];
const STATUS = [
  ['status', 'Status', [['green', 'Green: everything is on track.', 0], ['red', 'Red: the project is failing.', 0], ['amber', 'Amber: two weeks behind on the fit-out, but recoverable.', 1]]],
  ['summary', 'Summary', [['vague', 'Things are mostly fine, with some delays.', 0], ['fact', 'The fit-out is two weeks late after a plumbing fault. A second crew starts Monday and should win back one week. The opening is at risk by one week.', 1], ['blame', 'The plumber messed up again, as usual.', 0]]],
  ['ask', 'What you need', [['none', 'No asks this week.', 0], ['help', 'Please help.', 0], ['decide', 'Decision needed by Friday: approve $3,000 for the second crew, or move the opening to 8 March.', 1]]],
];

const LESSONS = [
  { id: 'scope', mod: 'start', mins: 5, title: 'Scope: what’s in and what’s out', tool: 'assign',
    intro: ['You are the project manager for Bloom Bowls’ new <b>Riverside shop</b>. Most projects that fail don’t fail at the end: they fail at the start, with a fuzzy goal and a list of “while we’re at it” extras.',
      'A good <b>objective</b> is SMART: specific, measurable, achievable, relevant and time-bound. The <b>scope</b> lists what the project will deliver, and just as importantly what it <b>won’t</b>.',
      'Pick the objective, then sort the ideas people have suggested.'],
    keys: [['SMART', 'specific, measurable, achievable, relevant, time-bound'], ['In scope', 'what this project delivers'], ['Out of scope', 'written down, so nobody assumes it'], ['Scope creep', 'extras sneaking in without a decision']],
    rows: SCOPE.map(([id, t]) => [id, t, '']), choices: [['in', 'In scope'], ['out', 'Out of scope']], choice: { label: 'The project objective', options: OBJECTIVES },
    start: { map: {}, choice: '' }, action: 'Approve the scope',
    tasks: [
      { text: 'Choose the <b>SMART</b> objective.', how: 'The one with the shop, a date, a budget and a number of bowls a day.', check: r => r.choice === 'smart', try: { choice: 'smart' } },
      { text: 'Put the four things that open the shop <b>in scope</b>.', how: 'Fit-out, staff, opening promotion and health and safety sign-off.', check: r => SCOPE.filter(x => x[2] === 'in').every(([id]) => r.map[id] === 'in'), try: { map: { fitout: 'in', staff: 'in', promo: 'in', safety: 'in' } } },
      { text: 'Sort <b>all eight</b>: the extras go out of scope.', how: 'The delivery app, new logo, second shop and new menu are separate projects.', check: r => SCOPE.every(([id, , v]) => r.map[id] === v), try: { map: Object.fromEntries(SCOPE.map(([id, , v]) => [id, v])) } },
    ],
    recap: ['Write a SMART objective before anything else.', 'List what is out of scope, not just what is in.', 'New ideas go through a decision, not straight into the plan.'] },

  { id: 'stakeholders', mod: 'start', mins: 5, title: 'Map your stakeholders', tool: 'assign', grid: true,
    intro: ['A <b>stakeholder</b> is anyone who affects the project or is affected by it. You can’t give everyone the same attention, so map them by <b>power</b> (can they change or stop it?) and <b>interest</b> (how much do they care?).',
      'High power and high interest: <b>manage closely</b>. High power, low interest: <b>keep satisfied</b> (don’t bore them, don’t surprise them). Low power, high interest: <b>keep informed</b>. Low and low: <b>monitor</b>.',
      'Place each stakeholder in the grid.'],
    keys: [['Power', 'can they change or stop the project?'], ['Interest', 'how much do they care?'], ['Keep satisfied', 'short, timely updates; no surprises'], ['Keep informed', 'regular news; they’ll spread the word']],
    rows: STAKE.map(([id, n, d]) => [id, n, d]), choices: GRID, start: { map: {} }, action: 'Save the map',
    tasks: [
      { text: 'Place the <b>project sponsor</b>, the owners.', how: 'High power, high interest: manage closely.', check: r => r.map.owners === 'close', try: { map: { owners: 'close' } } },
      { text: 'Place the two <b>high power, low interest</b> stakeholders.', how: 'The landlord and the council officer: keep satisfied.', check: r => r.map.landlord === 'satisfied' && r.map.council === 'satisfied', try: { map: { landlord: 'satisfied', council: 'satisfied' } } },
      { text: 'Place <b>all six</b>.', how: 'Staff and regulars: keep informed. Neighbours: monitor.', check: r => STAKE.every(x => r.map[x[0]] === x[5]), try: { map: Object.fromEntries(STAKE.map(x => [x[0], x[5]])) } },
    ],
    recap: ['Map stakeholders by power and interest.', 'Manage your sponsor closely.', 'Don’t surprise powerful people, even if they’re not interested day to day.'] },

  { id: 'estimate', mod: 'plan', mins: 5, title: 'Estimate with three points', tool: 'calc',
    intro: ['Single-number estimates are almost always optimistic. A <b>three-point estimate</b> asks for the <b>optimistic</b> (O), <b>most likely</b> (M) and <b>pessimistic</b> (P) durations.',
      'The <b>PERT</b> formula weights the most likely case: (O + 4M + P) ÷ 6. When the pessimistic case is far away (a long tail), the estimate moves above the most likely.',
      'Estimate the riskiest tasks. Answers in weeks, to one decimal place.'],
    keys: [['O, M, P', 'optimistic, most likely, pessimistic'], ['PERT estimate', '(O + 4M + P) ÷ 6'], ['Long tail', 'a pessimistic case far from the rest'], ['Range', 'say “4–5 weeks”, not “4 weeks”']],
    table: { head: ['Task', 'Optimistic', 'Most likely', 'Pessimistic'], rows: [['Fit-out', '3 weeks', '4 weeks', '8 weeks'], ['Hire staff', '2 weeks', '3 weeks', '7 weeks'], ['Licence application', '1 week', '2 weeks', '9 weeks']] },
    quiz: [{ id: 'fit', label: 'PERT estimate for the fit-out', unit: 'weeks' }, { id: 'lic', label: 'PERT estimate for the licence', unit: 'weeks' }],
    choice: { label: 'Why is the licence estimate a week above its “most likely” 2 weeks?', options: [['tail', 'Its pessimistic case is far away: a long tail of delay'], ['typo', 'The formula always adds a week'], ['bad', 'Licences are never approved on time']] },
    start: { ans: {}, choice: '' }, action: 'Check my estimates',
    tasks: [
      { text: 'PERT estimate for the <b>fit-out</b>.', how: '(3 + 4×4 + 8) ÷ 6 = 27 ÷ 6 = 4.5 weeks.', check: r => near(r.ans.fit, 4.5, 0.05), try: { ans: { fit: '4.5' } } },
      { text: 'PERT estimate for the <b>licence</b>.', how: '(1 + 4×2 + 9) ÷ 6 = 18 ÷ 6 = 3 weeks.', check: r => near(r.ans.lic, 3, 0.05), try: { ans: { lic: '3' } } },
      { text: 'Explain why the licence estimate is <b>higher</b> than its most likely case.', how: 'The pessimistic 9 weeks pulls it up: a long tail.', check: r => r.choice === 'tail', try: { choice: 'tail' } },
    ],
    recap: ['Ask for optimistic, most likely and pessimistic.', 'PERT: (O + 4M + P) ÷ 6.', 'Long tails mean real risk: plan for them.'] },

  { id: 'critical', mod: 'plan', mins: 6, title: 'Find the critical path', tool: 'cpm',
    intro: ['Some tasks can slip without delaying the opening; others can’t. The <b>critical path</b> is the longest chain of dependent tasks: it sets the end date, and any delay on it delays everything.',
      'Each bar starts when everything it depends on has finished. Tasks off the critical path have <b>float</b>: slack they can use without moving the end date.',
      'Work out how long the project takes, tick the critical tasks, then decide which speed-up is worth paying for.'],
    keys: [['Dependency', 'a task that must finish before another starts'], ['Critical path', 'the longest chain; it sets the end date'], ['Float', 'how far a task can slip without delaying the end'], ['Crashing', 'paying to shorten a critical task']],
    start: { crit: {}, speed: {}, ans: {} }, action: 'Confirm the plan',
    tasks: [
      { text: 'How many <b>weeks</b> does the project take?', how: 'Sign lease 1 + fit-out 4 + kitchen 1 + training or inspection 1 = 7 weeks.', check: r => !r.speeds.length && near(r.length, 7, 0.01), try: { ans: { length: '7' } } },
      { text: 'Tick <b>exactly</b> the tasks on the critical path.', how: 'Sign the lease, fit-out, kitchen equipment, training and inspection (A, C, E, F, G).', check: r => !r.speeds.length && r.picked.join() === r.critical.join(), try: { crit: { A: true, C: true, E: true, F: true, G: true } } },
      { text: 'Buy <b>one</b> speed-up that brings the opening forward a week (to 6 weeks).', how: 'Only the fit-out is on the critical path: buy the second crew.', check: r => r.speeds.length === 1 && r.end === 6, try: { speed: { C: true } } },
    ],
    recap: ['The longest chain of dependencies sets the end date.', 'Speeding up a task off the critical path changes nothing.', 'Watch critical tasks most closely.'] },

  { id: 'budget', mod: 'plan', mins: 5, title: 'Budget with contingency', tool: 'calc',
    intro: ['Something always costs more than expected. A sensible budget adds a <b>contingency</b> on top of the estimate: money set aside for known risks, often <b>10–15%</b>.',
      'Contingency isn’t padding to spend; it is managed, and anything left goes back.',
      'Add up the Riverside shop’s costs and check the plan fits the owners’ $60,000.'],
    keys: [['Base estimate', 'the sum of the costed work'], ['Contingency', 'a reserve for known risks, 10–15%'], ['Budget', 'base estimate + contingency'], ['Variance', 'the gap between budget and actual spend']],
    table: { head: ['Cost', 'Estimate'], rows: [['Fit-out', '$28,000'], ['Kitchen equipment', '$12,000'], ['Hiring and training', '$6,000'], ['Licence and inspection', '$1,500'], ['Opening promotion', '$4,500']] },
    quiz: [{ id: 'base', label: 'Base estimate', pre: '$' }, { id: 'cont', label: '10% contingency', pre: '$' }, { id: 'total', label: 'Total budget needed', pre: '$' }],
    choice: { label: 'Does it fit the owners’ $60,000?', options: [['yes', 'Yes, with room to spare'], ['no', 'No, it is over']] },
    start: { ans: {}, choice: '' }, action: 'Check the budget',
    tasks: [
      { text: 'Add up the <b>base estimate</b>.', how: '$28,000 + $12,000 + $6,000 + $1,500 + $4,500 = $52,000.', check: r => near(r.ans.base, 52000, 1), try: { ans: { base: '52,000' } } },
      { text: 'Work out the <b>10% contingency</b> and the <b>total budget</b>.', how: '$5,200 contingency, so $57,200 in total.', check: r => near(r.ans.cont, 5200, 1) && near(r.ans.total, 57200, 1), try: { ans: { cont: '5200', total: '57200' } } },
      { text: 'Does the total fit the <b>$60,000</b> the owners approved?', how: '$57,200 is $2,800 under: yes.', check: r => r.choice === 'yes', try: { choice: 'yes' } },
    ],
    recap: ['Add a contingency of 10–15% for known risks.', 'Track contingency like any other money.', 'Know your headroom before anyone asks for extras.'] },

  { id: 'risks', mod: 'deliver', mins: 6, title: 'Manage the risks', tool: 'assign', risk: true,
    intro: ['A <b>risk register</b> lists what might go wrong, scores it (<b>probability × impact</b>, each 1–5) and gives it a response.',
      'Four classic responses: <b>avoid</b> it (change the plan so it can’t happen), <b>reduce</b> it (make it less likely or less harmful), <b>transfer</b> it (insurance or a contract), or <b>accept</b> it (for small risks, and keep an eye on it).',
      'Choose a response for each risk on the Riverside project.'],
    keys: [['Risk score', 'probability × impact (1–25)'], ['Avoid', 'change the plan'], ['Reduce', 'lower the chance or the damage'], ['Transfer', 'insure or contract it out'], ['Accept', 'for low scores: watch it']],
    rows: RISKS.map(([id, t, p, i]) => [id, t, `Probability ${p} × impact ${i} = <b>${p * i}</b>`]), choices: RESPONSES, start: { map: {} }, action: 'Save the register',
    tasks: [
      { text: 'Give every risk scoring <b>12 or more</b> an active response (not Accept).', how: 'Marathon, licence and late fit-out: avoid or reduce.', check: r => RISKS.filter(x => x[2] * x[3] >= 12).every(x => r.map[x[0]] && r.map[x[0]] !== 'accept'), try: { map: { marathon: 'avoid', licence: 'reduce', late: 'reduce' } } },
      { text: '<b>Accept</b> the two low-scoring risks.', how: 'Sick in launch week (6) and fruit prices (3): accept.', check: r => r.map.sick === 'accept' && r.map.fruit === 'accept', try: { map: { sick: 'accept', fruit: 'accept' } } },
      { text: 'Give <b>all six</b> the best response.', how: 'Marathon: avoid (move the date). Licence and late fit-out: reduce. Water leak: transfer (insure).', check: r => RISKS.every(x => r.map[x[0]] === x[4]), try: { map: Object.fromEntries(RISKS.map(x => [x[0], x[4]])) } },
    ],
    recap: ['Score risks by probability × impact.', 'Big risks need an active response and an owner.', 'Insurance and contracts transfer risk; changing the plan avoids it.'] },

  { id: 'kanban', mod: 'deliver', mins: 5, title: 'Keep work flowing on a Kanban board', tool: 'kanban',
    intro: ['A <b>Kanban board</b> shows work moving from To do to Done. Its key rule is a <b>work-in-progress (WIP) limit</b>: only so many cards in Doing at once.',
      'Starting everything feels busy, but finishing is what counts. A WIP limit forces the team to finish before starting more, and makes blockers visible.',
      'The team’s WIP limit is <b>2</b>, and Doing is over it. Move the cards.'],
    keys: [['Kanban', 'a board that makes work visible'], ['WIP limit', 'the most cards allowed in progress'], ['Pull', 'start new work only when there is room'], ['Blocker', 'something stopping other work']],
    start: { at: { paint: 'doing', shelves: 'doing', interview: 'doing', electric: 'todo', signage: 'todo', ads: 'todo', menus: 'todo' } }, action: 'Update the board',
    tasks: [
      { text: 'Move the finished painting to <b>Done</b>.', how: '“Paint the walls” finished yesterday: move it right.', check: r => r.done.includes('paint'), try: { at: { paint: 'done', shelves: 'doing', interview: 'doing', electric: 'todo', signage: 'todo', ads: 'todo', menus: 'todo' } } },
      { text: 'Get Doing <b>within the WIP limit</b> of 2, with the urgent electrician booking in progress.', how: 'Move “Interview candidates” back to To do, then pull “Book the electrician” into Doing.', check: r => r.doing.length <= WIP && r.doing.includes('electric'), try: { at: { paint: 'done', shelves: 'doing', interview: 'todo', electric: 'doing', signage: 'todo', ads: 'todo', menus: 'todo' } } },
      { text: 'Both at once: painting done, electrician in progress, and no more than <b>2</b> in Doing.', how: 'Done: paint. Doing: electrician and shelves.', check: r => r.done.includes('paint') && r.doing.length <= WIP && r.doing.includes('electric'), try: { at: { paint: 'done', shelves: 'doing', interview: 'todo', electric: 'doing', signage: 'todo', ads: 'todo', menus: 'todo' } } },
    ],
    recap: ['Make work visible.', 'Limit work in progress: finish before starting.', 'Pull the most urgent work first.'] },

  { id: 'earned', mod: 'deliver', mins: 6, title: 'Are we on track? Earned value', tool: 'calc',
    intro: ['“We’ve spent half the budget” says nothing on its own. <b>Earned value</b> compares three numbers: what you <b>planned</b> to have done by now (PV), the budgeted value of what is <b>actually done</b> (EV), and what you have <b>actually spent</b> (AC).',
      '<b>SPI</b> = EV ÷ PV: below 1 means behind schedule. <b>CPI</b> = EV ÷ AC: below 1 means over budget.',
      'It is week 4 of 8. Work out where the project stands. Answers to two decimal places.'],
    keys: [['PV', 'planned value: the work scheduled by now'], ['EV', 'earned value: the work actually done, at budget'], ['AC', 'actual cost so far'], ['SPI / CPI', 'schedule and cost performance; 1.0 is on plan']],
    facts: [['Planned value (PV)', '$30,000'], ['Earned value (EV)', '$24,000'], ['Actual cost (AC)', '$27,000']],
    quiz: [{ id: 'spi', label: 'SPI (EV ÷ PV)' }, { id: 'cpi', label: 'CPI (EV ÷ AC)' }],
    choice: { label: 'So the project is…', options: [['ahead', 'Ahead and under budget'], ['behindunder', 'Behind schedule, under budget'], ['behindover', 'Behind schedule and over budget']] },
    start: { ans: {}, choice: '' }, action: 'Check',
    tasks: [
      { text: 'Work out the <b>SPI</b>.', how: '$24,000 ÷ $30,000 = 0.80.', check: r => near(r.ans.spi, 0.8, 0.005), try: { ans: { spi: '0.80' } } },
      { text: 'Work out the <b>CPI</b>.', how: '$24,000 ÷ $27,000 = 0.89.', check: r => near(r.ans.cpi, 0.889, 0.006), try: { ans: { cpi: '0.89' } } },
      { text: 'Say where the project stands.', how: 'Both below 1: behind schedule and over budget.', check: r => r.choice === 'behindover', try: { choice: 'behindover' } },
    ],
    recap: ['Compare planned, earned and actual.', 'SPI below 1: behind. CPI below 1: over budget.', 'Spot trouble in week 4, not week 8.'] },

  { id: 'status', mod: 'control', mins: 4, title: 'An honest status report', tool: 'compose', parts: STATUS,
    intro: ['Status reports are where projects get rescued or buried. Reports that say “green” until the week before the deadline lose trust for ever.',
      'A good report uses <b>RAG</b> honestly (red, amber, green), states the <b>facts</b> and what you are doing about them, and ends with a <b>clear ask</b>: a decision and a deadline.',
      'The fit-out is two weeks late. Write this week’s report to the owners.'],
    keys: [['Green', 'on track'], ['Amber', 'at risk, but recoverable with action'], ['Red', 'won’t hit the target without a big change'], ['The ask', 'the decision you need, from whom, by when']],
    start: {}, action: 'Send the report',
    tasks: [
      { text: 'Choose an <b>honest</b> RAG status.', how: 'Amber: behind but recoverable. Green hides it; red overstates it.', check: r => r.scores[0] === 1, try: { status: 'amber' } },
      { text: 'Add a <b>factual</b> summary: the cause, the fix and the impact.', how: 'The plumbing-fault summary with the second crew and the one-week risk.', check: r => r.scores[0] === 1 && r.scores[1] === 1, try: { status: 'amber', summary: 'fact' } },
      { text: 'Finish with a <b>clear decision</b> and a deadline.', how: '“Decision needed by Friday…”.', check: r => r.all && r.scores.every(v => v === 1), try: { status: 'amber', summary: 'fact', ask: 'decide' } },
    ],
    recap: ['Use RAG honestly: amber early beats red late.', 'Facts, actions, impact. No blame.', 'Ask for a specific decision by a specific date.'] },

  { id: 'change', mod: 'control', mins: 5, title: 'Handle a change request', tool: 'calc',
    intro: ['Halfway through, the owners ask: “Can we add a juice bar while we’re at it?” This is how scope creep starts.',
      '<b>Change control</b> means every change gets the same treatment: work out its impact on <b>cost</b>, <b>time</b> and <b>scope</b>, then the sponsor decides: approve, reject, or <b>defer</b> it to a later phase.',
      'Assess the juice bar against the current plan.'],
    keys: [['Change request', 'a written ask to change scope, time or cost'], ['Impact', 'the effect on cost, schedule and risk'], ['Defer', 'do it later, as its own piece of work'], ['Baseline', 'the approved plan you measure against']],
    table: { head: ['', 'Current plan', 'Juice bar adds'], rows: [['Cost', '$57,200 (including contingency)', '$9,000'], ['Time', 'Opens 1 March', '+2 weeks'], ['Other', '', 'A separate drinks licence']] },
    facts: [['Approved budget', '$60,000'], ['Hard deadline', 'Opening day is booked with the press for 1 March']],
    quiz: [{ id: 'newcost', label: 'New total cost with the juice bar', pre: '$' }, { id: 'over', label: 'How far over the approved budget', pre: '$' }],
    choice: { label: 'Your recommendation', options: [['approve', 'Approve it now'], ['reject', 'Reject it for good'], ['defer', 'Defer it: a phase two after opening']] },
    start: { ans: {}, choice: '' }, action: 'Send the recommendation',
    tasks: [
      { text: 'Work out the <b>new total cost</b>.', how: '$57,200 + $9,000 = $66,200.', check: r => near(r.ans.newcost, 66200, 1), try: { ans: { newcost: '66200' } } },
      { text: 'How far <b>over budget</b> would that be?', how: '$66,200 − $60,000 = $6,200.', check: r => near(r.ans.over, 6200, 1), try: { ans: { over: '6200' } } },
      { text: 'Recommend what to do.', how: 'It breaks the budget and the press date, but it is a good idea: defer it to phase two.', check: r => r.choice === 'defer', try: { choice: 'defer' } },
    ],
    recap: ['Every change gets assessed for cost, time and risk.', 'The sponsor decides, with the facts in front of them.', '“Not now” is often the best answer for a good idea.'] },
];
LESSONS.forEach((l, i) => { l.modIndex = MODULES.findIndex(m => m.id === l.mod); const inMod = LESSONS.filter(x => x.mod === l.mod); l.no = `${l.modIndex + 1}.${inMod.indexOf(l) + 1}`; l.index = i; });

const REF = [
  ['Start', [['Objective', 'SMART'], ['Scope', 'list what’s out as well as in'], ['Stakeholders', 'power × interest grid']]],
  ['Plan', [['PERT', '(O + 4M + P) ÷ 6'], ['Critical path', 'the longest chain sets the end'], ['Contingency', '10–15% for known risks']]],
  ['Deliver', [['Risk score', 'probability × impact'], ['WIP limit', 'finish before starting'], ['SPI / CPI', 'EV ÷ PV, EV ÷ AC']]],
  ['Control', [['RAG', 'honest, early'], ['Change control', 'assess, then the sponsor decides']]],
];

window.OpsPMData = { MODULES, LESSONS, REF, SCOPE, OBJECTIVES, GRID, STAKE, TASKS, SPEEDUPS, RISKS, RESPONSES, CARDS, COLS, WIP, STATUS, run, schedule, cpm, kanban, num };
})();
