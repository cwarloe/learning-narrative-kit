# Episode 02 comic art brief — The Live Board

**Status:** Source-matched page brief. One **portrait 2:3 five-panel, wordless visual plate** at `docs/portland-desk/assets/comics/ep02-page.png`, for later accessible HTML/SVG lettering. No published-site or private-prototype edit.

## Story contract

- **Time / place:** Late August, Year 2; fourth floor of Harrowmere Northwest's Portland Regional Operations Center (PROC), wet Willamette riverfront/Hawthorne Bridge visible. Ethan **21** at the end of his **six-month day-shift IT rotation**; his pay cut during rotation is not magically refunded. Jules evaluates him in a **supervised dual-headset live-board practical** before he can join help desk the next Monday. Not an independent unscreened Tier 1.
- **Ethan:** Match shared character anchor, lean, tousled dark hair, worn canvas jacket, gray hoodie, mechanical pencil. Now carries four banded cards **inside backpack**, not in desk drawer yet; carries a vinyl portfolio with A+ certificate, Ken referral, rotation sign-off, **all documents blank in plate**.
- **Jules:** Match anchor exactly: woman 34, shoulder-length straight dark hair with strands of silver, practical plaid flannel over black, competent measured posture, bicycle helmet near monitor, travel coffee mug, dual headset and splitter. She is evaluative, not a generic workplace boss.
- **Maya Lin:** Regional accounting supervisor, 29, sharp, exhausted and deadline-driven, professional office clothes. She is the person on the telephone and remote workstation; not physically beside Ethan/Jules for this exam. Finance payroll deliverable at risk before noon, thirty-five supervisors/350 employees dependent on approval.
- **Technical:** Maya's Dell-style business desktop desktop locks under payroll app's hardware-accelerated charts, after overnight generic graphics-driver update. Ethan initially proposes **reimaging** despite unsynced local spreadsheets; Maya's trust suffers. He must navigate Safe Mode + BitLocker key authorization, non-Microsoft clean-boot suspect services, Event Viewer graphics error, then disables hardware acceleration and rolls back driver. **Do not show readable on-screen error codes, names, clock, keys, or text** in art; overlay later.

## Sequential five-panel choreography

1. **Wide opening / earned opportunity:** Gray Portland drizzle through fourth-floor window. On a desk lie blank A+ and rotation-signoff sheets in Ethan's worn vinyl portfolio. Jules offers him a wired training headset at workstation fourteen, her own headset plugged to a **single dual-headset splitter**, bicycle helmet by a monitor, twenty active support agents behind them. Ethan nervous, excited, not a casual job interview.
2. **Medium / harmful impulse:** Ethan leans toward headset speaking too quickly at desk with blank red-highlighted case screen; across the phone-line split composition a stressed Maya in her own accounting office recoils, three weeks' physical unsynced spreadsheets stacked by her keyboard. Jules presses hard mute; she is quietly firm, Ethan realizes the cost of saying “re-image.” No speech balloons.
3. **Tall panel / access boundary:** Ethan points at blue-toned blank recovery screen while reading a separate **empty dark privileged access panel**; Jules approves the request with a physical badge/smartcard. Remote Maya in mini phone-call vignette waits by desktop. Their actions convey lawful authorization; absolutely no key digits or made-up passwords in image.
4. **Largest technical panel / evidence over guessing:** Front of monitor shows **abstract, unprinted Event Viewer-style rows** with one red warning strip, a second simplified graphically blank driver-history window, and a column of eighteen unlabelled clean-boot toggles. Ethan stops reaching for the toggle list and focuses on the single highlighted fault row. Jules leans attentively, not reaching past him to fix it.
5. **Wide bottom / competent but not fully forgiven:** Successful payroll app now shows merely nonverbal stable colored chart blocks (no actual figures); a screen-separated Maya folds her arms, visibly relieved but still wary. Jules signs blank rotation sheet; Ethan exits into August drizzle with portfolio and backpack, glass view of Hawthorne Bridge. Emphasize both earned seat and surviving damaged trust.

