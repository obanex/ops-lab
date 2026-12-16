// Ops Lab · Learn Business Leadership: the lessons and the models behind each tool.
// Bloom Bowls has grown, and the learner is the new manager of its newest shop, leading Amara, Ben, Chloe and Dev.
// The tools are small and generic: assign (match each row to a choice), compose (build a message from parts),
// a one-to-one conversation, pick lists, a step sequencer and a RACI chart. Everything is plain data, so the
// lessons can be tested without a browser; lead.js draws it.
(() => {
const TEAM = [
  ['amara', 'Amara', 'Started two weeks ago. Keen and full of energy, but has never worked in food before.'],
  ['ben', 'Ben', 'Five years’ experience and knows the shop inside out, but has seemed flat since being passed over for promotion.'],
  ['chloe', 'Chloe', 'Skilled, reliable and confident. Has asked for more responsibility.'],
  ['dev', 'Dev', 'Learned the basics, but recent mistakes have knocked his confidence and he has gone quiet.'],
];
const who = id => TEAM.find(t => t[0] === id)?.[1] || (id === 'you' ? 'You' : id);

// ── Assign: each row gets one choice ────────────────────────────────────────
const STYLES = [['direct', 'Directing', 'clear instructions, close follow-up'], ['coach', 'Coaching', 'direction plus encouragement and explanation'], ['support', 'Supporting', 'listen, involve, build commitment'], ['delegate', 'Delegating', 'hand over the work and the decisions']];
const STYLE_FIT = { amara: 'direct', dev: 'coach', ben: 'support', chloe: 'delegate' };
const QUADS = [['do', 'Do now'], ['schedule', 'Schedule'], ['delegate', 'Delegate'], ['drop', 'Drop']];
const JOBS = [
  ['blender', 'The main blender breaks just before the lunch rush', 'do'],
  ['inspector', 'The health inspector arrives in an hour', 'do'],
  ['training', 'Plan next month’s staff training', 'schedule'],
  ['oneones', 'Monthly one-to-ones with each team member', 'schedule'],
  ['pricelist', 'Reply to the supplier’s routine price-list email', 'delegate'],
  ['loyalty', 'Call a customer back about a lost loyalty card', 'delegate'],
  ['labels', 'Re-label the stockroom shelves by colour', 'drop'],
  ['newsletter', 'Read every post in an industry newsletter', 'drop'],
];
const PEOPLE = [['you', 'You', 4], ['amara', 'Amara', 6], ['ben', 'Ben', 4], ['chloe', 'Chloe', 3], ['dev', 'Dev', 5]];
const TASKS = [
  ['order', 'Place the weekly supplier order', 2], ['newstarter', 'Lead the new-starter training session', 3], ['reviews', 'Reply to customer reviews', 2],
  ['report', 'Write the quarterly report for the owners', 3], ['clean', 'Deep-clean the blenders', 1], ['learn', 'Learn the ordering system with Ben', 2],
];
const PEOPLE_NOTES = { you: 'Only you can report to the owners.', amara: 'Wants to learn how ordering works.', ben: 'The ordering expert.', chloe: 'Has asked to lead something.', dev: 'Great with customers.' };
function load(s) {
  const hours = Object.fromEntries(PEOPLE.map(([p]) => [p, 0]));
  for (const [t, , h] of TASKS) if (s.map?.[t]) hours[s.map[t]] += h;
  return { hours, over: PEOPLE.filter(([p, , cap]) => hours[p] > cap).map(p => p[0]), allSet: TASKS.every(([t]) => s.map?.[t]) };
}

// ── Compose: build something from one option per part ───────────────────────
const FEEDBACK = [
  ['situation', 'Situation', [['s2', 'Lately,', 0], ['s1', 'In yesterday’s lunch rush, around 12:30,', 1], ['s3', 'You always do this:', 0]]],
  ['behaviour', 'Behaviour', [['b2', 'you were lazy.', 0], ['b3', 'you clearly don’t care about our customers.', 0], ['b1', 'you left the till to restock the fridge while six customers were waiting.', 1]]],
  ['impact', 'Impact', [['i2', 'It was bad.', 0], ['i1', 'The queue reached the door and two customers walked out.', 1], ['i3', 'Everyone on the team thinks you are a problem.', 0]]],
  ['next', 'Next step', [['n2', 'Don’t let it happen again.', 0], ['n3', 'Anyway, no need to do anything about it.', 0], ['n1', 'Can we agree that restocking happens before 11:30, and talk about what gets in the way?', 1]]],
];
const OKR_O = [['o3', 'Sell 20% more bowls on Saturdays', 0], ['o1', 'Make Saturday mornings the best start to anyone’s weekend', 1], ['o2', 'Increase revenue', 0]];
const OKR_KR = [['k4', 'Hold more team meetings', 0], ['k1', 'Average wait at 8 a.m. under 4 minutes (from 9)', 1], ['k5', 'Try harder on Saturdays', 0], ['k2', 'Saturday customer rating from 4.1 to 4.6', 1], ['k6', 'Buy a third blender', 0], ['k3', 'Repeat Saturday customers up from 30% to 45%', 1]];
const OKR = [['objective', 'Objective', OKR_O], ['kr1', 'Key result 1', OKR_KR], ['kr2', 'Key result 2', OKR_KR], ['kr3', 'Key result 3', OKR_KR]];
const scoreOf = (parts, s) => parts.map(([k, , opts]) => opts.find(o => o[0] === s[k])?.[2] ?? null);

// ── One-to-one conversation ─────────────────────────────────────────────────
// Each turn: what Dev says, then your possible replies with how much trust each builds.
const TALK = [
  { dev: 'Hi. Yeah, everything’s fine, I guess.', opts: [['t1b', 'Great! Let’s go through the rota for next week then.', -1], ['t1c', 'Good. I wanted to talk about the mistakes on Tuesday.', -1], ['t1a', 'You said “I guess”. How are things really going for you at the moment?', 1]] },
  { dev: 'Honestly, it’s been a bit rubbish. I keep messing up the new menu.', open: 'It’s been a bit rubbish. I keep messing up the new menu.', opts: [['t2b', 'Just read the recipe cards more carefully and you’ll be fine.', -1], ['t2a', 'That sounds frustrating. What makes the new menu hard to get right?', 1], ['t2c', 'Oh, I struggled with menus too when I started. Let me tell you about it…', 0]] },
  { dev: 'I only ever get the closing shifts, so I never see the new dishes being made.', opts: [['t3c', 'Right. Shall we move on to your targets?', -1], ['t3b', 'Everyone has to do closing shifts sometimes.', -1], ['t3a', 'So you’re missing the chance to learn the dishes on the morning shifts. Is that right?', 1]] },
];
const ROOT = 'Yes, exactly. Chloe trains everyone on the morning prep, and I’ve never been on a morning. I feel left behind.';
const ACTIONS = [['tell', 'Fine, I’ll put you on mornings. That should fix it.', 0], ['no', 'I’m afraid that’s just how the rota works.', -1], ['ask', 'What would help you most?', 1]];
function talk(s) {
  const turns = s.turns || [], trust = turns.reduce((n, id, i) => n + (TALK[i]?.opts.find(o => o[0] === id)?.[2] || 0), 0);
  const solutionEarly = turns.some(id => ['t2b', 't3b'].includes(id));
  return { turns, trust, rootFound: turns.length === TALK.length && trust >= 3, solutionEarly, action: s.action || '', finished: turns.length === TALK.length && !!s.action };
}

// ── Pick lists ──────────────────────────────────────────────────────────────
const MEETING = {
  people: [['you', 'You', true], ['amara', 'Amara', true], ['ben', 'Ben', true], ['chloe', 'Chloe', true], ['dev', 'Dev', true], ['area', 'Area manager', false], ['accountant', 'Accountant', false], ['supplier', 'Fruit supplier', false]],
  agenda: [['goal', 'Agree the goal: cover the Saturday 7–9 a.m. rush', 5, true], ['avail', 'Go through everyone’s availability', 10, true], ['choose', 'Choose the rota', 10, true], ['owners', 'Agree who does what next', 5, true], ['menu', 'Brainstorm next year’s menu', 20, false], ['updates', 'A round of general updates', 15, false]],
  outcomes: [['discuss', 'Discuss the weekend rota'], ['decide', 'Decide the weekend rota'], ['catchup', 'Catch up as a team']],
};
const HIRING = {
  questions: [['h1', 'Tell me about a time you handled a long queue on your own.', 'good'], ['h2', 'Describe a time a customer complained. What did you do?', 'good'], ['h3', 'Are you planning to have children soon?', 'unlawful'], ['h4', 'Tell me about a mistake you made at work and what you learned.', 'good'], ['h5', 'If you were a smoothie, which flavour would you be?', 'irrelevant'], ['h6', 'How did you keep food areas clean and safe in your last job?', 'good'], ['h7', 'Where are you originally from?', 'unlawful']],
  table: { head: ['Scorecard (1–5)', 'Jordan', 'Sam'], rows: [['Handles pressure', '4', '3'], ['Customer care', '5', '2'], ['Learns from mistakes', '4', '3'], ['Food safety', '4', '2'], ['Total', '17', '10'], ['Interviewer’s note', 'Quiet, gave clear examples', 'Great chat, went to my school']] },
  choices: [['jordan', 'Hire Jordan'], ['sam', 'Hire Sam']],
};
function picks(s, list) { return list.filter(x => s.pick?.[x[0]]); }

// ── Sequence ────────────────────────────────────────────────────────────────
const STEPS = [
  ['agree', 'Agree a specific way of working and write it down'],
  ['ignore', 'Tell them to sort it out themselves'],
  ['separate', 'Talk to each person separately and really listen'],
  ['followup', 'Check in with both a week later'],
  ['judge', 'Decide who is right and announce it to the team'],
  ['needs', 'Help them say what each of them needs, not just what they want'],
  ['facts', 'Bring them together and agree the facts'],
];
const GOOD_ORDER = ['separate', 'facts', 'needs', 'agree', 'followup'];

// ── RACI chart ──────────────────────────────────────────────────────────────
const RACI_ROWS = [['menu', 'Choose the summer menu'], ['budget', 'Approve the menu budget'], ['order', 'Order the new ingredients'], ['train', 'Train staff on the new recipes'], ['boards', 'Update the menu boards']];
const RACI_COLS = [['you', 'You'], ['chloe', 'Chloe'], ['ben', 'Ben'], ['area', 'Area manager']];
const RACI_KEYS = ['', 'R', 'A', 'C', 'I'];
function raci(s) {
  const g = s.grid || {}, cell = (r, c) => g[`${r}.${c}`] || '';
  const rows = RACI_ROWS.map(([r]) => ({ r, A: RACI_COLS.filter(([c]) => cell(r, c) === 'A').length, R: RACI_COLS.filter(([c]) => cell(r, c) === 'R').length }));
  const rCount = Object.fromEntries(RACI_COLS.map(([c]) => [c, RACI_ROWS.filter(([r]) => cell(r, c) === 'R').length]));
  return { rows, oneA: rows.every(x => x.A === 1), someR: rows.every(x => x.R >= 1), rCount, youR: rCount.you, maxR: Math.max(...Object.values(rCount)) };
}

function run(tool, s, L) {
  switch (tool) {
    case 'assign': return { map: { ...(s.map || {}) }, ...(L?.load ? load(s) : {}) };
    case 'compose': { const parts = L.parts, sc = scoreOf(parts, s); return { sel: Object.fromEntries(parts.map(([k]) => [k, s[k] || ''])), scores: sc, all: sc.every(v => v != null) }; }
    case 'talk': return talk(s);
    case 'pick': return { pick: { ...(s.pick || {}) }, choice: s.choice || '' };
    case 'sequence': return { order: [...(s.order || [])] };
    case 'raci': return raci(s);
  }
  return {};
}

// ── The course ──────────────────────────────────────────────────────────────
const MODULES = [
  { id: 'self', name: 'Lead yourself first', blurb: 'Adapt your style to each person, and spend your time on what matters.' },
  { id: 'talk', name: 'Communicate', blurb: 'Feedback people can use, one-to-ones where you listen, and meetings that decide things.' },
  { id: 'team', name: 'Build the team', blurb: 'Delegate well, set goals that measure outcomes, and hire fairly.' },
  { id: 'hard', name: 'Through conflict and change', blurb: 'Settle disagreements properly and make it clear who does what.' },
];
const kr = (s, k) => OKR_KR.find(o => o[0] === s[k]);
const LESSONS = [
  { id: 'styles', mod: 'self', mins: 5, title: 'One style doesn’t fit everyone', tool: 'assign',
    intro: ['You have just become manager of Bloom Bowls’ newest shop. The most common mistake new managers make is leading everyone the same way.',
      '<b>Situational leadership</b> says the right style depends on the person’s <b>skill</b> at the task and their <b>commitment</b>: a keen beginner needs clear direction; an expert who has lost heart needs support; someone skilled and motivated just needs you to step back.',
      'Read about each person and choose how you will lead them.'],
    keys: [['Directing', 'new and keen: clear steps, close follow-up'], ['Coaching', 'some skill, wobbling: direction plus encouragement'], ['Supporting', 'skilled but unsure or flat: listen and involve'], ['Delegating', 'skilled and motivated: hand it over']],
    rows: TEAM.map(([id, n, d]) => [id, n, d]), choices: STYLES.map(([v, n]) => [v, n]), start: { map: {} }, action: 'Confirm the plan',
    tasks: [
      { text: 'Choose the style for <b>Amara</b>, the keen beginner.', how: 'Directing: clear instructions and close follow-up while she learns.', check: r => r.map.amara === 'direct', try: { map: { amara: 'direct' } } },
      { text: 'Choose the style for <b>Chloe</b>, skilled and asking for more.', how: 'Delegating: hand over the task and the decisions.', check: r => r.map.chloe === 'delegate', try: { map: { chloe: 'delegate' } } },
      { text: 'Get <b>all four</b> right.', how: 'Amara directing, Dev coaching, Ben supporting, Chloe delegating.', check: r => Object.entries(STYLE_FIT).every(([p, st]) => r.map[p] === st), try: { map: { ...STYLE_FIT } } },
    ],
    recap: ['Match your style to each person’s skill and commitment.', 'Beginners need direction; experts need room.', 'People change, so check again every few months.'] },

  { id: 'priorities', mod: 'self', mins: 5, title: 'Urgent isn’t the same as important', tool: 'assign',
    intro: ['A manager’s day fills up with whatever shouts loudest. The <b>Eisenhower matrix</b> sorts work by two questions: is it <b>urgent</b>, and is it <b>important</b>?',
      '<b>Do now</b> what is both. <b>Schedule</b> what is important but not urgent: this is where leadership happens, and it is the first thing to get squeezed out. <b>Delegate</b> what is urgent but not important for you to do. <b>Drop</b> the rest.',
      'Sort this Monday’s list.'],
    keys: [['Urgent', 'needs attention now'], ['Important', 'moves the team or the business forward'], ['Schedule', 'put it in the diary so it really happens'], ['Delegate', 'give it to someone who can do it well']],
    rows: JOBS.map(([id, t]) => [id, t, '']), choices: QUADS, start: { map: {} }, action: 'Plan my week',
    tasks: [
      { text: 'Put the two <b>emergencies</b> in Do now.', how: 'The broken blender and the health inspector.', check: r => r.map.blender === 'do' && r.map.inspector === 'do', try: { map: { blender: 'do', inspector: 'do' } } },
      { text: 'Make sure the <b>important but not urgent</b> work gets scheduled.', how: 'Staff training and the monthly one-to-ones: Schedule.', check: r => r.map.training === 'schedule' && r.map.oneones === 'schedule', try: { map: { training: 'schedule', oneones: 'schedule' } } },
      { text: 'Sort <b>all eight</b> correctly.', how: 'Delegate the price-list email and the loyalty-card call; drop the shelf labels and the newsletter.', check: r => JOBS.every(([id, , q]) => r.map[id] === q), try: { map: Object.fromEntries(JOBS.map(([id, , q]) => [id, q])) } },
    ],
    recap: ['Ask two questions: urgent? important?', 'Protect time for important, non-urgent work.', 'Delegating and dropping are part of the job.'] },

  { id: 'feedback', mod: 'talk', mins: 5, title: 'Feedback people can use', tool: 'compose', parts: FEEDBACK,
    intro: ['Vague or personal feedback (“you’re lazy”) makes people defensive and changes nothing. The <b>SBI model</b> keeps it fair and useful: the <b>Situation</b> (when and where), the <b>Behaviour</b> (what you saw, not what you think of them) and the <b>Impact</b> (what happened as a result).',
      'Then finish with a <b>next step</b> you agree together.',
      'Dev left the till during the lunch rush. Build what you will say.'],
    keys: [['Situation', 'when and where, specifically'], ['Behaviour', 'what they did, as a camera would see it'], ['Impact', 'the effect on customers, the team or the business'], ['Next step', 'agree it together']],
    start: {}, action: 'Rehearse it',
    tasks: [
      { text: 'Start with a <b>specific situation</b> and an <b>observable behaviour</b>.', how: '“In yesterday’s lunch rush, around 12:30, you left the till to restock the fridge while six customers were waiting.”', check: r => r.scores[0] === 1 && r.scores[1] === 1, try: { situation: 's1', behaviour: 'b1' } },
      { text: 'Add a <b>concrete impact</b>.', how: '“The queue reached the door and two customers walked out.”', check: r => r.scores[0] === 1 && r.scores[1] === 1 && r.scores[2] === 1, try: { situation: 's1', behaviour: 'b1', impact: 'i1' } },
      { text: 'Finish with a <b>next step you agree together</b>: all four parts strong.', how: '“Can we agree that restocking happens before 11:30, and talk about what gets in the way?”', check: r => r.all && r.scores.every(v => v === 1), try: { situation: 's1', behaviour: 'b1', impact: 'i1', next: 'n1' } },
    ],
    recap: ['Describe the behaviour, never the person.', 'Situation, behaviour, impact: specific and factual.', 'End with a next step you agree together.'] },

  { id: 'oneone', mod: 'talk', mins: 5, title: 'One-to-ones: listen first', tool: 'talk',
    intro: ['Dev has gone quiet lately. In a one-to-one, your job is to <b>understand before you solve</b>.',
      'Use <b>open questions</b> (“what”, “how”), <b>reflect back</b> what you hear, and hold back your advice. Jump to a fix, or turn the talk to yourself, and people close up.',
      'Choose your replies. If Dev trusts you enough, you will hear what is really going on.'],
    keys: [['Open question', 'can’t be answered yes or no'], ['Reflecting', 'say back what you heard, to check and show you listened'], ['Premature advice', 'a fix before you understand the problem'], ['Ownership', 'solutions people choose themselves stick']],
    start: { turns: [], action: '' }, action: 'End the one-to-one',
    tasks: [
      { text: 'Get to the <b>real reason</b> Dev is struggling.', how: 'Ask about “I guess”, ask what makes the menu hard, and reflect back what he says about shifts.', check: r => r.rootFound, try: { turns: ['t1a', 't2a', 't3a'] } },
      { text: 'Get there <b>without</b> offering a quick fix along the way.', how: 'Avoid “just read the recipe cards” and “everyone has to do closing shifts”.', check: r => r.rootFound && !r.solutionEarly, try: { turns: ['t1a', 't2a', 't3a'] } },
      { text: 'End with a next step <b>Dev</b> helps shape.', how: 'Ask “What would help you most?”.', check: r => r.rootFound && !r.solutionEarly && r.action === 'ask', try: { turns: ['t1a', 't2a', 't3a'], action: 'ask' } },
    ],
    recap: ['Ask open questions and reflect back.', 'Understand before you solve.', 'Let people shape their own next step.'] },

  { id: 'meetings', mod: 'talk', mins: 5, title: 'Meetings that decide things', tool: 'pick', groups: [['people', 'Who to invite', MEETING.people.map(([id, n]) => [id, n])], ['agenda', 'Agenda', MEETING.agenda.map(([id, t, m]) => [id, `${t} (${m} min)`])]], choice: { label: 'The meeting’s purpose', options: MEETING.outcomes },
    intro: ['You need a new weekend rota. A meeting is the right tool, if it is run well: <b>a clear purpose</b> (ideally a decision), <b>only the people needed</b>, and <b>an agenda that fits the time</b>.',
      'Everyone else can be told the result afterwards. Extra people and off-topic items make meetings long and decisions vague.',
      'Plan a meeting of 30 minutes or less.'],
    keys: [['Purpose', 'a decision beats a discussion'], ['Attendees', 'only those who decide or are affected'], ['Timebox', 'minutes for each item'], ['Owners', 'every action has a name and a date']],
    start: { pick: { you: true, area: true, accountant: true, menu: true, updates: true }, choice: '' }, action: 'Send the invite',
    tasks: [
      { text: 'Invite <b>only</b> the people the rota affects: you and the four staff.', how: 'You, Amara, Ben, Chloe and Dev. Untick the area manager, accountant and supplier.', check: r => MEETING.people.every(([id, , need]) => !!r.pick[id] === need), try: { pick: { you: true, amara: true, ben: true, chloe: true, dev: true } } },
      { text: 'Keep the agenda <b>on topic</b> and to <b>30 minutes or less</b>, with all four rota items.', how: 'Goal, availability, choose the rota, agree next steps: 30 minutes. Drop the menu brainstorm and the updates.', check: r => MEETING.agenda.every(([id, , , on]) => !!r.pick[id] === on), try: { pick: { goal: true, avail: true, choose: true, owners: true } } },
      { text: 'Give it a purpose that is a <b>decision</b>, with the right people and agenda.', how: 'Purpose: Decide the weekend rota.', check: r => r.choice === 'decide' && MEETING.people.every(([id, , need]) => !!r.pick[id] === need) && MEETING.agenda.every(([id, , , on]) => !!r.pick[id] === on), try: { pick: { you: true, amara: true, ben: true, chloe: true, dev: true, goal: true, avail: true, choose: true, owners: true }, choice: 'decide' } },
    ],
    recap: ['Meet to decide, not just to discuss.', 'Invite only who is needed; tell the rest afterwards.', 'Timebox the agenda and leave with named owners.'] },

  { id: 'delegate', mod: 'team', mins: 6, title: 'Delegate the right work', tool: 'assign', load: true,
    intro: ['New managers often keep too much: it feels quicker to do it yourself. But then you become the bottleneck and nobody grows.',
      'Delegate by <b>matching the task to the person</b>: their skills, what they want to learn, and the time they actually have. Keep only what truly needs you.',
      'Each person’s free hours this week are shown. Give every task an owner.'],
    keys: [['Capacity', 'the time someone really has free'], ['Stretch task', 'just beyond someone’s current skills, so they grow'], ['Keep', 'only what only you can do'], ['Bottleneck', 'when everything waits for you']],
    rows: TASKS.map(([id, t, h]) => [id, `${t} · ${h} h`, '']), choices: PEOPLE.map(([id, n]) => [id, n]), start: { map: {} }, action: 'Hand out the work',
    tasks: [
      { text: 'Give every task an owner, with <b>nobody over their free hours</b>.', how: 'For example: order Ben, training Chloe, reviews Dev, report you, cleaning Amara, learning Amara.', check: r => r.allSet && !r.over.length, try: { map: { order: 'ben', newstarter: 'chloe', reviews: 'dev', report: 'you', clean: 'amara', learn: 'amara' } } },
      { text: 'Give the <b>stretch</b> task to Chloe and the <b>learning</b> task to Amara, still within everyone’s hours.', how: 'Chloe leads the new-starter training; Amara learns ordering with Ben.', check: r => r.allSet && !r.over.length && r.map.newstarter === 'chloe' && r.map.learn === 'amara', try: { map: { order: 'ben', newstarter: 'chloe', reviews: 'dev', report: 'you', clean: 'amara', learn: 'amara' } } },
      { text: 'Keep <b>only</b> the owners’ report for yourself.', how: 'Give the order to Ben and the cleaning to Amara or Dev.', check: r => r.allSet && !r.over.length && r.map.newstarter === 'chloe' && r.map.learn === 'amara' && TASKS.every(([t]) => (r.map[t] === 'you') === (t === 'report')), try: { map: { order: 'ben', newstarter: 'chloe', reviews: 'dev', report: 'you', clean: 'dev', learn: 'amara' } } },
    ],
    recap: ['Delegate by skills, growth and capacity.', 'Stretch tasks develop people.', 'Keep only what only you can do.'] },

  { id: 'okrs', mod: 'team', mins: 5, title: 'Goals that measure outcomes', tool: 'compose', parts: OKR,
    intro: ['Many companies set goals as <b>OKRs</b>: an <b>Objective</b> (qualitative and inspiring: where you want to get to) and three or so <b>Key Results</b> (numbers that show you got there).',
      'Good key results measure <b>outcomes</b> (what changed for customers or the business), not <b>activities</b> (“hold more meetings”), and every one has a number.',
      'Saturday mornings are chaos. Set the shop’s goals for the next three months.'],
    keys: [['Objective', 'qualitative, memorable, motivating'], ['Key result', 'measurable: from X to Y'], ['Outcome', 'a result that matters'], ['Output', 'an activity or task, not a result']],
    start: {}, action: 'Set the goals',
    tasks: [
      { text: 'Pick an <b>inspiring, qualitative</b> objective.', how: '“Make Saturday mornings the best start to anyone’s weekend.” (“Sell 20% more” is a key result, not an objective.)', check: r => r.scores[0] === 1, try: { objective: 'o1' } },
      { text: 'Choose <b>at least two</b> measurable outcome key results.', how: 'For example the 8 a.m. wait time and the customer rating.', check: r => r.scores.slice(1).filter(v => v === 1).length >= 2, try: { objective: 'o1', kr1: 'k1', kr2: 'k2' } },
      { text: 'Finish: the objective plus <b>three different</b> measurable outcomes.', how: 'Wait time, customer rating and repeat customers.', check: r => r.all && r.scores.every(v => v === 1) && new Set([r.sel.kr1, r.sel.kr2, r.sel.kr3]).size === 3, try: { objective: 'o1', kr1: 'k1', kr2: 'k2', kr3: 'k3' } },
    ],
    recap: ['Objectives inspire; key results measure.', 'Measure outcomes, not activity.', 'Every key result needs a number: from X to Y.'] },

  { id: 'hiring', mod: 'team', mins: 6, title: 'Hire fairly', tool: 'pick', groups: [['questions', 'Questions to ask every candidate', HIRING.questions.map(([id, q]) => [id, q])]], table: HIRING.table, choice: { label: 'Your decision', options: HIRING.choices },
    intro: ['Gut feel in interviews is unreliable: we tend to like people who remind us of ourselves. A <b>structured interview</b> asks every candidate the same job-related questions and scores the answers against the same criteria.',
      '<b>Behavioural</b> questions (“tell me about a time…”) predict performance far better than puzzles. Questions about family plans, origin, religion, age and similar are unfair and, in many countries, unlawful.',
      'Choose four questions, then make the hire the evidence supports.'],
    keys: [['Structured interview', 'same questions, same scoring, for everyone'], ['Behavioural question', '“Tell me about a time when…”'], ['Scorecard', 'criteria from the job, scored 1–5'], ['Affinity bias', 'favouring people like us']],
    start: { pick: { h5: true }, choice: '' }, action: 'Confirm',
    tasks: [
      { text: 'Pick <b>four</b> behavioural, job-related questions.', how: 'The queue, the complaint, the mistake and food safety questions.', check: r => HIRING.questions.filter(([id, , k]) => k === 'good' && r.pick[id]).length >= 4, try: { pick: { h1: true, h2: true, h4: true, h6: true, h5: true } } },
      { text: 'Ask <b>no</b> unfair or irrelevant questions, only those four.', how: 'Untick the children, origin and smoothie questions.', check: r => HIRING.questions.every(([id, , k]) => !!r.pick[id] === (k === 'good')), try: { pick: { h1: true, h2: true, h4: true, h6: true } } },
      { text: 'Make the hire the <b>scorecard</b> supports.', how: 'Jordan scored 17 out of 20; Sam 10. “Went to my school” is not a criterion.', check: r => r.choice === 'jordan', try: { choice: 'jordan' } },
    ],
    recap: ['Ask everyone the same job-related questions.', 'Score against the criteria, then decide.', 'Watch for “people like me” bias.'] },

  { id: 'conflict', mod: 'hard', mins: 5, title: 'Resolve a conflict', tool: 'sequence',
    intro: ['Ben and Chloe have stopped speaking after an argument about how the morning prep is done. Ignored, conflict spreads; imposed solutions don’t stick.',
      'A reliable approach: hear each person <b>separately</b> first, bring them together to agree <b>the facts</b>, help each say what they <b>need</b> (their interests, not their positions), agree a <b>specific</b> way forward, and <b>follow up</b>.',
      'Build your plan from the steps. Leave out anything that would make it worse.'],
    keys: [['Positions', 'what people say they want'], ['Interests', 'why they want it: the needs underneath'], ['Facts first', 'agree what happened before discussing fixes'], ['Follow-up', 'check the agreement is working']],
    start: { order: ['judge'] }, action: 'Confirm the plan',
    tasks: [
      { text: 'Include the <b>five</b> helpful steps and <b>neither</b> harmful one.', how: 'Remove “tell them to sort it out” and “decide who is right”.', check: r => GOOD_ORDER.every(x => r.order.includes(x)) && r.order.length === 5, try: { order: ['separate', 'facts', 'needs', 'agree', 'followup'].reverse() } },
      { text: 'Start by talking to each person <b>separately</b>.', how: 'Move “Talk to each person separately” to the top.', check: r => r.order[0] === 'separate' && r.order.length === 5 && GOOD_ORDER.every(x => r.order.includes(x)), try: { order: ['separate', 'followup', 'agree', 'needs', 'facts'] } },
      { text: 'Put all five steps in the <b>right order</b>.', how: 'Separately, facts, needs, agree, follow up.', check: r => r.order.join() === GOOD_ORDER.join(), try: { order: [...GOOD_ORDER] } },
    ],
    recap: ['Listen to each person separately first.', 'Agree facts, then needs, then a specific way forward.', 'Follow up: agreements fade without it.'] },

  { id: 'raci', mod: 'hard', mins: 6, title: 'Who does what: RACI', tool: 'raci',
    intro: ['The summer menu launch is coming, and the last launch was chaos: two people ordered the same fruit, and nobody updated the menu boards.',
      'A <b>RACI chart</b> makes roles clear for each task: <b>R</b>esponsible (does the work), <b>A</b>ccountable (owns the outcome and signs it off: exactly <b>one</b> person), <b>C</b>onsulted (asked for input) and <b>I</b>nformed (kept up to date).',
      'Right now you are on everything. Click a cell to cycle through R, A, C, I and blank.'],
    keys: [['Responsible', 'does the work (one or more)'], ['Accountable', 'owns the result: exactly one per task'], ['Consulted', 'gives input before'], ['Informed', 'told after']],
    start: { grid: { 'menu.you': 'A', 'menu.chloe': 'A', 'budget.you': 'R', 'order.you': 'R', 'train.you': 'R', 'boards.you': 'R', 'budget.area': 'I' } }, action: 'Share the chart',
    tasks: [
      { text: 'Give every task <b>exactly one</b> Accountable person.', how: 'Area manager A for the budget; you A for the other four (remove Chloe’s A on the menu).', check: r => r.oneA, try: { grid: { 'menu.you': 'A', 'budget.area': 'A', 'order.you': 'A', 'train.you': 'A', 'boards.you': 'A' } } },
      { text: 'Make sure every task has <b>someone Responsible</b> too.', how: 'Chloe R for the menu and training, Ben R for ordering and boards, you R for the budget.', check: r => r.oneA && r.someR, try: { grid: { 'menu.you': 'A', 'menu.chloe': 'R', 'budget.area': 'A', 'budget.you': 'R', 'order.you': 'A', 'order.ben': 'R', 'train.you': 'A', 'train.chloe': 'R', 'boards.you': 'A', 'boards.ben': 'R' } } },
      { text: 'Share the work: you are Responsible for <b>at most one</b> task, and nobody for more than <b>two</b>.', how: 'You R only on the budget; Chloe R on menu and training; Ben R on ordering and boards.', check: r => r.oneA && r.someR && r.youR <= 1 && r.maxR <= 2, try: { grid: { 'menu.you': 'A', 'menu.chloe': 'R', 'budget.area': 'A', 'budget.you': 'R', 'order.you': 'A', 'order.ben': 'R', 'train.you': 'A', 'train.chloe': 'R', 'boards.you': 'A', 'boards.ben': 'R' } } },
    ],
    recap: ['Exactly one Accountable per task.', 'Someone must be Responsible for every task.', 'Spread the R’s: the leader shouldn’t do it all.'] },
];
LESSONS.forEach((l, i) => { l.modIndex = MODULES.findIndex(m => m.id === l.mod); const inMod = LESSONS.filter(x => x.mod === l.mod); l.no = `${l.modIndex + 1}.${inMod.indexOf(l) + 1}`; l.index = i; });

const REF = [
  ['Lead yourself', [['Situational', 'direct, coach, support, delegate'], ['Eisenhower', 'do, schedule, delegate, drop']]],
  ['Communicate', [['SBI', 'situation, behaviour, impact, next step'], ['One-to-ones', 'open questions, reflect, then solve'], ['Meetings', 'a decision, the right people, a timebox']]],
  ['Build the team', [['Delegate', 'skills, growth, capacity'], ['OKRs', 'inspiring objective, measurable outcomes'], ['Hiring', 'same questions, same scorecard']]],
  ['Conflict and change', [['Conflict', 'separately, facts, needs, agree, follow up'], ['RACI', 'one A per task, at least one R']]],
];

window.OpsLeadData = { MODULES, LESSONS, REF, TEAM, STYLES, QUADS, JOBS, PEOPLE, TASKS, PEOPLE_NOTES, FEEDBACK, OKR, TALK, ROOT, ACTIONS, MEETING, HIRING, STEPS, GOOD_ORDER, RACI_ROWS, RACI_COLS, RACI_KEYS, run, load, talk, raci, who };
})();
