// Ops Lab · A+ exam prep content: Core 1 (220-1201), domain 3 (hardware). Format as in aplus-c1a.js.
(window.OpsAPlusObj = window.OpsAPlusObj || []).push(
{ id: 'c1-3.1', title: 'Display components and attributes', mins: 13,
  sum: 'The kinds of screen in laptops and monitors, the parts that make them work and the numbers that describe them.',
  sec: [
    ['Panel types', [
      '<b>LCD</b> panels need a backlight. Three kinds: <b>IPS</b> (in-plane switching: best colour and viewing angles; design work), <b>TN</b> (twisted nematic: fastest response and cheapest, poor viewing angles; gaming and budget screens) and <b>VA</b> (vertical alignment: high contrast and deep blacks, between the two).',
      '<b>OLED</b>: each pixel makes its own light, so blacks are perfect and contrast is huge; can suffer burn-in.',
      '<b>Mini-LED</b>: an LCD lit by thousands of tiny LEDs in dimming zones; very bright with deep blacks and no burn-in.',
    ]],
    ['Parts', [
      '<b>Touch screen / digitizer</b>: the layer that senses touch. Picture fine but touch dead? The digitizer.',
      '<b>Inverter</b>: powers the CCFL backlight on older LCDs. A very dim picture you can just see with a torch means the backlight or inverter has failed.',
    ]],
    ['Attributes', [
      '<b>Screen resolution</b>: pixels across by down (1920 × 1080, 2560 × 1440, 3840 × 2160). LCDs look sharpest at their native resolution.',
      '<b>Pixel density</b> (PPI): pixels per inch; higher looks sharper at the same size.',
      '<b>Refresh rate</b> (Hz): how many times a second the image updates; 60 Hz for office work, 120–240 Hz for smooth gaming.',
      '<b>Color gamut</b>: the range of colours a screen can show, e.g. sRGB or the wider DCI-P3; matters for photo and video work.',
    ]],
  ],
  key: [['IPS', 'Best colour and angles'], ['TN', 'Fastest, cheapest, poor angles'], ['VA', 'High contrast'], ['OLED', 'Self-lit pixels; burn-in risk'], ['Mini-LED', 'LCD with many dimming zones'], ['Refresh rate', 'Updates per second (Hz)'], ['Pixel density', 'Pixels per inch'], ['Color gamut', 'Range of colours (sRGB, DCI-P3)']],
  tips: ['Photo editor needs accurate colour and wide angles: IPS with a wide gamut.', 'Competitive gamer wants smooth motion: high refresh rate.', 'Dim but visible with a torch: backlight or inverter.'],
  q: [
    ['A user says their laptop’s touch screen displays perfectly but no longer reacts to touch after a drop. Which part is the MOST likely to need replacing?', ['Digitizer', 'Inverter', 'LCD panel', 'Backlight'], 'The digitizer is the touch-sensing layer. The image is fine, so the panel and backlight are working.'],
    ['A user’s laptop screen is very dark, but when a torch is shone at it the desktop is faintly visible. Which TWO components are the MOST likely causes? (Choose two.)', ['Backlight', 'Inverter', 'Digitizer', 'Video driver', 'Wi-Fi antenna'], 2, 'A faint image visible with a torch means the LCD is drawing the picture but is not lit: the backlight or (on CCFL screens) its inverter has failed.'],
    ['A photographer needs a monitor with accurate colours that look the same from different angles. Which LCD panel type is BEST?', ['IPS', 'TN', 'CRT', 'VA with a low refresh rate'], 'IPS panels have the best colour accuracy and viewing angles.'],
    ['A gamer wants motion to look smoother. Which display attribute matters MOST?', ['Refresh rate', 'Color gamut', 'Pixel density', 'Inverter voltage'], 'A higher refresh rate (120 Hz or more) updates the image more often, so motion is smoother.'],
    ['A video editor needs a screen that can show the wide DCI-P3 range of colours. Which attribute describes this?', ['Color gamut', 'Refresh rate', 'Resolution', 'Response time'], 'Color gamut is the range of colours a display can reproduce.'],
    ['Which display technology makes light in each pixel, with no backlight, giving perfect blacks but a risk of burn-in?', ['OLED', 'Mini-LED', 'IPS LCD', 'TN LCD'], 'OLED pixels emit their own light; Mini-LED and IPS/TN are LCDs with backlights.'],
    ['Two 27-inch monitors are compared: one is 1920 × 1080 and the other 3840 × 2160. Which statement is true?', ['The 3840 × 2160 monitor has a higher pixel density, so text looks sharper', 'Both have the same pixel density', 'The 1920 × 1080 monitor has a higher refresh rate', 'The 3840 × 2160 monitor has a wider color gamut'], 'Same size with more pixels means more pixels per inch.'],
  ] },

{ id: 'c1-3.2', title: 'Cables and connectors', mins: 16,
  sum: 'Network, peripheral, video and drive cables, and the connectors on their ends.',
  sec: [
    ['Network cables', [
      'Twisted pair: <b>Cat 5e</b> (1 Gbps), <b>Cat 6</b> (1 Gbps; 10 Gbps to about 55 m), <b>Cat 6a</b> (10 Gbps to 100 m). Maximum run: <b>100 m</b>.',
      '<b>UTP</b> is unshielded; <b>STP</b> is shielded for electrically noisy places. <b>Plenum</b>-rated jackets are required in air-handling spaces (they give off less toxic smoke).',
      'Wiring standards <b>T568A</b> and <b>T568B</b>: same at both ends = straight-through; A at one end and B at the other = crossover.',
      '<b>Coaxial</b> (RG-6) carries cable TV and cable internet, with <b>F-type</b> screw-on connectors.',
      '<b>Fibre</b>: <b>single-mode</b> (long distances, laser) and <b>multimode</b> (shorter, cheaper). Immune to electrical interference. Connectors: <b>LC</b> (small, push-latch), <b>SC</b> (square, push-pull), <b>ST</b> (round, bayonet twist).',
      '<b>Direct burial</b> cable (often shielded twisted pair) has a waterproof, gel-filled jacket for running underground without conduit.',
    ]],
    ['Peripheral and video', [
      '<b>USB 2.0</b> 480 Mbps · <b>USB 3.x</b> 5–20 Gbps (blue ports on many PCs) · <b>USB-C</b> connector · <b>Thunderbolt</b> 3/4 uses USB-C, up to 40 Gbps, carries video and data.',
      'Video: <b>HDMI</b> (digital video and audio, TVs), <b>DisplayPort</b> (PC monitors, daisy-chaining), <b>DVI</b> (older digital, no audio), <b>VGA</b> (analogue, blue 15-pin DE-15).',
      '<b>Serial</b> (DB9, RS-232) still used for consoles on network gear.',
      '<b>USB-C</b> also carries video (DisplayPort alternate mode) to monitors and docks.',
    ]],
    ['Drives, power and small connectors', [
      '<b>SATA</b> data (7-pin) and SATA power (15-pin); <b>eSATA</b> for external drives; <b>SAS</b> in servers; <b>Molex</b> 4-pin for old drives and fans.',
      '<b>RJ45</b> (8-pin Ethernet) vs <b>RJ11</b> (smaller, 2–4 wires, telephone/DSL).',
      '<b>Punchdown block</b> (110 block) for terminating runs; <b>micro-USB</b>, <b>mini-USB</b>, <b>Lightning</b> on small devices.',
      'Adapters convert between interfaces (e.g. DVI-to-HDMI, USB-to-Ethernet); passive adapters only work where the signal types match.',
    ]],
  ],
  key: [['Cat 6a', '10 Gbps to 100 m'], ['Plenum', 'Fire-rated jacket for air spaces'], ['RG-6 / F-type', 'Coax for cable internet and TV'], ['LC / SC / ST', 'Fibre connectors'], ['DisplayPort', 'PC monitors, daisy-chaining'], ['RJ11', 'Telephone/DSL connector']],
  tips: ['Cable through a drop ceiling used for air return? Plenum.', 'Near motors or welders? STP or fibre.', 'Need audio and video in one cable to a TV? HDMI.'],
  q: [
    ['A technician must run network cable through the space above a drop ceiling that is used for air circulation. Which cable jacket is required?', ['Plenum', 'PVC', 'Riser-rated only', 'Direct burial'], 'Plenum-rated jackets produce less toxic smoke and are required in air-handling spaces by fire codes.'],
    ['A factory floor has heavy electrical machinery causing interference on network links. Which TWO cable types would BEST reduce the problem? (Choose two.)', ['Fibre optic', 'Shielded twisted pair (STP)', 'Unshielded twisted pair (UTP)', 'RJ11 telephone cable', 'USB 2.0'], 2, 'Fibre is immune to electromagnetic interference, and STP’s shielding reduces it.'],
    ['Which connector is used on coaxial cable for a cable modem?', ['F-type', 'RJ45', 'LC', 'DB9'], 'Cable modems use RG-6 coax with screw-on F-type connectors.'],
    ['Which fibre connector is small and uses a push-and-latch design, common in modern switches and SFP modules?', ['LC', 'ST', 'F-type', 'RJ11'], 'LC (Lucent connector) is the small form-factor fibre connector with a latch. ST uses a bayonet twist.'],
    ['A user wants to connect a laptop to a TV and send both video and audio through one cable. Which cable is BEST?', ['HDMI', 'VGA', 'DVI', 'DB9 serial'], 'HDMI carries digital video and audio. VGA is analogue video only and DVI does not normally carry audio.'],
    ['What is the maximum recommended length of a single Cat 6 copper Ethernet run?', ['100 metres', '55 metres', '500 metres', '10 metres'], 'Twisted-pair Ethernet runs are limited to 100 m. Cat 6 reaches 10 Gbps only up to about 55 m.'],
    ['A network technician needs a console connection to an older router. Which connector is MOST likely needed on the adapter cable?', ['DB9 serial', 'HDMI', 'F-type', 'Molex'], 'Many network devices use an RS-232 serial console; older laptops connected with a DB9 serial port or a USB-to-serial adapter.'],
    ['A technician must run Ethernet underground to a garden office without conduit. Which cable should be used?', ['Direct burial shielded twisted pair', 'Plenum-rated UTP', 'RG-6 coax', 'USB 3.0 extension'], 'Direct burial cable has a waterproof jacket designed to be buried.'],
  ] },

{ id: 'c1-3.3', title: 'Installing RAM', mins: 12,
  sum: 'Picking and fitting the right memory: generations, modules, channels and ECC.',
  sec: [
    ['Generations and form factors', [
      '<b>DDR3, DDR4, DDR5</b> are not interchangeable: the notch is in a different place and voltages differ.',
      '<b>DIMM</b> for desktops and servers, <b>SODIMM</b> for laptops and small PCs.',
      'DDR5 puts power management on the module and splits each module into two sub-channels.',
    ]],
    ['Channels and capacity', [
      '<b>Single, dual, triple and quad channel</b>: install matched modules in the slots the motherboard manual names (often colour-coded) to get the extra bandwidth.',
      'Mismatched speeds run at the speed of the slowest module.',
      'A <b>32-bit</b> OS can address only about 4 GB of RAM; use a <b>64-bit</b> OS for more.',
      '<b>Virtual memory</b> (the page file) uses disk space when RAM runs out; heavy paging makes a PC slow.',
    ]],
    ['ECC and installation', [
      '<b>ECC</b> (error-correcting code) RAM detects and fixes single-bit errors; used in servers and workstations, and needs a board and CPU that support it.',
      '<b>Registered/buffered</b> memory is also server memory. Do not mix ECC and non-ECC.',
      'Install: ESD protection, line up the notch, open the clips, press firmly until the clips lock. Confirm the full amount in the BIOS/UEFI and the OS.',
    ]],
  ],
  key: [['SODIMM', 'Laptop memory'], ['DDR4 vs DDR5', 'Different notch; not interchangeable'], ['Dual channel', 'Matched pairs in the right slots'], ['ECC', 'Corrects single-bit errors'], ['Virtual memory', 'Page file on disk'], ['32-bit OS', 'About 4 GB usable']],
  tips: ['RAM installed but not all shown? 32-bit OS, a bad module or wrong slots.', 'Server memory errors corrected silently? That is ECC.'],
  q: [
    ['A technician installs 16 GB of RAM, but Windows reports only about 3.5 GB usable. What is the MOST likely cause?', ['A 32-bit version of Windows is installed', 'The RAM is ECC', 'Dual channel is enabled', 'The page file is too large'], 'A 32-bit OS can only address about 4 GB of memory. Install a 64-bit OS to use more.'],
    ['A workstation motherboard has four slots in two colours. The user installs two matching modules for dual-channel. Where should they go?', ['In the slots the motherboard manual names, usually the same colour', 'In the two slots nearest the CPU, whatever their colour', 'In any two slots; channel mode is automatic', 'One DDR4 and one DDR5 slot'], 'Dual channel needs matched modules in the paired slots the manual specifies, often colour-coded.'],
    ['Which type of memory detects and corrects single-bit errors and is commonly used in servers?', ['ECC', 'SODIMM', 'Virtual memory', 'Cache'], 'Error-correcting code memory fixes single-bit errors and is used where reliability matters.'],
    ['A user tries to install a DDR5 module in a DDR4 motherboard but it will not fit. Why?', ['The notch position differs between generations', 'DDR5 is only for laptops', 'DDR5 needs ECC', 'The BIOS must be updated first'], 'Each DDR generation has the key notch in a different place so it cannot be fitted in the wrong slot.'],
    ['A PC with 8 GB of RAM becomes very slow when many browser tabs are open, and the drive light is constantly on. What is happening?', ['The system is heavily using virtual memory (paging) because RAM is full', 'The ECC memory is correcting errors', 'The memory is running in dual channel', 'The CPU is in power-saving mode'], 'When RAM fills up, Windows pages memory to disk, which is much slower. Adding RAM helps.'],
    ['A technician adds a 3200 MT/s module to a PC that already has a 2666 MT/s module. What will happen?', ['Both modules will run at the slower speed', 'Both will run at the faster speed', 'The PC will not boot', 'Only the faster module will be used'], 'Mixed memory runs at the speed of the slowest module.'],
  ] },

{ id: 'c1-3.4', title: 'Storage devices and RAID', mins: 16,
  sum: 'Hard drives, SSDs and their interfaces, removable storage, and the RAID levels.',
  sec: [
    ['Drives', [
      '<b>Hard drives</b>: spinning platters at <b>5,400, 7,200, 10,000 or 15,000 RPM</b>; faster spin = faster access. Form factors <b>2.5-inch</b> (laptop) and <b>3.5-inch</b> (desktop).',
      '<b>SSDs</b>: no moving parts, much faster, silent, more shock-resistant.',
      'SSD interfaces: <b>SATA</b> (about 600 MB/s max), <b>NVMe</b> over PCIe (several GB/s). Form factors: 2.5-inch, <b>M.2</b> and the older <b>mSATA</b>.',
      'An M.2 slot may support SATA, NVMe or both; the key (<b>B</b>, <b>M</b>, B+M) must match. NVMe drives generally use M key.',
      '<b>SAS</b> (Serial Attached SCSI): enterprise drive interface for servers, faster and more reliable than SATA, supports dual ports. <b>PCIe</b> SSDs plug straight into an expansion slot or M.2 slot.',
    ]],
    ['RAID levels', [
      '<b>RAID 0</b> (striping): fast, no redundancy; one failed drive loses everything. Minimum 2 drives.',
      '<b>RAID 1</b> (mirroring): an exact copy on two drives; survives one failure; half the capacity.',
      '<b>RAID 5</b> (striping with parity): minimum 3 drives; survives one failure; lose one drive\'s worth of capacity.',
      '<b>RAID 6</b> (double parity): minimum 4 drives; survives two failures.',
      '<b>RAID 10</b> (1+0, a stripe of mirrors): minimum 4 drives; fast and redundant; half the capacity.',
      'RAID is not a backup: deletion, corruption and ransomware are copied to every disk.',
    ]],
    ['Removable storage', [
      'USB <b>flash drives</b>, <b>memory cards</b> (SD, microSD), external drives and <b>optical drives</b> (CD, DVD, Blu-ray) for discs.',
    ]],
  ],
  key: [['NVMe', 'SSD over PCIe; fastest'], ['M.2 key', 'Must match the slot (B, M)'], ['RAID 0', 'Speed only; no redundancy'], ['RAID 1', 'Mirror; 2 drives'], ['RAID 5', 'Parity; 3+ drives; 1 failure'], ['RAID 6', 'Double parity; 4+ drives; 2 failures'], ['RAID 10', 'Stripe of mirrors; 4+ drives']],
  tips: ['Usable RAID 5 capacity = (n − 1) × drive size.', 'Most fault tolerance from 4 drives with good speed: RAID 10 (or RAID 6 for two-failure tolerance).', 'RAID is never a backup.'],
  q: [
    ['A video editor wants the fastest possible storage from two drives and does not care about redundancy. Which RAID level fits?', ['RAID 0', 'RAID 1', 'RAID 5', 'RAID 6'], 'RAID 0 stripes across drives for speed but has no redundancy.'],
    ['A small server has three 4 TB drives in RAID 5. What is the usable capacity?', ['8 TB', '12 TB', '4 TB', '6 TB'], 'RAID 5 uses one drive’s worth of space for parity: (3 − 1) × 4 TB = 8 TB.'],
    ['Which RAID level can survive two drive failures at the same time?', ['RAID 6', 'RAID 5', 'RAID 1', 'RAID 0'], 'RAID 6 uses double parity and tolerates two simultaneous failures.'],
    ['A technician buys an NVMe SSD for a laptop, but the laptop does not detect it. The M.2 slot works with the old SATA M.2 drive. What is the MOST likely cause?', ['The M.2 slot supports only SATA, not NVMe', 'The SSD needs a Molex power cable', 'NVMe drives need RAID 1', 'The laptop has a 32-bit OS'], 'Some M.2 slots support SATA only. An NVMe drive will not be detected in a SATA-only slot.'],
    ['Which interface gives an SSD the HIGHEST throughput?', ['NVMe over PCIe', 'SATA III', 'eSATA', 'USB 2.0'], 'NVMe over PCIe reaches several GB/s, far beyond SATA’s roughly 600 MB/s.'],
    ['A company keeps its only copy of important files on a RAID 1 array. Why is this risky?', ['RAID protects against drive failure, not deletion, corruption or ransomware', 'RAID 1 has no redundancy', 'RAID 1 can lose data if one drive fails', 'RAID 1 cannot be used on servers'], 'Mirroring copies everything, including deletions and encryption by ransomware. Backups are still needed.'],
    ['A database server needs good write performance and must survive a drive failure. The administrator has four drives. Which TWO RAID levels provide fault tolerance? (Choose two.)', ['RAID 10', 'RAID 6', 'RAID 0', 'JBOD', 'RAID 0 with a hot spare'], 2, 'RAID 10 and RAID 6 both need at least four drives and tolerate failures. RAID 10 has better write performance.'],
    ['A server vendor quotes hot-swappable enterprise drives that connect through a dedicated controller and are faster and more reliable than SATA. Which interface is this?', ['SAS', 'eSATA', 'mSATA', 'USB 3.0'], 'Serial Attached SCSI is the enterprise drive interface used in servers.'],
  ] },

{ id: 'c1-3.5', title: 'Motherboards, CPUs and add-on cards', mins: 18,
  sum: 'Form factors, slots and headers, firmware settings, CPU features, expansion cards and cooling.',
  sec: [
    ['Boards and slots', [
      'Form factors: <b>ATX</b> (full size), <b>microATX</b> (smaller, fewer slots), <b>mini-ITX</b> (very small, one slot). The case and power supply must match.',
      'Slots and connectors: <b>PCIe</b> (x1, x4, x16 for graphics), legacy <b>PCI</b>, <b>M.2</b>, <b>SATA</b>, 24-pin and 8-pin CPU <b>power</b>, and front-panel, fan and USB <b>headers</b>.',
      'Multisocket boards hold more than one CPU (servers).',
      '<b>CPU socket types</b> must match: Intel uses <b>LGA</b> sockets (pins on the board); AMD used <b>PGA</b> (pins on the CPU, AM4) and now LGA too (AM5). A CPU only fits a board with its socket and a supporting chipset.',
    ]],
    ['BIOS/UEFI settings', [
      '<b>Boot order</b> and boot options, <b>USB</b> port permissions, <b>fan</b> curves and temperature alarms.',
      '<b>Secure Boot</b>: only signed boot loaders run. <b>TPM</b>: a chip that stores keys (BitLocker, Windows 11 needs TPM 2.0).',
      '<b>Supervisor/boot passwords</b>, virtualization support (Intel VT-x / AMD-V), and <b>firmware updates</b> (flashing) to fix bugs or support new CPUs.',
      'An <b>HSM</b> (hardware security module) is a dedicated device that stores and uses encryption keys, usually for servers.',
      'The <b>CMOS battery</b> keeps the clock and settings; when it dies, the date and time reset.',
      'A <b>BIOS password</b> protects the firmware settings; a <b>boot password</b> is needed before the PC starts at all. <b>Temperature monitoring</b> shows CPU and system temperatures and can raise alarms.',
    ]],
    ['CPUs and cooling', [
      'Architectures: <b>x86/x64</b> (Intel, AMD) and <b>ARM</b> (phones, tablets, Apple silicon, some laptops); software must suit the architecture.',
      '<b>Multicore</b>, <b>hyperthreading/SMT</b> (two threads per core) and <b>virtualization support</b> (must be enabled for hypervisors).',
      'Cooling: <b>heat sink</b> with <b>thermal paste</b> or pads, <b>fans</b>, or <b>liquid cooling</b>. Reapply paste whenever the cooler is removed.',
      '<b>Core configurations</b>: number of cores and threads, and on newer CPUs a mix of performance and efficiency cores.',
    ]],
    ['Add-on cards', [
      '<b>Graphics cards</b> (PCIe x16, often need extra power), <b>sound cards</b>, <b>capture cards</b> (video input for streaming), <b>NICs</b> and storage controllers.',
    ]],
  ],
  key: [['mini-ITX', 'Smallest common board; one slot'], ['PCIe x16', 'Graphics card slot'], ['TPM', 'Stores keys; BitLocker; Windows 11'], ['Secure Boot', 'Only signed boot loaders'], ['VT-x / AMD-V', 'Enable for virtual machines'], ['CMOS battery', 'Clock resets when it dies']],
  tips: ['Hypervisor says virtualization not supported? Enable VT-x/AMD-V in UEFI.', 'Clock resets every time the PC is unplugged? Replace the CMOS battery.', 'Overheating after a cooler was refitted? Thermal paste.'],
  q: [
    ['A user is installing a hypervisor, but it reports that hardware virtualization is not available, although the CPU supports it. What should the technician do?', ['Enable virtualization (VT-x/AMD-V) in the UEFI settings', 'Install more RAM', 'Disable Secure Boot', 'Replace the CMOS battery'], 'Hardware virtualization support is often disabled by default in firmware and must be turned on.'],
    ['A PC loses its date and time and shows a CMOS checksum error every time it is unplugged. What is the MOST likely fix?', ['Replace the CMOS battery', 'Flash the BIOS', 'Replace the power supply', 'Enable Secure Boot'], 'The CMOS battery keeps the clock and settings when the PC has no power.'],
    ['A company wants to enable BitLocker with keys protected by hardware. Which component is used?', ['TPM', 'HSM in the graphics card', 'CMOS battery', 'PCIe x1 slot'], 'The Trusted Platform Module stores encryption keys and is used by BitLocker; Windows 11 needs TPM 2.0.'],
    ['After removing and refitting the CPU cooler, a PC shuts down after a few minutes under load. What was MOST likely missed?', ['Applying new thermal paste', 'Updating the chipset driver', 'Enabling hyperthreading', 'Changing the boot order'], 'Old thermal paste should be cleaned off and new paste applied whenever the cooler is removed; poor contact causes overheating.'],
    ['A user wants to build a very small home theatre PC with one expansion slot. Which motherboard form factor fits?', ['mini-ITX', 'ATX', 'Extended ATX', 'microATX'], 'Mini-ITX boards are 17 × 17 cm with a single expansion slot.'],
    ['Which firmware feature prevents unsigned boot loaders, such as some rootkits, from running at start-up?', ['Secure Boot', 'Fast Boot', 'Wake on LAN', 'Hyperthreading'], 'Secure Boot checks digital signatures on boot loaders and blocks unsigned ones.'],
    ['A streamer wants to record video from a games console on a PC. Which add-on card is needed?', ['Capture card', 'Sound card', 'NIC', 'Storage controller'], 'A capture card takes a video input (such as HDMI) and records or streams it on the PC.'],
    ['A user buys an AMD CPU to upgrade a PC whose motherboard has an Intel LGA 1700 socket. What will happen?', ['It will not fit; the CPU must match the motherboard’s socket', 'It will work after a BIOS update', 'It will run at half speed', 'It will work if thermal paste is applied'], 'CPUs must match the board’s socket type and chipset; AMD and Intel sockets are not interchangeable.'],
  ] },

{ id: 'c1-3.6', title: 'Power supplies', mins: 11,
  sum: 'Choosing and fitting the right power supply unit.',
  sec: [
    ['What a PSU does', [
      'Converts mains <b>AC</b> to the <b>DC</b> voltages the PC uses: <b>+3.3 V</b>, <b>+5 V</b> and <b>+12 V</b> (12 V powers the CPU and graphics card).',
      'Input: <b>110–120 V</b> (North America) or <b>220–240 V</b> (Europe and elsewhere). Most PSUs auto-switch; some older ones have a manual switch, which must be set correctly.',
    ]],
    ['Connectors and choices', [
      '<b>20+4-pin</b> (24-pin) motherboard connector (the 4-pin part detaches for older 20-pin boards), <b>4/8-pin</b> CPU power, <b>6/8-pin PCIe</b> (or 12VHPWR) graphics power, <b>SATA</b> and <b>Molex</b> peripheral power.',
      '<b>Wattage</b>: add up components and leave headroom (often 20–30%).',
      '<b>Modular</b> PSUs let you attach only the cables you need (better airflow). <b>Redundant</b> PSUs in servers keep running if one fails; hot-swappable.',
      '<b>Energy efficiency</b> ratings (80 PLUS Bronze, Gold, Platinum) mean less heat and lower bills.',
    ]],
    ['Safety', [
      'Never open a power supply: capacitors hold a dangerous charge even when unplugged. Replace the whole unit.',
    ]],
  ],
  key: [['+12 V', 'CPU and graphics power'], ['24-pin', 'Main motherboard connector'], ['Modular', 'Detachable cables'], ['Redundant', 'Two PSUs; one can fail'], ['110–120 / 220–240 V', 'Input voltages'], ['Never open', 'Capacitors stay charged']],
  tips: ['New graphics card and random shutdowns under load? Underpowered PSU.', 'Server must survive a PSU failure? Redundant PSUs.'],
  q: [
    ['After installing a powerful new graphics card, a PC shuts down whenever a game starts. What is the MOST likely cause?', ['The power supply cannot deliver enough wattage', 'The RAM is not dual channel', 'The CMOS battery is low', 'The monitor cable is loose'], 'High load on a new graphics card can exceed the PSU’s capacity, causing shutdowns.'],
    ['Which voltage rail supplies most of the power to the CPU and graphics card?', ['+12 V', '+3.3 V', '+5 V', '−12 V'], 'Modern CPUs and GPUs draw most of their power from the +12 V rail.'],
    ['A server must keep running if one power supply fails. What should be installed?', ['Redundant power supplies', 'A modular power supply', 'A higher-wattage single PSU', 'A surge suppressor only'], 'Redundant PSUs share the load; if one fails the other keeps the server running.'],
    ['A technician wants a PSU that lets unneeded cables be removed to improve airflow. Which type should be chosen?', ['Modular', 'Redundant', 'Auto-switching', '80 PLUS Bronze'], 'A modular PSU lets you connect only the cables you need.'],
    ['A power supply has failed and the technician considers repairing it inside. What should the technician do instead?', ['Replace the entire power supply', 'Discharge the capacitors with a screwdriver and repair it', 'Replace the fuse inside', 'Open it while it is plugged in to test voltages'], 'Power supplies hold dangerous charges in their capacitors. They are field-replaceable units, not repaired.'],
    ['A PC that worked in the US will not power on in the UK, and the PSU has a manual voltage switch. What should be checked?', ['That the input voltage switch is set to 230 V', 'That the 24-pin connector is reversed', 'That the PSU is modular', 'That the graphics card has 12VHPWR power'], 'Older PSUs with a manual switch must be set to match the local mains voltage (230 V in the UK).'],
  ] },

{ id: 'c1-3.7', title: 'Deploy and configure printers and multifunction devices', mins: 14,
  sum: 'Setting up printers and MFDs, sharing them, configuring their options and keeping them secure.',
  sec: [
    ['Setting up', [
      'Unbox, remove packing tape and locks, place it on a level surface with ventilation, and use the vendor\'s setup instructions.',
      'Install the right <b>driver</b>: <b>PCL</b> (fast, common for office documents) or <b>PostScript</b> (accurate graphics and layouts). Mismatched drivers print garbage.',
      'Update the <b>firmware</b>. Connect by <b>USB</b>, <b>Ethernet</b> or <b>wireless</b> (Wi-Fi, Wi-Fi Direct, Bluetooth).',
      'Configuration settings: <b>duplex</b>, <b>orientation</b>, <b>tray</b> and paper size, <b>quality</b> (DPI).',
    ]],
    ['Sharing', [
      '<b>Shared printer</b> from a PC, or a <b>print server</b> that holds the queue and drivers for many users.',
      'Give network printers a static IP or reservation so clients can always find them.',
    ]],
    ['Security and scanning', [
      '<b>User authentication</b> and <b>badging</b>: the job is released only when the user taps a badge (secure print), so documents do not sit in the tray.',
      '<b>Audit logs</b> record who printed what. Change default admin passwords and disable unused services.',
      'MFD <b>scan services</b>: scan to <b>email</b>, to an <b>SMB</b> network folder, or to <b>cloud</b> storage. Feeders: <b>ADF</b> (automatic document feeder) or <b>flatbed</b>.',
    ]],
  ],
  key: [['PCL', 'Fast, common printer language'], ['PostScript', 'Accurate graphics'], ['Print server', 'Central queue and drivers'], ['Badge release', 'Job prints only when the user is present'], ['Scan to SMB', 'Scans saved to a network folder'], ['ADF', 'Feeds multi-page documents']],
  tips: ['Garbled pages of symbols? Wrong or corrupt driver.', 'Confidential printouts left in the tray? Badge release / secure print.'],
  q: [
    ['Sensitive HR documents are often left in a shared printer’s output tray. Which feature BEST prevents this?', ['Secure print with badge release', 'Duplex printing', 'A larger output tray', 'PostScript driver'], 'Badge or PIN release holds the job until the owner is at the printer.'],
    ['A new network printer prints pages of random symbols for one user while it works for everyone else. What is the MOST likely cause?', ['The wrong or a corrupt print driver on that user’s PC', 'Low toner', 'A failing fuser', 'An incorrect IP address'], 'Garbled output from one PC points to that PC’s driver.'],
    ['An office wants scanned documents to be saved straight to a shared network folder. Which MFD feature should be configured?', ['Scan to SMB (network folder)', 'Scan to fax', 'Duplex scanning', 'Secure print'], 'Scan to SMB saves scans to a Windows file share.'],
    ['An administrator wants one place to manage print queues and drivers for 200 users. What should be set up?', ['A print server', 'Wi-Fi Direct on each printer', 'A USB hub', 'Duplex on every client'], 'A print server centralises queues, drivers and permissions.'],
    ['A graphic design team notices that complex layouts print inaccurately. Which driver type is generally BEST for precise graphics?', ['PostScript', 'PCL', 'Generic text-only', 'XPS from a different vendor'], 'PostScript is device-independent and accurate for complex graphics and layouts.'],
    ['Which TWO steps should be taken to secure a new network MFD? (Choose two.)', ['Change the default administrator password', 'Enable audit logging of print and scan jobs', 'Enable every unused protocol for compatibility', 'Leave the web admin page open to the internet', 'Disable firmware updates'], 2, 'Change default credentials and keep logs. Disable unused services and keep firmware up to date.'],
  ] },

{ id: 'c1-3.8', title: 'Printer maintenance', mins: 16,
  sum: 'Laser, inkjet, thermal and impact printers: their parts, consumables and maintenance.',
  sec: [
    ['Laser printers', [
      'Parts: <b>imaging drum</b>, <b>fuser</b> (heat and pressure), <b>transfer belt/roller</b>, <b>pickup rollers</b>, <b>separation pad</b>, <b>duplexing assembly</b>.',
      'Maintenance: replace toner, apply a <b>maintenance kit</b> (fuser, rollers) at the page count, <b>calibrate</b>, and <b>clean</b> with a toner-rated vacuum (not a normal vacuum).',
    ]],
    ['Inkjet printers', [
      'Parts: <b>ink cartridges</b>, <b>printhead</b>, <b>roller</b>, <b>feeder</b>, <b>duplexing assembly</b>, <b>carriage and belt</b>.',
      'Maintenance: <b>clean the printheads</b> (nozzle cleaning cycle), replace cartridges, <b>calibrate</b> (alignment), clear jams.',
    ]],
    ['Thermal and impact', [
      '<b>Thermal</b> printers (receipts, labels) use a <b>feed assembly</b>, a <b>heating element</b> and special <b>heat-sensitive paper</b>. Maintenance: <b>replace paper</b>, <b>clean the heating element</b> with isopropyl alcohol and <b>remove debris</b> from the feed path.',
      '<b>Impact</b> (dot-matrix) printers strike a <b>ribbon</b> with a <b>print head</b> onto <b>multipart (carbon-copy) paper</b>, often tractor-fed. Maintenance: <b>replace the ribbon</b>, the <b>printhead</b> and the <b>paper</b>.',
    ]],
  ],
  key: [['Fuser', 'Melts toner onto paper'], ['Maintenance kit', 'Fuser and rollers at a set page count'], ['Printhead cleaning', 'Fixes inkjet streaks and gaps'], ['Thermal paper', 'Darkens with heat'], ['Impact', 'Multipart forms, ribbon, tractor feed']],
  tips: ['Toner rubs off the page? Fuser.', 'Need carbon copies of invoices? Impact printer.', 'Receipts fading or going grey? Thermal paper heat or the heating element.'],
  q: [
    ['A laser printer has reached its recommended page count and the user sees a "perform maintenance" message. What should the technician install?', ['A maintenance kit', 'A new ribbon', 'A new printhead', 'Thermal paper'], 'Maintenance kits usually include a fuser and rollers to be replaced at a set page count.'],
    ['A warehouse needs to print invoices with two carbon copies in one pass. Which printer type is required?', ['Impact', 'Laser', 'Inkjet', 'Thermal'], 'Only impact printers strike through multipart (carbon-copy) forms.'],
    ['An inkjet printer’s output has horizontal gaps and missing lines of colour. What should be done FIRST?', ['Run the printhead cleaning cycle', 'Replace the fuser', 'Replace the transfer belt', 'Install a maintenance kit'], 'Clogged nozzles cause gaps; the built-in cleaning cycle usually clears them.'],
    ['Which component of a laser printer uses heat and pressure to bond toner to the paper?', ['Fuser', 'Imaging drum', 'Transfer roller', 'Pickup roller'], 'The fuser melts and presses the toner into the paper fibres.'],
    ['A technician needs to clean spilled toner inside a laser printer. What should be used?', ['A vacuum rated for toner', 'A standard household vacuum', 'Compressed air indoors', 'Water and a cloth'], 'Toner particles are fine enough to pass through normal vacuum filters and can be ignited by the motor; use a toner-rated vacuum.'],
    ['Receipt printers at a café print faint, uneven text. Which TWO actions are MOST appropriate? (Choose two.)', ['Clean the heating element with isopropyl alcohol', 'Check the thermal paper is the correct type and not heat-damaged', 'Replace the ink cartridge', 'Replace the ribbon', 'Install a maintenance kit'], 2, 'Thermal printers have no ink or ribbon. Dirty heating elements or wrong or damaged thermal paper cause faint prints.'],
    ['A label printer’s output has a blank stripe down every label and there is sticky residue in the paper path. What should the technician do?', ['Remove the debris from the feed assembly and clean the heating element', 'Replace the ribbon', 'Install a maintenance kit', 'Replace the toner'], 'Thermal printer maintenance: remove debris, clean the heating element and use the right paper.'],
    ['After replacing an inkjet cartridge, colours print slightly out of line. What should the technician do?', ['Run the printer’s calibration (alignment)', 'Replace the fuser', 'Replace the ribbon', 'Degauss the printhead'], 'Calibration aligns the printheads after cartridges are replaced.'],
  ] }
);