## Art prompt

> One high-quality five-panel comic page, 2:3 portrait, clear traditional gutters and black borders, sequential visual story, not a character turn-around sheet. Use supplied Ethan/Jules image as canonical face and wardrobe reference, same Portland clear technical cutaway / crisp uniform black ink Ligne Claire style, muted blue-grey and honey office-light palette. Authentic fourth-floor regional IT service desk with cubicles, Plantronics-style **two wired headsets** sharing a splitter, matte bicycle helmet and coffee, rainy Willamette/Hawthorne bridge. Visually dramatize trainee's careless re-image offer, formal BitLocker authorization, event-log diagnosis, solved payroll with distrust remaining. Clean readable storytelling, no floating diagrams and no new characters dominating the page. All papers and screens intentionally blank/unprinted, use colored abstract rows only. **No text, no letters, no words, no numbers, no watermarks, no logos, no speech bubbles, no captions, unlabeled components, unprinted display screens.**

## External lettering / accessibility plan

Exact text snippets for later selectable caption layer (quote only from narrative):

- Panel 1 Jules: “We are plugging into the training bridge at station fourteen.”
- Panel 2 Maya: “If you wipe this drive, I will personally walk up to the fourth floor and speak to the Director of Operations!”
- Panel 3 Jules: “What is the policy for privileged access, Ethan?”
- Panel 4 Jules: “What does [[event_viewer|Event Viewer]] say before you touch a single service?” *(Render glossary markup as linked term, not literal brackets.)*
- Panel 5 Jules: “You start on the desk Monday at seven-thirty.”

**Alt text:** Five panels show Ethan's supervised help-desk trial in a rainy Portland operations center: desk lead Jules hands him a second headset beside his sign-off portfolio; an angry payroll manager hears him propose wiping her computer; the team verifies authority to recover an encrypted drive; Ethan focuses on an error log rather than switching off all services; Jules signs his rotation sheet while the manager, though able to run payroll, remains wary.

**Canonical references:** `docs/portland-desk/narrative/02-the-live-board.md` (opening, “Maya and the frozen ledger,” “Safe Mode and the line down the middle,” “The eighteen-service wall,” “The Payroll Run”), `docs/research/PORTLAND_TIMELINE.md`, `docs/research/PORTLAND_AUTHOR_BIBLE.md` Card 02, `docs/research/VISUAL_ART_DIRECTION.md`, `docs/research/COMIC_TYPOGRAPHY_AND_LETTERING_GUIDE.md`.

**QA gate:** 5 readable ordered panels, dual-headset practical clear, Maya remotely situated, Jules matches anchor, no invented auto-promotion or financial instant refund; one visible caution and one earned closure; no baked text.

### Rendered plate QA — 2026-11-30

- **File:** `docs/portland-desk/assets/comics/ep02-page.png`; 1024 × 1536 RGB PNG, sha256 `6166f4c89e7a1ed60b9d9dd7c83f882e689766d91a685e0b20424411505758b5`.
- **Result:** Five horizontal story beats with small cinematic split-location cuts inside two panels; Ethan and Jules faces match anchor, the 2-headset learning bridge and helmet are clear, separate angry Maya office and blank recovery screens, smartcard access, unprinted service/event log, final signing with Maya's guarded relief.
- **Zero-text check:** Visually clean; `tesseract` recovered no text. Screen charts are abstract, not fabricated financial metrics.
- **Limitation:** Cannot show precise event IDs, error module, or distinction between safe-mode results and administrative recovery without live captions; maintain original narrative as definitive technical detail.
- **Supporting-cast continuity edit:** Maya's three inserts now match the new source portrait: loose dark shoulder-length hair, small earrings, navy office shirt, same face and differentiated from Jules. The original had an inconsistent hair bun. Targeted edit preserved the trainee split headset, approval and log-analysis panels.
