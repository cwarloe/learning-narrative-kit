# Lessons learned: the Tamarack track

What happened while building the Tamarack track: 24 chapters from a MindTap glossary
export, a recording kit for Excel 3, and a lecture unit from the ITM 310 Week 7 slides.
This is background, not contract. The rules it produced live in `schema/README.md`
(Working rules learned the hard way), `AGENTS.md` (Before a pull request), and
`examples/TAMARACK.md` (Timeline, Proving the story, Headings).

## What worked

**One world across every chapter.** A single company and cast let later chapters pay
off earlier ones: the buying group that kept getting shelved, Davenport from site choice
to first-month KPI, Marco's mistyped ID. Readers don't have to learn a new setting for
each module.

**Definitions copied exactly, problems written down.** Copying the course glossary word
for word, and recording its errors in `unit.yaml` instead of quietly fixing them, caught
a definition attached to the wrong term ("BI" defined as a bibliography), MODE.MULT and
ROUNDDOWN definitions that don't match Excel, and several duplicates.

**Building the artifact tested the story.** Generating the Excel 3 workbook and checking
it against the narrative caught five things no real file could produce: 81 days worked
in a quarter with 66 weekdays, an October filter on September data, MAXIFS described as
finding a "best week," an unverified claim about an upside-down lookup table, and a total
that would have shown #N/A. Fixing the last one improved the story: Eli now reaches for
IFERROR because the total broke, which makes his mistake believable.

**One source, several outputs.** `steps.yaml` produces both the human recording script
and the bot script; `tracks/tamarack.yaml` produces the contents page and every
Previous/Next link. Nothing has to be kept in sync by hand.

**Pilot, then roll out.** The heading rule was written down, tried on two chapters,
approved, then applied to the other 22. That went far better than the first draft of all
24 chapters, which was written before anyone had read one.

**Automated review found real problems.** Codex flagged the ROUNDDOWN definition and two
missing scene breaks. Re-auditing the whole book after the second fix found a third
problem nobody had flagged.

## What went wrong, and what fixed it

