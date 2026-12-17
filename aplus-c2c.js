// Ops Lab · A+ exam prep content: Core 2 (220-1202), domains 3 and 4. Format as in aplus-c1a.js.
(window.OpsAPlusObj = window.OpsAPlusObj || []).push(
// ── 3.0 Software troubleshooting ────────────────────────────────────────────
{ id: 'c2-3.1', title: 'Troubleshoot common Windows issues', mins: 16,
  sum: 'Blue screens, slow PCs, boot problems and crashes: symptoms and the standard fixes.',
  sec: [
    ['Symptoms', [
      '<b>Blue screen of death (BSOD)</b>: a stop error; note the stop code; usually a driver, RAM or disk.',
      '<b>Degraded performance</b>, <b>low memory warnings</b>, <b>system instability</b> and <b>frequent shutdowns</b>.',
      '<b>Boot issues</b> and <b>"no OS found"</b>: boot order, boot configuration (use Startup Repair / <code>bootrec</code>), failed disk.',
      '<b>Services not starting</b>, <b>applications crashing</b>, <b>USB controller resource warnings</b> (too many devices on one controller), <b>slow profile load</b>, <b>time drift</b> (time sync or CMOS battery).',
    ]],
    ['Standard steps', [
      '<b>Reboot</b>. <b>Restart services</b> (services.msc). <b>Uninstall, reinstall or update</b> the application.',
      '<b>Add resources</b> (RAM, disk space). <b>Verify requirements</b>. Run <code>sfc /scannow</code>.',
      '<b>Repair Windows</b> (Startup Repair, in-place repair install). <b>Restore</b> to a restore point. <b>Roll back updates</b> or drivers.',
      '<b>Rebuild the Windows profile</b> for a corrupt profile. <b>Reimage</b> as the last resort.',
      'Use <b>Safe Mode</b> and the <b>Windows Recovery Environment</b> to work on a PC that will not boot normally.',
    ]],
  ],
  key: [['BSOD', 'Note the stop code; driver/RAM/disk'], ['Startup Repair', 'Fixes boot problems'], ['System Restore', 'Rolls back system changes, not files'], ['Roll back', 'Undo a bad update or driver'], ['Rebuild profile', 'Fixes a corrupt user profile'], ['Reimage', 'Last resort']],
  tips: ['Problem started after an update or driver? Roll it back.', 'Only one user has the problem on a shared PC? Their profile.', 'BSOD after new hardware? That hardware\'s driver.'],
  q: [
    ['After installing a new graphics driver, a PC shows a blue screen at every start-up. What should the technician do?', ['Boot into Safe Mode and roll back the graphics driver', 'Reimage the PC immediately', 'Replace the power supply', 'Rebuild the user’s profile'], 'Safe Mode loads basic drivers so the faulty driver can be rolled back.'],
    ['Only one user on a shared PC gets a temporary profile and loses their desktop settings at every sign-in. What should be done?', ['Rebuild the user’s Windows profile', 'Reinstall Windows', 'Replace the hard drive', 'Run chkdsk /r'], 'A temporary profile at sign-in points to a corrupt user profile.'],
    ['A PC started freezing right after this month’s Windows update. What is the BEST next step?', ['Roll back (uninstall) the update', 'Replace the RAM', 'Reimage the PC', 'Disable the firewall'], 'If problems start immediately after an update, rolling it back is the targeted fix.'],
    ['A PC shows "No operating system found" after a power cut, and the drive is detected in the firmware. Which tool should be used?', ['Startup Repair in the Windows Recovery Environment', 'Disk Cleanup', 'Task Manager', 'Event Viewer'], 'Startup Repair (or bootrec) rebuilds damaged boot configuration.'],
    ['A user’s PC is slow and Task Manager shows memory at 95% in normal use. What should be recommended?', ['Add more RAM', 'Disable the page file', 'Roll back the BIOS', 'Rebuild the profile'], 'Persistent high memory use needs more RAM (or fewer running programs).'],
    ['A Windows service that a business app depends on keeps stopping. Which TWO actions are appropriate? (Choose two.)', ['Restart the service and set its recovery options', 'Check Event Viewer for the reason it stops', 'Format the drive', 'Delete the user’s profile', 'Replace the keyboard'], 2, 'Restart the service and use Event Viewer to find the cause.'],
    ['A workstation’s clock is several minutes wrong every day, causing sign-in errors. What should be checked?', ['Time synchronization settings (and the CMOS battery)', 'The printer driver', 'The screen resolution', 'The proxy server'], 'Time drift comes from failed time sync or a weak CMOS battery.'],
  ] },

{ id: 'c2-3.2', title: 'Troubleshoot mobile OS and app issues', mins: 12,
  sum: 'Apps that will not launch, close or update, poor battery life, reboots and connectivity on phones and tablets.',
  sec: [
    ['Symptoms', [
      '<b>App fails to launch</b>, <b>fails to close / crashes</b>, <b>fails to update</b>, <b>slow to respond</b>.',
      '<b>OS fails to update</b> (storage space, battery, compatibility).',
      '<b>Battery life issues</b>, <b>randomly reboots</b>, <b>screen does not autorotate</b> (rotation lock).',
      '<b>Connectivity issues</b>: Bluetooth, Wi-Fi, NFC.',
      '<b>App fails to install</b>: not enough storage, an OS version that is too old, a store or MDM restriction.',
    ]],
    ['Fixes, from least to most drastic', [
      'Force-stop the app, <b>restart the device</b>, check for app and OS updates, <b>clear the app cache/data</b> (Android) or offload the app (iOS), reinstall the app.',
      'Free storage space; check app permissions; check battery usage by app.',
      'Connectivity: toggle the radio, forget and rejoin the network, reset network settings.',
      'Last resort: back up and <b>factory reset</b>.',
    ]],
  ],
  key: [['Force stop', 'Close a misbehaving app'], ['Clear cache', 'Fixes many app crashes'], ['Storage full', 'Blocks updates'], ['Rotation lock', 'Stops autorotate'], ['Reset network settings', 'Fixes stubborn Wi-Fi/Bluetooth'], ['Factory reset', 'Last resort after backup']],
  tips: ['OS update will not install? Check storage and battery level first.', 'Screen will not rotate? Rotation lock.'],
  q: [
    ['A user’s phone will not install an OS update and shows an error. Which TWO things should be checked FIRST? (Choose two.)', ['Available storage space', 'Battery charge level or charger connection', 'The phone’s IMEI number', 'The screen brightness', 'The ringtone'], 2, 'Updates need free space and usually a minimum battery level or a charger.'],
    ['An Android app crashes every time it opens after an update. What should the technician try FIRST?', ['Clear the app’s cache and data, then reopen it', 'Factory reset the phone', 'Replace the battery', 'Remove the SIM card'], 'Clearing cache and data fixes many crashes caused by corrupt app data.'],
    ['A tablet’s screen does not rotate when the user turns it sideways. What is the MOST likely cause?', ['Rotation lock is enabled', 'The battery is failing', 'The Wi-Fi is off', 'The app needs updating'], 'Rotation (orientation) lock stops the screen from rotating.'],
    ['A phone cannot reconnect to the office Wi-Fi after the password changed, even after toggling Wi-Fi. What should be done next?', ['Forget the network and rejoin with the new password', 'Factory reset the phone', 'Disable Bluetooth', 'Replace the screen'], 'The phone is using the old saved password; forgetting the network clears it.'],
    ['A phone randomly reboots several times a day. After updates and checking apps, the problem continues. What is the next step?', ['Back up the device and perform a factory reset', 'Disable the screen lock', 'Remove the case', 'Turn on airplane mode permanently'], 'If software fixes fail, a factory reset (after backup) rules out software; if it continues, suspect hardware.'],
    ['A user’s app is very slow and the phone’s storage is 99% full. What should be recommended?', ['Free up storage space', 'Enable rotation lock', 'Turn off NFC', 'Use a different charger'], 'Very low free storage slows apps and the OS.'],
    ['Bluetooth earbuds connect but keep dropping on one phone, while working on others. Which action is MOST likely to fix it?', ['Remove (forget) the pairing on the phone and pair again', 'Clear the browser cache', 'Disable Wi-Fi calling', 'Change the wallpaper'], 'Re-pairing clears a bad pairing record; resetting network settings is the next step.'],
    ['A user cannot install a new app; the store says the device is not compatible. What is the MOST likely reason?', ['The phone’s OS version is older than the app requires', 'Rotation lock is on', 'Bluetooth is disabled', 'The screen brightness is too low'], 'Apps set a minimum OS version; update the OS if the device supports it.'],
  ] },

{ id: 'c2-3.3', title: 'Troubleshoot mobile OS and app security issues', mins: 12,
  sum: 'Risky settings and apps on phones, and the symptoms of a compromised mobile device.',
  sec: [
    ['Security concerns', [
      '<b>APK sideloading</b>: installing Android packages from outside the official store.',
      '<b>Developer mode</b> left on, <b>root access</b> (Android) or <b>jailbreak</b> (iOS): bypass built-in protections.',
      '<b>Bootleg or malicious apps</b> and <b>application spoofing</b> (fake apps imitating real ones).',
    ]],
    ['Symptoms of compromise', [
      '<b>High network traffic</b> and <b>data-usage limit notifications</b>, <b>sluggish response</b>, <b>limited or no internet connectivity</b>.',
      '<b>High number of ads</b>, <b>fake security warnings</b>, <b>unexpected application behaviour</b>, <b>leaked personal files or data</b>.',
    ]],
    ['Response', [
      'Remove unknown apps, check permissions and device admin apps, update the OS, run mobile anti-malware, change passwords, and factory reset if in doubt.',
      'MDM can block sideloading and refuse rooted or jailbroken devices.',
    ]],
  ],
  key: [['Sideloading', 'Apps from outside the store'], ['Root / jailbreak', 'Removes OS protections'], ['Developer mode', 'Disable when not needed'], ['App spoofing', 'Fake look-alike app'], ['Data spike', 'Possible malware'], ['Fake warnings', 'Scareware']],
  tips: ['Sudden data use spike with no change in habits: suspect malware.', 'Company apps refuse to run: MDM may have detected root/jailbreak.'],
  q: [
    ['A user’s phone suddenly uses far more mobile data than usual and shows a data-limit warning, though the user’s habits have not changed. What is the MOST likely cause?', ['Malware sending data in the background', 'A cracked screen', 'Rotation lock', 'An expired SIM PIN'], 'Unexplained high network traffic is a common sign of malware.'],
    ['An employee installed a game from a website as an APK file, and the phone now shows constant pop-up ads. What happened?', ['A malicious sideloaded app installed adware', 'The phone was jailbroken by the carrier', 'The OS update failed', 'The phone’s NFC was enabled'], 'Sideloaded APKs bypass store checks and often contain adware or malware.'],
    ['Why do many company MDM policies block rooted or jailbroken devices?', ['Rooting or jailbreaking disables built-in security protections', 'They have shorter battery life', 'They cannot use Wi-Fi', 'They cannot make calls'], 'Rooting/jailbreaking removes sandboxing and other protections that keep apps contained.'],
    ['A user downloaded a banking app that looked real but stole their sign-in details. What is this called?', ['Application spoofing', 'Developer mode', 'A bootloader update', 'Shoulder surfing'], 'Spoofed apps imitate legitimate ones to steal data.'],
    ['A phone shows full-screen warnings that it is "infected" and must install a cleaner app from a link. What should the user do?', ['Ignore the link, close the browser and run a scan with trusted security software', 'Install the cleaner app immediately', 'Enter their bank details to pay for removal', 'Enable developer mode'], 'Fake security warnings (scareware) try to trick users into installing malware.'],
    ['Which TWO settings should be turned off on a company phone when not required? (Choose two.)', ['Developer mode', 'Install from unknown sources (sideloading)', 'Screen lock', 'Device encryption', 'Automatic updates'], 2, 'Developer options and unknown-source installs weaken security.'],
    ['A user’s personal photos appeared on a website after they installed an unofficial app that requested access to all files. What symptom is this?', ['Leaked personal files and data', 'High number of ads', 'Screen does not autorotate', 'Battery swelling'], 'Leaked personal data indicates a compromised device or malicious app.'],
  ] },

{ id: 'c2-3.4', title: 'Troubleshoot PC security issues', mins: 12,
  sum: 'Signs of a compromised PC and browser, and what they usually mean.',
  sec: [
    ['PC symptoms', [
      '<b>Unable to access the network</b>, <b>desktop alerts</b> and <b>unwanted notifications</b> in the OS.',
      '<b>False alerts</b> about antivirus protection (fake antivirus), or real antivirus disabled.',
      '<b>Altered system or personal files</b>: missing or renamed files, files you cannot open (encryption), changed permissions.',
      '<b>OS update failures</b>: malware often blocks updates and security tools.',
    ]],
    ['Browser symptoms', [
      '<b>Random or frequent pop-ups</b>, <b>certificate warnings</b>, <b>redirection</b> to other sites, changed home page or search engine, and <b>degraded browser performance</b>.',
      'Check extensions, proxy settings, the hosts file and DNS settings; reset the browser; scan for malware.',
    ]],
    ['What to do', [
      'Follow the ten-step malware removal procedure: verify, quarantine, disable System Restore, remediate (update anti-malware, scan and remove, reimage if needed), schedule scans and updates, re-enable System Restore, educate.',
    ]],
  ],
  key: [['Redirection', 'Hijacked browser, hosts file or DNS'], ['Certificate warnings', 'Possible interception'], ['Fake AV alerts', 'Scareware'], ['Update failures', 'Malware blocking patches'], ['Renamed/encrypted files', 'Ransomware'], ['Fix', 'Malware removal procedure']],
  tips: ['Typing the bank address lands on a different site: check the hosts file, DNS and proxy.'],
  q: [
    ['When a user types their bank’s web address, the browser opens a different look-alike site. Which TWO things should the technician check? (Choose two.)', ['The hosts file', 'The DNS server settings', 'The screen resolution', 'The printer queue', 'The keyboard layout'], 2, 'Redirection is often caused by a modified hosts file or malicious DNS settings.'],
    ['A PC shows pop-ups claiming it has 300 viruses and must buy a "protection" product, but the company’s antivirus reports nothing. What is this?', ['Fake antivirus alerts (scareware)', 'A real infection detected by Windows', 'An expired certificate', 'A driver failure'], 'False security alerts try to scare users into paying or installing malware.'],
    ['Windows updates on a PC keep failing and the antivirus has been turned off without the user doing it. What should the technician suspect?', ['Malware is blocking security tools and updates', 'The PC needs more RAM', 'The update server is down for everyone', 'The monitor cable is loose'], 'Malware often disables antivirus and blocks updates to protect itself.'],
    ['Several files on a user’s PC have been renamed and cannot be opened. What should the technician do FIRST?', ['Disconnect the PC from the network', 'Pay the ransom', 'Restart the PC repeatedly', 'Rename the files back'], 'This suggests ransomware; quarantine the PC to stop it spreading.'],
    ['A browser’s home page and search engine keep changing back to an unknown site after the user fixes them. What is the MOST likely cause?', ['A malicious browser extension or other malware', 'An outdated graphics driver', 'A full hard drive', 'A weak Wi-Fi signal'], 'Browser hijackers, often extensions or PUPs, reset these settings.'],
    ['A user sees certificate warnings on every HTTPS site, at home and in the office. What could cause this?', ['Malware or a malicious proxy intercepting HTTPS traffic', 'The sites all expired at once', 'The monitor is set to the wrong resolution', 'The keyboard driver is outdated'], 'Warnings on every site suggest interception on that PC (malware, rogue root certificate or proxy), or a wrong system clock.'],
    ['A PC infected with malware cannot reach the network at all, although others on the same switch can. Which is a likely reason?', ['Malware changed the network settings or proxy, or quarantine software isolated it', 'The DHCP scope has too many addresses', 'The building’s power is unstable', 'The user’s mouse is faulty'], 'Malware can alter network settings; security tools can also isolate an infected device.'],
  ] },

// ── 4.0 Operational procedures ──────────────────────────────────────────────
{ id: 'c2-4.1', title: 'Documentation and support systems', mins: 13,
  sum: 'Tickets, asset management, standard documents and knowledge bases.',
  sec: [
    ['Ticketing systems', [
      'Record <b>user information</b>, <b>device information</b>, a <b>description of the problem</b>, <b>categories</b>, <b>severity</b> and <b>escalation levels</b>.',
      'Write clearly: a good <b>problem description</b>, <b>progress notes</b> as you go, and the <b>problem resolution</b>, so anyone can follow it.',
    ]],
    ['Asset management', [
      '<b>Inventory lists</b> and a <b>configuration management database (CMDB)</b> of assets and how they relate.',
      '<b>Asset tags and IDs</b>, the <b>procurement life cycle</b> (buy, deploy, maintain, retire), <b>warranty and licensing</b> dates, and <b>assigned users</b>.',
    ]],
    ['Documents and knowledge', [
      '<b>Incident reports</b>, <b>standard operating procedures (SOPs)</b> such as the steps to install a custom software package.',
      '<b>New-user setup checklist</b> and <b>end-user termination checklist</b> (disable accounts, collect equipment, remove access).',
      '<b>Knowledge base articles</b> so common fixes are solved quickly and consistently.',
      '<b>Service-level agreements (SLAs)</b>: <b>internal</b> (IT to the business) or <b>external/third-party</b> (a vendor to you) commitments such as response and resolution times by severity.',
      'Onboarding and off-boarding checklists are the exam’s new-user and user off-boarding documents.',
    ]],
  ],
  key: [['Ticket', 'User, device, problem, category, severity'], ['Escalation', 'Pass to a higher tier'], ['CMDB', 'Assets and their relationships'], ['Asset tag', 'Unique ID on the device'], ['SOP', 'Step-by-step standard procedure'], ['Termination checklist', 'Remove access, recover equipment']],
  tips: ['Someone leaves: termination checklist. Someone joins: new-user checklist.', 'Write tickets so the next technician needs no phone call.'],
  q: [
    ['A technician is handing a ticket to another shift. What will help the next technician MOST?', ['Clear progress notes describing what was tried and the results', 'A one-word summary such as "broken"', 'The user’s personal phone number only', 'A screenshot of the desktop wallpaper'], 'Clear, complete progress notes let others continue without repeating work.'],
    ['Which database tracks IT assets and the relationships between them, such as which servers run which services?', ['Configuration management database (CMDB)', 'Knowledge base', 'Event log', 'DHCP database'], 'A CMDB stores configuration items and their relationships.'],
    ['An employee is leaving the company. Which document helps IT remove all access and collect equipment consistently?', ['End-user termination checklist', 'New-user setup checklist', 'Incident report', 'Acceptable use policy'], 'A termination (offboarding) checklist covers accounts, access and assets.'],
    ['The help desk solves the same Outlook issue many times each week. What should be created?', ['A knowledge base article', 'A new asset tag', 'An incident report for each call', 'A change request'], 'A KB article documents the fix so it can be applied quickly by anyone.'],
    ['Which TWO pieces of information belong in a help-desk ticket? (Choose two.)', ['A description of the problem', 'The affected user’s contact details and device', 'The technician’s personal opinions about the user', 'The user’s password', 'Unrelated gossip'], 2, 'Tickets record the user, device, problem, category, severity and progress.'],
    ['A company wants every laptop to have a unique identifier matched to its assigned user and warranty date. What should be used?', ['Asset tags recorded in an inventory or asset management system', 'MAC address filtering', 'A knowledge base', 'Change management'], 'Asset tags and IDs link devices to users, warranty and licences.'],
    ['A printer vendor’s contract promises an engineer on site within four business hours for critical faults. What type of document is this?', ['An external (third-party) SLA', 'An incident report', 'An SOP', 'A knowledge base article'], 'A service-level agreement sets measurable service commitments; this one is with an outside vendor.'],
  ] },

{ id: 'c2-4.2', title: 'Change management', mins: 12,
  sum: 'How changes are requested, assessed, approved, carried out and accepted.',
  sec: [
    ['Business processes', [
      'Every change has a <b>rollback plan</b> (how to undo it), a <b>backup plan</b>, <b>sandbox testing</b> (try it away from production) and a <b>responsible staff member</b>.',
    ]],
    ['The change request', [
      '<b>Request forms</b> record the <b>purpose</b> of the change, its <b>scope</b>, the <b>change type</b> (standard, normal, emergency), the <b>date and time</b> (often a maintenance window), the <b>affected systems and impact</b>, and a <b>risk analysis</b> with a <b>risk level</b>.',
      '<b>Change board approvals</b>: a change advisory board (CAB) reviews and approves.',
      '<b>Implementation</b>, <b>peer review</b>, and <b>end-user acceptance</b> that it works as needed. Document the outcome.',
      'A <b>change freeze</b> is a period (for example year-end or a big launch) when only emergency changes are allowed.',
    ]],
  ],
  key: [['Rollback plan', 'How to undo the change'], ['Sandbox', 'Test environment'], ['Risk analysis', 'Likelihood and impact'], ['CAB', 'Approves changes'], ['Maintenance window', 'Agreed time for changes'], ['End-user acceptance', 'Users confirm it works']],
  tips: ['Change went wrong: follow the rollback plan.', 'Never test a change in production first: use a sandbox.'],
  q: [
    ['A server update fails during the maintenance window and breaks the application. What should the team do?', ['Follow the documented rollback plan', 'Keep trying fixes until it works', 'Leave it for the morning shift', 'Delete the change request'], 'The rollback plan restores the previous working state.'],
    ['Before a change is applied to production systems, where should it be tested?', ['In a sandbox (test) environment', 'On the CEO’s laptop', 'Directly on the production server', 'Nowhere; testing wastes time'], 'Sandbox testing reveals problems without affecting users.'],
    ['Which group reviews and approves proposed changes in many organisations?', ['Change advisory board (CAB)', 'The help-desk tier 1 team', 'The end users', 'The vendor’s sales team'], 'A CAB assesses risk and approves changes.'],
    ['Which TWO items belong on a change request form? (Choose two.)', ['The purpose and scope of the change', 'A risk analysis with the risk level', 'The technician’s favourite tools', 'The user’s home address', 'A list of unrelated tickets'], 2, 'Change requests include purpose, scope, type, date/time, affected systems, risk and approvals.'],
    ['After a change is implemented, the business confirms the new system meets their needs. What is this step called?', ['End-user acceptance', 'Risk analysis', 'Sandbox testing', 'Rollback'], 'End-user acceptance confirms the change delivers what was needed.'],
    ['Why is a change scheduled for a maintenance window?', ['To reduce impact on users if something goes wrong', 'To make the change easier to forget', 'Because changes are only allowed on weekends by law', 'To avoid documenting it'], 'Maintenance windows are low-impact times agreed in advance.'],
    ['A retailer blocks all non-emergency changes during the last two weeks of December. What is this called?', ['A change freeze', 'A maintenance window', 'A rollback plan', 'Sandbox testing'], 'A change freeze stops routine changes during a critical business period.'],
  ] },

{ id: 'c2-4.3', title: 'Workstation backup and recovery', mins: 13,
  sum: 'Backup types, rotation schemes, testing and the ways to restore.',
  sec: [
    ['Backup types', [
      '<b>Full</b>: everything; slowest backup, fastest restore.',
      '<b>Incremental</b>: changes since the last backup of any kind; fastest backup; restore needs the full plus every incremental.',
      '<b>Differential</b>: changes since the last full; grows each day; restore needs the full plus the latest differential.',
      '<b>Synthetic full</b>: a full backup built from the last full and later incrementals, without re-reading the source.',
    ]],
    ['Rotation and storage', [
      '<b>3-2-1 rule</b>: 3 copies of data, on 2 different media, with 1 offsite (and ideally one offline or immutable against ransomware).',
      '<b>Onsite vs offsite</b> copies. <b>Grandfather-father-son (GFS)</b>: daily (son), weekly (father) and monthly (grandfather) backups kept for different periods.',
    ]],
    ['Recovery and testing', [
      'Restore <b>in place</b> (overwrite the original) or to an <b>alternative location</b> (safer, compare first).',
      '<b>Test backups</b> regularly by actually restoring; an untested backup may not work.',
    ]],
  ],
  key: [['Full', 'Slow backup, fast restore'], ['Incremental', 'Since last backup; restore needs all'], ['Differential', 'Since last full; restore needs 2'], ['Synthetic full', 'Built from existing backups'], ['3-2-1', '3 copies, 2 media, 1 offsite'], ['GFS', 'Daily/weekly/monthly rotation']],
  tips: ['Fastest restore with only two sets: full + differential.', 'Fastest nightly backup: incremental.'],
  q: [
    ['A company runs a full backup on Sunday and incremental backups Monday to Friday. The server fails on Friday afternoon. Which backups are needed to restore?', ['Sunday’s full and every incremental from Monday to Friday', 'Only Friday’s incremental', 'Sunday’s full and Friday’s incremental only', 'Only Sunday’s full'], 'Incremental backups each hold changes since the previous backup, so all of them are needed after the full.'],
    ['Which backup type copies all changes since the last full backup, so a restore needs only the full and the latest one?', ['Differential', 'Incremental', 'Synthetic full', 'Snapshot of the page file'], 'Differential backups contain all changes since the last full.'],
    ['Which strategy keeps three copies of data on two types of media with one copy offsite?', ['3-2-1 backup rule', 'GFS', 'RAID 5', 'Synthetic full'], 'The 3-2-1 rule protects against device failure and site disasters.'],
    ['A technician needs to recover a single folder but is unsure if the backup copy is newer. What is the SAFEST restore option?', ['Restore to an alternative location and compare', 'Restore in place, overwriting the original', 'Delete the original first', 'Run a new full backup over the old one'], 'Restoring elsewhere avoids overwriting current data.'],
    ['Why should backups be test-restored regularly?', ['To prove the backups actually work and can be recovered', 'To make backups faster', 'To reduce storage costs', 'Because restoring deletes old backups'], 'Untested backups may be incomplete or corrupt.'],
    ['Which TWO statements about incremental backups are true? (Choose two.)', ['They are the fastest to perform each night', 'Restores need the last full plus every incremental since', 'They copy everything every time', 'Restores need only the latest incremental', 'They grow larger each day until the next full'], 2, 'Incrementals are small and fast, but restores need the whole chain.'],
  ] },

{ id: 'c2-4.4', title: 'Safety procedures', mins: 11,
  sum: 'Protecting components from static and yourself from electricity, weight and chemicals.',
  sec: [
    ['Protecting components', [
      '<b>ESD straps</b> (connected to ground), <b>ESD mats</b>, <b>antistatic bags</b> for storing parts, and <b>equipment grounding</b>.',
      'Handle cards by the edges; store components in antistatic bags; keep humidity reasonable (dry air increases static).',
    ]],
    ['Protecting people', [
      '<b>Disconnect power</b> before working inside a PC; remove batteries from laptops.',
      '<b>Lifting</b>: bend the knees, keep the back straight, lift with the legs, get help for heavy loads.',
      '<b>Electrical fire safety</b>: use a <b>Class C</b> (US) / CO2 extinguisher on electrical fires, never water.',
      '<b>Safety goggles</b> when using compressed air or cutting; an <b>air filtration mask</b> for toner and dust.',
      'Follow <b>government regulations</b> and workplace safety rules (OSHA in the US).',
      '<b>Cable management</b>: tidy, secured cables prevent trips, damage and blocked airflow. <b>Electrical safety</b>: make sure equipment is properly grounded.',
    ]],
  ],
  key: [['ESD strap', 'Ground yourself to the PC chassis or mat'], ['Antistatic bag', 'Store components'], ['Class C', 'Electrical fire extinguisher (US)'], ['Lift', 'With legs; back straight'], ['Goggles', 'Compressed air and cutting'], ['Mask', 'Toner and dust']],
  tips: ['Never wear an ESD strap when working on high voltage such as PSUs or CRTs.', 'Electrical fire: power off if safe, then CO2 / Class C.'],
  q: [
    ['A technician is about to replace RAM in a desktop. Which TWO precautions prevent electrostatic discharge damage? (Choose two.)', ['Wear an ESD wrist strap connected to ground', 'Work on an ESD mat', 'Keep the PC plugged in and powered on', 'Wear wool clothing', 'Hold the modules by their gold contacts'], 2, 'ESD straps and mats keep the technician and components at the same potential.'],
    ['A small electrical fire starts in a server cabinet. Which extinguisher type should be used?', ['Class C (CO2 or clean agent)', 'Water', 'Class A foam', 'Class K'], 'Class C extinguishers are for energised electrical fires; water conducts electricity.'],
    ['How should a technician store a spare graphics card?', ['In an antistatic bag', 'In a plastic carrier bag', 'Loose on a carpeted floor', 'Wrapped in aluminium foil with no bag'], 'Antistatic bags protect components from static discharge.'],
    ['A technician must lift a 30 kg UPS onto a rack shelf. What is the SAFEST approach?', ['Get help and lift with the legs, keeping the back straight', 'Lift quickly using the back', 'Drag it up the rack rails', 'Lift it alone at arm’s length'], 'Heavy items need team lifting and proper technique.'],
    ['A technician is cleaning toner from a printer. What personal protective equipment is MOST appropriate?', ['An air filtration mask', 'An ESD strap only', 'Ear defenders', 'A high-visibility vest'], 'Fine toner particles should not be inhaled.'],
    ['What should a technician ALWAYS do before opening a desktop PC to replace a part?', ['Shut it down and disconnect the power cable', 'Leave it running to watch the fans', 'Remove the CMOS battery only', 'Unplug the keyboard only'], 'Disconnect power to protect both the technician and the components.'],
  ] },

{ id: 'c2-4.5', title: 'Environmental impacts and controls', mins: 11,
  sum: 'Safety data sheets, disposal, temperature, humidity, dust and power problems.',
  sec: [
    ['Handling and disposal', [
      'A <b>safety data sheet (SDS)</b>, formerly MSDS, explains how to handle, store and dispose of a product and what to do after exposure.',
      'Dispose of <b>batteries</b>, <b>toner</b> cartridges and other e-waste through approved recycling, never in general rubbish.',
    ]],
    ['The environment', [
      'Keep equipment within recommended <b>temperature</b> and <b>humidity</b>; low humidity raises static, high humidity causes condensation.',
      'Ensure <b>proper ventilation</b> and sensible equipment placement (away from heaters, windows, dust).',
      'Clean dust with <b>compressed air</b> (outdoors or with a vacuum to collect it) or an electronics-safe vacuum.',
    ]],
    ['Power', [
      '<b>Surge</b>/spike: brief high voltage; use a <b>surge suppressor</b>. <b>Brownout</b>: voltage drop. <b>Blackout</b>: complete loss.',
      '<b>Battery backup</b> (<b>UPS</b>) handles brownouts and blackouts long enough to keep working or shut down safely.',
    ]],
  ],
  key: [['SDS (MSDS)', 'Handling and disposal of a product'], ['Surge suppressor', 'Spikes'], ['UPS', 'Brownouts and blackouts'], ['Low humidity', 'More static'], ['High humidity', 'Condensation'], ['Toner/batteries', 'Recycle properly']],
  tips: ['How do I dispose of this chemical? Read the SDS.', 'Server must survive a short power cut: UPS.'],
  q: [
    ['A technician needs to know how to safely dispose of a printer cleaning chemical. Where should the technician look?', ['The safety data sheet (SDS)', 'The printer driver', 'The knowledge base for Outlook', 'The CMDB'], 'The SDS describes handling, storage and disposal of a product.'],
    ['The office lights dim for a few seconds every afternoon and PCs sometimes reboot. Which device helps MOST?', ['An uninterruptible power supply (UPS)', 'A surge suppressor only', 'A KVM switch', 'An ESD mat'], 'Brownouts (voltage dips) are handled by a UPS, which supplies battery power.'],
    ['How should used laser toner cartridges be disposed of?', ['Through the manufacturer’s or an approved recycling programme', 'In the general office rubbish', 'By burning them', 'By emptying them into the sink'], 'Toner cartridges should be recycled according to local rules and the SDS.'],
    ['The server room’s humidity is very low in winter. What problem does this increase?', ['Electrostatic discharge', 'Condensation', 'Brownouts', 'Port flapping'], 'Dry air makes static build-up and ESD more likely.'],
    ['Which TWO measures protect PCs from dust-related overheating? (Choose two.)', ['Clean regularly with compressed air or an electronics vacuum', 'Place PCs where airflow is not blocked', 'Remove the case side panel permanently', 'Put PCs on the carpet under desks', 'Turn the fans off to reduce dust intake'], 2, 'Regular cleaning and good airflow reduce dust build-up and heat.'],
    ['Lightning nearby causes brief voltage spikes. Which device protects against these?', ['Surge suppressor', 'Power strip without protection', 'Docking station', 'Network tap'], 'Surge suppressors absorb short high-voltage spikes.'],
  ] },

{ id: 'c2-4.6', title: 'Prohibited content, privacy, licensing and policy', mins: 13,
  sum: 'Incident response, licences and regulated data.',
  sec: [
    ['Incident response', [
      'If you find prohibited content or evidence of a crime: do not investigate further yourself; <b>inform management</b> (and <b>law enforcement</b> as necessary).',
      'Preserve evidence: keep a <b>chain of custody</b> (who handled it, when and why); make a <b>copy of the drive</b> to protect data integrity; <b>document</b> everything.',
      'Collect evidence in <b>order of volatility</b>: the most short-lived first (CPU cache and RAM, then running processes and network connections, then disk, then backups and archives).',
    ]],
    ['Licensing', [
      '<b>DRM</b> (digital rights management) and <b>EULA</b> (end-user licence agreement).',
      'Use only <b>valid</b>, <b>non-expired</b> licences; <b>personal-use</b> licences are not for business; <b>corporate</b> licences (volume, per-seat, subscription).',
      '<b>Open-source</b> licences allow use and change of source code, with conditions.',
      'A <b>perpetual licence</b> is paid once and never expires (though updates may need a support contract); subscriptions must be renewed.',
    ]],
    ['Regulated data', [
      '<b>Credit card</b> data (PCI DSS), <b>government-issued personal information</b>, <b>PII</b> (personally identifiable information) and <b>healthcare data</b> (e.g. HIPAA in the US).',
      '<b>Data retention requirements</b>: keep some records for a set time, and delete them when no longer allowed.',
    ]],
    ['Agreements and policies', [
      '<b>NDA</b> (non-disclosure agreement): one side promises to keep information confidential; an <b>MNDA</b> (mutual NDA) binds both sides.',
      '<b>Acceptable use policy (AUP)</b>: what users may and may not do with company systems.',
      '<b>Regulatory and business compliance</b>: e.g. <b>splash screens</b> (log-on banners) that warn users of monitoring and authorised use before they sign in.',
    ]],
  ],
  key: [['Chain of custody', 'Record of who handled evidence'], ['EULA', 'Licence terms'], ['Personal licence', 'Not for business use'], ['PII', 'Identifies a person'], ['PCI DSS', 'Payment card data rules'], ['Data retention', 'How long to keep records']],
  tips: ['Found illegal content on a PC? Stop, report to management, preserve evidence.'],
  q: [
    ['While repairing a laptop, a technician finds files that appear to be illegal content. What should the technician do FIRST?', ['Stop working, preserve the evidence and report it to management according to policy', 'Delete the files', 'Copy the files to a USB drive to show colleagues', 'Return the laptop without saying anything'], 'Do not alter evidence; report it through the proper channels.'],
    ['A hard drive is collected as evidence. What documents everyone who has handled it, when and why?', ['Chain of custody', 'EULA', 'SDS', 'CMDB'], 'Chain of custody proves the evidence was not tampered with.'],
    ['An employee installs software bought with a home (personal-use) licence on an office PC. What is the problem?', ['Personal-use licences usually do not allow business use', 'Home licences expire faster', 'It will slow down the PC', 'There is no problem'], 'Licence terms limit how software may be used; business use often needs a commercial licence.'],
    ['Which of these is personally identifiable information (PII)?', ['A person’s full name with their date of birth', 'A company’s public phone number', 'The office Wi-Fi channel', 'A printer model number'], 'PII is information that identifies an individual.'],
    ['A shop stores customers’ card numbers. Which standard must it follow?', ['PCI DSS', 'HIPAA', 'GDPR only', 'ISO 9001'], 'PCI DSS sets security requirements for organisations handling payment card data.'],
    ['Which TWO actions help keep data integrity during an investigation? (Choose two.)', ['Make a forensic copy of the drive and work on the copy', 'Document every step taken', 'Boot the suspect PC and browse its files', 'Delete temporary files to save space', 'Reinstall the OS'], 2, 'Work on a copy and document everything to preserve the original evidence.'],
    ['An investigator must collect evidence from a running, compromised PC. Which should be captured FIRST according to the order of volatility?', ['The contents of RAM', 'The hard drive image', 'Backup tapes', 'Printed logs'], 'Collect the most volatile data first: memory is lost when the PC is powered off.'],
    ['Before a vendor sees the company’s network diagrams, both companies sign an agreement to keep each other’s information confidential. What is it?', ['A mutual non-disclosure agreement (MNDA)', 'An EULA', 'An AUP', 'An SLA'], 'An MNDA binds both parties to confidentiality.'],
    ['When users sign in, a message warns that the system is for authorised use only and activity is monitored. What is this called?', ['A splash screen (log-on banner)', 'A certificate warning', 'A UAC prompt', 'A pop-up blocker'], 'Splash screens or log-on banners meet compliance needs by warning users before they sign in.'],
  ] },

{ id: 'c2-4.7', title: 'Communication and professionalism', mins: 11,
  sum: 'How to behave with customers so they trust you and the problem gets solved.',
  sec: [
    ['Professional habits', [
      '<b>Professional appearance and attire</b> suited to the setting (formal or business casual).',
      '<b>Proper language</b>: no jargon, acronyms or slang with users.',
      '<b>Positive attitude</b> and <b>project confidence</b>; <b>be on time</b> (or contact the customer if you will be late).',
      '<b>Actively listen</b>, take notes, do not interrupt; clarify by restating the issue; ask open-ended questions.',
      '<b>Be culturally sensitive</b>: use proper titles; respect differences.',
      '<b>Avoid distractions</b>: personal calls, texting, social media, personal conversations with colleagues.',
    ]],
    ['Difficult situations', [
      'Do not argue or become defensive; do not dismiss the problem; avoid being judgemental; clarify the customer\'s statements; do not post about experiences on social media.',
      '<b>Set and meet expectations</b>: timeline, status updates, offer repair or replacement options, provide documentation, follow up afterwards.',
      'Deal appropriately with customers\' <b>confidential and private materials</b>: do not read, copy or move them.',
    ]],
  ],
  key: [['Active listening', 'Listen fully; restate to confirm'], ['No jargon', 'Plain language'], ['Late?', 'Contact the customer'], ['Difficult customer', 'Stay calm; do not argue'], ['Expectations', 'Timeline and updates'], ['Private materials', 'Do not touch or read']],
  tips: ['An angry customer: listen, stay calm, restate the problem, give a plan.', 'Personal phone call during a visit: let it go to voicemail.'],
  q: [
    ['A customer is shouting about a recurring problem. What should the technician do FIRST?', ['Stay calm, listen without interrupting and restate the problem', 'Argue that it is not the technician’s fault', 'Leave and come back tomorrow', 'Tell the customer to calm down or the visit is over'], 'Active listening and staying calm defuse the situation.'],
    ['A technician will be 30 minutes late for an on-site appointment. What should the technician do?', ['Contact the customer as soon as possible to let them know', 'Arrive late without mentioning it', 'Cancel without notice', 'Send a colleague with no information'], 'Being on time includes telling the customer about delays.'],
    ['Which explanation is MOST appropriate for a non-technical user?', ['"Your computer could not get a network address, so I reset the connection."', '"The DHCP DORA handshake failed so APIPA kicked in."', '"Your NIC is borked."', '"It’s an ID-10-T error."'], 'Use plain language without jargon or condescending terms.'],
    ['While working on a user’s desk, a technician notices printed salary documents. What should the technician do?', ['Leave them alone and not read them', 'Read them to check for errors', 'Move them to a colleague’s desk', 'Take a photo for the ticket'], 'Respect customers’ confidential materials.'],
    ['Which TWO behaviours show professionalism during a service call? (Choose two.)', ['Letting personal calls go to voicemail', 'Telling the customer how long the repair will take and giving updates', 'Posting about the customer on social media', 'Using slang to sound friendly', 'Interrupting to save time'], 2, 'Avoid distractions and set and meet expectations.'],
    ['After resolving an issue, what should a technician do to confirm the customer is satisfied?', ['Follow up with the customer to verify the problem is solved', 'Close the ticket without contact', 'Ask the customer to write a review', 'Leave the customer a list of jargon'], 'Following up confirms the fix and the customer’s satisfaction.'],
  ] },

{ id: 'c2-4.8', title: 'Scripting basics', mins: 12,
  sum: 'Script file types, what scripts are used for, and the risks of running them.',
  sec: [
    ['Script file types', [
      '<b>.bat</b>: Windows batch file · <b>.ps1</b>: PowerShell · <b>.vbs</b>: VBScript · <b>.sh</b>: Linux/macOS shell script · <b>.js</b>: JavaScript · <b>.py</b>: Python',
    ]],
    ['Use cases', [
      '<b>Basic automation</b>, <b>restarting machines</b>, <b>remapping network drives</b>, <b>installing applications</b>, <b>automated backups</b>, <b>gathering information or data</b>, and <b>initiating updates</b>.',
    ]],
    ['Basic ideas', [
      '<b>Variables</b> store values; <b>loops</b> repeat actions; <b>conditions</b> (if/else) make decisions; <b>comments</b> explain code.',
      'Environment variables, e.g. <code>%USERNAME%</code> in Windows or <code>$HOME</code> in Linux.',
    ]],
    ['Risks', [
      '<b>Unintentionally introducing malware</b> (scripts from the internet), <b>inadvertently changing system settings</b>, and <b>browser or system crashes</b> from mishandling resources (e.g. a loop that never ends).',
      'Test scripts in a safe environment, read them before running, and run with the least privilege needed.',
    ]],
  ],
  key: [['.ps1', 'PowerShell'], ['.bat', 'Batch file'], ['.sh', 'Shell script'], ['.py', 'Python'], ['.vbs', 'VBScript'], ['.js', 'JavaScript'], ['Loop', 'Repeats actions'], ['Variable', 'Stores a value']],
  tips: ['Windows admin automation today: PowerShell (.ps1).', 'Never run a script you have not read or tested.'],
  q: [
    ['An administrator writes a script to automate Windows tasks using cmdlets such as Get-Service. Which file extension should it have?', ['.ps1', '.sh', '.py', '.vbs'], 'PowerShell scripts use the .ps1 extension.'],
    ['Which file extension is used for a Linux shell script?', ['.sh', '.bat', '.ps1', '.vbs'], 'Shell scripts typically use .sh.'],
    ['A technician runs a script downloaded from a forum, and afterwards the PC’s settings have changed unexpectedly. Which risk does this show?', ['Inadvertently changing system settings or introducing malware', 'Improved performance', 'Automatic licence compliance', 'Better battery life'], 'Unreviewed scripts can change settings or install malware.'],
    ['A script must repeat the same action for every user in a list. Which programming construct is used?', ['A loop', 'A comment', 'A constant', 'A file extension'], 'Loops repeat actions for each item.'],
    ['Which TWO tasks are good uses for scripts? (Choose two.)', ['Remapping network drives at sign-in', 'Running nightly automated backups', 'Replacing a failed fan', 'Physically labelling cables', 'Interviewing a new employee'], 2, 'Scripts automate repetitive software tasks such as drive mapping and backups.'],
    ['A script runs a loop that never ends and the PC stops responding. What is the cause?', ['Mishandling of resources in the script (an infinite loop)', 'A hardware failure', 'A virus in the BIOS', 'A dead CMOS battery'], 'Poorly written scripts can exhaust resources and crash systems.'],
  ] },

{ id: 'c2-4.9', title: 'Remote access technologies', mins: 12,
  sum: 'RDP, VPN, VNC, SSH, RMM and other remote tools, and how to keep them secure.',
  sec: [
    ['Methods and tools', [
      '<b>RDP</b> (Remote Desktop Protocol, TCP 3389): full Windows desktop sessions.',
      '<b>VPN</b>: encrypted tunnel into the network. <b>VNC</b>: cross-platform screen sharing.',
      '<b>SSH</b> (TCP 22): secure command line, mainly Linux and network devices.',
      '<b>RMM</b> (remote monitoring and management): agents on many endpoints for monitoring, patching and scripts, used by managed service providers.',
      '<b>WinRM</b>/PowerShell remoting, and third-party tools: <b>screen-sharing</b>, <b>video-conferencing</b>, <b>file transfer</b> and <b>desktop management</b> software.',
      'Simple Protocol for Independent Computing Environments (<b>SPICE</b>) is used for remote access to virtual machine consoles.',
    ]],
    ['Security considerations', [
      'Never expose RDP directly to the internet; use a VPN or gateway and MFA.',
      'Get the user\'s <b>consent</b> before viewing their screen; end sessions properly.',
      'Keep remote tools patched; restrict who can use them; log sessions. Attackers abuse remote tools in tech-support scams.',
    ]],
  ],
  key: [['RDP', 'Windows desktop; 3389'], ['SSH', 'Secure shell; 22'], ['VNC', 'Cross-platform screen sharing'], ['VPN', 'Encrypted tunnel'], ['RMM', 'Manage many endpoints'], ['Security', 'VPN + MFA; no RDP on the internet']],
  tips: ['Manage hundreds of client PCs, patch and alert: RMM.', 'Remote into a Linux server command line: SSH.'],
  q: [
    ['A managed service provider wants to monitor, patch and run scripts on hundreds of client PCs from one console. Which technology fits?', ['Remote monitoring and management (RMM)', 'Telnet', 'VNC only', 'A docking station'], 'RMM tools manage many endpoints centrally with agents.'],
    ['Which protocol and port does a technician use to get a secure command line on a Linux server?', ['SSH on TCP 22', 'RDP on TCP 3389', 'Telnet on TCP 23', 'VNC on TCP 5900'], 'SSH provides encrypted command-line access on port 22.'],
    ['A company’s RDP server is exposed directly to the internet and is under constant password-guessing attacks. What is the BEST fix?', ['Require a VPN (or RDP gateway) with MFA and close direct RDP access', 'Change RDP to port 3390', 'Disable passwords', 'Use Telnet instead'], 'Remote desktop should only be reachable through a secured VPN or gateway with MFA.'],
    ['A technician needs to view a Mac user’s screen from a Windows PC. Which tool works across platforms?', ['VNC', 'RDP only to Windows Home', 'diskpart', 'gpupdate'], 'VNC is a cross-platform screen-sharing protocol.'],
    ['Which TWO practices make remote support sessions more secure? (Choose two.)', ['Ask the user’s permission before connecting', 'Use multifactor authentication for remote tools', 'Share remote session passwords in public chat', 'Leave sessions connected overnight', 'Use unpatched remote software'], 2, 'Get consent and protect remote tools with MFA, patching and logging.'],
    ['A user receives a phone call from "Microsoft support" asking them to install a remote-access tool. What is this MOST likely?', ['A tech-support scam', 'A normal Microsoft procedure', 'An RMM deployment by IT', 'A VPN upgrade'], 'Microsoft does not cold-call users. Scammers use remote tools to take control of PCs.'],
  ] },

{ id: 'c2-4.10', title: 'Basic AI concepts', mins: 11,
  sum: 'How AI is built into apps, acceptable use, its limits, and public vs private AI.',
  sec: [
    ['AI in everyday tools', [
      '<b>Application integration</b>: AI assistants inside office apps, help desks, search, coding tools and operating systems.',
    ]],
    ['Policy', [
      'Organisations set an <b>appropriate use</b> policy: which tools are approved and what data may be entered.',
      '<b>Plagiarism</b>: presenting AI output as your own original work may break school or company rules; check and credit sources.',
    ]],
    ['Limitations', [
      '<b>Bias</b>: output reflects biases in the training data.',
      '<b>Hallucinations</b>: confident but false or made-up answers.',
      '<b>Accuracy</b>: always verify AI output before acting on it, especially commands and configuration changes.',
    ]],
    ['Private vs public AI', [
      '<b>Public</b> AI tools may keep or use what you type; never paste confidential, personal or customer data into an unapproved tool.',
      '<b>Private</b> (enterprise) AI keeps data within agreed boundaries. Consider <b>data security</b>, the <b>data source</b> (what the model was trained on or can access) and <b>data privacy</b>.',
    ]],
  ],
  key: [['Hallucination', 'Confident but false output'], ['Bias', 'Skewed by training data'], ['Appropriate use', 'Approved tools and data'], ['Plagiarism', 'Passing off AI output as own work'], ['Public AI', 'Data may be retained'], ['Private AI', 'Data kept within boundaries']],
  tips: ['Never paste customer data into an unapproved public AI tool.', 'Always test an AI-suggested command before running it on production.'],
  q: [
    ['An AI chatbot gives a technician a PowerShell command and confidently cites a switch that does not exist. What is this called?', ['A hallucination', 'Bias', 'Plagiarism', 'Application integration'], 'Hallucinations are confident but false or made-up outputs.'],
    ['A help-desk agent wants to paste a customer’s account details into a free public AI chatbot to draft a reply. What is the main concern?', ['Data privacy: the public tool may store or use the data', 'The reply will be too short', 'It will slow the PC', 'The chatbot cannot read English'], 'Public AI tools may retain input; confidential data should only go into approved private tools.'],
    ['An AI hiring tool favours candidates similar to past hires. Which limitation does this show?', ['Bias', 'Hallucination', 'Low accuracy only on dates', 'Licensing'], 'AI can reproduce biases present in its training data.'],
    ['Which TWO actions follow good practice when using AI at work? (Choose two.)', ['Verify AI-generated answers before acting on them', 'Use only AI tools approved by the organisation’s policy', 'Paste passwords into the chatbot for safekeeping', 'Submit AI output as your own original work without review', 'Run AI-suggested scripts on production without testing'], 2, 'Verify accuracy and follow the appropriate-use policy.'],
    ['A company deploys an AI assistant that runs within its own cloud tenant and does not use prompts to train public models. What is this an example of?', ['A private (enterprise) AI tool', 'A public AI tool', 'A hallucination', 'Plagiarism'], 'Private/enterprise AI keeps data within agreed boundaries.'],
    ['A student submits an essay written entirely by an AI tool and claims it as their own. Which policy concern is this?', ['Plagiarism', 'Data retention', 'Chain of custody', 'Change management'], 'Presenting AI output as original work can be plagiarism.'],
  ] }
);
