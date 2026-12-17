// Ops Lab · Network+ exam prep: performance-based questions, in the same four types as aplus-pbq.js
// (match, order, pick, config). Original simulations written for Ops Lab.
(() => {
const norm = v => String(v ?? '').trim().toLowerCase().replace(/\s+/g, '');
const is = (...ok) => v => ok.map(norm).includes(norm(v));
const ch24 = ['1', '6', '11'];
const distinct = (v, s, others) => ch24.includes(v) && others.every(k => s[k] !== v);

window.OpsNetPlusPBQ = [
{ id: 'n1-ports', exam: 'n1', obj: 'n1-1.4', mins: 5, type: 'match', title: 'Match protocols to ports',
  brief: 'A firewall rule review lists these services. Choose the default port for each.',
  opts: ['20/21', '22', '23', '25', '53', '67/68', '69', '80', '123', '161/162', '389', '443', '445', '514', '587', '636', '1433', '3389', '5060/5061'],
  rows: [['TFTP', '69'], ['NTP', '123'], ['SNMP', '161/162'], ['Syslog', '514'], ['SMTPS', '587'], ['LDAPS', '636'], ['Microsoft SQL Server', '1433'], ['SIP', '5060/5061'], ['SFTP', '22'], ['DHCP', '67/68'], ['SMB', '445'], ['RDP', '3389']] },

{ id: 'n1-osi', exam: 'n1', obj: 'n1-1.1', mins: 4, type: 'match', title: 'Place it on the OSI model',
  brief: 'Choose the OSI layer where each item mainly works.',
  opts: ['Layer 1 Physical', 'Layer 2 Data link', 'Layer 3 Network', 'Layer 4 Transport', 'Layer 5 Session', 'Layer 6 Presentation', 'Layer 7 Application'],
  rows: [['Cat 6 cable and RJ45 connector', 'Layer 1 Physical'], ['Switch forwarding by MAC address', 'Layer 2 Data link'], ['Router forwarding by IP address', 'Layer 3 Network'], ['TCP port 443', 'Layer 4 Transport'], ['Setting up and tearing down a session between applications', 'Layer 5 Session'], ['Encryption and character encoding', 'Layer 6 Presentation'], ['HTTP and DNS', 'Layer 7 Application'], ['Hub repeating signals', 'Layer 1 Physical'], ['802.1Q VLAN tag', 'Layer 2 Data link']] },

{ id: 'n1-subnet', exam: 'n1', obj: 'n1-1.7', mins: 6, type: 'config', title: 'Subnet a host address',
  brief: 'A server is configured as 192.168.10.77/26. Work out its subnet details.',
  device: 'Subnet calculator · 192.168.10.77/26',
  fields: [
    { k: 'mask', label: 'Subnet mask', kind: 'text', ph: '255.255.255.x', check: is('255.255.255.192'), want: '255.255.255.192' },
    { k: 'net', label: 'Network address', kind: 'text', ph: '192.168.10.x', check: is('192.168.10.64'), want: '192.168.10.64' },
    { k: 'first', label: 'First usable host', kind: 'text', ph: '', check: is('192.168.10.65'), want: '192.168.10.65' },
    { k: 'last', label: 'Last usable host', kind: 'text', ph: '', check: is('192.168.10.126'), want: '192.168.10.126' },
    { k: 'bcast', label: 'Broadcast address', kind: 'text', ph: '', check: is('192.168.10.127'), want: '192.168.10.127' },
    { k: 'hosts', label: 'Usable hosts', kind: 'text', ph: '', check: is('62'), want: '62' },
  ],
  start: { mask: '', net: '', first: '', last: '', bcast: '', hosts: '' } },

{ id: 'n1-vlsm', exam: 'n1', obj: 'n1-1.7', mins: 4, type: 'match', title: 'Right-size the subnets',
  brief: 'You are carving 10.20.0.0/16 with VLSM. Choose the SMALLEST prefix that fits each requirement.',
  opts: ['/23', '/24', '/25', '/26', '/27', '/28', '/29', '/30'],
  rows: [['Router-to-router link: 2 hosts', '/30'], ['Server room: 5 hosts', '/29'], ['Printers: 12 hosts', '/28'], ['Managers: 25 hosts', '/27'], ['Sales floor: 50 hosts', '/26'], ['Contact centre: 110 hosts', '/25'], ['Warehouse scanners: 200 hosts', '/24'], ['Campus guests: 400 hosts', '/23']] },

{ id: 'n1-route', exam: 'n1', obj: 'n1-2.1', mins: 5, type: 'match', title: 'Read the routing table',
  brief: 'A router has: 0.0.0.0/0 via ISP · 10.0.0.0/8 via R1 · 10.20.0.0/16 via R2 · 10.20.30.0/24 via R3 · 10.20.30.64/27 via R4. Where does it send each packet?',
  opts: ['ISP', 'R1', 'R2', 'R3', 'R4'],
  rows: [['10.20.30.70', 'R4'], ['10.20.30.10', 'R3'], ['10.20.31.5', 'R2'], ['10.5.5.5', 'R1'], ['8.8.8.8', 'ISP'], ['10.20.30.95', 'R4'], ['10.20.30.96', 'R3']] },

{ id: 'n1-switch', exam: 'n1', obj: 'n1-2.2', mins: 6, type: 'config', title: 'Configure switch ports',
  brief: 'Port Gi1/0/5 connects an IP phone with a PC behind it: data in VLAN 10, voice in VLAN 20. Port Gi1/0/48 is the uplink to the core switch and must carry VLANs 10 and 20. Security policy: native VLAN 999 on trunks and at most two MAC addresses on desk ports.',
  device: 'access-sw-3 · configuration',
  fields: [
    { k: 'mode5', label: 'Gi1/0/5 mode', kind: 'select', opts: ['access', 'trunk'], check: v => v === 'access', want: 'access' },
    { k: 'data5', label: 'Gi1/0/5 access (data) VLAN', kind: 'text', ph: '', check: is('10'), want: '10' },
    { k: 'voice5', label: 'Gi1/0/5 voice VLAN', kind: 'text', ph: '', check: is('20'), want: '20' },
    { k: 'max5', label: 'Gi1/0/5 port security: max MAC addresses', kind: 'select', opts: ['off', '1', '2', '10'], check: v => v === '2', want: '2' },
    { k: 'mode48', label: 'Gi1/0/48 mode', kind: 'select', opts: ['access', 'trunk'], check: v => v === 'trunk', want: 'trunk' },
    { k: 'native48', label: 'Gi1/0/48 native VLAN', kind: 'text', ph: '1', check: is('999'), want: '999' },
    { k: 'allowed48', label: 'Gi1/0/48 allowed VLANs', kind: 'text', ph: 'e.g. 10,20', check: v => norm(v).split(',').filter(Boolean).sort().join(',') === '10,20', want: '10,20' },
  ],
  start: { mode5: 'trunk', data5: '1', voice5: '', max5: 'off', mode48: 'access', native48: '1', allowed48: 'all' } },

{ id: 'n1-wifi', exam: 'n1', obj: 'n1-2.3', mins: 6, type: 'config', title: 'Plan a wireless deployment',
  brief: 'Three APs cover one open-plan floor. Staff must sign in with their own domain accounts; guests must accept terms first. Configure it for the least interference.',
  device: 'Wireless LAN controller · Floor 2',
  fields: [
    { k: 'sec', label: 'Staff SSID security', kind: 'select', opts: ['Open', 'WPA2-PSK (TKIP)', 'WPA3-Personal', 'WPA3-Enterprise (802.1X)'], check: v => v === 'WPA3-Enterprise (802.1X)', want: 'WPA3-Enterprise (802.1X)' },
    { k: 'guest', label: 'Guest SSID access', kind: 'select', opts: ['Same VLAN as staff', 'Isolated VLAN, no portal', 'Isolated VLAN with captive portal'], check: v => v === 'Isolated VLAN with captive portal', want: 'Isolated VLAN with captive portal' },
    { k: 'a', label: 'AP-1 2.4 GHz channel', kind: 'select', opts: ['1', '3', '6', '9', '11'], check: (v, s) => distinct(v, s, ['b', 'c']), want: '1, 6 or 11, different from the other APs' },
    { k: 'b', label: 'AP-2 2.4 GHz channel', kind: 'select', opts: ['1', '3', '6', '9', '11'], check: (v, s) => distinct(v, s, ['a', 'c']), want: '1, 6 or 11, different from the other APs' },
    { k: 'c', label: 'AP-3 2.4 GHz channel', kind: 'select', opts: ['1', '3', '6', '9', '11'], check: (v, s) => distinct(v, s, ['a', 'b']), want: '1, 6 or 11, different from the other APs' },
    { k: 'width', label: '5 GHz channel width', kind: 'select', opts: ['20 MHz', '40 MHz', '160 MHz'], check: v => v !== '160 MHz', want: '20 or 40 MHz (narrow channels leave more non-overlapping channels)' },
    { k: 'steer', label: 'Band steering', kind: 'select', opts: ['Off', 'On'], check: v => v === 'On', want: 'On' },
    { k: 'ant', label: 'Antenna type for ceiling APs', kind: 'select', opts: ['Omnidirectional', 'Directional (Yagi)'], check: v => v === 'Omnidirectional', want: 'Omnidirectional' },
  ],
  start: { sec: 'WPA2-PSK (TKIP)', guest: 'Same VLAN as staff', a: '6', b: '6', c: '6', width: '160 MHz', steer: 'Off', ant: 'Directional (Yagi)' } },

{ id: 'n1-media', exam: 'n1', obj: 'n1-1.5', mins: 4, type: 'match', title: 'Choose media and transceivers',
  brief: 'Choose the BEST cable, transceiver or connector for each job.',
  opts: ['Single-mode fibre', 'Multimode fibre', 'DAC (twinax)', 'QSFP', 'SFP', 'MPO', 'Cat 6a', 'Cat 8', 'RG-6 with F-type', 'BNC'],
  rows: [['10 Gbps between buildings 12 km apart', 'Single-mode fibre'], ['10 Gbps, 200 m inside one building, lowest optics cost', 'Multimode fibre'], ['Server to top-of-rack switch, 3 m, cheapest 25G', 'DAC (twinax)'], ['100 Gbps uplink port module', 'QSFP'], ['1/10 Gbps single-lane port module', 'SFP'], ['12-fibre connector for parallel optics', 'MPO'], ['10GBASE-T to desks, 90 m', 'Cat 6a'], ['40GBASE-T in a data-centre row, 25 m', 'Cat 8'], ['Cable modem to the provider’s coax', 'RG-6 with F-type'], ['Bayonet coax connector on older video gear', 'BNC']] },

{ id: 'n1-dns', exam: 'n1', obj: 'n1-3.4', mins: 4, type: 'match', title: 'DNS and DHCP services',
  brief: 'Pick the record, zone or service that does each job.',
  opts: ['A', 'AAAA', 'CNAME', 'MX', 'TXT', 'NS', 'PTR', 'DNSSEC', 'DoH/DoT', 'IP helper', 'SLAAC', 'PTP'],
  rows: [['Name to IPv4 address', 'A'], ['Name to IPv6 address', 'AAAA'], ['www as an alias for web01', 'CNAME'], ['Where mail for the domain is delivered', 'MX'], ['SPF list of allowed senders', 'TXT'], ['The zone’s authoritative name servers', 'NS'], ['IP address back to a name', 'PTR'], ['Verify answers have not been forged', 'DNSSEC'], ['Encrypt DNS queries for privacy', 'DoH/DoT'], ['Forward DHCP to a server on another subnet', 'IP helper'], ['IPv6 hosts build their own address', 'SLAAC'], ['Sub-microsecond clock sync', 'PTP']] },

{ id: 'n1-dr', exam: 'n1', obj: 'n1-3.3', mins: 4, type: 'match', title: 'Disaster recovery terms',
  brief: 'Match each statement to the right disaster recovery term.',
  opts: ['RPO', 'RTO', 'MTTR', 'MTBF', 'Hot site', 'Warm site', 'Cold site', 'Active-active', 'Active-passive', 'Tabletop exercise', 'Validation test'],
  rows: [['We can lose at most 30 minutes of data', 'RPO'], ['We must be running again within 4 hours', 'RTO'], ['On average a fix takes 2 hours', 'MTTR'], ['These drives run 1.2 million hours between failures', 'MTBF'], ['Live data, fail over in minutes', 'Hot site'], ['Equipment ready, restore from backups', 'Warm site'], ['Empty room with power and network', 'Cold site'], ['Both firewalls pass traffic all the time', 'Active-active'], ['Standby server waits to take over', 'Active-passive'], ['Talk through the plan around a table', 'Tabletop exercise'], ['Actually fail over to prove it works', 'Validation test']] },

{ id: 'n1-attacks', exam: 'n1', obj: 'n1-4.2', mins: 4, type: 'match', title: 'Name the attack and the defence',
  brief: 'Name each attack from what the logs show.',
  opts: ['DDoS', 'VLAN hopping', 'MAC flooding', 'ARP poisoning', 'DNS poisoning', 'Rogue DHCP', 'Rogue AP', 'Evil twin', 'Tailgating'],
  rows: [['Switch floods every frame out of every port after thousands of fake MACs appear', 'MAC flooding'], ['Hosts get a gateway of 192.168.1.250 from an unknown server', 'Rogue DHCP'], ['Frames arrive with two 802.1Q tags', 'VLAN hopping'], ['Gateway IP now maps to an attacker’s MAC in every ARP cache', 'ARP poisoning'], ['Resolver cache returns a fake IP for the bank', 'DNS poisoning'], ['Website down under traffic from 40,000 IoT devices', 'DDoS'], ['Consumer router found plugged into a desk port', 'Rogue AP'], ['Café SSID broadcast by a laptop in the corner', 'Evil twin'], ['Visitor follows staff through the badge door', 'Tailgating']] },

{ id: 'n1-counters', exam: 'n1', obj: 'n1-5.2', mins: 5, type: 'match', title: 'Diagnose interface problems',
  brief: 'Pick the MOST likely cause for each symptom on the switch.',
  opts: ['Bad cable or interference', 'Duplex mismatch', 'MTU mismatch', 'Port security violation', 'Shut down by an administrator', 'TX/RX transposed', 'PoE budget exceeded', 'Wrong PoE standard', 'Transceiver mismatch', 'Attenuation over distance'],
  rows: [['CRC errors climbing steadily on one port', 'Bad cable or interference'], ['Runts and late collisions after hard-coding speed', 'Duplex mismatch'], ['Giants after enabling jumbo frames on a server only', 'MTU mismatch'], ['Port err-disabled after a second laptop was plugged in', 'Port security violation'], ['Port shows administratively down', 'Shut down by an administrator'], ['New fibre link has no light either way', 'TX/RX transposed'], ['Seventh PoE camera will not power up', 'PoE budget exceeded'], ['802.3bt PTZ camera reboots on an 802.3af switch', 'Wrong PoE standard'], ['Multimode SR optic on single-mode fibre', 'Transceiver mismatch'], ['Unreliable link on a 130 m copper run', 'Attenuation over distance']] },

{ id: 'n1-services', exam: 'n1', obj: 'n1-5.3', mins: 4, type: 'match', title: 'Troubleshoot network services',
  brief: 'Pick the MOST likely cause for each report.',
  opts: ['Switching loop', 'Wrong root bridge', 'Incorrect VLAN assignment', 'ACL blocking traffic', 'Missing default route', 'DHCP pool exhausted', 'Incorrect default gateway', 'Duplicate IP address', 'Incorrect subnet mask'],
  rows: [['Broadcast storm right after a cable was added between two switches', 'Switching loop'], ['Traffic takes a long path through an old access switch acting as root', 'Wrong root bridge'], ['Moved printer gets an address in the wrong subnet', 'Incorrect VLAN assignment'], ['HTTPS to one server fails since a firewall rule change', 'ACL blocking traffic'], ['Router reaches internal subnets but not the internet', 'Missing default route'], ['New guests get 169.254 addresses; existing users are fine', 'DHCP pool exhausted'], ['PC reaches local hosts only', 'Incorrect default gateway'], ['Address conflict warning; server drops in and out', 'Duplicate IP address'], ['PC with /28 mask on a /24 LAN cannot reach some local hosts', 'Incorrect subnet mask']] },

{ id: 'n1-tools', exam: 'n1', obj: 'n1-5.5', mins: 5, type: 'match', title: 'Pick the tool or command',
  brief: 'Choose the BEST tool or command for each task.',
  opts: ['ping', 'traceroute', 'dig', 'tcpdump', 'netstat', 'arp', 'Nmap', 'LLDP/CDP', 'Visual fault locator', 'show mac-address-table', 'show interface', 'show power', 'show vlan'],
  rows: [['Find which switch port a phone is plugged into, from the phone', 'LLDP/CDP'], ['Find the break in a fibre patch cable', 'Visual fault locator'], ['List open ports on every host in a subnet', 'Nmap'], ['Capture packets on a headless Linux server', 'tcpdump'], ['See each hop to a remote site', 'traceroute'], ['Query an MX record in detail', 'dig'], ['Check speed, duplex and CRC counters on a port', 'show interface'], ['Which MAC address is on which port', 'show mac-address-table'], ['How much PoE budget is left', 'show power'], ['Which ports are in VLAN 30', 'show vlan'], ['IP-to-MAC table on a PC', 'arp'], ['Listening ports on a server', 'netstat']] },

{ id: 'n1-method', exam: 'n1', obj: 'n1-5.1', mins: 3, type: 'order', title: 'Order the troubleshooting steps',
  brief: 'Put the Network+ troubleshooting methodology in order.',
  items: ['Identify the problem', 'Establish a theory of probable cause', 'Test the theory to determine the cause', 'Establish a plan of action and identify potential effects', 'Implement the solution or escalate as necessary', 'Verify full system functionality and implement preventive measures', 'Document findings, actions, outcomes and lessons learned'] },
];
})();
