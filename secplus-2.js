// Ops Lab · Security+ exam prep content: SY0-701, domains 3 and 4. Format as in secplus-1.js.
(window.OpsSecPlusObj = window.OpsSecPlusObj || []).push(
// ── 3.0 Security architecture ───────────────────────────────────────────────
{ id: 's1-3.1', title: 'Security implications of architecture models', mins: 18,
  sum: 'Cloud, IaC, serverless, microservices, network infrastructure, on-premises, containers, virtualization, IoT, ICS, RTOS and embedded systems.',
  sec: [
    ['Cloud and modern models', [
      '<b>Cloud</b>: the <b>responsibility matrix</b> (shared responsibility: the provider secures the cloud, the customer secures what they put in it; the split depends on IaaS, PaaS or SaaS), <b>hybrid considerations</b> (consistent policy across on-premises and cloud), <b>third-party vendors</b>.',
      '<b>Infrastructure as code (IaC)</b>: repeatable, reviewable builds; but a bad template spreads mistakes everywhere.',
      '<b>Serverless</b>: functions run on demand; the provider manages the servers; focus on code, identities and permissions. <b>Microservices</b>: many small services talking over APIs; more API endpoints to secure.',
    ]],
    ['Infrastructure', [
      'Network infrastructure: <b>physical isolation</b> (<b>air-gapped</b>: no network connection at all), <b>logical segmentation</b> (VLANs, subnets), <b>SDN</b>.',
      '<b>On-premises</b> (full control and full responsibility), <b>centralized vs decentralized</b> (single point of control vs resilience), <b>containerization</b> (shared kernel), <b>virtualization</b>.',
      '<b>IoT</b>, <b>ICS/SCADA</b> (industrial control; availability is critical, patching is hard), <b>RTOS</b> (real-time OS with strict timing, e.g. in vehicles and medical devices), <b>embedded systems</b>, and <b>high availability</b>.',
    ]],
    ['Considerations', [
      '<b>Availability</b>, <b>resilience</b>, <b>cost</b>, <b>responsiveness</b>, <b>scalability</b>, <b>ease of deployment</b>, <b>risk transference</b>, <b>ease of recovery</b>, <b>patch availability</b> and <b>inability to patch</b>, <b>power</b> and <b>compute</b> limits (small IoT devices cannot run heavy security tools).',
    ]],
  ],
  key: [['Responsibility matrix', 'Who secures what in the cloud'], ['Air-gapped', 'No network connection'], ['Serverless', 'Provider runs servers; you secure code'], ['Microservices', 'Many APIs to secure'], ['RTOS', 'Strict timing OS'], ['ICS/SCADA', 'Availability first; hard to patch']],
  tips: ['In IaaS you patch the OS; in SaaS the provider does.', 'Most secure for a classified system: air gap.'],
  q: [
    ['In an IaaS deployment, who is responsible for patching the guest operating system?', ['The customer', 'The cloud provider', 'The hardware vendor', 'Nobody; it patches itself'], 'In IaaS the customer manages the OS and above.'],
    ['A weapons-testing network must have no network connection to anything else. What is this?', ['Air-gapped', 'Logically segmented', 'Software-defined', 'Hybrid'], 'Air gaps provide physical isolation.'],
    ['A company moves to serverless functions. Where should its security focus shift?', ['Function code, identities and permissions', 'Patching the server OS', 'Replacing server hard drives', 'Physical data centre locks'], 'The provider manages servers; the customer secures code and access.'],
    ['An insulin pump runs an operating system with strict timing guarantees. What is it?', ['An RTOS', 'A container', 'Serverless', 'A hypervisor'], 'Real-time operating systems guarantee timing.'],
    ['Why are ICS/SCADA systems difficult to secure?', ['They need high availability and often cannot be patched easily', 'They are always cloud-based', 'They have unlimited compute power', 'They never connect to networks'], 'Industrial systems favour uptime and are hard to patch.'],
    ['A security engineer worries that one flawed IaC template could deploy insecure settings to hundreds of servers. What is the BEST control?', ['Review and scan the templates before deployment', 'Stop using version control', 'Deploy manually without templates', 'Disable logging'], 'IaC should be reviewed and tested like code.'],
    ['Which TWO are concerns with small IoT devices? (Choose two.)', ['Limited power and compute for security software', 'Patches may be unavailable or hard to apply', 'They always run full EDR', 'They are always air-gapped', 'They never use default passwords'], 2, 'IoT devices are constrained and often poorly patched.'],
  ] },

{ id: 's1-3.2', title: 'Securing enterprise infrastructure', mins: 18,
  sum: 'Device placement and zones, failure modes, appliances, port security, firewall types and secure communication.',
  sec: [
    ['Infrastructure considerations', [
      '<b>Device placement</b>, <b>security zones</b>, reducing the <b>attack surface</b>, and <b>connectivity</b>.',
      '<b>Failure modes</b>: <b>fail-open</b> (traffic flows if the device fails: keeps availability) vs <b>fail-closed</b> (traffic stops: keeps security).',
      'Device attributes: <b>active</b> (can block) vs <b>passive</b> (only watches); <b>inline</b> vs <b>tap/monitor</b>.',
    ]],
    ['Appliances and port security', [
      '<b>Jump server</b>, <b>proxy server</b>, <b>IPS/IDS</b>, <b>load balancer</b>, <b>sensors</b>.',
      '<b>Port security</b> with <b>802.1X</b> and <b>EAP</b> (the authentication framework 802.1X uses: EAP-TLS with certificates, PEAP and others).',
    ]],
    ['Firewall types', [
      '<b>WAF</b> (web application firewall): inspects HTTP to block SQLi and XSS. <b>UTM</b>: all-in-one for small businesses. <b>NGFW</b>: application-aware, user-aware, with IPS.',
      '<b>Layer 4</b> firewalls filter by IP and port; <b>layer 7</b> firewalls understand applications and content.',
    ]],
    ['Secure communication', [
      '<b>VPN</b> and <b>remote access</b>; <b>tunneling</b> with <b>TLS</b> or <b>IPsec</b>; <b>SD-WAN</b>; <b>SASE</b>. Choose controls that fit the risk (<b>selection of effective controls</b>).',
    ]],
  ],
  key: [['Fail-open', 'Keeps availability'], ['Fail-closed', 'Keeps security'], ['Inline', 'Traffic passes through; can block'], ['Tap/monitor', 'Copy of traffic; passive'], ['WAF', 'Protects web apps'], ['NGFW', 'App-aware firewall'], ['EAP', 'Auth framework for 802.1X']],
  tips: ['Protect a web app from SQLi at the network edge: WAF.', 'A firewall that must never let unchecked traffic through: fail-closed.'],
  q: [
    ['A company needs to block SQL injection and cross-site scripting aimed at its web application. Which device fits BEST?', ['Web application firewall (WAF)', 'Layer 4 packet filter', 'Load balancer', 'Jump server'], 'A WAF inspects HTTP traffic for web attacks.'],
    ['If the security appliance fails, the data centre wants traffic to stop rather than flow uninspected. Which failure mode is this?', ['Fail-closed', 'Fail-open', 'Active-active', 'Tap mode'], 'Fail-closed prioritises security.'],
    ['An IDS receives a copy of traffic from a network tap and cannot block anything. How is it deployed?', ['Passive, tap/monitor', 'Active, inline', 'Fail-closed', 'As a WAF'], 'Taps give a passive copy of traffic.'],
    ['Which authentication framework does 802.1X use to carry methods such as EAP-TLS?', ['EAP', 'SAML', 'OAuth', 'Kerberos only'], '802.1X uses EAP.'],
    ['Which firewall can identify and block a specific application, such as a file-sharing app, regardless of port?', ['Next-generation firewall (layer 7)', 'Layer 4 stateless filter', 'Router ACL only', 'Proxy ARP'], 'NGFWs are application-aware.'],
    ['Administrators must connect through one hardened, monitored server before reaching production systems. What is it?', ['A jump server', 'A proxy for users', 'A sensor', 'A WAF'], 'A jump server controls admin access.'],
    ['Which TWO technologies create encrypted tunnels for remote access? (Choose two.)', ['TLS', 'IPsec', 'SNMPv2c', 'Telnet', 'FTP'], 2, 'TLS and IPsec VPNs encrypt tunnels.'],
  ] },

{ id: 's1-3.3', title: 'Protecting data', mins: 15,
  sum: 'Data types and classifications, data states, sovereignty and geolocation, and the methods that protect data.',
  sec: [
    ['Data types and classifications', [
      'Types: <b>regulated</b> (PII, health, card data), <b>trade secret</b>, <b>intellectual property</b>, <b>legal</b>, <b>financial</b>, and <b>human- and non-human-readable</b> data (e.g. encoded or binary).',
      'Classifications: <b>public</b>, <b>private</b>, <b>sensitive</b>, <b>confidential</b>, <b>restricted</b>, <b>critical</b>; the label decides how data is handled.',
    ]],
    ['Data considerations', [
      'States: <b>at rest</b> (stored), <b>in transit</b> (moving), <b>in use</b> (in memory being processed).',
      '<b>Data sovereignty</b>: data is subject to the laws of the country where it is stored. <b>Geolocation</b>: where data or users are physically.',
    ]],
    ['Methods to secure data', [
      '<b>Geographic restrictions</b>, <b>encryption</b>, <b>hashing</b>, <b>masking</b>, <b>tokenization</b>, <b>obfuscation</b>, <b>segmentation</b> and <b>permission restrictions</b>.',
    ]],
  ],
  key: [['At rest', 'Stored'], ['In transit', 'Moving over a network'], ['In use', 'Being processed in memory'], ['Data sovereignty', 'Laws of the storage country apply'], ['Trade secret', 'Valuable confidential business info'], ['Masking', 'Hide part of the data']],
  tips: ['Data on an S3 bucket in Frankfurt is subject to German/EU law: sovereignty.', 'Encrypting RAM contents: data in use (secure enclaves).'],
  q: [
    ['A company’s customer data stored in a Canadian data centre must follow Canadian privacy law. Which concept is this?', ['Data sovereignty', 'Tokenization', 'Data in use', 'Non-repudiation'], 'Data is subject to the laws where it resides.'],
    ['A database is being queried and its decrypted records sit in server memory. Which data state is this?', ['Data in use', 'Data at rest', 'Data in transit', 'Data archived'], 'Data being processed in memory is in use.'],
    ['A recipe that gives a company its competitive advantage is what type of data?', ['Trade secret', 'Public', 'Legal information', 'Regulated health data'], 'Trade secrets are confidential business information.'],
    ['A support screen shows only the last four digits of a customer’s card number. What technique is this?', ['Masking', 'Hashing', 'Steganography', 'Geofencing'], 'Masking hides part of the data.'],
    ['A cloud app blocks logins from countries where the company does not operate. Which method is this?', ['Geographic restrictions', 'Tokenization', 'Hashing', 'Segmentation of disks'], 'Geographic restrictions limit access by location.'],
    ['Which classification would MOST likely be used for information that could cause severe damage if exposed, with access limited to a few named people?', ['Restricted', 'Public', 'Private', 'Non-human-readable'], 'Restricted data has the tightest controls.'],
    ['Which TWO protect data in transit? (Choose two.)', ['TLS', 'IPsec VPN', 'Full-disk encryption', 'Data masking on screen', 'Shredding'], 2, 'Transport encryption protects data in motion.'],
  ] },

{ id: 's1-3.4', title: 'Resilience and recovery', mins: 16,
  sum: 'High availability, recovery sites, platform diversity, continuity, capacity planning, testing, backups and power.',
  sec: [
    ['Availability and sites', [
      '<b>Load balancing</b> spreads work across active servers; <b>clustering</b> groups servers that act as one, with failover.',
      'Sites: <b>hot</b> (ready immediately), <b>warm</b> (equipment, needs data), <b>cold</b> (space only); <b>geographic dispersion</b> keeps sites far apart.',
      '<b>Platform diversity</b> (different OSs/vendors so one flaw does not take everything) and <b>multi-cloud</b> systems.',
    ]],
    ['Planning and testing', [
      '<b>Continuity of operations</b> plans; <b>capacity planning</b> for <b>people</b>, <b>technology</b> and <b>infrastructure</b>.',
      'Testing: <b>tabletop exercises</b>, <b>fail over</b> tests, <b>simulation</b>, <b>parallel processing</b> (run the backup site alongside production to compare).',
    ]],
    ['Backups and power', [
      'Backups: <b>onsite/offsite</b>, <b>frequency</b>, <b>encryption</b>, <b>snapshots</b>, tested <b>recovery</b>, <b>replication</b> (copy data continuously to another site) and <b>journaling</b> (log changes so they can be replayed).',
      'Power: <b>UPS</b> (short-term battery, bridges the gap) and <b>generators</b> (long-term power once started).',
    ]],
  ],
  key: [['Clustering', 'Servers act as one with failover'], ['Geographic dispersion', 'Sites far apart'], ['Platform diversity', 'Avoid a single shared flaw'], ['Parallel processing test', 'Run backup site alongside'], ['Replication', 'Continuous copy elsewhere'], ['Journaling', 'Log of changes to replay'], ['UPS vs generator', 'Short bridge vs long-term']],
  tips: ['UPS keeps you running until the generator starts.', 'Run the DR site alongside production to compare results: parallel processing.'],
  q: [
    ['During an outage, servers keep running for the 30 seconds it takes the generator to start. What provides this?', ['A UPS', 'A snapshot', 'A cold site', 'Journaling'], 'A UPS bridges until generators take over.'],
    ['A company runs payroll at the DR site at the same time as production and compares results. Which test is this?', ['Parallel processing', 'Tabletop exercise', 'Simulation only', 'Fail over'], 'Parallel processing runs both and compares.'],
    ['A company uses two different firewall vendors at its edge so one vendor’s vulnerability cannot expose everything. What is this?', ['Platform diversity', 'Clustering', 'Capacity planning', 'Snapshots'], 'Diversity reduces common-mode failure.'],
    ['Which approach keeps the primary and recovery data centres far enough apart that one natural disaster cannot hit both?', ['Geographic dispersion', 'Load balancing', 'Journaling', 'Multitenancy'], 'Sites should be geographically dispersed.'],
    ['Data is copied continuously to a second site so it is almost current if the first fails. What is this?', ['Replication', 'A weekly full backup', 'A tabletop exercise', 'Capacity planning'], 'Replication keeps a near-real-time copy.'],
    ['A database writes every change to a log so it can be replayed after a crash. What is this?', ['Journaling', 'Snapshotting', 'Masking', 'Load balancing'], 'Journals record changes for recovery.'],
    ['Which TWO backup practices protect against ransomware and site disasters? (Choose two.)', ['Keep encrypted copies offsite', 'Test recovery regularly', 'Keep the only backup on the same server', 'Never encrypt backups', 'Back up once a year'], 2, 'Offsite, tested backups are essential.'],
  ] },

// ── 4.0 Security operations ─────────────────────────────────────────────────
{ id: 's1-4.1', title: 'Security techniques for computing resources', mins: 18,
  sum: 'Secure baselines, hardening targets, wireless installation and security, mobile solutions, application security, sandboxing and monitoring.',
  sec: [
    ['Baselines and hardening', [
      '<b>Secure baselines</b>: <b>establish</b> (from benchmarks such as CIS), <b>deploy</b> (GPO, MDM, IaC) and <b>maintain</b> (update and check for drift).',
      'Hardening targets: <b>mobile devices</b>, <b>workstations</b>, <b>switches</b>, <b>routers</b>, <b>cloud infrastructure</b>, <b>servers</b>, <b>ICS/SCADA</b>, <b>embedded systems</b>, <b>RTOS</b> and <b>IoT devices</b>.',
    ]],
    ['Wireless and mobile', [
      'Wireless installation: <b>site surveys</b> and <b>heat maps</b> to place APs and limit signal leaking outside.',
      'Wireless security: <b>WPA3</b>, <b>AAA/RADIUS</b>, strong <b>cryptographic</b> and <b>authentication protocols</b> (EAP-TLS).',
      'Mobile: <b>MDM</b>; deployment models <b>BYOD</b> (personal device), <b>COPE</b> (corporate-owned, personally enabled) and <b>CYOD</b> (choose your own device from an approved list); connection methods <b>cellular</b>, <b>Wi-Fi</b>, <b>Bluetooth</b>.',
    ]],
    ['Application security', [
      '<b>Input validation</b> (reject bad input on the server), <b>secure cookies</b> (Secure, HttpOnly, SameSite flags), <b>static code analysis</b> (check source code), <b>code signing</b> (prove who published code and that it is unchanged).',
      '<b>Sandboxing</b>: run untrusted code in isolation. <b>Monitoring</b> of all of the above.',
    ]],
  ],
  key: [['Secure baseline', 'Establish, deploy, maintain'], ['COPE', 'Company-owned, personal use allowed'], ['CYOD', 'Choose from approved devices'], ['Input validation', 'Stops injection'], ['Code signing', 'Proves publisher and integrity'], ['Sandbox', 'Isolated execution'], ['Heat map', 'Wi-Fi coverage map']],
  tips: ['Company buys the phone but lets staff use it personally: COPE.', 'Best defence against injection in code: input validation.'],
  q: [
    ['A company buys phones for staff and allows personal use under MDM controls. Which deployment model is this?', ['COPE', 'BYOD', 'CYOD', 'VDI'], 'Corporate-owned, personally enabled.'],
    ['Employees choose a phone from an approved list, which the company buys and manages. Which model is this?', ['CYOD', 'COPE', 'BYOD', 'Shadow IT'], 'Choose your own device from approved options.'],
    ['Which application security practice is MOST effective against injection attacks?', ['Server-side input validation', 'Code signing', 'Longer passwords', 'Secure cookies'], 'Validate and sanitise input before using it.'],
    ['Users must be able to confirm that a downloaded driver came from the vendor and was not altered. What should the vendor use?', ['Code signing', 'Steganography', 'Sandboxing', 'Static analysis'], 'Code signing proves publisher and integrity.'],
    ['A security team opens suspicious attachments in an isolated environment that cannot affect production. What is this?', ['Sandboxing', 'Tokenization', 'Clustering', 'Journaling'], 'Sandboxes isolate untrusted code.'],
    ['Which cookie attributes reduce session theft? (Choose two.)', ['HttpOnly', 'Secure', 'Public', 'Persistent forever', 'Unencrypted'], 2, 'HttpOnly blocks script access; Secure sends cookies only over HTTPS.'],
    ['Before installing wireless, a company maps signal strength to place APs and limit leakage outside the building. What is used?', ['A site survey and heat map', 'Static code analysis', 'A CRL', 'An SLA'], 'Site surveys produce heat maps.'],
    ['What are the three stages of managing secure baselines?', ['Establish, deploy, maintain', 'Plan, buy, retire', 'Scan, patch, ignore', 'Encrypt, hash, salt'], 'Baselines are established, deployed and maintained.'],
  ] },

{ id: 's1-4.2', title: 'Hardware, software and data asset management', mins: 12,
  sum: 'Procurement, assignment, tracking and secure disposal of assets.',
  sec: [
    ['The asset life cycle', [
      '<b>Acquisition/procurement</b>: buy from approved suppliers with security requirements.',
      '<b>Assignment/accounting</b>: every asset has an <b>owner</b> and a <b>classification</b> (how sensitive the data on it is).',
      '<b>Monitoring/asset tracking</b>: an <b>inventory</b>, and <b>enumeration</b> (discovering what is actually on the network, including unknown devices).',
      '<b>Disposal/decommissioning</b>: <b>sanitization</b> (wipe for reuse), <b>destruction</b> (shred, degauss, incinerate), <b>certification</b> (proof of destruction) and <b>data retention</b> (keep what the law requires, delete the rest).',
    ]],
  ],
  key: [['Owner', 'Accountable for the asset'], ['Classification', 'Sensitivity label'], ['Enumeration', 'Discover what exists'], ['Sanitization', 'Wipe for reuse'], ['Certification', 'Proof of destruction'], ['Data retention', 'Keep only as required']],
  tips: ['Unknown devices found on the network: enumeration beats the inventory.', 'Vendor shreds drives: get a certificate.'],
  q: [
    ['A scan finds 40 devices on the network that are not in the asset inventory. Which activity discovered them?', ['Enumeration', 'Sanitization', 'Procurement', 'Certification'], 'Enumeration discovers what actually exists.'],
    ['Old drives will be reused inside the company. Which disposal step is appropriate?', ['Sanitization', 'Incineration', 'Degaussing SSDs', 'Selling them unwiped'], 'Sanitization wipes data for reuse.'],
    ['A third party destroys a company’s retired drives. What should the company obtain?', ['A certificate of destruction', 'A CSR', 'An SLA', 'An OCSP response'], 'Certification proves destruction.'],
    ['Why should every asset have an assigned owner?', ['Someone is accountable for its security and life cycle', 'It makes it faster', 'It removes the need for patching', 'Owners can share passwords'], 'Ownership creates accountability.'],
    ['A company keeps financial records for seven years as required by law, then deletes them. Which concept is this?', ['Data retention', 'Data sovereignty', 'Steganography', 'Enumeration'], 'Retention policies define how long data is kept.'],
    ['Which TWO happen at the acquisition and assignment stages? (Choose two.)', ['Buying from approved suppliers with security requirements', 'Labelling the asset with an owner and classification', 'Shredding the drive', 'Issuing a certificate of destruction', 'Degaussing tapes'], 2, 'Procurement and assignment come early in the life cycle.'],
  ] },

{ id: 's1-4.3', title: 'Vulnerability management', mins: 18,
  sum: 'Finding, analysing, responding to, validating and reporting vulnerabilities.',
  sec: [
    ['Identification', [
      '<b>Vulnerability scans</b>; application security: <b>static analysis</b> (source code), <b>dynamic analysis</b> (the running app), <b>package monitoring</b> (vulnerable libraries).',
      '<b>Threat feeds</b>: <b>OSINT</b> (open-source intelligence), <b>proprietary/third-party</b>, <b>information-sharing organizations</b> (ISACs), and the <b>dark web</b>.',
      '<b>Penetration testing</b>, <b>responsible disclosure programs</b> and <b>bug bounties</b>, and <b>system/process audits</b>.',
    ]],
    ['Analysis', [
      'Confirm findings: <b>false positive</b> (reported but not real) vs <b>false negative</b> (real but missed, the more dangerous).',
      '<b>Prioritize</b> with <b>CVSS</b> (severity score 0–10) and <b>CVE</b> (unique ID for a known vulnerability), <b>vulnerability classification</b>, <b>exposure factor</b>, <b>environmental variables</b>, <b>industry/organizational impact</b> and <b>risk tolerance</b>.',
    ]],
    ['Response, validation and reporting', [
      'Response: <b>patching</b>, <b>insurance</b>, <b>segmentation</b>, <b>compensating controls</b>, <b>exceptions and exemptions</b> (documented, approved acceptance).',
      'Validation: <b>rescanning</b>, <b>audit</b>, <b>verification</b>. Then <b>reporting</b>.',
    ]],
  ],
  key: [['False positive', 'Flagged but not real'], ['False negative', 'Real but missed'], ['CVE', 'ID of a known vulnerability'], ['CVSS', 'Severity score'], ['OSINT', 'Public intelligence'], ['Bug bounty', 'Rewards for reported bugs'], ['Rescan', 'Validates the fix']],
  tips: ['CVE names it, CVSS scores it.', 'After patching, rescan to validate.'],
  q: [
    ['A scanner reports a critical flaw, but investigation shows the vulnerable software is not installed. What is this?', ['A false positive', 'A false negative', 'A zero-day', 'An exemption'], 'A false positive is a reported issue that does not exist.'],
    ['Which identifier gives a unique name to a publicly known vulnerability?', ['CVE', 'CVSS', 'SCAP', 'OSINT'], 'CVE IDs identify specific vulnerabilities.'],
    ['After patching servers, how should the team confirm the vulnerability is gone?', ['Rescan the systems', 'Delete the old scan report', 'Buy cyber insurance', 'Grant an exemption'], 'Rescanning validates remediation.'],
    ['A company pays researchers who report flaws in its website responsibly. What is this?', ['A bug bounty program', 'A penetration test by insiders', 'A threat feed', 'Dark web monitoring'], 'Bug bounties reward responsible disclosure.'],
    ['Which analysis examines an application’s source code without running it?', ['Static analysis', 'Dynamic analysis', 'Package monitoring', 'Fuzzing in production'], 'Static analysis reviews code at rest.'],
    ['A legacy system cannot be patched, so it is isolated and the risk is formally approved by management for one year. What is this?', ['An exception with compensating controls', 'A false negative', 'Insurance', 'A rescan'], 'Documented exceptions plus compensating controls.'],
    ['Which TWO are sources of threat intelligence? (Choose two.)', ['OSINT', 'Information-sharing organizations (ISACs)', 'Masking', 'Clustering', 'Journaling'], 2, 'OSINT and ISACs provide threat intelligence.'],
    ['Why is a false negative more dangerous than a false positive?', ['A real vulnerability goes unnoticed', 'It wastes analyst time', 'It increases the CVSS score', 'It triggers too many alerts'], 'False negatives hide real risk.'],
  ] },

{ id: 's1-4.4', title: 'Security alerting and monitoring', mins: 15,
  sum: 'What to monitor, monitoring activities, and the tools: SCAP, benchmarks, agents, SIEM, antivirus, DLP, SNMP traps, NetFlow and scanners.',
  sec: [
    ['What and how', [
      'Monitor <b>systems</b>, <b>applications</b> and <b>infrastructure</b>.',
      'Activities: <b>log aggregation</b>, <b>alerting</b>, <b>scanning</b>, <b>reporting</b>, <b>archiving</b>, and <b>alert response and remediation/validation</b>: <b>quarantine</b> and <b>alert tuning</b> (reduce false positives without missing real events).',
    ]],
    ['Tools', [
      '<b>SCAP</b> (Security Content Automation Protocol): standard formats so tools can check configurations and vulnerabilities automatically. <b>Benchmarks</b> (e.g. CIS) define secure settings.',
      '<b>Agents</b> (software on each host; more detail) vs <b>agentless</b> (remote checks; easier to deploy).',
      '<b>SIEM</b>, <b>antivirus</b>, <b>DLP</b>, <b>SNMP traps</b>, <b>NetFlow</b> and <b>vulnerability scanners</b>.',
    ]],
  ],
  key: [['SIEM', 'Correlates logs and alerts'], ['Alert tuning', 'Fewer false positives'], ['SCAP', 'Automated compliance checking'], ['Benchmark', 'Recommended secure settings'], ['Agentless', 'No software on the host'], ['NetFlow', 'Traffic summaries']],
  tips: ['Too many false alerts flooding analysts: alert tuning.', 'Check thousands of servers against CIS automatically: SCAP.'],
  q: [
    ['Analysts are overwhelmed by thousands of false positive alerts each day. What should be done?', ['Tune the alert rules', 'Disable the SIEM', 'Stop archiving logs', 'Delete old alerts without review'], 'Alert tuning reduces noise.'],
    ['Which standard lets tools automatically check systems against configuration baselines and vulnerability definitions?', ['SCAP', 'SAML', 'SNMP', 'SMTP'], 'SCAP standardises automated security checks.'],
    ['A company wants to collect logs from all servers, firewalls and apps in one place and correlate them. Which tool?', ['SIEM', 'DLP', 'NetFlow collector only', 'Antivirus'], 'SIEMs aggregate and correlate logs.'],
    ['Which data source summarises which hosts talked to each other and how much, without full packets?', ['NetFlow', 'Packet capture', 'Antivirus logs', 'SCAP'], 'NetFlow records conversations.'],
    ['A monitoring approach checks hosts remotely without installing software on them. What is it?', ['Agentless', 'Agent-based', 'HIPS', 'Sandboxing'], 'Agentless monitoring uses remote protocols.'],
    ['An EDR tool detects malware and immediately cuts the laptop off from the network. Which response activity is this?', ['Quarantine', 'Archiving', 'Reporting', 'Benchmarking'], 'Quarantine isolates affected systems.'],
    ['Which TWO statements about benchmarks are true? (Choose two.)', ['They describe recommended secure configuration settings', 'Tools can compare systems against them', 'They are a type of malware', 'They replace the need for monitoring', 'They encrypt data at rest'], 2, 'Benchmarks such as CIS define settings that tools check.'],
  ] },

{ id: 's1-4.5', title: 'Enhancing enterprise security capabilities', mins: 18,
  sum: 'Firewalls, IDS/IPS, web filtering, OS security, secure protocols, DNS filtering, email security, FIM, DLP, NAC, EDR/XDR and UBA.',
  sec: [
    ['Network controls', [
      '<b>Firewall</b> <b>rules</b> and <b>access lists</b> by <b>ports/protocols</b>; <b>screened subnets</b> for public servers.',
      '<b>IDS/IPS</b>: <b>signatures</b> (known patterns) and <b>trends</b> (behaviour over time).',
      '<b>Web filter</b>: <b>agent-based</b> (on the device, works anywhere) or <b>centralized proxy</b>; <b>URL scanning</b>, <b>content categorization</b>, <b>block rules</b>, <b>reputation</b>.',
      '<b>DNS filtering</b>: block lookups of malicious domains.',
    ]],
    ['Systems and protocols', [
      'OS security: <b>Group Policy</b> (Windows) and <b>SELinux</b> (mandatory access control on Linux).',
      'Secure protocols: correct <b>protocol selection</b> (SSH not Telnet, HTTPS not HTTP, SFTP not FTP), <b>port selection</b> and <b>transport method</b>.',
      '<b>Email security</b>: <b>SPF</b> (authorised sending servers), <b>DKIM</b> (signs messages), <b>DMARC</b> (policy for failures and reporting), and an email <b>gateway</b>.',
    ]],
    ['Detection and control', [
      '<b>File integrity monitoring</b> (alerts when important files change), <b>DLP</b>, <b>NAC</b>, <b>EDR/XDR</b> and <b>user behaviour analytics</b> (spot unusual activity for a user).',
    ]],
  ],
  key: [['SPF', 'Who may send for the domain'], ['DKIM', 'Signed email'], ['DMARC', 'Policy + reporting'], ['SELinux', 'Linux mandatory access control'], ['FIM', 'Alerts on file changes'], ['UBA', 'Unusual user behaviour'], ['DNS filtering', 'Block bad domains']],
  tips: ['Spoofed email from your domain: SPF + DKIM + DMARC.', 'Someone changed a system binary: FIM alert.'],
  q: [
    ['Which email security record tells receiving servers what to do when SPF and DKIM checks fail, and where to send reports?', ['DMARC', 'SPF', 'MX', 'PTR'], 'DMARC defines the policy and reporting.'],
    ['An alert fires because /etc/passwd and a web server binary changed unexpectedly. Which control detected it?', ['File integrity monitoring', 'DNS filtering', 'Web filter', 'NAC'], 'FIM detects changes to important files.'],
    ['Laptops must be web-filtered even when staff work from home without the VPN. Which web filter type fits?', ['Agent-based', 'Centralized proxy only', 'Router ACL', 'SNMP trap'], 'Agent-based filters work anywhere.'],
    ['Which Linux feature enforces mandatory access control policies?', ['SELinux', 'Group Policy', 'DKIM', 'NetFlow'], 'SELinux provides MAC on Linux.'],
    ['A system flags an accountant who suddenly downloads thousands of files at 3 a.m., unlike their usual behaviour. What capability is this?', ['User behaviour analytics', 'Signature-based IDS', 'Web reputation', 'SPF'], 'UBA detects unusual user activity.'],
    ['Malware on several PCs tries to contact known malicious domains, and the lookups are blocked. Which control did this?', ['DNS filtering', 'File integrity monitoring', 'SELinux', 'DKIM'], 'DNS filtering blocks malicious domain lookups.'],
    ['A team replaces Telnet with SSH and FTP with SFTP. Which practice is this?', ['Implementation of secure protocols', 'Alert tuning', 'Data masking', 'Risk transference'], 'Choose secure protocols and ports.'],
    ['Which TWO detect threats by known patterns and by changes over time in an IDS/IPS? (Choose two.)', ['Signatures', 'Trends', 'Tokenization', 'Clustering', 'CSR'], 2, 'IDS/IPS use signatures and trend/behaviour analysis.'],
  ] },

{ id: 's1-4.6', title: 'Identity and access management', mins: 20,
  sum: 'Provisioning, identity proofing, federation and SSO, access control models, MFA, passwords and privileged access management.',
  sec: [
    ['Accounts and identity', [
      '<b>Provisioning/de-provisioning</b> accounts promptly; <b>permission assignments</b> and their <b>implications</b> (permission creep).',
      '<b>Identity proofing</b>: verifying someone is who they claim before giving them an account. <b>Attestation</b>: periodic confirmation that access is still correct.',
      '<b>Federation</b>: trust between organisations so one identity works across them. <b>SSO</b> with <b>LDAP</b> (directory), <b>OAuth</b> (delegated authorization: an app gets a token to act for you) and <b>SAML</b> (authentication assertions). <b>Interoperability</b> between systems.',
    ]],
    ['Access control models', [
      '<b>Mandatory</b> (MAC: labels and clearances set by the system), <b>discretionary</b> (DAC: the owner decides), <b>role-based</b> (RBAC: by job role), <b>rule-based</b> (rules such as firewall or time), <b>attribute-based</b> (ABAC: many attributes like department, location, device), <b>time-of-day restrictions</b>, <b>least privilege</b>.',
    ]],
    ['Authentication', [
      'MFA implementations: <b>biometrics</b>, <b>hard/soft tokens</b>, <b>security keys</b> (FIDO2). Factors: <b>something you know</b>, <b>have</b>, <b>are</b>, and <b>somewhere you are</b>.',
      'Passwords: <b>length</b>, <b>complexity</b>, no <b>reuse</b>, <b>expiration</b> and minimum <b>age</b> (stops cycling back to an old password). <b>Password managers</b> and <b>passwordless</b> sign-in (passkeys).',
      '<b>Privileged access management</b>: <b>just-in-time permissions</b>, <b>password vaulting</b> (admin passwords checked out from a vault and rotated), <b>ephemeral credentials</b> (short-lived, disappear after use).',
    ]],
  ],
  key: [['Federation', 'Trust across organisations'], ['OAuth', 'Delegated authorization tokens'], ['SAML', 'SSO assertions'], ['MAC', 'System-enforced labels'], ['DAC', 'Owner decides'], ['ABAC', 'Decisions on many attributes'], ['Password age', 'Minimum time before changing again'], ['Ephemeral credentials', 'Short-lived access']],
  tips: ['"Allow this app to access your calendar": OAuth.', 'Clearance levels like Secret/Top Secret: MAC.'],
  q: [
    ['A fitness app asks permission to read a user’s calendar from another service without getting their password. Which standard is used?', ['OAuth', 'SAML', 'LDAP', 'RADIUS'], 'OAuth delegates authorization with tokens.'],
    ['A government system grants access based on clearance labels that users cannot change. Which model is this?', ['Mandatory access control', 'Discretionary access control', 'Role-based access control', 'Rule-based access control'], 'MAC uses system-enforced labels.'],
    ['Access is granted only if the user is in Finance, on a managed device, in the UK and during business hours. Which model is this?', ['Attribute-based access control', 'Discretionary access control', 'Mandatory access control', 'Implicit trust'], 'ABAC evaluates multiple attributes.'],
    ['Admin passwords are stored in a vault, checked out for each task and automatically changed afterwards. What is this?', ['Password vaulting (PAM)', 'Password spraying', 'Key escrow', 'Federation'], 'PAM tools vault and rotate privileged credentials.'],
    ['Which policy prevents users from changing their password five times in a row to get back to their old one?', ['Minimum password age (with history)', 'Password expiration only', 'Complexity', 'Length'], 'Minimum age stops rapid cycling.'],
    ['A partner company’s staff sign in to your portal using their own company accounts. What makes this possible?', ['Federation', 'Discretionary access control', 'Shadow IT', 'Password reuse'], 'Federation establishes trust between identity providers.'],
    ['Which factor is GPS location used for sign-in decisions?', ['Somewhere you are', 'Something you know', 'Something you have', 'Something you are'], 'Location is "somewhere you are".'],
    ['Which TWO are examples of something you have? (Choose two.)', ['A FIDO2 security key', 'A hardware token', 'A fingerprint', 'A PIN', 'A password'], 2, 'Keys and tokens are possession factors.'],
  ] },

{ id: 's1-4.7', title: 'Automation and orchestration', mins: 13,
  sum: 'Where automation helps secure operations, its benefits, and the risks to consider.',
  sec: [
    ['Use cases', [
      '<b>User provisioning</b>, <b>resource provisioning</b>, <b>guard rails</b> (automatic limits that stop unsafe changes), <b>security groups</b>, <b>ticket creation</b>, <b>escalation</b>, <b>enabling/disabling services and access</b>, <b>continuous integration and testing</b>, and <b>integrations and APIs</b>.',
    ]],
    ['Benefits', [
      '<b>Efficiency/time saving</b>, <b>enforcing baselines</b>, <b>standard infrastructure configurations</b>, <b>scaling in a secure manner</b>, <b>employee retention</b> (less tedious work), faster <b>reaction time</b>, a <b>workforce multiplier</b>.',
    ]],
    ['Other considerations', [
      '<b>Complexity</b>, <b>cost</b>, a <b>single point of failure</b> (if the automation breaks, everything does), <b>technical debt</b> (quick scripts that become hard to maintain), and <b>ongoing supportability</b>.',
    ]],
  ],
  key: [['Guard rails', 'Automatic limits on unsafe changes'], ['Workforce multiplier', 'Small team does more'], ['Technical debt', 'Shortcuts that cost later'], ['Single point of failure', 'Automation breaks, all breaks'], ['CI', 'Automated build and test']],
  tips: ['Automation that blocks creating a public storage bucket: guard rail.'],
  q: [
    ['A cloud policy automatically prevents anyone from creating a publicly readable storage bucket. What is this?', ['A guard rail', 'Technical debt', 'A false negative', 'Shadow IT'], 'Guard rails automatically block unsafe configurations.'],
    ['A small security team uses playbooks to handle thousands of alerts automatically. Which benefit is this?', ['Workforce multiplier', 'Single point of failure', 'Technical debt', 'Complexity'], 'Automation lets a small team do more.'],
    ['A company relies on one orchestration server for all provisioning, and when it fails nothing can be deployed. Which consideration is this?', ['Single point of failure', 'Employee retention', 'Reaction time', 'Guard rails'], 'Centralised automation can become a single point of failure.'],
    ['When HR marks an employee as leaving, their accounts are disabled automatically. Which use case is this?', ['User provisioning/de-provisioning', 'Ticket creation only', 'Continuous integration', 'Data masking'], 'Automated de-provisioning removes access quickly.'],
    ['Quick, undocumented scripts written years ago are now hard to change and nobody understands them. What is this?', ['Technical debt', 'A guard rail', 'A workforce multiplier', 'Federation'], 'Technical debt makes systems harder to maintain.'],
    ['Which TWO are benefits of automation in security operations? (Choose two.)', ['Faster reaction time', 'Consistent enforcement of baselines', 'More manual errors', 'Higher technical debt', 'Less visibility'], 2, 'Automation speeds response and enforces standards.'],
  ] },

{ id: 's1-4.8', title: 'Incident response activities', mins: 15,
  sum: 'The incident response process, training and testing, root cause analysis, threat hunting and digital forensics.',
  sec: [
    ['The process', [
      '<b>Preparation</b> → <b>detection</b> → <b>analysis</b> → <b>containment</b> → <b>eradication</b> → <b>recovery</b> → <b>lessons learned</b>.',
      'Contain first (stop the spread), then eradicate (remove the cause), then recover (restore and monitor).',
    ]],
    ['Training, testing and analysis', [
      '<b>Training</b> for responders; testing with <b>tabletop exercises</b> and <b>simulations</b>.',
      '<b>Root cause analysis</b>: find why it happened so it does not recur. <b>Threat hunting</b>: proactively searching for attackers who have not triggered alerts.',
    ]],
    ['Digital forensics', [
      '<b>Legal hold</b>: preserve relevant data when litigation is expected. <b>Chain of custody</b>: record of who handled evidence.',
      '<b>Acquisition</b> (forensic images, most volatile first), <b>preservation</b> (hashes to prove integrity, write blockers), <b>reporting</b> and <b>e-discovery</b> (finding and producing electronic evidence for legal cases).',
    ]],
  ],
  key: [['Containment', 'Stop the spread'], ['Eradication', 'Remove the cause'], ['Recovery', 'Restore and monitor'], ['Lessons learned', 'Improve for next time'], ['Threat hunting', 'Proactive search'], ['Legal hold', 'Preserve data for litigation'], ['Chain of custody', 'Evidence handling record']],
  tips: ['Order: P-D-A-C-E-R-L.', 'Hash the image to prove it was not altered.'],
  q: [
    ['An infected server is disconnected from the network to stop the malware spreading. Which phase is this?', ['Containment', 'Eradication', 'Recovery', 'Preparation'], 'Containment limits the damage.'],
    ['After the incident, the team meets to discuss what went well and what to improve. Which phase is this?', ['Lessons learned', 'Detection', 'Analysis', 'Containment'], 'Lessons learned closes the process.'],
    ['Analysts search logs for signs of an attacker that no alert has detected yet. What is this?', ['Threat hunting', 'Root cause analysis', 'E-discovery', 'Legal hold'], 'Threat hunting is proactive.'],
    ['Lawyers instruct IT to keep all email for a project because a lawsuit is expected. What is this?', ['A legal hold', 'Chain of custody', 'Eradication', 'Data masking'], 'A legal hold preserves relevant data.'],
    ['How does an investigator prove a forensic image has not changed since it was taken?', ['By comparing cryptographic hashes', 'By renaming the file', 'By compressing it', 'By emailing it to the team'], 'Matching hashes prove integrity.'],
    ['Which phase comes immediately after eradication?', ['Recovery', 'Containment', 'Detection', 'Preparation'], 'Eradicate, then recover.'],
    ['Which TWO belong to the preparation phase? (Choose two.)', ['Training responders', 'Building playbooks and tools before an incident', 'Restoring systems from backup', 'Removing malware', 'Writing the lessons-learned report'], 2, 'Preparation happens before incidents.'],
  ] },

{ id: 's1-4.9', title: 'Data sources for investigations', mins: 12,
  sum: 'Log data and other data sources that support an investigation.',
  sec: [
    ['Log data', [
      '<b>Firewall logs</b> (allowed and blocked connections), <b>application logs</b>, <b>endpoint logs</b>, <b>OS-specific security logs</b> (Windows Security event log, Linux auth.log), <b>IPS/IDS logs</b>, <b>network logs</b> (switches, routers, DHCP, DNS) and <b>metadata</b> (data about data: email headers, file timestamps, photo EXIF).',
    ]],
    ['Other data sources', [
      '<b>Vulnerability scans</b> (was the target vulnerable?), <b>automated reports</b>, <b>dashboards</b> and <b>packet captures</b> (exact traffic content).',
    ]],
  ],
  key: [['Firewall logs', 'Allowed/blocked connections'], ['OS security logs', 'Sign-ins and privilege use'], ['Metadata', 'Headers, timestamps, EXIF'], ['Packet capture', 'Exact traffic'], ['IDS logs', 'Alerts on attacks']],
  tips: ['Which machine sent the phishing email: email header metadata.', 'Who signed in to the server at 2 a.m.: OS security log.'],
  q: [
    ['An investigator needs to see which accounts signed in to a Windows server overnight. Which source is BEST?', ['The Windows Security event log', 'Firewall logs', 'A packet capture from last week', 'Vulnerability scan'], 'OS security logs record sign-ins.'],
    ['To trace where a phishing email really came from, which data should be examined?', ['The email header metadata', 'The firewall’s CPU usage', 'A dashboard summary', 'The DHCP scope'], 'Email headers show the servers it passed through.'],
    ['Which data source shows whether a connection from an external IP to the database port was allowed or blocked?', ['Firewall logs', 'Application logs on a laptop', 'EXIF data', 'Antivirus definitions'], 'Firewall logs record connection decisions.'],
    ['An analyst needs the exact content exchanged between malware and its command server. What should they use?', ['A packet capture', 'A dashboard', 'An automated report', 'A risk register'], 'Packet captures show full traffic.'],
    ['Which source helps determine whether an exploited server was known to be vulnerable before the attack?', ['Vulnerability scan results', 'EXIF metadata', 'Email headers', 'DHCP leases'], 'Scan history shows known vulnerabilities.'],
    ['Which TWO are examples of metadata? (Choose two.)', ['File creation timestamps', 'GPS coordinates stored in a photo', 'The full text of a document', 'An encryption key', 'A password'], 2, 'Metadata describes data.'],
  ] }
);
