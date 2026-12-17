// Ops Lab · Security+ exam prep: performance-based questions, in the same four types as aplus-pbq.js
// (match, order, pick, config). Original simulations written for Ops Lab.
(() => {
const num = v => Number(String(v ?? '').replace(/[$,\s]/g, ''));
const eq = n => v => String(v ?? '').trim() !== '' && Math.abs(num(v) - n) < 0.5;

window.OpsSecPlusPBQ = [
{ id: 's1-types', exam: 's1', obj: 's1-1.1', mins: 4, type: 'match', title: 'Classify the control type',
  brief: 'An auditor lists the controls at a regional office. Choose the control TYPE for each.',
  opts: ['Preventive', 'Deterrent', 'Detective', 'Corrective', 'Compensating', 'Directive'],
  rows: [['Firewall rule blocking inbound RDP', 'Preventive'], ['"CCTV in operation" signs at the entrance', 'Deterrent'], ['IDS alerts on port scans', 'Detective'], ['Restoring files from last night’s backup after ransomware', 'Corrective'], ['Isolating an unpatchable lab PC on its own VLAN', 'Compensating'], ['Policy stating all visitors must be escorted', 'Directive'], ['Reviewing access logs each week', 'Detective'], ['Badge-controlled door lock', 'Preventive']] },

{ id: 's1-categories', exam: 's1', obj: 's1-1.1', mins: 3, type: 'match', title: 'Classify the control category',
  brief: 'Choose the control CATEGORY for each control.',
  opts: ['Technical', 'Managerial', 'Operational', 'Physical'],
  rows: [['Full-disk encryption on laptops', 'Technical'], ['Annual risk assessment', 'Managerial'], ['Security awareness training run by HR', 'Operational'], ['Bollards in front of the lobby', 'Physical'], ['Multifactor authentication', 'Technical'], ['Information security policy', 'Managerial'], ['Guard checking IDs at reception', 'Operational'], ['Locked server cabinet', 'Physical']] },

{ id: 's1-crypto', exam: 's1', obj: 's1-1.4', mins: 5, type: 'match', title: 'Pick the cryptographic solution',
  brief: 'Choose the BEST cryptographic concept or tool for each requirement.',
  opts: ['Recipient’s public key', 'Sender’s private key', 'Salting', 'Key stretching', 'Tokenization', 'Data masking', 'Steganography', 'HSM', 'TPM', 'OCSP', 'CRL', 'Wildcard certificate', 'Symmetric encryption (AES)'],
  rows: [['Encrypt a file so only Bob can open it', 'Recipient’s public key'], ['Sign a contract to prove who sent it', 'Sender’s private key'], ['Same passwords must not produce the same hash', 'Salting'], ['Make each password guess much slower', 'Key stretching'], ['Replace card numbers with surrogate values', 'Tokenization'], ['Show only the last four digits on screen', 'Data masking'], ['Hide data inside an image', 'Steganography'], ['Protect thousands of server keys in dedicated hardware', 'HSM'], ['Store a laptop’s BitLocker key in a chip', 'TPM'], ['Check one certificate’s revocation status in real time', 'OCSP'], ['One certificate for every subdomain', 'Wildcard certificate'], ['Encrypt a large backup quickly', 'Symmetric encryption (AES)']] },

{ id: 's1-actors', exam: 's1', obj: 's1-2.1', mins: 4, type: 'match', title: 'Identify the threat actor and vector',
  brief: 'Match each incident to the threat actor or vector it BEST describes.',
  opts: ['Nation-state', 'Hacktivist', 'Organized crime', 'Insider threat', 'Unskilled attacker', 'Shadow IT', 'Watering hole', 'Typosquatting', 'Supply chain', 'Pretexting'],
  rows: [['Years-long stealthy access stealing weapon designs', 'Nation-state'], ['Website defaced with slogans after a policy announcement', 'Hacktivist'], ['Ransomware gang demands payment', 'Organized crime'], ['Fired admin deletes backups with an old account', 'Insider threat'], ['Teenager runs a downloaded exploit kit', 'Unskilled attacker'], ['Sales team stores customer data in an unapproved app', 'Shadow IT'], ['Industry forum that engineers read is infected', 'Watering hole'], ['Lookalike domain examp1e-bank.com', 'Typosquatting'], ['Managed service provider’s remote tool used to hit all clients', 'Supply chain'], ['Caller poses as an auditor with an urgent story', 'Pretexting']] },

{ id: 's1-indicators', exam: 's1', obj: 's1-2.4', mins: 5, type: 'match', title: 'Read the indicators',
  brief: 'Security logs show the following. Name the MOST likely attack.',
  opts: ['Password spraying', 'Brute force', 'Credential replay', 'Directory traversal', 'SQL injection', 'Cross-site scripting', 'Amplified DDoS', 'Logic bomb', 'Worm', 'Downgrade attack', 'RFID cloning'],
  rows: [['One failed login on each of 2,000 accounts with "Summer2025!"', 'Password spraying'], ['50,000 failed logins against the admin account', 'Brute force'], ['GET /download?file=../../../../etc/shadow', 'Directory traversal'], ["username=admin' OR '1'='1' --", 'SQL injection'], ['Comment field contains a script tag that runs for other users', 'Cross-site scripting'], ['Huge DNS responses flood us from open resolvers we never queried', 'Amplified DDoS'], ['Captured NTLM hash reused to sign in elsewhere', 'Credential replay'], ['Payroll wiped the day a developer’s account was disabled', 'Logic bomb'], ['Infection spreads across subnets with no user clicks', 'Worm'], ['Clients suddenly negotiating an obsolete TLS version', 'Downgrade attack'], ['Copied badge used at a door at 2 a.m.', 'RFID cloning']] },

{ id: 's1-firewall', exam: 's1', obj: 's1-4.5', mins: 5, type: 'match', title: 'Build the firewall rule set',
  brief: 'The DMZ web server is 10.0.1.10 and the mail gateway 10.0.1.25; the database 10.0.2.20 is internal; admins sit in 10.0.9.0/24. Choose Allow or Deny for each rule so the policy is secure and services still work.',
  opts: ['Allow', 'Deny'],
  rows: [['Internet → 10.0.1.10 TCP 443 (HTTPS)', 'Allow'], ['Internet → 10.0.1.25 TCP 25 (SMTP)', 'Allow'], ['Internet → 10.0.2.20 TCP 1433 (SQL)', 'Deny'], ['10.0.1.10 → 10.0.2.20 TCP 1433 (web app to DB)', 'Allow'], ['10.0.9.0/24 → servers TCP 22 (SSH)', 'Allow'], ['Internet → any TCP 23 (Telnet)', 'Deny'], ['Internet → any TCP 3389 (RDP)', 'Deny'], ['Last rule: any → any', 'Deny']] },

{ id: 's1-email', exam: 's1', obj: 's1-4.5', mins: 4, type: 'match', title: 'Secure the email domain',
  brief: 'Attackers are spoofing your domain. Match each need to the control that meets it.',
  opts: ['SPF', 'DKIM', 'DMARC', 'Email gateway', 'DNS filtering', 'DLP'],
  rows: [['List the servers allowed to send mail for the domain', 'SPF'], ['Sign outgoing messages so receivers can verify them', 'DKIM'], ['Tell receivers to reject failures and send us reports', 'DMARC'], ['Scan inbound mail for malware and phishing links', 'Email gateway'], ['Stop staff emailing customer card numbers outside', 'DLP'], ['Block lookups of known phishing domains', 'DNS filtering']] },

{ id: 's1-risk', exam: 's1', obj: 's1-5.2', mins: 6, type: 'config', title: 'Quantify the risk',
  brief: 'A customer database server is valued at $250,000. A ransomware attack would destroy 20% of its value. The team expects such an attack once every four years. A cyber insurance policy costs $9,000 a year.',
  device: 'Risk register · Entry R-17',
  fields: [
    { k: 'ef', label: 'Exposure factor (%)', kind: 'text', ph: '', check: eq(20), want: '20' },
    { k: 'sle', label: 'Single loss expectancy ($)', kind: 'text', ph: '', check: eq(50000), want: '$50,000 (250,000 × 20%)' },
    { k: 'aro', label: 'Annualized rate of occurrence', kind: 'text', ph: '', check: eq(0.25), want: '0.25 (once every four years)' },
    { k: 'ale', label: 'Annualized loss expectancy ($)', kind: 'text', ph: '', check: eq(12500), want: '$12,500 (50,000 × 0.25)' },
    { k: 'ins', label: 'Buying the insurance is which strategy?', kind: 'select', opts: ['Choose…', 'Accept', 'Avoid', 'Mitigate', 'Transfer'], check: v => v === 'Transfer', want: 'Transfer' },
    { k: 'worth', label: 'Is $9,000 a year less than the ALE?', kind: 'select', opts: ['Choose…', 'Yes', 'No'], check: v => v === 'Yes', want: 'Yes ($9,000 < $12,500)' },
  ],
  start: { ef: '', sle: '', aro: '', ale: '', ins: 'Choose…', worth: 'Choose…' } },

{ id: 's1-ir', exam: 's1', obj: 's1-4.8', mins: 3, type: 'order', title: 'Order the incident response process',
  brief: 'Put the incident response phases in order.',
  items: ['Preparation', 'Detection', 'Analysis', 'Containment', 'Eradication', 'Recovery', 'Lessons learned'] },

{ id: 's1-access', exam: 's1', obj: 's1-4.6', mins: 4, type: 'match', title: 'Identity and access',
  brief: 'Match each scenario to the access control model or IAM concept it describes.',
  opts: ['Mandatory (MAC)', 'Discretionary (DAC)', 'Role-based (RBAC)', 'Rule-based', 'Attribute-based (ABAC)', 'Federation', 'OAuth', 'SAML', 'Just-in-time permissions', 'Password vaulting', 'Somewhere you are'],
  rows: [['Clearance labels decide access; users cannot change them', 'Mandatory (MAC)'], ['A file’s owner chooses who can open it', 'Discretionary (DAC)'], ['Everyone in "Nurses" gets the same permissions', 'Role-based (RBAC)'], ['Access only allowed 08:00–18:00 by a system rule', 'Rule-based'], ['Department + device health + country decide access', 'Attribute-based (ABAC)'], ['Partner staff sign in with their own company accounts', 'Federation'], ['An app gets a token to read your calendar', 'OAuth'], ['IdP passes a signed sign-in assertion to a web app', 'SAML'], ['Admin rights granted for two hours, then removed', 'Just-in-time permissions'], ['Admin passwords checked out and rotated after use', 'Password vaulting'], ['Sign-in allowed only from inside the office geofence', 'Somewhere you are']] },

{ id: 's1-agreements', exam: 's1', obj: 's1-5.3', mins: 4, type: 'match', title: 'Choose the agreement',
  brief: 'Pick the agreement or clause that fits each need.',
  opts: ['SLA', 'MOU', 'MOA', 'MSA', 'SOW', 'NDA', 'BPA', 'Right-to-audit clause', 'Rules of engagement'],
  rows: [['99.95% uptime with service credits if missed', 'SLA'], ['Informal statement that two agencies intend to cooperate', 'MOU'], ['Formal written cooperation terms between two organisations', 'MOA'], ['Umbrella terms for all future consulting projects', 'MSA'], ['Deliverables and timeline for one project', 'SOW'], ['Vendor must keep your designs confidential', 'NDA'], ['How two partners share profits and responsibilities', 'BPA'], ['Lets you inspect the vendor’s security controls', 'Right-to-audit clause'], ['What pen testers may test, when, and how', 'Rules of engagement']] },

{ id: 's1-pentest', exam: 's1', obj: 's1-5.5', mins: 3, type: 'match', title: 'Penetration testing terms',
  brief: 'Match each description to the right term.',
  opts: ['Known environment', 'Partially known environment', 'Unknown environment', 'Passive reconnaissance', 'Active reconnaissance', 'Offensive (red team)', 'Defensive (blue team)', 'Integrated (purple team)', 'Physical test'],
  rows: [['Testers get diagrams, credentials and source code', 'Known environment'], ['Testers get a user account and an IP range only', 'Partially known environment'], ['Testers get only the company name', 'Unknown environment'], ['Collecting staff names from social media', 'Passive reconnaissance'], ['Running Nmap against the target’s IP range', 'Active reconnaissance'], ['Team that attacks', 'Offensive (red team)'], ['Team that detects and responds', 'Defensive (blue team)'], ['Attackers and defenders share findings live', 'Integrated (purple team)'], ['Tailgating into the data centre', 'Physical test']] },

{ id: 's1-logs', exam: 's1', obj: 's1-4.9', mins: 3, type: 'match', title: 'Find the right data source',
  brief: 'Choose the BEST data source for each investigation question.',
  opts: ['Firewall logs', 'OS security logs', 'Application logs', 'IDS/IPS logs', 'Email header metadata', 'Packet capture', 'Vulnerability scan results', 'Dashboard'],
  rows: [['Who signed in to the file server at 3 a.m.?', 'OS security logs'], ['Was the inbound connection to port 1433 allowed?', 'Firewall logs'], ['Which servers relayed this phishing email?', 'Email header metadata'], ['Exactly what did the malware send to its C2 server?', 'Packet capture'], ['Was the exploited server known to be vulnerable?', 'Vulnerability scan results'], ['Did the signature for this exploit fire?', 'IDS/IPS logs'], ['Which user exported the customer report in the CRM?', 'Application logs'], ['Quick overview for executives of open incidents', 'Dashboard']] },

{ id: 's1-resilience', exam: 's1', obj: 's1-3.4', mins: 4, type: 'match', title: 'Resilience and recovery',
  brief: 'Match each requirement to the resilience technique.',
  opts: ['Hot site', 'Warm site', 'Cold site', 'Geographic dispersion', 'Platform diversity', 'Clustering', 'Replication', 'Journaling', 'UPS', 'Generator', 'Parallel processing test'],
  rows: [['Fail over within minutes with current data', 'Hot site'], ['Equipment ready; restore data from backups', 'Warm site'], ['Empty space with power and network only', 'Cold site'], ['Sites in different regions so one storm cannot hit both', 'Geographic dispersion'], ['Two firewall vendors so one flaw does not expose all', 'Platform diversity'], ['Servers act as one and fail over automatically', 'Clustering'], ['Copy data continuously to another site', 'Replication'], ['Log changes so they can be replayed after a crash', 'Journaling'], ['Keep servers up for the 20 seconds after a power cut', 'UPS'], ['Run the building for two days without mains power', 'Generator'], ['Run the DR site alongside production and compare', 'Parallel processing test']] },

{ id: 's1-phish', exam: 's1', obj: 's1-5.6', mins: 4, type: 'pick', title: 'Spot the business email compromise',
  brief: 'The finance team received this email. Select EVERY warning sign.',
  email: { from: 'Dana Okafor (CEO) &lt;dana.okafor@company-exec.net&gt;', subject: 'Quick favour - confidential', body: 'Hi,<br>Are you at your desk? I am in a board meeting and cannot talk. I need you to buy 10 gift cards of $500 each for a client today and send me the codes by email. Keep this between us until I announce it.<br>Sent from my phone' },
  items: [
    ['The sender address is not the company’s real domain', true], ['Urgency and a reason the CEO cannot be called', true], ['Request for gift cards and their codes', true], ['Asks you to keep it secret from others', true], ['Bypasses the normal payment approval process', true],
    ['The email is short', false], ['It was sent on a weekday', false], ['It mentions a board meeting, which happens monthly', false]] },
];
})();
