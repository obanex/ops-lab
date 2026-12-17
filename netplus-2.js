// Ops Lab · Network+ exam prep content: N10-009, domains 3, 4 and 5. Format as in netplus-1.js.
(window.OpsNetPlusObj = window.OpsNetPlusObj || []).push(
// ── 3.0 Network operations ──────────────────────────────────────────────────
{ id: 'n1-3.1', title: 'Organizational processes and procedures', mins: 15,
  sum: 'Network documentation, life-cycle management, change management and configuration management.',
  sec: [
    ['Documentation', [
      '<b>Physical diagrams</b> show where things are (racks, rooms, cable runs); <b>logical diagrams</b> show how traffic flows (subnets, VLANs, routing).',
      '<b>Rack diagrams</b> (what is in each U), <b>cable maps</b> (which port goes where), and <b>network diagrams</b> at <b>layer 1</b> (cabling), <b>layer 2</b> (switches, VLANs) and <b>layer 3</b> (IP subnets, routers).',
      '<b>Asset inventory</b>: hardware, software, licensing and warranty support. <b>IPAM</b> (IP address management): tracks subnets and address use.',
      '<b>SLA</b> (service-level agreement): promised uptime and response times. <b>Wireless survey / heat map</b>: measured signal strength across a site.',
    ]],
    ['Life-cycle management', [
      '<b>End of life (EOL)</b>: no longer sold. <b>End of support (EOS)</b>: no more patches or help; replace before this.',
      '<b>Software management</b>: patches and bug fixes, operating system upgrades and firmware updates. <b>Decommissioning</b>: wipe configs and data, update inventory, dispose securely.',
    ]],
    ['Change and configuration management', [
      '<b>Change management</b>: changes go through a tracked request (service request) with approval, testing, a rollback plan and a maintenance window.',
      '<b>Configuration management</b>: the <b>production configuration</b> (what is running), a <b>backup configuration</b> (saved copies), and a <b>baseline/golden configuration</b> (the approved standard to compare against and restore).',
    ]],
  ],
  key: [['Physical diagram', 'Where things are'], ['Logical diagram', 'How traffic flows'], ['IPAM', 'Tracks IP address use'], ['Heat map', 'Wi-Fi signal survey'], ['EOS', 'No more patches'], ['Golden config', 'Approved baseline'], ['SLA', 'Promised service levels']],
  tips: ['Need to know which VLANs and subnets exist: logical diagram.', 'Device no longer receives security patches: end of support.'],
  q: [
    ['A technician needs a document showing subnets, VLANs and how traffic is routed between them. Which document is this?', ['A logical network diagram', 'A physical rack diagram', 'A cable map', 'An asset warranty list'], 'Logical diagrams show addressing and traffic flow.'],
    ['Which tool tracks which IP addresses and subnets are in use across an organisation?', ['IPAM', 'SIEM', 'A heat map', 'A rack diagram'], 'IP address management tracks address allocations.'],
    ['A switch model will receive no more security patches after next month. What is this milestone called?', ['End of support (EOS)', 'Baseline configuration', 'Decommissioning', 'Mean time between failures'], 'After end of support no fixes are released.'],
    ['After a bad change, an engineer restores a switch to the organisation’s approved standard configuration. What is that standard called?', ['Baseline/golden configuration', 'Production configuration', 'Running heat map', 'SLA'], 'The golden configuration is the approved baseline.'],
    ['Before installing new access points, a company measures signal strength throughout the building. What is produced?', ['A wireless survey heat map', 'A layer 3 diagram', 'A cable map', 'An SLA'], 'A heat map shows measured wireless coverage.'],
    ['Which document promises customers 99.9% uptime and a four-hour response to critical faults?', ['SLA', 'IPAM', 'Rack diagram', 'Asset inventory'], 'A service-level agreement defines promised service levels.'],
    ['Which TWO steps belong to decommissioning a router? (Choose two.)', ['Securely wipe its configuration and stored data', 'Update the asset inventory', 'Add it to the golden configuration', 'Extend its warranty', 'Increase its MTU'], 2, 'Wipe data and keep the inventory accurate when retiring equipment.'],
  ] },

{ id: 'n1-3.2', title: 'Network monitoring technologies', mins: 17,
  sum: 'SNMP, flow data, packet capture, baselines, logs and SIEM, APIs and port mirroring, and what monitoring solutions do.',
  sec: [
    ['SNMP', [
      '<b>SNMP</b> polls devices (UDP 161) and receives <b>traps</b> (alerts pushed by devices, UDP 162). Values are organised in the <b>MIB</b> (management information base) by OID.',
      '<b>Versions</b>: <b>v2c</b> uses <b>community strings</b> (plain-text passwords; change "public" and "private"). <b>v3</b> adds <b>authentication</b> and encryption; use it where possible.',
    ]],
    ['Other methods', [
      '<b>Flow data</b> (NetFlow, sFlow, IPFIX): who talked to whom, on which ports, and how much, without full packets.',
      '<b>Packet capture</b>: full copies of packets for deep analysis (Wireshark, tcpdump).',
      '<b>Baseline metrics</b>: what normal looks like, so <b>anomaly alerting</b> can flag unusual values.',
      '<b>Log aggregation</b>: a <b>syslog collector</b> gathers logs; a <b>SIEM</b> (security information and event management) correlates them and raises security alerts.',
      '<b>API integration</b>: pull data from or push changes to devices and cloud services programmatically.',
      '<b>Port mirroring</b> (SPAN): copies a switch port\'s traffic to a monitoring port for an analyser or IDS.',
    ]],
    ['Solutions', [
      '<b>Network discovery</b> (ad hoc or scheduled), <b>traffic analysis</b>, <b>performance monitoring</b>, <b>availability monitoring</b> (is it up?) and <b>configuration monitoring</b> (did it change?).',
    ]],
  ],
  key: [['SNMP trap', 'Device pushes an alert (162)'], ['MIB', 'Database of SNMP values'], ['Community string', 'v2c password'], ['SNMPv3', 'Authentication and encryption'], ['Flow data', 'Conversation summaries'], ['SIEM', 'Correlates logs, security alerts'], ['Port mirroring', 'Copies traffic to a monitor port']],
  tips: ['Need secure SNMP: v3. v2c sends community strings in clear text.', 'Who is using the bandwidth: flow data. What exactly was in the packets: packet capture.'],
  q: [
    ['A network team must monitor switches with SNMP using authentication and encryption. Which version should be used?', ['SNMPv3', 'SNMPv2c', 'SNMPv1', 'Syslog'], 'Only SNMPv3 supports authentication and encryption.'],
    ['A router sends an unsolicited alert to the monitoring server when an interface goes down. What is this?', ['An SNMP trap', 'An SNMP GET', 'A flow record', 'A DHCP offer'], 'Traps are pushed by the device, usually to UDP 162.'],
    ['Which data source shows which hosts talk to each other, on which ports and how many bytes, without storing full packets?', ['Flow data (NetFlow/IPFIX)', 'Packet capture', 'MIB', 'Heat map'], 'Flow records summarise conversations.'],
    ['An analyst needs every packet of a suspicious session to examine its contents. What should be used?', ['Packet capture', 'Flow data', 'Availability monitoring', 'An SLA'], 'A packet capture records full packets.'],
    ['Which system collects logs from many sources, correlates events and raises security alerts?', ['SIEM', 'IPAM', 'NAS', 'FHRP'], 'A SIEM aggregates and correlates security events.'],
    ['A switch must copy all traffic from port 5 to port 24, where an IDS is connected. What should be configured?', ['Port mirroring', 'Link aggregation', 'A voice VLAN', 'Jumbo frames'], 'Port mirroring (SPAN) copies traffic to a monitoring port.'],
    ['Monitoring raises an alert because traffic at 3 a.m. is ten times higher than usual. What made this possible?', ['A baseline of normal metrics with anomaly alerting', 'A golden configuration', 'An SNMP community string', 'A captive portal'], 'Baselines define normal so anomalies can be detected.'],
    ['Which TWO statements about SNMPv2c community strings are true? (Choose two.)', ['They are sent in plain text', 'Default values such as "public" should be changed', 'They provide strong encryption', 'They replace the MIB', 'They are used only by SNMPv3'], 2, 'Community strings act as clear-text passwords in v1/v2c.'],
  ] },

{ id: 'n1-3.3', title: 'Disaster recovery concepts', mins: 13,
  sum: 'RPO, RTO, MTTR and MTBF; cold, warm and hot sites; active-active vs active-passive; and DR testing.',
  sec: [
    ['DR metrics', [
      '<b>RPO</b> (recovery point objective): how much data you can afford to lose, measured in time. An RPO of 1 hour means backups or replication at least hourly.',
      '<b>RTO</b> (recovery time objective): how long until the service must be running again.',
      '<b>MTTR</b> (mean time to repair): average time to fix a failure. <b>MTBF</b> (mean time between failures): average time a component runs before failing; higher is better.',
    ]],
    ['DR sites', [
      '<b>Cold site</b>: space and power only; cheapest; days or weeks to recover.',
      '<b>Warm site</b>: equipment in place, data restored from backups; hours to days.',
      '<b>Hot site</b>: fully equipped with live or near-live data; minutes to recover; most expensive.',
    ]],
    ['High availability and testing', [
      '<b>Active-active</b>: all nodes handle traffic at once; capacity and instant failover. <b>Active-passive</b>: a standby waits and takes over if the active node fails.',
      '<b>Tabletop exercises</b>: walk through a scenario in discussion. <b>Validation tests</b>: actually fail over or restore to prove the plan works.',
    ]],
  ],
  key: [['RPO', 'Maximum acceptable data loss'], ['RTO', 'Maximum acceptable downtime'], ['MTTR', 'Average repair time'], ['MTBF', 'Average time between failures'], ['Hot site', 'Minutes; live data'], ['Cold site', 'Space and power only'], ['Active-passive', 'Standby takes over']],
  tips: ['Point = data (how far back). Time = downtime (how long).', 'Talk through it: tabletop. Actually do it: validation test.'],
  q: [
    ['The business says it can lose no more than 15 minutes of transactions. Which metric is this?', ['RPO', 'RTO', 'MTTR', 'MTBF'], 'The recovery point objective is the acceptable data loss.'],
    ['A service must be running again within two hours of a disaster. Which metric is this?', ['RTO', 'RPO', 'MTBF', 'SLA credit'], 'The recovery time objective is the acceptable downtime.'],
    ['A DR site has racks, power and network connections but no servers. Which type is it?', ['Cold site', 'Warm site', 'Hot site', 'Active-active site'], 'A cold site provides only the facility.'],
    ['A bank needs to fail over to a second data centre within minutes, with current data. What does it need?', ['A hot site', 'A cold site', 'A warm site restored from weekly tapes', 'A tabletop exercise only'], 'Hot sites are fully equipped with live data.'],
    ['Two load-balanced firewalls both pass traffic all the time, and either can carry the load alone. What is this design?', ['Active-active', 'Active-passive', 'Cold standby', 'Split tunnel'], 'In active-active both nodes are in service.'],
    ['A team gathers in a meeting room and talks through what each person would do in a ransomware outage. What is this?', ['A tabletop exercise', 'A validation test', 'A failover', 'An MTBF calculation'], 'Tabletop exercises are discussion-based.'],
    ['Which metric describes how long, on average, a device works before it fails?', ['MTBF', 'MTTR', 'RTO', 'RPO'], 'Mean time between failures; higher is better.'],
  ] },

{ id: 'n1-3.4', title: 'IPv4 and IPv6 network services', mins: 18,
  sum: 'DHCP and SLAAC, DNS records, zones and security, the hosts file, and NTP, PTP and NTS.',
  sec: [
    ['Dynamic addressing', [
      '<b>DHCP</b>: <b>scope</b> (address range), <b>exclusions</b>, <b>reservations</b> (fixed IP per MAC), <b>lease time</b>, <b>options</b> (gateway, DNS, domain name, NTP, TFTP server).',
      '<b>DHCP relay / IP helper</b>: DHCP broadcasts do not cross routers, so the router forwards them as unicast to a DHCP server on another subnet.',
      '<b>SLAAC</b> (stateless address autoconfiguration): IPv6 hosts build their own address from the router\'s advertised prefix, with no DHCP server.',
    ]],
    ['DNS', [
      'Records: <b>A</b> (IPv4), <b>AAAA</b> (IPv6), <b>CNAME</b> (alias), <b>MX</b> (mail), <b>TXT</b> (text: SPF, DKIM, verification), <b>NS</b> (the zone\'s name servers), <b>PTR</b> (IP to name, in reverse zones).',
      '<b>Forward zones</b> map names to IPs; <b>reverse zones</b> map IPs to names. <b>Authoritative</b> servers hold the real zone data; <b>non-authoritative</b> answers come from cache. <b>Primary</b> servers hold the writable zone; <b>secondary</b> servers keep read-only copies via zone transfers.',
      'A <b>recursive</b> resolver chases the answer through other servers for the client.',
      '<b>DNSSEC</b> signs records so answers can be verified (stops spoofing). <b>DoH</b> (DNS over HTTPS) and <b>DoT</b> (DNS over TLS, port 853) encrypt queries for privacy.',
      'The <b>hosts file</b> maps names to IPs locally and is checked before DNS.',
    ]],
    ['Time', [
      '<b>NTP</b> (UDP 123): millisecond accuracy for clocks and logs. <b>PTP</b> (Precision Time Protocol): sub-microsecond accuracy with hardware support (trading, industrial, telecom). <b>NTS</b> (Network Time Security): authenticates NTP.',
    ]],
  ],
  key: [['IP helper', 'Relays DHCP across routers'], ['SLAAC', 'IPv6 self-configuration'], ['PTR', 'IP to name'], ['NS', 'Name servers for a zone'], ['DNSSEC', 'Signed DNS records'], ['DoH / DoT', 'Encrypted DNS queries'], ['PTP', 'Very precise time'], ['NTS', 'Authenticated NTP']],
  tips: ['Clients on a new VLAN get APIPA but the DHCP server is fine: configure an IP helper.', 'Reverse lookup fails: missing PTR record.'],
  q: [
    ['Clients on a new VLAN get APIPA addresses. The DHCP server is on another subnet and has a scope for them. What is missing?', ['A DHCP relay (IP helper) on the VLAN’s router interface', 'A PTR record', 'An NS record', 'SLAAC on the DHCP server'], 'DHCP broadcasts need a relay to cross routers.'],
    ['Which DNS record maps an IP address back to a host name?', ['PTR', 'A', 'CNAME', 'MX'], 'PTR records live in reverse zones.'],
    ['Which DNS record lists the authoritative name servers for a zone?', ['NS', 'TXT', 'AAAA', 'PTR'], 'NS records name the zone’s name servers.'],
    ['How do IPv6 hosts configure their own address from a router’s advertised prefix without a DHCP server?', ['SLAAC', 'APIPA', 'NAT64', 'DHCP reservations'], 'Stateless address autoconfiguration builds an address from the prefix.'],
    ['Which technology protects DNS answers from being forged by letting resolvers verify digital signatures?', ['DNSSEC', 'DoH', 'A hosts file', 'A CNAME record'], 'DNSSEC signs records; DoH/DoT encrypt queries but do not authenticate the zone data.'],
    ['A stock exchange needs clocks accurate to well under a microsecond across its servers. Which protocol should it use?', ['PTP', 'NTP', 'SNTP', 'NTS alone'], 'Precision Time Protocol gives sub-microsecond accuracy.'],
    ['A user’s PC resolves a site to an old IP even though DNS is correct and the cache was flushed. What should be checked?', ['The local hosts file', 'The DHCP lease time', 'The MX record', 'The SNMP community string'], 'Hosts file entries override DNS.'],
    ['Which TWO statements about DNS servers are true? (Choose two.)', ['A secondary server holds a read-only copy received by zone transfer', 'An authoritative answer comes from a server that holds the zone', 'A recursive resolver can only answer from its own zones', 'Reverse zones map names to IPv6 addresses', 'Non-authoritative answers are always wrong'], 2, 'Secondaries copy the primary’s zone; authoritative servers hold the real data.'],
  ] },

{ id: 'n1-3.5', title: 'Network access and management methods', mins: 13,
  sum: 'Site-to-site and client-to-site VPNs, split and full tunnels, connection methods, jump boxes and out-of-band management.',
  sec: [
    ['VPNs', [
      '<b>Site-to-site VPN</b>: joins two networks (offices, or an office and a cloud VPC), usually router to router with IPsec.',
      '<b>Client-to-site VPN</b>: one user\'s device joins the network. <b>Clientless</b> VPN runs in a web browser (TLS portal) with no installed client.',
      '<b>Full tunnel</b>: all the user\'s traffic goes through the VPN (more control and inspection). <b>Split tunnel</b>: only company traffic uses the VPN; internet traffic goes directly (saves bandwidth, less control).',
    ]],
    ['Managing devices', [
      'Connection methods: <b>SSH</b> (secure command line), a <b>GUI</b> (web interface), an <b>API</b> (automation) and the <b>console</b> port (direct serial or USB, works without the network).',
      '<b>Jump box / jump host</b>: a hardened server admins connect to first, and only from there to managed devices; centralises access and logging.',
      '<b>In-band management</b> uses the production network. <b>Out-of-band management</b> uses a separate path (management network, console server, cellular modem) that still works when the main network is down.',
    ]],
  ],
  key: [['Site-to-site', 'Network to network'], ['Client-to-site', 'One device to the network'], ['Clientless', 'VPN in the browser'], ['Split tunnel', 'Only company traffic via VPN'], ['Full tunnel', 'All traffic via VPN'], ['Jump box', 'Hardened stepping stone for admins'], ['Out-of-band', 'Separate management path']],
  tips: ['Reach a router when the network is down: out-of-band (console server or modem).', 'Remote users saturate the VPN with video streaming: split tunnel.'],
  q: [
    ['A branch office’s network must be permanently connected to head office over the internet. Which VPN type is this?', ['Site-to-site', 'Client-to-site', 'Clientless', 'Split tunnel'], 'Site-to-site VPNs join whole networks.'],
    ['Remote users’ VPN is overloaded because all their streaming traffic goes through head office. Which change reduces the load?', ['Split tunnelling', 'Full tunnelling', 'A jump box', 'In-band management'], 'Split tunnels send only company traffic through the VPN.'],
    ['Contractors need access to one internal web app from a browser without installing software. What fits?', ['A clientless (browser-based) VPN', 'A site-to-site VPN', 'A console cable', 'SNMPv3'], 'Clientless VPNs run in the browser.'],
    ['Engineers must still reach core routers during a network outage. What should be in place?', ['Out-of-band management, such as a console server on a separate network or cellular link', 'In-band SSH only', 'A captive portal', 'Split tunnel VPN'], 'Out-of-band access does not depend on the production network.'],
    ['Administrators must connect to one hardened, logged server before managing any switch. What is this server?', ['A jump box', 'A proxy for clients', 'A honeypot', 'A DHCP relay'], 'A jump host centralises and controls admin access.'],
    ['A new switch has no IP configuration yet. How can a technician configure it?', ['Through its console port', 'Over SSH', 'Through its web GUI', 'Through an API'], 'The console port works before any network configuration exists.'],
    ['Which TWO statements about full-tunnel VPNs are true? (Choose two.)', ['All of the client’s traffic passes through the corporate network', 'The company can inspect and filter the user’s internet traffic', 'Internet traffic bypasses the VPN', 'They use less corporate bandwidth than split tunnels', 'They need no authentication'], 2, 'Full tunnels route everything through the company, giving control at the cost of bandwidth.'],
  ] },

// ── 4.0 Network security ────────────────────────────────────────────────────
{ id: 'n1-4.1', title: 'Basic network security concepts', mins: 19,
  sum: 'Encryption and certificates, identity and access management, geofencing, physical security, deception, security terms, compliance and segmentation.',
  sec: [
    ['Logical security', [
      '<b>Encryption</b> protects <b>data in transit</b> (TLS, IPsec, SSH) and <b>data at rest</b> (encrypted disks and databases).',
      '<b>Certificates</b> bind a public key to an identity. A <b>PKI</b> (public key infrastructure) issues and trusts them through certificate authorities; <b>self-signed</b> certificates are not trusted by others by default.',
      '<b>IAM</b> authentication: <b>MFA</b>, <b>SSO</b>, <b>RADIUS</b> (network access, UDP), <b>LDAP</b> (directory queries), <b>SAML</b> (SSO assertions between identity provider and app), <b>TACACS+</b> (device admin, TCP, encrypts all) and <b>time-based authentication</b> (TOTP codes, or allowing sign-in only at certain times).',
      'Authorization: <b>least privilege</b> and <b>role-based access control</b>.',
      '<b>Geofencing</b>: allow or block access based on location (e.g. only from inside the country or building).',
    ]],
    ['Physical security and deception', [
      'Physical: <b>cameras</b> and <b>locks</b>.',
      'Deception: a <b>honeypot</b> is a decoy system; a <b>honeynet</b> is a network of them. They attract attackers and reveal their methods.',
    ]],
    ['Terminology and compliance', [
      '<b>Vulnerability</b>: a weakness. <b>Threat</b>: something that could exploit it. <b>Exploit</b>: the method or code that does. <b>Risk</b>: likelihood × impact.',
      '<b>CIA triad</b>: <b>confidentiality</b> (only the right people see it), <b>integrity</b> (not altered), <b>availability</b> (there when needed).',
      'Compliance: <b>data locality</b> (data must stay in a country or region), <b>PCI DSS</b> (card payments), <b>GDPR</b> (EU personal data).',
    ]],
    ['Network segmentation', [
      'Separate <b>IoT/IIoT</b>, <b>SCADA/ICS/OT</b> (industrial systems), <b>guest</b> and <b>BYOD</b> devices from the main network to limit what an attacker can reach.',
    ]],
  ],
  key: [['Data in transit', 'TLS, IPsec, SSH'], ['Data at rest', 'Disk and database encryption'], ['PKI', 'Certificate authorities and trust'], ['Honeypot', 'Decoy system'], ['CIA', 'Confidentiality, integrity, availability'], ['Data locality', 'Data stays in a region'], ['Geofencing', 'Access by location']],
  tips: ['Browser warns about a certificate on an internal device: often self-signed.', 'Integrity = not altered (hashing, signatures). Availability = up (redundancy, DDoS protection).'],
  q: [
    ['A company sets up a decoy server that looks valuable to attract attackers and study them. What is it?', ['A honeypot', 'A jump box', 'A proxy', 'A SIEM'], 'Honeypots are decoys; a network of them is a honeynet.'],
    ['Browsers warn about the certificate on a printer’s admin page, because the printer created its own certificate. What kind of certificate is it?', ['Self-signed', 'Wildcard from a public CA', 'Extended validation', 'Expired PKI root'], 'Self-signed certificates are not trusted by default.'],
    ['Users can only sign in to a cloud app from inside the country where the company operates. What control is this?', ['Geofencing', 'Data locality', 'Port security', 'Split tunnelling'], 'Geofencing restricts access by location.'],
    ['Which part of the CIA triad does hashing a file to detect changes protect?', ['Integrity', 'Confidentiality', 'Availability', 'Non-repudiation only'], 'Integrity means data has not been altered.'],
    ['A regulation requires customer data to be stored only in data centres inside the EU. Which concept is this?', ['Data locality', 'Geofencing of users', 'Multitenancy', 'Least privilege'], 'Data locality (residency) keeps data in a region.'],
    ['An unpatched web server has a known flaw. In security terms, what is the flaw?', ['A vulnerability', 'A threat', 'An exploit', 'A risk register'], 'A vulnerability is a weakness; an exploit uses it; a threat is what might.'],
    ['A factory wants to protect its industrial control systems from malware on office PCs. What should it do?', ['Segment the OT/ICS network from the corporate network', 'Put the controllers on the guest Wi-Fi', 'Disable encryption on the OT network', 'Give operators domain admin rights'], 'Segmentation isolates SCADA/ICS/OT systems.'],
    ['Which TWO protocols are used to authenticate users or administrators against a central server? (Choose two.)', ['RADIUS', 'TACACS+', 'SNMP', 'NTP', 'GRE'], 2, 'RADIUS and TACACS+ are AAA protocols.'],
  ] },

{ id: 'n1-4.2', title: 'Attacks and their impact on the network', mins: 15,
  sum: 'DoS and DDoS, VLAN hopping, MAC flooding, ARP and DNS poisoning and spoofing, rogue devices, social engineering, evil twins, on-path attacks and malware.',
  sec: [
    ['Attacks on availability', [
      '<b>DoS</b>: one source overwhelms a service. <b>DDoS</b>: many sources (often a botnet) at once.',
    ]],
    ['Layer 2 attacks', [
      '<b>VLAN hopping</b>: reaching another VLAN without a router, by <b>switch spoofing</b> (pretending to be a trunk) or <b>double tagging</b> (abusing the native VLAN). Fix: disable auto-trunking, change the native VLAN from 1.',
      '<b>MAC flooding</b>: filling the switch\'s MAC table with fake addresses so it floods frames out of every port like a hub, exposing traffic. Fix: port security.',
      '<b>ARP poisoning / ARP spoofing</b>: sending fake ARP replies so traffic for the gateway goes to the attacker (an on-path attack). Fix: dynamic ARP inspection.',
    ]],
    ['Other attacks', [
      '<b>DNS poisoning</b> corrupts a resolver\'s cache with false records; <b>DNS spoofing</b> answers queries with forged replies. Fix: DNSSEC.',
      '<b>Rogue devices and services</b>: a <b>rogue DHCP</b> server hands out wrong gateways/DNS (fix: DHCP snooping); a <b>rogue AP</b> plugged into the network bypasses security.',
      '<b>Evil twin</b>: a fake AP with a real network\'s name. <b>On-path attack</b>: the attacker sits between two parties, reading or changing traffic.',
      '<b>Social engineering</b>: phishing, dumpster diving, shoulder surfing, tailgating. <b>Malware</b>: ransomware, worms and more, spreading across the network.',
    ]],
  ],
  key: [['DDoS', 'Many sources flood a target'], ['VLAN hopping', 'Switch spoofing or double tagging'], ['MAC flooding', 'Overflows the CAM table'], ['ARP poisoning', 'Fake ARP replies redirect traffic'], ['DNS poisoning', 'Bad records in DNS cache'], ['Rogue DHCP', 'Wrong gateway/DNS to clients'], ['Evil twin', 'Fake AP with a real SSID']],
  tips: ['Clients suddenly get the wrong gateway: rogue DHCP; fix with DHCP snooping.', 'Switch acting like a hub: MAC flooding.'],
  q: [
    ['A switch suddenly sends frames out of every port, and an attacker’s laptop is generating thousands of random source MAC addresses. Which attack is this?', ['MAC flooding', 'ARP poisoning', 'DNS spoofing', 'Evil twin'], 'MAC flooding fills the MAC table so the switch floods traffic.'],
    ['Several PCs receive the wrong default gateway and DNS server from an unknown device on the LAN. What is the MOST likely cause?', ['A rogue DHCP server', 'A rogue AP using WPA3', 'VLAN hopping', 'A DDoS attack'], 'A rogue DHCP server hands out malicious settings; DHCP snooping blocks it.'],
    ['An attacker sends fake replies telling hosts that the gateway’s IP belongs to the attacker’s MAC address. Which attack is this?', ['ARP poisoning', 'MAC flooding', 'DNS poisoning', 'Double tagging'], 'ARP poisoning associates the attacker’s MAC with another host’s IP.'],
    ['An attacker sends frames with two 802.1Q tags to reach a VLAN they are not on. What is this?', ['VLAN hopping by double tagging', 'MAC flooding', 'An evil twin', 'A SYN flood'], 'Double tagging abuses the native VLAN to hop VLANs.'],
    ['A company’s website is taken offline by traffic from thousands of compromised IoT devices. What is this?', ['DDoS', 'DoS from a single host', 'On-path', 'Shoulder surfing'], 'A distributed denial of service uses many sources.'],
    ['Users are sent to a fake banking site because a resolver’s cache now holds a forged record. What is this?', ['DNS poisoning', 'ARP spoofing', 'VLAN hopping', 'Tailgating'], 'DNS cache poisoning inserts false records; DNSSEC helps prevent it.'],
    ['An employee plugs a consumer wireless router into a desk port, creating an unsecured Wi-Fi network inside the company. What is this?', ['A rogue access point', 'An evil twin of the guest network', 'A honeypot', 'A captive portal'], 'An unauthorised AP on the network is a rogue AP.'],
    ['Which TWO attacks place the attacker between victims and their destination? (Choose two.)', ['ARP spoofing', 'On-path attack through an evil twin', 'Dumpster diving', 'DoS', 'Shoulder surfing'], 2, 'ARP spoofing and evil twins both enable on-path interception.'],
  ] },

{ id: 'n1-4.3', title: 'Security features, defences and solutions', mins: 16,
  sum: 'Device hardening, NAC with port security, 802.1X and MAC filtering, key management, ACLs and filtering, and security zones.',
  sec: [
    ['Device hardening', [
      '<b>Disable unused ports and services</b> (shut down unused switch ports, turn off Telnet and HTTP management). <b>Change default passwords</b>.',
    ]],
    ['Network access control', [
      '<b>NAC</b> checks devices before letting them on the network (identity, patch level, antivirus) and can quarantine non-compliant ones.',
      '<b>Port security</b>: limit a switch port to specific or a maximum number of MAC addresses; violations shut the port or drop frames.',
      '<b>802.1X</b>: port-based authentication; the switch or AP (authenticator) asks a RADIUS server (authentication server) to check the device or user (supplicant) before granting access.',
      '<b>MAC filtering</b>: allow lists of MAC addresses; easy to bypass because MACs can be spoofed.',
    ]],
    ['Keys, rules and zones', [
      '<b>Key management</b>: generating, storing, rotating and revoking encryption keys and certificates securely.',
      '<b>ACLs</b>: permit/deny rules on routers, switches and firewalls, processed top-down with an implicit deny at the end. <b>URL filtering</b> and <b>content filtering</b> block websites or categories.',
      '<b>Zones</b>: <b>trusted</b> (internal) vs <b>untrusted</b> (internet). A <b>screened subnet</b> (DMZ) holds public-facing servers between the two.',
    ]],
  ],
  key: [['802.1X', 'Port-based authentication via RADIUS'], ['Port security', 'Limit MACs per port'], ['NAC', 'Check device health before access'], ['MAC filtering', 'Weak; MACs can be spoofed'], ['ACL', 'Ordered permit/deny; implicit deny'], ['Screened subnet', 'DMZ for public servers']],
  tips: ['Stop someone plugging an unknown laptop into a wall jack: 802.1X or port security.', 'ACL order matters: first match wins.'],
  q: [
    ['A company wants every device plugged into a wall port to authenticate against RADIUS before it gets network access. What should be enabled?', ['802.1X', 'MAC flooding protection only', 'A split tunnel', 'Jumbo frames'], '802.1X provides port-based authentication.'],
    ['Each desk port should accept only one device MAC address and shut down if another is connected. Which feature does this?', ['Port security', 'Link aggregation', 'A voice VLAN', 'Band steering'], 'Port security limits MAC addresses per port.'],
    ['Why is MAC filtering considered weak on its own?', ['MAC addresses can be easily spoofed', 'It encrypts traffic too slowly', 'It only works on 6 GHz', 'It disables DHCP'], 'Attackers can copy an allowed MAC address.'],
    ['A firewall ACL has "deny any any" as its first rule, followed by "permit tcp any host 10.0.0.5 eq 443". What happens to HTTPS traffic to 10.0.0.5?', ['It is denied, because the first matching rule wins', 'It is permitted, because specific rules win', 'It is permitted only on weekends', 'The ACL is rejected'], 'ACLs are processed top-down; the first match applies.'],
    ['Where should a company’s public web server be placed?', ['In a screened subnet (DMZ)', 'In the trusted internal LAN', 'On the guest Wi-Fi', 'On the management VLAN'], 'Public servers belong in a screened subnet between trusted and untrusted zones.'],
    ['Before connecting, laptops are checked for an up-to-date antivirus and patches; non-compliant ones go to a remediation VLAN. What is this?', ['Network access control (NAC)', 'Port mirroring', 'URL filtering', 'Geofencing'], 'NAC checks posture and can quarantine devices.'],
    ['Which TWO actions harden a new switch? (Choose two.)', ['Change the default administrator password', 'Shut down unused ports and disable unused services such as Telnet', 'Enable all ports in VLAN 1', 'Leave HTTP management open to every network', 'Share the admin password with users'], 2, 'Hardening removes defaults and unused access.'],
  ] },

// ── 5.0 Network troubleshooting ─────────────────────────────────────────────
{ id: 'n1-5.1', title: 'The troubleshooting methodology', mins: 12,
  sum: 'CompTIA’s seven-step method, with the details Network+ expects in each step.',
  sec: [
    ['The steps', [
      '<b>1. Identify the problem</b>: gather information, question users, identify symptoms, determine if anything has changed, duplicate the problem if possible, and approach multiple problems individually.',
      '<b>2. Establish a theory of probable cause</b>: question the obvious; consider multiple approaches: <b>top-to-bottom</b> or <b>bottom-to-top</b> through the OSI model, or <b>divide and conquer</b> (start in the middle, e.g. ping).',
      '<b>3. Test the theory to determine the cause</b>: if confirmed, determine next steps; if not, establish a new theory or escalate.',
      '<b>4. Establish a plan of action</b> to resolve the problem and identify potential effects.',
      '<b>5. Implement the solution</b> or escalate as necessary.',
      '<b>6. Verify full system functionality</b> and implement preventive measures if applicable.',
      '<b>7. Document</b> findings, actions, outcomes and lessons learned throughout the process.',
    ]],
  ],
  key: [['1', 'Identify the problem'], ['2', 'Theory of probable cause'], ['3', 'Test the theory'], ['4', 'Plan of action, potential effects'], ['5', 'Implement or escalate'], ['6', 'Verify and prevent'], ['7', 'Document']],
  tips: ['Network+ has seven steps: plan (4) and implement (5) are separate.', 'Divide and conquer: start in the middle of the OSI model.'],
  q: [
    ['A technician has confirmed the cause of an outage. What is the NEXT step?', ['Establish a plan of action and identify potential effects', 'Implement the solution immediately', 'Document lessons learned', 'Question users again'], 'After testing the theory, plan the fix and consider its effects.'],
    ['A technician starts troubleshooting by pinging the default gateway, then works up or down the OSI model from there. Which approach is this?', ['Divide and conquer', 'Top-to-bottom', 'Bottom-to-top', 'Escalation'], 'Starting in the middle of the model is divide and conquer.'],
    ['Users report three unrelated issues at once. According to the methodology, how should they be handled?', ['Approach each problem individually', 'Fix them all with one change', 'Escalate them all immediately', 'Reboot every device'], 'Multiple problems should be approached individually.'],
    ['A technician’s theory is not confirmed by testing. What should happen?', ['Establish a new theory or escalate', 'Implement the fix anyway', 'Close the ticket', 'Verify full functionality'], 'Form a new theory or escalate.'],
    ['When should documentation happen in the Network+ methodology?', ['Throughout the process, including lessons learned', 'Only before starting', 'Only if the problem is escalated', 'Never for small issues'], 'Document findings, actions, outcomes and lessons learned throughout.'],
    ['Which TWO actions belong to identifying the problem? (Choose two.)', ['Determine if anything has changed', 'Duplicate the problem if possible', 'Implement preventive measures', 'Escalate the ticket', 'Document lessons learned'], 2, 'Identifying includes gathering information, symptoms, changes and duplicating the problem.'],
  ] },

{ id: 'n1-5.2', title: 'Troubleshoot cabling and physical interfaces', mins: 17,
  sum: 'Wrong cables, signal degradation, bad terminations, interface counters, port states, PoE and transceiver problems.',
  sec: [
    ['Cable issues', [
      '<b>Incorrect cable</b>: single-mode vs multimode fibre mismatch; wrong category (Cat 5 where 10 Gbps needs Cat 6a, or Cat 7/8 for higher speeds); <b>UTP</b> where electrical noise needs <b>STP</b>.',
      '<b>Signal degradation</b>: <b>crosstalk</b> (signal bleeding between pairs, often from untwisted ends), <b>interference</b> (EMI from motors, lights, power cables) and <b>attenuation</b> (signal loss over distance; over 100 m on copper).',
      '<b>Improper termination</b>: wrong pin-out or loose crimps. On fibre, <b>TX/RX transposed</b>: transmit connected to transmit, so no link; swap the pair.',
    ]],
    ['Interface counters', [
      '<b>CRC errors</b>: frames arrived corrupted (bad cable, interference, duplex mismatch).',
      '<b>Runts</b>: frames smaller than 64 bytes (collisions, duplex mismatch). <b>Giants</b>: frames larger than the MTU (MTU mismatch or jumbo frames not allowed).',
      '<b>Drops</b>: frames discarded, often from congestion or full buffers.',
    ]],
    ['Port status', [
      '<b>Error disabled</b> (err-disabled): the switch shut the port automatically, e.g. a port security violation or BPDU guard.',
      '<b>Administratively down</b>: someone shut it down with a command. <b>Suspended</b>: e.g. a member of a link aggregation that does not match the bundle (LACP).',
    ]],
    ['Hardware issues', [
      '<b>PoE</b>: <b>power budget exceeded</b> (the switch cannot power more devices) or the <b>incorrect standard</b> (a device needing 802.3at/bt on an 802.3af port).',
      '<b>Transceivers</b>: <b>mismatch</b> (wrong type, speed or wavelength) and <b>signal strength</b> (light levels too low or too high; check with the interface\'s optical readings).',
    ]],
  ],
  key: [['CRC', 'Corrupted frames'], ['Runt', 'Under 64 bytes'], ['Giant', 'Over the MTU'], ['Err-disabled', 'Switch shut the port'], ['Admin down', 'Shut by command'], ['TX/RX transposed', 'Swap the fibre pair'], ['Attenuation', 'Loss over distance'], ['PoE budget', 'Total power the switch can give']],
  tips: ['New fibre link with no light: TX/RX swapped first.', 'Rising CRC errors: cable, interference or duplex.'],
  q: [
    ['A new fibre link between two switches shows no link at all. Both optics match. What should the technician try FIRST?', ['Swap the fibre pair in case TX and RX are transposed', 'Replace both switches', 'Change the native VLAN', 'Enable jumbo frames'], 'Transposed TX/RX is the most common cause of no link on new fibre.'],
    ['An interface shows rapidly increasing CRC errors. What is the MOST likely cause?', ['A damaged cable or electromagnetic interference', 'An incorrect DNS server', 'An expired DHCP lease', 'A missing PTR record'], 'CRC errors indicate frames corrupted in transit.'],
    ['A switch interface reports many giants after jumbo frames were enabled on a server only. What is wrong?', ['The switch port MTU is smaller than the frames being sent', 'TX and RX are transposed', 'The cable is too short', 'Port security is disabled'], 'Giants exceed the configured MTU.'],
    ['A port shows "err-disabled" after a user plugged in a second device. What MOST likely caused it?', ['A port security violation', 'An administrator typed shutdown', 'A DNS poisoning attack', 'A full DHCP scope'], 'Port security violations commonly err-disable the port.'],
    ['Five new PoE+ cameras work, but the sixth will not power on although the port is fine. What is the MOST likely cause?', ['The switch’s PoE power budget is exceeded', 'The camera has the wrong VLAN', 'Crosstalk on the cable', 'The camera is a giant'], 'Each switch has a total PoE budget.'],
    ['A 120 m copper Ethernet run has a weak, unreliable link. What is the problem?', ['Attenuation: the run exceeds the 100 m limit', 'Crosstalk caused by fibre', 'A duplicate IP address', 'Wrong DNS record'], 'Copper Ethernet is limited to 100 m.'],
    ['A port shows "administratively down". What does this mean?', ['It has been shut down by configuration', 'It detected a cable fault', 'It exceeded its PoE budget', 'It is a suspended LACP member'], 'Administratively down means disabled by a command.'],
    ['Which TWO problems commonly cause runts and late collisions on a copper link? (Choose two.)', ['A duplex mismatch', 'Collisions on a half-duplex segment', 'An MTU larger than 9000', 'Wrong DNS server', 'An expired certificate'], 2, 'Runts usually come from collisions, often due to duplex mismatch.'],
  ] },

{ id: 'n1-5.3', title: 'Troubleshoot network services', mins: 16,
  sum: 'Spanning tree problems, wrong VLANs and ACLs, routing tables and default routes, DHCP exhaustion, and wrong gateways, addresses and masks.',
  sec: [
    ['Switching issues', [
      '<b>STP</b>: a <b>network loop</b> (STP disabled or misconfigured) causes broadcast storms and MAC table flapping. Check <b>root bridge selection</b> (set the priority so the right core switch is root), <b>port roles</b> (root, designated, alternate/blocking) and <b>port states</b> (blocking, listening, learning, forwarding).',
      '<b>Incorrect VLAN assignment</b>: the port is in the wrong VLAN, so the device gets the wrong subnet or none.',
      '<b>ACLs</b>: a rule blocking legitimate traffic (check order and the implicit deny).',
    ]],
    ['Routing issues', [
      'Check the <b>routing table</b> for a route to the destination; a missing or wrong <b>default route</b> breaks internet access.',
    ]],
    ['Addressing issues', [
      '<b>Address pool exhaustion</b>: the DHCP scope is full; new clients get APIPA. Shorten leases or enlarge the scope.',
      '<b>Incorrect default gateway</b>: local traffic works but remote does not. <b>Incorrect IP address</b> or <b>duplicate IP address</b>: intermittent or no connectivity, address conflict warnings.',
      '<b>Incorrect subnet mask</b>: the host thinks some local addresses are remote (or the reverse), so some hosts are unreachable.',
    ]],
  ],
  key: [['Broadcast storm', 'Switching loop; check STP'], ['Root bridge', 'Lowest bridge ID; set priority'], ['Wrong VLAN', 'Wrong subnet'], ['Pool exhaustion', 'New clients get APIPA'], ['Wrong gateway', 'Local OK, remote fails'], ['Duplicate IP', 'Conflict warnings, intermittent']],
  tips: ['New guests get 169.254 addresses but existing users are fine: DHCP pool exhausted.', 'Network grinds to a halt after someone adds a cable between two switches: loop.'],
  q: [
    ['Right after someone connects a cable between two access switches, the network slows to a crawl and switch CPUs hit 100%. What is the MOST likely cause?', ['A switching loop causing a broadcast storm', 'DHCP pool exhaustion', 'A wrong default gateway', 'An expired certificate'], 'A loop without STP blocking floods broadcasts endlessly.'],
    ['Existing users work fine, but new visitors on the guest Wi-Fi get 169.254.x.x addresses. What is the MOST likely cause?', ['The DHCP scope is exhausted', 'The STP root bridge changed', 'The DNS server is down', 'TX/RX are transposed'], 'When the pool runs out, new clients fall back to APIPA.'],
    ['A PC can reach other hosts on its subnet but nothing on other subnets. Its IP and mask are correct. What should be checked?', ['The default gateway setting', 'The hosts file', 'The PoE budget', 'The SSID'], 'A wrong gateway breaks off-subnet traffic only.'],
    ['An access switch unexpectedly became the STP root bridge, causing poor traffic paths. How should this be fixed?', ['Lower the bridge priority on the intended core switch', 'Disable STP everywhere', 'Increase the MTU', 'Change the native VLAN to 1'], 'The lowest bridge ID wins; set priority on the core.'],
    ['A printer moved to a new desk now gets an address from the wrong subnet. What is the MOST likely cause?', ['The new switch port is in the wrong VLAN', 'The printer’s cable is too long', 'The DNS record expired', 'The router lacks BGP'], 'Incorrect VLAN assignment puts the device in the wrong subnet.'],
    ['Windows shows an address conflict warning and a server becomes intermittently unreachable. What is the problem?', ['A duplicate IP address', 'A wrong subnet mask on the router', 'A broadcast storm', 'Address pool exhaustion'], 'Two devices are using the same IP.'],
    ['A router can reach all internal networks but not the internet. Which TWO things should be checked? (Choose two.)', ['The default route in the routing table', 'The ISP-facing interface and next hop', 'The DHCP reservation for a printer', 'The STP port roles on access switches', 'The Wi-Fi channel width'], 2, 'Internet access usually depends on the default route and the WAN link.'],
  ] },

{ id: 'n1-5.4', title: 'Troubleshoot performance issues', mins: 14,
  sum: 'Congestion, bottlenecks, bandwidth and throughput, latency, packet loss and jitter, and wireless performance problems.',
  sec: [
    ['Wired performance', [
      '<b>Congestion/contention</b>: more traffic than a link can carry. <b>Bottlenecking</b>: one slow link or device limits everything behind it.',
      '<b>Bandwidth</b> is the link\'s capacity; <b>throughput</b> is what you actually get (less, because of overhead, errors and contention).',
      '<b>Latency</b>: delay. <b>Packet loss</b>: packets that never arrive. <b>Jitter</b>: variation in delay; hurts voice and video. QoS helps all three for real-time traffic.',
    ]],
    ['Wireless performance', [
      '<b>Interference</b>, especially <b>channel overlap</b> with neighbouring APs; <b>signal degradation or loss</b> through walls and distance; <b>insufficient wireless coverage</b> (dead spots).',
      '<b>Client disassociation issues</b>: clients drop off the AP (weak signal, power-saving, interference, deauthentication attacks).',
      '<b>Roaming misconfiguration</b>: APs with mismatched SSIDs or security, or overlapping cells set wrongly, so clients stick to a far AP or drop when moving.',
    ]],
  ],
  key: [['Bandwidth', 'Capacity'], ['Throughput', 'Actual delivered rate'], ['Latency', 'Delay'], ['Jitter', 'Variation in delay'], ['Bottleneck', 'Slowest point limits all'], ['Channel overlap', 'Neighbouring APs interfere'], ['Roaming', 'Same SSID and security on all APs']],
  tips: ['1 Gbps link but users get 300 Mbps at busy times: congestion/contention.', 'Calls fine at the desk, drop walking down the hall: roaming or coverage.'],
  q: [
    ['A branch has a 1 Gbps LAN but all users share a 50 Mbps internet link that is saturated at lunchtime. What is this?', ['A bottleneck at the WAN link', 'Jitter on the LAN', 'A switching loop', 'Packet loss from a bad cable'], 'The slowest link limits everything behind it.'],
    ['Video calls stutter because packet arrival times vary a lot, although average delay is low. What is the problem?', ['Jitter', 'Bandwidth', 'Attenuation', 'A duplicate IP'], 'Jitter is variation in delay.'],
    ['A file transfer over a 1 Gbps link only reaches 600 Mbps. Which term describes the 600 Mbps?', ['Throughput', 'Bandwidth', 'Latency', 'MTU'], 'Throughput is the actual rate achieved.'],
    ['Users lose Wi-Fi each time they walk between two floors, then reconnect after a few seconds. What should be checked?', ['Roaming configuration and coverage overlap between APs', 'The DHCP reservation for the printer', 'The router’s BGP neighbours', 'The STP root bridge'], 'Roaming problems and coverage gaps cause drops while moving.'],
    ['A Wi-Fi analyzer shows that three neighbouring APs all use 2.4 GHz channel 6 at strong signal. What should be done?', ['Move the APs to non-overlapping channels (1, 6, 11) or to 5 GHz', 'Increase transmit power on all three', 'Disable WPA3', 'Use wider 40 MHz channels on 2.4 GHz'], 'Channel overlap causes interference; spread APs across channels.'],
    ['A conference room has no usable Wi-Fi signal although the rest of the floor is fine. What is the problem?', ['Insufficient wireless coverage', 'Jitter on the WAN', 'A rogue DHCP server', 'Port flapping on the core'], 'A dead spot means coverage is insufficient there.'],
    ['Which TWO measures help voice traffic suffering from latency and jitter on a busy link? (Choose two.)', ['Configure QoS to prioritise voice', 'Increase bandwidth or reduce contention on the link', 'Turn off DNSSEC', 'Shorten the DHCP lease time', 'Use a longer copper cable'], 2, 'QoS and adequate capacity reduce delay and jitter for voice.'],
  ] },

{ id: 'n1-5.5', title: 'Tools and protocols for solving network issues', mins: 18,
  sum: 'Protocol analyzers, command-line tools, Nmap, LLDP/CDP, speed testers, hardware tools and the show commands.',
  sec: [
    ['Software tools', [
      '<b>Protocol analyzer</b> (Wireshark): captures and decodes packets.',
      'Command line: <code>ping</code> (reachability), <code>traceroute</code>/<code>tracert</code> (path), <code>nslookup</code> and <code>dig</code> (DNS), <code>tcpdump</code> (command-line capture), <code>netstat</code> (connections and listening ports), <code>ip</code>/<code>ifconfig</code>/<code>ipconfig</code> (interface settings), <code>arp</code> (IP-to-MAC table).',
      '<b>Nmap</b>: scans for hosts, open ports and services. <b>LLDP/CDP</b>: neighbour discovery: shows which switch and port a device is connected to. <b>Speed tester</b>: measures throughput.',
    ]],
    ['Hardware tools', [
      '<b>Toner</b> (tone generator and probe), <b>cable tester</b>, network <b>taps</b>, <b>Wi-Fi analyzer</b>, and a <b>visual fault locator</b> (a red laser that shows breaks or bad bends in fibre).',
    ]],
    ['Device commands', [
      '<code>show mac-address-table</code> (which MAC is on which port), <code>show route</code> (routing table), <code>show interface</code> (status, speed, duplex, counters), <code>show config</code> (configuration), <code>show arp</code> (IP-to-MAC), <code>show vlan</code> (VLANs and ports), <code>show power</code> (PoE use and budget).',
    ]],
  ],
  key: [['dig / nslookup', 'DNS queries'], ['tcpdump', 'CLI packet capture'], ['Nmap', 'Port and host scanning'], ['LLDP/CDP', 'Which switch port am I on'], ['Visual fault locator', 'Finds fibre breaks'], ['show interface', 'Errors, speed, duplex'], ['show mac-address-table', 'MAC to port'], ['show power', 'PoE budget']],
  tips: ['Which switch port is this phone on: LLDP/CDP or show mac-address-table.', 'Is the fibre broken or badly bent: visual fault locator.'],
  q: [
    ['A technician needs to know which switch and port a wall jack connects to, from the connected IP phone. Which protocol provides this?', ['LLDP/CDP', 'SNMP traps', 'NTP', 'DHCP relay'], 'Neighbour discovery protocols report the connected switch and port.'],
    ['Which tool reveals a break in a fibre patch cable by shining visible red light that leaks out at the fault?', ['Visual fault locator', 'Toner probe', 'Cable stripper', 'Loopback plug'], 'A VFL shows breaks and tight bends in fibre.'],
    ['An administrator wants to scan a subnet to find which hosts are up and which ports they have open. Which tool should be used?', ['Nmap', 'nslookup', 'arp', 'tracert'], 'Nmap discovers hosts and open ports.'],
    ['On a Linux server without a GUI, which tool captures packets from the command line?', ['tcpdump', 'dig', 'netstat', 'show vlan'], 'tcpdump captures traffic on the command line.'],
    ['Which switch command shows which MAC address is learned on which port?', ['show mac-address-table', 'show route', 'show power', 'show config'], 'The MAC address table maps MACs to ports.'],
    ['A switch port has errors and the technician suspects a duplex mismatch. Which command shows the duplex setting and error counters?', ['show interface', 'show arp', 'show vlan', 'show route'], 'show interface displays status, speed, duplex and counters.'],
    ['Which command queries a specific DNS server for an MX record on Linux, showing detailed output?', ['dig', 'ping', 'arp', 'tcpdump'], 'dig queries DNS records and shows detailed results.'],
    ['Which TWO commands show the mapping between IP addresses and MAC addresses? (Choose two.)', ['arp -a on a PC', 'show arp on a router', 'show power', 'tracert', 'nslookup'], 2, 'The ARP table maps IPs to MACs on hosts and network devices.'],
  ] }
);