| What went wrong | How it was found | What prevents it now |
|---|---|---|
| All 24 chapters written before the author read one; 183 headings, most of them topics | The author's read of the finished set | Pilot before batch (`schema/README.md`) |
| Figures written by feel: loan sign conventions, CUMIPMT signs, 412.6875 needing a real base amount, populations | Recomputing, building the workbook | Prove the story; every figure from a calculation |
| Dates that disagreed across chapters (Davenport opening in March vs. May; Eli's course length) | Reading chapters side by side | Timeline in `TAMARACK.md` |
| A wrong source definition repeated in the prose as fact (ROUNDDOWN) | Automated review | Source errors stay quoted, never repeated |
| Claims nobody checked ("everyone came out Tier 3," neural networks "like the brain") | Rereading with a skeptical eye | Don't state what you haven't checked |
| Transition sentences that created new scene changes without breaks | Automated review, then a full audit | Heading check in `validate_unit.py` |
| Large modules reading as tours (MIS 10's trade show, MIS 5's deferred list) | Rereading | Watch for the catalog chapter; still open for MIS 5 and MIS 10 |
| `pkill -f` killing the agent's own shell; LibreOffice missing Calc; spreadsheets re-saved with only a new timestamp | Commands failing | Environment notes in `AGENTS.md` |

## Showing, not only telling (from the Week 7 Power BI unit)

The Week 7 unit was the first to lean on scene artifacts, and two new ones were built
for it: a formula bar (`formula`) and a numbered steps panel (`steps`).

**What the exhibits did better than prose**

- **A comparison table showed the data problem before the prose explained it.** Putting
  the first row of each dealer's export side by side made "nothing matched" visible in
  one glance. The paragraph after it only had to name what the reader had already seen.
- **The formula bar made the column-versus-measure difference concrete.** Two bars, each
  with its result underneath ("Every one of the 1,412 rows says 1,930.0" against "On a
  card: 1,930. On a bar chart by dealer: …") show the concept faster than a paragraph
  about row context could.
- **Repeating the whiteboard showed that CRISP-DM loops.** The same six-phase panel
  appears twice: first with Business Understanding highlighted, later with Data
  Preparation highlighted again after Evaluation. The second panel teaches that the
  process goes backward without anyone saying so.
- **The Applied Steps panel doubled as a procedure.** It looks like the real Query
  Editor pane, and a student can follow it in their own copy of Power BI.
- **A small table made an abstract phase concrete.** "Business understanding" is vague
  as a phrase. Three rows (objective, BI objective, success criteria) turn it into
  something the characters sign and later test against.

**What didn't work**

- **The star schema was drawn as a tree.** A tree implies hierarchy; a star schema is a
  hub with spokes, and the dimensions aren't children of the fact table. It needs a real
  diagram: boxes and lines, keys labeled on each line.
- **The most visual scene was told in prose.** The evaluation meeting describes a card,
  a bar chart, a line chart, and a slicer, and the moment Gene clicks his own name and
  every visual changes. That is the one place a picture of the report would teach the
  most, and there isn't one. The same is true of the "(Blank)" bar from the failed
  relationship.
- **Some exhibits were repeated in prose.** A few paragraphs restated what the panel just
  showed. When an exhibit carries the "what," the prose should carry only the "why" and
  the cost, or the reader reads the same thing twice.
- **The exhibits' numbers weren't machine-checked.** The result lines were computed by
  hand, which breaks the "prove the story" rule this same file argues for.
- **Color carries the formula highlighting.** On a Kindle's e-ink screen, or for readers
  who can't distinguish the colors, function names and column references look the same.
  The planned book edition needs a second cue (bold or italic), not color alone.

**Rules of thumb that came out of it**

1. **Match the exhibit to the shape of the idea.** A sequence is a steps panel; a
   comparison is a table; a relationship is a diagram; a calculation is a formula with
   its result; a transformation is before and after.
2. **Show what the character is looking at, at the moment they decide.** Exhibits belong
   at the complication or the pivot (the same rule as marked terms), not as a gallery.
3. **Let the exhibit carry the what and the prose carry the why.** Don't narrate the
   picture.
4. **Show a concept that moves by showing it twice.** Loops, filters, and before/after
   changes teach best as the same exhibit in two states.
5. **Exhibits are claims too.** Their numbers get checked like the prose's numbers.

**Still to build:** a `diagram` fence for schemas and flows, a mock report canvas
(cards, bars, slicer) for Power BI and dashboard scenes, and a before/after table for
transformations.

## When the review tool starts writing the story (MIS 10 candidate, October 2026)

The first course-companion run used `tools/author.py review` between revisions. It helped
once: it caught the rewrite of MIS 10 sliding back into a booth-by-booth tour (seven
paragraphs in a row, each introducing a term with no one speaking). Then it hurt once. To
shorten an "exposition run," a short, funny keynote beat was folded into the paragraph
before it, and the passage read worse. The numbers improved, and the story didn't.

The author's correction became two working rules (`schema/README.md` 8 and 9):

- A character, or the narrator, may explain in technical detail when the scene gives a
  reason. It works best as an exchange with a concrete case that tests it. The rewritten
  edge-computing beat (a truckload sold at Republic at ten, the line down at ten past, and
  what Colville sees) teaches more than the narrated version, and it sets up the ending.
- Metrics point; they don't decide. A passage that reads well and is accurate stays,
  with a line in the review saying why.

The author also restated the kit's place: the story supports the course and doesn't carry
it. Students still have the textbook and their own tools. A minor term can pass with a
sentence of context; the cover test is about the chapter's central relationships.

## The flashcard deck that held one card (Portland Desk, October 2026)

**What broke.** The Episode 00 workbench deck was written for three cards. On the live
page it showed one, Next had nowhere to go, and clicking the card did nothing. Anyone
building a new deck by copying it would hit the same wall.

**Three causes, stacked:**

1. **Markdown ate the HTML.** The deck was hand-written HTML inside a markdown page.
   Docsify's markdown parser ends an HTML block at the first blank line. The next card's
   markup was indented, and an indented line after a blank line is a markdown code block,
   so cards 2 and 3 appeared on the page as raw HTML text. Card 1 survived only because it
   sat in the same unbroken block as the deck's opening tag.
2. **Two scripts owned one click.** `index.html` and `lnk-shell.js` each bound a click
   handler that toggled `flipped`. Every click flipped the card and flipped it straight
   back. The Flip button worked only because it stopped the click from reaching the card.
3. **Key listeners piled up.** The deck added a document-wide key listener every time a
   page rendered, so they accumulated as a reader moved around the site.

**How it was found.** By reproducing it in a headless browser before changing anything,
and checking what was in the page, not what the source said: the source held three cards
and the page held one, with the other two inside a `<pre>`. Two later checks mattered:
- A test that only checks the `flipped` class passes even when the wrong face shows, so the
  suite also checks which face is actually under the pointer.
- The phone-width run caught a layout bug (text spilling over the buttons) that desktop
  never showed.

**The fix.**
- A `lnk-deck` fence. Cards are written as plain `Q:` / `A:` / `why:` text; the page script
  turns the whole deck into one line of HTML carrying the cards as data, and `lnk-shell.js`
  builds it. Markdown never parses card markup.
- One owner for deck events (`lnk-shell.js`), with one listener per deck and none on the
  document.
- 3x5 and 4x6 sizes for the Four Rubber Bands (trivia and concept cards), with band colors.
  The card keeps index-card proportions but grows when the text needs room.
- `tools/check_decks.py`, run in CI. It flags indented HTML after a blank line anywhere in
  the Docsify pages, and malformed deck fences. Run against the original file, it points
  at exactly the two lines where cards 2 and 3 were lost.

**The rule to carry forward:** if a widget has repeating parts, don't hand-write it as
HTML in markdown. Give it a fence, the way terminals and panels already work, and keep one
script in charge of its events.

**Still open:**
- On a phone turned sideways, every Portland Desk page keeps the 300px sidebar open and
  scrolls sideways. That's site layout, not the deck; the deck fits the screen height.
- Ethan's story decks (the 3x5 trivia and 4x6 slates in the Episode 00 narrative) work,
  but their cards are hard-coded in `lnk-shell.js`. They could move to `lnk-deck` fences.
- CLAUDE.md still asks for parity between `portland-desk/` and `docs/portland-desk/`, but
  the root copy was archived (commit 611e5e4); `docs/portland-desk` is the only source.

**Follow-up: one deck for every page (October 27, 2026).** The fix above lived inside
Portland Desk (`lnk-shell.js` and Portland's stylesheet), so the Tamarack and ITM unit
pages couldn't use it. The deck is now one shared component: `docs/lnk-deck.js` and
`docs/lnk-deck.css`, with their own class names and no dependence on either site's styles.
`render_unit.py` reads the same fence (parser in `tools/_deck.py`) and adds the two files
only to pages that have a deck, so no other unit's output changed. The script finds decks
with a MutationObserver, because neither kind of page has its content at load: unit pages
fetch the narrative afterward, and Docsify swaps pages on every route change. The first real
user is `examples/itm310-exam2-cards/`: 185 Exam 2 terms, 137 cards in 11 decks, every card
checked on both faces at phone, sideways-phone and desktop widths.
The lesson: a component isn't shared until a second kind of page uses it. Test it there
before calling it reusable.

## Two voices, one clip: rendering story dialogue in ElevenLabs (December 2026)

**The goal.** Turn a scene from one of Charles's stories into a 30 to 60 second audio clip
where two characters of clearly different ages talk to each other. The test scene was the
ending of the Austin & William story: William is 50, Austin is a young man, and the last
exchange runs from "you know who really cares about you" to "And God loves both of us
more." About 95 words, seven lines, roughly 40 to 45 seconds.

**What we learned first.** The ElevenLabs connector takes one voice per speech request.
There is no way to hand it a two-person script and get one file back. So the clip has to
be built in pieces.

**What worked: render each line, then stitch.**

1. **Write the script as numbered lines**, one speaker per line, in speaking order. Keep
   the author's words; trim only to fit the time.
2. **Pick one voice per character** by age and gender with the voice search
   (`age: young / middle_aged / old`, language `en`, and "conversational" as the use
   case). If a search with free text comes back empty, drop the text and filter by age
   and gender alone. For this scene: William = "Vestal" (calm, fatherly, middle-aged),
   Austin = "Finn" (youthful, eager).
3. **Build everything on one flow.** Create the flow first, then add one text-to-speech
   node per line, each with its own voice, on the `eleven_v4` model. Label the nodes
   `1 William`, `2 Austin`, and so on so the order is obvious on the canvas.
4. **Add a few delivery tags** only at real emotional turns: `[gently]`, `[quietly]`,
   `[softly]`, `[warmly]`. Ellipses give a thoughtful pause.
5. **Render one take per line.** Seven lines cost about 611 credits, from 39 to 168
   credits each depending on length.
6. **Stitch with a Composition node** wired to all seven line nodes. Composition is free.

**What went wrong, and what fixed it**

| What went wrong | How it was found | What fixes it |
|---|---|---|
| The Composition node put each line on its own track, every one starting at 0:00, so all seven would have played at once | Reading the node's settings before running it | Rewrite the node's settings as one track holding all seven clips in order, with a pause (`gap_before`) before each |
| Couldn't download the line files to join them with ffmpeg | The download was refused (the workspace can't reach ElevenLabs file storage) | Do the joining inside ElevenLabs with the Composition node |
| The voice search for "young man earnest" returned nothing | Empty result | Search by filters (age, gender, use case) instead of free text |

Pauses that sounded right on paper: 0.3 seconds before the first line, 0.6 to 0.7 between
normal turns, 1.2 before the scene shift into "Good night, my brother," and a half-second
fade on the last line.

**Rules to carry forward**

1. **One voice per request means one node per line.** Never merge a speaker's lines into
   one node; the back-and-forth and each line's context are lost.
2. **Read the stitch before you run it.** A timeline tool's default may stack clips
   instead of lining them up. Check that there is one track, the clips are in script
   order, and each has a pause.
3. **Fix one line, not the scene.** Because every line is its own node, a bad read is a
   re-render of that line plus a free re-run of the Composition. The other lines stay.
4. **Listen before calling it done.** The tool can't hear the result. A person checks for
   overlap, pacing and whether the two ages read as different people.

**Where this could go next.** A third voice (a child, or an older narrator) is just more
line nodes on the same track; the Mazzes scene, with William, Mazzes and Sarah, is a good
candidate. For an audio drama feel, add room or phone effects after the Composition step,
never before it. The same method could voice a Tamarack or Portland Desk scene as a
listening companion to a chapter.

## Casting young voices, and writing for ElevenReader (December 2026)

The follow-up session tested two things: finding believable teen and preteen voices, and
getting ElevenReader to voice a four-person scene from prose.

**ElevenLabs won't design a child's voice.** Asking voice design for "a 12 to 13 year old
boy" was blocked for safety. This is why the library has almost no boy voices: new ones
can't be made from a description. Don't reword the prompt to get around it. Two routes
work instead:

- **Existing kid-character voices in the library**, recorded by voice actors for cartoons
  and games. This is the same idea as a grown woman voicing Bart Simpson for decades.
- **Design an adult voice at the top of the age range.** "Eighteen or nineteen, voice
  recently settled" went through, and it gave us Jesse.

**What separates a 13-year-old voice from a 20-year-old one,** for anyone choosing or
describing voices: the younger voice is higher (close to an octave), thinner, brighter,
less steady (cracks and register flips), and quicker and more eager. The older voice is
lower, has chest resonance underneath, is breathier, steadier, and more relaxed, with
blurred word endings.

**The prompt that made Jesse.** Voice design returns three previews for one charge; you
save the one you like. Each new round makes brand-new voices, so it doesn't adjust a saved
voice, and the sample line needs 100 to 1,000 characters.

> A young man, eighteen or nineteen, whose voice has recently settled. Light tenor pitched
> a touch higher than usual for a young adult male, lean, with only a thin layer of chest
> resonance. A subtle, slightly nasal quality, noticeable but never whiny or exaggerated.
> Clear, relaxed and casual, with a touch of breathiness but not whispery. Slightly dry
> and understated, as if he's mildly amused and not trying to impress anyone. Easy pacing
> with natural, unforced pauses; ends sentences flat rather than lifting them. Neutral
> North American accent with a small-town, unpolished feel. Sounds like a real person
> talking at work, not a narrator or announcer.

The first round (without "a touch higher" and "slightly nasal") is saved as "Jesse"; the
second as "Jesse v2." Describe qualities, never a celebrity's name: ElevenLabs doesn't copy
real people's voices without their permission, and "not a narrator or announcer" keeps
voice design from drifting into polished narration.

**Voice keepers list.** All tested on the same Lego line; one take each. Costs are for a
line of about 230 characters.

| Voice | Feel | Voice ID | Notes |
|---|---|---|---|
| Jesse v2 (designed) | 18-19, light tenor, slightly nasal, dry | `pIVbzqfPJaRlfnIUnfHs` | Jesse in the Tamarack scenes |
| Sheldon | nerdy, bright, natural voice cracks | `ujcXHLWtGPYXnqBoMBgg` | Closest to a 12-13-year-old mid-change |
| Lip | sincere "younger brother" | `DGqQmo441r9TwJq0migX` | Quiet, earnest kid |
| VALF | mischievous, sarcastic kid character | `loY1uopAz31XyhAEhNSa` | Bart-style energy |
| Thomas | fast, raspy, flat young male | `IigRH4ZsY7dfxk9VRn2r` | Dry, cool characters (tested as Damian) |
| Aaron | youthful boy-next-door | `B6uUx2p7cRgxseOUyP6P` | Sounds older teen |
| Teddy Twinkle | sweet cartoon boy | `XjGYkUkzth8BPs29fmcV` | Youngest-sounding |
| Austin Boy | timid, soft | `Xb3zeLrTi6F4ziIcXdwk` | About 2.4 times the cost of the others |
| Kubie | quirky character | `yDJNUgk9tZXFACeZjI8W` | Cartoonish |
| Piku | lively kid, Indian accent | `EeQEodFZVtBkjtgK3HBc` | |
| Riley | a woman's voice built for kid lead roles | `Cq8gMra8w0trADKyB4Hi` | Nancy Cartwright approach; slight Southern lilt |
| Spitfire | androgynous, fast, theatrical | `bxu4ptGyGRXdGcFkahWB` | Most Bart-like energy |
| Sammy | androgynous, young, cute | `M563YhMmA0S8vEYwkgYa` | Reads younger |
| Vinny | gender-neutral, young, friendly | `z3F2EkSTCKN7zCfB6PAJ` | Least cartoonish |
| Isabel | soft-spoken teen girl (Australian) | `RwZADRjd8b3vxKTsTtLP` | Best teen girl found; American teen girls lean caricature |
| Vestal | calm, fatherly, middle-aged | `80BSYnPfJdew4qey6gkW` | William in the Austin scene |
| Finn | youthful, eager young man | `vBKc2FfBKJfcZNyEt1n6` | Austin in the Austin scene |

**Cost lessons.** Two takes per line doubles the cost, so use one take when testing.
Short lines are cheap (12 Jon-and-Damian lines came to about 460 credits). Some library
voices carry a higher rate set by their creator; price a voice before building a whole
scene on it.

**Writing a scene for ElevenReader.** ElevenReader detects characters from the prose, the
way a reader would, and the narrator reads everything outside the quotation marks. There
is no markup to tell it who's speaking. "Jesse said, Curtis said" on every line works, but
it gets tiresome to hear. What worked better, on a four-person scene ("Training Day," Colville,
with Jesse, Curtis, Hailey and Dana):

1. **Use action beats instead of "said."** Name the speaker by what they do, then give
   the line: `Curtis leaned on the feed bin, arms crossed. "Nervous about what?"`
2. **Leave a tag off only in a two-person back-and-forth**, and only for a line or two.
   When a third person cuts in, add a beat.
3. **One speaker per paragraph, straight quotes, and no bracketed tags** (ElevenReader may
   read `[softly]` aloud). Put the emotion in the prose: "winced," "quietly," "for a long
   moment he said nothing."
4. **Check the cast it proposes before rendering.** New or minor characters are the ones
   it mislabels.

**When you want no narrator at all**, use ElevenLabs Studio: paste the lines as a plain
script, highlight each one, and assign its voice. Delete the speaker labels first, or
they get read aloud. Bracketed direction tags work there on Eleven v3 and v4 voices. The
flow method above (one node per line, joined on one track) gets the same result, with
someone else doing the clicking.
