# Episode 03 comic art brief — The Default Gateway Doesn't Care

**Status:** Source-matched page brief. One **portrait 2:3 five-panel wordless visual plate** at `docs/portland-desk/assets/comics/ep03-page.png`. Separate accessible HTML/SVG text layer later. Do not touch live private prototype.

## Story contract

- **Time / place:** October, Year 2; Ethan **22**, two months working solo on Portland ROC help desk after Jules' practical. Storm-related power transfers along industrial river corridor. Harrowmere Northwest's **Gresham Building B**, warehouse closet and adjacent building-systems mechanical room. Jules remains help-desk lead, Jared Lindqvist senior network engineer, Ken Gresham dock supervisor, Reggie facilities field specialist. No generic hacker attack.
- **Ethan and Jules:** Faces/wardrobes match shared anchor; Ethan's drafting pencil for subnet math; Jules flannel, mug, wet bike shell and helmet. **Jared:** network engineer 42, seasoned slightly grizzled, tea mug, separate router/switch console laptop; distinguish from Ken. **Ken:** 51, clipboard on freight dock, visibly frustrated. **Reggie:** practical field tech with tool belt, at mechanical room or printer.
- **Incident logic:** First fault is a warehouse closet switch losing its trunk configuration during generator/battery transfer, trapping DHCP broadcasts; one workstation has APIPA. Jared restores trunk, lease works. Second fault: telemetry logger `192.168.10.65/26` wrongly given gateway `192.168.10.1`, while database `192.168.10.62/26` is across 64-address subnet boundary; Ethan readdresses logger `192.168.10.61`. Third intermittent fault: a retired HP LaserJet placed in Gresham breakroom with rogue static `10.100.4.55` inside DHCP pool, colliding with Carlos's workstation; local ARP shows **two MAC addresses**, separate switch ports; field printer disconnected and given DHCP reservation. Exact addresses/port IDs are for **external lettering only**, not bitmap.
- **Cost:** Ken holds dock door six for **40 minutes**, two trailers loaded late; later sweep finds **11 more undocumented static devices**; Ethan spends **2 off-the-clock hours** tagging them and Jules tells him not to do that again. No all-clear.

## Sequential five-panel choreography

1. **Wide, tense establishing:** Storm streaks tall fourth-floor PROC windows; lit active desks, wet bicycle shell, Jules with mug, Ethan at workstation as a tall queue screen fills with **amber unlabeled alert blocks**; Jared at adjacent laptop tracking outages. A phone lights up with no digits. Sense of real regional operations under stress.
2. **Medium split-location / first network isolation:** A Gresham warehouse worker squints at a disconnected blank manifest screen under fluorescent light; inset at building-closet switch Jared's gloved hand works a fiber uplink/managed switch with one clearly amber port LED among green LEDs; the distant warehouse client regains a normal green indicator. Avoid implying a cable had physically snapped.
3. **Large central / /26 realization:** Two adjacent silver server chassis in a mechanical-room rack are physically close, but separated via a subtle **two-tone logical boundary division** in the illustration. One has a red status light; Ethan at desk uses his real stainless mechanical pencil over a clean **unwritten** notepad with two neat separate blocks drawn **without digits**; Jules gestures across the divide. The picture must not imply two racks or a literal wall between them, and numeric subnet proof belongs to overlay.
4. **Tight evidence / competing identity:** On a local warehouse PC monitor and managed-switch laptop, **two distinct unlettered hardware-card thumbnails** alternate in diagnostic rows; two separate cable paths fan from switch to Carlo's desktop at one jack and an older beige office printer on another. Ethan and Jared make the connection through local ARP and switch port evidence, not a guessed remote ARP table. No IP digits, MAC hex, or fabricated real terminal output in plate.
5. **Wide bottom / harm and carry-forward:** Ken holds his clipboard at a temporarily held freight bay while two late-loaded trailers and delayed pallets are visible; Reggie disconnects the retired beige printer near breakroom. Returning to the ROC, a weary Ethan's desk is surrounded by **eleven blank paper inventory tabs** and a clock-like object with no dial numbers, Jules dissatisfied at his off-the-clock work. The line has stabilized, but there is a backlog of undocumented devices.

