// Ops Lab · Learn Entrepreneurship: the lessons and the models behind each tool.
// The learner plans Bloom Bowls, a made-up smoothie-bowl stall at a weekend market, from the idea to raising
// money. Each tool (a lean canvas, customer interviews, a calculator sheet, a pricing model, a cash-flow plan,
// an experiment board, a pitch builder and a funding calculator) is plain data and maths, so it can be tested
// without a browser; entre.js draws it.
(() => {
const NAME = 'Bloom Bowls';
// Numbers as people type them: "$20,000,000", "20m", "600k", "62 bowls", "80%".
function num(v) {
  const t = String(v ?? '').trim().toLowerCase().replace(/[$£€,\s%]/g, '').replace(/bowls?|weeks?|per|\/|x$/g, '');
  const m = t.match(/^(-?\d*\.?\d+)(k|m|million|thousand|bn)?$/); if (!m) return NaN;
  return +m[1] * ({ k: 1e3, thousand: 1e3, m: 1e6, million: 1e6, bn: 1e9 }[m[2]] || 1);
}
const near = (v, want, tol) => Math.abs(num(v) - want) <= tol;

// ── 1.1 Lean canvas ─────────────────────────────────────────────────────────
const CANVAS = [
  ['customer', 'Customer', 'Who exactly is it for?', [
    ['everyone', 'Everyone who eats breakfast', { vague: true }],
    ['health', 'People who care about healthy food', { vague: true }],
    ['gym', 'Gym-goers aged 20–35 who train before work', { seg: 'gym' }],
    ['parents', 'Parents at the Saturday market with children under 10', { seg: 'parents' }]]],
  ['problem', 'Problem', 'What gets in their way today?', [
    ['tasty', 'Food should taste nice', {}],
    ['gymfast', 'No quick, healthy breakfast near the gym at 7 a.m.', { seg: 'gym' }],
    ['kidsnack', 'Hard to find a healthy treat children actually want', { seg: 'parents' }],
    ['pricey', 'Smoothies are too cheap', {}]]],
  ['solution', 'Solution', 'The simplest thing that solves it', [
    ['preorder', 'Pre-order a bowl on your phone, collect it in two minutes', { seg: 'gym' }],
    ['minibar', 'Mini bowls with a build-your-own topping bar', { seg: 'parents' }],
    ['app', 'An app with AI smoothie recipes', { big: true }],
    ['everything', 'Every kind of food, all day', { big: true }]]],
  ['uvp', 'Unique value', 'Why them, in one line', [
    ['fast', 'A healthy breakfast in your hand in two minutes', { seg: 'gym' }],
    ['fun', 'The healthy treat children ask for by name', { seg: 'parents' }],
    ['best', 'The best smoothies in the world', {}],
    ['cheap', 'The cheapest food at the market', {}]]],
];
const pick = (box, id) => CANVAS.find(b => b[0] === box)[3].find(o => o[0] === id);
function canvas(s) {
  const seg = k => s[k] ? pick(k, s[k])[2].seg : null;
  const c = seg('customer');
  return { picked: CANVAS.every(([k]) => s[k]), specific: !!c, problemFits: !!c && seg('problem') === c, solutionFits: !!c && seg('solution') === c && seg('uvp') === c, ...Object.fromEntries(CANVAS.map(([k]) => [k, s[k]])) };
}

// ── 1.2 Customer interviews ─────────────────────────────────────────────────
// Good questions ask about real past behaviour; bad ones invite polite guesses about the future.
const QUESTIONS = [
  ['q1', 'Tell me about the last time you had breakfast before training.', true, '3 of 5 skipped it; 2 grabbed a coffee and a protein bar on the way.'],
  ['q2', 'Would you buy a smoothie bowl from us?', false, 'All 5 said “yes, probably!” (people are polite).'],
  ['q3', 'What do you do now when there is no time to eat?', true, 'Most buy something at the petrol station or eat nothing until 10 a.m.'],
  ['q4', 'Don’t you think a healthy breakfast is important?', false, 'Everyone agreed. You learned nothing new.'],
  ['q5', 'How much did you spend on breakfast last week?', true, 'Between $12 and $25 a week, about $4–6 each time.'],
  ['q6', 'How much would you pay for our amazing bowls?', false, 'Guesses from $2 to $15: hypothetical and all over the place.'],
  ['q7', 'What have you tried to fix it?', true, 'Two tried meal prep on Sundays and gave up within a month.'],
  ['q8', 'Do you like smoothies?', false, '4 of 5 said yes. Liking is not buying.'],
];
const CONCLUSIONS = { all: 'Everyone will buy: they all said yes', gap: 'Most skip breakfast or make do: a real gap at about $4–6', none: 'Nobody cares about breakfast' };
function interview(s) {
  const asked = QUESTIONS.filter(q => s.asked?.[q[0]]);
  return { asked: asked.map(q => q[0]), good: asked.filter(q => q[2]).length, bad: asked.filter(q => !q[2]).length, ran: !!s.ran, conclusion: s.conclusion || '' };
}

// ── 2.1 Pricing ─────────────────────────────────────────────────────────────
// Weekly bowls sold fall as the price rises: units = 900 × e^(−price ÷ 3.2).
const COSTS = [['Fruit', 1.1], ['Toppings', 0.5], ['Bowl and spoon', 0.4]];
const units = p => 900 * Math.exp(-p / 3.2);
const unitCost = s => COSTS.reduce((n, [k, v]) => n + (k === 'Fruit' && s.bulk ? 0.8 : v), 0);
const profitAt = (p, c) => (p - c) * units(p);
function bestPrice(c) { let best = [0, -Infinity]; for (let p = 3; p <= 12.001; p += 0.05) { const v = profitAt(p, c); if (v > best[1]) best = [p, v]; } return best; }
function pricing(s) {
  const c = unitCost(s), p = s.price, u = units(p), [bp, bv] = bestPrice(c);
  return { price: p, cost: c, bulk: !!s.bulk, units: u, margin: (p - c) / p, profit: profitAt(p, c), best: bv, bestPrice: bp };
}

// ── 2.3 Cash flow ───────────────────────────────────────────────────────────
const CASH = { start: 3000, revenue: [1200, 1800, 2400, 3000, 3400, 3800], varShare: 0.4, fixed: 900, equipment: 4000, boost: 0.25, loan: 2000, repay: 200 };
function cash(s) {
  const buy = +s.buy || 0, loan = !!s.loan; let bal = CASH.start + (loan ? CASH.loan : 0);
  const rows = CASH.revenue.map((r, i) => {
    const m = i + 1, rev = r * (buy && m > buy ? 1 + CASH.boost : 1), costs = rev * CASH.varShare + CASH.fixed + (loan && m > 1 ? CASH.repay : 0) + (m === buy ? CASH.equipment : 0);
    bal += rev - costs; return { m, rev, costs, bal };
  });
  return { buy, loan, rows, low: Math.min(...rows.map(r => r.bal)), end: rows[5].bal };
}

// ── 3.1 Experiment board ────────────────────────────────────────────────────
const EXPERIMENTS = [
  ['app', 'Build the pre-order app first', 8000, '3 months', 'none', 'You learn whether you can build an app, not whether people will pre-order.'],
  ['cafe', 'Rent a café unit by the gym', 2000, '1 month+', 'strong', 'Real evidence, but at a cost you may never get back.'],
  ['friends', 'Ask friends if they like the idea', 0, '1 day', 'none', 'Friends are kind. No one commits to anything.'],
  ['survey', 'Online survey: “Would you pre-order?”', 0, '1 week', 'weak', 'Cheap, but answers about the future are guesses.'],
  ['presell', 'With the gym’s permission, take paid pre-orders for one week and deliver from the stall', 60, '1 week', 'strong', 'People pay before you build anything big. That is real evidence.'],
];
const RESULT = 34; // pre-orders the test brings in
function experiment(s) {
  const e = EXPERIMENTS.find(x => x[0] === s.exp);
  return { exp: s.exp || '', cost: e?.[2], evidence: e?.[4], bar: num(s.bar), barSet: Number.isFinite(num(s.bar)) && num(s.bar) > 0, ran: !!s.ran, result: s.ran && s.exp === 'presell' ? RESULT : null, decision: s.decision || '' };
}
const rightCall = r => r.result != null && r.barSet && (r.result >= r.bar ? r.decision === 'go' : r.decision === 'rethink');

// ── 3.2 Pitch builder ───────────────────────────────────────────────────────
const PITCH = [
  ['hook', 'Hook', [
    ['h1', 'Every morning, thousands of people train hungry.'],
    ['h2', 'Hi, my name is Sam and I have always been passionate about food, health, cooking and the wonderful world of fruit since I was a small child growing up.'],
    ['h3', 'Smoothies.']]],
  ['problem', 'Problem', [
    ['p1', 'Gym-goers who train before work have nowhere to get a quick, healthy breakfast at 7 a.m.'],
    ['p2', 'There are so many different problems in the food industry today, including prices, quality, supply chains, packaging, waste, staffing, regulation and much more, and we want to help with all of them.']]],
  ['solution', 'Solution', [
    ['s1', 'Bloom Bowls lets them pre-order a fresh bowl and collect it in two minutes at the gym door.'],
    ['s2', 'We make bowls.']]],
  ['proof', 'Proof', [
    ['t1', 'In a one-week test at one gym, 34 people paid in advance.'],
    ['t2', 'Everyone we talked to loved it.']]],
  ['ask', 'The ask', [
    ['a1', 'We are looking for a second gym partner: could we talk next week?'],
    ['a2', 'Let me know what you think.']]],
];
function pitch(s) {
  const parts = PITCH.map(([k, , opts]) => opts.find(o => o[0] === s[k])?.[1] || '').filter(Boolean);
  const words = parts.join(' ').split(/\s+/).filter(Boolean).length;
  return { all: PITCH.every(([k]) => s[k]), words, seconds: words / 2.5, hasNumber: /\d/.test(PITCH[3][2].find(o => o[0] === s.proof)?.[1] || ''), clearAsk: s.ask === 'a1', ...Object.fromEntries(PITCH.map(([k]) => [k, s[k]])) };
}

// ── 4.2 Funding ─────────────────────────────────────────────────────────────
function equity(s) {
  const pre = s.pre, raise = s.raise, post = pre + raise;
  return { pre, raise, post, investor: raise / post, founder: pre / post, ans: s.ans || {} };
}

function run(tool, s) {
  switch (tool) {
    case 'canvas': return canvas(s);
    case 'interview': return interview(s);
    case 'calc': return { ans: s.ans || {}, choice: s.choice || '' };
    case 'pricing': return pricing(s);
    case 'cash': return cash(s);
    case 'experiment': return experiment(s);
    case 'pitch': return pitch(s);
    case 'equity': return equity(s);
  }
  return {};
}

// ── The course ──────────────────────────────────────────────────────────────
const MODULES = [
  { id: 'idea', name: 'From idea to customer', blurb: 'Pin down who it is for, check the problem is real, and size the market.' },
  { id: 'money', name: 'The money', blurb: 'Price for profit, know your break-even point, and never run out of cash.' },
  { id: 'launch', name: 'Test and pitch', blurb: 'Learn the most for the least money, then explain it in thirty seconds.' },
  { id: 'grow', name: 'Run and grow', blurb: 'Read the numbers that matter and understand what raising money costs.' },
];

const LESSONS = [
  { id: 'canvas', mod: 'idea', mins: 5, title: 'Sketch the business on one page', tool: 'canvas',
    intro: [`Meet <b>${NAME}</b>: your idea for a smoothie-bowl stall at the Saturday market. Before spending anything, founders sketch the business on one page, often a <b>Lean Canvas</b>.`,
      'The most common mistake is a customer like “everyone”. You can’t find, reach or please everyone. A good canvas names a <b>specific customer</b>, a <b>problem they really have</b>, a <b>simple solution</b> to that problem, and a one-line <b>reason to choose you</b>.',
      'Every box must tell the same story. Pick one statement for each box.'],
    keys: [['Lean Canvas', 'a one-page business plan'], ['Customer segment', 'a specific group you can find and reach'], ['Problem', 'something they struggle with today'], ['Unique value proposition', 'why they should choose you, in one line']],
    start: {}, action: 'Check the canvas',
    tasks: [
      { text: 'Choose a <b>specific</b> customer: a group you could actually find this Saturday.', how: 'Gym-goers aged 20–35 who train before work (or the parents at the market).', check: r => r.specific, try: { customer: 'gym' } },
      { text: 'Choose the problem <b>that customer</b> really has.', how: 'For gym-goers: no quick, healthy breakfast near the gym at 7 a.m.', check: r => r.problemFits, try: { customer: 'gym', problem: 'gymfast' } },
      { text: 'Finish the canvas: a <b>solution</b> and <b>unique value</b> that fit the same customer and problem.', how: 'Pre-order and collect in two minutes; “A healthy breakfast in your hand in two minutes”.', check: r => r.picked && r.problemFits && r.solutionFits, try: { customer: 'gym', problem: 'gymfast', solution: 'preorder', uvp: 'fast' } },
    ],
    recap: ['Name a customer specific enough to find this week.', 'Start from their problem, not your product.', 'Every box on the canvas should tell the same story.'] },

  { id: 'interviews', mod: 'idea', mins: 5, title: 'Talk to customers the right way', tool: 'interview',
    intro: ['Before building anything, talk to the people on your canvas. But ask the wrong questions and you will hear what you want to hear.',
      'Polite people say “yes, I’d buy that!” and then never do. Ask about <b>what they actually did in the past</b>, not what they <b>would</b> do, and never pitch your idea in the question.',
      'You have five gym-goers for ten minutes each. Pick your questions, run the interviews, then decide what you learned.'],
    keys: [['Past behaviour', '“Tell me about the last time…”'], ['Leading question', 'one that hints at the answer you want'], ['Hypothetical', '“Would you…?” invites polite guesses'], ['Evidence', 'what people did or paid, not what they said they would']],
    start: { asked: {}, ran: false, conclusion: '' }, action: 'Save my notes',
    tasks: [
      { text: 'Ask at least <b>three</b> questions about what people actually did, then run the interviews.', how: 'Pick: the last breakfast before training, what they do with no time, last week’s spend, what they have tried.', check: r => r.ran && r.good >= 3, try: { asked: { q1: true, q3: true, q5: true }, ran: true } },
      { text: 'Run them with <b>no</b> leading or “would you” questions at all.', how: 'Untick “Would you buy…”, “Don’t you think…”, “How much would you pay…” and “Do you like…”.', check: r => r.ran && r.good >= 3 && r.bad === 0, try: { asked: { q1: true, q3: true, q5: true, q7: true }, ran: true } },
      { text: 'From those honest interviews, choose <b>what you learned</b>.', how: 'Most skip breakfast or make do: a real gap at about $4–6.', check: r => r.ran && r.good >= 3 && r.bad === 0 && r.conclusion === 'gap', try: { asked: { q1: true, q3: true, q5: true, q7: true }, ran: true, conclusion: 'gap' } },
    ],
    recap: ['Ask about the past, not the future.', 'Never pitch inside a question.', 'Compliments and “I would buy it” are not evidence.'] },

  { id: 'market', mod: 'idea', mins: 5, title: 'How big could it be?', tool: 'calc',
    intro: ['Investors and lenders will ask how big the opportunity is. Founders answer with three numbers.',
      '<b>TAM</b> (total addressable market): everyone who could buy, times what they spend a year. <b>SAM</b> (serviceable available market): the part you can actually reach. <b>SOM</b> (serviceable obtainable market): the share you can realistically win soon.',
      'Work them out for Bloom Bowls from the facts. Type numbers like <code>20,000,000</code> or <code>20m</code>.'],
    keys: [['TAM', 'everyone who could buy × yearly spend'], ['SAM', 'the part you can reach'], ['SOM', 'the share you can realistically win'], ['Bottom-up', 'build sizes from real counts, not “1% of a huge number”']],
    facts: [['Gym members in the city', '40,000'], ['Breakfast spend on training days', '$500 a year each'], ['Members at the 3 gyms within 1 km', '3,000'], ['Of those, train in the morning', '40%'], ['Share you could win in year one', '5% of what you can reach']],
    quiz: [{ id: 'tam', label: 'TAM', pre: '$', unit: 'a year' }, { id: 'sam', label: 'SAM', pre: '$', unit: 'a year' }, { id: 'som', label: 'SOM', pre: '$', unit: 'a year' }],
    start: { ans: {} }, action: 'Check my numbers',
    tasks: [
      { text: 'Work out the <b>TAM</b>.', how: '40,000 members × $500 = $20,000,000 a year.', check: r => near(r.ans.tam, 20e6, 1e5), try: { ans: { tam: '20m' } } },
      { text: 'Work out the <b>SAM</b>.', how: '3,000 × 40% = 1,200 morning members × $500 = $600,000.', check: r => near(r.ans.sam, 6e5, 5e3), try: { ans: { sam: '600,000' } } },
      { text: 'Work out the <b>SOM</b>.', how: '5% of $600,000 = $30,000 in year one.', check: r => near(r.ans.som, 3e4, 500), try: { ans: { som: '30000' } } },
    ],
    recap: ['Build market size from real counts you can check.', 'The SOM is the number to plan with.', 'A small, reachable market you can win beats a huge one you can’t.'] },

  { id: 'pricing', mod: 'money', mins: 6, title: 'Price for profit', tool: 'pricing',
    intro: ['Each bowl costs about <b>$2.00</b> to make. Price too low and every sale earns almost nothing; price too high and few people buy.',
      '<b>Gross margin</b> is the share of the price you keep after the cost of making it: (price − cost) ÷ price. Food businesses aim for <b>60% or more</b>, because rent, wages and everything else come out of that.',
      'The chart shows weekly gross profit at each price, from what similar stalls sell. Move the price and find the sweet spot.'],
    keys: [['Unit cost', 'what one bowl costs to make'], ['Gross margin', '(price − cost) ÷ price'], ['Gross profit', '(price − cost) × bowls sold'], ['Price sensitivity', 'higher prices sell fewer bowls']],
    start: { price: 3.5, bulk: false }, action: 'Set this price',
    tasks: [
      { text: 'Set a price with a gross margin of <b>60% or more</b>.', how: '$5.00 or above: ($5 − $2) ÷ $5 = 60%.', check: r => r.margin >= 0.6, try: { price: 5.25 } },
      { text: 'Find a price that earns within <b>3%</b> of the most weekly profit possible.', how: 'Around $5.00–$5.50. The top of the chart is at about $5.20.', check: r => !r.bulk && r.profit >= r.best * 0.97, try: { price: 5.25 } },
      { text: 'Turn on <b>bulk-buying fruit</b> (fruit drops to $0.80), then find the new best price, within 3% of the maximum.', how: 'Bulk buying on; about $4.75–$5.00.', check: r => r.bulk && r.profit >= r.best * 0.97, try: { bulk: true, price: 4.9 } },
    ],
    recap: ['Know your unit cost to the cent.', 'Aim for a gross margin of 60% or more in food.', 'The best price balances margin against how many people buy.'] },

  { id: 'breakeven', mod: 'money', mins: 5, title: 'Find your break-even point', tool: 'calc',
    intro: ['Some costs come every week whether you sell one bowl or a thousand: these are <b>fixed costs</b>. Each bowl you sell at $5.25 leaves $3.25 after its own costs: its <b>contribution</b>.',
      'Your <b>break-even point</b> is how many bowls cover the fixed costs: fixed costs ÷ contribution per bowl. Everything after that is profit.',
      'Compare the Saturday market with a weekday pitch outside a café near the gyms. Round break-even up to whole bowls.'],
    keys: [['Fixed costs', 'rent, insurance, loan repayments'], ['Contribution', 'price − cost per unit'], ['Break-even', 'fixed costs ÷ contribution'], ['Profit', 'bowls sold × contribution − fixed costs']],
    table: { head: ['', 'Saturday market', 'Café pitch'], rows: [['Pitch rent a week', '$120', '$300'], ['Insurance, loan and other fixed costs', '$80', '$80'], ['Total fixed costs a week', '$200', '$380'], ['Expected bowls sold a week', '180', '400']] },
    facts: [['Price per bowl', '$5.25'], ['Cost to make each bowl', '$2.00']],
    quiz: [{ id: 'market', label: 'Break-even at the market', unit: 'bowls a week' }, { id: 'cafe', label: 'Break-even at the café', unit: 'bowls a week' }],
    choice: { label: 'Which pitch earns more profit a week?', options: [['market', 'Saturday market'], ['cafe', 'Café pitch']] },
    start: { ans: {}, choice: '' }, action: 'Check my numbers',
    tasks: [
      { text: 'Break-even at the <b>Saturday market</b>, in whole bowls.', how: '$200 ÷ $3.25 = 61.5, so 62 bowls a week.', check: r => near(r.ans.market, 62, 0.5), try: { ans: { market: '62' } } },
      { text: 'Break-even at the <b>café pitch</b>.', how: '$380 ÷ $3.25 = 116.9, so 117 bowls a week.', check: r => near(r.ans.cafe, 117, 0.5), try: { ans: { cafe: '117' } } },
      { text: 'Which pitch makes <b>more profit</b> at its expected sales?', how: 'Market: 180 × $3.25 − $200 = $385. Café: 400 × $3.25 − $380 = $920. The café.', check: r => r.choice === 'cafe', try: { choice: 'cafe' } },
    ],
    recap: ['Break-even = fixed costs ÷ contribution per unit.', 'Higher fixed costs need more sales, but can still win if sales grow more.', 'Know your break-even before you sign a lease.'] },

  { id: 'cash', mod: 'money', mins: 6, title: 'Don’t run out of cash', tool: 'cash',
    intro: ['Profitable businesses still fail when they run out of cash. Money goes out before it comes back in.',
      'You start with <b>$3,000</b>. A second blender and fridge (<b>$4,000</b>) would lift sales by 25% from the month after you buy them. A small loan of <b>$2,000</b> arrives at the start, and is repaid at $200 a month from month 2.',
      'Plan the six months so the bank balance <b>never drops below zero</b>.'],
    keys: [['Cash flow', 'money in minus money out, each month'], ['Runway', 'how long your cash lasts'], ['Timing', 'when you pay matters as much as how much'], ['Working capital', 'cash to keep running day to day']],
    start: { buy: 0, loan: false }, action: 'Lock in the plan',
    tasks: [
      { text: 'Buy the equipment in some month without the balance ever dropping <b>below $0</b> (no loan needed).', how: 'Buy it in month 4 or 5, once cash has built up.', check: r => r.buy > 0 && r.low >= 0, try: { buy: 4, loan: false } },
      { text: 'Have the equipment working from <b>month 2</b> (buy it in month 1) and still never go below $0.', how: 'Buy in month 1 and take the $2,000 loan.', check: r => r.buy === 1 && r.low >= 0, try: { buy: 1, loan: true } },
    ],
    recap: ['Plan cash month by month, not just profit.', 'Big purchases can wait until cash builds up, or be funded so you never hit zero.', 'Always know your lowest point.'] },

  { id: 'experiment', mod: 'launch', mins: 6, title: 'Test before you build', tool: 'experiment',
    intro: ['Your riskiest assumption is that <b>gym-goers will actually pre-order</b>. Find the cheapest, quickest way to get real evidence: people <b>paying</b>, not people saying nice things.',
      'This is the idea behind a <b>minimum viable product</b> (MVP): the smallest thing that tests the idea with real customers.',
      'Decide your <b>pass mark before</b> you run the test, so you can’t move the goalposts afterwards. Then run it and make the call.'],
    keys: [['Riskiest assumption', 'the belief that sinks you if it’s wrong'], ['MVP', 'the smallest real test of the idea'], ['Pass mark', 'the result that means “go”, set in advance'], ['Pivot', 'change course based on what you learned']],
    start: { exp: '', bar: '', ran: false, decision: '' }, action: 'Record the decision',
    tasks: [
      { text: 'Choose a test that gives <b>strong evidence</b> for <b>$100 or less</b>.', how: 'Take paid pre-orders at the gym for one week ($60).', check: r => r.evidence === 'strong' && r.cost <= 100, try: { exp: 'presell' } },
      { text: 'Set a <b>pass mark</b> (how many pre-orders in a week means “go”) and run the test.', how: 'For example 25, then Run the test.', check: r => r.evidence === 'strong' && r.cost <= 100 && r.barSet && r.ran, try: { exp: 'presell', bar: '25', ran: true } },
      { text: 'Make the call that matches <b>your own pass mark</b>.', how: '34 pre-orders came in. If your pass mark was 34 or less, choose Go ahead.', check: r => r.evidence === 'strong' && r.cost <= 100 && rightCall(r), try: { exp: 'presell', bar: '25', ran: true, decision: 'go' } },
    ],
    recap: ['Test the riskiest assumption first, as cheaply as possible.', 'Money paid is the strongest evidence.', 'Set the pass mark before you see the results.'] },

  { id: 'pitch', mod: 'launch', mins: 5, title: 'A 30-second pitch', tool: 'pitch',
    intro: ['You will pitch Bloom Bowls to gym owners, market organisers, lenders and the occasional investor, often in under a minute.',
      'A strong short pitch follows the same shape: a <b>hook</b>, the <b>problem</b>, your <b>solution</b>, <b>proof</b> that it works (with a number), and a clear <b>ask</b>.',
      'People speak at about 150 words a minute, so <b>30 seconds is about 75 words</b>. Build yours from the options.'],
    keys: [['Hook', 'one line that makes them listen'], ['Proof', 'a real number: sales, pre-orders, sign-ups'], ['Ask', 'what you want from this person, specifically'], ['Time', 'about 2.5 words a second']],
    start: {}, action: 'Rehearse it',
    tasks: [
      { text: 'Fill all <b>five</b> parts of the pitch.', how: 'Pick one option for each part.', check: r => r.all, try: { hook: 'h1', problem: 'p1', solution: 's1', proof: 't2', ask: 'a2' } },
      { text: 'Keep it to <b>30 seconds or less</b>, with all five parts.', how: 'Avoid the long life-story hook and the vague list of industry problems.', check: r => r.all && r.seconds <= 30, try: { hook: 'h1', problem: 'p1', solution: 's1', proof: 't2', ask: 'a2' } },
      { text: 'Make it convincing: proof with a <b>number</b> and a <b>specific ask</b>, still under 30 seconds.', how: '“34 people paid in advance” and “Could we talk next week?”.', check: r => r.all && r.seconds <= 30 && r.hasNumber && r.clearAsk, try: { hook: 'h1', problem: 'p1', solution: 's1', proof: 't1', ask: 'a1' } },
    ],
    recap: ['Hook, problem, solution, proof, ask.', 'Proof means a number.', 'End with a specific request.'] },

  { id: 'pnl', mod: 'grow', mins: 6, title: 'Read a profit and loss statement', tool: 'calc',
    intro: ['Bloom Bowls now runs a café pitch and the market stall. Your accountant sends the first quarter’s <b>profit and loss statement</b> (P&L).',
      'Read it from the top: <b>revenue</b>, minus the <b>cost of goods sold</b> (ingredients and packaging) gives <b>gross profit</b>. Minus the <b>operating expenses</b> (rent, wages, marketing) gives <b>operating profit</b>.',
      'Work out March, then spot the cost that is growing fastest.'],
    keys: [['Revenue', 'everything customers paid'], ['COGS', 'cost of goods sold: ingredients and packaging'], ['Gross profit', 'revenue − COGS'], ['Operating profit', 'gross profit − operating expenses']],
    table: { head: ['', 'January', 'February', 'March'], rows: [['Revenue', '$8,000', '$9,500', '$11,000'], ['Cost of goods sold', '$3,000', '$3,500', '$4,000'], ['Rent', '$1,600', '$1,600', '$1,600'], ['Wages', '$2,000', '$2,800', '$4,200'], ['Marketing', '$400', '$400', '$500']] },
    quiz: [{ id: 'gp', label: 'Gross profit in March', pre: '$' }, { id: 'gm', label: 'Gross margin in March', unit: '%' }, { id: 'op', label: 'Operating profit in March', pre: '$' }],
    choice: { label: 'Which cost is growing fastest?', options: [['cogs', 'Cost of goods sold'], ['rent', 'Rent'], ['wages', 'Wages'], ['marketing', 'Marketing']] },
    start: { ans: {}, choice: '' }, action: 'Check my numbers',
    tasks: [
      { text: 'Gross profit and gross margin for <b>March</b>.', how: '$11,000 − $4,000 = $7,000; $7,000 ÷ $11,000 = 63.6%.', check: r => near(r.ans.gp, 7000, 1) && near(r.ans.gm, 63.6, 0.6), try: { ans: { gp: '7000', gm: '63.6' } } },
      { text: 'Operating profit for <b>March</b>.', how: '$7,000 − ($1,600 + $4,200 + $500) = $700.', check: r => near(r.ans.op, 700, 1), try: { ans: { op: '700' } } },
      { text: 'Which cost is growing <b>fastest</b>?', how: 'Wages: $2,000 → $4,200, more than double in two months.', check: r => r.choice === 'wages', try: { choice: 'wages' } },
    ],
    recap: ['Revenue − COGS = gross profit; − operating expenses = operating profit.', 'Watch margins as well as totals.', 'Spot costs growing faster than revenue early.'] },

  { id: 'funding', mod: 'grow', mins: 6, title: 'What raising money costs', tool: 'equity',
    intro: ['To open a small shop, you need about $50,000. You can <b>borrow</b> it (and pay interest) or sell part of the company for <b>equity</b> (and share the profits for ever).',
      'For equity, the investor agrees a <b>pre-money valuation</b>: what the company is worth before their money. <b>Post-money</b> = pre-money + the investment. The investor owns investment ÷ post-money.',
      'Use the sliders to try deals, then answer the question.'],
    keys: [['Pre-money valuation', 'what the company is worth before the money'], ['Post-money', 'pre-money + investment'], ['Dilution', 'your share shrinks when new shares are sold'], ['Debt vs equity', 'pay it back with interest, or give a share away']],
    quiz: [{ id: 'worth', label: 'In 3 years the business is worth $1,000,000. What is the investor’s 20% worth?', pre: '$' }],
    start: { pre: 100000, raise: 50000, ans: {} }, action: 'Check the deal',
    tasks: [
      { text: 'Set the deal to <b>$50,000 at a $200,000 pre-money valuation</b>. You keep <b>80%</b>.', how: 'Raise $50,000, pre-money $200,000: post-money $250,000.', check: r => r.raise === 50000 && r.pre === 200000, try: { raise: 50000, pre: 200000 } },
      { text: 'Find a deal that raises <b>$60,000 or more</b> while you keep <b>75% or more</b>.', how: 'Raise $60,000 at a pre-money of $180,000 or higher.', check: r => r.raise >= 60000 && r.founder >= 0.75, try: { raise: 60000, pre: 200000 } },
      { text: 'Work out what equity really costs (answer the question below the chart).', how: '20% of $1,000,000 = $200,000. A $50,000 loan at 10% for three years costs about $8,000 in interest.', check: r => near(r.ans.worth, 200000, 100), try: { ans: { worth: '200000' } } },
    ],
    recap: ['Post-money = pre-money + investment; investor share = investment ÷ post-money.', 'Equity is expensive if the business does well.', 'Borrow for things that pay back soon; sell equity for big, risky growth.'] },
];
LESSONS.forEach((l, i) => { l.modIndex = MODULES.findIndex(m => m.id === l.mod); const inMod = LESSONS.filter(x => x.mod === l.mod); l.no = `${l.modIndex + 1}.${inMod.indexOf(l) + 1}`; l.index = i; });

const REF = [
  ['Idea', [['Customer', 'specific enough to find this week'], ['Interviews', 'ask about the past, never pitch'], ['TAM, SAM, SOM', 'total, reachable, winnable']]],
  ['Money', [['Gross margin', '(price − cost) ÷ price'], ['Break-even', 'fixed costs ÷ contribution'], ['Cash', 'plan month by month; know the low point']]],
  ['Test and pitch', [['MVP', 'smallest real test'], ['Pass mark', 'set before you run it'], ['Pitch', 'hook, problem, solution, proof, ask']]],
  ['Grow', [['Gross profit', 'revenue − COGS'], ['Operating profit', 'gross profit − expenses'], ['Investor share', 'investment ÷ post-money']]],
];

window.OpsEntreData = { NAME, MODULES, LESSONS, REF, CANVAS, QUESTIONS, CONCLUSIONS, COSTS, CASH, EXPERIMENTS, RESULT, PITCH, run, canvas, interview, pricing, cash, experiment, pitch, equity, units, unitCost, profitAt, bestPrice, num, rightCall };
})();
