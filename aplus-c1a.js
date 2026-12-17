// Ops Lab · A+ exam prep content: Core 1 (220-1201), domains 1 and 2.
// One entry per exam objective: a short lesson (sec, key, tips) and its practice questions (q).
// Question format: [question, options, explanation, nCorrect]. The first nCorrect options are the right
// answers (default 1); options are shuffled when shown. All questions are original, written for Ops Lab.
(window.OpsAPlusObj = window.OpsAPlusObj || []).push(
// ── 1.0 Mobile devices ──────────────────────────────────────────────────────
{ id: 'c1-1.1', title: 'Laptop and mobile hardware: monitor and replace parts', mins: 14,
  sum: 'Which laptop parts fail, how to spot it early, and how to replace them without making things worse.',
  sec: [
    ['What you replace most', [
      '<b>Battery</b>: health drops with charge cycles. A swollen battery is a fire risk: stop using the device, do not puncture it, and recycle it properly.',
      '<b>Keyboard and keys</b>: sticky or dead keys usually mean a keyboard swap; many laptops need the palm rest removed first.',
      '<b>RAM</b>: laptops use <b>SODIMM</b> modules; many thin models have RAM soldered to the board, so check before you promise an upgrade.',
      '<b>Storage</b>: 2.5-inch SATA drives or <b>M.2</b> SSDs. Migrating means cloning the old drive (or a fresh install plus data restore).',
      '<b>Wireless cards</b>: usually M.2 cards with antenna leads that run up into the display lid. Reconnect the antennas or the signal will be weak.',
    ]],
    ['The display assembly', [
      'Laptop screens are <b>LCD</b> (needs a backlight) or <b>OLED</b> (each pixel makes its own light, deeper blacks, can burn in).',
      'The <b>digitizer</b> is the touch layer. A screen that shows a picture but ignores touch points to the digitizer, not the panel.',
      'Older LCDs with CCFL backlights used an <b>inverter</b>; a dark but visible image (seen with a torch) suggests backlight or inverter failure.',
      'The lid also holds the <b>Wi-Fi antennas</b>, the <b>webcam</b> and the <b>microphone</b>.',
    ]],
    ['Privacy and security hardware', [
      '<b>Biometrics</b>: fingerprint readers and IR cameras for face sign-in.',
      '<b>NFC</b>: short-range (a few centimetres) for tap-to-pay and badge readers.',
      'Physical <b>webcam shutters</b> and microphone mute switches protect privacy without software.',
    ]],
    ['Doing the work safely', [
      'Use the manufacturer\'s service manual, power off, unplug and disconnect the battery first.',
      'Use ESD protection, keep screws organised (different lengths for different holes), and take photos as you go.',
      'Use plastic spudgers for clips and ribbon connectors; flip up the latch before pulling a ribbon cable.',
    ]],
  ],
  key: [['SODIMM', 'Small RAM module used in laptops'], ['M.2', 'Small card slot used for SSDs and Wi-Fi cards'], ['Digitizer', 'The touch-sensing layer of a touch screen'], ['Inverter', 'Powers a CCFL backlight on older LCDs'], ['OLED', 'Self-lit pixels; no backlight; can burn in'], ['Swollen battery', 'Stop, do not puncture, dispose of as hazardous waste']],
  tips: ['Touch not working but the picture is fine? Think digitizer.', 'Weak Wi-Fi after a screen or lid repair? Think antenna cables not reconnected.', 'Soldered RAM cannot be upgraded: say so before ordering parts.'],
  q: [
    ['A user says their laptop’s touch screen displays perfectly but no longer reacts to touch after a drop. Which part is the MOST likely to need replacing?', ['Digitizer', 'Inverter', 'LCD panel', 'Backlight'], 'The digitizer is the touch-sensing layer. The image is fine, so the panel and backlight are working.'],
    ['After replacing a laptop’s display assembly, the technician notices the Wi-Fi signal is much weaker than before. What should the technician check FIRST?', ['The antenna leads in the display lid are reconnected to the wireless card', 'The wireless card driver is up to date', 'The router is set to 2.4 GHz', 'The laptop battery is fully charged'], 'Laptop Wi-Fi antennas run through the lid. A display swap often leaves the antenna leads disconnected or pinched.'],
    ['A laptop’s case has started to bulge near the touchpad and the touchpad no longer clicks. What should the technician do?', ['Stop using the device, remove power safely and replace the swollen battery', 'Update the touchpad driver', 'Press the case back into shape and continue', 'Run a battery calibration'], 'A bulging case near the touchpad usually means a swollen lithium-ion battery: a fire risk. Do not puncture it; replace and recycle it.'],
    ['Which memory form factor would a technician MOST likely install in a laptop?', ['SODIMM', 'DIMM', 'RIMM', 'SIMM'], 'Laptops use small-outline DIMMs (SODIMMs). Full-size DIMMs are for desktops.'],
    ['A user’s laptop screen is very dark, but when a torch is shone at it the desktop is faintly visible. Which TWO components are the MOST likely causes? (Choose two.)', ['Backlight', 'Inverter', 'Digitizer', 'Video driver', 'Wi-Fi antenna'], 2, 'A faint image visible with a torch means the LCD is drawing the picture but is not lit: the backlight or (on CCFL screens) its inverter has failed.'],
    ['A technician is upgrading a thin-and-light laptop from 8 GB to 16 GB of RAM but cannot find any memory slots. What is the MOST likely reason?', ['The RAM is soldered to the motherboard', 'The laptop uses DIMM slots under the keyboard', 'The BIOS hides the slots until enabled', 'The memory is on the wireless card'], 'Many thin laptops have soldered RAM that cannot be upgraded. Check the specifications before promising an upgrade.'],
  ] },

{ id: 'c1-1.2', title: 'Mobile accessories and ports', mins: 12,
  sum: 'Connecting phones, tablets and laptops to the things people use with them.',
  sec: [
    ['Ports you will meet', [
      '<b>USB-C</b>: reversible connector used for charging (USB Power Delivery), data, video (DisplayPort alt mode) and Thunderbolt on many laptops.',
      '<b>Lightning</b>: Apple\'s older proprietary connector, replaced by USB-C on newer iPhones.',
      '<b>Micro-USB</b> and <b>Mini-USB</b>: older, smaller USB connectors on cheaper or older devices.',
      'Wireless connections: <b>Bluetooth</b> (personal area network), <b>NFC</b> (very short range) and Wi-Fi.',
    ]],
    ['Accessories', [
      '<b>Touch pens / styluses</b>, <b>headsets</b>, <b>speakers</b> and <b>webcams</b> connect by USB or Bluetooth.',
      '<b>Docking station</b>: gives a laptop extra ports, monitors, network and power through one connection; often adds things the laptop lacks.',
      '<b>Port replicator</b>: simpler and cheaper, it copies the laptop\'s existing ports to one place.',
      '<b>Trackpads and drawing pads</b> (graphics tablets) for precise input.',
    ]],
    ['Bluetooth pairing, step by step', [
      'Turn Bluetooth on and put the accessory in pairing (discoverable) mode.',
      'Select the device on the phone or laptop, then enter or confirm the PIN or code if asked.',
      'Test the connection. If it fails, remove ("forget") the pairing and pair again.',
    ]],
  ],
  key: [['USB-C', 'Reversible; power, data and video'], ['Lightning', 'Apple proprietary connector'], ['Docking station', 'Adds ports, displays, network and power'], ['Port replicator', 'Duplicates the laptop’s own ports'], ['Bluetooth', 'Short-range wireless PAN; pair then test'], ['NFC', 'A few centimetres; tap to pay or pair']],
  tips: ['Bluetooth steps: enable, discoverable, select, PIN, test.', 'A docking station adds; a port replicator copies.'],
  q: [
    ['A sales rep wants to connect a laptop to two monitors, a wired network and a charger using a single cable at her desk. Which accessory BEST meets this need?', ['Docking station', 'Bluetooth hub', 'NFC reader', 'KVM switch'], 'A docking station connects through one cable and provides extra ports, display outputs, Ethernet and power.'],
    ['A user cannot get a new Bluetooth headset to appear in the list of available devices on their phone. What should the user do FIRST?', ['Put the headset into pairing (discoverable) mode', 'Enter the PIN 0000 on the phone', 'Reset the phone to factory settings', 'Enable NFC on the phone'], 'A Bluetooth device must be discoverable before it appears in the list. Pairing and PIN entry come after that.'],
    ['Which connector is reversible and can carry power, data and video on a modern laptop?', ['USB-C', 'Micro-USB', 'Mini-USB', 'RJ45'], 'USB-C is reversible and supports USB Power Delivery, data and DisplayPort/Thunderbolt video on many devices.'],
    ['Which wireless technology lets a user pay by holding a phone a few centimetres from a payment terminal?', ['NFC', 'Bluetooth', 'Wi-Fi Direct', 'Infrared'], 'Near-field communication works over a few centimetres and is used for contactless payments and badge readers.'],
    ['A graphic designer wants to draw directly with a pen and have pressure sensitivity on a laptop that has no touch screen. Which accessory should be recommended?', ['Drawing pad (graphics tablet)', 'Port replicator', 'Trackpad', 'Webcam'], 'A drawing pad (graphics tablet) with a pen gives pressure-sensitive input to a computer without a touch screen.'],
    ['What is the MAIN difference between a port replicator and a docking station?', ['A port replicator only duplicates the laptop’s existing ports, while a docking station can add new capabilities', 'A port replicator charges the laptop, while a docking station cannot', 'A docking station is wireless, while a port replicator is wired', 'A port replicator adds extra monitors, while a docking station cannot'], 'Port replicators copy what the laptop already has; docks often add extra display outputs, network, drive bays and power.'],
  ] },

{ id: 'c1-1.3', title: 'Mobile network connectivity and app support', mins: 14,
  sum: 'Getting phones and tablets onto networks, keeping their data in sync and managing them for a business.',
  sec: [
    ['Connections', [
      '<b>Cellular</b> data (4G LTE, 5G). Watch for <b>data caps</b>; turning off cellular data for some apps helps.',
      '<b>Hotspot / tethering</b>: shares the phone\'s cellular connection over Wi-Fi, Bluetooth or USB.',
      '<b>Airplane mode</b> turns off all radios at once; Wi-Fi and Bluetooth can then be turned back on individually.',
      '<b>Location services</b>: GPS (satellites, accurate outdoors) and cellular/Wi-Fi location (works indoors, less accurate).',
    ]],
    ['Mobile device management', [
      '<b>MDM</b> (mobile device management) enrols the device and enforces policies: passcode rules, encryption, remote wipe, approved apps.',
      '<b>MAM</b> (mobile application management) manages only the work apps and their data, useful for personal (BYOD) phones.',
      'MDM pushes <b>corporate email</b> settings, Wi-Fi and VPN profiles, certificates and <b>two-factor authentication</b> apps.',
    ]],
    ['Synchronisation', [
      'Mail, calendar and contacts sync to cloud accounts (Microsoft 365, Google, iCloud) or to a desktop.',
      'Check sync settings and storage space when data is missing, and that sync is allowed on cellular if it only works on Wi-Fi.',
      'Pictures and backups can use a lot of mobile data and cloud storage.',
    ]],
  ],
  key: [['Hotspot', 'Share cellular data with other devices'], ['MDM', 'Manages the whole device'], ['MAM', 'Manages only the work apps and their data'], ['GPS', 'Satellite location, accurate outdoors'], ['Airplane mode', 'All radios off at once'], ['Data cap', 'Monthly cellular data limit']],
  tips: ['BYOD with privacy worries? MAM or a work profile, not full MDM.', 'Location wrong indoors? GPS needs sky; Wi-Fi/cell location fills in.'],
  q: [
    ['A company wants to enforce passcodes, encryption and the ability to remotely wipe all company-issued phones. What should the company use?', ['Mobile device management (MDM)', 'A hotspot', 'Bluetooth pairing', 'A port replicator'], 'MDM enrols devices and enforces policies such as passcodes, encryption and remote wipe.'],
    ['Employees use their own phones for work email but do not want the company to be able to wipe their personal photos. Which approach BEST fits?', ['Mobile application management (MAM) for the work apps only', 'Full MDM enrollment with remote wipe', 'Disabling location services', 'Requiring airplane mode at work'], 'MAM manages and can wipe only work apps and data, leaving personal content alone, which suits BYOD.'],
    ['A field engineer needs internet access on a laptop at a site with no Wi-Fi, but has a phone with a cellular plan. What should the engineer use?', ['The phone’s hotspot (tethering)', 'NFC', 'Airplane mode', 'A docking station'], 'Tethering or a hotspot shares the phone’s cellular data connection with the laptop.'],
    ['A user’s map app shows an inaccurate location while inside a large concrete building, but it is accurate outside. What is the MOST likely reason?', ['GPS needs a clear view of the sky and loses accuracy indoors', 'The phone’s NFC is disabled', 'The phone has a data cap', 'Bluetooth is turned off'], 'GPS relies on satellite signals that are weak indoors; the phone falls back to less precise Wi-Fi and cellular location.'],
    ['A user receives a message that they are close to their monthly data limit. Which TWO actions would MOST help? (Choose two.)', ['Restrict cellular data for apps that sync large files', 'Use Wi-Fi when available', 'Turn on the hotspot', 'Enable GPS', 'Increase the screen brightness'], 2, 'Limiting cellular data for heavy apps and using Wi-Fi reduce cellular usage. A hotspot would increase it.'],
    ['Which feature turns off all of a phone’s wireless radios at once, for example during a flight?', ['Airplane mode', 'Do not disturb', 'Low power mode', 'Location services'], 'Airplane mode disables cellular, Wi-Fi and Bluetooth together; Wi-Fi and Bluetooth can be re-enabled individually.'],
    ['After enrolling in the company MDM, a user’s phone automatically gets the corporate Wi-Fi settings and email account. How did this happen?', ['The MDM pushed configuration profiles to the device', 'The phone used NFC to copy the settings', 'The phone was tethered to a laptop', 'Location services detected the office'], 'MDM pushes configuration profiles: Wi-Fi, VPN, email accounts, certificates and restrictions.'],
  ] },

// ── 2.0 Networking ──────────────────────────────────────────────────────────
{ id: 'c1-2.1', title: 'TCP and UDP: ports and protocols', mins: 16,
  sum: 'The port numbers you must know by heart, and when traffic uses TCP or UDP.',
  sec: [
    ['TCP or UDP?', [
      '<b>TCP</b> is connection-oriented: a three-way handshake, acknowledgements and retransmission. Reliable, a little slower. Used for web, email, file transfer, remote access.',
      '<b>UDP</b> is connectionless: no handshake, no guarantee. Fast and light. Used for DNS lookups, DHCP, streaming, VoIP, online games and TFTP.',
    ]],
    ['The ports to memorise', [
      '<b>20/21</b> FTP (data/control) · <b>22</b> SSH and SFTP · <b>23</b> Telnet (unencrypted, avoid) · <b>25</b> SMTP (sending mail)',
      '<b>53</b> DNS · <b>67/68</b> DHCP (server/client, UDP) · <b>80</b> HTTP · <b>110</b> POP3 · <b>143</b> IMAP',
      '<b>137–139</b> NetBIOS / NetBT · <b>161/162</b> SNMP (queries/traps, UDP) · <b>389</b> LDAP · <b>443</b> HTTPS · <b>445</b> SMB/CIFS file sharing · <b>3389</b> RDP',
      'Secure mail variants worth knowing: <b>587</b> SMTP submission, <b>993</b> IMAPS, <b>995</b> POP3S.',
    ]],
    ['What each one is for', [
      'SSH replaces Telnet for secure command-line access; SFTP runs over SSH on 22.',
      'POP3 downloads mail (usually removing it from the server); IMAP keeps mail on the server and syncs folders across devices.',
      'SMB on 445 is Windows file and printer sharing; NetBIOS ports 137–139 are its legacy helpers.',
      'LDAP queries directories such as Active Directory; SNMP monitors and manages network devices.',
    ]],
  ],
  key: [['22', 'SSH / SFTP'], ['25', 'SMTP'], ['53', 'DNS'], ['67/68', 'DHCP'], ['110 / 143', 'POP3 / IMAP'], ['389', 'LDAP'], ['443', 'HTTPS'], ['445', 'SMB'], ['3389', 'RDP'], ['161/162', 'SNMP']],
  tips: ['Mail on many devices with folders in sync: IMAP (143), not POP3.', 'If a question says "secure replacement for Telnet", the answer is SSH on 22.', 'DNS uses UDP 53 for normal lookups (TCP 53 for zone transfers and large replies).'],
  q: [
    ['A technician needs to allow secure remote command-line access to a Linux server through a firewall. Which port should be opened?', ['22', '23', '3389', '445'], 'SSH uses TCP 22 and encrypts the session. Telnet (23) is unencrypted; 3389 is RDP; 445 is SMB.'],
    ['A user wants their email to stay on the server and show the same folders on their phone, laptop and tablet. Which protocol should be configured?', ['IMAP', 'POP3', 'SMTP', 'SNMP'], 'IMAP keeps mail on the server and synchronises folders across devices. POP3 typically downloads and removes it.'],
    ['Which port does Remote Desktop Protocol use by default?', ['3389', '389', '443', '22'], 'RDP listens on TCP 3389. 389 is LDAP.'],
    ['Which TWO protocols use UDP rather than TCP for their normal operation? (Choose two.)', ['DHCP', 'SNMP', 'HTTPS', 'SSH', 'SMTP'], 2, 'DHCP (67/68) and SNMP (161/162) use UDP. HTTPS, SSH and SMTP use TCP.'],
    ['Users cannot open shared folders on a Windows file server, but they can ping it. A firewall change was made last night. Which port was MOST likely blocked?', ['445', '143', '25', '110'], 'Windows file sharing uses SMB on TCP 445.'],
    ['A network administrator wants a monitoring system to receive alerts (traps) from switches and routers. Which protocol and port are involved?', ['SNMP on 162', 'LDAP on 389', 'SMTP on 25', 'Telnet on 23'], 'SNMP traps are sent to UDP 162; SNMP queries use UDP 161.'],
    ['What is the MAIN reason TCP is used for file transfers instead of UDP?', ['TCP guarantees delivery with acknowledgements and retransmission', 'TCP has lower overhead than UDP', 'TCP does not use port numbers', 'TCP is broadcast to every host'], 'TCP is connection-oriented and reliable, which file transfers need. UDP is faster but does not guarantee delivery.'],
  ] },

{ id: 'c1-2.2', title: 'Networking hardware', mins: 13,
  sum: 'What each box in the rack does: routers, switches, access points, firewalls, PoE and the rest.',
  sec: [
    ['Moving traffic', [
      '<b>Router</b>: connects different networks and forwards packets by IP address; the default gateway for a LAN.',
      '<b>Switch</b>: connects devices in one network and forwards frames by MAC address. <b>Unmanaged</b> = plug and play; <b>managed</b> = VLANs, port settings, monitoring.',
      '<b>Hub</b>: obsolete; repeats every frame out of every port (one collision domain).',
      '<b>Access point (AP)</b>: connects wireless clients to the wired network.',
      '<b>Patch panel</b>: a passive panel where cable runs end, so you can patch them to switch ports neatly.',
    ]],
    ['Protecting and powering', [
      '<b>Firewall</b>: filters traffic by rules (ports, addresses, applications); hardware or software.',
      '<b>Power over Ethernet (PoE)</b>: power and data on one cable for APs, IP phones and cameras. A <b>PoE switch</b> powers many ports; a <b>PoE injector</b> adds power to one cable.',
      'PoE standards: <b>802.3af</b> (PoE, about 15.4 W), <b>802.3at</b> (PoE+, about 30 W), <b>802.3bt</b> (PoE++, 60–100 W).',
    ]],
    ['At the edge', [
      '<b>Cable modem</b> (coax from a cable provider), <b>DSL modem</b> (phone line), <b>optical network terminal (ONT)</b> where fibre ends at the premises.',
      '<b>Network interface card (NIC)</b>: wired or wireless adapter in each computer.',
      '<b>Software-defined networking (SDN)</b>: control of the network is separated from the hardware and done centrally in software.',
    ]],
  ],
  key: [['Router', 'Between networks; by IP address'], ['Switch', 'Within a network; by MAC address'], ['Managed switch', 'Supports VLANs and port settings'], ['PoE injector', 'Adds power to a single cable run'], ['802.3at', 'PoE+, about 30 W'], ['ONT', 'Where fibre service terminates']],
  tips: ['Need VLANs? Managed switch.', 'One PoE device and a non-PoE switch? Injector.', 'Fibre to the home ends at an ONT.'],
  q: [
    ['A technician must install a single wireless access point in a location where the switch does not support PoE. What is the SIMPLEST way to power the AP over its network cable?', ['Install a PoE injector', 'Replace the patch panel', 'Use a hub', 'Install an ONT'], 'A PoE injector adds power to one Ethernet run, so the AP can be powered without replacing the switch.'],
    ['A company wants to separate the accounting department’s traffic into its own VLAN. Which device is required?', ['Managed switch', 'Unmanaged switch', 'Hub', 'Patch panel'], 'VLANs are configured on managed switches. Unmanaged switches and hubs have no configuration.'],
    ['Which device forwards traffic between different networks based on IP addresses?', ['Router', 'Switch', 'Hub', 'Patch panel'], 'Routers connect networks and route packets by IP address. Switches forward frames by MAC address within one network.'],
    ['A new security camera needs about 25 W delivered over Ethernet. Which PoE standard is the MINIMUM that supports it?', ['802.3at (PoE+)', '802.3af (PoE)', '802.11ac', '802.3ab'], '802.3af supplies about 15.4 W; 802.3at (PoE+) supplies about 30 W, enough for 25 W.'],
    ['A home has fibre-to-the-premises internet service. Which device converts the optical signal where the fibre enters the home?', ['Optical network terminal (ONT)', 'Cable modem', 'DSL modem', 'PoE injector'], 'An ONT terminates the fibre service and provides an Ethernet hand-off to the router.'],
    ['In a wiring closet, what is the purpose of a patch panel?', ['It terminates cable runs so they can be connected to switch ports with short patch cables', 'It filters traffic using rules', 'It routes traffic between VLANs', 'It supplies power to IP phones'], 'A patch panel is passive. Horizontal cable runs are punched down on the back, and short patch cords connect them to switches.'],
    ['An administrator wants to manage many switches from a central controller, separating the control plane from the hardware. What is this called?', ['Software-defined networking (SDN)', 'Network address translation (NAT)', 'Power over Ethernet (PoE)', 'Quality of service (QoS)'], 'SDN separates the control plane from the data plane so the network is configured centrally in software.'],
  ] },

{ id: 'c1-2.3', title: 'Wireless networking protocols', mins: 14,
  sum: 'Wi-Fi standards, frequencies and channels, plus Bluetooth, NFC and RFID.',
  sec: [
    ['Wi-Fi standards', [
      '<b>802.11a</b>: 5 GHz, 54 Mbps · <b>802.11b</b>: 2.4 GHz, 11 Mbps · <b>802.11g</b>: 2.4 GHz, 54 Mbps',
      '<b>802.11n (Wi-Fi 4)</b>: 2.4 and 5 GHz, MIMO, up to 600 Mbps',
      '<b>802.11ac (Wi-Fi 5)</b>: 5 GHz only, MU-MIMO, gigabit speeds',
      '<b>802.11ax (Wi-Fi 6 / 6E)</b>: 2.4 and 5 GHz; Wi-Fi 6E adds <b>6 GHz</b>. Better in crowded places (OFDMA).',
      '<b>802.11be (Wi-Fi 7)</b>: 2.4, 5 and 6 GHz, wider channels and multi-link operation.',
    ]],
    ['Frequencies and channels', [
      '<b>2.4 GHz</b>: longer range and better through walls, but crowded and slower. Only <b>channels 1, 6 and 11</b> do not overlap (in the US).',
      '<b>5 GHz</b>: faster, many non-overlapping channels, shorter range.',
      '<b>6 GHz</b>: newest and least crowded; needs Wi-Fi 6E or 7 devices.',
      'Wider <b>channel widths</b> (40/80/160 MHz) are faster but use more spectrum and overlap more easily. Regulations limit channels and power by country.',
    ]],
    ['Other wireless', [
      '<b>Bluetooth</b>: 2.4 GHz personal area network for peripherals, typically up to about 10 m.',
      '<b>NFC</b>: a few centimetres; payments and pairing.',
      '<b>RFID</b>: tags read by radio for inventory and access badges; passive tags need no battery.',
    ]],
  ],
  key: [['802.11ac', 'Wi-Fi 5, 5 GHz only'], ['802.11ax', 'Wi-Fi 6; 6E adds 6 GHz'], ['802.11be', 'Wi-Fi 7'], ['1, 6, 11', 'Non-overlapping 2.4 GHz channels'], ['2.4 GHz', 'Range and walls, more interference'], ['5 / 6 GHz', 'Speed, less interference, less range']],
  tips: ['Microwaves, Bluetooth and baby monitors interfere with 2.4 GHz.', '802.11ac is the standard that is 5 GHz only.', 'Need 6 GHz? Wi-Fi 6E or Wi-Fi 7.'],
  q: [
    ['A small office has three 2.4 GHz access points close together. Which channel plan avoids overlap?', ['1, 6 and 11', '1, 2 and 3', '3, 6 and 9', '6, 7 and 8'], 'In the 2.4 GHz band only channels 1, 6 and 11 do not overlap (in most regions).'],
    ['Which Wi-Fi standard operates ONLY in the 5 GHz band?', ['802.11ac', '802.11n', '802.11g', '802.11ax'], '802.11ac (Wi-Fi 5) is 5 GHz only. 802.11n and 802.11ax use both 2.4 and 5 GHz.'],
    ['A user’s Wi-Fi drops every time the break-room microwave is used. Which change is MOST likely to fix it?', ['Connect the device to the 5 GHz band', 'Move to channel 2', 'Disable WPA3', 'Lower the channel width on 2.4 GHz to 10 MHz'], 'Microwave ovens interfere with 2.4 GHz. Moving to 5 GHz avoids that interference.'],
    ['A company wants to use the 6 GHz band for its new wireless network. Which standards support this? (Choose two.)', ['802.11ax (Wi-Fi 6E)', '802.11be (Wi-Fi 7)', '802.11ac', '802.11n', '802.11g'], 2, 'The 6 GHz band was opened by Wi-Fi 6E (an extension of 802.11ax) and is also used by Wi-Fi 7 (802.11be).'],
    ['A warehouse wants to track pallets automatically as they pass through a doorway, without scanning each label. Which technology fits BEST?', ['RFID', 'NFC', 'Bluetooth', 'Infrared'], 'RFID tags are read by radio from a distance as items pass a reader. NFC needs a few centimetres.'],
    ['Which is the MAIN advantage of the 2.4 GHz band over the 5 GHz band?', ['Better range and better penetration through walls', 'More non-overlapping channels', 'Higher maximum speeds', 'Less interference from other devices'], '2.4 GHz travels further and through walls better, but it is slower and more crowded.'],
  ] },

{ id: 'c1-2.4', title: 'Services provided by networked hosts', mins: 13,
  sum: 'The servers and appliances on a network, and what each one is for.',
  sec: [
    ['Server roles', [
      '<b>DNS server</b>: turns names into IP addresses. <b>DHCP server</b>: hands out IP settings automatically.',
      '<b>File server</b> and <b>print server</b>: shared storage and shared printers with permissions and queues.',
      '<b>Mail server</b>: sends and stores email (SMTP, IMAP/POP3).',
      '<b>Syslog server</b>: collects log messages from many devices in one place.',
      '<b>Web server</b>: serves websites and web apps (HTTP/HTTPS).',
      '<b>AAA server</b> (authentication, authorization, accounting): RADIUS or TACACS+ for network sign-in.',
    ]],
    ['Internet appliances', [
      '<b>Spam gateway</b>: filters email before it reaches users.',
      '<b>Unified threat management (UTM)</b>: one box with firewall, IPS, antivirus, content filtering and VPN.',
      '<b>Load balancer</b>: spreads requests across several servers for performance and availability.',
      '<b>Proxy server</b>: makes requests on behalf of clients; can cache, filter content and hide internal addresses.',
    ]],
    ['Legacy, embedded and IoT', [
      '<b>SCADA / ICS</b>: control systems for factories and utilities; often old, hard to patch, so keep them isolated.',
      '<b>IoT devices</b> (cameras, thermostats, smart speakers): put them on their own network segment and change default passwords.',
    ]],
  ],
  key: [['Syslog', 'Central log collection'], ['AAA', 'Authentication, authorization, accounting'], ['UTM', 'All-in-one security appliance'], ['Load balancer', 'Spreads load across servers'], ['Proxy', 'Requests on behalf of clients; caches and filters'], ['SCADA', 'Industrial control systems']],
  tips: ['"Collect logs from all switches in one place" = syslog.', '"Spread web traffic across servers" = load balancer.', 'Old industrial controllers? Isolate them.'],
  q: [
    ['A network administrator wants all switches, routers and firewalls to send their log messages to one central server. Which service is needed?', ['Syslog', 'DHCP', 'DNS', 'Proxy'], 'A syslog server collects log messages from many devices for central storage and review.'],
    ['A busy e-commerce site wants requests spread across four web servers so that one failure does not take the site down. Which device should be used?', ['Load balancer', 'Spam gateway', 'Syslog server', 'Patch panel'], 'A load balancer distributes requests across servers and stops sending traffic to failed ones.'],
    ['A small business wants one appliance that provides firewall, intrusion prevention, antivirus scanning and content filtering. What should it buy?', ['Unified threat management (UTM) appliance', 'Load balancer', 'Syslog server', 'Print server'], 'A UTM appliance combines several security functions in one box, which suits small businesses.'],
    ['Which server translates names such as www.example.com into IP addresses?', ['DNS server', 'DHCP server', 'Mail server', 'AAA server'], 'DNS resolves host names to IP addresses.'],
    ['A company wants users’ web requests to be cached and filtered, and internal addresses hidden from websites. Which service does this?', ['Proxy server', 'DHCP server', 'Syslog server', 'File server'], 'A proxy makes requests for clients, which allows caching, content filtering and hiding internal addresses.'],
    ['A utility company runs old industrial control systems that cannot be patched. What is the BEST way to protect them?', ['Isolate them on a separate, restricted network segment', 'Connect them directly to the internet for remote updates', 'Install a load balancer in front of them', 'Move them to a public cloud'], 'Legacy SCADA/ICS systems should be segmented and tightly restricted because they cannot be patched easily.'],
    ['A network uses a central server to check usernames and passwords when users connect to Wi-Fi and VPN, and to log their sessions. What kind of server is this?', ['AAA server (for example RADIUS)', 'Syslog server', 'Web server', 'DNS server'], 'An AAA server handles authentication, authorization and accounting; RADIUS is common for Wi-Fi and VPN.'],
  ] },

{ id: 'c1-2.5', title: 'Set up wired and wireless SOHO networks', mins: 16,
  sum: 'Setting up a small office or home network: IP addressing and the router settings that matter.',
  sec: [
    ['IP addressing', [
      'Private IPv4 ranges: <b>10.0.0.0/8</b>, <b>172.16.0.0–172.31.255.255</b> (/12) and <b>192.168.0.0/16</b>. They are not routed on the internet; NAT translates them.',
      '<b>APIPA</b> addresses <b>169.254.x.x</b> mean the device asked for DHCP and got no answer.',
      'Every device needs an <b>IP address</b>, <b>subnet mask</b>, <b>default gateway</b> (the router) and <b>DNS server</b>.',
      '<b>Static</b> addresses for servers and printers; <b>dynamic</b> (DHCP) for everything else. Keep static addresses outside the DHCP range, or use reservations.',
      'IPv6: 128-bit addresses written in hex; <b>fe80::</b> is link-local; <b>::1</b> is loopback.',
    ]],
    ['Router settings', [
      '<b>DHCP</b> on, with a sensible range; <b>DNS</b> servers; change the <b>default admin password</b>; update the <b>firmware</b>.',
      '<b>NAT</b> lets many private devices share one public address. <b>Port forwarding</b> sends an inbound port to one internal device.',
      '<b>UPnP</b> lets devices open ports themselves: convenient but risky; disable if not needed.',
      '<b>Screened subnet (DMZ)</b>: a separate zone for public-facing servers.',
      '<b>Content filtering</b>, <b>IP filtering</b> and <b>QoS</b> (priority for voice and video).',
    ]],
    ['Wireless settings', [
      'Set a clear <b>SSID</b>, use <b>WPA3</b> (or WPA2-AES), a strong passphrase, and disable <b>WPS</b>.',
      'Choose the band and channel to avoid interference; use a <b>guest network</b> for visitors.',
    ]],
  ],
  key: [['169.254.x.x', 'APIPA: no DHCP reply'], ['192.168.0.0/16', 'Private range'], ['Default gateway', 'The router’s inside address'], ['Port forwarding', 'Inbound port to one internal host'], ['UPnP', 'Devices open ports automatically'], ['Screened subnet', 'Zone for public-facing servers']],
  tips: ['169.254 address? Check DHCP and the cable first.', 'Can reach IPs but not names? DNS setting.', 'Can reach the LAN but not the internet? Default gateway.'],
  q: [
    ['A user’s PC shows the IP address 169.254.12.40 and cannot reach the network. What does this indicate?', ['The PC could not reach a DHCP server', 'The PC has a duplicate IP address', 'The DNS server is down', 'The PC is using IPv6'], '169.254.x.x is an APIPA address, assigned when a DHCP request gets no answer.'],
    ['A small office hosts a web server at 192.168.1.20 and wants it reachable from the internet on HTTPS. What should be configured on the router?', ['Port forwarding of TCP 443 to 192.168.1.20', 'UPnP on all devices', 'A DHCP reservation for the router', 'WPS for the web server'], 'Port forwarding sends inbound traffic on a public port (443) to the internal server.'],
    ['Which of these is a private IPv4 address?', ['172.20.5.10', '172.32.1.1', '8.8.8.8', '192.169.1.1'], 'The private 172 range is 172.16.0.0–172.31.255.255, so 172.20.5.10 is private.'],
    ['A PC can ping 8.8.8.8 but cannot open any websites by name. Which setting is MOST likely wrong?', ['DNS server', 'Default gateway', 'Subnet mask', 'MAC address'], 'Reaching an IP on the internet proves the gateway works; failing on names points to DNS.'],
    ['A network printer keeps changing its IP address, so users lose it. Which TWO solutions would fix this? (Choose two.)', ['Create a DHCP reservation for the printer', 'Give the printer a static address outside the DHCP range', 'Enable UPnP', 'Shorten the DHCP lease time', 'Disable DNS'], 2, 'A reservation or a static address outside the DHCP pool keeps the printer at the same address.'],
    ['Which router feature lets devices such as game consoles open inbound ports automatically, and is often disabled for security?', ['UPnP', 'NAT', 'QoS', 'DHCP'], 'Universal Plug and Play lets devices create port forwards themselves, which malware can abuse.'],
    ['A small business wants voice calls to keep good quality when someone is downloading large files. Which router setting helps?', ['Quality of service (QoS)', 'Content filtering', 'Port forwarding', 'A screened subnet'], 'QoS prioritises latency-sensitive traffic such as voice and video.'],
  ] },

{ id: 'c1-2.6', title: 'Network configuration concepts: DNS, DHCP, VLANs and VPNs', mins: 15,
  sum: 'DNS record types, how DHCP hands out addresses, and what VLANs and VPNs are for.',
  sec: [
    ['DNS records', [
      '<b>A</b>: name to IPv4 address · <b>AAAA</b>: name to IPv6 address · <b>CNAME</b>: alias for another name · <b>MX</b>: the mail server for a domain',
      '<b>TXT</b>: free text, used for email security:',
      '<b>SPF</b> lists the servers allowed to send mail for the domain; <b>DKIM</b> signs messages with a key; <b>DMARC</b> tells receivers what to do when SPF/DKIM fail, and asks for reports.',
    ]],
    ['DHCP', [
      'Process: <b>Discover, Offer, Request, Acknowledge (DORA)</b>.',
      '<b>Scope</b>: the range of addresses to hand out, plus options (gateway, DNS).',
      '<b>Exclusions</b>: addresses in the scope that are never handed out. <b>Reservations</b>: a fixed address for a given MAC address.',
      '<b>Lease</b>: how long a client may keep its address before renewing.',
    ]],
    ['VLANs and VPNs', [
      '<b>VLAN</b>: splits one physical switch into separate logical networks, e.g. staff, guest, voice. Traffic between VLANs needs a router or layer 3 switch.',
      '<b>VPN</b>: an encrypted tunnel across an untrusted network, either remote access (one user) or site-to-site (two offices).',
    ]],
  ],
  key: [['A / AAAA', 'Name to IPv4 / IPv6'], ['MX', 'Mail server for the domain'], ['CNAME', 'Alias'], ['SPF / DKIM / DMARC', 'Email sender checks (TXT records)'], ['Reservation', 'Same IP for a given MAC'], ['VLAN', 'Logical network on shared switches']],
  tips: ['Mail not arriving for a domain? Check MX.', 'Spoofed email from your domain? SPF, DKIM and DMARC.', 'DORA = Discover, Offer, Request, Acknowledge.'],
  q: [
    ['A company moved its email to a new provider and now inbound mail is not arriving. Which DNS record should be checked FIRST?', ['MX', 'AAAA', 'CNAME', 'PTR'], 'MX records tell other mail servers where to deliver mail for the domain.'],
    ['Which DNS record type maps a host name to an IPv6 address?', ['AAAA', 'A', 'MX', 'TXT'], 'AAAA maps a name to an IPv6 address; A maps to IPv4.'],
    ['Attackers are sending email that appears to come from the company’s domain. Which TWO DNS-based measures help receiving servers reject these messages? (Choose two.)', ['SPF', 'DMARC', 'CNAME', 'AAAA', 'MX'], 2, 'SPF lists authorised senders and DMARC tells receivers what to do when checks fail. (DKIM also helps.)'],
    ['A technician wants a specific server to always get the same address from DHCP. What should be created?', ['A DHCP reservation', 'A DHCP exclusion', 'A shorter lease', 'A CNAME record'], 'A reservation ties an IP address to the server’s MAC address.'],
    ['What is the correct order of the DHCP process?', ['Discover, Offer, Request, Acknowledge', 'Request, Offer, Discover, Acknowledge', 'Offer, Discover, Acknowledge, Request', 'Discover, Request, Offer, Acknowledge'], 'DHCP follows DORA: Discover, Offer, Request, Acknowledge.'],
    ['A company wants guest Wi-Fi users kept separate from staff computers on the same switches. What should be used?', ['VLANs', 'A CNAME record', 'APIPA', 'A longer DHCP lease'], 'VLANs separate traffic logically on shared switch hardware.'],
    ['Remote employees need secure access to file servers at head office over the internet. What should be set up?', ['A remote-access VPN', 'A DHCP scope', 'An MX record', 'A hub'], 'A VPN creates an encrypted tunnel to the office network across the internet.'],
  ] },

{ id: 'c1-2.7', title: 'Internet connection types and network types', mins: 12,
  sum: 'How a site gets online, and the names for networks of different sizes.',
  sec: [
    ['Connection types', [
      '<b>Fibre</b>: fastest and most reliable; symmetrical speeds are common.',
      '<b>Cable</b>: over the TV coax network; fast but bandwidth is shared with neighbours.',
      '<b>DSL</b>: over telephone lines; speed drops with distance from the exchange.',
      '<b>Satellite</b>: available almost anywhere; traditional geostationary service has high latency, low-earth-orbit (LEO) services much lower; weather can affect it.',
      '<b>Cellular</b> (4G/5G) and <b>wireless ISP (WISP)</b>: fixed wireless links from a tower, common in rural areas.',
    ]],
    ['Network types', [
      '<b>PAN</b>: personal, e.g. Bluetooth around one person. <b>LAN</b>: a building or office. <b>WLAN</b>: a wireless LAN.',
      '<b>MAN</b>: a city or campus. <b>WAN</b>: wide area, linking sites (the internet is the biggest).',
      '<b>SAN</b>: storage area network, a dedicated high-speed network for block storage used by servers.',
    ]],
  ],
  key: [['Fibre', 'Fastest, low latency'], ['DSL', 'Phone line; distance matters'], ['Cable', 'Coax; shared bandwidth'], ['Satellite (GEO)', 'Anywhere, high latency'], ['WISP', 'Fixed wireless from a tower'], ['SAN', 'Network for block storage']],
  tips: ['Remote cabin, no lines? Satellite or cellular.', 'Laggy video calls on old satellite? Latency.'],
  q: [
    ['A research station in a remote area has no phone lines, cable or cellular coverage. Which internet connection is MOST likely available?', ['Satellite', 'DSL', 'Cable', 'Fibre'], 'Satellite service is available almost anywhere with a clear view of the sky.'],
    ['A user on a traditional geostationary satellite connection complains that video calls lag even though downloads are fast. What is the MOST likely cause?', ['High latency', 'Low bandwidth', 'Too many DNS servers', 'A faulty patch panel'], 'Signals travel to a satellite about 36,000 km away and back, which adds high latency.'],
    ['Which type of network connects a few devices around one person, such as a phone, watch and earbuds?', ['PAN', 'MAN', 'SAN', 'WAN'], 'A personal area network covers devices around one person, usually over Bluetooth.'],
    ['A company connects its offices in three different countries. What type of network is this?', ['WAN', 'LAN', 'PAN', 'WLAN'], 'A wide area network links sites over large distances.'],
    ['Which network is dedicated to giving servers fast access to shared block storage?', ['SAN', 'PAN', 'MAN', 'WLAN'], 'A storage area network gives servers block-level access to storage arrays.'],
    ['A customer’s internet speed gets worse the further they live from the telephone exchange. Which connection type do they MOST likely have?', ['DSL', 'Fibre', 'Satellite', 'Cable'], 'DSL runs over copper phone lines and its speed drops with distance from the exchange.'],
  ] },

{ id: 'c1-2.8', title: 'Networking tools', mins: 12,
  sum: 'The hand tools and testers for building and fixing cabling and Wi-Fi.',
  sec: [
    ['Building cables', [
      '<b>Cable stripper</b>: removes the outer jacket without nicking the wires.',
      '<b>Crimper</b>: attaches RJ45 (or RJ11) connectors to the end of a cable.',
      '<b>Punchdown tool</b>: seats wires into a patch panel or keystone jack (110 block).',
    ]],
    ['Testing and finding', [
      '<b>Cable tester</b>: checks continuity and wiring order (opens, shorts, crossed pairs).',
      '<b>Toner probe</b> (tone generator and probe): finds which cable in a bundle or wall plate is which.',
      '<b>Loopback plug</b>: sends a port\'s output back into itself to test the NIC or switch port.',
      '<b>Wi-Fi analyzer</b>: shows nearby networks, signal strength and channel use, for choosing channels and finding interference.',
      '<b>Network tap</b>: copies traffic from a link to a monitoring device without disturbing it.',
    ]],
  ],
  key: [['Crimper', 'Attaches RJ45 connectors'], ['Punchdown tool', 'Seats wires in a patch panel or jack'], ['Toner probe', 'Traces an unlabelled cable'], ['Cable tester', 'Checks wiring and continuity'], ['Loopback plug', 'Tests a port'], ['Wi-Fi analyzer', 'Channels, signal and interference']],
  tips: ['Unlabelled wall jacks? Toner probe.', 'Terminating at a patch panel? Punchdown, not crimper.'],
  q: [
    ['A technician needs to find which of 48 unlabelled cables in a wiring closet goes to a specific office wall jack. Which tool should be used?', ['Toner probe', 'Crimper', 'Loopback plug', 'Wi-Fi analyzer'], 'A tone generator is connected at the wall jack and the probe finds the matching cable in the closet.'],
    ['Which tool is used to terminate cable runs on the back of a patch panel?', ['Punchdown tool', 'Crimper', 'Cable stripper', 'Network tap'], 'Patch panels and keystone jacks use punchdown (IDC) terminations.'],
    ['A technician has made a new patch cable and wants to confirm each wire is connected in the correct order. Which tool should be used?', ['Cable tester', 'Toner probe', 'Wi-Fi analyzer', 'Loopback plug'], 'A cable tester checks continuity and pin order and reports opens, shorts and crossed pairs.'],
    ['Users complain of slow Wi-Fi in one part of the office. Which tool will show the channels nearby networks use and the signal strength there?', ['Wi-Fi analyzer', 'Punchdown tool', 'Crimper', 'Loopback plug'], 'A Wi-Fi analyzer shows networks, channels and signal levels, so you can spot interference and pick a better channel.'],
    ['A technician suspects a desktop NIC is faulty. Which tool lets the technician test the port without a network connection?', ['Loopback plug', 'Toner probe', 'Cable stripper', 'Punchdown tool'], 'A loopback plug sends the port’s transmit signal back to its receive pins for testing.'],
    ['Which TWO tools are needed to build a new Ethernet patch cable from bulk cable? (Choose two.)', ['Cable stripper', 'Crimper', 'Punchdown tool', 'Toner probe', 'Network tap'], 2, 'Strip the jacket, arrange the wires, then crimp on RJ45 connectors.'],
  ] }
);
