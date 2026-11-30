/*
 * Source-review comic gallery. All lettering remains live HTML, separate from
 * zero-text image plates. Beat summaries are grounded in the active Portland
 * timeline, author bible beat matrix, and shipped chapter sources; they are
 * editorial captions, not fabricated quotations or dialogue balloons.
 */
"use strict";

const EPISODES = [
  {
    id: "ep00", title: "The Four Rubber Bands", act: "Act I · Getting in",
    context: "Gresham warehouse · Year 1, late July · Ethan, 20",
    source: "00-the-four-rubber-bands.md",
    beats: [
      "On a night off from Gresham's graveyard dock, Ethan scatters three hundred flashcards across his cramped East Portland kitchen after another failed practice exam.",
      "His retired-machinist father points to a salvaged motherboard with swollen capacitors and a broken RAM latch: parts and their relationships matter more than reciting facts.",
      "Ethan regroups the cards into four distinct bands—red trivia, green hardware, yellow identity and boundaries, blue diagnostic practice.",
      "At the Beaverton testing center, the A+ Core 1 retake score is 690, fifteen points above the passing line; the first attempt had been 592.",
      "He drives into the rain with a paper result on the passenger seat and concrete dust still on his boots. The certificate does not move him off the dock."
    ]
  },
  {
    id: "ep01", title: "The Paper Cert", act: "Act I · Getting in",
    context: "Gresham warehouse · Year 2, February · Ethan, 21",
    source: "01-the-paper-cert.md",
    beats: [
      "Line 4's scale terminal fails while outbound Seattle and Boise trailers are scheduled for five in the morning.",
      "Ethan is on freight, not IT. He resets the master power too quickly, wiping forty unsynced weight records.",
      "He breaks a RAM latch while troubleshooting. Rosa lends him a multimeter, and careful voltage checks replace guesses about POST codes.",
      "The real faults include a ribbon cable chafed on stamped steel and a bent serial pin. Ethan uses Kapton tape and the outer barrel of his father's drafting pencil, then corrects the baud mismatch.",
      "Line 4 runs again, but forty cartons need reweighing and Seattle leaves 51 minutes late. Ken's referral records the delay and says Ethan is worth training."
    ]
  },
  {
    id: "ep02", title: "The Live Board", act: "Act I · Getting in",
    context: "Portland Regional Operations Center · Year 2, late August · Ethan, 21",
    source: "02-the-live-board.md",
    beats: [
      "Jules Brooks gives Ethan a dual-headset bridge at Workstation 14 for his final supervised practical after six months of IT rotation.",
      "A live payroll crash reaches the queue. Ethan proposes a reimage, threatening Maya's unsynced records and her trust.",
      "Safe Mode requires a BitLocker recovery key, and Ethan needs approved, verified access before retrieving it for Maya.",
      "He reads Event Viewer instead of disabling eighteen services at random; an overnight display-driver update caused the payroll crash.",
      "Ethan disables hardware acceleration and rolls back the driver. Jules signs his rotation sheet, but Maya keeps checking his work."
    ]
  },
  {
    id: "ep03", title: "The Default Gateway Doesn't Care", act: "Act II · The wire",
    context: "Portland desk / Gresham dock · Year 2, October · Ethan, 22",
    source: "03-the-default-gateway-doesnt-care.md",
    beats: [
      "Autumn squalls hit the region, and fourteen priority tickets land on the Portland board in three minutes.",
      "In Gresham, clients fall back to APIPA addresses after a switch loses its trunk settings. Jared restores the VLAN trunk and DHCP path.",
      "Two servers sit in the same mechanical-room cabinet but on opposite sides of a /26 boundary. Ethan corrects the logger's off-link gateway and address.",
      "Local ARP evidence shows Carlos's workstation and an old breakroom printer claiming the same IP from separate switch ports.",
      "Ken holds dock door six forty minutes and two trailers load late. The printer is moved to a safe reservation, but eleven undocumented static devices remain."
    ]
  },
  {
    id: "ep04", title: "The Name Is Not the Number", act: "Act II · The wire",
    context: "Portland desk / remote workers · Year 3, March · Ethan, 22",
    source: "04-the-name-is-not-the-number.md",
    beats: [
      "Remote workers have healthy VPN tunnels but cannot reach payroll and internal pages. Greg in Hillsboro is one of the callers.",
      "Greg's laptop contains an old hosts-file override from a contractor's staging trailer. Removing it exposes a larger DNS failure.",
      "Lookup tests show the laptop asking its home router for internal names; the new split-tunnel profile lacks the internal suffix and favors Wi-Fi DNS.",
      "Lena corrects the VPN profile, and affected users reconnect and clear negative DNS cache entries. Seventy users regain access.",
      "Ethan sends the split-horizon design issue to Jared, who resents the escalation. Four of Ethan's own tickets miss their response target."
    ]
  },
  {
    id: "ep05", title: "The Wire Has Two Ends", act: "Act II · The wire",
    context: "Rainy Portland operations center / archive server · Year 3, April · Ethan, 22",
    source: "05-the-wire-has-two-ends.md",
    beats: [
      "Jared blames Chicago's firewall when his archive script and Gresham intake terminals cannot connect on TCP port 8443.",
      "An immediate reset differs from a timeout. One warehouse machine hits a closed port; another uses a stale shortcut to an empty address.",
      "On the archive server, the backup receiver is stopped after a locked log file. Ethan clears the lock and restarts the service; the port listener and Gresham intake return.",
      "Jared's catch-up script then opens and closes connections so rapidly that over 15,000 client sockets sit in TIME_WAIT. His own ephemeral ports run out.",
      "Pooling sixteen persistent connections fixes the script, but Tuesday backups for three shares never existed. Ethan and Jared stay until nine to rerun them."
    ]
  },
  {
    id: "ep06", title: "The Portland Flood", act: "Act II · The wire",
    context: "Portland sub-basement / operations center · Year 3, late May · Ethan, 22",
    source: "06-the-portland-flood.md",
    beats: [
      "Jules calls Ethan before four in the morning. He arrives at rain-soaked Building C as Jared unloads spare switches by the emergency generator.",
      "Eight inches of floodwater surround two dead lower switches. Jared checks the rack for stray voltage before anyone handles the equipment.",
      "The team installs spare switches higher in the rack. Ethan maps billing, telemetry, and voice VLANs and verifies the bundled fiber uplinks and spanning-tree state.",
      "When power returns, more than 150 devices start together. Stale eight-day DHCP leases exhaust the pool until Ethan clears them and shortens lease time.",
      "Twelve label printers still need patching until ten; Jared's pooling change slips two weeks. Jules assigns Ethan overnight rotation."
    ]
  },
  {
    id: "ep07", title: "The Port That Is Open", act: "Act III · Identity and threats",
    context: "Portland desk / Willamette River plant · Year 3, August · Ethan, 22",
    source: "07-the-port-that-is-open.md",
    beats: [
      "A year into the desk job, Ethan checks his four-band cards as Jared requests access for an old Telnet management script.",
      "A prior capture showed Jared's enable password crossing in cleartext. Ethan helps move the supported switches toward SSH with keys.",
      "Maya's mail client needs encrypted submission; Leah's plant telemetry needs a VPN rather than exposing raw industrial protocols over the WAN.",
      "A contractor's hotel RDP request stays behind VPN and a jump host, rather than opening 3389 to the public internet.",
      "Six older switches are patched behind a jump host. On a later overnight shift, Ethan guesses the wrong Gresham port and stops the pack station for thirty-five minutes."
    ]
  },
  {
    id: "ep08", title: "Prove Who You Are", act: "Act III · Identity and threats",
    context: "Portland Regional Operations Center · Year 3, October · Ethan, 23",
    source: "08-prove-who-you-are.md",
    beats: [
      "Monday begins with two dozen account lockouts on the dispatch board before standup.",
      "Todd believes a password plus PIN is MFA. Ethan explains that two knowledge secrets are still only one factor type.",
      "Dev's old service credential retries until the account locks. The team stops the script and moves its secret into a vault before unlocking.",
      "Reggie brings a stairwell badge log showing two entrants on one swipe, a physical reminder that authentication has boundaries outside the screen.",
      "Todd's manager complains about Ethan's curt refusal to weaken MFA. The written complaint helps cost him the October Tier 2 posting."
    ]
  },
  {
    id: "ep09", title: "Don't Click That", act: "Act III · Identity and threats",
    context: "Portland accounting / help desk · Year 3, December · Ethan, 23",
    source: "09-dont-click-that.md",
    beats: [
      "Maya nearly follows a fake Microsoft mailbox warning. The displayed login name hides a typosquatted destination.",
      "Sam receives a targeted zipped attachment that names his project details. He stops short of opening it.",
      "A spoofed CFO email tries to change vendor wire instructions. Marisol verifies with the executive through a trusted internal phone number.",
      "An apparent vendor site has a genuine TLS certificate for a typosquatted domain. Encryption does not prove vendor identity.",
      "AP calls every vendor and holds the wire batch three hours; two real payments go late. Ethan saves indicators that will not match the later intrusion."
    ]
  },
  {
    id: "ep10", title: "Something on the Box", act: "Act III · Identity and threats",
    context: "Gresham warehouse / Portland desk · Year 4, February · Ethan, 23",
    source: "10-something-on-the-box.md",
    beats: [
      "Three weeks into Tier 2, Ethan and Jules answer the red malware queue while a February squall rattles the Portland office windows.",
      "Maya's legitimate PDF merger came bundled with unwanted adware and browser toolbars through a preselected installer checkbox.",
      "Todd disconnects a laptop spreading a script across network shares. The desk isolates the host and escalates to security operations.",
      "Ken's Gresham laptop carries a signed dropper. The certificate was revoked after its key was stolen, but Ethan trusts it for two minutes.",
      "Ken keeps working after Ethan's premature reassurance. The required reimage destroys two years of local notes and carrier contacts."
    ]
  },
  {
    id: "ep11", title: "The Air Is Shared", act: "Act III · Identity and threats",
    context: "Portland lobby / Gresham warehouse · Year 4, April · Ethan, 23",
    source: "11-the-air-is-shared.md",
    beats: [
      "Jules hands Ethan a spectrum analyzer whose crowded radio signals are busier than the lobby should be.",
      "Maya finds two networks using the corporate name. Ethan insists on WPA-Enterprise certificate validation, not whichever radio has the strongest signal.",
      "Rita's well-meaning conference-room travel router is still an unauthorized open access point, so the team unplugs it.",
      "Wireless operations traces a separate evil-twin device beneath a lobby bench. Reggie identifies the inner badge door and camera blind spots nearby.",
      "Gresham scanners need safer profiles. Ken's crew scans by hand at two doors until noon while Ethan re-enrolls them and saves a weekly wireless baseline.",
    ]
  },
  {
    id: "ep12", title: "When the Ticket Escalates", act: "Act III · Identity and threats",
    context: "Portland desk / plant, Chicago incident bridge · Year 4, late June · Ethan, 23",
    source: "12-when-the-ticket-escalates.md",
    beats: [
      "Maya's loud adware complaint is only an event; her scanner had already quarantined the installer. Ethan stops himself before an unnecessary reimage.",
      "Nora's quiet mailbox rule leads to active credential theft and a memory-resident command beacon. Jules recognizes a genuine incident.",
      "Jared links Todd's USB-triggered script through a jump host to the plant gateway. Four small tickets are now one coordinated intrusion.",
      "Ethan pulls Todd's network cable while the second remote RAM capture is still streaming. The first dump is complete; a later local capture cannot recover the missed moment.",
      "The plant loses a shift to manual override. After Nia questions the capture tradeoff, Ethan tells the truth about it in his Portland security-operations application."
    ]
  }
];

