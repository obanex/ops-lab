// Ops Lab · A+ exam prep content: Core 1 (220-1201), domains 4 and 5. Format as in aplus-c1a.js.
(window.OpsAPlusObj = window.OpsAPlusObj || []).push(
// ── 4.0 Virtualization and cloud computing ──────────────────────────────────
{ id: 'c1-4.1', title: 'Virtualization concepts', mins: 14,
  sum: 'Virtual machines, hypervisors, containers and desktop virtualization: what they are and why we use them.',
  sec: [
    ['Why virtualize', [
      '<b>Sandbox</b>: test software or open suspicious files without risking the real system.',
      '<b>Test and development</b>: spin up and throw away environments quickly; snapshots let you roll back.',
      '<b>Legacy software and OSs</b>: keep an old application running on the old OS it needs.',
      '<b>Cross-platform</b>: run Linux on a Windows laptop, or Windows on a Mac.',
    ]],
    ['Hypervisors and containers', [
      '<b>Type 1 (bare metal)</b>: runs directly on the hardware, e.g. VMware ESXi, Microsoft Hyper-V, KVM. Used in data centres.',
      '<b>Type 2 (hosted)</b>: runs as an application on a normal OS, e.g. VirtualBox, VMware Workstation. Used on desktops.',
      '<b>Containers</b> (e.g. Docker) share the host OS kernel and package just the app and its libraries: lighter and faster to start than VMs, but less isolated.',
      '<b>VDI</b> (virtual desktop infrastructure): users\' desktops run as VMs on servers and are reached over the network, on-premises or in the cloud.',
    ]],
    ['Requirements and security', [
      'The host needs enough <b>CPU cores</b>, <b>RAM</b> (the host\'s plus each VM\'s), <b>storage</b> and <b>network</b> bandwidth, and CPU virtualization support enabled in UEFI.',
      'Each VM needs its own patching, antivirus and licences. Watch for <b>VM sprawl</b> (forgotten VMs) and <b>VM escape</b> (malware breaking out to the host).',
      'Virtual switches connect VMs to each other and to the physical network.',
    ]],
  ],
  key: [['Type 1', 'Bare metal; data centres'], ['Type 2', 'Runs on a host OS; desktops'], ['Container', 'Shares the host kernel; lightweight'], ['Snapshot', 'Point to roll a VM back to'], ['VDI', 'Desktops hosted as VMs'], ['VM escape', 'Breaking out of a VM to the host']],
  tips: ['"Runs directly on the hardware" = Type 1.', 'Same app, many copies, fast start, same OS kernel = containers.', 'Each VM still needs patches and a licence.'],
  q: [
    ['A data centre wants a hypervisor that runs directly on the server hardware without a host operating system. Which type should it use?', ['Type 1', 'Type 2', 'Container engine', 'Emulator'], 'Type 1 (bare-metal) hypervisors run directly on hardware, e.g. ESXi, Hyper-V and KVM.'],
    ['A developer runs VirtualBox on a Windows laptop to test a Linux build. What type of hypervisor is this?', ['Type 2', 'Type 1', 'VDI', 'SDN'], 'VirtualBox runs as an application on a host OS, which makes it a Type 2 (hosted) hypervisor.'],
    ['A security analyst wants to open a suspicious email attachment without risking the workstation. What should be used?', ['A virtual machine sandbox', 'A RAID array', 'A KVM switch', 'A port replicator'], 'A VM sandbox isolates the file; the VM can be rolled back with a snapshot afterwards.'],
    ['Which statement BEST describes containers compared with virtual machines?', ['Containers share the host OS kernel and start faster, but are less isolated', 'Containers each include a full guest operating system', 'Containers need a Type 1 hypervisor', 'Containers can only run on ARM CPUs'], 'Containers package an app and its libraries and share the host kernel, so they are lighter but less isolated than VMs.'],
    ['A company must keep running an accounting application that only works on an old, unsupported OS. What is the BEST approach?', ['Run the old OS in an isolated virtual machine', 'Install the old OS on every desktop', 'Run it in a container on the current OS', 'Convert the app to run on a smartphone'], 'Virtualizing the legacy OS keeps the app working while limiting exposure; isolate the VM on the network.'],
    ['Before installing updates on a test VM, an administrator wants a quick way to return to the current state if something breaks. What should be taken?', ['A snapshot', 'A container image', 'A full disk wipe', 'A DHCP reservation'], 'A snapshot captures the VM’s state so it can be rolled back.'],
    ['A host with 16 GB of RAM runs three VMs with 6 GB each, and everything is very slow. What is the MOST likely cause?', ['The VMs and host need more RAM than the host has', 'The hypervisor is Type 1', 'Secure Boot is enabled', 'The VMs use virtual switches'], 'Three 6 GB VMs need 18 GB before the host’s own needs. The host is overcommitted and paging heavily.'],
    ['Employees log in from thin clients to Windows desktops that actually run as VMs in the data centre. What is this called?', ['Virtual desktop infrastructure (VDI)', 'Infrastructure as a service', 'Software-defined networking', 'A Type 2 hypervisor'], 'VDI hosts user desktops as VMs on servers and delivers them over the network.'],
  ] },

{ id: 'c1-4.2', title: 'Cloud computing concepts', mins: 14,
  sum: 'Cloud service models, deployment models and the features that make the cloud useful.',
  sec: [
    ['Service models', [
      '<b>IaaS</b> (infrastructure): you rent virtual machines, storage and networks; you manage the OS and everything above it.',
      '<b>PaaS</b> (platform): the provider runs the OS and runtime; you deploy your code and data.',
      '<b>SaaS</b> (software): finished applications used over the internet (webmail, Microsoft 365, CRM); the provider manages everything.',
    ]],
    ['Deployment models', [
      '<b>Public</b>: shared provider infrastructure (AWS, Azure, Google Cloud). <b>Private</b>: used by one organisation only.',
      '<b>Hybrid</b>: a mix of public and private (or on-premises) working together. <b>Community</b>: shared by organisations with common needs, e.g. several hospitals.',
    ]],
    ['Characteristics', [
      '<b>Shared resources</b> and <b>multitenancy</b>: many customers on the same hardware, kept apart logically.',
      '<b>Metered utilization</b>: pay for what you use. <b>Rapid elasticity</b>: scale up and down quickly with demand.',
      '<b>High availability</b>: redundancy across zones and regions. <b>File synchronization</b>: files sync across devices.',
      'Cloud-hosted desktops: <b>VDI in the cloud</b> (Desktop as a Service).',
    ]],
  ],
  key: [['IaaS', 'Rent VMs and storage; you run the OS'], ['PaaS', 'Deploy code; provider runs the platform'], ['SaaS', 'Use the finished application'], ['Hybrid', 'Public plus private/on-premises'], ['Community', 'Shared by similar organisations'], ['Rapid elasticity', 'Scale quickly with demand']],
  tips: ['Who patches the OS? IaaS: you. PaaS and SaaS: the provider.', 'Holiday traffic spike handled automatically = rapid elasticity.'],
  q: [
    ['A company wants to rent virtual servers and manage the operating systems itself, without buying hardware. Which service model is this?', ['IaaS', 'PaaS', 'SaaS', 'DaaS for printers'], 'With IaaS the provider supplies VMs, storage and networks; the customer manages the OS and up.'],
    ['Developers want to upload their web application code without managing servers, OS patches or the runtime. Which model fits?', ['PaaS', 'IaaS', 'SaaS', 'On-premises'], 'PaaS provides the OS and runtime; developers just deploy code and data.'],
    ['A small business uses a web-based email and office suite and manages nothing but user accounts. Which model is this?', ['SaaS', 'IaaS', 'PaaS', 'Private cloud'], 'Software as a service delivers finished applications; the provider handles everything underneath.'],
    ['Several hospitals share a cloud built to meet the same healthcare regulations. Which deployment model is this?', ['Community', 'Public', 'Hybrid', 'Private'], 'A community cloud is shared by organisations with common requirements.'],
    ['An online shop’s cloud servers automatically add capacity during a holiday sale and remove it afterwards. Which characteristic is this?', ['Rapid elasticity', 'Multitenancy', 'File synchronization', 'High latency'], 'Rapid elasticity lets resources scale up and down quickly with demand.'],
    ['A company keeps sensitive customer data on its own servers but runs its website on a public cloud, with the two connected. Which model is this?', ['Hybrid', 'Community', 'Private', 'Public'], 'Hybrid clouds combine private or on-premises resources with a public cloud.'],
    ['A company is billed each month only for the compute hours and storage it actually used. Which cloud characteristic does this describe?', ['Metered utilization', 'High availability', 'Rapid elasticity', 'Shared resources'], 'Metered (measured) service charges for actual usage.'],
    ['Which TWO responsibilities stay with the customer when using IaaS? (Choose two.)', ['Patching the guest operating system', 'Configuring the application and its data', 'Replacing failed physical disks', 'Physical security of the data centre', 'Power and cooling'], 2, 'In IaaS the provider handles the physical layer; the customer manages the OS, applications and data.'],
  ] },

// ── 5.0 Hardware and network troubleshooting ────────────────────────────────
{ id: 'c1-5.1', title: 'The troubleshooting methodology', mins: 12,
  sum: 'The seven-step method CompTIA expects, in order, with what each step means in practice.',
  sec: [
    ['The seven steps', [
      '<b>1. Identify the problem</b>: gather information from the user, identify user changes, and if needed back up data before making changes. Duplicate the problem if you can; question the user; check logs.',
      '<b>2. Establish a theory of probable cause</b> (question the obvious). If needed, research knowledge bases and the internet.',
      '<b>3. Test the theory to determine the cause</b>. If confirmed, plan the next steps. If not, establish a new theory or escalate.',
      '<b>4. Establish a plan of action</b> to resolve the problem and implement the solution, referring to vendor instructions.',
      '<b>5. Verify full system functionality</b> and, if applicable, implement preventive measures.',
      '<b>6. Document</b> findings, actions and outcomes.',
    ]],
    ['Habits that come with it', [
      'Always consider corporate policies, procedures and the impact before making changes.',
      'Change one thing at a time so you know what fixed it.',
      'Document throughout (the exam treats documentation as the final step, but good technicians take notes all along).',
    ]],
  ],
  key: [['Step 1', 'Identify the problem (and back up)'], ['Step 2', 'Theory of probable cause'], ['Step 3', 'Test the theory'], ['Step 4', 'Plan of action and implement'], ['Step 5', 'Verify, and prevent'], ['Step 6', 'Document']],
  tips: ['Backups happen in step 1, before changes.', 'Theory not confirmed? New theory or escalate.', 'Verify before you document.'],
  q: [
    ['A technician has confirmed that a failed network cable caused a user’s problem. According to the troubleshooting methodology, what should the technician do NEXT?', ['Establish a plan of action to resolve the problem and implement the solution', 'Document findings, actions and outcomes', 'Question the user about recent changes', 'Research the issue online'], 'After the theory is tested and confirmed, the next step is to plan and implement the fix.'],
    ['A technician’s theory about a failing hard drive is tested and turns out to be wrong. What should the technician do?', ['Establish a new theory or escalate', 'Document the findings and close the ticket', 'Replace the hard drive anyway', 'Verify full system functionality'], 'If the theory is not confirmed, establish a new theory or escalate.'],
    ['A user reports their PC is slow. Before making any changes, which step BEST protects the user?', ['Back up the user’s data', 'Reimage the PC', 'Update the BIOS', 'Close the ticket'], 'Backing up data before changes is part of identifying the problem in step 1.'],
    ['A technician replaced a faulty power supply and the PC now boots. What should the technician do BEFORE documenting the work?', ['Verify full system functionality and implement preventive measures if applicable', 'Establish a theory of probable cause', 'Question the user about recent changes', 'Escalate the ticket'], 'Step 5, verifying functionality, comes before step 6, documentation.'],
    ['Which TWO actions are part of identifying the problem? (Choose two.)', ['Question the user about what happened', 'Identify any recent changes to the system', 'Implement the solution', 'Document the outcome', 'Verify full system functionality'], 2, 'Identifying the problem includes gathering information, questioning the user and finding recent changes.'],
    ['What is the FINAL step of the CompTIA troubleshooting methodology?', ['Document findings, actions and outcomes', 'Verify full system functionality', 'Test the theory to determine the cause', 'Establish a plan of action'], 'The last step is to document findings, actions and outcomes.'],
  ] },

{ id: 'c1-5.2', title: 'Troubleshoot motherboards, RAM, CPU and power', mins: 15,
  sum: 'Matching symptoms to causes for the core components of a PC.',
  sec: [
    ['Symptoms and usual causes', [
      '<b>No power, no fans</b>: outlet, power cable, PSU switch, front-panel connector, failed PSU.',
      '<b>POST beep codes</b> or diagnostic LEDs: look the code up for that board; often RAM or graphics card not seated.',
      '<b>Black screen</b> with fans running: RAM, graphics card or monitor cable/input; reseat components.',
      '<b>Blue screen / proprietary crash screens</b> (Windows stop errors, macOS kernel panic): drivers, RAM, overheating; test memory.',
      '<b>Intermittent shutdowns</b> and <b>overheating</b>: dust, failed fans, dried thermal paste, blocked vents.',
      '<b>Sluggish performance</b>: thermal throttling, not enough RAM, failing drive.',
    ]],
    ['Physical clues', [
      '<b>Burning smell</b>: power down immediately; often a failing PSU or component.',
      '<b>Swollen or leaking capacitors</b> on the motherboard: replace the board.',
      '<b>Grinding noise</b>: a failing fan or hard drive bearing.',
      '<b>Inaccurate system date/time</b> after power loss: CMOS battery.',
      '<b>Application crashes</b> in many programs at random: often RAM; run a memory diagnostic.',
    ]],
  ],
  key: [['Beep codes', 'POST errors; look up for the board'], ['Swollen capacitors', 'Replace motherboard'], ['Wrong date/time', 'CMOS battery'], ['Random crashes', 'Test RAM'], ['Shuts down when hot', 'Cooling: dust, fans, paste'], ['Burning smell', 'Power off now']],
  tips: ['Random errors in many apps? Memory test first.', 'Fine for 10 minutes, then shuts off? Heat.', 'Beeps and no picture? Reseat RAM.'],
  q: [
    ['A PC powers on, the fans spin, but there is no video and the speaker gives a repeating beep pattern. What should the technician check FIRST?', ['That the RAM is properly seated', 'That the hard drive has an OS', 'That the network cable is connected', 'That the keyboard is plugged in'], 'POST beep codes with no video commonly point to memory not seated or failed; reseat RAM first.'],
    ['A desktop shuts down after about 15 minutes of heavy use, and the case is very hot. Which is the MOST likely cause?', ['Inadequate cooling, such as dust build-up or a failed fan', 'A failing CMOS battery', 'An incorrect boot order', 'A corrupt user profile'], 'Shutdowns after a period of load with heat point to overheating protection.'],
    ['While inspecting a motherboard, a technician notices several capacitors with bulging tops. What should be done?', ['Replace the motherboard', 'Update the BIOS', 'Reseat the RAM', 'Replace the CMOS battery'], 'Swollen or leaking capacitors are a hardware failure; the board should be replaced.'],
    ['Users report that various programs crash at random and the PC sometimes shows a stop error mentioning memory. What should the technician do FIRST?', ['Run a memory diagnostic', 'Replace the power supply', 'Reinstall every application', 'Replace the monitor'], 'Random crashes across many programs and memory-related stop errors suggest faulty RAM.'],
    ['A technician smells burning from a PC under test. What should the technician do FIRST?', ['Power the PC off and disconnect it', 'Run a hardware diagnostic', 'Open the case while it is running to find the source', 'Update the drivers'], 'A burning smell is a safety issue: remove power immediately before investigating.'],
    ['Each morning a PC shows the wrong date and time and the BIOS settings are back to defaults. Which TWO actions are appropriate? (Choose two.)', ['Replace the CMOS battery', 'Reconfigure the BIOS settings and set the time', 'Replace the power supply', 'Reinstall the operating system', 'Replace the RAM'], 2, 'A failed CMOS battery loses settings and time when power is removed; replace it and reconfigure.'],
  ] },

{ id: 'c1-5.3', title: 'Troubleshoot drives and RAID arrays', mins: 13,
  sum: 'Recognising failing drives and broken arrays, and what to do about them.',
  sec: [
    ['Drive symptoms', [
      '<b>Clicking</b> or <b>grinding</b>: mechanical failure of a hard drive. Back up immediately.',
      '<b>Bootable device not found</b>: wrong boot order, failed drive, disconnected cable or damaged boot sector.',
      '<b>Data loss or corruption</b>, <b>extended read/write times</b> and <b>low IOPS</b>: a failing drive, a nearly full drive or a bad cable.',
      '<b>SMART failure</b> warnings: the drive\'s self-monitoring predicts failure; replace it soon.',
      '<b>Missing drives in the OS</b>: unpartitioned or not initialised (check Disk Management), a cable, or a controller setting.',
      '<b>LED status indicators</b> on drives and servers show activity, failure (often amber) and rebuild.',
    ]],
    ['RAID problems', [
      '<b>Degraded array</b>: one drive has failed in a redundant array; replace it promptly and let it rebuild.',
      '<b>RAID failure</b>: more drives failed than the level tolerates, or a controller failure; restore from backup.',
      'Use the RAID controller utility (or OS tools) to check status; keep spares and up-to-date firmware.',
    ]],
  ],
  key: [['Clicking', 'Mechanical failure; back up now'], ['SMART', 'Drive self-monitoring warning'], ['Bootable device not found', 'Boot order, cable or drive'], ['Degraded', 'Redundant array lost a drive'], ['Amber LED', 'Often a failed drive'], ['Not in File Explorer', 'Check Disk Management']],
  tips: ['Any sign of a failing drive: back up first.', 'New drive not visible? Initialise and partition it in Disk Management.'],
  q: [
    ['A user’s laptop hard drive is making a clicking noise and files take a long time to open. What should the technician do FIRST?', ['Back up the user’s data immediately', 'Defragment the drive', 'Run a full chkdsk repair', 'Update the BIOS'], 'Clicking indicates imminent mechanical failure. Back up data before anything else.'],
    ['A server’s RAID 5 array reports a "degraded" status and one drive shows an amber LED. What does this mean?', ['One drive has failed and the array is running without redundancy', 'The array has lost all data', 'The array is rebuilding normally', 'The controller needs a new battery'], 'A degraded redundant array has lost a drive; replace it promptly before a second failure.'],
    ['After installing a new second hard drive, it does not appear in File Explorer. What should the technician check?', ['Disk Management, to initialise and partition the drive', 'The DNS settings', 'The printer driver', 'The CMOS battery'], 'New drives must be initialised, partitioned and formatted before they appear in File Explorer.'],
    ['A PC displays "Bootable device not found" after a technician added a USB drive. What should be checked FIRST?', ['The boot order in the BIOS/UEFI', 'The RAM speed', 'The graphics driver', 'The network cable'], 'The firmware may be trying to boot from the USB drive; check the boot order.'],
    ['A monitoring tool reports a SMART predictive-failure warning on a workstation drive. What is the BEST response?', ['Back up the data and replace the drive', 'Ignore it until the drive fails', 'Format the drive', 'Disable SMART in the BIOS'], 'SMART warnings predict failure. Back up and plan a replacement.'],
    ['A RAID 1 array failed completely after both drives were damaged by a power surge. How should the data be recovered?', ['Restore from backup', 'Rebuild the array from one drive', 'Run chkdsk on each drive', 'Convert the array to RAID 0'], 'When more drives fail than the RAID level tolerates, the array is lost; restore from backup.'],
  ] },

{ id: 'c1-5.4', title: 'Troubleshoot video, projectors and displays', mins: 12,
  sum: 'No picture, a bad picture or no sound: displays and projectors.',
  sec: [
    ['No picture', [
      '<b>Incorrect data source</b>: the monitor or projector is set to the wrong input. Check the input button first.',
      '<b>Physical cabling</b>: loose, damaged or wrong cable (or the cable plugged into the motherboard output instead of the graphics card).',
      '<b>Burned-out bulb</b> on a projector; <b>intermittent projector shutdown</b> often means overheating (blocked vents, dirty filter).',
    ]],
    ['Bad picture', [
      '<b>Fuzzy image</b>: not at the native resolution; on projectors, focus. <b>Dim image</b>: brightness, power settings, backlight or old bulb.',
      '<b>Flashing or flickering</b>: loose cable, refresh rate or failing backlight.',
      '<b>Dead pixels</b>: always black; <b>stuck pixels</b> always one colour. <b>Burn-in</b>: a permanent ghost image (OLED, plasma).',
      '<b>Incorrect colour display</b>: a loose or damaged cable (missing a colour), colour profile or settings.',
    ]],
    ['No sound', [
      '<b>Audio issues</b> over HDMI or DisplayPort: check the default playback device in the OS and the display\'s volume.',
    ]],
  ],
  key: [['No picture', 'Check input source and cable first'], ['Fuzzy', 'Use native resolution'], ['Dead pixel', 'Always off'], ['Burn-in', 'Permanent ghost image'], ['Projector shuts off', 'Overheating; clean the filter'], ['No HDMI audio', 'Default playback device']],
  tips: ['Everything blank? Power, input source, cable, in that order.', 'Text blurry on a new monitor? Native resolution.'],
  q: [
    ['A projector powers on but shows "No signal" when a laptop is connected. What should the technician check FIRST?', ['The projector’s input source setting', 'The projector bulb', 'The laptop’s RAM', 'The laptop’s Wi-Fi adapter'], 'An incorrect input source is the most common cause of "No signal". Then check the cable and the laptop’s display output.'],
    ['Text on a new LCD monitor looks fuzzy. What is the MOST likely fix?', ['Set the display to its native resolution', 'Replace the graphics card', 'Increase the refresh rate to the maximum', 'Degauss the monitor'], 'LCDs look sharpest at their native resolution; other resolutions are scaled and look blurry.'],
    ['A conference-room projector turns itself off after 20 minutes, and its vents feel very hot. What should be done?', ['Clean or replace the air filter and make sure the vents are clear', 'Replace the HDMI cable', 'Change the input source', 'Install a new driver on the laptop'], 'Intermittent projector shutdowns often come from overheating: dirty filters or blocked vents.'],
    ['A monitor shows everything with a strong pink tint and no green. What is the MOST likely cause?', ['A loose or damaged video cable', 'A dead pixel', 'A failing CMOS battery', 'The wrong screen resolution'], 'Missing colours usually indicate a loose or damaged cable or connector.'],
    ['A user’s OLED display shows a faint image of the taskbar even when watching full-screen video. What is this?', ['Burn-in', 'Dead pixels', 'Incorrect data source', 'Refresh rate mismatch'], 'Burn-in leaves a permanent ghost of static images on OLED and plasma screens.'],
    ['A laptop connected to a TV over HDMI shows video but sound still comes from the laptop speakers. What should be changed?', ['Set the TV as the default playback device in the OS', 'Replace the HDMI cable with VGA', 'Update the BIOS', 'Change the TV’s input source'], 'Video is working, so the input and cable are fine. Choose the TV as the audio output device.'],
  ] },

{ id: 'c1-5.5', title: 'Troubleshoot mobile device hardware', mins: 12,
  sum: 'Batteries, screens, charging, connectivity, liquid and heat on phones, tablets and laptops.',
  sec: [
    ['Power and battery', [
      '<b>Poor battery health</b>: capacity well below new; replace the battery. Check for apps draining power.',
      '<b>Swollen battery</b>: screen lifting or case bulging; stop using it, power off, replace and recycle.',
      '<b>Improper charging</b>: try another cable and charger, clean lint from the port, check for damage.',
      '<b>Overheating</b>: heavy apps, cases blocking heat, direct sun, or a failing battery.',
    ]],
    ['Screens and input', [
      '<b>Broken screen</b>: replace the display/digitizer assembly.',
      '<b>Digitizer issues</b>: touches register in the wrong place or not at all; recalibrate if offered, otherwise replace.',
      '<b>Cursor drift</b> / <b>touch calibration</b> problems on laptops: clean the touchpad, update drivers, recalibrate.',
    ]],
    ['Ports, radios and liquid', [
      '<b>Physically damaged ports</b>: bent pins or loose sockets; often a board or port replacement.',
      '<b>Poor or no connectivity</b>: airplane mode, antennas, the band in use, or a failed radio after a repair.',
      '<b>Liquid damage</b>: power off immediately, do not charge; check liquid contact indicators; professional cleaning or replacement.',
    ]],
  ],
  key: [['Swollen battery', 'Stop using; replace; recycle'], ['Charging issues', 'Cable, charger, port lint'], ['Digitizer', 'Touch in the wrong place'], ['Liquid', 'Power off, do not charge'], ['Liquid indicator', 'Shows if water got in'], ['Cursor drift', 'Clean, driver, calibrate']],
  tips: ['Phone charges only at certain angles? Clean the port or replace it.', 'Screen lifting off the frame? Swollen battery.'],
  q: [
    ['A user’s phone screen has begun to lift away from the frame on one side. What is the MOST likely cause and correct action?', ['A swollen battery; stop using the phone and have the battery replaced', 'A loose screen; glue it back down', 'A software bug; install updates', 'A bad charger; buy a new cable'], 'A screen pushed out from the frame is a classic sign of a swollen lithium-ion battery, which is a fire risk.'],
    ['A tablet only charges when the cable is held at a certain angle. What should the technician try FIRST?', ['Inspect and clean lint from the charging port, then try another cable', 'Replace the battery', 'Factory-reset the tablet', 'Replace the screen'], 'Lint in the port or a worn cable is the most common cause of intermittent charging.'],
    ['A user dropped a phone in water and it still works. What should the user do?', ['Power it off and do not charge it until it has been checked', 'Charge it immediately to test the battery', 'Use a hair dryer on high heat', 'Keep using it to dry it out'], 'Power off to prevent short circuits; do not charge it until it has been dried and checked.'],
    ['Touches on a phone register about a centimetre below where the user taps. Which component is MOST likely faulty?', ['Digitizer', 'Battery', 'Wi-Fi antenna', 'Charging port'], 'The digitizer senses touch position. Misplaced touches point to a calibration or digitizer fault.'],
    ['A laptop’s mouse pointer moves on its own across the screen. Which TWO actions should be tried? (Choose two.)', ['Clean the touchpad and check for anything resting on it', 'Update or reinstall the touchpad driver', 'Replace the battery', 'Change the screen resolution', 'Reset the router'], 2, 'Cursor drift often comes from dirt, moisture or a resting palm on the touchpad, or from a driver problem.'],
    ['A phone gets very hot and the battery drains quickly even when the user is not using it. What should be checked FIRST?', ['Which apps are using the most battery and running in the background', 'The screen protector', 'The phone’s IMEI', 'The SIM card PIN'], 'Background apps (or malware) consuming CPU cause heat and fast drain; check battery usage by app.'],
  ] },

{ id: 'c1-5.6', title: 'Troubleshoot printers', mins: 15,
  sum: 'Print-quality faults, paper handling and queue problems, and which part causes each.',
  sec: [
    ['Print quality', [
      '<b>Lines down the page</b> (laser): a scratched imaging drum or dirty corona/transfer roller. (Inkjet: clogged nozzles.)',
      '<b>Toner not fused</b> (rubs off): failing <b>fuser</b>.',
      '<b>Faded print</b>: low toner, economy mode, or low density setting.',
      '<b>Speckling</b>: loose toner in the printer or a dirty drum; clean it.',
      '<b>Double/echo images (ghosting)</b>: drum not cleaning properly, or a failing fuser or transfer part.',
      '<b>Garbled print</b>: wrong or corrupt driver. <b>Incorrect colour settings</b>: calibrate or check driver colour options.',
    ]],
    ['Paper handling', [
      '<b>Paper jams</b>: wrong paper type or weight, damp paper, worn rollers or foreign objects.',
      '<b>Paper not feeding</b> and <b>multipage misfeed</b>: worn <b>pickup rollers</b> or <b>separation pad</b>; fan the paper.',
      '<b>Incorrect paper size</b>, <b>incorrect page orientation</b> and <b>finishing issues</b> (staple jams, hole punch) are often settings in the driver or tray.',
      '<b>Grinding noise</b>: a damaged gear or a foreign object.',
    ]],
    ['The queue', [
      '<b>Multiple prints pending in queue</b> and nothing printing: clear the queue and restart the <b>Print Spooler</b> service.',
    ]],
  ],
  key: [['Toner smears off', 'Fuser'], ['Vertical lines', 'Drum or rollers (laser)'], ['Ghosting', 'Drum cleaning, fuser or transfer'], ['Garbled', 'Driver'], ['Several sheets at once', 'Separation pad'], ['Jobs stuck', 'Restart Print Spooler']],
  tips: ['Ghost images repeat down the page at the circumference of the drum.', 'Stuck queue: stop spooler, clear files, start spooler.'],
  q: [
    ['Printed pages from a laser printer smudge and the toner wipes off easily. Which component is MOST likely failing?', ['Fuser', 'Pickup roller', 'Separation pad', 'Print spooler'], 'The fuser bonds toner to paper with heat and pressure; when it fails toner is not fused.'],
    ['Several jobs are stuck in the print queue and new jobs will not print. What should the technician do?', ['Restart the Print Spooler service after clearing the queue', 'Replace the fuser', 'Reinstall Windows', 'Replace the pickup rollers'], 'A stuck queue is usually fixed by clearing jobs and restarting the Print Spooler service.'],
    ['A laser printer prints a faint copy of the previous image further down each page. What is this called?', ['Ghosting', 'Speckling', 'Garbled print', 'Misfeeding'], 'Ghost (echo) images are caused by a drum not cleaning properly or by fuser/transfer problems.'],
    ['A printer keeps pulling several sheets at once. Which part should be replaced?', ['Separation pad', 'Fuser', 'Imaging drum', 'Transfer belt'], 'The separation pad lets only one sheet through at a time; when worn, multiple sheets feed.'],
    ['Every page from a laser printer has the same vertical black line in the same place. What is the MOST likely cause?', ['A scratch on the imaging drum', 'A corrupt print driver', 'Low toner', 'A stuck print queue'], 'A repeated vertical line usually comes from a scratch or debris on the drum.'],
    ['A user’s printout is a page of random characters, while others print fine. What should the technician check?', ['The print driver on the user’s computer', 'The toner cartridge', 'The fuser temperature', 'The paper type'], 'Garbled output from one computer points to that computer’s driver.'],
    ['A printer makes a grinding noise and jams on every job since a user cleared a jam last week. What is the MOST likely cause?', ['A foreign object or damaged gear inside the printer', 'Low toner', 'An incorrect paper size setting', 'A full print queue'], 'Grinding after a jam was cleared suggests a torn piece of paper, object or a broken gear.'],
  ] },

{ id: 'c1-5.7', title: 'Troubleshoot wired and wireless networks', mins: 15,
  sum: 'Slow, unreliable or missing network connections: likely causes and checks.',
  sec: [
    ['Symptoms', [
      '<b>Intermittent wireless</b> and <b>slow speeds</b>: weak signal, interference, channel overlap, too many clients, distance.',
      '<b>Limited connectivity</b>: connected to the network but no internet; often an APIPA address (no DHCP) or gateway/DNS problem.',
      '<b>Jitter</b> (variation in delay) and <b>poor VoIP quality</b>: congestion, no QoS, Wi-Fi interference.',
      '<b>High latency</b>: congestion, long paths, satellite links.',
      '<b>Port flapping</b>: a switch port goes up and down repeatedly; bad cable, faulty NIC or switch port, duplex mismatch.',
      '<b>External interference</b>: microwaves, cordless phones, Bluetooth, neighbouring networks, metal and concrete walls.',
    ]],
    ['Checks and tools', [
      'Start at the physical layer: link lights, cable, cable tester; then IP settings (<code>ipconfig</code>), then <code>ping</code> the gateway, an internet IP and a name.',
      'Wi-Fi: Wi-Fi analyzer for channels and signal; move the AP, change channel or band, add APs.',
    ]],
  ],
  key: [['Limited connectivity', 'Check DHCP/APIPA, gateway, DNS'], ['Jitter', 'Uneven delay; hurts VoIP'], ['Port flapping', 'Port up/down; cable or NIC'], ['Interference', 'Change channel or band'], ['Latency', 'Delay; satellite and congestion'], ['First checks', 'Cable, link light, IP config']],
  tips: ['Ping gateway works, internet IP fails: router/ISP. Internet IP works, names fail: DNS.', 'VoIP choppy only when others download? QoS.'],
  q: [
    ['Users say VoIP calls sound choppy, especially when large downloads are running. What should the technician configure?', ['Quality of service (QoS) to prioritise voice traffic', 'A static IP for each phone', 'A different DNS server', 'WPS on the router'], 'Choppy VoIP under load is caused by congestion and jitter; QoS prioritises voice packets.'],
    ['A switch log shows a port repeatedly going up and down. What is this called, and what is a likely cause?', ['Port flapping; a bad cable or faulty NIC', 'Jitter; too many VoIP calls', 'Latency; a satellite link', 'APIPA; no DHCP server'], 'Port flapping is a link repeatedly changing state, often from a damaged cable, NIC or port.'],
    ['A laptop can ping its default gateway but not 8.8.8.8. Where is the problem MOST likely located?', ['Between the router and the internet (router WAN or ISP)', 'The laptop’s NIC', 'The DNS server only', 'The laptop’s cable'], 'Reaching the gateway proves the local network works; failing to reach the internet points beyond the router.'],
    ['Wi-Fi in one office corner is slow and drops often. A Wi-Fi analyzer shows five neighbouring networks on the same 2.4 GHz channel. What should be done?', ['Change to a less crowded channel or use the 5 GHz band', 'Increase the DHCP lease time', 'Disable WPA3', 'Replace the patch panel'], 'Co-channel interference slows Wi-Fi; pick a clear channel (1, 6 or 11) or move to 5 GHz.'],
    ['A user’s PC shows "No internet access" and has the address 169.254.30.2. Which TWO things should the technician check? (Choose two.)', ['The network cable or wireless connection', 'Whether the DHCP server is reachable and working', 'The printer driver', 'The DNS MX record', 'The screen resolution'], 2, 'An APIPA address means no DHCP reply: check the physical connection and the DHCP server.'],
    ['Which term describes variation in the delay of packets, which makes video calls stutter?', ['Jitter', 'Latency', 'Bandwidth', 'Port flapping'], 'Jitter is variation in delay. Latency is the delay itself.'],
  ] }
);
