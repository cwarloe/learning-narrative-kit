# Episode 01 comic art brief — The Paper Cert

**Status:** Source-matched art brief. Deliver one **portrait 2:3 five-panel visual plate**, `docs/portland-desk/assets/comics/ep01-page.png`. No publication or private-prototype edits; captions later as accessible HTML/SVG.

## Story contract

- **Time / place:** February, Year 2, **2:24–6:15 a.m.**, Harrowmere Northwest Gresham distribution warehouse high-bay cross-dock. Ethan **21**, still stages freight on graveyard shift, orange hi-vis vest over canvas jacket, work boots. **Line 4** automated weighing-and-sorting equipment fails during pre-dawn dispatch. Seattle trailer departs **51 minutes late**, Ken pays in a named report. Boise departs shortly after five. No instant technician appointment; Ken writes a referral a week later into a six-month IT rotation.
- **Continuity:** Ethan's lanky, messy-haired appearance matches character anchor. His stainless drafting pencil is important; four colored card bands can peek from back pocket. **Ken Vance**, 51, freight supervisor with scarred clipboard and hard-used work clothes. **Rosa Ibarra**, 44, headlamp over beanie, practical maintenance gear, yellow handheld multimeter, sturdy flashlight; knowledgeable peer, not magic helper.
- **Technical reality:** Rugged industrial PC inside gray NEMA steel cabinet, small two-digit LED display **visually unprinted**, green dual-channel RAM with a single **broken white retention latch**, 40-conductor flat gray ribbon chafed against sharp grounded metal chassis edge, yellow Kapton tape + zip ties, red +5 V rail sag tested with **black reference on bare steel**, 9-pin trapezoid **male DB-9 plug**, top row five and bottom four, second pin bent flush to blue insulator; pencil's rigid **outer steel barrel** levering the pin, **not** the too-small hollow sleeve. Small eight-switch DIP package. Avoid readable instrument values and synthetic error text.

## Sequential five-panel choreography

1. **Wide establishing / stakes:** Cold pre-dawn huge cross-dock; stopped conveyor, amber fault beacon, backed-up cartons and idling freight trailers. Ethan in orange safety vest looks toward the dead scale cabinet as Ken rushes in carrying clipboard. High roof lamps, wet yard visible, no visible branded signs.
2. **Tight action / first damaging mistake:** Ethan's hand flips industrial cabinet's master red power toggle as Ken lunges to stop him, angry. The warehouse screen behind them goes dark; the visual memory of lost freight weights is shown by a jumble of loose carton tags, **not magic digital particles**. The action must feel impulsive and harmful.
3. **Medium cutaway / second mistake and correction:** Divided composition within **one panel**: foreground a broken white RAM latch falls into the metal enclosure below Ethan's shaking hand; just behind, Rosa calmly turns a yellow multimeter to DC volts, black lead on bare steel ground, red lead measuring the power harness. Do **not** make Rosa an instructor with a speech balloon.
4. **Large precise technical macro / real defect:** Rosa steadies flashlight while Ethan lifts chafed gray flat ribbon cable clear of the sharp stamped partition; exposed copper trace, yellow Kapton patch and zip ties visible. Adjacent inset-style focal detail of a 9-pin male serial connector, second pin bent, with Ethan's stainless pencil **outer barrel** bracing it gently. Use macro clarity; no fake pin arrays.
5. **Wide bottom / recovery with cost:** Sorting Line 4 running again, cardboard cartons moving, amber CRT glowing without glyphs, eight-DIP switch hardware on cabinet, but one tractor trailer leaving after dawn while Ken adds a report to his clipboard. Ethan later sits on upturned pallet with bloodied knuckles, exhausted, four colored card bundles peeking from pocket. **No celebratory hug, raise, or job transfer.**

## Art prompt

> Five ordered panels on one 2:3 portrait full comic page, purposeful gutters, beautiful clear technical cutaway / Pacific Northwest ligne claire, precise uniform ink contours, softly saturated slate blue, steel gray, warehouse sodium amber, safety orange and Kapton yellow. Gritty working industrial cross-dock at 2:24 am becoming blue dawn, authentic freight and conveyor equipment, logically correct wiring and connector details. Ethan from shared character reference with orange hi-vis; distinct older Ken carrying clipboard and Rosa with headlamp. Dramatic mistakes → careful physical measurement → repaired line with unpaid cost. Two detailed hardware macro vignettes inside panels 3–4 without turning the page into disconnected pin diagrams. **No text, no letters, no words, no numbers, no watermarks, no logos, no symbols, unlabeled components, unprinted display screens, no speech bubbles or caption boxes.**

## External lettering / accessibility plan

Use separate selectable, screen-reader-accessible layer; exact narrative excerpts only:

- Panel 1 narration: “Fixing the line equipment was not my job. I staged freight.”
- Panel 2 Ken: “You hard-cut the power during an active batch write!”
- Panel 3 Rosa: “DC volts. Black lead on bare metal, not paint,”
- Panel 4 narration: “That razor-sharp steel lip had worn through the outer polyvinyl insulation, exposing the bare copper strands of the fourth data conductor.”
- Panel 5 narration: “The first line said I had cost him a trailer. The second line said I was worth training.”

**Alt text:** In five sequential industrial-noir panels, a stopped Gresham warehouse scale line backs up freight; dock worker Ethan rushes a power cycle despite Ken's warning; he breaks a RAM latch before Rosa shows how to test DC power; together they expose a ribbon cable worn through at a chassis edge and inspect a damaged nine-pin serial plug; the line runs again after dawn, but an outbound trailer leaves late and Ethan sits with bloodied knuckles.

**Canonical references:** `docs/portland-desk/narrative/01-the-paper-cert.md` (all four scene sections), `docs/research/PORTLAND_TIMELINE.md`, `docs/research/PORTLAND_AUTHOR_BIBLE.md` Card 01, visual and lettering standards above.

**QA gate:** Exactly five panels; orange hi-vis; Rosa's meter set to DC; damaged physical copper and grounded chassis, not a generic computer server; pin count nine, lever outside pencil; broken latch remains visibly damaged; moving freight and late trailer both present; no text baked in or implied immediate promotion.

### Rendered plate QA — 2026-11-30

- **File:** `docs/portland-desk/assets/comics/ep01-page.png`; 1024 × 1536 RGB PNG, sha256 `339b1c8946be99fbef59f490752a020c15e77f47172c72d3d9f416b03593765a`.
- **Result:** Five coherent panels, Ken's clipboard and Ethan's orange vest, impulsive power-cut moment, broken white RAM latch and Rosa's meter, visible chafed ribbon/copper with Kapton and serial macro, dawn truck with tired Ethan. DB9 insert has five-over-four visible pins. No celebratory instant promotion.
- **Zero-text check:** Visual inspection passed; `tesseract` recovered no text. Precise baud switch positions, truck delay, and referral are overlay-only details.
- **Limitation:** Dense fourth panel synthesizes the ribbon short and serial pin as adjacent physical details; the written story places serial work afterward. The plate reads in order but should be paired with accessible chronological captions.
- **Supporting-cast continuity edit:** Final page matches Ken's thinning hair, broad face, gray stubble and orange supervisor vest across panels 1, 2, and 5, using the new supporting-cast portrait as secondary image reference. The original had a longer gray beard and brown coat. Targeted edit preserved the technical fault, panel layout and Ethan/Rosa.
