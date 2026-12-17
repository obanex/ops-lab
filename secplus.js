// Ops Lab · Security+ exam prep track (#secplus): CompTIA Security+ SY0-701.
// Content lives in secplus-1.js … secplus-3.js (objectives and questions) and secplus-pbq.js; the pages come from examprep.js.
window.OpsSecPlusCourse = OpsExamPrep({
  route: 'secplus', title: 'Security+ Exam Prep', track: 'spl', cert: 'secplus', event: 'ops-secplus', prefix: 'ops-secplus-',
  store: () => window.OpsSecPlus, objs: () => window.OpsSecPlusObj, pbqs: () => window.OpsSecPlusPBQ,
  vendor: 'CompTIA Security+',
  covers: 'CompTIA Security+ (SY0-701)',
  short: 'Security+ SY0-701',
  after: 'One exam, SY0-701, earns the Security+ certification.',
  afterLink: '<a class="btn ghost" href="#security">Practise on Security cases</a>',
  trademark: 'CompTIA and Security+ are trademarks of CompTIA, Inc.',
  exams: {
    s1: { id: 's1', code: 'SY0-701', name: 'Security+', pass: 750, mix: [11, 20, 16, 25, 18],
      doms: [['General security concepts', 12], ['Threats, vulnerabilities and mitigations', 22], ['Security architecture', 18], ['Security operations', 28], ['Security program management and oversight', 20]],
      blurb: 'Security concepts, threats and mitigations, architecture, security operations and governance: the baseline for cybersecurity roles.' },
  },
});
