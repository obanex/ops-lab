// Ops Lab · A+ exam prep: performance-based questions (PBQs). Original simulations in the style of the
// real exam's hands-on items. Types:
//   match  - pick the right option for every row (rows: [label, answer]; opts: the shared choices)
//   order  - put the steps in order (items are listed here in the correct order and shuffled on screen)
//   pick   - select every item that applies (items: [text, isCorrect])
//   config - fill in a device's settings (fields with a select or text box and a check)
(() => {
const ip = v => /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(String(v).trim());
const octets = v => { const m = ip(v); return m && m.slice(1).every(x => +x <= 255) ? m.slice(1).map(Number) : null; };
const clear = (a, b) => a != null && b != null && a >= 2 && b <= 254 && a <= b && !(a <= 10 && b >= 10) && !(a <= 20 && b >= 20);
const lastOctet = v => { const o = octets(v); return o && o[0] === 192 && o[1] === 168 && o[2] === 1 ? o[3] : null; };

window.OpsAPlusPBQ = [
// ── Core 1 ────────────────────────────────────────────────────────────────
{ id: 'c1-ports', exam: 'c1', obj: 'c1-2.1', mins: 4, type: 'match', title: 'Match protocols to ports',
  brief: 'A firewall change request lists the services a branch office needs. Choose the default port for each protocol.',
  opts: ['20/21', '22', '23', '25', '53', '67/68', '80', '110', '137–139', '143', '389', '443', '445', '3389'],
  rows: [['SSH', '22'], ['SMTP', '25'], ['DNS', '53'], ['DHCP', '67/68'], ['IMAP', '143'], ['LDAP', '389'], ['HTTPS', '443'], ['SMB', '445'], ['RDP', '3389'], ['NetBIOS/NetBT', '137–139'], ['POP3', '110'], ['FTP', '20/21']] },

{ id: 'c1-cables', exam: 'c1', obj: 'c1-3.2', mins: 4, type: 'match', title: 'Pick the right cable and connector',
  brief: 'You are kitting out a new office. Choose the best cable or connector for each job.',
  opts: ['Cat 6 with RJ45', 'Plenum-rated Cat 6', 'RG-6 coax with F-type', 'Single-mode fibre with LC', 'RJ11', 'HDMI', 'DisplayPort', 'USB-C (Thunderbolt)', 'DB9 serial'],
  rows: [
    ['Desk PC to the wall jack', 'Cat 6 with RJ45'], ['Run through the air-return space above the ceiling', 'Plenum-rated Cat 6'], ['Cable modem to the provider\'s wall socket', 'RG-6 coax with F-type'],
    ['Link between two buildings 2 km apart', 'Single-mode fibre with LC'], ['Fax machine / DSL filter to the phone line', 'RJ11'], ['Laptop to the meeting-room TV with sound', 'HDMI'],
    ['Daisy-chaining two PC monitors', 'DisplayPort'], ['Laptop to a dock for power, displays and data in one cable', 'USB-C (Thunderbolt)'], ['Console connection to an old switch', 'DB9 serial']] },

{ id: 'c1-soho', exam: 'c1', obj: 'c1-2.6', mins: 6, type: 'config', title: 'Secure a new SOHO router',
  brief: 'Riverside Dental has a new router. The receptionist\'s printer is fixed at 192.168.1.10 and a booking server at 192.168.1.20 must be reachable from the internet on HTTPS. Configure the router securely.',
  device: 'RT-AX55 · Admin console · 192.168.1.1',
  fields: [
    { k: 'pass', label: 'Admin password', kind: 'text', ph: 'admin', check: v => String(v).length >= 12 && !/^admin$/i.test(v) && !/password/i.test(v), want: 'A new password of at least 12 characters (not the default)' },
    { k: 'sec', label: 'Wireless security', kind: 'select', opts: ['Open', 'WEP', 'WPA2-TKIP', 'WPA3-Personal'], check: v => v === 'WPA3-Personal', want: 'WPA3-Personal' },
    { k: 'wps', label: 'WPS', kind: 'select', opts: ['On', 'Off'], check: v => v === 'Off', want: 'Off' },
    { k: 'upnp', label: 'UPnP', kind: 'select', opts: ['On', 'Off'], check: v => v === 'Off', want: 'Off' },
    { k: 'dstart', label: 'DHCP range start', kind: 'text', ph: '192.168.1.2', check: (v, s) => clear(lastOctet(v), lastOctet(s.dend)), want: 'A range on 192.168.1.x that does not include .10 or .20, e.g. .100' },
    { k: 'dend', label: 'DHCP range end', kind: 'text', ph: '192.168.1.254', check: (v, s) => clear(lastOctet(s.dstart), lastOctet(v)), want: 'e.g. 192.168.1.199' },
    { k: 'fwport', label: 'Port forward: external port', kind: 'select', opts: ['None', '22', '80', '443', '3389'], check: v => v === '443', want: '443' },
    { k: 'fwhost', label: 'Port forward: internal host', kind: 'text', ph: '', check: v => String(v).trim() === '192.168.1.20', want: '192.168.1.20' },
    { k: 'remote', label: 'Remote management from the internet', kind: 'select', opts: ['Enabled', 'Disabled'], check: v => v === 'Disabled', want: 'Disabled' },
    { k: 'fw', label: 'Firmware', kind: 'select', opts: ['Keep factory version', 'Update to latest'], check: v => v === 'Update to latest', want: 'Update to latest' },
  ],
  start: { pass: 'admin', sec: 'WPA2-TKIP', wps: 'On', upnp: 'On', dstart: '192.168.1.2', dend: '192.168.1.254', fwport: 'None', fwhost: '', remote: 'Enabled', fw: 'Keep factory version' } },

{ id: 'c1-display', exam: 'c1', obj: 'c1-3.1', mins: 4, type: 'match', title: 'Choose the display',
  brief: 'Five people need new screens. Match each need to the panel type or attribute that matters most.',
  opts: ['IPS', 'TN', 'VA', 'OLED', 'Mini-LED', 'High refresh rate', 'Wide color gamut', 'Higher pixel density', 'Digitizer'],
  rows: [
    ['Photo editor: accurate colour from any angle', 'IPS'], ['Budget esports monitor: fastest response at the lowest price', 'TN'],
    ['Home cinema LCD: deep blacks and high contrast', 'VA'], ['Self-lit pixels and perfect blacks; static taskbars may burn in', 'OLED'],
    ['Very bright LCD with thousands of local dimming zones', 'Mini-LED'], ['Gamer wants smoother motion', 'High refresh rate'],
    ['Video editor grading in DCI-P3', 'Wide color gamut'], ['Sharper text on the same 27-inch size', 'Higher pixel density'], ['Laptop shows a picture but ignores touch', 'Digitizer']] },

{ id: 'c1-printmaint', exam: 'c1', obj: 'c1-3.8', mins: 4, type: 'match', title: 'Printer maintenance',
  brief: 'The print room has a laser, an inkjet, a thermal label printer and an impact printer. Choose the right maintenance for each situation.',
  opts: ['Apply a maintenance kit', 'Replace the toner', 'Calibrate', 'Clean the printheads', 'Replace the ink cartridge', 'Clean the heating element', 'Remove debris from the feed assembly', 'Replace the ribbon', 'Use multipart paper'],
  rows: [
    ['Laser printer reports its 200,000-page service is due', 'Apply a maintenance kit'], ['Laser pages are evenly faded after a low-toner warning', 'Replace the toner'],
    ['Inkjet colours print slightly out of line after a cartridge swap', 'Calibrate'], ['Inkjet output has gaps in lines of one colour', 'Clean the printheads'],
    ['Inkjet reports one colour empty', 'Replace the ink cartridge'], ['Thermal labels print faint and grey', 'Clean the heating element'],
    ['Thermal printer jams on a torn label backing', 'Remove debris from the feed assembly'], ['Impact printer output is pale on every character', 'Replace the ribbon'],
    ['Invoices need carbon copies in one pass', 'Use multipart paper']] },

{ id: 'c1-raid', exam: 'c1', obj: 'c1-3.4', mins: 4, type: 'match', title: 'Choose the RAID level',
  brief: 'Five servers need storage. Choose the RAID level that BEST fits each requirement.',
  opts: ['RAID 0', 'RAID 1', 'RAID 5', 'RAID 6', 'RAID 10'],
  rows: [
    ['Video scratch disk: two drives, maximum speed, redundancy not needed', 'RAID 0'], ['Small office server: two drives, survive one failure', 'RAID 1'],
    ['File server: three drives, survive one failure, most usable space', 'RAID 5'], ['Archive server: six drives, must survive two failures at once', 'RAID 6'],
    ['Busy database: four drives, fast writes and survive a failure', 'RAID 10']] },

{ id: 'c1-ipconfig', exam: 'c1', obj: 'c1-5.5', mins: 5, type: 'match', title: 'Diagnose from ipconfig output',
  brief: 'The office network is 192.168.10.0/24 with the router at 192.168.10.1 and DNS at 192.168.10.5. Five users cannot browse the web. Read each PC\'s settings and pick the problem.',
  opts: ['No DHCP response (APIPA)', 'Wrong default gateway', 'Wrong subnet mask', 'Wrong DNS server', 'Address on the wrong network', 'Settings are correct; look elsewhere'],
  rows: [
    ['PC1 · IP 169.254.88.12 · Mask 255.255.0.0 · Gateway (blank)', 'No DHCP response (APIPA)'],
    ['PC2 · IP 192.168.10.44 · Mask 255.255.255.0 · Gateway 192.168.10.254 · DNS 192.168.10.5', 'Wrong default gateway'],
    ['PC3 · IP 192.168.10.51 · Mask 255.255.255.252 · Gateway 192.168.10.1 · DNS 192.168.10.5', 'Wrong subnet mask'],
    ['PC4 · IP 192.168.10.62 · Mask 255.255.255.0 · Gateway 192.168.10.1 · DNS 192.168.100.5', 'Wrong DNS server'],
    ['PC5 · IP 192.168.1.70 · Mask 255.255.255.0 · Gateway 192.168.10.1 · DNS 192.168.10.5', 'Address on the wrong network'],
    ['PC6 · IP 192.168.10.77 · Mask 255.255.255.0 · Gateway 192.168.10.1 · DNS 192.168.10.5', 'Settings are correct; look elsewhere']] },

{ id: 'c1-wifi', exam: 'c1', obj: 'c1-2.2', mins: 4, type: 'match', title: 'Wi-Fi standards and bands',
  brief: 'Match each wireless standard to the frequency bands it uses.',
  opts: ['2.4 GHz only', '5 GHz only', '2.4 and 5 GHz', '2.4, 5 and 6 GHz'],
  rows: [['802.11b', '2.4 GHz only'], ['802.11g', '2.4 GHz only'], ['802.11a', '5 GHz only'], ['802.11n (Wi-Fi 4)', '2.4 and 5 GHz'], ['802.11ac (Wi-Fi 5)', '5 GHz only'], ['802.11ax (Wi-Fi 6)', '2.4 and 5 GHz'], ['802.11ax (Wi-Fi 6E)', '2.4, 5 and 6 GHz'], ['802.11be (Wi-Fi 7)', '2.4, 5 and 6 GHz']] },

{ id: 'c1-cloud', exam: 'c1', obj: 'c1-4.2', mins: 4, type: 'match', title: 'Cloud and virtualization scenarios',
  brief: 'Match each scenario to the term that describes it.',
  opts: ['IaaS', 'PaaS', 'SaaS', 'Hybrid cloud', 'Community cloud', 'Type 1 hypervisor', 'Type 2 hypervisor', 'Container', 'Rapid elasticity'],
  rows: [
    ['Rent VMs and manage the OS yourself', 'IaaS'], ['Upload code; the provider runs the runtime and OS', 'PaaS'], ['Web-based email and office apps', 'SaaS'],
    ['On-premises database linked to a public-cloud website', 'Hybrid cloud'], ['Cloud shared by several hospitals with the same regulations', 'Community cloud'],
    ['Hypervisor installed directly on server hardware', 'Type 1 hypervisor'], ['VirtualBox on a developer\'s laptop', 'Type 2 hypervisor'],
    ['App packaged with its libraries, sharing the host kernel', 'Container'], ['Servers added automatically during a sale', 'Rapid elasticity']] },

{ id: 'c1-symptoms', exam: 'c1', obj: 'c1-5.1', mins: 5, type: 'match', title: 'Hardware symptoms to causes',
  brief: 'A busy morning on the service desk. Pick the MOST likely cause of each symptom.',
  opts: ['CMOS battery', 'RAM not seated or faulty', 'Overheating', 'Failing hard drive', 'Fuser', 'Separation pad', 'Swollen battery', 'Input source or cable', 'Digitizer'],
  rows: [
    ['Date and time reset every time the PC is unplugged', 'CMOS battery'], ['Beeps at power-on and no picture', 'RAM not seated or faulty'],
    ['Shuts down after 20 minutes of gaming', 'Overheating'], ['Clicking noise and slow file opening', 'Failing hard drive'],
    ['Toner rubs off printed pages', 'Fuser'], ['Printer pulls several sheets at once', 'Separation pad'],
    ['Laptop touchpad bulging upward', 'Swollen battery'], ['Projector says "No signal"', 'Input source or cable'], ['Phone screen ignores taps but shows a picture', 'Digitizer']] },

{ id: 'c1-tools', exam: 'c1', obj: 'c1-2.8', mins: 3, type: 'match', title: 'Pick the network tool',
  brief: 'Choose the right tool for each cabling and Wi-Fi job.',
  opts: ['Crimper', 'Cable stripper', 'Punchdown tool', 'Cable tester', 'Toner probe', 'Loopback plug', 'Wi-Fi analyzer', 'Network tap'],
  rows: [['Attach an RJ45 plug', 'Crimper'], ['Terminate a run on a patch panel', 'Punchdown tool'], ['Find which unlabelled cable goes to room 12', 'Toner probe'], ['Check a new patch cable\'s pin-out', 'Cable tester'], ['Test a NIC port without a network', 'Loopback plug'], ['Find the least crowded channel', 'Wi-Fi analyzer'], ['Copy traffic to a monitoring device', 'Network tap']] },

// ── Core 2 ────────────────────────────────────────────────────────────────
{ id: 'c2-cmd', exam: 'c2', obj: 'c2-1.5', mins: 5, type: 'match', title: 'Choose the Windows command',
  brief: 'Pick the command that does each job.',
  opts: ['ipconfig /flushdns', 'ipconfig /release then /renew', 'ping', 'tracert', 'nslookup', 'netstat', 'net use', 'chkdsk /r', 'sfc /scannow', 'gpupdate /force', 'gpresult /r', 'robocopy', 'diskpart', 'whoami'],
  rows: [
    ['Clear an out-of-date DNS cache entry', 'ipconfig /flushdns'], ['Get a new address from DHCP', 'ipconfig /release then /renew'], ['Show every hop to a remote server', 'tracert'],
    ['Check which IP a name resolves to on the DNS server', 'nslookup'], ['List listening ports and connections', 'netstat'], ['Map drive S: to a share', 'net use'],
    ['Find bad sectors and fix file system errors', 'chkdsk /r'], ['Repair protected system files', 'sfc /scannow'], ['Apply a new policy immediately', 'gpupdate /force'],
    ['See which policies were applied', 'gpresult /r'], ['Mirror a folder tree with retries and a log', 'robocopy'], ['Show the signed-in account', 'whoami']] },

{ id: 'c2-malware', exam: 'c2', obj: 'c2-2.6', mins: 4, type: 'order', title: 'Order the malware removal steps',
  brief: 'A receptionist\'s PC is infected. Put CompTIA\'s ten malware removal steps in order.',
  items: ['Investigate and verify malware symptoms', 'Quarantine the infected system', 'Disable System Restore in Windows Home', 'Remediate the infected system', 'Update the anti-malware software', 'Scan and remove (Safe Mode or preinstallation environment)', 'Reimage/reinstall if the malware cannot be removed', 'Schedule scans and run updates', 'Enable System Restore and create a restore point', 'Educate the end user'] },

{ id: 'c2-tools', exam: 'c2', obj: 'c2-1.4', mins: 5, type: 'match', title: 'Pick the Windows tool',
  brief: 'Choose the built-in Windows tool for each task.',
  opts: ['Event Viewer', 'Task Manager', 'Disk Management', 'Device Manager', 'Task Scheduler', 'Local Users and Groups', 'Performance Monitor', 'Resource Monitor', 'System Configuration', 'Registry Editor', 'Certificate Manager', 'Group Policy Editor'],
  rows: [
    ['Find out why the PC rebooted overnight', 'Event Viewer'], ['End a frozen program', 'Task Manager'], ['Extend the C: volume into free space', 'Disk Management'],
    ['Roll back a network driver', 'Device Manager'], ['Run a cleanup script every Friday', 'Task Scheduler'], ['Add a user to the local Administrators group', 'Local Users and Groups'],
    ['Log CPU counters for a week', 'Performance Monitor'], ['See which process is using the disk right now', 'Resource Monitor'], ['Set the next boot to Safe Mode', 'System Configuration'],
    ['View a user\'s personal certificates', 'Certificate Manager'], ['Set a local password policy on Windows Pro', 'Group Policy Editor']] },

{ id: 'c2-social', exam: 'c2', obj: 'c2-2.5', mins: 4, type: 'match', title: 'Name the attack',
  brief: 'Security incidents reported this month. Name each one.',
  opts: ['Phishing', 'Spear phishing', 'Whaling', 'Vishing', 'Smishing', 'Tailgating', 'Shoulder surfing', 'Dumpster diving', 'Evil twin', 'Impersonation', 'Brute force', 'On-path'],
  rows: [
    ['Fake "parcel fee" text message with a link', 'Smishing'], ['Caller claims to be the bank and asks for a one-time code', 'Vishing'], ['Email to the CEO about a "confidential acquisition" wire transfer', 'Whaling'],
    ['Stranger follows staff through the secure door', 'Tailgating'], ['Someone watches a user type a PIN on the door keypad', 'Shoulder surfing'], ['Printed client lists found in the recycling skip outside', 'Dumpster diving'],
    ['Rogue access point using the café\'s Wi-Fi name', 'Evil twin'], ['Visitor in a courier uniform asks to "check the server room"', 'Impersonation'],
    ['Thousands of password attempts against one account', 'Brute force'], ['Email to one accountant using her manager\'s name and a real project', 'Spear phishing']] },

{ id: 'c2-phish', exam: 'c2', obj: 'c2-2.5', mins: 4, type: 'pick', title: 'Spot the phishing signs',
  brief: 'A user forwards this email. Select EVERY detail that is a warning sign.',
  email: { from: 'IT Service Desk &lt;helpdesk@micros0ft-support.co&gt;', subject: 'URGENT: Your mailbox will be deleted in 2 hours', body: 'Dear user,<br>We detected unusual sign-in activity. Verify your password within 2 hours or your mailbox and all files will be permanently deleted.<br>Click here: <u>http://micros0ft-support.co/verify</u><br>Attached: Verification_Form.zip<br>Thanks, IT' },
  items: [
    ['The sender\'s domain uses a zero instead of an "o"', true], ['Threat of deletion within 2 hours', true], ['Generic greeting "Dear user"', true],
    ['The link goes to a different, unencrypted (http) site', true], ['An unexpected .zip attachment', true], ['It asks you to verify your password', true],
    ['The email was sent on a weekday', false], ['The message is written in English', false], ['It mentions IT', false]] },

{ id: 'c2-backup', exam: 'c2', obj: 'c2-4.3', mins: 4, type: 'match', title: 'Backups and restores',
  brief: 'Match each backup requirement or situation to the right answer.',
  opts: ['Full', 'Incremental', 'Differential', 'Synthetic full', '3-2-1 rule', 'GFS rotation', 'Restore to an alternative location', 'Test restore'],
  rows: [
    ['Fastest nightly backup, longest restore chain', 'Incremental'], ['Restore needs only the full plus the latest of this type', 'Differential'], ['Slowest to back up, fastest to restore', 'Full'],
    ['Build a new full from existing backups without reading the source', 'Synthetic full'], ['Three copies, two media, one offsite', '3-2-1 rule'],
    ['Daily, weekly and monthly sets kept for different periods', 'GFS rotation'], ['Recover a folder without overwriting the current copy', 'Restore to an alternative location'], ['Prove the backup actually works', 'Test restore']] },

{ id: 'c2-perms', exam: 'c2', obj: 'c2-2.2', mins: 5, type: 'match', title: 'Work out effective permissions',
  brief: 'The folder \\\\fs01\\Finance has share permission Everyone: Change. Its NTFS permissions are: Finance group Modify, Auditors group Read, Interns group Deny Write. Users connect over the network. What can each user do?',
  opts: ['Full control', 'Modify (change)', 'Read only', 'No access'],
  rows: [['Priya: in Finance', 'Modify (change)'], ['Tom: in Auditors', 'Read only'], ['Sam: in Finance and Auditors', 'Modify (change)'], ['Lee: in Finance and Interns', 'Read only'], ['Kim: in none of these groups', 'No access']] },

{ id: 'c2-linux', exam: 'c2', obj: 'c2-1.9', mins: 4, type: 'match', title: 'Choose the Linux command',
  brief: 'Pick the Linux command for each job.',
  opts: ['ls', 'pwd', 'cp', 'mv', 'rm', 'chmod', 'chown', 'grep', 'find', 'sudo', 'apt', 'df', 'du', 'top', 'ip', 'dig', 'man'],
  rows: [
    ['Show the folder you are in', 'pwd'], ['Make backup.sh executable', 'chmod'], ['Give a file to another owner', 'chown'], ['Find lines containing "error" in a log', 'grep'],
    ['Search the disk for files named *.conf', 'find'], ['Run one command as root', 'sudo'], ['Install a package on Ubuntu', 'apt'], ['Free space on each file system', 'df'],
    ['Which folder is using the space', 'du'], ['Live list of busy processes', 'top'], ['Show IP addresses', 'ip'], ['Query a DNS record', 'dig'], ['Read the manual for a command', 'man']] },

{ id: 'c2-destroy', exam: 'c2', obj: 'c2-2.9', mins: 3, type: 'match', title: 'Data destruction choices',
  brief: 'Choose the BEST method for each disposal job.',
  opts: ['Secure wipe / secure erase', 'Standard format', 'Degaussing', 'Shredding', 'Certificate of destruction'],
  rows: [
    ['Reuse laptops’ hard drives inside the company', 'Secure wipe / secure erase'], ['Destroy old backup tapes so they cannot be read', 'Degaussing'],
    ['Destroy SSDs holding patient records', 'Shredding'], ['Proof that a vendor destroyed the drives', 'Certificate of destruction'], ['Quick prep of a blank new drive for use (no sensitive data)', 'Standard format']] },

{ id: 'c2-change', exam: 'c2', obj: 'c2-4.2', mins: 3, type: 'order', title: 'Order a change request',
  brief: 'You need to upgrade the accounting server. Put the change management steps in a sensible order.',
  items: ['Complete the request form: purpose and scope', 'Identify affected systems and do a risk analysis', 'Test in a sandbox and write the rollback plan', 'Get change board (CAB) approval', 'Implement in the agreed maintenance window', 'Get end-user acceptance', 'Document the outcome'] },

{ id: 'c2-trouble', exam: 'c2', obj: 'c2-3.1', mins: 5, type: 'match', title: 'Software symptoms to fixes',
  brief: 'Pick the BEST first fix for each reported problem.',
  opts: ['Roll back the driver in Safe Mode', 'Roll back the update', 'Rebuild the user profile', 'Startup Repair', 'Restart the Print Spooler', 'Clear the app cache', 'Forget and rejoin the Wi-Fi network', 'Turn off rotation lock', 'Quarantine the PC', 'Check the hosts file and DNS settings'],
  rows: [
    ['Blue screen at every start-up after a new graphics driver', 'Roll back the driver in Safe Mode'], ['Freezing began the day this month’s Windows update installed', 'Roll back the update'],
    ['One user gets a temporary profile on a shared PC', 'Rebuild the user profile'], ['"No operating system found" after a power cut', 'Startup Repair'],
    ['Print jobs stuck in the queue', 'Restart the Print Spooler'], ['Android app crashes on open after an update', 'Clear the app cache'],
    ['Phone cannot join office Wi-Fi after a password change', 'Forget and rejoin the Wi-Fi network'], ['Tablet screen will not turn sideways', 'Turn off rotation lock'],
    ['Files renamed with a ransom note', 'Quarantine the PC'], ['Bank address opens a look-alike site', 'Check the hosts file and DNS settings']] },

{ id: 'c2-wsec', exam: 'c2', obj: 'c2-2.3', mins: 3, type: 'match', title: 'Wireless security and authentication',
  brief: 'Match each description to the right term.',
  opts: ['WPA3', 'WPA2', 'TKIP', 'AES', 'RADIUS', 'TACACS+', 'Kerberos', 'MFA'],
  rows: [
    ['Current Wi-Fi security using SAE', 'WPA3'], ['Strong encryption to choose with WPA2', 'AES'], ['Old, weak Wi-Fi encryption to avoid', 'TKIP'],
    ['Central sign-in for Wi-Fi and VPN users over UDP', 'RADIUS'], ['Admin sign-in to switches; encrypts the whole session over TCP', 'TACACS+'],
    ['Ticket-based domain sign-in that needs accurate clocks', 'Kerberos'], ['Password plus an authenticator app code', 'MFA']] },
];
})();
