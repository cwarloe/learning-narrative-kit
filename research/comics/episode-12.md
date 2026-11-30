# Portland Desk Comic Page — Episode 12, “When the Ticket Escalates”

Status: art brief; visual plate and lettering are separate. Source: `docs/portland-desk/narrative/12-when-the-ticket-escalates.md`. Year 4, late June; Ethan is 23 and Tier 2. Nia Alvarez remains in Chicago on video bridge during this episode; her move to Portland comes **after** it. Ethan applies for the parent security seat at end, **no offer yet**.

## Five-panel page — preserve the evidence while stopping the spread

Portrait comic page, two close investigative pairs and a large closing panoramic panel. A crescendo from ordinary fourth-floor desk and wet Willamette windows into tightly observed incident response, then quiet apartment table. Clean Pacific Northwest technical cutaway line art, unadorned hardware, sober real-world stakes. Canonical Ethan/Jules; no sci-fi SOC, dramatic explosions, fabricated police, or printed labels. All monitors, binders, evidence pouches, phone and forms entirely **without legible words or numbers**. Reserve selected upper corners as calm fields for later text.

1. **An event, not an incident.** Maya arrives carrying a laptop with its power cord wound around it and expects a reimage. Ethan's hand hovers over a bootable imaging stick; Jules at the diagnostic mat redirects him to the laptop's still-running endpoint log. The screen shows only a green check and abstract neutral chart, not malware strings. Learn before wiping; quarantine already occurred.
2. **A quiet mailbox tells a bigger story.** Ethan at his workstation inspects an abstract mailbox view: a visual forwarding arrow and a tiny blank outgoing network pulse shape on separate windows, none with text. Jules wheels to his side, attention suddenly focused. Nora is not physically on-site in this scene; her polite ticket was submitted remotely. Lighting shifts cool as a real compromise is recognized.
3. **The lateral pivot.** Jared walks fast into the operations bullpen without coffee, pointing to a physical switch and wall-mounted network topology board that has only lines and unlabeled nodes. Ethan traces visual relationships from one workstation, through a jump host, toward a plant gateway. In a small side-view strip of the plant (within the panel, not an extra panel), Leah in high-viz vest and safety glasses manages a production line affected by isolation. Show industrial equipment but do not specify a product.
4. **Containment breaks a capture.** Accurate close technical action: Todd's workstation stays visibly powered on while Ethan pulls the Ethernet plug. A local display shows abstract RAM capture progress via blank bars; remote collection laptop beyond the cable has incomplete bar. Network disconnect stops share sweeps but also interrupts the second remote dump. Never imply unplugging power, wiping RAM, or that the later local capture can recreate the earlier memory snapshot.
5. **The cost goes in the application.** Wide quiet late-night East Portland kitchen table with four rubber-banded index-card stacks nearby, Ethan in grey hoodie filling a blank online application on his laptop and his stainless drafting pencil beside it. In the window Portland rain; one unprinted incident timeline on the table and a small visual inset/cinematic reflection of Jules with an overnight headset reinforces that her backfill burden continues. The secure operations role is an *application*, not a new job or offer; let the uncertainty stand.

## Later lettering (exact narrative quotations; NOT baked into image)

| Panel | Text | Kind |
|---|---|---|
| 1 | “What did the box do, Ethan?” | Jules dialogue |
| 2 | “This wasn't adware. This was an active, coordinated Business Email Compromise.” | Ethan narration |
| 3 | “This is one intrusion, not two.” | Jared dialogue |
| 4 | “We had lost the complete snapshot of that earlier moment, which the later capture could not recreate.” | Ethan narration |
| 5 | “I wrote about the second memory capture instead” | Ethan narration excerpt |

## Page alt text

Five-panel final chapter: Ethan almost reimages Maya's laptop before Jules checks the quarantine log; the two recognize Nora's quiet mailbox rule and endpoint beacon as a real incident; Jared connects workstation activity through a jump host to the industrial plant; Ethan disconnects a powered-on compromised workstation, stopping lateral movement but interrupting a remote memory capture; that night Ethan writes candidly about the decision in an application for the security team. The plant's manual-override cost and missing earlier memory snapshot are not erased. All text is provided independently of the art.

## Image-generation guardrails

- The first forensic memory dump was complete and hashed; the **second** was cut off by Ethernet isolation. RAM persisted and a later local dump was possible but temporally different. The drawing must not show the machine being powered off.
- Plant is Harrowmere's industrial-equipment production line, not water/sewage infrastructure. Nia is in Chicago via bridge; if shown on a monitor, no move-to-Portland implication. The narrative does not give Ethan an offer.
- Mandatory negative instruction: `clean composition, no text, no letters, no words, no numbers, no watermarks, unlabeled components, unprinted display screens`.
