// Ops Lab · A+ exam prep content: Core 2 (220-1202), domain 1 (operating systems). Format as in aplus-c1a.js.
(window.OpsAPlusObj = window.OpsAPlusObj || []).push(
{ id: 'c2-1.1', title: 'Operating system types and file systems', mins: 13,
  sum: 'Desktop and mobile operating systems, the file systems they use, and life-cycle limits.',
  sec: [
    ['Operating systems', [
      'Workstation: <b>Windows</b>, <b>macOS</b>, <b>Linux</b> (many distributions) and <b>ChromeOS</b> (browser-centred, cloud-managed).',
      'Mobile: <b>iOS</b> and <b>iPadOS</b> (Apple), <b>Android</b> (Google and many manufacturers).',
    ]],
    ['File systems', [
      '<b>NTFS</b>: the Windows standard. Permissions, encryption (EFS), compression, large files and volumes, journaling.',
      '<b>ReFS</b>: Windows resilient file system for servers and Storage Spaces; built to resist corruption.',
      '<b>FAT32</b>: works almost everywhere, but files are limited to <b>4 GB</b>. <b>exFAT</b>: for flash drives and SD cards, large files, cross-platform.',
      '<b>ext4</b> and <b>XFS</b>: Linux file systems. <b>APFS</b>: Apple\'s file system for macOS and iOS (encryption, snapshots).',
    ]],
    ['Life-cycle and compatibility', [
      '<b>End of life (EOL)</b>: no more security updates. Keep EOL systems off the network or replace them.',
      '<b>Update limitations</b>: older phones stop getting OS updates; apps may stop supporting them.',
      'Compatibility between OSs: file system support, file formats and app availability differ.',
    ]],
  ],
  key: [['NTFS', 'Windows; permissions and encryption'], ['FAT32', '4 GB file limit'], ['exFAT', 'Flash drives; large files; cross-platform'], ['ext4 / XFS', 'Linux'], ['APFS', 'macOS and iOS'], ['EOL', 'No more security updates']],
  tips: ['File too large for a USB drive? It is FAT32: reformat as exFAT (or NTFS).', 'Need folder permissions on Windows? NTFS.'],
  q: [
    ['A user cannot copy a 6 GB video file to a USB flash drive that has 32 GB free. What is the MOST likely cause?', ['The drive is formatted FAT32, which limits files to 4 GB', 'The drive is formatted exFAT', 'The file is encrypted with BitLocker', 'The drive is formatted NTFS'], 'FAT32 cannot store files larger than 4 GB. Reformat it as exFAT or NTFS.'],
    ['Which file system should be used on a flash drive that must work with both Windows and macOS and hold files larger than 4 GB?', ['exFAT', 'FAT32', 'ext4', 'ReFS'], 'exFAT is supported by Windows and macOS and has no 4 GB file limit.'],
    ['Which file system is the default for modern macOS and iOS devices?', ['APFS', 'NTFS', 'ext4', 'FAT32'], 'APFS (Apple File System) is used on modern Apple devices.'],
    ['A company still runs several PCs on a Windows version that no longer receives security updates. What is the BEST recommendation?', ['Upgrade or replace them, or isolate them until that can be done', 'Keep using them; antivirus is enough', 'Enable FAT32 on them', 'Move them to the guest Wi-Fi'], 'End-of-life systems get no security patches and should be upgraded, replaced or isolated.'],
    ['Which TWO file systems are commonly used by Linux? (Choose two.)', ['ext4', 'XFS', 'APFS', 'NTFS', 'ReFS'], 2, 'ext4 and XFS are common Linux file systems.'],
    ['A Windows administrator needs to set folder-level permissions and encrypt individual files. Which file system is required?', ['NTFS', 'FAT32', 'exFAT', 'APFS'], 'NTFS supports permissions and EFS encryption.'],
  ] },

{ id: 'c2-1.2', title: 'OS installations and upgrades', mins: 15,
  sum: 'Boot methods, installation types, partitioning and what to check before an upgrade.',
  sec: [
    ['Boot methods', [
      '<b>USB</b> flash drive, <b>optical</b> disc, <b>network boot (PXE)</b>, <b>internal recovery partition</b>, <b>external drive</b>, <b>internet-based</b> install (e.g. macOS Recovery).',
      'Also <b>solid-state/flash drives</b>, <b>external/hot-swappable drives</b>, and <b>multiboot</b> (a boot menu offering more than one OS on the same PC).',
    ]],
    ['Installation types', [
      '<b>Clean install</b>: wipe and install fresh. <b>Upgrade</b> (in-place): keeps apps, settings and files.',
      '<b>Image deployment</b>: copy a prepared standard image to many PCs. <b>Remote network installation</b> over PXE.',
      '<b>Repair installation</b>: reinstalls system files while keeping data. <b>Recovery partition</b>: restores the factory image.',
      '<b>Zero-touch deployment</b> (e.g. Windows Autopilot): the device configures itself from the cloud when the user signs in.',
      '<b>Third-party drivers</b>: if setup cannot see the disk (for example behind a RAID or NVMe controller), load the vendor’s storage driver during installation.',
    ]],
    ['Partitioning', [
      '<b>MBR</b>: older; up to 4 primary partitions and 2 TB disks; used with legacy BIOS.',
      '<b>GPT</b>: modern; up to 128 partitions on Windows, very large disks; needed for UEFI boot and Windows 11.',
      'Format with the right file system (NTFS for Windows); the OS usually creates the system and recovery partitions.',
    ]],
    ['Before you upgrade', [
      '<b>Back up</b> files and settings. Check <b>hardware compatibility</b> (CPU, RAM, TPM 2.0 and Secure Boot for Windows 11), <b>application and driver compatibility</b>.',
      'Know the <b>product life cycle</b> and plan <b>feature updates</b> (twice-yearly or yearly Windows releases).',
    ]],
  ],
  key: [['PXE', 'Boot from the network'], ['Clean install', 'Wipe and start fresh'], ['In-place upgrade', 'Keeps apps and files'], ['Image deployment', 'Same image to many PCs'], ['GPT', 'Modern partitions; UEFI'], ['MBR', '2 TB limit; 4 primary partitions']],
  tips: ['Disk over 2 TB or UEFI boot? GPT.', '200 identical PCs? Image deployment or PXE.', 'Always back up before an upgrade.'],
  q: [
    ['An IT department needs to install the same Windows build with standard apps on 150 new PCs. Which method is MOST efficient?', ['Image deployment', 'Clean install from a DVD on each PC', 'In-place upgrade', 'Repair installation'], 'Deploying a standard image (often over the network) is the fastest way to set up many identical PCs.'],
    ['A technician is preparing a new 4 TB drive as a UEFI boot disk. Which partition style should be used?', ['GPT', 'MBR', 'FAT32', 'Extended'], 'GPT supports disks over 2 TB and is required for UEFI boot.'],
    ['A user wants to move to the next Windows version but keep installed applications and files. Which installation type fits?', ['In-place upgrade', 'Clean install', 'Image deployment', 'Factory recovery'], 'An in-place upgrade keeps apps, settings and files.'],
    ['Which boot method lets a PC with no USB or optical media start the OS installer from a server?', ['PXE network boot', 'Recovery partition', 'Safe mode', 'Fast startup'], 'Preboot Execution Environment (PXE) boots from the network.'],
    ['A PC fails the Windows 11 compatibility check. Which TWO firmware features are MOST likely missing or disabled? (Choose two.)', ['TPM 2.0', 'Secure Boot', 'Wake on LAN', 'Hyperthreading', 'Legacy USB support'], 2, 'Windows 11 requires TPM 2.0 and UEFI with Secure Boot capability.'],
    ['New laptops are shipped directly to remote employees and configure themselves with company settings when the user first signs in. What is this called?', ['Zero-touch deployment', 'Repair installation', 'Clean install', 'Remote Desktop'], 'Zero-touch deployment (e.g. Autopilot) provisions devices from the cloud without IT handling them.'],
    ['What should a technician ALWAYS do before an operating system upgrade?', ['Back up the user’s data', 'Format the drive', 'Disable the firewall', 'Convert the disk to MBR'], 'Upgrades can fail; back up data and settings first.'],
    ['During a Windows installation on a new server, setup shows no disks to install to, although the RAID array is configured. What should the technician do?', ['Load the RAID controller’s third-party driver during setup', 'Convert the disks to MBR', 'Disable Secure Boot', 'Boot from PXE instead'], 'Setup needs the storage controller’s driver to see disks behind some RAID or NVMe controllers.'],
    ['A developer wants both Windows and Linux on one laptop and to choose between them at start-up. What is this called?', ['Multiboot', 'Image deployment', 'Zero-touch deployment', 'Repair installation'], 'A multiboot setup offers a menu of installed operating systems at start-up.'],
  ] },

{ id: 'c2-1.3', title: 'Windows editions and their features', mins: 12,
  sum: 'What separates Home, Pro, Pro for Workstations and Enterprise/Education.',
  sec: [
    ['Editions', [
      '<b>Home</b>: for consumers. No domain join, no Group Policy Editor, no BitLocker (device encryption only on some hardware), can connect out with Remote Desktop but cannot host it.',
      '<b>Pro</b>: adds <b>domain join</b> (Active Directory and Entra ID), <b>gpedit.msc</b>, <b>BitLocker</b>, <b>Remote Desktop host</b> and Hyper-V.',
      '<b>Pro for Workstations</b>: high-end hardware, more CPUs and RAM, ReFS.',
      '<b>Enterprise</b> and <b>Education</b>: volume licensing with extra security and management features.',
      '<b>Windows 10</b> editions: Home, Pro, Pro for Workstations, Enterprise. <b>Windows 11</b> editions: Home, Pro, Enterprise.',
      '<b>N versions</b> (sold in Europe) leave out media apps such as Media Player; install the Media Feature Pack if an app needs them.',
    ]],
    ['Things to remember', [
      'Workgroup: each PC manages its own accounts. Domain: central accounts and policies.',
      'RAM support differs by edition (Home supports up to 128 GB; Pro far more).',
      'Upgrading Home to Pro is done with a product key or Microsoft Store purchase; no reinstall needed.',
      'Windows 11 requirements: 64-bit CPU on the supported list, 4 GB RAM, 64 GB storage, <b>TPM 2.0</b>, <b>UEFI with Secure Boot</b>.',
      'Desktop styles differ: Windows 11 centres the taskbar and redesigns Start and Settings.',
      '<b>Upgrade paths</b>: an <b>in-place upgrade</b> keeps apps and files where the edition and hardware allow it; otherwise a <b>clean install</b>.',
    ]],
  ],
  key: [['Home', 'No domain, no gpedit, no RDP host'], ['Pro', 'Domain, BitLocker, gpedit, RDP host'], ['Enterprise', 'Volume licences; extra security'], ['Workgroup', 'Accounts on each PC'], ['Domain', 'Central accounts and policy'], ['Home to Pro', 'Change the product key']],
  tips: ['Cannot join the domain or remote into the PC? Check for Home edition.'],
  q: [
    ['A user cannot find the option to join their PC to the company domain. Which edition is MOST likely installed?', ['Windows Home', 'Windows Pro', 'Windows Enterprise', 'Windows Education'], 'Windows Home cannot join an Active Directory domain.'],
    ['A small business wants to encrypt laptops with BitLocker and manage them with Group Policy. What is the MINIMUM Windows edition required?', ['Pro', 'Home', 'Home in S mode', 'Any edition with a Microsoft account'], 'BitLocker and the Group Policy Editor are available in Pro and higher editions.'],
    ['A technician needs to connect to a user’s home PC with Remote Desktop, but the connection is refused. The PC runs Windows Home. Why?', ['Windows Home cannot host Remote Desktop sessions', 'Remote Desktop needs port 22', 'Windows Home does not support Wi-Fi', 'Remote Desktop only works on macOS'], 'Windows Home can make outgoing RDP connections but cannot accept incoming ones.'],
    ['A user wants to upgrade from Windows Home to Pro without reinstalling. What should the user do?', ['Enter a Pro product key or buy the upgrade in the Microsoft Store', 'Perform a clean install of Pro', 'Join a domain first', 'Convert the disk to GPT'], 'Changing the product key upgrades the edition in place.'],
    ['Which TWO features are available in Windows Pro but NOT in Windows Home? (Choose two.)', ['Group Policy Editor (gpedit.msc)', 'Joining an Active Directory domain', 'Microsoft Store', 'Windows Defender Firewall', 'Task Manager'], 2, 'Pro adds the Group Policy Editor and domain join (plus BitLocker and the Remote Desktop host).'],
    ['In a workgroup, where are user accounts stored?', ['On each individual computer', 'On a domain controller', 'In Microsoft Entra ID only', 'On the router'], 'In a workgroup each PC keeps its own local accounts; a domain stores them centrally.'],
    ['A European user’s Windows PC cannot play videos in an app that needs Windows media components. Which edition detail is MOST likely the cause?', ['It is an N version without the media features', 'It is Windows Pro for Workstations', 'It has BitLocker enabled', 'It is joined to a workgroup'], 'N editions ship without some media components; the Media Feature Pack adds them.'],
  ] },

{ id: 'c2-1.4', title: 'Windows features and tools', mins: 16,
  sum: 'Task Manager, the MMC snap-ins and the other built-in tools, and which job each one does.',
  sec: [
    ['Task Manager', [
      'Tabs: <b>Processes</b> (end a hung app), <b>Performance</b> (CPU, memory, disk, network graphs), <b>App history</b>, <b>Startup apps</b> (disable programs that slow sign-in), <b>Users</b>, <b>Details</b>, <b>Services</b>.',
    ]],
    ['Microsoft Management Console (MMC) snap-ins', [
      '<b>Event Viewer</b> (eventvwr.msc): system, application and security logs.',
      '<b>Disk Management</b> (diskmgmt.msc): partitions, formatting, drive letters, extend/shrink volumes.',
      '<b>Task Scheduler</b> (taskschd.msc): run programs and scripts on a schedule or trigger.',
      '<b>Device Manager</b> (devmgmt.msc): drivers, disabled or failed devices; roll back a driver.',
      '<b>Certificate Manager</b> (certmgr.msc): user certificates.',
      '<b>Local Users and Groups</b> (lusrmgr.msc): local accounts and group membership (not on Home).',
      '<b>Performance Monitor</b> (perfmon.msc): detailed counters and logs over time.',
      '<b>Group Policy Editor</b> (gpedit.msc): local policy settings (Pro and higher).',
    ]],
    ['Other tools', [
      '<b>System Information</b> (msinfo32.exe): full hardware and software inventory.',
      '<b>Resource Monitor</b> (resmon.exe): live detail on which process uses CPU, disk, network and memory.',
      '<b>System Configuration</b> (msconfig.exe): boot options such as Safe Mode, and selective start-up.',
      '<b>Disk Cleanup</b> (cleanmgr.exe): free space; <b>Disk Defragment</b> (dfrgui.exe): optimise drives (TRIM on SSDs).',
      '<b>Registry Editor</b> (regedit.exe): edit the registry; back it up first.',
    ]],
  ],
  key: [['eventvwr.msc', 'Event Viewer: logs'], ['diskmgmt.msc', 'Disk Management'], ['devmgmt.msc', 'Device Manager: drivers'], ['taskschd.msc', 'Task Scheduler'], ['lusrmgr.msc', 'Local Users and Groups'], ['perfmon.msc', 'Performance Monitor'], ['msconfig', 'Boot into Safe Mode'], ['resmon', 'Live per-process resource use']],
  tips: ['Find out why it crashed last night? Event Viewer.', 'Which process is hammering the disk right now? Resource Monitor.', 'Roll back a bad driver? Device Manager.'],
  q: [
    ['A server rebooted unexpectedly overnight. Which tool should the technician use FIRST to find out why?', ['Event Viewer', 'Disk Cleanup', 'Certificate Manager', 'System Configuration'], 'Event Viewer’s System log records shutdowns, crashes and their causes.'],
    ['After a driver update, a laptop’s Wi-Fi adapter stops working. Which tool lets the technician roll back the driver?', ['Device Manager', 'Task Scheduler', 'Performance Monitor', 'Disk Management'], 'Device Manager can roll back, update, disable or uninstall drivers.'],
    ['A technician needs to shrink a partition to make room for a new one. Which tool should be used?', ['Disk Management', 'Resource Monitor', 'Event Viewer', 'Registry Editor'], 'Disk Management can shrink, extend, create and format volumes.'],
    ['A user’s PC takes a long time to sign in. Which Task Manager tab helps reduce the programs that launch at sign-in?', ['Startup apps', 'Performance', 'Users', 'App history'], 'The Startup apps tab lets you disable programs that start automatically.'],
    ['An administrator wants a cleanup script to run every Friday at 18:00. Which tool should be used?', ['Task Scheduler', 'System Information', 'Certificate Manager', 'Device Manager'], 'Task Scheduler runs programs and scripts on schedules or triggers.'],
    ['Which tool shows, in real time, exactly which process is reading and writing to disk and using network bandwidth?', ['Resource Monitor', 'System Information', 'Disk Cleanup', 'Local Users and Groups'], 'Resource Monitor shows live per-process CPU, memory, disk and network use.'],
    ['A technician wants a PC to start in Safe Mode on the next reboot. Which tool can set this?', ['System Configuration (msconfig)', 'Disk Defragment', 'Certificate Manager', 'Task Manager'], 'msconfig’s Boot tab has a Safe boot option.'],
    ['Which TWO tools are MMC snap-ins? (Choose two.)', ['Event Viewer', 'Local Users and Groups', 'Registry Editor', 'System Information', 'Resource Monitor'], 2, 'Event Viewer (eventvwr.msc) and Local Users and Groups (lusrmgr.msc) are .msc snap-ins; the others are standalone programs.'],
  ] },

{ id: 'c2-1.5', title: 'Windows command-line tools', mins: 17,
  sum: 'The commands you must recognise, what they do and their common switches.',
  sec: [
    ['Files and navigation', [
      '<code>cd</code> change directory · <code>dir</code> list files · <code>md</code> make directory · <code>rmdir</code> remove directory',
      '<code>copy</code> copy files · <code>xcopy</code> copy folders and subfolders · <code>robocopy</code> robust copy: retries, mirroring (<code>/mir</code>), logging; best for big jobs.',
    ]],
    ['Disks', [
      '<code>chkdsk</code> check a volume; <code>/f</code> fixes errors, <code>/r</code> also finds bad sectors.',
      '<code>format</code> format a volume · <code>diskpart</code> partition and manage disks from the command line.',
    ]],
    ['Networking', [
      '<code>ipconfig</code> (<code>/all</code>, <code>/release</code>, <code>/renew</code>, <code>/flushdns</code>) · <code>ping</code> test reachability · <code>tracert</code> show the route hop by hop · <code>pathping</code> route plus loss per hop',
      '<code>nslookup</code> query DNS · <code>netstat</code> show connections and listening ports (<code>-a</code>, <code>-n</code>, <code>-b</code>) · <code>net use</code> map a network drive, e.g. <code>net use S: \\\\server\\share</code>',
    ]],
    ['Information and management', [
      '<code>hostname</code> · <code>whoami</code> current user · <code>winver</code> Windows version · <code>net user</code> manage accounts · <code>[command] /?</code> help',
      '<code>gpupdate /force</code> apply Group Policy now · <code>gpresult /r</code> show which policies applied',
      '<code>sfc /scannow</code> check and repair protected system files · <code>dism /online /cleanup-image /restorehealth</code> repair the component store that sfc uses',
      '<code>shutdown /r /t 0</code> restart now.',
    ]],
  ],
  key: [['ipconfig /flushdns', 'Clear the DNS cache'], ['tracert', 'Route to a host'], ['nslookup', 'Query DNS'], ['netstat', 'Connections and ports'], ['sfc /scannow', 'Repair system files'], ['chkdsk /r', 'Fix errors and bad sectors'], ['gpupdate /force', 'Apply policy now'], ['gpresult /r', 'Show applied policy'], ['robocopy /mir', 'Mirror a folder']],
  tips: ['New policy not applied yet? gpupdate /force, then gpresult /r to confirm.', 'Corrupt system files? sfc /scannow (DISM first if sfc cannot fix them).'],
  q: [
    ['An administrator changed a Group Policy setting and wants a user’s PC to apply it immediately. Which command should be run on the PC?', ['gpupdate /force', 'gpresult /r', 'ipconfig /renew', 'sfc /scannow'], 'gpupdate /force reapplies all Group Policy settings immediately.'],
    ['Which command shows which Group Policy objects were applied to the current user and computer?', ['gpresult /r', 'gpupdate /force', 'netstat -a', 'whoami'], 'gpresult /r displays the resultant set of policy.'],
    ['A user can reach websites by IP but a recently changed site still resolves to its old address. Which command should be run?', ['ipconfig /flushdns', 'chkdsk /f', 'netstat -n', 'diskpart'], 'Flushing the DNS resolver cache removes the stale record.'],
    ['Windows system files appear to be corrupted. Which command checks and repairs protected system files?', ['sfc /scannow', 'chkdsk /r', 'format c:', 'gpupdate'], 'System File Checker verifies and replaces corrupt protected system files.'],
    ['A technician needs to copy a large folder tree to a new server, retrying on errors and keeping an exact mirror. Which command is BEST?', ['robocopy with /mir', 'copy', 'md', 'xcopy without switches'], 'Robocopy is built for large, reliable copies; /mir mirrors the source to the destination.'],
    ['Which command shows every hop between a PC and a remote server?', ['tracert', 'ping', 'hostname', 'nslookup'], 'tracert lists each router (hop) on the path.'],
    ['A technician suspects malware is listening for connections. Which command lists active connections and listening ports?', ['netstat', 'tracert', 'winver', 'net use'], 'netstat shows connections and listening ports; -b shows the owning program (needs admin).'],
    ['Which command maps the network share \\\\fs01\\sales to drive S:?', ['net use S: \\\\fs01\\sales', 'net user S: \\\\fs01\\sales', 'map S: fs01 sales', 'cd S: \\\\fs01\\sales'], 'net use maps a drive letter to a network share.'],
  ] },

{ id: 'c2-1.6', title: 'Configure Windows settings', mins: 14,
  sum: 'Where common settings live in Control Panel and the Settings app.',
  sec: [
    ['Control Panel utilities', [
      '<b>Internet Options</b>: proxy, security zones, cookies (legacy browser settings) · <b>Devices and Printers</b> · <b>Programs and Features</b>: uninstall programs, turn Windows features on or off',
      '<b>Network and Sharing Center</b>: adapters and sharing · <b>System</b> · <b>Windows Defender Firewall</b> · <b>Mail</b> (Outlook profiles) · <b>Sound</b> · <b>User Accounts</b> · <b>Device Manager</b>',
      '<b>Indexing Options</b>: what Search indexes · <b>Administrative Tools</b> (Windows Tools)',
      '<b>File Explorer Options</b>: <b>show hidden files</b>, <b>hide extensions</b> (turn this off so users can spot "invoice.pdf.exe"), general and view options',
      '<b>Power Options</b>: <b>sleep</b> (RAM stays powered), <b>hibernate</b> (RAM saved to disk, power off), power plans, <b>fast startup</b>, <b>USB selective suspend</b>, lid close action',
      '<b>Ease of Access</b> (Accessibility)',
      'More power options: <b>standby</b>, <b>choose what closing the lid does</b>, and the <b>power plans</b> (Balanced, Power saver, High performance).',
    ]],
    ['Settings app', [
      '<b>System</b> (display, sound, notifications, power), <b>Devices</b> / Bluetooth, <b>Network &amp; Internet</b>, <b>Personalization</b>, <b>Apps</b> (default apps, startup), <b>Accounts</b>, <b>Time &amp; Language</b>, <b>Gaming</b>, <b>Privacy &amp; Security</b>, <b>Windows Update</b>.',
    ]],
  ],
  key: [['Hibernate', 'Saves RAM to disk; no power'], ['Sleep', 'Low power; RAM stays on'], ['Fast startup', 'Hybrid shutdown; can hide changes'], ['File Explorer Options', 'Hidden files and extensions'], ['Programs and Features', 'Uninstall; Windows features'], ['Indexing Options', 'Search scope']],
  tips: ['USB device keeps disconnecting on a laptop? USB selective suspend.', 'Driver change not taking effect after "Shut down"? Fast startup; use Restart.'],
  q: [
    ['A user wants to see file extensions so they can spot a file named "invoice.pdf.exe". Where is this setting?', ['File Explorer Options', 'Indexing Options', 'Power Options', 'Internet Options'], 'File Explorer Options (View tab) has "Hide extensions for known file types".'],
    ['A laptop user wants the computer to save open work to disk and use no power when the lid closes for a long trip. Which option should be set?', ['Hibernate', 'Sleep', 'Fast startup', 'Screen saver'], 'Hibernate writes memory to disk and powers off completely.'],
    ['A USB scanner on a laptop keeps disconnecting after a few minutes idle. Which power setting is MOST likely responsible?', ['USB selective suspend', 'Hibernate after', 'Display brightness', 'Fast startup'], 'USB selective suspend turns off idle USB ports to save power.'],
    ['A technician needs to enable the built-in Telnet client feature in Windows. Where is this done?', ['Programs and Features, "Turn Windows features on or off"', 'Device Manager', 'Indexing Options', 'Sound settings'], 'Optional Windows features are enabled from Programs and Features.'],
    ['Users report that Windows Search does not find files on a secondary data folder. Which setting should be changed?', ['Indexing Options', 'File Explorer Options', 'Ease of Access', 'Mail'], 'Indexing Options controls which locations Windows Search indexes.'],
    ['Which TWO statements about sleep and hibernate are correct? (Choose two.)', ['Sleep keeps RAM powered for a quick resume', 'Hibernate saves memory contents to disk and turns off power', 'Hibernate keeps RAM powered', 'Sleep uses no power at all', 'Both modes close all open programs'], 2, 'Sleep keeps RAM powered; hibernate saves memory to disk and powers off.'],
  ] },

{ id: 'c2-1.7', title: 'Configure Windows networking on a client', mins: 15,
  sum: 'Joining domains, sharing, mapped drives, IP settings, VPN, firewall rules and network profiles.',
  sec: [
    ['Joining and sharing', [
      '<b>Domain join</b>: System settings, needs a Pro or higher edition, DNS pointing at the domain controllers, and credentials allowed to join.',
      '<b>Shared resources</b>: share folders and printers; connect with UNC paths like <code>\\\\server\\share</code>.',
      '<b>Mapped drives</b>: give a share a drive letter (File Explorer or <code>net use</code>); can reconnect at sign-in.',
    ]],
    ['IP configuration', [
      '<b>Dynamic</b> (DHCP) by default; <b>static</b> for servers and printers: IP address, subnet mask, default gateway, DNS servers.',
      'Alternate configuration gives a fallback static address when DHCP is not found.',
    ]],
    ['Connections and profiles', [
      'Set up <b>wired</b>, <b>wireless</b>, <b>VPN</b> and <b>WWAN</b> (cellular) connections; <b>proxy</b> settings for web traffic.',
      '<b>Public</b> network profile: discovery and sharing off (use in cafés). <b>Private</b>: trusted home or office networks.',
      '<b>Metered connection</b>: limits background downloads and updates on cellular or capped links.',
      '<b>Windows Defender Firewall</b>: allow an app through, or create inbound/outbound port rules; enable or disable per profile.',
    ]],
  ],
  key: [['UNC path', '\\\\server\\share'], ['Public profile', 'Sharing and discovery off'], ['Metered', 'Limits background data'], ['Alternate config', 'Fallback static IP'], ['Domain join', 'Pro+ and DNS to the DC'], ['Firewall exception', 'Allow an app or port']],
  tips: ['Domain join fails with "domain could not be contacted"? DNS settings.', 'Laptop on hotel Wi-Fi: Public profile.'],
  q: [
    ['A technician tries to join a PC to the domain and gets "An Active Directory domain controller could not be contacted." The PC has internet access. What should be checked FIRST?', ['That the PC’s DNS server points to the domain’s DNS servers', 'That the PC is running Windows Home', 'That the firewall allows port 3389', 'That the PC has a static MAC address'], 'Domain clients find domain controllers through DNS. Public DNS servers cannot locate them.'],
    ['A user connects a laptop to airport Wi-Fi. Which network profile should be selected?', ['Public', 'Private', 'Domain', 'Metered only'], 'The Public profile turns off network discovery and file sharing on untrusted networks.'],
    ['A user’s laptop uses a mobile hotspot with a small data plan, and Windows updates are using it up. What should be configured?', ['Set the connection as metered', 'Set the profile to Private', 'Disable the firewall', 'Enable network discovery'], 'Metered connections limit background downloads, including many updates.'],
    ['A line-of-business app needs to accept inbound connections on TCP 8443 on a workstation. What should the technician configure?', ['An inbound rule in Windows Defender Firewall for TCP 8443', 'A proxy server', 'A metered connection', 'A new DNS suffix'], 'Create an inbound firewall rule for the port (or allow the app).'],
    ['Users should have the H: drive connect to \\\\fs01\\home automatically each time they sign in. What should be set up?', ['A mapped network drive that reconnects at sign-in', 'A metered connection', 'An alternate IP configuration', 'A VPN'], 'Mapped drives can be set to reconnect at sign-in (or deployed by login script or Group Policy).'],
    ['A network printer needs an address that never changes. The technician sets it manually. Which TWO settings besides the IP address are needed for it to reach other subnets? (Choose two.)', ['Subnet mask', 'Default gateway', 'Proxy server', 'Metered connection', 'Workgroup name'], 2, 'A static configuration needs an IP address, subnet mask and default gateway (plus DNS if names are used).'],
  ] },

{ id: 'c2-1.8', title: 'macOS features and tools', mins: 13,
  sum: 'Installing apps, settings, built-in features and the macOS tools a technician uses.',
  sec: [
    ['Apps', [
      'Install from the <b>App Store</b>, or from downloaded <b>.dmg</b> (disk image: drag the app to Applications), <b>.pkg</b> (installer package) or <b>.app</b> files.',
      'Uninstall by dragging the app to the Trash (or the vendor\'s uninstaller). <b>Apple ID</b> is needed for the App Store; companies may restrict it with MDM.',
    ]],
    ['Best practices', [
      '<b>Time Machine</b> backups to an external or network drive; <b>updates and patches</b> (including Rapid Security Responses); antivirus as policy requires.',
    ]],
    ['Settings and features', [
      'System Settings: <b>Displays</b>, <b>Network</b>, <b>Printers &amp; Scanners</b>, <b>Privacy &amp; Security</b>, <b>Accessibility</b>, <b>Time Machine</b>.',
      '<b>Mission Control</b> and <b>multiple desktops</b> (Spaces) · <b>Keychain</b>: stores passwords and certificates · <b>Spotlight</b>: search · <b>iCloud</b>: sync and storage',
      '<b>Gestures</b> on the trackpad · <b>Finder</b>: the file manager · <b>Dock</b> · <b>Remote Disc</b>: use another computer\'s optical drive',
      '<b>System folders</b>: <code>/Applications</code> (apps), <code>/Users</code> (home folders), <code>/Library</code> (shared settings and support files), <code>/System</code> (the OS itself, protected) and <code>/Users/<i>name</i>/Library</code> (one user’s settings).',
      '<b>iCloud</b> also covers <b>iMessage</b>, <b>FaceTime</b> and <b>iCloud Drive</b>. <b>Continuity</b> hands work between Apple devices: Handoff, the universal clipboard and taking iPhone calls on the Mac.',
    ]],
    ['Tools', [
      '<b>Disk Utility</b>: format, partition, First Aid repairs · <b>FileVault</b>: full-disk encryption · <b>Terminal</b>: command line · <b>Force Quit</b> (Cmd+Option+Esc) for frozen apps.',
    ]],
  ],
  key: [['.dmg', 'Disk image; drag to Applications'], ['.pkg', 'Installer package'], ['Time Machine', 'Built-in backup'], ['Keychain', 'Password and certificate store'], ['FileVault', 'Full-disk encryption'], ['Force Quit', 'Cmd+Option+Esc'], ['Disk Utility', 'First Aid and partitioning']],
  tips: ['Mac version of BitLocker? FileVault.', 'Mac version of Task Manager\'s End task? Force Quit (or Activity Monitor).'],
  q: [
    ['A Mac user’s application has frozen and will not respond. What should the user do?', ['Use Force Quit (Cmd+Option+Esc)', 'Open Disk Utility', 'Turn on FileVault', 'Run Time Machine'], 'Force Quit closes unresponsive apps on macOS.'],
    ['A company requires full-disk encryption on all Macs. Which built-in feature should be enabled?', ['FileVault', 'Keychain', 'Spotlight', 'Remote Disc'], 'FileVault encrypts the whole startup disk.'],
    ['Which macOS feature provides built-in, scheduled backups to an external drive?', ['Time Machine', 'iCloud Keychain', 'Mission Control', 'Boot Camp'], 'Time Machine backs up automatically to an external or network drive.'],
    ['A user downloads a .dmg file for a new app. What is the usual next step?', ['Open it and drag the app into the Applications folder', 'Run it in Terminal with sudo', 'Rename it to .exe', 'Copy it to the Dock'], 'A .dmg is a disk image; most apps are installed by dragging them into Applications.'],
    ['A Mac’s external drive shows errors. Which tool can check and repair it?', ['Disk Utility First Aid', 'Mission Control', 'Spotlight', 'Finder Tags'], 'Disk Utility’s First Aid checks and repairs disks.'],
    ['Where does macOS store saved website passwords and certificates?', ['Keychain', 'Finder', 'Dock', 'Time Machine'], 'Keychain securely stores passwords, keys and certificates.'],
    ['On a Mac, where are applications installed for all users by default?', ['/Applications', '/System', '/Users/Library', '/Library/Logs'], '/Applications holds installed apps; /System is the protected OS.'],
    ['A Mac user copies text on their iPhone and pastes it straight into a document on their Mac. Which feature is this?', ['Continuity (universal clipboard)', 'Time Machine', 'FileVault', 'Mission Control'], 'Continuity features such as Handoff and the universal clipboard link Apple devices signed in to the same Apple ID.'],
  ] },

{ id: 'c2-1.9', title: 'Linux client and desktop', mins: 16,
  sum: 'The Linux commands, configuration files and system parts on the A+ exam.',
  sec: [
    ['Commands', [
      'Files: <code>ls</code> <code>pwd</code> <code>mv</code> <code>cp</code> <code>rm</code> <code>chmod</code> (permissions) <code>chown</code> (owner) <code>grep</code> (search text) <code>find</code> (search files)',
      'File systems: <code>fsck</code> (check and repair) <code>mount</code> (attach a file system)',
      'Admin: <code>su</code> (switch user, e.g. to root) <code>sudo</code> (run one command as root)',
      'Packages: <code>apt</code> (Debian/Ubuntu) <code>dnf</code> (Fedora/Red Hat)',
      'Network: <code>ip</code> (addresses and routes) <code>ping</code> <code>curl</code> (fetch URLs) <code>dig</code> (DNS) <code>traceroute</code>',
      'Information: <code>man</code> (manual) <code>cat</code> <code>top</code> (live processes) <code>ps</code> (process list) <code>du</code> (folder sizes) <code>df</code> (free disk space)',
      'Editor: <code>nano</code>.',
    ]],
    ['Permissions in one line', [
      '<code>chmod 755 script.sh</code>: owner read/write/execute (7), group and others read/execute (5). r = 4, w = 2, x = 1.',
    ]],
    ['Files and components', [
      '<code>/etc/passwd</code> accounts · <code>/etc/shadow</code> password hashes · <code>/etc/hosts</code> local name lookups · <code>/etc/fstab</code> file systems mounted at boot · <code>/etc/resolv.conf</code> DNS servers',
      '<b>Kernel</b> (core of the OS) · <b>boot loader</b> (GRUB) · <b>systemd</b> (starts and manages services: <code>systemctl</code>) · <b>root</b> (the superuser; avoid signing in as root).',
    ]],
  ],
  key: [['sudo', 'Run a command as root'], ['chmod / chown', 'Permissions / owner'], ['apt / dnf', 'Package managers'], ['df / du', 'Free space / folder sizes'], ['/etc/fstab', 'Mounts at boot'], ['/etc/resolv.conf', 'DNS servers'], ['/etc/shadow', 'Password hashes']],
  tips: ['Disk full: df to see which file system, du to find the big folder.', 'Script "permission denied"? chmod +x.'],
  q: [
    ['A Linux user gets "Permission denied" when running ./backup.sh. Which command makes the script executable?', ['chmod +x backup.sh', 'chown root backup.sh', 'grep backup.sh', 'mount backup.sh'], 'chmod +x adds execute permission.'],
    ['Which command installs a package on Ubuntu?', ['sudo apt install package', 'sudo dnf install package', 'sudo chmod install package', 'sudo mount package'], 'Ubuntu (Debian-based) uses apt. dnf is for Fedora and Red Hat.'],
    ['Which file lists the file systems that are mounted automatically at boot?', ['/etc/fstab', '/etc/hosts', '/etc/passwd', '/etc/resolv.conf'], '/etc/fstab defines file systems to mount at boot.'],
    ['A Linux workstation cannot resolve names. Which file shows the DNS servers it is using?', ['/etc/resolv.conf', '/etc/fstab', '/etc/shadow', '/etc/passwd'], '/etc/resolv.conf lists nameservers.'],
    ['A disk is full on a Linux server. Which TWO commands help find the cause? (Choose two.)', ['df', 'du', 'pwd', 'chown', 'ip'], 2, 'df shows free space per file system; du shows how much space folders use.'],
    ['Which command shows a live, updating list of the processes using the most CPU?', ['top', 'cat', 'pwd', 'man'], 'top displays running processes and their resource use in real time.'],
    ['Where are Linux user password hashes stored?', ['/etc/shadow', '/etc/passwd', '/etc/hosts', '/etc/fstab'], '/etc/shadow holds password hashes and is readable only by root.'],
  ] },

{ id: 'c2-1.10', title: 'Install applications to meet requirements', mins: 12,
  sum: 'Checking hardware and OS requirements, how software is delivered, and the impact of installing it.',
  sec: [
    ['System requirements', [
      '<b>CPU</b> (32-bit or 64-bit, ARM or x64), <b>RAM</b>, <b>storage</b>, and <b>graphics</b>: dedicated vs integrated GPU, and <b>VRAM</b> for design and video tools.',
      '<b>External hardware tokens</b> (licence dongles) for some professional software.',
      'A <b>64-bit OS</b> runs 32-bit and 64-bit apps; a <b>32-bit OS</b> cannot run 64-bit apps.',
    ]],
    ['Distribution methods', [
      '<b>Physical media</b> vs <b>downloadable</b> installers; <b>ISO</b> files can be mounted as a virtual drive.',
      '<b>App stores</b>, <b>image deployment</b>, and centrally managed installs (MDM, Intune, Group Policy).',
    ]],
    ['Impact considerations', [
      'On the <b>device</b> (performance, conflicts, security), the <b>network</b> (bandwidth, ports), <b>operations</b> (support, training) and the <b>business</b> (licensing, cost, compliance).',
      'Only install from trusted sources and check licence terms before installing.',
    ]],
  ],
  key: [['64-bit OS', 'Runs 32- and 64-bit apps'], ['32-bit OS', 'Cannot run 64-bit apps'], ['VRAM', 'Graphics memory for design/video'], ['ISO', 'Disc image; mount it'], ['Hardware token', 'Licence dongle'], ['Impact', 'Device, network, operations, business']],
  tips: ['64-bit installer fails on an old PC? Check whether the OS is 32-bit.'],
  q: [
    ['A user cannot install a 64-bit application. The PC has 8 GB of RAM and plenty of disk space. What is the MOST likely cause?', ['The operating system is 32-bit', 'The PC has an SSD', 'The PC has integrated graphics', 'The app needs an ISO file'], 'A 32-bit operating system cannot run 64-bit applications.'],
    ['A video editing application requires 8 GB of dedicated video memory. Which component must the technician check?', ['The graphics card’s VRAM', 'The system’s page file', 'The CPU cache', 'The hard drive’s RPM'], 'Dedicated VRAM is on the graphics card; integrated graphics share system RAM.'],
    ['A vendor supplies software as an ISO file. How can it be installed without burning a disc?', ['Mount the ISO as a virtual drive and run the installer', 'Rename the ISO to EXE', 'Extract it with chkdsk', 'Copy it to the Startup folder'], 'Windows and macOS can mount ISO images as virtual drives.'],
    ['Before deploying a large new application to all 500 users, which TWO impacts should be assessed? (Choose two.)', ['The bandwidth the deployment and the app will use on the network', 'Licensing cost and compliance for the business', 'The colour of the app’s icon', 'The users’ desktop wallpaper', 'The brand of each user’s mouse'], 2, 'Consider impacts on devices, the network, operations and the business (licensing, cost).'],
    ['An engineering application will only run when a USB licence dongle is plugged in. What is this an example of?', ['An external hardware token requirement', 'A 32-bit limitation', 'Image deployment', 'An app store install'], 'Some software uses hardware tokens (dongles) to enforce licensing.'],
    ['Which installation source is generally the SAFEST for end users?', ['The official app store or the vendor’s own website', 'A file-sharing site', 'An email attachment from an unknown sender', 'A pop-up advert offering a free version'], 'Trusted sources reduce the risk of malware bundled with installers.'],
  ] },

{ id: 'c2-1.11', title: 'Install and configure cloud-based productivity tools', mins: 12,
  sum: 'Cloud email, storage sync, collaboration tools, identity sync and licence assignment.',
  sec: [
    ['The tools', [
      '<b>Email systems</b> in the cloud (e.g. Microsoft 365, Google Workspace): set up accounts on desktop and mobile clients.',
      '<b>Storage</b> with <b>sync and folder settings</b>: choose which folders sync, files on demand (download only when opened), and known-folder backup of Desktop and Documents.',
      '<b>Collaboration tools</b>: spreadsheets, word processing and presentations with co-authoring, <b>videoconferencing</b> and <b>instant messaging</b>.',
    ]],
    ['Identity and licences', [
      '<b>Identity synchronization</b>: on-premises Active Directory accounts are synced to the cloud directory so users have one sign-in (often with single sign-on).',
      '<b>Licensing assignment</b>: users need a licence assigned in the admin portal before apps and mailboxes work; assign by group to save time; remove licences when people leave.',
    ]],
  ],
  key: [['Files on demand', 'Download only when opened'], ['Selective sync', 'Choose which folders sync'], ['Identity sync', 'On-prem accounts copied to the cloud'], ['Licence assignment', 'Needed before apps work'], ['Co-authoring', 'Edit a document together'], ['Known-folder backup', 'Desktop/Documents to cloud']],
  tips: ['New starter cannot open the web apps or mailbox? Check the licence is assigned.', 'Laptop disk filling with synced files? Files on demand or selective sync.'],
  q: [
    ['A new employee can sign in to the company’s cloud portal but has no mailbox and cannot open the office apps. What should the administrator check FIRST?', ['That a licence has been assigned to the user', 'That the user’s PC has a static IP', 'That the user has a local admin account', 'That BitLocker is enabled'], 'Cloud apps and mailboxes are provisioned when a licence is assigned.'],
    ['A laptop with a small SSD is filling up with files synced from the company’s cloud storage. Which setting helps MOST?', ['Files on demand (or selective sync of only needed folders)', 'Disable antivirus', 'Increase the page file', 'Enable hibernation'], 'Files on demand keeps placeholders locally and downloads files only when opened.'],
    ['A company wants staff to use the same username and password for on-premises PCs and cloud apps. What should be configured?', ['Identity synchronization between Active Directory and the cloud directory', 'A separate cloud account for each user with a different password', 'A metered connection', 'Local accounts on every PC'], 'Identity sync copies on-premises accounts to the cloud for one sign-in.'],
    ['Three colleagues need to edit the same budget spreadsheet at the same time. Which cloud feature supports this?', ['Real-time co-authoring', 'Selective sync', 'Licence assignment', 'Files on demand'], 'Cloud office suites let multiple people edit a document at once.'],
    ['An employee leaves the company. Which TWO actions should IT take in the cloud admin portal? (Choose two.)', ['Block sign-in or disable the account', 'Remove or reassign the user’s licence', 'Increase the user’s storage quota', 'Add the user to more groups', 'Share the user’s password with the team'], 2, 'Disable the account to stop access, then reclaim the licence (after handling data per policy).'],
    ['A company wants users’ Desktop and Documents folders backed up to cloud storage automatically. Which feature does this?', ['Known-folder backup (folder redirection to cloud storage)', 'Videoconferencing', 'Instant messaging', 'Licence assignment'], 'Known-folder move/backup syncs Desktop, Documents and Pictures to cloud storage.'],
  ] }
);
