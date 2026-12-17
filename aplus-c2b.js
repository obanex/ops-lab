// Ops Lab · A+ exam prep content: Core 2 (220-1202), domain 2 (security). Format as in aplus-c1a.js.
(window.OpsAPlusObj = window.OpsAPlusObj || []).push(
{ id: 'c2-2.1', title: 'Security measures and their purposes', mins: 17,
  sum: 'Physical security, logical security, identity and access management, MDM, DLP and Active Directory.',
  sec: [
    ['Physical security', [
      '<b>Bollards</b> (stop vehicles), <b>fences</b>, <b>access control vestibule</b> (two doors; only one opens at a time, stops tailgating), <b>badge readers</b>, <b>video surveillance</b>, <b>alarm systems</b>, <b>motion sensors</b>, <b>door locks</b>, <b>equipment locks</b> (cable locks), <b>security guards</b>, <b>lighting</b> and <b>magnetometers</b> (metal detectors).',
      'For people: <b>key fobs</b>, <b>smart cards</b>, <b>keys</b> and <b>biometrics</b> (fingerprint, face, retina, palm).',
      'Also <b>mobile digital keys</b> (a phone used as a door key) and biometric types: <b>retina</b>, <b>fingerprint</b>, <b>palm print</b>, <b>facial recognition</b> (FRT) and <b>voice recognition</b>.',
    ]],
    ['Logical security', [
      '<b>Principle of least privilege</b>: only the access needed for the job. <b>Zero trust</b>: never trust by location; verify every request.',
      '<b>Access control lists (ACLs)</b> on files, folders, routers and firewalls.',
      '<b>Multifactor authentication (MFA)</b>: something you know, have, are. Factors: <b>hard token</b>, <b>soft token</b> / <b>authenticator app</b>, <b>SMS</b>, <b>voice call</b>, <b>email</b> codes (SMS, voice and email are the weakest). <b>Passkeys</b> replace passwords with device-held keys.',
      '<b>IAM</b> (identity and access management), <b>SSO</b> (sign in once for many apps), <b>RBAC</b> (role-based access), <b>just-in-time access</b> (admin rights granted only when needed, then removed), <b>PAM</b> (privileged access management).',
      '<b>MDM</b> for mobile devices and <b>DLP</b> (data loss prevention) to block sensitive data leaving by email, USB or upload.',
      'MFA codes: <b>TOTP</b> (time-based one-time password: a new code every 30 seconds in an authenticator app) and <b>OTP</b> (a one-time passcode sent or generated once).',
      '<b>SAML</b> (Security Assertion Markup Language): the standard many SSO systems use to pass sign-in proof from the identity provider to an app.',
      '<b>Directory services</b> (such as Active Directory or Entra ID) store users, groups and devices centrally.',
    ]],
    ['Active Directory', [
      '<b>Domain</b> (central accounts), <b>OUs</b> (organisational units: folders to organise objects and apply policy), <b>security groups</b> (grant access to groups, not individuals), <b>Group Policy</b> and updates, <b>login scripts</b>, <b>home folders</b> and <b>folder redirection</b> (Documents stored on a server).',
    ]],
  ],
  key: [['Access control vestibule', 'Stops tailgating'], ['Least privilege', 'Only the access needed'], ['Zero trust', 'Verify every request'], ['MFA', 'Two or more factor types'], ['RBAC', 'Permissions by role'], ['Just-in-time', 'Temporary admin rights'], ['DLP', 'Stop sensitive data leaving'], ['OU', 'Organise AD objects; apply GPOs']],
  tips: ['Password + PIN is NOT MFA (both are something you know).', 'Assign permissions to groups, then add users to groups.'],
  q: [
    ['A data centre wants to stop people following an authorised employee through the entrance. What is the BEST physical control?', ['Access control vestibule', 'Bollards', 'Motion sensors', 'Cable locks'], 'An access control vestibule lets one person through at a time, preventing tailgating.'],
    ['Which combination is an example of multifactor authentication?', ['A password and a code from an authenticator app', 'A password and a PIN', 'A username and a password', 'Two different passwords'], 'MFA needs different factor types: something you know (password) and something you have (the app).'],
    ['A help-desk technician needs administrator rights on servers only while working on an approved change, after which they are removed automatically. What is this called?', ['Just-in-time access', 'Single sign-on', 'Zero-day', 'Folder redirection'], 'Just-in-time access grants privileges temporarily for a task.'],
    ['A company wants to stop employees emailing documents containing credit card numbers outside the company. Which solution should be used?', ['Data loss prevention (DLP)', 'Mobile device management', 'An access control vestibule', 'A magnetometer'], 'DLP inspects outgoing data and blocks or alerts on sensitive content.'],
    ['An administrator wants each department’s computers organised separately in Active Directory so different Group Policies can be applied. What should be created?', ['Organisational units (OUs)', 'Home folders', 'Login scripts', 'Local user accounts'], 'OUs organise AD objects and are where Group Policy objects are linked.'],
    ['Users should only be able to access the files they need for their job. Which principle is this?', ['Least privilege', 'Zero trust', 'Single sign-on', 'Defence in depth'], 'The principle of least privilege grants the minimum access required.'],
    ['Which TWO MFA methods are considered the LEAST secure? (Choose two.)', ['SMS codes', 'Voice-call codes', 'Hardware security key', 'Authenticator app push with number matching', 'Passkey'], 2, 'SMS and voice codes can be intercepted or stolen through SIM swapping.'],
    ['A company gives staff one sign-in that gives access to email, the HR system and the CRM without signing in again. What is this?', ['Single sign-on (SSO)', 'Role-based access control', 'Just-in-time access', 'Data loss prevention'], 'SSO lets users authenticate once and access many applications.'],
    ['An authenticator app shows a new six-digit code every 30 seconds. What type of code is this?', ['TOTP', 'SMS OTP', 'SAML assertion', 'Kerberos ticket'], 'A time-based one-time password changes on a fixed time step, usually 30 seconds.'],
    ['A company’s identity provider passes proof of sign-in to a cloud HR app so users do not sign in again. Which standard is commonly used for this?', ['SAML', 'TKIP', 'SNMP', 'SMB'], 'SAML carries authentication assertions between an identity provider and applications for SSO.'],
  ] },

{ id: 'c2-2.2', title: 'Windows security settings', mins: 16,
  sum: 'Defender, the firewall, account types, sign-in options, NTFS and share permissions, UAC and encryption.',
  sec: [
    ['Defender and the firewall', [
      '<b>Microsoft Defender Antivirus</b>: real-time protection on or off, <b>update definitions</b>, quick/full/offline scans.',
      '<b>Windows Defender Firewall</b>: on or off per profile; <b>port security</b> (allow or block ports) and <b>application security</b> (allow an app).',
    ]],
    ['Accounts and sign-in', [
      '<b>Local</b> vs <b>Microsoft account</b> (cloud-synced). Account types: <b>standard user</b> (daily use), <b>administrator</b>, <b>guest</b> (disable it) and the legacy <b>power user</b> group.',
      'Sign-in options (<b>Windows Hello</b>): <b>PIN</b> (tied to that device), <b>fingerprint</b>, <b>facial recognition</b>, username/password, <b>SSO</b>, passwordless.',
      '<b>User Account Control (UAC)</b>: prompts before changes that need admin rights. <b>Run as administrator</b> only when needed.',
    ]],
    ['Permissions', [
      '<b>NTFS permissions</b> apply locally and over the network; <b>share permissions</b> apply only over the network. Across the network the <b>most restrictive</b> of the two wins.',
      'Within NTFS, permissions are cumulative across groups, but an explicit <b>Deny</b> overrides Allow. Permissions are <b>inherited</b> from the parent folder unless inheritance is turned off.',
      'Moving a file within the same NTFS volume keeps its permissions; copying (or moving to another volume) takes the destination folder\'s permissions.',
    ]],
    ['Encryption', [
      '<b>BitLocker</b>: full volume encryption (uses TPM; keep the recovery key). <b>BitLocker To Go</b>: removable drives.',
      '<b>EFS</b> (Encrypting File System): encrypts individual files and folders for one user.',
    ]],
    ['Active Directory tasks', [
      '<b>Joining a domain</b> (System settings, Pro or higher), <b>assigning a log-in script</b> to a user, <b>moving objects</b> into the right <b>organizational unit</b>.',
      '<b>Assigning home folders</b>, <b>applying Group Policy</b>, <b>selecting security groups</b> for access, and <b>configuring folder redirection</b> so Documents live on a server.',
    ]],
  ],
  key: [['Share + NTFS', 'Most restrictive wins over the network'], ['Deny', 'Overrides Allow'], ['UAC', 'Prompt before admin changes'], ['BitLocker', 'Whole volume'], ['BitLocker To Go', 'USB drives'], ['EFS', 'Individual files'], ['Windows Hello PIN', 'Works only on that device']],
  tips: ['Share: Full Control; NTFS: Read. Over the network = Read.', 'Lost laptop and worried about data? BitLocker. Shared PC, protect one user\'s files? EFS.'],
  q: [
    ['A folder is shared with "Everyone: Full Control" share permission, and the Sales group has NTFS "Read". What can Sales users do when they open the folder over the network?', ['Read only', 'Full control', 'Modify', 'Nothing'], 'Over the network the more restrictive of share and NTFS permissions applies: Read.'],
    ['A user is in two groups: one has NTFS Allow Modify on a folder, the other has Deny Write. What is the result?', ['The user cannot write, because Deny overrides Allow', 'The user can modify, because permissions are cumulative', 'The user gets full control', 'The user has no access at all'], 'Explicit Deny takes precedence over Allow.'],
    ['A company wants all files on its laptops protected if a laptop is stolen. What should be enabled?', ['BitLocker', 'EFS on the Desktop folder only', 'UAC', 'The guest account'], 'BitLocker encrypts the entire volume.'],
    ['A user needs to encrypt a USB flash drive that will be carried between offices. Which feature should be used?', ['BitLocker To Go', 'EFS', 'Windows Hello', 'Defender Firewall'], 'BitLocker To Go encrypts removable drives.'],
    ['Why is a Windows Hello PIN considered more secure than a password even if it is short?', ['It is tied to that specific device and is not sent over the network', 'It is always 20 digits long', 'It is stored in plain text', 'It works on any device the user signs in to'], 'A Hello PIN unlocks keys held in the device’s TPM; stealing it is useless without the device.'],
    ['Which account should be disabled on every workstation as a hardening step?', ['Guest', 'Administrator group members who need it', 'SYSTEM', 'The user’s standard account'], 'The guest account gives anonymous-style access and should be disabled.'],
    ['A user moves a file to another folder on the same NTFS volume. What happens to its permissions?', ['It keeps its original permissions', 'It takes the destination folder’s permissions', 'All permissions are removed', 'It becomes read-only'], 'A move within the same volume keeps permissions; a copy inherits from the destination.'],
    ['Which TWO actions follow good practice for daily Windows use? (Choose two.)', ['Use a standard account for everyday work', 'Keep User Account Control enabled', 'Sign in as administrator all the time', 'Disable Defender to improve speed', 'Turn off the firewall on public networks'], 2, 'Standard accounts and UAC limit the damage from mistakes and malware.'],
    ['A new sales laptop was joined to the domain but is not receiving the Sales Group Policy settings. What should the administrator do?', ['Move the computer object into the Sales OU where the policy is linked', 'Add the laptop to the guest account', 'Enable EFS on the laptop', 'Run chkdsk on the laptop'], 'Group Policy linked to an OU applies to objects in it; new computers often land in the default Computers container.'],
  ] },

{ id: 'c2-2.3', title: 'Wireless security protocols and authentication', mins: 12,
  sum: 'WPA2 and WPA3, TKIP and AES, and RADIUS, TACACS+, Kerberos and MFA.',
  sec: [
    ['Protocols and encryption', [
      '<b>WPA2</b>: uses <b>AES</b> (CCMP). Still common. WPA2-Personal uses a shared passphrase (PSK).',
      '<b>WPA3</b>: the current standard. <b>SAE</b> replaces the PSK handshake (resists offline password guessing), forward secrecy, stronger Enterprise mode.',
      '<b>TKIP</b>: old WPA encryption, weak; avoid. <b>AES</b>: strong; always choose it. (WEP is broken.)',
      '<b>Personal</b> = one shared passphrase; <b>Enterprise</b> = each user signs in with their own credentials via 802.1X and a RADIUS server.',
    ]],
    ['Authentication services', [
      '<b>RADIUS</b>: central authentication for Wi-Fi, VPN and network access; UDP; encrypts only the password.',
      '<b>TACACS+</b>: Cisco-designed, TCP, encrypts the whole session, separates authentication, authorization and accounting; common for administering network devices.',
      '<b>Kerberos</b>: ticket-based authentication used by Active Directory domains; needs accurate time.',
      '<b>Multifactor</b>: adding another factor to Wi-Fi or VPN sign-in.',
    ]],
  ],
  key: [['WPA3', 'Current Wi-Fi security; SAE'], ['AES', 'Strong encryption'], ['TKIP', 'Weak; avoid'], ['Enterprise', '802.1X + RADIUS; per-user sign-in'], ['TACACS+', 'TCP; encrypts whole session; network gear'], ['Kerberos', 'Tickets; AD; time must match']],
  tips: ['Each employee signs in to Wi-Fi with their own account: WPA2/WPA3-Enterprise with RADIUS.', 'Kerberos failures after a clock problem: check time sync.'],
  q: [
    ['A company wants each employee to connect to Wi-Fi with their own domain credentials instead of a shared password. What should be configured?', ['WPA3-Enterprise with a RADIUS server', 'WPA3-Personal', 'WPA2 with TKIP', 'An open network with a captive portal'], 'Enterprise mode uses 802.1X with a RADIUS server for per-user authentication.'],
    ['Which encryption should be chosen when configuring WPA2?', ['AES', 'TKIP', 'WEP', 'DES'], 'AES (CCMP) is strong; TKIP is outdated and weak.'],
    ['Network administrators want to authenticate to routers and switches with a protocol that encrypts the entire session and separates authorization from authentication. Which should be used?', ['TACACS+', 'RADIUS', 'TKIP', 'WPS'], 'TACACS+ uses TCP, encrypts the whole payload and separates AAA functions.'],
    ['Users in an Active Directory domain suddenly cannot sign in, and their PCs’ clocks are 15 minutes wrong. Which protocol is MOST likely failing?', ['Kerberos', 'RADIUS', 'SMTP', 'TKIP'], 'Kerberos tickets depend on time; a large clock difference makes authentication fail.'],
    ['Which feature of WPA3-Personal makes offline password-guessing attacks against captured handshakes much harder?', ['Simultaneous Authentication of Equals (SAE)', 'TKIP', 'WPS', 'SSID broadcast'], 'SAE replaces the WPA2 pre-shared-key handshake and resists offline dictionary attacks.'],
    ['Which TWO statements about RADIUS are correct? (Choose two.)', ['It provides central authentication for Wi-Fi and VPN users', 'It uses UDP', 'It encrypts the entire session', 'It is only used for printers', 'It replaces encryption on the wireless link'], 2, 'RADIUS centralises network authentication over UDP and encrypts only the password field.'],
  ] },

{ id: 'c2-2.4', title: 'Malware: types, detection, removal and prevention', mins: 15,
  sum: 'Recognise each type of malware and the tools that find, remove and prevent it.',
  sec: [
    ['Types', [
      '<b>Virus</b>: attaches to files, spreads when run. <b>Boot sector virus</b>: infects the boot record. <b>Trojan</b>: disguised as legitimate software.',
      '<b>Rootkit</b>: hides deep in the OS or firmware; very hard to detect and remove. <b>Ransomware</b>: encrypts data and demands payment.',
      '<b>Spyware</b> watches activity; <b>keylogger</b> records keystrokes; <b>stalkerware</b> secretly tracks a person (often on phones).',
      '<b>Cryptominer</b>: uses the CPU/GPU to mine cryptocurrency (slow, hot PC). <b>Fileless</b> malware runs in memory or uses built-in tools like PowerShell.',
      '<b>Adware</b> shows ads; <b>PUP</b> (potentially unwanted program) is bundled software such as toolbars.',
    ]],
    ['Tools and methods', [
      '<b>Anti-virus</b> and <b>anti-malware</b>, <b>software firewalls</b>, <b>recovery console</b> / Windows RE, <b>OS reinstallation</b> (the only sure fix for rootkits).',
      '<b>EDR</b> (endpoint detection and response: watches behaviour on each device), <b>MDR</b> (EDR run by an outside security team), <b>XDR</b> (correlates endpoints, email, network and cloud).',
      '<b>Email security gateway</b> filters malicious mail. <b>Anti-phishing training</b> and <b>user education</b> stop many infections before they start.',
    ]],
  ],
  key: [['Trojan', 'Disguised as useful software'], ['Rootkit', 'Hides deep; reinstall'], ['Ransomware', 'Encrypts data for payment'], ['Keylogger', 'Records keystrokes'], ['Cryptominer', 'Hijacks CPU/GPU'], ['Fileless', 'Lives in memory/PowerShell'], ['EDR / MDR / XDR', 'Detect and respond on endpoints / managed / extended']],
  tips: ['Files renamed with a new extension and a ransom note: ransomware; isolate now.', 'High CPU, fans loud, nothing open: cryptominer.'],
  q: [
    ['A user’s files have been renamed with a strange extension and a text file demands payment in cryptocurrency. What type of malware is this?', ['Ransomware', 'Adware', 'Keylogger', 'Rootkit'], 'Ransomware encrypts files and demands payment for the key.'],
    ['A free "PDF converter" a user installed has secretly opened a remote-access connection to an attacker. What type of malware is this?', ['Trojan', 'Boot sector virus', 'Cryptominer', 'Adware'], 'A Trojan pretends to be legitimate software while doing something malicious.'],
    ['A PC is slow, its fans run constantly and CPU use stays near 100% with nothing open. Which malware is MOST likely?', ['Cryptominer', 'Keylogger', 'Stalkerware', 'PUP toolbar'], 'Cryptominers use processing power to mine cryptocurrency.'],
    ['Antivirus cannot find anything, but a system still shows signs of compromise, and tools report hidden processes. The technician suspects malware hiding in the OS kernel. What is the MOST reliable fix?', ['Wipe and reinstall the operating system', 'Run a quick antivirus scan', 'Clear the browser cache', 'Disable the screen saver'], 'Rootkits hide from normal tools; reinstalling from known-good media is the reliable fix.'],
    ['Which malware is designed to record everything a user types, such as passwords?', ['Keylogger', 'Adware', 'Ransomware', 'Boot sector virus'], 'Keyloggers capture keystrokes.'],
    ['A company wants software on every laptop that records suspicious behaviour and lets the security team isolate an infected device remotely. What should be deployed?', ['EDR (endpoint detection and response)', 'An email security gateway only', 'A PUP', 'A proxy server'], 'EDR monitors endpoint behaviour and supports investigation and response such as isolation.'],
    ['Which TWO measures BEST reduce malware arriving by email? (Choose two.)', ['An email security gateway', 'Anti-phishing training for users', 'Disabling the firewall', 'Giving users administrator rights', 'Turning off automatic updates'], 2, 'Filtering malicious email and training users to recognise phishing stop many infections.'],
  ] },

{ id: 'c2-2.5', title: 'Social engineering, threats and vulnerabilities', mins: 16,
  sum: 'The tricks attackers use on people, common attacks and the weaknesses they exploit.',
  sec: [
    ['Social engineering', [
      '<b>Phishing</b> (email), <b>spear phishing</b> (targeted at a person), <b>whaling</b> (targeting executives), <b>vishing</b> (voice calls), <b>smishing</b> (SMS), <b>QR code phishing</b>.',
      '<b>Shoulder surfing</b> (watching a screen or keypad), <b>tailgating</b> (following someone through a door), <b>impersonation</b> (pretending to be IT, a courier, a manager), <b>dumpster diving</b> (searching rubbish).',
      '<b>Business email compromise (BEC)</b>: a real or spoofed executive or supplier mailbox asks for payments or data.',
    ]],
    ['Threats', [
      '<b>DoS</b> / <b>DDoS</b> (overwhelming a service; DDoS from many machines), <b>evil twin</b> (fake Wi-Fi with a real name), <b>zero-day</b> (unknown, unpatched flaw), <b>spoofing</b> (faking an address or identity), <b>on-path</b> (intercepting traffic between two parties).',
      'Password attacks: <b>brute force</b> (every combination) and <b>dictionary</b> (common words).',
      '<b>Insider threat</b>, <b>SQL injection</b> (malicious database commands in input), <b>cross-site scripting (XSS)</b> (malicious script injected into a website), <b>supply chain</b> attacks (compromised vendors or software updates).',
    ]],
    ['Vulnerabilities', [
      '<b>Non-compliant</b> systems, <b>unpatched</b> systems, <b>unprotected</b> systems (missing antivirus or firewall), <b>EOL</b> operating systems, and unmanaged <b>BYOD</b> devices.',
    ]],
  ],
  key: [['Whaling', 'Phishing executives'], ['Vishing / Smishing', 'Voice / SMS phishing'], ['Evil twin', 'Fake access point'], ['On-path', 'Intercepts traffic between parties'], ['Zero-day', 'No patch exists yet'], ['SQL injection', 'Database commands in input'], ['BEC', 'Email fraud for payments']],
  tips: ['Targeted at the CEO = whaling.', 'Same SSID as the café but a different, stronger signal = evil twin.'],
  q: [
    ['The CFO receives an email, apparently from the CEO, urgently asking for a wire transfer to a new supplier. Which attack is this MOST likely?', ['Whaling / business email compromise', 'Smishing', 'Dumpster diving', 'Evil twin'], 'Targeted fraud against executives for payments is whaling, commonly part of business email compromise.'],
    ['A user receives a text message saying their parcel is held and they must pay a fee at a link. What type of attack is this?', ['Smishing', 'Vishing', 'Whaling', 'Tailgating'], 'Smishing is phishing by SMS.'],
    ['At a coffee shop, a laptop connects to a network with the same name as the shop’s Wi-Fi, but it is run by an attacker. What is this?', ['Evil twin', 'Zero-day', 'SQL injection', 'Dictionary attack'], 'An evil twin is a rogue access point imitating a legitimate SSID.'],
    ['An attacker enters text into a website’s login form that makes the database return every user record. What is this?', ['SQL injection', 'Cross-site scripting', 'Brute force', 'Shoulder surfing'], 'SQL injection inserts database commands through unvalidated input.'],
    ['An attacker follows an employee through a badge-controlled door without using a badge. What is this called?', ['Tailgating', 'Impersonation', 'Shoulder surfing', 'Spoofing'], 'Tailgating (piggybacking) is following an authorised person through a secured entrance.'],
    ['A vendor discloses a flaw in its software that attackers are already exploiting, and no patch is available yet. What is this?', ['A zero-day vulnerability', 'A dictionary attack', 'An on-path attack', 'A non-compliant system'], 'A zero-day is a vulnerability exploited before a fix is available.'],
    ['Thousands of compromised devices flood a company’s website with traffic until it stops responding. What is this?', ['DDoS', 'On-path', 'XSS', 'Impersonation'], 'A distributed denial-of-service attack uses many systems to overwhelm a target.'],
    ['Which TWO are vulnerabilities rather than attacks? (Choose two.)', ['An unpatched operating system', 'A PC with no antivirus or firewall', 'A phishing email', 'A brute-force attempt', 'A vishing call'], 2, 'Unpatched and unprotected systems are weaknesses; phishing, brute force and vishing are attacks that exploit weaknesses.'],
  ] },

{ id: 'c2-2.6', title: 'The SOHO malware removal procedure', mins: 12,
  sum: 'The ten steps for removing malware, in the order CompTIA expects.',
  sec: [
    ['The ten steps', [
      '<b>1. Investigate and verify</b> malware symptoms.',
      '<b>2. Quarantine</b> the infected system (disconnect it from the network, keep media away).',
      '<b>3. Disable System Restore</b> in Windows Home (so infected restore points are not kept).',
      '<b>4. Remediate</b> the infected system, which means:',
      '<b>5. Update the anti-malware software</b>, then',
      '<b>6. Scan and remove</b>, using techniques such as <b>Safe Mode</b> or a <b>preinstallation environment</b> (boot from clean media).',
      '<b>7. Reimage/reinstall</b> if the malware cannot be removed reliably (rootkits, persistent infections).',
      '<b>8. Schedule scans and run updates</b>.',
      '<b>9. Enable System Restore</b> and create a new restore point in Windows Home.',
      '<b>10. Educate the end user</b>.',
    ]],
    ['Why this order', [
      'Quarantine before cleaning stops spread. Turning off System Restore removes restore points that may contain the malware.',
      'Update definitions before scanning so the scanner knows the latest threats; reimage when cleaning cannot be trusted.',
      'The new restore point is created only once the system is clean, and user education always comes last.',
    ]],
  ],
  key: [['Step 1', 'Investigate and verify'], ['Step 2', 'Quarantine'], ['Step 3', 'Disable System Restore'], ['Step 4', 'Remediate'], ['Steps 5–6', 'Update anti-malware, then scan and remove'], ['Step 7', 'Reimage/reinstall if needed'], ['Step 8', 'Schedule scans, run updates'], ['Step 9', 'Enable System Restore, new point'], ['Step 10', 'Educate the user']],
  tips: ['Disable System Restore comes AFTER quarantine.', 'Update the anti-malware BEFORE scanning.', 'Education is always last.'],
  q: [
    ['A technician has confirmed a PC is infected with malware. What is the NEXT step?', ['Quarantine the infected system', 'Disable System Restore', 'Educate the end user', 'Schedule scans'], 'After investigating and verifying, quarantine the system to stop the spread.'],
    ['Why does the malware removal procedure disable System Restore before remediation?', ['Restore points may contain the malware and could reinfect the system', 'System Restore slows down antivirus scans', 'System Restore blocks Safe Mode', 'It frees up RAM for the scanner'], 'Infected restore points could bring the malware back; disabling System Restore deletes them.'],
    ['During remediation, what should the technician do BEFORE scanning?', ['Update the anti-malware software', 'Enable System Restore', 'Educate the user', 'Reinstall all applications'], 'Update definitions first so the scanner detects the latest threats.'],
    ['Which is the FINAL step of the malware removal procedure?', ['Educate the end user', 'Enable System Restore and create a restore point', 'Schedule scans and run updates', 'Quarantine the system'], 'User education is the last step.'],
    ['Malware keeps restarting itself when Windows runs normally. Which TWO remediation techniques can help? (Choose two.)', ['Scan from Safe Mode', 'Scan from a preinstallation (boot) environment', 'Enable System Restore first', 'Connect to the network to share files', 'Disable the antivirus'], 2, 'Safe Mode and clean boot environments stop the malware loading so it can be removed.'],
    ['After the system is clean and updates are scheduled, what should the technician do?', ['Enable System Restore and create a new restore point', 'Disable System Restore permanently', 'Quarantine the system', 'Investigate symptoms'], 'Step 9: re-enable System Restore and create a clean restore point.'],
    ['Which of these is the correct order of the first three steps?', ['Investigate and verify, quarantine, disable System Restore', 'Quarantine, investigate and verify, disable System Restore', 'Disable System Restore, quarantine, remediate', 'Remediate, quarantine, educate'], 'The first three steps are investigate and verify, quarantine, then disable System Restore.'],
    ['After updating anti-malware and scanning in Safe Mode, a rootkit keeps returning. What is the NEXT step in the procedure?', ['Reimage or reinstall the operating system', 'Educate the end user', 'Enable System Restore', 'Disable the firewall'], 'Step 7 is to reimage or reinstall when the malware cannot be removed reliably.'],
  ] },

{ id: 'c2-2.7', title: 'Workstation security and hardening', mins: 14,
  sum: 'Encryption, passwords, account settings and the small changes that make a PC much harder to attack.',
  sec: [
    ['Passwords and accounts', [
      'Passwords: <b>length</b> matters most, mix of <b>character types</b>, <b>unique</b> per site; complexity and expiration follow policy (frequent forced expiry is discouraged by modern guidance unless compromise is suspected).',
      '<b>BIOS/UEFI passwords</b> stop changes to boot settings.',
      'Account management: <b>restrict user permissions</b>, <b>restrict sign-in times</b>, <b>disable the guest account</b>, <b>lock out after failed attempts</b>, use a <b>timeout/screen lock</b>, change the <b>default administrator</b> name and password.',
      '<b>Use password managers</b> so every password can be long and unique, and <b>apply account expiration dates</b> to temporary and contractor accounts.',
    ]],
    ['Everyday practice', [
      'Lock the screen (Windows key + L) or use a screensaver lock; <b>log off</b> when not in use; <b>secure laptops</b> with cable locks; never leave PII or passwords on sticky notes.',
    ]],
    ['System settings', [
      '<b>Data-at-rest encryption</b> (BitLocker, FileVault).',
      '<b>Disable AutoRun/AutoPlay</b> so USB media cannot launch programs automatically.',
      '<b>Disable unused services</b> and remove unneeded software to reduce the attack surface.',
    ]],
  ],
  key: [['Account lockout', 'Stops repeated guessing'], ['Screen lock', 'Win+L; timeout'], ['Sign-in hours', 'Restrict when users can log in'], ['AutoRun off', 'USB cannot auto-launch code'], ['Unused services', 'Disable to shrink attack surface'], ['Rename admin', 'Change default administrator']],
  tips: ['Stops password guessing at the PC: lockout policy.', 'Stops infected USB sticks from auto-launching: disable AutoRun/AutoPlay.'],
  q: [
    ['An attacker tries hundreds of passwords against a workstation account. Which setting would stop this?', ['Account lockout after a number of failed attempts', 'Disabling AutoPlay', 'Enabling the guest account', 'Increasing the screen resolution'], 'Lockout policies block an account after repeated failed sign-ins.'],
    ['A security policy says USB drives must not be able to launch programs automatically. Which setting should be changed?', ['Disable AutoRun/AutoPlay', 'Enable BitLocker To Go', 'Enable the firewall', 'Set a BIOS password'], 'Disabling AutoRun/AutoPlay prevents removable media from launching code automatically.'],
    ['Office staff often walk away from unlocked PCs. Which TWO measures should be applied? (Choose two.)', ['An automatic screen lock after a short timeout', 'Training users to press Windows key + L when leaving', 'Disabling passwords', 'Enabling the guest account', 'Removing the screensaver'], 2, 'Automatic timeouts plus the habit of locking the screen protect unattended PCs.'],
    ['Temporary staff should only be able to sign in between 08:00 and 18:00 on weekdays. Which control does this?', ['Restricting sign-in times', 'Account lockout', 'Data-at-rest encryption', 'Disabling AutoRun'], 'Sign-in hour restrictions limit when an account can be used.'],
    ['Which factor makes the BIGGEST difference to how hard a password is to crack?', ['Its length', 'Changing it every week', 'Writing it down', 'Using the same password everywhere'], 'Length adds the most resistance against guessing; passwords should also be unique.'],
    ['A technician wants to stop users from changing the boot order to start from a USB drive. What should be set?', ['A BIOS/UEFI administrator password', 'A Windows screen saver', 'A metered connection', 'An SMS code'], 'A firmware password prevents unauthorised changes to boot settings.'],
    ['A contractor’s account must stop working automatically when the contract ends on 30 June. What should be set?', ['An account expiration date', 'A screensaver lock', 'A BIOS password', 'Disable AutoRun'], 'Account expiration dates disable temporary accounts on a set date.'],
  ] },

{ id: 'c2-2.8', title: 'Securing mobile devices', mins: 13,
  sum: 'Screen locks, encryption, remote wipe and the policies that keep phones and tablets safe.',
  sec: [
    ['Hardening', [
      '<b>Screen locks</b>: <b>facial recognition</b>, <b>fingerprint</b>, <b>PIN</b>, <b>pattern</b>; a plain <b>swipe</b> offers no security.',
      '<b>Device encryption</b> (on by default with a passcode on modern iOS and Android) and <b>OS updates</b>.',
      '<b>Failed sign-in restrictions</b>: delays or wipe after too many attempts.',
      '<b>Remote wipe</b> and <b>locator apps</b> (Find My, Find My Device) for lost or stolen devices.',
      '<b>Remote backup</b> apps, <b>antivirus/anti-malware</b> and <b>firewalls</b>, and <b>configuration profiles</b> pushed by MDM.',
      '<b>Patch management</b> covers both <b>OS updates</b> and <b>application updates</b>. <b>Endpoint security</b> software adds antivirus, anti-malware and <b>content filtering</b>.',
    ]],
    ['Policies', [
      '<b>BYOD</b> (personal devices) vs <b>corporate-owned</b>: what the company can see and wipe differs; work profiles separate data.',
      '<b>Profile security requirements</b>: minimum OS version, passcode, encryption, no jailbreak/root.',
      '<b>IoT</b> devices: change default passwords, update firmware, put them on a separate network.',
    ]],
  ],
  key: [['Remote wipe', 'Erase a lost device'], ['Locator app', 'Find a lost device'], ['Swipe lock', 'No security'], ['Failed-attempt limit', 'Delay or wipe'], ['Config profile', 'Settings pushed by MDM'], ['BYOD', 'Personal device used for work']],
  tips: ['Lost phone with company data: locate, then remote wipe.', 'Personal phone: wipe only the work profile.'],
  q: [
    ['An employee reports that their company phone was stolen. What should IT do FIRST to protect company data?', ['Remotely wipe (or lock) the device', 'Order a new phone', 'Change the Wi-Fi password', 'Disable the user’s badge'], 'Remote wipe or lock protects the data on a lost or stolen device.'],
    ['Which screen lock method provides NO real security?', ['Swipe', 'PIN', 'Fingerprint', 'Facial recognition'], 'A swipe lock unlocks for anyone.'],
    ['A company allows staff to use personal phones for work email. What is the BEST way to protect company data without controlling personal data?', ['Use a work profile or app management so only company data can be wiped', 'Require a full factory reset each month', 'Install a locator app only', 'Disable the camera'], 'Work profiles or MAM separate company data so it can be managed and wiped independently.'],
    ['An MDM policy wipes a phone after 10 incorrect passcode attempts. What type of control is this?', ['Failed sign-in attempt restriction', 'Remote backup', 'Locator application', 'Configuration of a hotspot'], 'Limiting failed attempts protects against passcode guessing.'],
    ['Which TWO actions improve the security of smart cameras and other IoT devices in an office? (Choose two.)', ['Change the default passwords', 'Place them on a separate network segment', 'Expose their admin pages to the internet', 'Disable firmware updates', 'Share one admin password with all staff'], 2, 'Unique credentials and network segmentation limit the risk from IoT devices.'],
    ['A user’s tablet is set to require at least iOS 17, a passcode and encryption before it can access company apps. Where are these requirements defined?', ['In the MDM profile security requirements', 'In the tablet’s wallpaper settings', 'On the Wi-Fi router', 'In the user’s email signature'], 'MDM compliance policies define profile security requirements.'],
  ] },

{ id: 'c2-2.9', title: 'Data destruction and disposal', mins: 11,
  sum: 'How to make data unrecoverable before disposing of, recycling or reusing storage.',
  sec: [
    ['Physical destruction', [
      '<b>Drilling</b> holes through platters, <b>shredding</b> (industrial shredders for drives), <b>degaussing</b> (strong magnetic field; works on magnetic drives and tapes, <b>not on SSDs</b>), <b>incinerating</b>.',
    ]],
    ['Reuse and recycling', [
      '<b>Erasing/wiping</b>: overwrite the whole drive (or use the drive\'s secure erase command; for SSDs use secure erase or crypto-erase).',
      '<b>Low-level formatting</b>: done at the factory; drive-level tools can wipe. <b>Standard formatting</b>: removes the file table only; data can usually be recovered.',
    ]],
    ['Outsourcing and rules', [
      'Use a <b>third-party vendor</b> that gives a <b>certificate of destruction</b> (or recycling) as proof.',
      'Follow <b>regulatory and environmental requirements</b>: data retention laws and e-waste rules.',
    ]],
  ],
  key: [['Degaussing', 'Magnetic media only'], ['Shredding', 'Physical destruction'], ['Standard format', 'Data recoverable'], ['Secure erase / wipe', 'For reuse'], ['Certificate of destruction', 'Proof from a vendor'], ['SSD', 'Secure erase or shred; not degauss']],
  tips: ['Reusing the drive inside the company: wipe. Disposing of highly sensitive drives: shred.', 'Degaussing does nothing to an SSD.'],
  q: [
    ['A company is donating old PCs to a school and wants the hard drives reusable but with no recoverable data. What should be done?', ['Securely wipe (overwrite) the drives', 'Perform a standard quick format', 'Degauss the drives', 'Drill holes in the platters'], 'Wiping removes data while keeping the drive usable; degaussing and drilling destroy it.'],
    ['Which destruction method does NOT work on solid-state drives?', ['Degaussing', 'Shredding', 'Incineration', 'Crypto-erase'], 'SSDs store data electronically, not magnetically, so degaussing does not erase them.'],
    ['A hospital uses an outside company to destroy old drives. What should the hospital receive as proof?', ['A certificate of destruction', 'A purchase order', 'An EULA', 'A chain of custody for each patient'], 'A certificate of destruction documents that the media was destroyed.'],
    ['Why is a standard format NOT enough before disposing of a drive with sensitive data?', ['It only removes the file system references; the data can usually be recovered', 'It physically damages the drive', 'It encrypts the data with a weak key', 'It only works on SSDs'], 'Standard formatting leaves the data in place, so recovery tools can read it.'],
    ['Which TWO methods make data on magnetic hard drives unrecoverable and the drives unusable? (Choose two.)', ['Shredding', 'Degaussing', 'Standard formatting', 'Deleting the files', 'Emptying the Recycle Bin'], 2, 'Shredding and degaussing destroy the data and the drive.'],
    ['A company wants to reuse SSDs from leavers’ laptops. Which method is MOST appropriate?', ['Use the drive’s secure erase / crypto-erase function', 'Degauss the SSDs', 'Delete the user profile only', 'Quick format'], 'Secure erase (or crypto-erase of an encrypted drive) is designed for SSDs.'],
  ] },

{ id: 'c2-2.10', title: 'Secure SOHO wireless and wired networks', mins: 13,
  sum: 'Router, wireless and firewall settings that secure a small office or home network.',
  sec: [
    ['Router settings', [
      '<b>Change default passwords</b> (admin account), <b>update firmware</b>, <b>IP filtering</b>, <b>content filtering</b>, <b>physical placement</b> in a secure location.',
      '<b>Disable UPnP</b> unless needed. Put public-facing servers in a <b>screened subnet</b>. <b>Secure management access</b>: HTTPS only, from the inside only, no remote admin from the internet.',
    ]],
    ['Wireless settings', [
      '<b>Change the default SSID</b> (do not reveal the router model). <b>Disabling SSID broadcast</b> only hides the name from casual users; it is not real security.',
      '<b>Encryption</b>: WPA3 (or WPA2-AES) with a strong passphrase; disable <b>WPS</b>.',
      '<b>Guest access</b> on a separate network isolated from internal devices.',
    ]],
    ['Firewall settings', [
      '<b>Disable unused ports</b> and services; only <b>forward/map ports</b> that are really needed, to specific internal addresses.',
    ]],
  ],
  key: [['Default password', 'Change it first'], ['Firmware', 'Keep updated'], ['WPS', 'Disable; PIN can be brute-forced'], ['Hidden SSID', 'Not real security'], ['Guest network', 'Isolated from LAN'], ['Remote admin', 'Disable from the internet']],
  tips: ['First thing on a new router: change the admin password.', 'Visitors need internet only: guest network.'],
  q: [
    ['What is the FIRST security change a technician should make on a new SOHO router?', ['Change the default administrator password', 'Hide the SSID', 'Enable UPnP', 'Change the channel to 11'], 'Default admin credentials are publicly known; change them first.'],
    ['Customers in a small café need internet access but must not reach the café’s point-of-sale system. What should be configured?', ['A guest wireless network isolated from the internal network', 'WPS for customers', 'Port forwarding to the POS', 'A hidden SSID for the POS'], 'An isolated guest network gives internet access without access to internal devices.'],
    ['Why should WPS be disabled on a SOHO router?', ['Its PIN method can be brute-forced to reveal the passphrase', 'It slows the network to 11 Mbps', 'It prevents WPA3 from working', 'It disables DHCP'], 'WPS PINs are vulnerable to brute-force attacks.'],
    ['A user hid the SSID and believes the network is now secure. What should the technician explain?', ['Hidden SSIDs are easily discovered; strong WPA3/WPA2 encryption is what secures the network', 'Hidden SSIDs block all attackers', 'Hidden SSIDs replace the need for a password', 'Hidden SSIDs encrypt traffic'], 'The SSID still appears in client probes and traffic. Encryption is the real protection.'],
    ['Which TWO settings reduce the attack surface of a SOHO router? (Choose two.)', ['Disable remote management from the internet', 'Disable unused ports and services such as UPnP', 'Leave firmware at the factory version', 'Keep the default SSID that shows the router model', 'Enable WPS'], 2, 'Turn off internet-facing management and unused features.'],
    ['A router is in an unlocked reception cupboard where anyone could press its reset button. What should be done?', ['Move it to a secure, locked location', 'Hide the SSID', 'Enable content filtering', 'Change the DHCP range'], 'Physical access allows a reset to default settings, so routers should be physically secured.'],
  ] },

{ id: 'c2-2.11', title: 'Browser security settings', mins: 12,
  sum: 'Installing browsers safely, extensions, password managers, certificates and privacy settings.',
  sec: [
    ['Installing and updating', [
      'Download browsers from <b>trusted sources</b> (the vendor site or app store); verify downloads with a <b>hash</b> where offered. Avoid <b>untrusted sources</b>.',
      'Keep the browser <b>patched</b>; turn on automatic updates.',
    ]],
    ['Extensions and passwords', [
      'Install only <b>trusted extensions and plug-ins</b> from the official store; remove unused ones; review the permissions they ask for.',
      'A <b>password manager</b> stores unique, strong passwords and fills them only on the right site.',
    ]],
    ['Secure connections and settings', [
      '<b>Secure sites</b> use HTTPS with a <b>valid certificate</b>; never ignore certificate warnings on sites that handle sign-ins or payments.',
      '<b>Pop-up blocker</b>, <b>clearing browsing data</b> and <b>cache</b> (fixes stale pages), <b>private browsing</b> (no local history; not anonymous), <b>sign-in/browser data sync</b>, <b>ad blockers</b>, <b>proxy</b> settings and <b>secure DNS</b> (DNS over HTTPS).',
      '<b>Browser feature management</b>: enable or disable plug-ins, extensions and individual features (often centrally, by policy).',
    ]],
  ],
  key: [['Hash', 'Verifies a download is unaltered'], ['Certificate warning', 'Stop; do not proceed'], ['Private browsing', 'No local history; not anonymous'], ['Clear cache', 'Fixes stale page content'], ['Password manager', 'Unique passwords per site'], ['Secure DNS', 'Encrypted DNS lookups']],
  tips: ['Site looks broken after an update? Clear the cache.', 'Browser keeps going to an odd search page? Check extensions and proxy settings.'],
  q: [
    ['A user downloads a browser installer and wants to be sure it has not been tampered with. What should the user compare?', ['The file’s hash with the hash published by the vendor', 'The file size with a friend’s copy', 'The file name with the vendor’s logo', 'The download speed'], 'Matching the published hash confirms the file is unaltered.'],
    ['A user sees a certificate warning when opening their online bank. What should the user do?', ['Stop and not continue to the site, then report it', 'Click "Proceed anyway"', 'Disable the pop-up blocker', 'Clear the cookies and continue'], 'Certificate warnings on sensitive sites can indicate interception or a fake site.'],
    ['A company intranet page still shows last week’s menu after it was updated. What should the user try FIRST?', ['Clear the browser cache', 'Install an ad blocker', 'Disable HTTPS', 'Reinstall the OS'], 'Cached copies can show outdated content; clearing the cache loads fresh content.'],
    ['What does private browsing mode do?', ['Does not keep local history, cookies or form data after the session', 'Hides the user’s activity from their employer and ISP', 'Encrypts all traffic like a VPN', 'Blocks all malware'], 'Private browsing only avoids storing local data; it does not make the user anonymous.'],
    ['Which TWO steps reduce risk from browser extensions? (Choose two.)', ['Install extensions only from the official store and trusted developers', 'Remove extensions that are not needed', 'Allow every permission an extension requests', 'Install extensions recommended by pop-up ads', 'Disable browser updates'], 2, 'Use trusted extensions only and keep the number to a minimum.'],
    ['A user reuses one password on many sites. What should a technician recommend?', ['A password manager with a unique password for each site', 'Writing passwords in a notebook by the PC', 'Saving the password in a text file on the desktop', 'Adding the year to the same password'], 'A password manager makes unique strong passwords practical.'],
  ] }
);
