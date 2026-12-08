# Episode 05 comic production brief — The Wire Has Two Ends

**Status:** Visual plate to be generated; captions/balloons are separate browser typography.  
**Source:** `docs/portland-desk/narrative/05-the-wire-has-two-ends.md`; April, Year 3; Ethan age 22, eight months on Portland ROC desk.  
**Output:** `docs/portland-desk/assets/comics/ep05-page.png` (portrait five-panel page).  
**Character identity reference:** `docs/portland-desk/assets/comics/characters-ethan-jules-v1.png`.

## Art direction and panel script

Five framed moments, physical panels with varied focal distance and restrained diagrammatic inset. Do **not** substitute a wiring-closet or rollover-cable plot for the shipped narrative: this chapter's actual failure is a stopped backup receiver on port 8443 followed by Jared's own ephemeral-port exhaustion from a no-pooling retry script. No readable status displays, numbers, pseudo-code or painted captions.

1. **Two symptoms, one worried dock.** Rainy PROC. Ethan on headset listening to Ken at Gresham; secondary diegetic vignette shows warehouse intake desks and drivers waiting while some receipts still print. Jared braces against an angry console while Jules calmly questions the alleged firewall outage. Warm/amber alert dots but no letters.
2. **Reset versus timeout.** Close desk diagnostic: Ethan and Jules compare two otherwise identical ordinary warehouse computer terminal setups. One has an instant red failed-connection status, the other an unresolved long-pending spinner; the second machine's old shortcut leads to a blank disconnected rack icon. Abstract no-words networking concept only, not a fabricated packet visualization.
3. **The destination is not listening.** A physical cutaway of a rack-mounted archive server, blank/unprinted indicator panel, and a software-service window containing only blank blocks. Jules points to an empty inactive socket receptacle visual analogy. After Ethan restores the stopped backup receiver, green lights reappear and Ken's nearby dock machines move paperwork. The connection is accepted, no firewall magic.
4. **The caller has spent its own ports.** Jared's workstation, not the server, is foregrounded; its ordinary monitors fill with abstract tiny red connection markers, crowded and recurring, visually represented as a loop of many short connections from one workstation ending in an orderly accumulation. Server rack at far end stays green and healthy. Jared recognizes the accumulation; Ethan points; Jules observes.
5. **Nine o'clock.** Evening in the largely empty PROC; Jared works on a small set of enduring pooled connections, now stable. Ethan sits with him holding an unnecessary sheaf of eight printed pages; wall clock hands plausibly show late evening but no visible numerals. Three file-share backup outcomes remain unresolved on a blank queue display. Jared's fatigue and Ethan's ownership of missed early alert matter more than an action pose.

**Exact image-generation prompt:**

> Create a SINGLE portrait 2:3 full-page **five-panel sequential workplace technical comic**, bold clean gutters, mix of one wide opening, three close diagnostics, a wide somber evening ending. Use the provided Ethan/Jules reference image for exact recurring faces, hair and costumes, never for panel layout: Ethan lean 22-year-old tousled dark hair, charcoal canvas jacket and gray hoodie with steel mechanical pencil, Jules straight shoulder-length dark/silver hair, plaid red flannel, coffee mug and headset. Rain on Portland ROC fourth-floor windows, authentic desk partitions and ordinary hardware, two Dell towers staged for imaging. Clear Technical Cutaway ligne-claire European graphic novel line art, tight uniform ink outlines, professional readable technical drawing details, subdued slate-blue rainy sky, amber trouble lights, neutral bright task lamps. **Panel 1:** Ethan phones Ken at the industrial Gresham warehouse where five drivers wait by logistics terminals, while frustrated older bearded Jared gestures at his automated backup console and Jules watches with skeptical calm. **Panel 2:** split-angle Ethan with Jules examining two desk computers, one instantly rejected, other long unresponsive, no alphabetic UI content; foreground cable and rack graphic used sparingly to signify two different outcomes. **Panel 3:** elegant close-cutaway of archive-server front with silent service and dark tiny status lamp, then Ethan getting backup receiver running and a small green link lamp, Jules pointing out that a firewall change does not create a listening process. **Panel 4:** Jared's own workstation visibly overwhelmed by many red short-lived socket/connection tokens accumulating around it, while distant archive server remains green and calm; Ethan reveals the actual client-side bottleneck. **Panel 5:** empty office after dark, Jared exhausted at workstation now using a few stable pooled connections, Ethan alongside him with unnecessary thick stack of printed diagnostic sheets, abandoned coffee/tea and muted unfinished backup queue; unglamorous shared cost. Make each action/pose distinct, show believable contemporary PCs and no fantasy hardware. Leave calm areas for later accessible captions and speech balloons. **clean composition, no text, no letters, no words, no numbers, no watermarks, unlabeled components, unprinted display screens, no speech balloons, no logos, no gibberish typography.**

## Separate live lettering

| Panel | Caption / dialogue | Placement |
|---|---|---|
| 1 | Caption: “April. Jared blamed the firewall. Ken's intake terminals could not reach the shipping database.” | Upper-left caption |
| 2 | Jules: “An immediate reset is different from silence. Check what listens at the other end.” | Compact lower balloon |
| 3 | Ethan: “The backup receiver had stopped. Restarting it opened the listening socket.” | Upper caption/balloon |
| 4 | Ethan: “Your workstation opened and closed thousands of connections. Its temporary ports are still in TIME_WAIT.” | Balloon near Ethan, never on screen |
| 5 | Caption: “Connection pooling steadied the sweep, but three Tuesday backups never ran. Jared and I stayed until nine. I had ignored the first alert twice.” | Bottom narration rectangle |

## Alt text

“Five-panel technical comic: rainy Portland desk and waiting Gresham freight drivers; Ethan and Jules distinguish immediate connection refusal from timeout; they restart an unresponsive server service; they find Jared's own management workstation choking on thousands of recently closed connections; Jared and Ethan remain at the desk until nine to recover missed backups.”

## QA checklist

- [x] Visual QA: five sequential story bands (including a three-inset cutaway diagnostic band); recognizable Ethan/Jules.
- [x] Visual QA: no readable raster text, labels, codes, numerical data, or dialogue balloons.
- [x] First restoration beat and subsequent red-connection congestion are distinct; the fourth row accurately centers Jared's origin workstation, not the healthy server.
- [x] Final row shows late-night Jared/Ethan with wasted paper; separate captions carry the missed Tuesday backups and first-alert cost.
- [ ] Integration QA: accessible live browser lettering separate from image (owner/integrator).

**Verified output:** `ep05-page.png`, PNG RGB 1024×1536, SHA-256 `dd4c3c4c52e823bac665456bd0ce878e8aafb9e4188b5d99871848d80e3a911b`. The red rejection cross is a pictorial icon, not alphanumeric screen text. Reviewed visually against chapter and identity reference.