## Art prompt

> One completed page of exactly five sequential graphic novel panels, portrait 2:3, distinct ink-lined gutters, harmonious Portland clean technical cutaway / ligne claire, crisp even black outlines, wet storm gray light, blue server panels, small green and amber LEDs. Face and dress continuity from provided Ethan/Jules character reference; scenes alternate realistically between fourth-floor rainy regional desk and Gresham cross-dock/closet. Establish storm outage and stranded DHCP client, reveal a local subnet boundary between adjacent physical servers, show detective-like ARP/MAC comparison between two devices, end with the physical rogue printer and Ken's freight delay, plus eleven further static assets. All network art is mechanically credible: real Ethernet switch, actual server rack, dual separate endpoints, not magical floating packet stream. **No text, no letters, no words, no numbers, no watermarks, no logos, no caption rectangles, no speech balloons, unlabeled components, unprinted display screens.**

## External lettering / accessibility plan

Exact narrative excerpts only; render separately as selectable HTML/SVG captions:

- Panel 1 narration: “Fourteen priority incident tickets landed within three minutes”
- Panel 2 Jules: “The central DHCP server at our datacenter never saw the requests.”
- Panel 3 Ethan: “That leaves six host bits. Two to the sixth power gives sixty-four total addresses per subnet block.”
- Panel 4 Jared: “ARP proves two physical MACs are fighting over IP ten-dot-one-hundred-dot-four-dot-fifty-five,”
- Panel 5 Ken: “I'll also put in my notes that it took forty minutes.”

**Alt text:** Five panels follow an autumn outage at a Portland IT desk: storm warnings arrive; Gresham's switch is repaired while warehouse clients reconnect; Ethan sketches a network boundary that separates two nearby mechanical-room servers; investigators compare conflicting workstation and old printer identities; Ken's shipping dock stays delayed and Ethan ends the day amid a pile of undocumented devices.

**Canonical references:** `docs/portland-desk/narrative/03-the-default-gateway-doesnt-care.md` (“The ghost in the sixteen-hundred block,” “The boundary line on twenty-six,” “The printer that stole a desk,” “Port Twenty-Eight”), `docs/research/PORTLAND_TIMELINE.md`, `docs/research/PORTLAND_AUTHOR_BIBLE.md` Card 03, technical art and lettering standards.

**QA gate:** five panels, separate three faults visually; **two servers physically adjacent but /26 logically apart**; no false location/cross-WAN ARP; old printer is rogue host not the shipping desktop; wet Portland ROC, Gresham bay logistics; unresolved static sprawl, unpaid effort; no raster lettering or numerals.

### Rendered plate QA — 2026-11-30

- **File:** `docs/portland-desk/assets/comics/ep03-page.png`; 1024 × 1536 RGB PNG, sha256 `096db7ae2c8045e6602763dbccd3db121df1eac2d8602d1b77f00883a13da0c0`.
- **Result:** Five page tiers show storm-saturated bullpen, managed switch recovery, physical rack and notepad subnet boundary, distinct desktop/printer attached to switch, and held dock plus weary off-clock inventory notes. Ethan/Jules faces match reference. Technical diagrams remain purely physical/abstract; no false terminal output.
- **Zero-text check:** Visual inspection passed; `tesseract` recovered no text. IP/subnet/MAC strings must be live overlay.
- **Limitation:** Final paper tabs are visually several, not unmistakably eleven; the precise count and two-hours-unpaid cost belong in external caption. The lower dock/reconciliation panel combines simultaneous location cuts for a compact page.
- **Supporting-cast continuity edit:** Jared now has source-portrait dark, wavy graying hair, short beard and navy work shirt; Ken's face and bright orange supervisor vest now align with his Ep01 corrected appearance. Technical switch, subnet, printer and dock framing was preserved. New edit visually inspected and selected over original.
