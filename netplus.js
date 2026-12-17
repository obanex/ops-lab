// Ops Lab · Network+ exam prep track (#netplus): CompTIA Network+ N10-009.
// Content lives in netplus-1.js, netplus-2.js (objectives and questions) and netplus-pbq.js; the pages come from examprep.js.
window.OpsNetPlusCourse = OpsExamPrep({
  route: 'netplus', title: 'Network+ Exam Prep', track: 'npl', cert: 'netplus', event: 'ops-netplus', prefix: 'ops-netplus-',
  store: () => window.OpsNetPlus, objs: () => window.OpsNetPlusObj, pbqs: () => window.OpsNetPlusPBQ,
  vendor: 'CompTIA Network+',
  covers: 'CompTIA Network+ (N10-009)',
  short: 'Network+ N10-009',
  after: 'One exam, N10-009, earns the Network+ certification.',
  afterLink: '<a class="btn ghost" href="#network">Practise on Network cases</a>',
  trademark: 'CompTIA and Network+ are trademarks of CompTIA, Inc.',
  exams: {
    n1: { id: 'n1', code: 'N10-009', name: 'Network+', pass: 720, mix: [21, 18, 17, 13, 21],
      doms: [['Networking concepts', 23], ['Network implementation', 20], ['Network operations', 19], ['Network security', 14], ['Network troubleshooting', 24]],
      blurb: 'Networking concepts, implementation, operations, security and troubleshooting: the skills for a junior network administrator or engineer.' },
  },
});
