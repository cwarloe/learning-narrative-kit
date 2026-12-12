# Portland Desk revision plan (triage of the two editorial reviews)

**Status:** proposed. No narrative file has been changed.

## Author decisions (2026-12-11)

- **Ep 00 (item 1): Option B, a short gap.** A one-night turnaround to a pass "doesn't make any sense." Keep the sorting night and the father, but the retake is not the next morning. Don't drag it out. Proposed shape: move the kitchen-floor night to about three weeks before the late-July retake. Ethan then practices the bands on his nights off, and at least one practice result shows where the method helps and where it doesn't, so he adapts before the exam. The pass still rests mostly on facts he already had. This fits the timeline's "passed the retake in late July"; only the "next morning" wording changes (`PORTLAND_TIMELINE.md` Ep 00 row; bible beat matrix and Ep 00 card). Ep 00 lines 34, 118 and 157 change.
- **Ep 01 (item 3): source the facts on the page.** No backstory change.
- **Book form (item 8): still open.** Needs a plain-language explanation first.

**Sources:** [literary review](literary-review/reviews/portland-desk-1a17cc0.md) (findings L1–L7) and [Story Grid review](story-grid-review/reviews/portland-desk-6107625.md) (findings A–F). Both read the narrative at `6107625`/`1a17cc0`. The narrative changes since then (PR #47 canon alignment, theme tokens) renamed people and places and adjusted canon, but did not touch the passages cited below. Each finding was re-checked against `main` on 2026-12-11 and **still applies**.

**Ground rules carried over from both reviews:** do not batch-rewrite; no added injuries, penalties or anxious paragraphs; keep senior-owned changes with seniors; preserve the technical repairs (Ep 03 ARP, Ep 07 FTPS, Ep 11 rogue AP vs evil twin, Ep 12 inbox rules and memory transfer). Judge each revision by changed causal behavior: what Ethan tried, what resisted, what evidence changed his next move, what he still could not do.

## Ranked fix list

| # | Episode | Problem (review refs) | Smallest fix | Size | Decision? |
|---|---|---|---|---|---|
| 1 | 00 | One night of re-sorting produces an exam-day reflex. The frameworks "took over" (line 167) and the router sim gets "a clean configuration" (171). The father hands over the answer and leaves (L1, L2, A). | **Option A (recommended):** keep the next-morning 690 canon; make the pass rest on six weeks of facts already learned; the bands help on some items and leave others unresolved; the router sim stays unfinished or flagged. Let Ethan's objection about exam trivia change the father's side of the conversation, with the father conceding the bands don't solve trivia or tomorrow's deadline. **Option B:** add a real multi-week practice interval and update the timeline and bible. | M | Decided: B (short gap) |
| 2 | 12 | Ethan states phishing + AiTM MFA bypass + a morning payload with no observation shown (line 70); "terrifying clarity" names a synchronized multi-vector attack (92). The adware relapse (26–42) resets him to Ep 02 so the capstone can reteach event vs incident (L6, L7, F). | Rewrite line 70 as observed facts → working hypothesis → what CSIRT must establish; cut the certainty in line 92. For the relapse, let Ethan make the sensible adware call himself, with Jules correcting a more advanced inference, or give the reflex a specific present trigger (VP meeting at nine is already there). Optionally show the cable pull live before line 110 (F). | M | No |
| 3 | 01 | After the pin repair, Ethan knows the 19,200→9,600 baud reset, bit timing and divider switches before any source is shown (lines 136–146), pre-rotation (L3). | Give each serial fact an observable source (scale-head label, cabinet manual, terminal config screen) plus a verification step; shrink his independent part, or let a specialist finish. Don't expand Rosa. | S–M | Decided: source on the page |
| 4 | 03, 04, 05 | Mentor selects the decisive next move; Ethan executes. Ep 04's diagnosis and handoff are duplicated (lines 108, 118). Jared's reasonable firewall-reset point in Ep 05 (line 60) is brushed aside (L4, B, C). | One beat per chapter where Ethan picks the discriminating check, learns its limit, or decides to escalate. Ep 04: merge diagnosis and handoff into one Ethan decision. Ep 05: let Jared's objection shape the test. Story Grid suggests starting with 03 or 05. | M (×3) | No |
| 5 | 07 | Jared, Maya and Sam convert quickly once the right term appears (lines 32–60, 122–124) (L5). | Give one negotiation more room (Jared's script or Dale's appliance), with an operational objection that changes timing or implementation but not the boundary; shorten one lesser vignette to pay for it. The new [Ep 07 mentor practice](../docs/portland-desk/workbench/07-mentor-practice.md) already models this move. | S–M | No |
| 6 | 09 | The Wire Run (line 90) repeats the callback and cancellation from lines 56–58 without a new Ethan decision (E). | Separate the provisional hold from final clearance; name Ethan's recommendation or escalation; keep Marisol's finance authority. | S | No |
| 7 | 08 | The refusal and its cost are told after the fact (lines 114–118) (D). | Optional: dramatize the exception exchange so Ethan's tone choice is visible. Keep the nuance that tone, not MFA enforcement, cost him. | S | No |
| 8 | Book | Not one external plot across 13 chapters (A). | Record in the author bible that Book 0 is an episodic formation book with an internal arc; label service-vignette chapters as deliberate departures. No rewrite. | XS | **Yes: confirm the form** |

## Suggested order

1. Settle the book-form question (Ep 00 and Ep 01 are decided).
2. Ep 12 (item 2): capstone, no decision needed, high payoff.
3. Ep 00 (item 1) under the chosen option, then Ep 01 (item 3).
4. Ep 05, then 03 and 04 (item 4), one chapter per PR.
5. Items 5–7 as capacity allows.

Each chapter revision goes through the usual draft → review → author-accepts path and updates the matching workbench if a cited line moves.