/* Visual descriptions follow the thirteen episode art briefs. Final image QA
 * should verify each description against its actual rendered PNG. */
const ART_ALTS = {
  ep00: "Five-panel page: Ethan scatters flashcards across a cramped kitchen; his machinist father points out damaged motherboard components; Ethan makes four colored study stacks; he finishes an exam in Beaverton; he sits in his old car in the rain, still dressed for dock work.",
  ep01: "Five panels: a Gresham freight conveyor stops; Ethan rushes a master power switch; he breaks a memory latch while Rosa checks electrical power; they inspect chafed wire and a bent serial pin; the sorting line restarts but one trailer leaves late.",
  ep02: "Five panels: Jules hands Ethan a second headset at a busy Portland desk; Maya recoils at his suggested reimage; Jules approves access for an encrypted-drive recovery step; Ethan studies an error log; Jules signs his rotation sheet while Maya remains wary.",
  ep03: "Five panels: storm alerts fill the Portland queue; Gresham workers recover after a switch trunk repair; Ethan sketches a subnet boundary between two neighboring servers; investigators compare one desktop and an old printer claiming the same address; delayed freight and undocumented devices remain.",
  ep04: "Five panels: Ethan handles a remote payroll complaint in the rainy Portland operations center; he finds an old local host override; a home router answers an internal DNS request that should traverse the VPN; Lena corrects the profile; Jared accepts an unwelcome escalation while Ethan's queue grows.",
  ep05: "Five panels: Ken's Gresham intake and Jared's archive script both fail; two terminals reveal refusal versus timeout; the stopped archive receiver service is restarted; Jared's client workstation floods its own temporary ports with short-lived connections; Ethan and Jared stay late beside the recovered pooling script.",
  ep06: "Five panels: a rain-soaked crew reaches Building C with spare switches; they check for electrical danger beside a flooded lower rack; new switches are mounted above the water and fiber paths rebuilt; a full DHCP pool keeps desks disconnected after utility power returns; shipping clerks handwrite labels while Jules assigns overnight duty.",
  ep07: "Five panels: Ethan considers Jared's old Telnet request and study cards; a capture exposes a cleartext password and SSH replaces it; Maya's mail and Leah's plant telemetry require secure protocols; a hotel contractor uses VPN and a jump host for Remote Desktop; Ethan's later wrong-port shutdown delays Gresham packing.",
  ep08: "Five panels: a rainy desk fills with account-lockout alerts; Ethan explains Todd's second authentication factor by showing a phone app; a developer waits while a retrying script is stopped; an unsecured follower walks through a badge-controlled door; Ethan learns a tone complaint helped cost him a promotion.",
  ep09: "Five panels: Maya pauses at a fake login page; Sam stops short of opening a suspicious archive; Marisol verifies a supposed CFO wire change on a trusted phone number; Ethan checks a padlock on a lookalike vendor site; accounting spends the afternoon calling vendors while two payments run late.",
  ep10: "Five panels: Ethan and Jules answer malware alerts in winter rain; Maya's PDF utility brought unwanted browser toolbars; Todd unplugs a spreading workstation; Ken calls from Gresham as Ethan checks a revoked signing certificate; Ken faces a reimaged laptop that has lost years of local notes.",
  ep11: "Five panels: Jules presents a crowded wireless analyzer; Maya hesitates beside a stronger duplicate corporate network; an unauthorized conference-room router is unplugged; Reggie and Ethan find another access point under a lobby bench; Ken watches as Gresham staff scan by hand during safer scanner enrollment.",
  ep12: "Five panels: Ethan nearly reimages Maya's already-quarantined laptop; Nora's quiet mailbox evidence reveals an active intrusion; Jared connects Todd's compromised workstation to a plant gateway; Ethan disconnects the network during a second remote memory capture; he later writes honestly about that loss in a security-role application."
};

