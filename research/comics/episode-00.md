# Episode 00 comic art brief — The Four Rubber Bands

**Status:** Art direction / source-matched page brief. Deliver one **portrait 2:3 five-panel visual plate**, `docs/portland-desk/assets/comics/ep00-page.png`. Do not publish, alter the existing private prototype, or render any text in the bitmap. Lettering is a later accessible HTML/SVG layer.

## Story contract

- **Time / place:** Late July, Year 1; a sweltering night off in a cramped East Portland duplex kitchen, then a rainy Thursday morning at a Beaverton testing center. Ethan is **20** and has worked ~7 months on the Harrowmere Northwest Gresham graveyard dock. He passed the second attempt, but **remains on the dock**. His first attempt failed at **592**; his retake passes at **690**, barely above **675**. First attempt cost **$246** plus six extra weeks of graveyard shifts.
- **Ethan:** Thin, lanky young man with slightly messy dark hair, tired eyes, oil-and-concrete-dusted nails, faded grey hoodie under a worn canvas work jacket, dark jeans, work boots. His father's stainless-steel mechanical pencil in his breast pocket. Match the shared character reference precisely.
- **Frank Mercer:** Ethan's 61-year-old father, retired precision machinist, gray beard, practical build, flannel sleep pants, worn wool socks, plain undershirt; observant, unsentimental, **water glass** in hand. Not Jules.
- **Objects:** Three hundred loose handmade, **unlettered** index cards; scarred laminate table, an enormous open exam book, old secondhand laptop, old green motherboard with two visibly bulging capacitors and a broken white RAM latch, ceramic mug, rattling box fan. Four bands visibly **red, green, yellow, blue**. Testing center sterile gray partition; rain-glossed 2003 Honda Civic.

## Sequential five-panel choreography (left to right, top to bottom)

1. **Establishing wide / cost:** Nighttime East Portland duplex kitchen, humming fluorescent overhead, box fan and scarred table, exhausted Ethan collapsed with his face in his hands as paper flashcards scatter over yellow linoleum. A red alert-like **blank** laptop window, no legible interface. Far beyond window, summer night. Low angle emphasizes his steel-toed boots still dusted gray from concrete work.
2. **Medium / the machinist's intervention:** Frank, holding his water glass, points across the table at the salvaged green desktop motherboard. On the board two swollen silver electrolytic capacitor tops beside a healthy flat one, a broken RAM retention clip; Ethan lifts his eyes to the physically failing component. Warm, unpatronizing father-son exchange. No speech balloons.
3. **Large central overhead / key conceptual pivot:** Ethan's bare hands sorting a chaotic fan of unprinted index cards into **four unmistakably colored rubber-banded stacks**: red trivia cards, green hardware cutaway sheets, yellow identity slate, blue diagnostic steps. Preserve four distinct bundles, not one rainbow pile. Pencil, water glass and e-waste board at edge. Strong visual rhythm and crisp card silhouettes; all faces intentionally blank.
4. **Narrow dramatic close-up / exam test:** Beaverton testing booth, Ethan sweating in front of a clean blank computer monitor with a simple abstract green success block (no numeric score, pass stamp, UI symbols, type or logos). His hands unclench from mouse; fluorescent institutional lighting and gray dividers. Paper score report is blank.
5. **Quiet wide ending / price paid:** Rain outside the testing center. Ethan inside the old Civic, score report on passenger seat, looking forward with relief but still wearing the dust-streaked warehouse work boots and canvas jacket; the distant industrial loading dock is optionally reflected in a rain-slicked side window. Small personal victory, **not** a miraculous job offer.

## Art prompt / production direction

> One polished **five-panel portrait comic page**, clear traditional gutters and ink borders, sequential reading order top-to-bottom, consistent face/costume/age in every panel, character identity from provided reference. Clean technical cutaway / Pacific Northwest ligne claire, crisp uniform black ink linework, restrained slate blue and warehouse amber palette plus punchy red/green/yellow/blue card bands, readable physical acting, correct hardware geometry, damp Portland night transitioning to drizzle. Layout: wide panel 1 at top, paired panels 2 and 3 middle (3 allowed a little larger), narrow 4, full-width 5. **All computer displays and paper intentionally blank; no printed signs or brands. Clean composition, no text, no letters, no words, no numbers, no watermarks, unlabeled components, unprinted display screens. No speech bubbles, no blank balloons, no title.**

## External lettering / accessibility plan

Text belongs in a separate **selectable** HTML/SVG transcript overlay, after owner review. Exact source excerpt candidates (no invented dialog):

- Panel 1 narration: “My checking account held exactly forty-one dollars and sixteen cents.”
- Panel 2 Frank: “The paper storm usually means an apprentice is trying to learn by brute force,”
- Panel 3 narration: “Only one stack belonged in a flashcard deck: **The Red Rubber Band**.”
- Panel 4 narration: “The score banner flashed on the monitor: **690 out of 900**. The minimum passing score was 675.”
- Panel 5 narration: “The paper did not make me a senior engineer.”

**Alt text:** A five-panel page shows weary dock worker Ethan losing control of a blizzard of flashcards in his East Portland kitchen; his machinist father points out a visibly damaged motherboard; Ethan groups the cards into red, green, yellow, and blue bands; he exhales after a testing-center result; he drives into the rain with his paper score but no change to his dusty work clothes.

**Canonical references:** `docs/portland-desk/narrative/00-the-four-rubber-bands.md` (kitchen opening; “The Machinist's Water Glass”; “The Four Rubber Bands”; “The Strip Mall in Beaverton”), `docs/research/PORTLAND_TIMELINE.md` §§1, 3, 4, `docs/research/PORTLAND_AUTHOR_BIBLE.md` episode Card 00, `docs/research/VISUAL_ART_DIRECTION.md` §§1–5, `docs/research/COMIC_TYPOGRAPHY_AND_LETTERING_GUIDE.md` §§1,5.

**QA gate:** Five discernible events; Frank not Jules; four and only four band colors; no raster text or pretend scores; 690 stays in overlay; no implied departure from dock; review clean face consistency and legible panel flow at phone width.

### Rendered plate QA — 2026-11-30

- **File:** `docs/portland-desk/assets/comics/ep00-page.png`; 1024 × 1536 RGB PNG, ~3.17 MB, sha256 `cc8e33d2734b052690456a0a35eee7af8a1e6aab80322bbe3c4818f057be3148`.
- **Result:** Five cleanly separated story panels; anchor-consistent Ethan; four distinct and correctly colored card bands; machinist father with glass, motherboard capacitor contrast, blank exam screen/paper, modest result. Generated first draft had Portland bridge visible at Beaverton and rain during July nighttime kitchen scene. A **targeted image edit** corrected both: dry suburban night through kitchen window and generic rainy Beaverton strip mall behind Civic, leaving panels 2–4 intact.
- **Zero-text check:** Visual inspection passed; `tesseract` recovered no text. Any score/value/dialogue must be overlaid as real text.
- **Limitation:** Visuals cannot communicate the dollar figures or exact passing score without external lettering; the accessibility/caption layer remains a separate production task.
