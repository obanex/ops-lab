// Ops Lab · A+ exam prep track (#aplus): CompTIA A+ Core 1 (220-1201) and Core 2 (220-1202), V15.
// Content lives in aplus-c1*.js, aplus-c2*.js (objectives and questions) and aplus-pbq.js; the pages come from examprep.js.
window.OpsAPlusCourse = OpsExamPrep({
  route: 'aplus', title: 'A+ Exam Prep', track: 'apl', cert: 'aplus', event: 'ops-aplus', prefix: 'ops-aplus-',
  store: () => window.OpsAPlus, objs: () => window.OpsAPlusObj, pbqs: () => window.OpsAPlusPBQ,
  vendor: 'CompTIA A+',
  covers: 'CompTIA A+ Core 1 (220-1201) and Core 2 (220-1202)',
  short: 'Core 1 and Core 2',
  after: 'You need to pass both Core 1 and Core 2 to become A+ certified.',
  afterLink: '<a class="btn ghost" href="#support">Practise on IT Support cases</a>',
  trademark: 'CompTIA and A+ are trademarks of CompTIA, Inc.',
  exams: {
    c1: { id: 'c1', code: '220-1201', name: 'Core 1', pass: 675, mix: [12, 21, 22, 10, 25],
      doms: [['Mobile devices', 13], ['Networking', 23], ['Hardware', 25], ['Virtualization and cloud computing', 11], ['Hardware and network troubleshooting', 28]],
      blurb: 'Laptops and mobile devices, networking, hardware, virtualization and cloud, and troubleshooting hardware and networks.' },
    c2: { id: 'c2', code: '220-1202', name: 'Core 2', pass: 700, mix: [25, 25, 21, 19],
      doms: [['Operating systems', 28], ['Security', 28], ['Software troubleshooting', 23], ['Operational procedures', 21]],
      blurb: 'Windows, macOS and Linux, security, software troubleshooting, and operational procedures.' },
  },
});
