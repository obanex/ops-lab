// Ops Lab · Security+ exam prep content: SY0-701, domains 1 and 2. One entry per official exam objective, numbered as in
// CompTIA's objectives document (version 7.0): a short lesson (sec, key, tips) and practice questions (q).
// Question format: [question, options, explanation] or [question, options, nCorrect, explanation]; the first nCorrect
// options are the right answers and options are shuffled on screen. All questions are original, written for Ops Lab.
(window.OpsSecPlusObj = window.OpsSecPlusObj || []).push(
// ── 1.0 General security concepts ───────────────────────────────────────────
{ id: 's1-1.1', title: 'Types of security controls', mins: 12,
  sum: 'Control categories (technical, managerial, operational, physical) and control types (preventive to directive).',
  sec: [
    ['Categories: how the control is implemented', [
      '<b>Technical</b> (logical): enforced by systems: firewalls, encryption, MFA, antivirus.',
      '<b>Managerial</b> (administrative): decisions and oversight: policies, risk assessments, security planning.',
      '<b>Operational</b>: carried out by people day to day: security awareness training, guards’ patrols, configuration management.',
      '<b>Physical</b>: protect the physical world: fences, locks, bollards, badge readers.',
    ]],
    ['Types: what the control does', [
      '<b>Preventive</b>: stops an incident (firewall rule, door lock). <b>Deterrent</b>: discourages it (warning signs, visible cameras, lighting).',
      '<b>Detective</b>: finds it during or after (IDS, log review, motion sensors). <b>Corrective</b>: fixes the damage (restoring from backup, patching after an incident).',
      '<b>Compensating</b>: an alternative when the normal control is not possible (isolating a system that cannot be patched). <b>Directive</b>: tells people what to do (policies, "authorised staff only" signs).',
    ]],
  ],
  key: [['Technical', 'Enforced by systems'], ['Managerial', 'Policies and risk decisions'], ['Operational', 'Done by people'], ['Physical', 'Fences, locks'], ['Preventive', 'Stops it'], ['Deterrent', 'Discourages it'], ['Detective', 'Finds it'], ['Corrective', 'Fixes it'], ['Compensating', 'Alternative control'], ['Directive', 'Tells people what to do']],
  tips: ['One control can be two things: a locked door is physical (category) and preventive (type).', 'Cannot patch it, so you isolate it: compensating.'],
  q: [
    ['A company cannot patch a legacy controller, so it places it on an isolated VLAN with strict ACLs. What type of control is this?', ['Compensating', 'Directive', 'Deterrent', 'Corrective'], 'A compensating control provides protection when the primary control cannot be applied.'],
    ['Which control type discourages an attacker but does not physically stop them?', ['Deterrent', 'Preventive', 'Corrective', 'Detective'], 'Warning signs and visible cameras deter.'],
    ['Restoring a server from backup after ransomware is an example of which control type?', ['Corrective', 'Preventive', 'Detective', 'Directive'], 'Corrective controls fix damage after an incident.'],
    ['A security policy requiring annual risk assessments belongs to which control category?', ['Managerial', 'Technical', 'Physical', 'Operational'], 'Managerial controls are policies, plans and risk decisions.'],
    ['Security guards patrolling a building and staff following a checklist are which control category?', ['Operational', 'Technical', 'Managerial', 'Compensating'], 'Operational controls are carried out by people.'],
    ['An IDS that alerts on suspicious traffic is which control type?', ['Detective', 'Preventive', 'Directive', 'Deterrent'], 'It detects but does not block.'],
    ['A sign reading "All visitors must sign in at reception" is which control type?', ['Directive', 'Detective', 'Corrective', 'Compensating'], 'Directive controls tell people what to do.'],
    ['Which TWO are technical controls? (Choose two.)', ['Multifactor authentication', 'A host-based firewall', 'A security awareness programme', 'A fence', 'A hiring background-check policy'], 2, 'Technical controls are enforced by technology.'],
  ] },

{ id: 's1-1.2', title: 'Fundamental security concepts', mins: 18,
  sum: 'CIA, non-repudiation, AAA, gap analysis, zero trust, physical security and deception technology.',
  sec: [
    ['Core ideas', [
      '<b>CIA</b>: <b>confidentiality</b> (only authorised people see it), <b>integrity</b> (it is not altered), <b>availability</b> (it is there when needed).',
      '<b>Non-repudiation</b>: someone cannot deny an action, e.g. a digital signature proves who signed.',
      '<b>AAA</b>: <b>authentication</b> (prove who you are: people with passwords/MFA, systems with certificates or keys), <b>authorization</b> (what you may do: authorization models such as RBAC), <b>accounting</b> (logging what you did).',
      '<b>Gap analysis</b>: compare where security is now against where it should be (a framework or standard) and list the gaps.',
    ]],
    ['Zero trust', [
      'Never trust by network location; verify every request.',
      '<b>Control plane</b>: decides. <b>Adaptive identity</b> (risk-based checks on context such as location and device), <b>threat scope reduction</b>, <b>policy-driven access control</b>; the <b>Policy Engine</b> makes the decision and the <b>Policy Administrator</b> carries it out (issues or revokes access).',
      '<b>Data plane</b>: enforces. The <b>subject/system</b> asks for access through the <b>Policy Enforcement Point</b>; <b>implicit trust zones</b> are the areas behind it, kept as small as possible.',
    ]],
    ['Physical security', [
      '<b>Bollards</b>, <b>access control vestibule</b> (anti-tailgating), <b>fencing</b>, <b>video surveillance</b>, <b>security guards</b>, <b>access badges</b>, <b>lighting</b>.',
      'Sensors: <b>infrared</b> (body heat), <b>pressure</b> (weight on floors), <b>microwave</b> and <b>ultrasonic</b> (movement by reflected waves).',
    ]],
    ['Deception and disruption', [
      '<b>Honeypot</b> (decoy system), <b>honeynet</b> (network of decoys), <b>honeyfile</b> (decoy file that alerts when opened), <b>honeytoken</b> (fake credential or record that alerts when used).',
    ]],
  ],
  key: [['Non-repudiation', 'Cannot deny an action'], ['Accounting', 'Logs who did what'], ['Gap analysis', 'Current vs desired state'], ['Policy Engine', 'Decides access'], ['Policy Administrator', 'Enforces the decision path'], ['PEP', 'Where access is allowed or blocked'], ['Honeytoken', 'Fake data that alerts when used']],
  tips: ['Digital signature = integrity + non-repudiation.', 'Zero trust: Policy Engine decides, Policy Administrator tells the PEP.'],
  q: [
    ['Which concept ensures a sender cannot later deny having signed a contract electronically?', ['Non-repudiation', 'Availability', 'Accounting', 'Obfuscation'], 'Digital signatures provide non-repudiation.'],
    ['In a zero trust model, which component makes the decision to grant or deny access?', ['Policy Engine', 'Policy Enforcement Point', 'Implicit trust zone', 'Subject'], 'The Policy Engine decides; the Policy Administrator relays; the PEP enforces.'],
    ['A fake AWS key is planted in a code repository; any attempt to use it triggers an alert. What is it?', ['A honeytoken', 'A honeypot', 'A honeynet', 'A bollard'], 'Honeytokens are fake credentials or data that alert when used.'],
    ['A company compares its current controls with the requirements of a security framework to find what is missing. What is this?', ['Gap analysis', 'Penetration test', 'Tabletop exercise', 'Threat hunting'], 'Gap analysis measures the difference between current and desired states.'],
    ['Which part of AAA records which commands an administrator ran?', ['Accounting', 'Authentication', 'Authorization', 'Attestation'], 'Accounting logs actions.'],
    ['Which sensor detects intruders by their body heat?', ['Infrared', 'Pressure', 'Ultrasonic', 'Microwave'], 'Passive infrared sensors detect heat.'],
    ['A zero trust system raises the authentication requirements when a user signs in from a new country on an unknown device. Which concept is this?', ['Adaptive identity', 'Implicit trust zone', 'Gap analysis', 'Accounting'], 'Adaptive identity uses context and risk.'],
    ['Which TWO security goals does a digital signature provide? (Choose two.)', ['Integrity', 'Non-repudiation', 'Confidentiality', 'Availability', 'Obfuscation'], 2, 'Signatures prove the data is unchanged and who signed it; they do not encrypt.'],
  ] },

{ id: 's1-1.3', title: 'Change management and security', mins: 12,
  sum: 'Business processes, technical implications and documentation for changes.',
  sec: [
    ['Business processes', [
      '<b>Approval process</b>, clear <b>ownership</b> (who is responsible), involving <b>stakeholders</b>, an <b>impact analysis</b>, <b>test results</b>, a <b>backout plan</b>, a <b>maintenance window</b>, and a <b>standard operating procedure</b> for repeatable changes.',
    ]],
    ['Technical implications', [
      '<b>Allow lists/deny lists</b> may need updating; <b>restricted activities</b> during the change; expected <b>downtime</b>; <b>service restarts</b> and <b>application restarts</b>.',
      '<b>Legacy applications</b> may break; <b>dependencies</b> (other systems that rely on what you change) must be identified.',
    ]],
    ['Documentation', [
      '<b>Update diagrams</b> and <b>policies/procedures</b> after the change, and keep everything in <b>version control</b> so you can see and roll back changes.',
    ]],
  ],
  key: [['Impact analysis', 'What the change affects'], ['Backout plan', 'How to undo it'], ['Maintenance window', 'Agreed time to change'], ['Dependencies', 'Other systems relying on it'], ['Version control', 'History and rollback'], ['Stakeholders', 'People affected']],
  tips: ['Change breaks something: follow the backout plan.', 'A firewall upgrade means a service restart: plan the downtime in the window.'],
  q: [
    ['A patch fails during the maintenance window and breaks logins. What should the team follow?', ['The backout plan', 'The incident response plan only', 'The acceptable use policy', 'The data retention policy'], 'The backout plan restores the previous state.'],
    ['Before approving a change, the board wants to know which systems and users it will affect. What document provides this?', ['An impact analysis', 'A risk register', 'A SOW', 'An attestation'], 'Impact analysis identifies what a change affects.'],
    ['After moving a firewall, which documentation must be updated?', ['Network diagrams and related procedures', 'The AUP', 'The NDA', 'The SLA with customers'], 'Diagrams and procedures should reflect changes.'],
    ['A web server change requires adding the new payment API to the firewall’s allowed destinations. Which technical implication is this?', ['Updating allow lists', 'Legacy application failure', 'Version control', 'Ownership'], 'Changes often require allow/deny list updates.'],
    ['Why must dependencies be identified before changing a database server?', ['Other applications may fail if they rely on it', 'It reduces the backup size', 'It removes the need for testing', 'It changes the encryption algorithm'], 'Dependencies can break when a component changes.'],
    ['Which practice lets an administrator see every past version of a configuration file and roll back?', ['Version control', 'Data masking', 'Key escrow', 'Steganography'], 'Version control keeps history.'],
    ['Which TWO should be part of a change request before approval? (Choose two.)', ['Test results from a non-production environment', 'A backout plan', 'The users’ passwords', 'A random date', 'Disabling logging'], 2, 'Testing evidence and a backout plan are standard.'],
  ] },

{ id: 's1-1.4', title: 'Cryptographic solutions', mins: 22,
  sum: 'PKI and keys, encryption levels and types, hardware tools, obfuscation, hashing, signatures, blockchain and certificates.',
  sec: [
    ['Keys and encryption', [
      '<b>Symmetric</b>: one shared key, fast (AES). <b>Asymmetric</b>: a <b>public key</b> and a <b>private key</b> (RSA, ECC); slower, used for key exchange and signatures.',
      '<b>Key exchange</b> (Diffie-Hellman/ECDHE) lets two parties agree a shared key over an untrusted network. Longer <b>key length</b> = stronger.',
      '<b>Key escrow</b>: a trusted third party holds a copy of keys for recovery.',
      'Encryption levels: <b>full-disk</b>, <b>partition</b>, <b>volume</b>, <b>file</b>, <b>database</b>, <b>record</b>; and <b>transport/communication</b> encryption (TLS, IPsec).',
    ]],
    ['Tools', [
      '<b>TPM</b>: chip in a device that stores keys (BitLocker). <b>HSM</b>: dedicated hardware for generating and protecting keys at scale. <b>Key management system</b>: manages key life cycles (often cloud KMS). <b>Secure enclave</b>: isolated processor area for secrets (e.g. phone biometrics).',
    ]],
    ['Integrity and obfuscation', [
      '<b>Hashing</b>: one-way fingerprint (SHA-256) for integrity. <b>Salting</b>: random data added before hashing passwords so identical passwords hash differently and rainbow tables fail. <b>Key stretching</b> (PBKDF2, bcrypt): repeated hashing to slow down guessing.',
      '<b>Digital signatures</b>: hash signed with the sender’s private key; verified with their public key.',
      'Obfuscation: <b>steganography</b> (hide data inside images or audio), <b>tokenization</b> (replace sensitive data with a token, e.g. card numbers), <b>data masking</b> (show only part, e.g. ****1234).',
      '<b>Blockchain</b>: an <b>open public ledger</b> of chained, hashed blocks that cannot easily be altered.',
    ]],
    ['Certificates', [
      '<b>Certificate authorities</b> sign certificates; a chain leads to the <b>root of trust</b>. <b>Third-party</b> (public) CAs are trusted by browsers; <b>self-signed</b> are not.',
      'Revocation: <b>CRL</b> (a list of revoked certificates) and <b>OCSP</b> (ask the CA about one certificate in real time; stapling speeds it up).',
      '<b>CSR generation</b>: create a key pair and send the certificate signing request (public key + details) to the CA. <b>Wildcard</b> certificates cover all subdomains (*.example.com).',
    ]],
  ],
  key: [['Symmetric', 'One shared key; fast'], ['Asymmetric', 'Public/private pair'], ['Salt', 'Unique hashes for same passwords'], ['Key stretching', 'Slows brute force'], ['Tokenization', 'Replace data with a token'], ['HSM', 'Dedicated key hardware'], ['OCSP', 'Real-time revocation check'], ['Wildcard', '*.domain certificate'], ['CSR', 'Request sent to a CA']],
  tips: ['Encrypt for someone: use THEIR public key. Sign: use YOUR private key.', 'Same password, different hashes: salting.'],
  q: [
    ['Alice wants to send Bob a message only Bob can read using asymmetric encryption. Which key does she encrypt with?', ['Bob’s public key', 'Bob’s private key', 'Alice’s private key', 'Alice’s public key'], 'Encrypt with the recipient’s public key; only their private key decrypts.'],
    ['Two users have the same password, but their stored hashes are different. What explains this?', ['Salting', 'Key escrow', 'Tokenization', 'Steganography'], 'A unique salt per password makes the hashes differ.'],
    ['A payment system replaces card numbers with random values and keeps the mapping in a secure vault. What is this?', ['Tokenization', 'Masking', 'Hashing', 'Key stretching'], 'Tokenization substitutes a token for sensitive data.'],
    ['A browser needs to check in real time whether a single certificate has been revoked. Which protocol does this?', ['OCSP', 'CRL', 'CSR', 'TPM'], 'OCSP queries the status of one certificate.'],
    ['A company wants one certificate to cover www.example.com, mail.example.com and shop.example.com. What should it buy?', ['A wildcard certificate (*.example.com)', 'A self-signed root', 'A CRL', 'An OCSP stapled CSR'], 'Wildcards cover all first-level subdomains.'],
    ['A bank needs dedicated, tamper-resistant hardware to generate and store thousands of keys for its servers. What should it use?', ['HSM', 'TPM in each laptop', 'Steganography', 'A CRL'], 'Hardware security modules manage keys at scale.'],
    ['Which technique hides a message inside the pixels of an image?', ['Steganography', 'Data masking', 'Salting', 'Blockchain'], 'Steganography conceals data in other media.'],
    ['Which TWO are true of key stretching algorithms such as bcrypt and PBKDF2? (Choose two.)', ['They make each password guess slower', 'They help protect stored password hashes from brute force', 'They encrypt data in transit', 'They replace certificates', 'They make hashes reversible'], 2, 'Key stretching repeats hashing to slow attackers.'],
    ['What is generated first when requesting a certificate from a CA?', ['A key pair and a certificate signing request', 'A CRL', 'An OCSP response', 'A wildcard root'], 'You create keys and send a CSR containing the public key.'],
  ] },

// ── 2.0 Threats, vulnerabilities and mitigations ────────────────────────────
{ id: 's1-2.1', title: 'Threat actors and motivations', mins: 13,
  sum: 'Who attacks, how capable they are and why.',
  sec: [
    ['Threat actors', [
      '<b>Nation-state</b>: government-backed, highly skilled and funded; long-term espionage or war (APTs).',
      '<b>Unskilled attacker</b>: uses others’ tools and scripts. <b>Hacktivist</b>: attacks for a cause. <b>Organized crime</b>: profit (ransomware, fraud).',
      '<b>Insider threat</b>: employees or contractors abusing access. <b>Shadow IT</b>: staff using unapproved systems, creating unmanaged risk.',
    ]],
    ['Attributes', [
      '<b>Internal</b> or <b>external</b>; <b>resources/funding</b>; <b>level of sophistication/capability</b>.',
    ]],
    ['Motivations', [
      '<b>Data exfiltration</b>, <b>espionage</b>, <b>service disruption</b>, <b>blackmail</b>, <b>financial gain</b>, <b>philosophical/political beliefs</b>, <b>ethical</b> (white-hat), <b>revenge</b>, <b>disruption/chaos</b>, <b>war</b>.',
    ]],
  ],
  key: [['Nation-state', 'Funded, sophisticated, espionage'], ['Hacktivist', 'Political or social cause'], ['Organized crime', 'Financial gain'], ['Unskilled attacker', 'Uses existing tools'], ['Insider', 'Abuses legitimate access'], ['Shadow IT', 'Unapproved systems']],
  tips: ['Defacing a site for a cause: hacktivist.', 'Years of stealthy access to steal secrets: nation-state.'],
  q: [
    ['A group defaces a company’s website with political slogans after a controversial decision. Which actor is MOST likely?', ['Hacktivist', 'Nation-state', 'Organized crime', 'Shadow IT'], 'Hacktivists act for a cause.'],
    ['An attacker with huge resources maintains stealthy access to a defence contractor for years to steal designs. Who is it MOST likely?', ['A nation-state', 'An unskilled attacker', 'A hacktivist', 'A disgruntled intern'], 'Long-term espionage with resources points to a nation-state.'],
    ['A marketing team signs up for an unapproved file-sharing service and stores customer data there. What is this?', ['Shadow IT', 'A watering hole', 'Hacktivism', 'Espionage'], 'Shadow IT is unapproved technology use.'],
    ['A ransomware gang encrypts hospital systems and demands payment. What is their primary motivation?', ['Financial gain', 'Philosophical beliefs', 'War', 'Ethical'], 'Organized crime is profit-driven.'],
    ['A recently fired administrator uses a forgotten account to delete backups. Which actor and motivation fit BEST?', ['Insider threat motivated by revenge', 'Nation-state motivated by espionage', 'Hacktivist motivated by politics', 'Unskilled attacker motivated by chaos'], 'A former insider acting out of revenge.'],
    ['Which attribute BEST distinguishes an unskilled attacker from a nation-state?', ['Level of sophistication and resources', 'Whether they use the internet', 'The operating system they use', 'Their time zone'], 'Capability and funding differ greatly.'],
    ['Which TWO are typical motivations of organized crime groups? (Choose two.)', ['Financial gain', 'Blackmail', 'Ethical disclosure', 'War', 'Philosophical beliefs'], 2, 'Crime groups seek money, often through extortion.'],
  ] },

{ id: 's1-2.2', title: 'Threat vectors and attack surfaces', mins: 15,
  sum: 'The routes attackers use: messages, files, devices, software, networks, supply chains and people.',
  sec: [
    ['Technical vectors', [
      '<b>Message-based</b> (email, SMS, IM), <b>image-based</b> (malicious images or QR codes), <b>file-based</b> (documents with macros), <b>voice calls</b>, <b>removable devices</b> (infected USB drives).',
      '<b>Vulnerable software</b>: <b>client-based</b> (an installed agent that can be attacked) vs <b>agentless</b>. <b>Unsupported systems and applications</b> (no more patches).',
      '<b>Unsecure networks</b>: wireless, wired and Bluetooth. <b>Open service ports</b> and <b>default credentials</b>.',
      '<b>Supply chain</b>: <b>MSPs</b> (managed service providers with access to many customers), <b>vendors</b> and <b>suppliers</b>.',
    ]],
    ['Human vectors (social engineering)', [
      '<b>Phishing</b>, <b>vishing</b> (voice), <b>smishing</b> (SMS), <b>misinformation/disinformation</b>, <b>impersonation</b>, <b>business email compromise</b>, <b>pretexting</b> (a made-up story to get information).',
      '<b>Watering hole</b>: compromise a website the targets often visit. <b>Brand impersonation</b>: fake emails or sites copying a real brand. <b>Typosquatting</b>: registering misspelled domains (examp1e.com).',
    ]],
  ],
  key: [['Watering hole', 'Infect a site targets visit'], ['Typosquatting', 'Misspelled domains'], ['Pretexting', 'Invented scenario'], ['BEC', 'Fraud via business email'], ['MSP', 'Supply chain access to many clients'], ['Default credentials', 'Unchanged factory passwords']],
  tips: ['Attackers compromise the industry forum that engineers read: watering hole.', 'micr0soft.com: typosquatting.'],
  q: [
    ['Attackers compromise a trade association website frequently visited by engineers at their real target. What technique is this?', ['Watering hole', 'Typosquatting', 'Pretexting', 'Vishing'], 'A watering hole infects a site the targets use.'],
    ['A user mistypes a bank’s address and lands on a lookalike site registered under a misspelled domain. What is this?', ['Typosquatting', 'Watering hole', 'Smishing', 'DNS poisoning'], 'Typosquatting exploits typing mistakes.'],
    ['A caller claims to be from the auditor’s office, explains an urgent compliance check and asks for system details. What social engineering technique is being used?', ['Pretexting', 'Typosquatting', 'Watering hole', 'Shoulder surfing'], 'Pretexting uses a made-up scenario.'],
    ['A managed service provider is breached and attackers use its remote tools to reach all of its clients. Which vector is this?', ['Supply chain (MSP)', 'Removable device', 'Image-based', 'Bluetooth'], 'MSPs are a supply chain vector.'],
    ['Security finds dozens of IoT cameras still using admin/admin. Which attack surface is this?', ['Default credentials', 'Typosquatting', 'Misinformation', 'Watering hole'], 'Unchanged default credentials are a common vector.'],
    ['USB drives labelled "Salaries 2025" are left in the car park and one is plugged in. Which vector is this?', ['Removable device', 'Voice call', 'Watering hole', 'Agentless software'], 'Infected removable media is a classic vector.'],
    ['Which TWO are message-based vectors? (Choose two.)', ['SMS', 'Instant messaging', 'Open service ports', 'Removable devices', 'Default credentials'], 2, 'Email, SMS and IM are message-based.'],
  ] },

{ id: 's1-2.3', title: 'Types of vulnerabilities', mins: 15,
  sum: 'Application, hardware, virtualization, OS, web, cloud and supply chain weaknesses.',
  sec: [
    ['Application', [
      '<b>Memory injection</b>: inserting code into a running process’s memory. <b>Buffer overflow</b>: writing past a buffer’s end to overwrite memory and run code.',
      '<b>Race conditions</b>: the result depends on timing; <b>time-of-check/time-of-use (TOC/TOU)</b>: something changes between being checked and being used.',
      '<b>Malicious update</b>: a compromised update channel delivers malware.',
    ]],
    ['Hardware, virtualization and OS', [
      'Hardware: vulnerable <b>firmware</b>, <b>end-of-life</b> and <b>legacy</b> devices with no patches.',
      'Virtualization: <b>VM escape</b> (breaking out of a VM to the host or other VMs) and <b>resource reuse</b> (memory or disk not cleared between tenants).',
      '<b>OS-based</b> flaws: unpatched kernels, services and misconfigurations.',
    ]],
    ['Web, cloud and supply chain', [
      'Web: <b>SQL injection</b> (database commands through input) and <b>cross-site scripting</b> (malicious script runs in other users’ browsers).',
      '<b>Cloud-specific</b>: misconfigured storage buckets, exposed APIs, weak identity settings.',
      '<b>Supply chain</b>: flaws introduced by a <b>service provider</b>, <b>hardware provider</b> or <b>software provider</b>.',
    ]],
  ],
  key: [['Buffer overflow', 'Write past memory bounds'], ['TOC/TOU', 'Changed between check and use'], ['VM escape', 'Break out to the host'], ['Resource reuse', 'Leftover data between tenants'], ['SQLi', 'Database commands in input'], ['XSS', 'Script in other users’ browsers']],
  tips: ["Input with ' OR 1=1 --: SQL injection.", 'Input with <script>: cross-site scripting.'],
  q: [
    ['An attacker enters a very long string into a field, overwriting adjacent memory and running code. What is this?', ['Buffer overflow', 'SQL injection', 'Race condition', 'Resource reuse'], 'Writing past a buffer’s bounds is a buffer overflow.'],
    ['A program checks a file’s permissions, and before it opens the file an attacker swaps it for a link to a protected file. What vulnerability is this?', ['Time-of-check/time-of-use (race condition)', 'Cross-site scripting', 'VM escape', 'Malicious update'], 'The file changed between check and use.'],
    ['Malware running in a guest VM gains access to the hypervisor and other VMs. What is this?', ['VM escape', 'Resource reuse', 'Memory injection', 'Typosquatting'], 'VM escape breaks out of isolation.'],
    ["A login form accepts ' OR '1'='1 and lets the attacker in. What vulnerability is this?", ['SQL injection', 'XSS', 'Buffer overflow', 'Firmware flaw'], 'SQL injection manipulates database queries.'],
    ['A forum lets users post comments that include script tags, which run in other visitors’ browsers. What is this?', ['Cross-site scripting', 'SQL injection', 'VM escape', 'Race condition'], 'XSS injects scripts that run for other users.'],
    ['Attackers compromise a software vendor’s build server so its next official update contains malware. What is this?', ['A malicious update through the supply chain', 'A watering hole', 'Resource reuse', 'A legacy hardware flaw'], 'Compromised updates are a software supply chain vulnerability.'],
    ['Which TWO are virtualization-specific vulnerabilities? (Choose two.)', ['VM escape', 'Resource reuse', 'Typosquatting', 'Shoulder surfing', 'Pretexting'], 2, 'VM escape and resource reuse relate to shared virtual infrastructure.'],
  ] },

{ id: 's1-2.4', title: 'Indicators of malicious activity', mins: 20,
  sum: 'Malware, network, physical, application, cryptographic and password attacks, and the indicators that reveal them.',
  sec: [
    ['Malware', [
      '<b>Ransomware</b>, <b>Trojan</b>, <b>worm</b> (spreads by itself across networks), <b>spyware</b>, <b>bloatware</b> (unwanted preinstalled software), <b>virus</b>, <b>keylogger</b>, <b>logic bomb</b> (triggers on a date or event), <b>rootkit</b>.',
    ]],
    ['Network attacks', [
      '<b>DDoS</b>: <b>reflected</b> (spoofed requests make third-party servers send replies to the victim) and <b>amplified</b> (small requests produce large replies, e.g. DNS or NTP).',
      '<b>DNS attacks</b>, <b>wireless</b> attacks (evil twin, deauthentication), <b>on-path</b>, <b>credential replay</b> (reusing captured credentials or hashes), <b>malicious code</b>.',
    ]],
    ['Physical, application and other attacks', [
      'Physical: <b>brute force</b> (forcing entry), <b>RFID cloning</b> (copying badges), <b>environmental</b> (cutting power or cooling).',
      'Application: <b>injection</b>, <b>buffer overflow</b>, <b>replay</b>, <b>privilege escalation</b>, <b>forgery</b> (CSRF/SSRF: tricking a browser or server into making requests), <b>directory traversal</b> (../../ to read files outside the web root).',
      '<b>Cryptographic</b> attacks: <b>downgrade</b> (force weaker encryption), <b>collision</b> (two inputs with the same hash), <b>birthday</b> (exploits collision probability).',
      '<b>Password</b> attacks: <b>spraying</b> (one common password against many accounts) and <b>brute force</b> (many passwords against one account).',
      'Also <b>misconfiguration</b>, mobile <b>side loading</b> and <b>jailbreaking</b>, and <b>zero-day</b> exploits.',
    ]],
    ['Indicators', [
      '<b>Account lockout</b>, <b>concurrent session usage</b>, <b>blocked content</b>, <b>impossible travel</b> (sign-ins from two distant places too close in time), <b>resource consumption</b>, <b>resource inaccessibility</b>, <b>out-of-cycle logging</b>, <b>published/documented</b> (your data appears online), <b>missing logs</b>.',
    ]],
  ],
  key: [['Worm', 'Self-spreading'], ['Logic bomb', 'Triggers on a condition'], ['Amplified DDoS', 'Small request, huge reply'], ['Directory traversal', '../ to escape the web root'], ['Downgrade', 'Force weaker crypto'], ['Password spraying', 'One password, many accounts'], ['Impossible travel', 'Logins too far apart in time']],
  tips: ['Many accounts, a few failed logins each with "Winter2025!": spraying.', 'Sign-in from London, then Sydney ten minutes later: impossible travel.'],
  q: [
    ['Logs show one failed login for each of 3,000 accounts, all using the password "Spring2025!". What attack is this?', ['Password spraying', 'Brute force against one account', 'Credential replay', 'Birthday attack'], 'Spraying tries one common password across many accounts.'],
    ['A user signs in from Lagos and, eight minutes later, from Toronto. Which indicator is this?', ['Impossible travel', 'Out-of-cycle logging', 'Blocked content', 'Resource inaccessibility'], 'Physically impossible travel times indicate compromise.'],
    ['A request to a web server contains ../../../../etc/passwd. What attack is being attempted?', ['Directory traversal', 'SQL injection', 'Replay', 'XSS'], 'Directory traversal escapes the web root.'],
    ['Code planted by a developer deletes the payroll database if their account is ever disabled. What is it?', ['A logic bomb', 'A worm', 'Bloatware', 'A keylogger'], 'Logic bombs trigger on a condition.'],
    ['Attackers send small spoofed DNS queries that make open resolvers send large responses to the victim. What attack is this?', ['Amplified (reflected) DDoS', 'DNS spoofing of a single host', 'Credential replay', 'On-path'], 'Reflection and amplification multiply traffic toward the victim.'],
    ['Malware spreads from host to host across the network without any user action. What is it?', ['A worm', 'A Trojan', 'A logic bomb', 'Bloatware'], 'Worms self-replicate across networks.'],
    ['An attacker forces a client and server to negotiate an old, weak TLS version. What attack is this?', ['Downgrade', 'Collision', 'Spraying', 'Directory traversal'], 'Downgrade attacks force weaker protocols.'],
    ['Security logs for a critical server are missing for a two-hour period last night. Why is this concerning?', ['Attackers often delete logs to hide their activity', 'It shows the backup worked', 'It proves there was no attack', 'Logs are only needed for billing'], 'Missing logs are an indicator of tampering.'],
    ['Which TWO are physical attacks? (Choose two.)', ['RFID badge cloning', 'Cutting the data centre’s power (environmental)', 'SQL injection', 'Password spraying', 'Directory traversal'], 2, 'RFID cloning and environmental attacks are physical.'],
  ] },

{ id: 's1-2.5', title: 'Mitigation techniques', mins: 13,
  sum: 'Segmentation, access control, allow lists, isolation, patching, encryption, monitoring, least privilege and hardening.',
  sec: [
    ['Techniques', [
      '<b>Segmentation</b>: separate networks so a breach cannot spread. <b>Access control</b>: <b>ACLs</b> and <b>permissions</b>.',
      '<b>Application allow list</b>: only approved programs can run. <b>Isolation</b>: move a compromised or risky system away from others.',
      '<b>Patching</b>, <b>encryption</b>, <b>monitoring</b>, <b>least privilege</b>, <b>configuration enforcement</b> (make systems match the approved baseline) and secure <b>decommissioning</b>.',
    ]],
    ['Hardening techniques', [
      '<b>Encryption</b>, <b>installing endpoint protection</b>, a <b>host-based firewall</b>, a <b>HIPS</b> (host-based intrusion prevention), <b>disabling ports/protocols</b> not needed, <b>changing default passwords</b> and <b>removing unnecessary software</b>.',
    ]],
  ],
  key: [['Segmentation', 'Limit spread'], ['Allow list', 'Only approved apps run'], ['Isolation', 'Separate a risky system'], ['Least privilege', 'Minimum access'], ['HIPS', 'Host-based intrusion prevention'], ['Configuration enforcement', 'Keep to the baseline']],
  tips: ['Stop unknown executables entirely: application allow list.', 'Ransomware on one PC: isolate it.'],
  q: [
    ['A kiosk should only ever run the booking application and nothing else. Which control is BEST?', ['An application allow list', 'A deny list of known malware', 'More RAM', 'Disabling logging'], 'Allow lists block everything not approved.'],
    ['A workstation shows signs of ransomware. What is the FIRST mitigation step?', ['Isolate it from the network', 'Patch the printer', 'Change the Wi-Fi channel', 'Decommission the domain controller'], 'Isolation stops spread.'],
    ['A company separates its payment systems from the office network so a breached laptop cannot reach them. What is this?', ['Segmentation', 'Tokenization', 'Key escrow', 'Steganography'], 'Segmentation limits lateral movement.'],
    ['Which hardening step reduces the attack surface of a new server the MOST simply?', ['Remove unnecessary software and disable unused services and ports', 'Add more users to the administrators group', 'Disable the host firewall', 'Keep default passwords for vendor support'], 'Fewer services mean fewer vulnerabilities.'],
    ['A tool automatically resets any server setting that drifts from the approved baseline. What is this?', ['Configuration enforcement', 'Decommissioning', 'Isolation', 'Monitoring only'], 'Configuration enforcement keeps systems at the baseline.'],
    ['Which control on a laptop blocks suspicious behaviour, such as a process injecting into another, on the host itself?', ['HIPS', 'Network ACL', 'Proxy server', 'Load balancer'], 'A host-based IPS acts on the endpoint.'],
    ['Which TWO apply the principle of least privilege? (Choose two.)', ['Giving users only the permissions their job needs', 'Using separate admin accounts only when admin tasks are required', 'Making all staff local administrators', 'Sharing one admin password', 'Granting full access to all shares'], 2, 'Least privilege minimises access.'],
  ] }
);
