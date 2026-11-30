# Episode 04 comic production brief — The Name Is Not the Number

**Status:** Visual plate to be generated; lettering is a separate, accessible browser layer.  
**Source:** `docs/portland-desk/narrative/04-the-name-is-not-the-number.md`; March, Year 3; Ethan age 22, seven months on the Portland Regional Operations Center desk.  
**Output:** `docs/portland-desk/assets/comics/ep04-page.png` (portrait, five visually separated panels).  
**Recurring identity reference:** `docs/portland-desk/assets/comics/characters-ethan-jules-v1.png` (Ethan and Jules, not a layout template).

## Art direction and panel script

Five panels read left-to-right/top-to-bottom: upper wide establishing panel, two narrower middle panels, lower wide paired resolution/consequence panels. Keep gutters and clear lower/upper margins for independent HTML/SVG captions; the raster must have **no generated words, letters, numerals, glyphs, balloons, or speech**. Portland winter-blue rain, warm amber ticket alerts, clean crisp ligne-claire ink, bright readable desk and hardware surfaces, accurate ordinary Windows laptop and VPN client context without fictional keyboard text.

1. **The tunnel is up; the work is not.** Rain lashes fourth-floor PROC windows as Ethan takes an urgent headset call at Workstation 14. His canvas jacket and hoodie, mechanical pencil, and the four rubber-banded card piles barely visible in the top center drawer. Jules with headset/mug over the partition; distant wall queue glows amber. A remote-accounting employee is visible as a small video-call inset, distressed while an otherwise healthy VPN indicator sits near a blank/unreadable browser error window.
2. **A forgotten override.** Closer on Ethan leaning toward the remotely shared laptop; a simplified unlabeled local configuration screen shows a few rigid rows of colored blocks and an obsolete route ending in a disconnected, dusty portable test server. Jules points deliberately to the local laptop before the wider network. No literal file content or network addresses in pixels.
3. **The wrong resolver.** Split-route physical metaphor: a home Wi-Fi router in the foreground receives a diverging luminous query path from a VPN-connected laptop, while a separate corporate resolver stands beyond the secure tunnel. The packet travels toward home broadband's public path and an inert outside web gateway rather than the corporate rack. Use non-text line-and-device geometry, not explanatory labels, numbers, or a fake UI.
4. **Lena corrects the VPN profile.** In the operations aisle Lena, a Tier 2 systems administrator wearing a headset, attends an upright workstation while Ethan checks the affected remote machine. A visually legible route now passes through the VPN tunnel to a central datacenter and a green/healthy payroll portal screen (screen blank of all text). The desk phones fall quiet.
5. **The cost stays.** Jared, older rugged network engineer with beard and a worn paper coffee cup, takes Ethan's carefully prepared escalation at the bullpen with a visibly set jaw. In foreground Ethan sits amid unanswered ordinary support tickets and the same gray rain, while Jules gathers her bike lock. No triumphant closing pose.

**Exact image-generation prompt:**

> Generate a single **portrait 2:3 multi-panel sequential graphic novel page**, five individually framed rectangular story panels, read top to bottom, with a wide cinematic opening, a pair of diagnostic middle panels, then two resolution/consequence panels. Match Ethan Mercer and Jules Brooks's faces, hair, build and everyday clothes to the provided six-pose character reference precisely: Ethan lean tousled dark-haired 22-year-old in worn charcoal canvas jacket over grey hoodie, steel mechanical pencil clipped in pocket; Jules pragmatic 34-year-old woman with shoulder-length dark hair and silver streak, red-dark flannel over black shirt, coffee mug and headset. Pacific Northwest clear technical cutaway and clean professional European comic ink outlines, restrained watercolor-flat colors, bright readable office and hardware lighting, rainy steel-blue Portland outside the fourth-floor regional operations center, genuine industrial help-desk rather than futuristic control room. **Panel 1:** wide establishing rain-covered floor-to-ceiling Portland windows, Ethan in headset at Workstation 14 with a worried remote worker on small video view and many amber ticket lights, Jules watching calmly from neighboring cubicle; index cards with four colored rubber bands in open top drawer. **Panel 2:** Ethan examines a remote laptop and discovers old local host overrides; tight hands-and-screen composition, only abstract colored blank rectangles, dusty portable staging test server as small imagined inset, Jules points at laptop. **Panel 3:** visual metaphor in office-realistic technical cutaway of one remote laptop, home Wi-Fi router, corporate VPN tunnel and internal rack resolver; a warm amber packet follows wrong home route while cool-blue protected route reaches right server, no labels or symbols. **Panel 4:** Lena at her workstation calmly corrects the VPN client settings while Ethan witnesses remote payroll reachability restored, screens contain blank generic windows and simple green status lights only. **Panel 5:** Jared, older bearded network engineer, silently accepts escalation from Ethan with tight jaw and cold coffee while Ethan's unanswered support queue remains illuminated; Jules wraps bicycle lock nearby as late-day rain continues. Distinct panel borders, balanced staging and varied camera distance, strong human emotion not triumph, truthful hardware silhouettes and natural adult anatomy. Leave ample clean unillustrated space near upper corners for independently rendered captions. **clean composition, no text, no letters, no words, no numbers, no watermarks, unlabeled components, unprinted display screens, no speech balloons or lettering, no logos.** Do not reproduce the reference image's six-panel arrangement.

## Separate live lettering (never baked into image)

| Panel | Caption / balloon text, source-grounded concise adaptation | Placement |
|---|---|---|
| 1 | Caption: “March. Seven months on the desk. The VPN stayed connected, but payroll would not load.” | Upper-left rectangle |
| 2 | Ethan: “The hosts file still points to a contractor's test server.” Jules: “Remove the old entry. Then check again.” | Two short bubbles below faces |
| 3 | Lena: “The laptop is asking its home router, not our corporate DNS.” | Upper-right bubble, pointer to wrong branch |
| 4 | Caption: “Lena corrected the VPN profile. Reconnecting cleared the failed lookups.” | Clean bottom rectangle |
| 5 | Jared: “Nobody gave me a maintenance window.” Caption: “He answered me one word at a time for two weeks. Four of my own tickets missed target.” | Small balloon plus bottom caption |

## Alt text

“Five-panel comic in a rainy Portland operations center. Help-desk technician Ethan troubleshoots remote payroll failure despite working VPN tunnels, finds a forgotten local host override, traces DNS requests to the home router rather than the corporate server, watches the VPN profile fix restore access, and hands an unwelcome escalation to network engineer Jared while his own ticket backlog grows.”

## QA checklist

- [x] Visual QA: five distinct panel bands, Ethan/Jules match the identity sheet.
- [x] Visual QA: no readable generated text, numerals, speech balloons, or brands in the plate.
- [x] Two visibly distinct resolution routes; no broken physical VPN wire.
- [x] Script/captions give Lena the client-profile fix and Jared the DNS design-debt escalation. **Image note:** fourth panel depicts Jules monitoring restoration rather than a separately identifiable Lena; do not claim visible Lena in alt text.
- [ ] Integration QA: web overlay renders captions and dialogue as selectable and accessible text (owner/integrator).

**Verified output:** `ep04-page.png`, PNG RGB 1024×1536, SHA-256 `a9a01743ffe3622d52175fe90f1b3890e3a2b6e7ec962935ffc5b91e1d4fa877`. Reviewed visually against source, anchor, and zero-text requirement; safe for private gallery integration.

