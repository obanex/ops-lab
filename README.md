# Ops Lab

*A [Franex Solutions](https://franexsolutions.com) project.*

Learn IT support, Linux administration, networking, security, graphic design, photography, entrepreneurship, business leadership, project management and digital marketing by doing the real thing in simulations.
Everything runs in the browser: no backend, no build step, no dependencies.

**Live:** <https://opslab.franexsolutions.com/>

## What's inside

**Learn Linux.** A command-line course for complete beginners: 36 short lessons in nine modules (first
steps, files and folders, text and pipes, users and permissions, processes and services, around the
system, shell skills, an admin toolkit, and shell scripting up to a backup that cron runs nightly). Each lesson explains one idea, lists the commands, and gives you tasks in a real terminal that
tick themselves as you work. Stuck? *Show me* reveals the command and *Type it* fills it in. A cheat sheet
collects every command on one page, and the course ends by pointing you at the Sysadmin cases.

**A+ Exam Prep.** A complete preparation track for CompTIA A+ Core 1 (220-1201) and Core 2 (220-1202) at `#aplus`, in the
IT & Linux group. It has a lesson for each of the 63 exam objectives (key facts, exam tips and a quick check that needs 80% to
complete the objective), 452 original practice questions with explanations, drills by exam and domain (including "my mistakes"),
23 performance-based questions (matching, ordering, select-all and a router configuration), and timed mock exams: 90 questions in
90 minutes, drawn by the official domain weights and scored on the 100–900 scale against the real pass marks (675 and 700). A mock
in progress survives a reload. Readiness bars per domain come from each learner's answer history. Finishing every objective and
PBQ and passing both mocks earns the A+ Exam Prep certificate. It is an independent course, not affiliated with CompTIA, and no
question comes from a real exam. Objectives follow CompTIA's official exam objectives documents (220-1201 and 220-1202, version 4.0),
numbered the same way; titles are paraphrased. The troubleshooting methodology is not a Core 1 objective in V15, so it is
mentioned in the troubleshooting lessons rather than tested.

**Network+ Exam Prep.** The same kind of track for CompTIA Network+ N10-009 at `#netplus`: a lesson and quick check for each of the
25 official objectives (numbered as in CompTIA's objectives document, version 6.0), 191 original practice questions, 15 PBQs
(including subnetting, a routing table, switch-port and wireless configuration) and a 90-question mock weighted 23/20/19/14/24
and scored against the 720 pass mark. All exam tracks run on one engine, `examprep.js`; each track is a short config.

**Security+ Exam Prep.** CompTIA Security+ SY0-701 at `#secplus`: a lesson and quick check for each of the 28 official objectives
(numbered as in CompTIA's objectives document, version 7.0), 203 original practice questions, 15 PBQs (including a firewall rule
set, a quantitative risk calculation, incident response order, access control models and a business email compromise) and a
90-question mock weighted 12/22/18/28/20 and scored against the 750 pass mark.

**Video lessons.** Every exam-prep lesson has a video-style player (`video.js`) above the written lesson: slides built from the
lesson text reveal one line at a time, with chapters, seeking, speed, captions and full screen. Narration is the author's own
(cloned) voice: `node tools/voice-scripts.mjs` exports every line to `voice-scripts/` (one file per lesson plus `all.tsv`);
save each line as `audio/<lesson id>/<NN>.mp3` and add the lesson to `audio/manifest.json` with its line count. Lessons without
audio play silently at a reading pace.

**Cases.** Forty incidents, each a simulated machine with something wrong. You get a ticket and a
terminal; the checklist is evaluated against the machine's live state after every command, so a fix
only counts if it actually works. There are **40 cases, ten per track**, in **eight levels of five**: every five you solve, in any
track, unlocks the next level.

| Track | Cases |
| --- | --- |
| IT Support | Repeated lockouts from a phone, a jammed print queue, a new starter (without copying admin rights), read-only share access, a full mailbox, a BitLocker recovery call that needs the caller verified |
| Sysadmin | Disk full with a deleted-but-open log, nginx won't start, deploy permissions, a runaway cron job, an expired TLS certificate, an OOM crash loop, backups that silently failed |
| Network | Missing route and dead DNS, an API bound to localhost, a duplex mismatch, a DNS zone change that never reached the secondary, a duplicate IP |
| Security | SSH brute force, a cryptominer break-in, secrets in the web root, SQL injection in logs, phishing headers, privilege escalation, live ransomware |

**Field guides.** Thirty-one short, practical topics across the four tracks, each with key ideas,
commands to know, common mistakes and links to the cases that practise them.

**Every track has the same six tabs:** Cases, Hardware, Workbench, Field guide, Drills and Compare.

| Track | Hardware | Workbench | Drill | Reference table |
| --- | --- | --- | --- | --- |
| IT Support | Laptop, dock, printer, desk phone | Ticket triage with the impact × urgency matrix | Name that connector | Desk connectors |
| Sysadmin | Rack server, UPS, PDU, NAS | A Linux sandbox with practice tasks | chmod trainer | RAID levels |
| Network | Eight network devices | Cable devices and watch ARP, routing, DHCP and NAT | Crimp a T568B cable | — |
| Security | Security key, IP camera, badge reader, HSM | Firewall rule lab (first match wins) | Spot the phish | Sign-in methods |

Hardware is drawn front and rear with numbered, clickable parts and per-port tooltips, each with a
lesson, and every track has a find-the-part quiz.

**Guided or on your own.** Every case has an optional step-by-step guide. Choose *Guide me step by step*
and the ticket shows one step at a time: what to do and why, the command (with a *Type it* button), what
to look for in the output, and for file edits the exact change to make. A step moves on by itself when you
run its command or save the edit; Back and Next step move freely, and *I'll take it from here* switches back
to solving it yourself. Guided solves earn one star, so there is still a reason to come back and solve it alone.

**Certificates.** Finish the Linux course, or solve every case in a track, and you earn a certificate:
Linux Command Line, IT Support, Sysadmin, Network and Security, plus the Ops Lab certificate for all
40 cases and the whole course. Add your name and download it as an A4 PDF or a PNG (or print it). Each
shows the completion date, your stats and a certificate ID. The date travels with your progress; the
name stays on your device.

**Pick up where you left off.** A case in progress is saved as you work: leave, reload or close the
tab, and the machine is rebuilt exactly as you left it (commands, edited files, hints). Reset starts over.

**Stars and achievements.** Each solve is scored by hints used: none earns three stars, one or two earns
two, a guided solve one. Your best result per case is kept, with time and commands. Twenty achievements reward milestones
such as a no-hint P1, finishing a track, beating a case's time estimate, or finishing the Linux course.

**Works on phones.** On touch screens the terminal gets a key row with Tab, arrows and the symbols phone
keyboards hide (`| / - ~ * > $`), plus Ctrl+C.

**Learn Photography.** A 12-lesson course on a simulated camera (`#photo`). Learners change aperture, shutter
speed, ISO, focal length, white balance, focus and framing, then take the shot: exposure follows the real EV maths,
depth of field the thin-lens circle of confusion, and motion blur, camera shake, noise and colour casts are drawn from
the settings. Tasks are checked against each photo, from metering and depth of field to the rule of thirds and the
histogram. Finishing it earns the Photography Fundamentals certificate.

**Learn Digital Marketing.** A 12-lesson course (`#marketing`) in four modules where learners run the marketing
for Fernhill Coffee, a made-up online roaster. Each lesson opens a working tool: an ads report, a profit and
lifetime-value sheet, a checkout funnel, a search results preview, a keyword planner, the search ad auction
(ad rank = bid × Quality Score), a social ads manager, an email sender with segments and spam checks, a UTM link
builder, an A/B test with real significance maths, and a budget planner with diminishing returns. Tasks are
checked each time the tool runs. Finishing it earns the Digital Marketing certificate.

**Learn Graphic Design.** A 12-lesson course (`#design`) in four modules, designing for Juniper Bakery, a made-up
bakery: colour (WCAG contrast ratios, colour harmony on a wheel, the 60-30-10 rule), typography (a modular type
scale, line height and line length, font pairing, rendered with real fonts), layout (a real 12-column CSS grid,
spacing on an 8-point scale, cropping the café photo for 4:5, 9:16 and 16:9) and production (pixels per inch for
print, bleed, CMYK and PDF/X preflight, and web export formats against a 500 KB budget). Finishing it earns the
Graphic Design certificate.

**Designing in Canva.** A 10-lesson course (`#canva`) in the graphic design track. Canva cannot be embedded, so
lessons run in a practice editor that works like it and uses its menu names: Create a design and custom sizes,
Templates, Elements and layers, text Effects, Position (align, Tidy up, group), BG Remover, Brand Kit, Copy &
resize, Download (PNG with transparency, PDF Print with crop marks and bleed, MP4) and Share permissions. The
course page says Ops Lab is independent and not affiliated with Canva.

**Learn Entrepreneurship.** A 10-lesson course (`#entrepreneur`) in the Business group, planning Bloom Bowls, a
made-up smoothie-bowl stall: a lean canvas, customer interviews that avoid leading questions, TAM/SAM/SOM, a
pricing model with a demand curve, break-even, a six-month cash-flow plan, an experiment board with a pass mark set
in advance, a 30-second pitch builder, reading a P&L, and a funding calculator for equity and dilution. The course
page notes it is not financial, legal or tax advice.

**Learn Business Leadership.** A 10-lesson course (`#leadership`) in the Business group: the learner manages Bloom Bowls' newest
shop and its four staff. Tools: match a leadership style to each person, sort a week with the Eisenhower matrix,
build SBI feedback, a one-to-one conversation where listening builds trust, a meeting planner, a delegation board
with capacity, OKRs, a structured hiring plan and scorecard, a conflict-resolution sequence, and a RACI chart.

**Learn Project Management.** A 10-lesson course (`#projects`) in the Business group: opening Bloom Bowls' Riverside
shop by 1 March on $60,000. Tools: scope and a SMART objective, a power/interest stakeholder grid, PERT three-point
estimates, a live critical-path Gantt with speed-ups, a budget with contingency, a risk register with responses, a
Kanban board with a WIP limit, earned value (SPI and CPI), an honest RAG status report, and a change request.

**Welcome page (home page).** First-time visitors land on a short welcome page (`#welcome`): one line on what
Ops Lab is, then all twelve courses straight away, grouped IT & Linux / Creative / Business with filter tabs. Each
course card shows its size, your progress and a Start / Continue button. Below that is a row of other free tools
(incident cases, field guides, hardware teardowns, the network workbench, drills, certificates) and, for visitors
who aren't signed in, a sign-up strip.
On the website, picking a start offers a free account first, with a link to skip it; after signing up they go
straight to the case or lesson they picked. Returning learners go to the incident board, which also lives at `#board`.

**Profile.** `#profile` shows your photo and display name, a summary of everything earned, stars by track,
your badges and certificates, and account settings: change password, sync, progress codes and sign out. The name
and a small photo are kept with your progress, so they follow your account (or your Claude account inside the
artifact). The display name greets you on the board and pre-fills your certificates.

**Accounts.** On the website, learners can create a free account with an email and password (Supabase).
Their progress (solved cases, stars, achievements, lessons and certificates) is saved to the account and
merges with whatever is on the device when they sign in, so it follows them to any browser. Each
learner's row is protected by row-level security: only they can read or change it.

**Admin dashboard.** `#admin` is a learner dashboard for site admins, on the website only. Overview: learners,
active this week, enrolments, completions, certificates, average IT level, new and active learners per week, and
enrolled versus completed for each course. Courses: enrolled, in progress, completed, completion rate, average
progress and average stars per course, then each course's learners and how many reached each lesson. Learners:
search, filters and sorting, and a page per learner with their IT level, stars, badges, certificates and progress
in every course. Export CSV downloads the whole list. Access is enforced in the database: run
[`supabase/admin.sql`](supabase/admin.sql) once in the Supabase SQL editor with your email in step 4. It adds a
private `admins` table and an `ops_admin_learners()` function that refuses anyone not in that table. Admins see an
Admin button in the top bar. Only learners with accounts appear; people who never sign in keep progress in their browser.

**Progress across devices.** In the Claude artifact, progress is saved to your Claude account
automatically. Anywhere, the Progress button gives a short code (like `OPS-A000-07Y`) and a sync link;
enter the code or open the link on another device and the solved cases merge. (Codes carry solved cases only; finished Linux lessons sync through the Claude account.)

**Themes.** A light, colourful design: white cards on a tinted page, with a header band in each track's colour. Four palettes in the Theme menu: Sky, Mint, Lilac and Peach.

## The simulated shell

`term.js` implements a small Linux host: a virtual filesystem with owners and modes, users and groups,
`sudo`, processes, systemd-style services and journals, cron, ufw (first match wins, like the real one),
routing, DNS and an nginx config checker. The shell supports pipes, redirects, `&&`, `;`, globbing, tab
completion, history, variables and `export`, `$(command)` and `$((math))`, brace expansion, aliases, exit
codes, `if`/`for`/`while`, scripts with arguments that run in their own child shell, symbolic links, and
around 100 commands including `grep`, `awk`, `sort | uniq -c`, `df`, `du`,
`lsof +L1`, `tree`, `tar`, `gzip`, `apt`, `useradd`, `systemctl`, `journalctl`, `ss`, `ip`, `curl`, `ufw`, `crontab`, `rsync` and an in-page `nano`.

IT Support cases run in a helpdesk console instead (`itdesk.js`): PowerShell-style cmdlets such as
`Get-ADUser`, `Unlock-ADAccount`, `Get-PrintJob`, `Add-ADGroupMember`, `Get-MailboxStatistics` and
`Get-EventLog` over a simulated directory, print server, file share and mailbox.

## Run it

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | Layout and styles (four light palettes) |
| `shell.js` | Routing, home board, track pages, field-guide reader |
| `welcome.js` | The welcome page for new visitors and its sign-up-then-start flow |
| `profile.js` | The Profile page: photo, display name, stars, badges, certificates and account settings |
| `linux-lessons.js` | The Linux course: modules, lessons, task checks and the cheat sheet |
| `linux.js` | The course page, the lesson screen and the home-page banner |
| `photo-lessons.js` | Photography scenes, the camera maths (exposure, depth of field, motion) and the 12 lessons |
| `photo.js` | The simulated camera, the photography course page and lesson screen |
| `marketing-lessons.js` | The marketing course: Fernhill Coffee's data, the model behind each tool and the 12 lessons |
| `marketing.js` | The marketing tools, the course page and lesson screen |
| `design-lessons.js` | The design course: colour, type, layout, crop, resolution, print and export models and the 12 lessons |
| `design.js` | The design tools, the course page and lesson screen |
| `canva-lessons.js` | The Canva course: the practice editor's operations, templates and the 10 lessons |
| `canva.js` | The practice editor, the Canva course page and lesson screen |
| `entre-lessons.js` | The entrepreneurship course: Bloom Bowls' numbers, the business models and the 10 lessons |
| `entre.js` | The business tools, the course page and lesson screen |
| `lead-lessons.js` | The business leadership course: the team, the generic tool models and the 10 lessons |
| `lead.js` | The business leadership tools, the course page and lesson screen |
| `pm-lessons.js` | The project management course: the Riverside project's data, the schedule maths and the 10 lessons |
| `pm.js` | The project tools, the course page and lesson screen |
| `aplus-c1a.js` … `aplus-c2c.js` | A+ content: one entry per exam objective with its lesson and practice questions (Core 1 and Core 2) |
| `aplus-pbq.js` | The 23 A+ performance-based questions |
| `video.js` | The video lesson player; `tools/voice-scripts.mjs` exports its narration scripts |
| `examprep.js` | The exam-prep engine: track page, lessons and quick checks, practice drills, mock exams and the PBQ simulator |
| `aplus.js` | The A+ track's config (exams, domains, weights, pass marks) |
| `netplus-1.js`, `netplus-2.js` | Network+ content: one entry per N10-009 objective with its lesson and practice questions |
| `netplus-pbq.js` | The 15 Network+ performance-based questions |
| `netplus.js` | The Network+ track's config |
| `secplus-1.js` … `secplus-3.js` | Security+ content: one entry per SY0-701 objective with its lesson and practice questions |
| `secplus-pbq.js` | The 15 Security+ performance-based questions |
| `secplus.js` | The Security+ track's config |
| `accounts.js` | Sign up, sign in, password reset and account sync with Supabase (public site only) |
| `admin.js` | The admin learner dashboard (`#admin`), website only |
| `supabase/admin.sql` | One-time database setup for the admin dashboard: the admins table and its two functions |
| `progress.js`, `sync.js` | Solved cases, best scores, achievements and finished lessons; progress codes, sync links and Claude account sync |
| `achieve.js` | Achievement rules, unlock toasts and the achievements grid |
| `certs.js` | Certificate rules, the certificate drawing, and the PNG and PDF downloads |
| `term.js` | The simulated host, shell and terminal UI |
| `cases.js` | First case batch, the case view and shared case helpers |
| `itdesk.js` | Helpdesk console (cmdlets over a simulated directory) and the IT Support cases |
| `cases2.js` | Second case batch |
| `cases3.js` | Third case batch (ten per track) and the eight unlockable levels |
| `walkthroughs.js` | The step-by-step guide for every case |
| `guides.js`, `guides2.js` | Field-guide content |
| `data.js`, `data2.js` | Device catalogues, per-track compare columns and reference tables |
| `app.js` | Device viewer, lesson, quiz, crimping drill, comparison table |
| `bench.js` | Network workbench: topology editor and IPv4/Ethernet simulation |
| `workbench2.js` | Triage desk, Linux sandbox and firewall lab |
| `drills.js` | Connector, chmod and phishing drills |

To add a Linux lesson, add an entry to `LESSONS` in `linux-lessons.js`: an optional `setup(m)`, the `intro`, `keys` and `recap`, and `tasks` that each have a `check(s)` (it sees the machine, the line just run and its output) or `answers` for a question.

To add a case, push an entry onto `OpsCases.CASES` and add its id to a level in `cases3.js`: a `setup(m)` that builds the machine, a list of
`objectives` with `check(m)` functions, optional `questions`, `hints` and a `learned` debrief.

## Scope

Hosts, logs, IPs and keys are fictional. Addresses come from ranges reserved for documentation
(RFC 5737) and private ranges; example domains use `.example`. Progress is stored in your browser (and your Claude account inside the artifact); a progress code records only which cases are solved.

---

© 2026 [Franex Solutions](https://franexsolutions.com). All rights reserved.
