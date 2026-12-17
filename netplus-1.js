// Ops Lab · Network+ exam prep content: N10-009, domains 1 and 2. One entry per official exam objective, numbered as in
// CompTIA's objectives document (version 6.0): a short lesson (sec, key, tips) and practice questions (q).
// Question format: [question, options, explanation] or [question, options, nCorrect, explanation]; the first nCorrect
// options are the right answers and options are shuffled on screen. All questions are original, written for Ops Lab.
(window.OpsNetPlusObj = window.OpsNetPlusObj || []).push(
// ── 1.0 Networking concepts ─────────────────────────────────────────────────
{ id: 'n1-1.1', title: 'The OSI reference model', mins: 14,
  sum: 'The seven layers, what happens at each one and which devices and protocols live where.',
  sec: [
    ['The layers, bottom to top', [
      '<b>Layer 1 Physical</b>: bits on the wire or air: cables, connectors, voltages, light, radio. Devices: hubs, repeaters, media converters, transceivers.',
      '<b>Layer 2 Data link</b>: frames between devices on the same network, addressed by <b>MAC address</b>. Switches, bridges, wireless access points; 802.3 Ethernet, 802.11.',
      '<b>Layer 3 Network</b>: packets between networks, addressed by <b>IP address</b>; routing. Routers, layer 3 switches; IP, ICMP.',
      '<b>Layer 4 Transport</b>: end-to-end delivery and <b>port numbers</b>: TCP (segments, reliable) and UDP (datagrams, fast).',
      '<b>Layer 5 Session</b>: sets up, manages and tears down sessions between applications.',
      '<b>Layer 6 Presentation</b>: data formats, character encoding, compression and encryption (e.g. TLS is often placed here).',
      '<b>Layer 7 Application</b>: the protocols applications use: HTTP, DNS, SMTP, SSH.',
    ]],
    ['Using it', [
      'Memory aid, top down: <b>All People Seem To Need Data Processing</b> (7 to 1).',
      'Encapsulation: each layer wraps the data from the layer above (data → segment → packet → frame → bits).',
      'Troubleshoot bottom-up (cable and link light first) or top-down (the application first).',
    ]],
  ],
  key: [['L1', 'Physical: cables, hubs'], ['L2', 'Data link: MAC, switches'], ['L3', 'Network: IP, routers'], ['L4', 'Transport: TCP/UDP, ports'], ['L5', 'Session'], ['L6', 'Presentation: encryption, formats'], ['L7', 'Application: HTTP, DNS']],
  tips: ['MAC address = layer 2; IP address = layer 3; port number = layer 4.', 'A firewall rule on port 443 works at layer 4; a URL filter works at layer 7.'],
  q: [
    ['At which OSI layer does a switch forward traffic using MAC addresses?', ['Layer 2 (Data link)', 'Layer 1 (Physical)', 'Layer 3 (Network)', 'Layer 4 (Transport)'], 'Switches read MAC addresses in frames, which is layer 2.'],
    ['A router forwards packets based on destination IP addresses. Which layer is this?', ['Layer 3 (Network)', 'Layer 2 (Data link)', 'Layer 4 (Transport)', 'Layer 7 (Application)'], 'Routing by IP address happens at the network layer.'],
    ['TCP and UDP port numbers belong to which OSI layer?', ['Layer 4 (Transport)', 'Layer 3 (Network)', 'Layer 5 (Session)', 'Layer 6 (Presentation)'], 'The transport layer identifies applications by port and provides TCP or UDP delivery.'],
    ['A technician finds a damaged patch cable. Which OSI layer does this problem affect?', ['Layer 1 (Physical)', 'Layer 2 (Data link)', 'Layer 3 (Network)', 'Layer 7 (Application)'], 'Cables, connectors and signals are layer 1.'],
    ['Which OSI layer handles data formatting, character encoding and encryption so applications can read the data?', ['Layer 6 (Presentation)', 'Layer 5 (Session)', 'Layer 4 (Transport)', 'Layer 2 (Data link)'], 'The presentation layer translates formats, compresses and encrypts.'],
    ['Which TWO protocols operate at the Application layer (layer 7)? (Choose two.)', ['HTTP', 'DNS', 'TCP', 'IP', 'Ethernet'], 2, 'HTTP and DNS are application protocols; TCP is layer 4, IP layer 3 and Ethernet layer 2.'],
    ['What is the unit of data at layer 2?', ['Frame', 'Packet', 'Segment', 'Bit'], 'Layer 2 uses frames, layer 3 packets, layer 4 segments (TCP) or datagrams (UDP), and layer 1 bits.'],
    ['Which layer sets up, manages and ends the conversations between two applications?', ['Layer 5 (Session)', 'Layer 3 (Network)', 'Layer 1 (Physical)', 'Layer 6 (Presentation)'], 'The session layer manages sessions between applications.'],
  ] },

{ id: 'n1-1.2', title: 'Networking appliances, applications and functions', mins: 15,
  sum: 'Routers, switches, firewalls, IDS/IPS, load balancers, proxies, storage and wireless gear, plus CDN, VPN, QoS and TTL.',
  sec: [
    ['Physical and virtual appliances', [
      'Each can be a box or a virtual appliance: <b>router</b>, <b>switch</b>, <b>firewall</b> (filters by rules; next-generation firewalls inspect applications).',
      '<b>IDS</b> (intrusion detection system) watches traffic and <b>alerts</b>; it sits out of band, often on a mirrored port. <b>IPS</b> (prevention) sits <b>inline</b> and can <b>block</b> traffic.',
      '<b>Load balancer</b>: spreads requests across servers and checks their health. <b>Proxy</b>: makes requests for clients (forward proxy) or in front of servers (reverse proxy); caches and filters.',
      '<b>NAS</b> (network-attached storage): a file server appliance sharing files over SMB/NFS. <b>SAN</b> (storage area network): block storage for servers over Fibre Channel or iSCSI.',
      'Wireless: <b>access points (APs)</b> and a <b>wireless LAN controller</b> that manages many lightweight APs centrally.',
    ]],
    ['Applications and functions', [
      '<b>CDN</b> (content delivery network): copies of content cached on servers around the world, close to users.',
      '<b>VPN</b>: an encrypted tunnel across an untrusted network. <b>QoS</b> (quality of service): prioritise voice and video traffic.',
      '<b>TTL</b> (time to live): an IP packet\'s hop limit, reduced by one at each router so packets cannot loop forever (also the cache lifetime of a DNS record).',
    ]],
  ],
  key: [['IDS', 'Detects and alerts; out of band'], ['IPS', 'Inline; blocks'], ['NAS', 'File-level storage on the network'], ['SAN', 'Block-level storage network'], ['CDN', 'Content cached near users'], ['TTL', 'Hop limit / cache lifetime'], ['WLC', 'Manages lightweight APs']],
  tips: ['Must stop attacks automatically: IPS. Only report them: IDS.', 'Files over SMB = NAS; disks for servers = SAN.'],
  q: [
    ['A company wants a device that sits inline and automatically blocks traffic matching attack signatures. What should it deploy?', ['IPS', 'IDS', 'Load balancer', 'NAS'], 'An intrusion prevention system is inline and can drop malicious traffic; an IDS only alerts.'],
    ['A security team wants to analyse a copy of traffic from a switch’s mirrored port and receive alerts without affecting the traffic. Which device fits?', ['IDS', 'IPS', 'Proxy', 'Router'], 'An IDS works out of band on a copy of traffic and raises alerts.'],
    ['Users worldwide complain that a company’s videos load slowly from its single data centre. What would help MOST?', ['A content delivery network (CDN)', 'A NAS', 'A hub', 'A longer TTL on each packet'], 'A CDN caches content on servers close to users.'],
    ['Which storage solution gives servers block-level access to disks over a dedicated network such as Fibre Channel?', ['SAN', 'NAS', 'CDN', 'Proxy'], 'A SAN presents block storage to servers; a NAS shares files.'],
    ['A small office wants a single appliance that shares folders to Windows and macOS users over SMB. What should it buy?', ['NAS', 'SAN', 'IPS', 'Wireless LAN controller'], 'A NAS is a file server appliance.'],
    ['What is the purpose of the TTL field in an IP packet?', ['It limits how many routers a packet can pass through, preventing endless loops', 'It sets the packet’s priority for QoS', 'It holds the packet’s encryption key', 'It records the source MAC address'], 'Each router decrements TTL; at zero the packet is dropped.'],
    ['A company has 60 access points and wants to configure and update them all from one place. What does it need?', ['A wireless LAN controller with lightweight APs', 'Autonomous APs configured one by one', 'A NAS', 'A CDN'], 'A controller manages lightweight APs centrally.'],
    ['Which TWO functions does a load balancer commonly provide? (Choose two.)', ['Distributing requests across several servers', 'Health checks that stop sending traffic to failed servers', 'Assigning IP addresses to clients', 'Translating names to IP addresses', 'Storing file shares'], 2, 'Load balancers spread load and remove unhealthy servers from the pool.'],
  ] },

{ id: 'n1-1.3', title: 'Cloud concepts and connectivity', mins: 14,
  sum: 'Virtual networks in the cloud, how to connect to them, and the cloud models.',
  sec: [
    ['Cloud networking', [
      '<b>NFV</b> (network functions virtualization): routers, firewalls and load balancers run as software instead of dedicated hardware.',
      '<b>VPC</b> (virtual private cloud): your own isolated network inside a public cloud, with subnets and route tables.',
      '<b>Network security groups</b>: stateful firewall rules attached to instances or interfaces. <b>Network security lists</b> (network ACLs): rules applied to a whole subnet, often stateless.',
      '<b>Internet gateway</b>: lets a VPC\'s public subnets reach the internet. <b>NAT gateway</b>: lets private subnets reach out to the internet without being reachable from it.',
    ]],
    ['Connecting to the cloud', [
      '<b>VPN</b> over the internet: quick and cheap, but shares the internet\'s performance.',
      '<b>Direct Connect</b> (dedicated private link from your data centre to the provider): consistent bandwidth and latency, higher cost.',
    ]],
    ['Models and characteristics', [
      'Deployment: <b>public</b>, <b>private</b>, <b>hybrid</b>. Service: <b>SaaS</b>, <b>IaaS</b>, <b>PaaS</b>.',
      '<b>Scalability</b>: ability to grow (up or out). <b>Elasticity</b>: growing and shrinking automatically with demand. <b>Multitenancy</b>: many customers on shared infrastructure, isolated logically.',
    ]],
  ],
  key: [['NFV', 'Network functions as software'], ['VPC', 'Private network in a public cloud'], ['Security group', 'Instance-level firewall'], ['Security list / NACL', 'Subnet-level rules'], ['NAT gateway', 'Private subnet out to internet'], ['Direct Connect', 'Dedicated link to the cloud']],
  tips: ['Private servers need updates from the internet but must not be reachable: NAT gateway.', 'Need predictable bandwidth to the cloud: Direct Connect, not VPN.'],
  q: [
    ['Cloud servers in a private subnet need to download updates from the internet but must not accept inbound connections from it. What should be added?', ['A NAT gateway', 'An internet gateway attached to the private subnet', 'A CDN', 'A load balancer'], 'A NAT gateway allows outbound-only internet access for private subnets.'],
    ['A company needs consistent, high-bandwidth, low-latency connectivity from its data centre to its cloud provider, without using the internet. What should it use?', ['A Direct Connect (dedicated) link', 'A site-to-site VPN over the internet', 'A captive portal', 'NFV'], 'Dedicated connections bypass the internet for predictable performance.'],
    ['What is a virtual private cloud (VPC)?', ['A logically isolated network for one customer inside a public cloud', 'A private data centre owned by the customer', 'A VPN client', 'A type of SaaS application'], 'A VPC is your own isolated virtual network in a public cloud.'],
    ['Which cloud control acts as a stateful firewall attached to individual instances?', ['Network security group', 'Network security list applied to a subnet', 'Internet gateway', 'Direct Connect'], 'Security groups attach to instances or interfaces and are stateful.'],
    ['Running firewalls and routers as software on standard servers instead of dedicated hardware is called what?', ['Network functions virtualization (NFV)', 'Multitenancy', 'Direct Connect', 'Spine and leaf'], 'NFV virtualises network functions.'],
    ['An online shop’s web tier adds servers automatically during a sale and removes them afterwards. Which characteristic is this?', ['Elasticity', 'Multitenancy', 'Data locality', 'Direct Connect'], 'Elasticity is automatic scaling up and down with demand.'],
    ['Which TWO statements about cloud connectivity are correct? (Choose two.)', ['A VPN to the cloud is quick to set up but shares internet performance', 'A dedicated connection gives more consistent latency than a VPN', 'An internet gateway makes private subnets unreachable', 'A NAT gateway allows inbound connections to private servers', 'Direct Connect always travels over the public internet'], 2, 'VPNs are cheap and quick; dedicated links give predictable performance.'],
  ] },

{ id: 'n1-1.4', title: 'Ports, protocols, services and traffic types', mins: 18,
  sum: 'The Network+ port list, the IP protocol types including IPsec and GRE, and unicast, multicast, anycast and broadcast.',
  sec: [
    ['Ports to memorise', [
      '<b>20/21</b> FTP · <b>22</b> SSH and SFTP · <b>23</b> Telnet · <b>25</b> SMTP · <b>53</b> DNS · <b>67/68</b> DHCP · <b>69</b> TFTP · <b>80</b> HTTP',
      '<b>123</b> NTP · <b>161/162</b> SNMP (queries/traps) · <b>389</b> LDAP · <b>443</b> HTTPS · <b>445</b> SMB · <b>514</b> Syslog',
      '<b>587</b> SMTPS (mail submission with TLS) · <b>636</b> LDAPS · <b>1433</b> Microsoft SQL Server · <b>3389</b> RDP · <b>5060/5061</b> SIP (VoIP signalling; 5061 is SIP over TLS)',
    ]],
    ['IP protocol types', [
      '<b>ICMP</b>: control and error messages; ping and traceroute use it. No ports.',
      '<b>TCP</b>: connection-oriented and reliable. <b>UDP</b>: connectionless and fast (DNS queries, DHCP, TFTP, SNMP, syslog, NTP, VoIP media).',
      '<b>GRE</b> (generic routing encapsulation): tunnels other protocols inside IP; not encrypted on its own.',
      '<b>IPsec</b>: encrypts and authenticates IP traffic for VPNs. <b>AH</b> (authentication header) gives integrity and authentication but no encryption; <b>ESP</b> (encapsulating security payload) adds encryption; <b>IKE</b> (internet key exchange) negotiates the keys.',
    ]],
    ['Traffic types', [
      '<b>Unicast</b>: one to one. <b>Multicast</b>: one to a group that joined (224.0.0.0/4). <b>Anycast</b>: one to the nearest of several hosts sharing an address (used by DNS root servers and CDNs). <b>Broadcast</b>: one to all on the local network (IPv4 only; IPv6 has none).',
    ]],
  ],
  key: [['69', 'TFTP'], ['123', 'NTP'], ['161/162', 'SNMP'], ['514', 'Syslog'], ['587', 'SMTPS'], ['636', 'LDAPS'], ['1433', 'SQL Server'], ['5060/5061', 'SIP'], ['ESP', 'IPsec encryption'], ['AH', 'IPsec integrity, no encryption']],
  tips: ['Encrypted IPsec needs ESP; AH alone does not encrypt.', 'IPv6 has no broadcast: it uses multicast and anycast.'],
  q: [
    ['A VoIP phone system’s signalling uses which ports?', ['5060/5061', '1433', '636', '514'], 'SIP uses 5060 (unencrypted) and 5061 (TLS).'],
    ['A firewall must allow switches to send log messages to a central syslog server. Which port is needed?', ['514', '162', '123', '69'], 'Syslog uses UDP 514 by default.'],
    ['An application connects to a Microsoft SQL Server database. Which port does it use by default?', ['1433', '3389', '389', '445'], 'Microsoft SQL Server listens on TCP 1433.'],
    ['Which port is used for LDAP over TLS/SSL?', ['636', '389', '587', '443'], 'LDAPS uses 636; plain LDAP uses 389.'],
    ['Network devices download firmware from a simple file transfer service with no authentication over UDP. Which protocol and port?', ['TFTP on 69', 'FTP on 21', 'SFTP on 22', 'SMB on 445'], 'Trivial FTP uses UDP 69 and has no authentication.'],
    ['Which IPsec component provides encryption of the payload?', ['ESP', 'AH', 'IKE', 'GRE'], 'ESP encrypts; AH only authenticates and protects integrity; IKE negotiates keys.'],
    ['A video stream is sent once and received only by hosts that have joined a group. What traffic type is this?', ['Multicast', 'Broadcast', 'Unicast', 'Anycast'], 'Multicast delivers to subscribed group members.'],
    ['Several DNS servers around the world share the same IP address, and clients reach the nearest one. What is this?', ['Anycast', 'Multicast', 'Broadcast', 'Unicast'], 'Anycast routes to the nearest of several hosts sharing an address.'],
    ['Which TWO protocols use UDP? (Choose two.)', ['NTP', 'SNMP', 'SSH', 'HTTPS', 'SMB'], 2, 'NTP (123) and SNMP (161/162) use UDP.'],
  ] },

{ id: 'n1-1.5', title: 'Transmission media and transceivers', mins: 16,
  sum: 'Wireless and wired media, fibre types, DAC and coax, transceivers and every connector on the list.',
  sec: [
    ['Wireless and wired media', [
      'Wireless: <b>802.11</b> Wi-Fi, <b>cellular</b> (4G/5G) and <b>satellite</b>.',
      'Wired <b>802.3</b> Ethernet standards, e.g. 1000BASE-T (1 Gbps copper), 10GBASE-T, 10GBASE-SR/LR (fibre).',
      'Copper categories and speeds: <b>Cat 5e</b> 1 Gbps; <b>Cat 6</b> 1 Gbps (10 Gbps to about 55 m); <b>Cat 6a</b> 10 Gbps to 100 m; <b>Cat 7</b> 10 Gbps shielded; <b>Cat 8</b> 25/40 Gbps to 30 m (data centre).',
      '<b>Single-mode fibre</b>: narrow core, laser, kilometres. <b>Multimode</b>: wider core, LED/VCSEL, shorter runs, cheaper optics.',
      '<b>DAC</b> (direct attach copper): <b>twinaxial</b> cable with transceivers built on each end; cheap, short links between switches and servers in a rack.',
      '<b>Coaxial</b> cable (RG-6) for cable broadband. <b>Plenum</b> cable for air-handling spaces; <b>non-plenum</b> (PVC) elsewhere.',
    ]],
    ['Transceivers', [
      'Protocols: <b>Ethernet</b> or <b>Fibre Channel</b> (storage networks).',
      'Form factors: <b>SFP</b>/SFP+ (1/10/25 Gbps) and <b>QSFP</b>/QSFP28 (four lanes: 40/100 Gbps). Both ends must match in type, wavelength and fibre mode.',
    ]],
    ['Connectors', [
      'Fibre: <b>SC</b> (square, push-pull), <b>LC</b> (small, latch), <b>ST</b> (round, bayonet twist), <b>MPO</b> (multi-fibre push-on: 12 or more fibres in one connector for 40/100 Gbps).',
      'Copper: <b>RJ45</b> (Ethernet), <b>RJ11</b> (phone/DSL), <b>F-type</b> (coax, screw-on), <b>BNC</b> (coax, bayonet; older networks and video).',
    ]],
  ],
  key: [['Single-mode', 'Long distance, laser'], ['Multimode', 'Short distance, cheaper'], ['DAC / twinax', 'Short in-rack copper links'], ['SFP', 'Single-lane transceiver'], ['QSFP', 'Four-lane: 40/100 Gbps'], ['MPO', 'Many fibres in one connector'], ['BNC', 'Bayonet coax connector'], ['Cat 8', '25/40 Gbps, 30 m']],
  tips: ['10 km between buildings: single-mode fibre.', 'Cheapest 10G link between a switch and a server in the same rack: DAC.', '40/100G over parallel fibre: QSFP with MPO.'],
  q: [
    ['Two buildings are 8 km apart. Which medium should connect them?', ['Single-mode fibre', 'Multimode fibre', 'Cat 6a', 'Twinax DAC'], 'Single-mode fibre carries signals for many kilometres.'],
    ['What is the cheapest common way to connect a top-of-rack switch to a server 2 m away at 10 Gbps?', ['A direct attach copper (twinax) cable', 'Single-mode fibre with LR optics', 'Coax with F-type connectors', 'Cat 5e'], 'DAC cables have transceivers built in and are cheap for short runs.'],
    ['Which transceiver form factor carries four lanes for 40 or 100 Gbps links?', ['QSFP', 'SFP', 'RJ45', 'BNC'], 'Quad SFP combines four lanes.'],
    ['Which fibre connector holds 12 or more fibres in one rectangular connector?', ['MPO', 'LC', 'ST', 'SC'], 'Multi-fibre push-on connectors carry many fibres, used for parallel optics.'],
    ['A link fails after a technician connects a multimode SFP to single-mode fibre on one end. What is the problem?', ['Transceiver and fibre type mismatch', 'Wrong VLAN', 'Duplex mismatch', 'An expired DHCP lease'], 'Optics must match the fibre mode and wavelength on both ends.'],
    ['Which connector uses a bayonet twist-lock on coaxial cable?', ['BNC', 'F-type', 'RJ11', 'LC'], 'BNC is a bayonet coax connector; F-type screws on.'],
    ['Which copper category supports 25 or 40 Gbps over short data-centre runs of up to 30 m?', ['Cat 8', 'Cat 5e', 'Cat 6', 'Cat 3'], 'Cat 8 is built for 25/40GBASE-T up to 30 m.'],
    ['Which TWO fibre connectors are small form factor or push-pull types commonly seen on patch panels? (Choose two.)', ['LC', 'SC', 'BNC', 'RJ11', 'F-type'], 2, 'LC and SC are common fibre connectors; BNC and F-type are coax; RJ11 is phone.'],
  ] },

{ id: 'n1-1.6', title: 'Network topologies, architectures and types', mins: 13,
  sum: 'Mesh, star, hybrid and point-to-point; spine and leaf; the three-tier model and collapsed core; north-south and east-west traffic.',
  sec: [
    ['Topologies', [
      '<b>Star / hub and spoke</b>: everything connects to a central switch or site; simple, but the centre is a single point of failure.',
      '<b>Mesh</b>: many paths between nodes (full or partial); very resilient, more cabling or links. <b>Hybrid</b>: a mix. <b>Point to point</b>: one link between two endpoints.',
    ]],
    ['Architectures', [
      '<b>Three-tier hierarchical</b>: <b>core</b> (fast backbone), <b>distribution</b> (routing, policy, aggregation), <b>access</b> (where users and devices connect).',
      '<b>Collapsed core</b>: core and distribution combined in one layer; common in smaller campuses.',
      '<b>Spine and leaf</b>: data-centre design where every leaf (top-of-rack) switch connects to every spine switch; any server is the same number of hops from any other, giving predictable latency.',
    ]],
    ['Traffic flows', [
      '<b>North-south</b>: traffic entering or leaving the data centre (clients to servers, internet). <b>East-west</b>: traffic between servers inside the data centre.',
    ]],
  ],
  key: [['Star', 'Central device; single point of failure'], ['Mesh', 'Many paths; resilient'], ['Core', 'High-speed backbone'], ['Distribution', 'Aggregation and policy'], ['Access', 'Where end devices connect'], ['Spine and leaf', 'Every leaf to every spine'], ['East-west', 'Server to server inside the DC']],
  tips: ['Lots of server-to-server traffic in a data centre: spine and leaf.', 'Small campus, two layers: collapsed core.'],
  q: [
    ['A data centre wants predictable, low latency for heavy server-to-server traffic, with every top-of-rack switch connected to every core switch. Which architecture is this?', ['Spine and leaf', 'Three-tier hierarchical', 'Star', 'Point to point'], 'In spine and leaf every leaf connects to every spine.'],
    ['In the three-tier model, where do user PCs and phones connect?', ['Access layer', 'Distribution layer', 'Core layer', 'Spine layer'], 'End devices connect at the access layer.'],
    ['A small campus combines the core and distribution layers into one pair of switches. What is this design called?', ['Collapsed core', 'Spine and leaf', 'Full mesh', 'Hub and spoke'], 'A collapsed core merges core and distribution.'],
    ['Traffic between a web server and a database server in the same data centre is described as what?', ['East-west', 'North-south', 'Broadcast', 'Out of band'], 'East-west traffic stays inside the data centre.'],
    ['Branch offices all connect to head office but not to each other. Which topology is this?', ['Hub and spoke (star)', 'Full mesh', 'Ring', 'Spine and leaf'], 'Each spoke connects only to the hub.'],
    ['Which topology offers the MOST redundancy because every node connects to every other node?', ['Full mesh', 'Star', 'Point to point', 'Collapsed core'], 'A full mesh has a direct link between every pair of nodes.'],
    ['Which layer of the three-tier model provides a fast backbone between distribution blocks?', ['Core', 'Access', 'Leaf', 'Presentation'], 'The core layer is the high-speed backbone.'],
  ] },

{ id: 'n1-1.7', title: 'IPv4 addressing and subnetting', mins: 20,
  sum: 'Public and private ranges, special addresses, classes, CIDR and VLSM, and how to subnet quickly.',
  sec: [
    ['Special and private addresses', [
      '<b>RFC 1918</b> private ranges: <b>10.0.0.0/8</b>, <b>172.16.0.0/12</b> (172.16–172.31), <b>192.168.0.0/16</b>. Not routed on the internet.',
      '<b>APIPA</b> 169.254.0.0/16: self-assigned when DHCP fails. <b>Loopback</b> 127.0.0.0/8 (localhost, 127.0.0.1).',
    ]],
    ['Classes (historic, still tested)', [
      '<b>A</b> 1–126 (default /8) · <b>B</b> 128–191 (/16) · <b>C</b> 192–223 (/24) · <b>D</b> 224–239 multicast · <b>E</b> 240–255 experimental.',
    ]],
    ['CIDR and subnetting', [
      '<b>CIDR</b> writes the mask as a prefix length: /24 = 255.255.255.0, /26 = 255.255.255.192, /30 = 255.255.255.252.',
      'Usable hosts = 2<sup>host bits</sup> − 2. /24 → 254, /25 → 126, /26 → 62, /27 → 30, /28 → 14, /29 → 6, /30 → 2.',
      'Block size = 256 − the interesting mask octet. For /26 (192) the block is 64: subnets start at .0, .64, .128, .192.',
      'Example: 192.168.10.77/26 → network 192.168.10.64, first host .65, last host .126, broadcast .127.',
      '<b>VLSM</b> (variable-length subnet masking): different-size subnets from one block, e.g. /26 for a user LAN and /30 for point-to-point links.',
      '<b>/31</b> is used for point-to-point links (no broadcast); <b>/32</b> is a single host.',
    ]],
  ],
  key: [['10/8, 172.16/12, 192.168/16', 'RFC 1918 private'], ['169.254/16', 'APIPA'], ['127/8', 'Loopback'], ['/26', '255.255.255.192; 62 hosts'], ['/27', '255.255.255.224; 30 hosts'], ['/28', '255.255.255.240; 14 hosts'], ['/30', '255.255.255.252; 2 hosts'], ['Class D', '224–239 multicast']],
  tips: ['Find the block size, then the multiple of it at or below the address: that is the network.', 'Need 50 hosts? /26 (62). Need 2 hosts on a router link? /30.'],
  q: [
    ['What is the network address of 192.168.10.77/26?', ['192.168.10.64', '192.168.10.0', '192.168.10.76', '192.168.10.128'], 'A /26 has a block size of 64, so .77 falls in the .64 subnet.'],
    ['What is the broadcast address of 172.16.5.130/25?', ['172.16.5.255', '172.16.5.127', '172.16.5.128', '172.16.255.255'], 'A /25 splits at .128; the .128 subnet broadcasts on .255.'],
    ['How many usable host addresses does a /27 subnet provide?', ['30', '32', '62', '14'], '2^5 − 2 = 30.'],
    ['Which subnet mask should be used for a point-to-point router link that needs exactly two usable addresses, using traditional subnetting?', ['255.255.255.252 (/30)', '255.255.255.248 (/29)', '255.255.255.0 (/24)', '255.255.255.240 (/28)'], 'A /30 gives two usable hosts.'],
    ['Which address is a private RFC 1918 address?', ['172.30.8.1', '172.32.8.1', '192.169.0.1', '11.0.0.1'], '172.16.0.0–172.31.255.255 is private.'],
    ['A department needs 50 hosts. Which is the SMALLEST subnet that fits?', ['/26', '/27', '/25', '/28'], 'A /26 has 62 usable hosts; a /27 only 30.'],
    ['Which address range is Class D, used for multicast?', ['224.0.0.0 to 239.255.255.255', '192.0.0.0 to 223.255.255.255', '240.0.0.0 to 255.255.255.255', '128.0.0.0 to 191.255.255.255'], 'Class D is 224–239.'],
    ['A network designer uses /26 subnets for user LANs and /30 subnets for router links, all carved from 10.1.0.0/16. What is this technique?', ['VLSM', 'APIPA', 'NAT64', 'Classful addressing'], 'Variable-length subnet masking uses different mask lengths within one block.'],
    ['Which TWO addresses are NOT routable on the public internet? (Choose two.)', ['169.254.20.5', '127.0.0.1', '8.8.4.4', '1.1.1.1', '23.45.67.89'], 2, 'APIPA and loopback addresses are never routed on the internet.'],
  ] },

{ id: 'n1-1.8', title: 'Evolving use cases for modern networks', mins: 17,
  sum: 'SDN and SD-WAN, VXLAN, zero trust, SASE/SSE, infrastructure as code, and IPv6 migration.',
  sec: [
    ['SDN and SD-WAN', [
      '<b>SDN</b> separates the control plane (decisions) from the data plane (forwarding) and manages the network centrally in software.',
      '<b>SD-WAN</b> builds a WAN over any mix of links (broadband, MPLS, 5G): <b>transport agnostic</b>, <b>application aware</b> (sends voice over the best link), <b>zero-touch provisioning</b> (branch devices configure themselves when plugged in) and <b>central policy management</b>.',
    ]],
    ['VXLAN', [
      '<b>VXLAN</b> carries <b>layer 2</b> frames inside UDP packets across a layer 3 network (<b>layer 2 encapsulation</b>), with up to 16 million segments instead of 4,094 VLANs. Used for <b>data center interconnect (DCI)</b> and multi-tenant data centres.',
    ]],
    ['Zero trust and SASE', [
      '<b>Zero trust architecture (ZTA)</b>: never trust because of location; every request gets <b>policy-based authentication</b> and <b>authorization</b>, with <b>least privilege access</b>.',
      '<b>SASE</b> (secure access service edge) combines SD-WAN with cloud-delivered security. <b>SSE</b> (security service edge) is the security part alone: secure web gateway, CASB, zero trust network access.',
    ]],
    ['Infrastructure as code', [
      '<b>IaC</b> defines network and server configuration in files. <b>Automation</b> with <b>playbooks/templates/reusable tasks</b>; detects <b>configuration drift</b> and enforces <b>compliance</b>; handles <b>upgrades</b>; uses <b>dynamic inventories</b> (lists of devices pulled live from a source).',
      '<b>Source control</b> (e.g. Git): <b>version control</b>, a <b>central repository</b>, <b>branching</b> for changes, and <b>conflict identification</b> when two people change the same thing.',
    ]],
    ['IPv6 adoption', [
      'IPv6 (128-bit) solves <b>IPv4 address exhaustion</b>. Compatibility: <b>dual stack</b> (both protocols on each device), <b>tunneling</b> IPv6 inside IPv4 (e.g. 6to4), and <b>NAT64</b> (lets IPv6-only clients reach IPv4 servers).',
    ]],
  ],
  key: [['SD-WAN', 'Transport-agnostic, app-aware WAN'], ['Zero-touch provisioning', 'Devices configure themselves'], ['VXLAN', 'L2 over L3; 16M segments'], ['ZTA', 'Verify every request'], ['SASE', 'SD-WAN + cloud security'], ['IaC', 'Config as code'], ['Configuration drift', 'Live config differs from the code'], ['NAT64', 'IPv6 clients to IPv4 servers']],
  tips: ['Branch box ships to a shop and configures itself: zero-touch provisioning.', 'Stretch layer 2 between data centres: VXLAN.'],
  q: [
    ['A retailer ships SD-WAN appliances to 200 stores; staff plug them in and they download their configuration automatically. What feature is this?', ['Zero-touch provisioning', 'Configuration drift', 'Dual stack', 'Spanning tree'], 'Zero-touch provisioning configures devices automatically from a central controller.'],
    ['An SD-WAN sends voice calls over the link with the lowest latency and bulk backups over cheaper broadband. Which feature is this?', ['Application awareness', 'Transport agnosticism only', 'NAT64', 'VXLAN'], 'Application-aware routing picks links per application.'],
    ['A company needs to extend layer 2 segments between two data centres across a routed network and needs more than 4,094 segments. What should it use?', ['VXLAN', 'More 802.1Q VLANs', 'GRE without encapsulation', 'APIPA'], 'VXLAN encapsulates layer 2 in UDP and supports about 16 million segments.'],
    ['Which principle states that no user or device is trusted just because it is inside the network?', ['Zero trust', 'Defence in depth', 'Implicit trust', 'Dual stack'], 'Zero trust verifies every request with policy-based authentication and authorization.'],
    ['A switch’s live configuration no longer matches the version stored in the IaC repository because someone changed it by hand. What is this called?', ['Configuration drift', 'Branching', 'Dynamic inventory', 'Zero-touch provisioning'], 'Drift is the gap between the declared and actual configuration.'],
    ['Which service combines SD-WAN networking with cloud-delivered security such as secure web gateways and zero trust network access?', ['SASE', 'NFV', 'VXLAN', 'SLAAC'], 'Secure access service edge merges networking and security in the cloud.'],
    ['IPv6-only mobile clients must reach a website that only has an IPv4 address. Which technology allows this?', ['NAT64', 'Dual stack on the client only', 'APIPA', 'Port mirroring'], 'NAT64 translates between IPv6 clients and IPv4 servers.'],
    ['Which TWO are benefits of keeping network configuration in source control? (Choose two.)', ['Version history to see and roll back changes', 'Conflict identification when two engineers change the same file', 'Faster cable speeds', 'Automatic IPv4 address exhaustion relief', 'Removing the need for authentication'], 2, 'Source control keeps versions, branches and flags conflicting changes.'],
  ] },

// ── 2.0 Network implementation ──────────────────────────────────────────────
{ id: 'n1-2.1', title: 'Routing technologies', mins: 17,
  sum: 'Static and dynamic routing, BGP, EIGRP and OSPF, how routers choose a route, NAT and PAT, FHRP, VIPs and subinterfaces.',
  sec: [
    ['Static and dynamic routing', [
      '<b>Static routes</b> are entered by hand: simple and predictable, but they do not adapt to failures. A <b>default route</b> (0.0.0.0/0) sends everything not otherwise known to one next hop.',
      '<b>Dynamic routing</b> protocols learn routes and adapt: <b>OSPF</b> (open standard link-state, uses cost based on bandwidth, areas), <b>EIGRP</b> (Cisco advanced distance-vector, fast convergence), <b>BGP</b> (path-vector; routes between autonomous systems on the internet and for multi-homed ISPs).',
    ]],
    ['How a router picks a route', [
      '1. <b>Prefix length</b>: the most specific match (longest prefix) wins, e.g. /27 over /24.',
      '2. <b>Administrative distance</b>: if two sources offer the same prefix, the more trusted wins (lower is better: connected 0, static 1, eBGP 20, EIGRP 90, OSPF 110).',
      '3. <b>Metric</b>: within one protocol, the lowest metric (cost, hops) wins.',
    ]],
    ['Translation and redundancy', [
      '<b>NAT</b>: translates private addresses to public ones. <b>PAT</b> (NAT overload): many inside hosts share one public IP, told apart by port numbers.',
      '<b>FHRP</b> (first hop redundancy protocol, e.g. VRRP, HSRP): two routers share a <b>virtual IP (VIP)</b> used as the default gateway, so the gateway survives a router failure.',
      '<b>Subinterfaces</b>: one physical router interface split into logical interfaces, one per VLAN (router on a stick, with 802.1Q tags).',
    ]],
  ],
  key: [['Longest prefix', 'Most specific route wins first'], ['AD', 'Trust of the route source; lower wins'], ['Metric', 'Best path within a protocol'], ['OSPF', 'Link-state, cost'], ['BGP', 'Between autonomous systems'], ['PAT', 'Many to one IP by port'], ['FHRP / VIP', 'Redundant default gateway'], ['Subinterface', 'One per VLAN on one port']],
  tips: ['Order of route selection: prefix length, then AD, then metric.', 'Internet routing between ISPs: BGP.'],
  q: [
    ['A router has routes to 10.1.0.0/16 via R1 and 10.1.5.0/24 via R2. Where does it send traffic for 10.1.5.20?', ['R2, because the /24 is the longest prefix match', 'R1, because it was learned first', 'Both, load-balanced', 'Neither; it drops the packet'], 'The most specific (longest) prefix wins.'],
    ['A router learns the same prefix from OSPF and from a static route. Which is installed, by default?', ['The static route, because its administrative distance is lower', 'The OSPF route, because it has a metric', 'Both, always', 'Whichever is newer'], 'Static routes have AD 1; OSPF has 110.'],
    ['Which routing protocol exchanges routes between autonomous systems on the internet?', ['BGP', 'OSPF', 'EIGRP', 'RIP'], 'BGP is the exterior gateway protocol of the internet.'],
    ['Two routers share the virtual IP 192.168.1.1 so hosts keep a working default gateway if one router fails. What provides this?', ['A first hop redundancy protocol', 'PAT', 'A subinterface', 'BGP'], 'FHRPs such as VRRP and HSRP present a shared virtual gateway.'],
    ['An office of 80 users reaches the internet through a single public IP address, with connections told apart by port numbers. What is this?', ['PAT (NAT overload)', 'Static NAT', 'BGP', 'Anycast'], 'Port address translation maps many internal hosts to one address.'],
    ['A router has one physical interface to a switch trunk and must route between VLANs 10, 20 and 30. What should be configured?', ['Subinterfaces with 802.1Q tags, one per VLAN', 'Three static default routes', 'An FHRP', 'A loopback interface'], 'Router on a stick uses one subinterface per VLAN.'],
    ['Which open-standard link-state protocol uses cost based on bandwidth and divides networks into areas?', ['OSPF', 'EIGRP', 'BGP', 'STP'], 'OSPF is link-state and uses areas and cost.'],
    ['Within a single routing protocol, how does a router choose between two paths to the same prefix?', ['The lower metric wins', 'The higher administrative distance wins', 'The shorter prefix wins', 'The path with more hops wins'], 'The metric breaks ties within a protocol.'],
  ] },

{ id: 'n1-2.2', title: 'Switching technologies and features', mins: 17,
  sum: 'VLANs, SVIs, native and voice VLANs, 802.1Q trunks, link aggregation, speed and duplex, spanning tree and MTU.',
  sec: [
    ['VLANs', [
      'The <b>VLAN database</b> holds the VLANs on a switch (IDs 1–4094). An <b>SVI</b> (switch virtual interface) is a layer 3 interface for a VLAN, used for management or inter-VLAN routing on a layer 3 switch.',
      '<b>Access ports</b> carry one VLAN, untagged. <b>Trunk ports</b> carry many VLANs, using <b>802.1Q tagging</b>.',
      'The <b>native VLAN</b> is the one VLAN sent untagged on a trunk; it must match on both ends. Change it from VLAN 1 for security.',
      '<b>Voice VLAN</b>: a port can carry a PC on the data VLAN and an IP phone on a separate tagged voice VLAN.',
    ]],
    ['Interfaces', [
      '<b>Link aggregation</b> (LACP, 802.3ad): bundle several links into one logical link for bandwidth and redundancy.',
      '<b>Speed</b> and <b>duplex</b> must match on both ends; a duplex mismatch causes late collisions and slow, error-filled links.',
    ]],
    ['Spanning tree and MTU', [
      '<b>Spanning Tree Protocol</b> (802.1D, RSTP 802.1w) blocks redundant paths to prevent <b>switching loops</b> and broadcast storms. It elects a <b>root bridge</b> (lowest bridge ID) and puts ports into roles (root, designated, blocking/alternate).',
      '<b>MTU</b>: the largest frame payload, 1500 bytes by default. <b>Jumbo frames</b> (up to about 9000 bytes) improve storage and data-centre throughput, but every device on the path must support them.',
    ]],
  ],
  key: [['802.1Q', 'VLAN tagging on trunks'], ['Native VLAN', 'Untagged VLAN on a trunk'], ['Voice VLAN', 'Separate VLAN for IP phones'], ['SVI', 'Layer 3 interface for a VLAN'], ['LACP', 'Link aggregation'], ['STP', 'Prevents loops'], ['Jumbo frames', 'MTU about 9000']],
  tips: ['Native VLAN mismatch: traffic leaks between VLANs and switches log errors.', 'Slow link with many errors after setting speed by hand: duplex mismatch.'],
  q: [
    ['A link between two switches must carry VLANs 10, 20 and 30. What should the ports be configured as?', ['802.1Q trunk ports', 'Access ports in VLAN 10', 'Mirrored ports', 'Jumbo frame ports'], 'Trunks carry multiple VLANs with 802.1Q tags.'],
    ['An IP phone and a PC share one wall jack; the phone traffic must be in its own VLAN. What should be configured on the switch port?', ['A data VLAN plus a voice VLAN', 'A native VLAN of 1', 'Link aggregation', 'Port mirroring'], 'Voice VLANs separate phone traffic on the same access port.'],
    ['Users on a layer 3 switch need routing between VLAN 10 and VLAN 20. What should be created?', ['An SVI for each VLAN', 'A second native VLAN', 'A loopback cable', 'An STP root bridge'], 'Switch virtual interfaces route between VLANs on a layer 3 switch.'],
    ['Two switches are connected by four cables, but only one link is forwarding. What is the most likely reason?', ['Spanning tree is blocking the redundant links to prevent a loop', 'The VLAN database is full', 'The MTU is too high', 'The cables are crossover'], 'STP blocks redundant paths; use link aggregation to use them all.'],
    ['An administrator wants to combine two 10 Gbps links to a server into one logical 20 Gbps link with redundancy. What should be used?', ['Link aggregation (LACP)', 'Spanning tree', 'A voice VLAN', 'A subinterface'], 'LACP bundles links into one logical interface.'],
    ['A storage network enables an MTU of 9000 bytes for better throughput. What is this called?', ['Jumbo frames', 'Runts', 'Giants on purpose', 'Port security'], 'Jumbo frames are frames larger than the standard 1500-byte MTU.'],
    ['After an engineer hard-codes one switch port to 100 Mbps full duplex while the PC auto-negotiates, the link is slow with many late collisions. What is wrong?', ['A duplex mismatch', 'A native VLAN mismatch', 'An STP loop', 'An MTU mismatch'], 'Mismatched duplex causes collisions and errors.'],
    ['Which TWO statements about the native VLAN are true? (Choose two.)', ['Frames in the native VLAN cross a trunk untagged', 'It should match on both ends of the trunk', 'It must always be VLAN 1', 'It carries only voice traffic', 'It is used only on access ports'], 2, 'The native VLAN is untagged on trunks and must match; changing it from VLAN 1 is good practice.'],
  ] },

{ id: 'n1-2.3', title: 'Wireless devices and technologies', mins: 17,
  sum: 'Channels and widths, bands and band steering, SSID types, wireless network types, encryption, guest access, antennas and AP types.',
  sec: [
    ['Channels and frequencies', [
      '<b>2.4 GHz</b>: longer range, crowded; non-overlapping channels <b>1, 6, 11</b>. <b>5 GHz</b>: many non-overlapping channels, shorter range. <b>6 GHz</b>: newest, least crowded (Wi-Fi 6E/7).',
      '<b>Channel width</b>: 20 MHz (most channels, least interference) up to 40/80/160/320 MHz (faster, fewer channels, more overlap).',
      '<b>Regulatory impacts</b>: allowed channels and power vary by country. <b>802.11h</b> adds DFS (dynamic frequency selection: avoid radar on some 5 GHz channels) and TPC (transmit power control).',
      '<b>Band steering</b>: the AP nudges dual-band clients onto 5 or 6 GHz.',
    ]],
    ['SSIDs and network types', [
      '<b>SSID</b>: the network name. <b>BSSID</b>: the MAC address of one AP radio. <b>ESSID</b>: one SSID shared by many APs so clients can roam.',
      '<b>Infrastructure</b> (clients through APs), <b>ad hoc</b> (devices directly to each other), <b>mesh</b> (APs connect wirelessly to each other), <b>point to point</b> (a wireless bridge between two sites).',
    ]],
    ['Security and access', [
      'Encryption: <b>WPA3</b> (SAE) or <b>WPA2</b>-AES. Authentication: <b>PSK</b> (one shared passphrase) vs <b>Enterprise</b> (802.1X with RADIUS, each user signs in).',
      '<b>Guest networks</b> isolated from the LAN, often with a <b>captive portal</b> (a web page to accept terms or sign in first).',
    ]],
    ['Antennas and APs', [
      '<b>Omnidirectional</b> antennas cover all around (offices). <b>Directional</b> antennas (Yagi, parabolic, patch) focus the signal for long links or corridors.',
      '<b>Autonomous APs</b> are configured individually. <b>Lightweight APs</b> are managed by a wireless LAN controller.',
    ]],
  ],
  key: [['1, 6, 11', 'Non-overlapping 2.4 GHz'], ['802.11h', 'DFS and TPC'], ['Band steering', 'Push clients to 5/6 GHz'], ['BSSID', 'MAC of one AP radio'], ['ESSID', 'One SSID across many APs'], ['Captive portal', 'Web sign-in for guests'], ['Directional antenna', 'Focused beam'], ['Lightweight AP', 'Managed by a controller']],
  tips: ['Dense office with many APs on 5 GHz: use 20 or 40 MHz channels.', 'Point-to-point link between buildings: directional antennas.'],
  q: [
    ['A hotel wants guests to accept terms of use on a web page before they get internet access. What should be configured?', ['A captive portal on the guest network', 'WPA3-Enterprise for guests', 'MAC filtering', 'An ad hoc network'], 'A captive portal intercepts web requests until the user signs in or accepts terms.'],
    ['An office has many dual-band clients stuck on the busy 2.4 GHz band. Which AP feature helps?', ['Band steering', 'Disabling 802.11h', 'A wider 2.4 GHz channel', 'Ad hoc mode'], 'Band steering encourages dual-band clients onto 5 or 6 GHz.'],
    ['Which identifier is the MAC address of a single access point radio?', ['BSSID', 'ESSID', 'SSID', 'VLAN ID'], 'The BSSID identifies one AP radio; the ESSID is the shared network name.'],
    ['Two buildings 500 m apart need a wireless link between them. Which antennas should be used?', ['Directional antennas aimed at each other', 'Omnidirectional antennas', 'No antennas; use band steering', 'Indoor patch antennas pointed at the floor'], 'Directional antennas focus energy for long point-to-point links.'],
    ['Which amendment adds dynamic frequency selection and transmit power control to avoid interfering with radar on 5 GHz?', ['802.11h', '802.11ac', '802.1Q', '802.3af'], '802.11h defines DFS and TPC.'],
    ['A company wants each employee to sign in to Wi-Fi with their own credentials checked by a RADIUS server. Which authentication mode is this?', ['Enterprise (802.1X)', 'PSK', 'Open with a captive portal', 'WPS'], 'Enterprise mode uses 802.1X and RADIUS for per-user authentication.'],
    ['A dense office deployment on 5 GHz suffers co-channel interference. What change is MOST likely to help?', ['Use narrower 20 or 40 MHz channels so more non-overlapping channels are available', 'Use 160 MHz channels everywhere', 'Switch all APs to channel 1', 'Disable band steering'], 'Narrower channels give more non-overlapping channels to spread APs across.'],
    ['Which TWO statements describe lightweight access points? (Choose two.)', ['They are managed centrally by a wireless LAN controller', 'Configuration is pushed to them rather than set on each AP', 'They must be configured one by one through their own web page', 'They cannot use WPA3', 'They only work in ad hoc mode'], 2, 'Lightweight APs depend on a controller for configuration and management.'],
  ] },

{ id: 'n1-2.4', title: 'Physical installation factors', mins: 13,
  sum: 'MDF and IDF, racks and airflow, patch and fibre panels, power, and the environment.',
  sec: [
    ['Locations and racks', [
      '<b>MDF</b> (main distribution frame): the main wiring room where the building\'s core equipment and the provider\'s connection live. <b>IDF</b> (intermediate distribution frame): smaller wiring closets on each floor that connect back to the MDF.',
      '<b>Rack size</b> is measured in <b>U</b> (1U = 1.75 in / 44.45 mm); a full rack is usually 42U.',
      '<b>Port-side exhaust/intake</b>: switches blow air front-to-back or back-to-front; match the hot and cold aisles so equipment does not suck in hot air.',
      '<b>Cabling</b>: <b>patch panels</b> for copper, <b>fibre distribution panels</b> for fibre. <b>Lockable</b> racks and rooms protect equipment.',
    ]],
    ['Power', [
      '<b>UPS</b>: battery that keeps equipment up through outages and lets it shut down cleanly. <b>PDU</b>: power strip for racks, often metered and remotely switchable.',
      'Watch the <b>power load</b> (amps and watts on each circuit) and the right <b>voltage</b> (e.g. 120 V or 208/230 V).',
    ]],
    ['Environment', [
      'Keep <b>temperature</b> (roughly 18–27 °C at the intake) and <b>humidity</b> (about 40–60%; too dry causes static, too humid causes condensation) under control.',
      '<b>Fire suppression</b>: clean-agent gas systems protect electronics; water sprinklers (pre-action) are cheaper but damage equipment.',
    ]],
  ],
  key: [['MDF', 'Main wiring room'], ['IDF', 'Floor wiring closet'], ['1U', '1.75 in'], ['Hot/cold aisle', 'Match device airflow'], ['UPS', 'Battery backup'], ['PDU', 'Rack power distribution'], ['Clean agent', 'Fire suppression safe for electronics']],
  tips: ['Port-side exhaust switch in a cold-aisle rack: its ports face the hot aisle or it recirculates hot air.', 'Too dry: static. Too humid: condensation.'],
  q: [
    ['Which room holds the building’s core switches and the ISP connection, with floor closets connecting back to it?', ['MDF', 'IDF', 'DMZ', 'NOC'], 'The main distribution frame is the central wiring point.'],
    ['A rack is 42U. How many 2U servers can fit, ignoring other equipment?', ['21', '42', '84', '12'], '42 ÷ 2 = 21.'],
    ['Switches in a rack overheat because they draw air from the hot aisle. What is the MOST likely cause?', ['Their airflow direction (port-side intake vs exhaust) does not match the rack’s hot and cold aisles', 'The PDU voltage is too low', 'The fibre panel is not locked', 'The MTU is too large'], 'Port-side intake or exhaust must match the aisle layout.'],
    ['Which device distributes power to equipment in a rack and can often be monitored remotely?', ['PDU', 'UPS', 'IDF', 'Patch panel'], 'A power distribution unit feeds the rack’s equipment.'],
    ['Which fire suppression method is BEST for protecting a server room’s electronics?', ['A clean-agent gas system', 'Standard wet-pipe sprinklers', 'Water hoses', 'Foam'], 'Clean agents extinguish fires without damaging electronics.'],
    ['Server room humidity has dropped to 15%. What risk increases?', ['Electrostatic discharge', 'Condensation', 'Brownouts', 'Signal attenuation'], 'Dry air increases static build-up.'],
    ['Which TWO should be checked before adding several servers to a rack’s existing circuit? (Choose two.)', ['The total power load against the circuit’s capacity', 'The UPS capacity and runtime', 'The SSID of the wireless network', 'The DNS TTL', 'The native VLAN'], 2, 'Power load and UPS capacity must cover the new equipment.'],
  ] }
);