/*
 * Portable review source: research/comics/gallery/ in the checkout.
 * If these three files are later copied intact into any subdirectory beneath
 * docs/portland-desk/, the same URLs resolve against that Docsify root.
 * This does not publish or copy anything by itself.
 */
function portlandRoot() {
  const pathname = window.location.pathname;
  if (/(?:^|\/)research\/comics\/gallery(?:\/|$)/.test(pathname)) {
    return "../../../docs/portland-desk/";
  }
  const marker = "/portland-desk/";
  const markerIndex = pathname.lastIndexOf(marker);
  if (markerIndex !== -1) {
    const tail = pathname.slice(markerIndex + marker.length).replace(/index\.html$/, "");
    const folderDepth = tail.split("/").filter(Boolean).length;
    return "../".repeat(folderDepth);
  }
  return "../../../docs/portland-desk/";
}

const PORTLAND_ROOT = portlandRoot();
const ART_ROOT = `${PORTLAND_ROOT}assets/comics/`;
const CHAPTER_ROOT = `${PORTLAND_ROOT}index.html#/narrative/`;
const themeLink = document.getElementById("theme-tokens");
if (themeLink) themeLink.href = `${PORTLAND_ROOT}../tokens.css`;
const localFonts = document.createElement("style");
localFonts.textContent = `
  @font-face {
    font-family: "Portland Gagalin";
    src: url("${PORTLAND_ROOT}assets/fonts/gagalin.otf") format("opentype");
    font-display: swap;
  }
  @font-face {
    font-family: "Portland Komika";
    src: url("${PORTLAND_ROOT}assets/fonts/komika-text.ttf") format("truetype");
    font-display: swap;
  }
`;
document.head.append(localFonts);
const elements = {
  list: document.getElementById("episode-list"),
  select: document.getElementById("episode-select"),
  number: document.getElementById("episode-number"),
  act: document.getElementById("episode-act"),
  title: document.getElementById("chapter-title"),
  context: document.getElementById("chapter-context"),
  progress: document.getElementById("chapter-progress"),
  art: document.getElementById("comic-art"),
  fallback: document.getElementById("art-fallback"),
  fullSize: document.getElementById("full-size-link"),
  beatList: document.getElementById("beat-list"),
  beatCount: document.getElementById("beats-count"),
  source: document.getElementById("source-link"),
  previous: document.getElementById("previous"),
  next: document.getElementById("next"),
  announce: document.getElementById("chapter-announcement")
};

