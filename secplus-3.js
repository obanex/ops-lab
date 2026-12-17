// Ops Lab · Security+ exam prep content: SY0-701, domain 5. Format as in secplus-1.js.
(window.OpsSecPlusObj = window.OpsSecPlusObj || []).push(
// ── 5.0 Security program management and oversight ───────────────────────────
{ id: 's1-5.1', title: 'Effective security governance', mins: 15,
  sum: 'Guidelines, policies, standards and procedures, external considerations, governance structures, and data roles.',
  sec: [
    ['The documents', [
      '<b>Guidelines</b>: recommended practice, optional. <b>Policies</b>: high-level mandatory rules: <b>AUP</b>, <b>information security</b>, <b>business continuity</b>, <b>disaster recovery</b>, <b>incident response</b>, <b>SDLC</b>, <b>change management</b>.',
      '<b>Standards</b>: specific mandatory requirements: <b>password</b>, <b>access control</b>, <b>physical security</b>, <b>encryption</b>.',
      '<b>Procedures</b>: step-by-step how-to: <b>change management</b>, <b>onboarding/offboarding</b>, <b>playbooks</b> (steps for a specific incident type).',
    ]],
    ['Context and oversight', [
      'External considerations: <b>regulatory</b>, <b>legal</b>, <b>industry</b>, <b>local/regional</b>, <b>national</b> and <b>global</b>. Documents need <b>monitoring and revision</b>.',
      'Governance structures: <b>boards</b>, <b>committees</b>, <b>government entities</b>; <b>centralized</b> (one group decides) or <b>decentralized</b> (business units decide).',
    ]],
    ['Roles for systems and data', [
      '<b>Owner</b>: senior person accountable for the data. <b>Controller</b>: decides why and how personal data is processed. <b>Processor</b>: processes it on the controller’s behalf. <b>Custodian/steward</b>: day-to-day care (backups, access, quality).',
    ]],
  ],
  key: [['Policy', 'High-level mandatory rule'], ['Standard', 'Specific requirement'], ['Procedure', 'Step-by-step'], ['Guideline', 'Optional advice'], ['Playbook', 'Steps for one incident type'], ['Controller', 'Decides purpose of processing'], ['Processor', 'Processes for the controller'], ['Custodian', 'Day-to-day data care']],
  tips: ['"Passwords must be at least 14 characters": standard.', 'A payroll company processing your staff data: processor; you are the controller.'],
  q: [
    ['"All passwords must be at least 14 characters and include MFA for remote access." What kind of document is this?', ['A standard', 'A guideline', 'A procedure', 'A playbook'], 'Standards set specific mandatory requirements.'],
    ['A document lists the exact steps to follow when ransomware is detected. What is it?', ['A playbook', 'A policy', 'A guideline', 'An AUP'], 'Playbooks are step-by-step responses to an incident type.'],
    ['A company hires a payroll provider to process employee data on its behalf. What is the payroll provider?', ['A data processor', 'A data controller', 'A data owner', 'A data subject'], 'Processors act on the controller’s instructions.'],
    ['Which document tells employees what they may and may not do with company systems?', ['Acceptable use policy', 'Encryption standard', 'Change procedure', 'SOW'], 'The AUP sets acceptable use.'],
    ['An IT team performs backups and manages access to a database on behalf of the business owner. What is the IT team’s role?', ['Custodian/steward', 'Controller', 'Data subject', 'Regulator'], 'Custodians handle day-to-day care.'],
    ['Which document type is recommended but NOT mandatory?', ['Guideline', 'Policy', 'Standard', 'Procedure'], 'Guidelines are advisory.'],
    ['Which TWO are external considerations for security governance? (Choose two.)', ['Regulatory requirements', 'National and global laws', 'The colour of the office', 'Employee hobbies', 'Desk layout'], 2, 'Laws, regulations and industry rules shape governance.'],
  ] },

{ id: 's1-5.2', title: 'The risk management process', mins: 20,
  sum: 'Identifying, assessing and analysing risk, the risk register, appetite and tolerance, strategies, reporting and business impact analysis.',
  sec: [
    ['Identify and assess', [
      '<b>Risk identification</b>, then <b>risk assessment</b>: <b>ad hoc</b>, <b>recurring</b>, <b>one-time</b> or <b>continuous</b>.',
      'The <b>risk register</b> lists risks with <b>key risk indicators</b> (KRIs: early-warning metrics), <b>risk owners</b> and a <b>risk threshold</b>.',
    ]],
    ['Analyse', [
      '<b>Qualitative</b> (high/medium/low, likelihood and impact) vs <b>quantitative</b> (money).',
      '<b>SLE</b> = asset value × <b>exposure factor</b> (the % lost in one event). <b>ARO</b> = how many times a year it happens. <b>ALE</b> = SLE × ARO.',
      'Example: a $200,000 server, EF 25% → SLE $50,000; expected every 2 years (ARO 0.5) → ALE $25,000 a year.',
      '<b>Probability</b>, <b>likelihood</b> and <b>impact</b>.',
    ]],
    ['Decide and report', [
      '<b>Risk appetite</b> (how much risk the organisation is willing to pursue): <b>expansionary</b>, <b>conservative</b> or <b>neutral</b>. <b>Risk tolerance</b>: how much deviation is acceptable.',
      'Strategies: <b>transfer</b> (insurance, outsourcing), <b>accept</b> (with an <b>exemption</b> or <b>exception</b>), <b>avoid</b> (stop the activity), <b>mitigate</b> (add controls).',
      '<b>Risk reporting</b> to leadership.',
      '<b>Business impact analysis</b>: <b>RTO</b>, <b>RPO</b>, <b>MTTR</b>, <b>MTBF</b>.',
    ]],
  ],
  key: [['SLE', 'Asset value × EF'], ['ARO', 'Occurrences per year'], ['ALE', 'SLE × ARO'], ['Transfer', 'Insurance or outsourcing'], ['Avoid', 'Stop the activity'], ['Mitigate', 'Reduce with controls'], ['KRI', 'Early-warning metric'], ['Risk appetite', 'Risk willing to pursue']],
  tips: ['ALE = SLE × ARO. SLE = AV × EF.', 'Buying cyber insurance: transfer.'],
  q: [
    ['A laptop worth $2,000 is lost three times a year on average, and each loss costs its full value. What is the ALE?', ['$6,000', '$2,000', '$666', '$3,000'], 'SLE $2,000 × ARO 3 = $6,000.'],
    ['An asset is worth $100,000 and a flood would destroy 40% of it. What is the SLE?', ['$40,000', '$100,000', '$60,000', '$4,000'], 'SLE = asset value × exposure factor.'],
    ['A company buys cyber insurance to cover ransomware losses. Which risk strategy is this?', ['Transfer', 'Avoid', 'Accept', 'Mitigate'], 'Insurance transfers financial risk.'],
    ['A company stops offering an online service because the risk is too high. Which strategy is this?', ['Avoid', 'Transfer', 'Mitigate', 'Accept'], 'Avoidance stops the risky activity.'],
    ['Which document tracks each risk with its owner, score and planned response?', ['Risk register', 'AUP', 'SOW', 'CRL'], 'The risk register records and tracks risks.'],
    ['An organisation willing to take on more risk to grow quickly has which risk appetite?', ['Expansionary', 'Conservative', 'Neutral', 'Exempt'], 'Expansionary appetite accepts more risk for growth.'],
    ['Which metric gives early warning that a risk is becoming more likely, such as rising failed logins?', ['A key risk indicator', 'MTBF', 'RTO', 'SLE'], 'KRIs signal changing risk.'],
    ['Which TWO describe qualitative risk analysis? (Choose two.)', ['It uses ratings such as high, medium and low', 'It is based on judgement of likelihood and impact', 'It always calculates ALE in dollars', 'It requires exact ARO values', 'It is only used for insurance'], 2, 'Qualitative analysis uses relative ratings.'],
  ] },

{ id: 's1-5.3', title: 'Third-party risk assessment and management', mins: 14,
  sum: 'Assessing and selecting vendors, agreement types, monitoring, questionnaires and rules of engagement.',
  sec: [
    ['Assessment and selection', [
      'Vendor assessment: <b>penetration testing</b>, a <b>right-to-audit clause</b>, <b>evidence of internal audits</b>, <b>independent assessments</b> (e.g. SOC 2 reports) and <b>supply chain analysis</b>.',
      'Vendor selection: <b>due diligence</b> (check them out properly) and avoiding <b>conflicts of interest</b>.',
    ]],
    ['Agreement types', [
      '<b>SLA</b>: measurable service levels. <b>MOA</b> (memorandum of agreement): formal, more binding cooperation terms. <b>MOU</b> (memorandum of understanding): a less formal statement of intent.',
      '<b>MSA</b> (master service agreement): the overall terms for future work. <b>WO/SOW</b> (work order / statement of work): the specific work, deliverables and timeline under an MSA.',
      '<b>NDA</b>: keep information confidential. <b>BPA</b> (business partners agreement): how partners share profits, losses and responsibilities.',
    ]],
    ['Ongoing', [
      '<b>Vendor monitoring</b>, security <b>questionnaires</b>, and <b>rules of engagement</b> (what testers or vendors may and may not do).',
    ]],
  ],
  key: [['Right-to-audit', 'Lets you audit the vendor'], ['SLA', 'Service levels'], ['MOU', 'Informal intent'], ['MOA', 'More formal agreement'], ['MSA', 'Umbrella terms'], ['SOW', 'Specific work and deliverables'], ['BPA', 'Partnership terms'], ['Rules of engagement', 'What is allowed']],
  tips: ['Umbrella contract, then one document per project: MSA + SOW.', 'Want to inspect the vendor’s controls later: right-to-audit clause.'],
  q: [
    ['A contract clause lets the company inspect a cloud provider’s security controls. What is it?', ['A right-to-audit clause', 'An NDA', 'A BPA', 'An MOU'], 'Right-to-audit clauses allow inspections.'],
    ['A company signs overall terms with a consultancy, then a separate document for each project’s deliverables. What are the two documents?', ['MSA and SOW', 'NDA and BPA', 'MOU and SLA', 'AUP and CRL'], 'The MSA sets terms; the SOW defines each piece of work.'],
    ['Which agreement defines guaranteed uptime and penalties if it is missed?', ['SLA', 'MOU', 'NDA', 'BPA'], 'SLAs set measurable service levels.'],
    ['Two agencies write down their intent to cooperate, without strict legal obligations. What is this?', ['MOU', 'MSA', 'SOW', 'SLA'], 'An MOU is a less formal statement of intent.'],
    ['Before a penetration test, both parties agree what systems may be tested, when, and which techniques are forbidden. What is this?', ['Rules of engagement', 'A right-to-audit clause', 'A BPA', 'Due care'], 'Rules of engagement define test boundaries.'],
    ['A company asks a prospective vendor for its SOC 2 report and completes a security questionnaire. What is this part of?', ['Vendor assessment and due diligence', 'Incident containment', 'Risk avoidance', 'Data masking'], 'Assessing vendors before selection is due diligence.'],
    ['Which TWO help assess a vendor’s security? (Choose two.)', ['Independent assessments such as SOC 2', 'Evidence of internal audits', 'The vendor’s logo', 'The vendor’s office colour', 'A BPA profit split'], 2, 'Independent reports and audit evidence show security posture.'],
  ] },

{ id: 's1-5.4', title: 'Effective security compliance', mins: 13,
  sum: 'Compliance reporting and monitoring, consequences of non-compliance, and privacy.',
  sec: [
    ['Reporting and monitoring', [
      '<b>Compliance reporting</b>: <b>internal</b> (to leadership) and <b>external</b> (to regulators).',
      '<b>Compliance monitoring</b>: <b>due diligence/care</b> (investigate, then act responsibly), <b>attestation and acknowledgement</b> (staff confirm they have read and follow policies), <b>internal and external</b> checks, <b>automation</b>.',
    ]],
    ['Consequences of non-compliance', [
      '<b>Fines</b>, <b>sanctions</b>, <b>reputational damage</b>, <b>loss of license</b> and <b>contractual impacts</b>.',
    ]],
    ['Privacy', [
      'Legal implications: <b>local/regional</b>, <b>national</b> and <b>global</b> laws (e.g. GDPR).',
      'The <b>data subject</b> is the person the data is about. <b>Controller vs processor</b>. <b>Ownership</b>. <b>Data inventory and retention</b>.',
      '<b>Right to be forgotten</b>: data subjects can ask for their personal data to be deleted.',
    ]],
  ],
  key: [['Data subject', 'Person the data is about'], ['Right to be forgotten', 'Request deletion'], ['Attestation', 'Confirm compliance'], ['Due care', 'Acting responsibly'], ['Sanctions', 'Penalties from authorities'], ['Loss of license', 'Lose the right to operate']],
  tips: ['Customer asks you to delete all their data: right to be forgotten.'],
  q: [
    ['A customer in the EU asks a company to delete all their personal data. Which privacy right is this?', ['Right to be forgotten', 'Right to audit', 'Data sovereignty', 'Legal hold'], 'The right to erasure lets data subjects request deletion.'],
    ['In privacy law, who is the data subject?', ['The person the personal data is about', 'The company storing the data', 'The cloud provider', 'The regulator'], 'Data subjects are the individuals.'],
    ['Each year employees must confirm they have read and will follow the security policy. What is this?', ['Attestation and acknowledgement', 'Penetration testing', 'Risk transference', 'Tokenization'], 'Attestation confirms compliance.'],
    ['A bank fails to meet regulations and loses its authorisation to operate. Which consequence is this?', ['Loss of license', 'Fines only', 'Contractual impact', 'Reputational damage only'], 'Regulators can revoke licences.'],
    ['Which TWO are consequences of non-compliance? (Choose two.)', ['Fines', 'Reputational damage', 'Lower insurance premiums', 'Faster audits', 'Automatic certification'], 2, 'Non-compliance brings fines, sanctions and reputational harm.'],
    ['A company reports its compliance status to a regulator. What type of reporting is this?', ['External', 'Internal', 'Ad hoc risk assessment', 'Threat hunting'], 'Reports to outside bodies are external.'],
  ] },

{ id: 's1-5.5', title: 'Audits and assessments', mins: 14,
  sum: 'Attestation, internal and external audits, and penetration testing types and reconnaissance.',
  sec: [
    ['Audits', [
      '<b>Attestation</b>: a formal statement (often by an auditor) that controls are in place.',
      '<b>Internal</b>: <b>compliance</b> checks, an <b>audit committee</b> and <b>self-assessments</b>.',
      '<b>External</b>: <b>regulatory</b> audits, <b>examinations</b>, <b>assessments</b> and <b>independent third-party audits</b>.',
    ]],
    ['Penetration testing', [
      'Types: <b>physical</b> (try to get into buildings), <b>offensive</b> (red team: attack), <b>defensive</b> (blue team: defend), <b>integrated</b> (purple team: both working together).',
      'Knowledge given to testers: <b>known environment</b> (full information, white box), <b>partially known</b> (grey box), <b>unknown environment</b> (no information, black box).',
      '<b>Reconnaissance</b>: <b>passive</b> (gather public information without touching the target: OSINT, DNS records) vs <b>active</b> (interact with the target: port scans).',
    ]],
  ],
  key: [['Known environment', 'White box'], ['Partially known', 'Grey box'], ['Unknown environment', 'Black box'], ['Offensive', 'Red team'], ['Defensive', 'Blue team'], ['Integrated', 'Purple team'], ['Passive recon', 'No contact with target'], ['Active recon', 'Scans the target']],
  tips: ['Testers get network diagrams and source code: known environment.', 'Searching LinkedIn and DNS records: passive reconnaissance.'],
  q: [
    ['Penetration testers receive no information about the target except its company name. Which type of test is this?', ['Unknown environment', 'Known environment', 'Partially known environment', 'Self-assessment'], 'Black box testing starts with no knowledge.'],
    ['Testers are given network diagrams, credentials and source code. Which type is this?', ['Known environment', 'Unknown environment', 'Passive reconnaissance', 'Physical test'], 'White box tests have full information.'],
    ['A tester gathers employee names from social media and the company’s DNS records without touching its systems. What is this?', ['Passive reconnaissance', 'Active reconnaissance', 'Defensive testing', 'An examination'], 'Passive recon does not interact with the target.'],
    ['Attackers and defenders work together during an exercise, sharing findings in real time. Which type of test is this?', ['Integrated (purple team)', 'Offensive only', 'Defensive only', 'Physical only'], 'Integrated testing combines red and blue.'],
    ['An independent auditing firm reviews a company’s controls and issues a report to customers. What is this?', ['An independent third-party audit', 'A self-assessment', 'Threat hunting', 'Active reconnaissance'], 'External independent audits give assurance to others.'],
    ['A tester tries to tailgate into the data centre and plug a device into a network port. Which type of test is this?', ['Physical penetration test', 'Passive reconnaissance', 'Code review', 'Regulatory examination'], 'Physical tests target facilities.'],
    ['Which TWO are internal audit activities? (Choose two.)', ['Self-assessments', 'Reviews by the audit committee', 'A regulator’s examination', 'An independent third-party audit', 'A customer’s on-site audit'], 2, 'Self-assessments and audit committees are internal.'],
  ] },

{ id: 's1-5.6', title: 'Security awareness practices', mins: 13,
  sum: 'Phishing programmes, recognising anomalous behaviour, user training topics, and running an awareness programme.',
  sec: [
    ['Phishing', [
      'Run phishing <b>campaigns</b> (simulations), teach staff to <b>recognise a phishing attempt</b> (urgency, odd sender, mismatched links), and make <b>responding to reported suspicious messages</b> fast and easy.',
    ]],
    ['Anomalous behaviour', [
      'Recognise behaviour that is <b>risky</b> (deliberately unsafe), <b>unexpected</b> (unusual for that person or role) or <b>unintentional</b> (mistakes, such as emailing the wrong person).',
    ]],
    ['User guidance and training topics', [
      '<b>Policy/handbooks</b>, <b>situational awareness</b>, <b>insider threat</b>, <b>password management</b>, <b>removable media and cables</b> (malicious USB drives and charging cables), <b>social engineering</b>, <b>operational security</b> (not revealing sensitive details), and <b>hybrid/remote work</b> environments.',
    ]],
    ['Running the programme', [
      '<b>Reporting and monitoring</b>: <b>initial</b> and <b>recurring</b> training and metrics (click rates, report rates). <b>Development</b> of the content and <b>execution</b> of the programme.',
    ]],
  ],
  key: [['Phishing campaign', 'Simulated phishing'], ['Risky behaviour', 'Deliberately unsafe'], ['Unintentional', 'Honest mistake'], ['OPSEC', 'Protect sensitive details'], ['Removable media', 'USB drives and cables'], ['Recurring training', 'Regular refreshers']],
  tips: ['Measure success by more reports, not only fewer clicks.'],
  q: [
    ['A company sends fake phishing emails to staff to measure who clicks and who reports. What is this?', ['A phishing campaign', 'A watering hole', 'Threat hunting', 'Passive reconnaissance'], 'Simulated phishing campaigns train and measure.'],
    ['An employee accidentally emails a spreadsheet of customer data to the wrong external address. How is this behaviour classified?', ['Unintentional', 'Risky', 'Malicious insider', 'Expected'], 'Honest mistakes are unintentional.'],
    ['A user posts photos from the office on social media that show a whiteboard with system passwords. Which training topic addresses this?', ['Operational security', 'Encryption standards', 'Load balancing', 'Data sovereignty'], 'OPSEC teaches not to reveal sensitive details.'],
    ['Staff are warned not to use charging cables found lying around because they may contain hidden electronics. Which topic is this?', ['Removable media and cables', 'Password management', 'Hybrid work', 'Policy handbooks'], 'Malicious cables and USB drives are a known threat.'],
    ['Which metric BEST shows a phishing awareness programme is working?', ['More users reporting suspicious messages quickly', 'Fewer emails received overall', 'More passwords reset', 'Less antivirus usage'], 'Reporting rates show engaged users.'],
    ['An engineer suddenly accesses HR files they never needed before. How should this behaviour be classified?', ['Unexpected', 'Unintentional', 'Normal', 'Ethical'], 'Unexpected behaviour is unusual for the person or role.'],
    ['Which TWO are part of running an awareness programme? (Choose two.)', ['Initial training for new staff', 'Recurring refresher training with metrics', 'Disabling email', 'Removing all USB ports from servers', 'Publishing passwords'], 2, 'Programmes include initial and recurring training and reporting.'],
  ] }
);