let currentIndex = 0;

function createNavigation() {
  EPISODES.forEach((episode) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    const number = document.createElement("span");
    const name = document.createElement("span");
    a.href = `#${episode.id}`;
    a.dataset.episode = episode.id;
    number.className = "episode-index";
    number.textContent = episode.id.slice(2);
    name.className = "episode-name";
    name.textContent = episode.title;
    a.append(number, name);
    li.append(a);
    elements.list.append(li);

    const option = document.createElement("option");
    option.value = episode.id;
    option.textContent = `${episode.id.slice(2)} · ${episode.title}`;
    elements.select.append(option);
  });
}

function indexFromHash() {
  const id = window.location.hash.slice(1);
  const match = EPISODES.findIndex((episode) => episode.id === id);
  return match === -1 ? 0 : match;
}

function showEpisode(index, announce = true) {
  currentIndex = index;
  const episode = EPISODES[index];
  const imagePath = `${ART_ROOT}${episode.id}-page.png`;
  elements.number.textContent = `EPISODE ${episode.id.slice(2)}`;
  elements.act.textContent = episode.act;
  elements.title.textContent = episode.title;
  elements.context.textContent = episode.context;
  elements.progress.textContent = `${index + 1} / ${EPISODES.length}`;
  elements.progress.setAttribute("aria-label", `Chapter ${index + 1} of ${EPISODES.length}`);
  elements.select.value = episode.id;
  elements.art.alt = ART_ALTS[episode.id];
  elements.art.hidden = false;
  elements.fallback.hidden = true;
  elements.art.src = imagePath;
  elements.fullSize.href = imagePath;
  elements.source.href = `${CHAPTER_ROOT}${episode.source.replace(/\.md$/, "")}`;
  elements.beatCount.textContent = `${episode.beats.length} story beats`;
  elements.beatList.replaceChildren();
  for (const beat of episode.beats) {
    const li = document.createElement("li");
    li.textContent = beat;
    elements.beatList.append(li);
  }
  elements.previous.disabled = index === 0;
  elements.next.disabled = index === EPISODES.length - 1;
  for (const link of elements.list.querySelectorAll("a[data-episode]")) {
    if (link.dataset.episode === episode.id) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  document.title = `${episode.title} · Portland Desk Comic Review`;
  if (announce) {
    elements.announce.textContent = `Episode ${episode.id.slice(2)}: ${episode.title}, ${index + 1} of ${EPISODES.length}.`;
    elements.title.focus({ preventScroll: true });
    document.getElementById("chapter").scrollIntoView({ block: "start" });
  }
}

function goToIndex(index) {
  if (index < 0 || index >= EPISODES.length) return;
  const id = EPISODES[index].id;
  if (window.location.hash === `#${id}`) showEpisode(index);
  else window.location.hash = id;
}

elements.art.addEventListener("error", () => {
  elements.art.hidden = true;
  elements.fallback.hidden = false;
  elements.fullSize.hidden = true;
});
elements.art.addEventListener("load", () => {
  elements.art.hidden = false;
  elements.fallback.hidden = true;
  elements.fullSize.hidden = false;
});

createNavigation();
showEpisode(indexFromHash(), false);
window.addEventListener("hashchange", () => showEpisode(indexFromHash()));
elements.select.addEventListener("change", () => {
  const index = EPISODES.findIndex((episode) => episode.id === elements.select.value);
  goToIndex(index);
});
elements.previous.addEventListener("click", () => goToIndex(currentIndex - 1));
elements.next.addEventListener("click", () => goToIndex(currentIndex + 1));
document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.target.closest("a, button, input, select, textarea, [contenteditable]")) return;
  if (event.key === "ArrowLeft") { event.preventDefault(); goToIndex(currentIndex - 1); }
  if (event.key === "ArrowRight") { event.preventDefault(); goToIndex(currentIndex + 1); }
});
