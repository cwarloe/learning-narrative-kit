# Episode 07 comic production brief — The Port That Is Open

**Status:** Visual plate to be generated, then QA; separate selectable overlay lettering.  
**Source:** `docs/portland-desk/narrative/07-the-port-that-is-open.md`; August, Year 3; Ethan age 22, one year on Portland ROC desk, still Tier 1.  
**Output:** `docs/portland-desk/assets/comics/ep07-page.png` (portrait five-panel comic).  
**Character identity reference:** `docs/portland-desk/assets/comics/characters-ethan-jules-v1.png`.

## Art direction and panel script

This is about the costs of securing familiar processes, not “firewall bad” or an unreal cyberattack. Five distinct scenes, office/plant/warehouse juxtaposition. Keep protocol identifiers/port numbers in independently rendered lettering; generator draws no code, IPs, hostnames, numbers or symbols mistaken for text. At the plant show actual industrial equipment production floor **without specifying what the unnamed product is**. Leah: 35, glasses with side shields, yellow high-vis vest, scratched aluminum clipboard and a sturdy Toughbook. Jared: experienced older bearded network engineer, not a villain.

1. **A familiar shortcut threatened.** Rain-free late-August PROC desk; Ethan holds four-color flashcards from Workstation 14 drawer, Jules at cubicle wall with mug, Jared holds weathered handwritten/blank clipboard before a rack of old switches. Two parallel unprinted hardware communications paths contrast exposed, observable cleartext packets and a protected tunnel. Tone: thoughtful interruption just before Ethan agrees to open the legacy Telnet port.
2. **Credential on the wire.** Tight shot of Jared and Ethan examining an abstract packet capture on a monitor, an unencrypted password represented only by open, exposed little red blocks; a protective SSH key/token shown in separate secure lock/metaphor beyond, no actual letters or padlock-related false technical labels. Jared grudgingly modifies his desk script and the new authorized SSH session lights green. Jules watches without lecturing.
3. **Not every request is an office desktop.** Split cinematic panel: left, Maya at accounting desk and Ethan on remote assistance adjusting an old mail client; right, Leah on a loud, safe Willamette River industrial equipment plant floor with toughbook and clipboard asking about telemetry and open WAN protocols. An inset small video/phone tile shows contractor Dale beside a facilities controller in a work truck. Show the human work interrupted, not literal fictional machine commands.
4. **The boundary.** Another single panel: hotel guest contractor Sam on his laptop in a Seattle hotel room appears on a support call; Ethan, watched by Jules, pauses over the public firewall access form and instead traces a secure corporate VPN to a hardened jump host, while the direct public remote-desktop path is visibly crossed out using simple visual gate barriers. No text on monitors, no literal numerical port tags.
5. **The deferred price.** Two weeks later on a Saturday, Ethan at quiet overnight-into-morning desk looks stricken as a Gresham pack station stands idle after he disabled the wrong switch interface. Ken and warehouse staff wait by stationary label-printer/pack line. Jared returns a delayed phone call from his kitchen, displeased. The patched six old switches should appear in a small backdrop behind a single isolated jump host, visually conveying incomplete remediation. No congratulatory resolution.

**Exact image-generation prompt:**

> Create a SINGLE portrait **2:3 five-panel sequential technical workplace comic page**, clean ink-bordered gutters, chronological reading order, repeated faces matching provided Ethan/Jules character anchor, not the reference's layout. Portland Desk, late August; warm natural office light and rainy region's industrial architecture, clean precise European ligne-claire and Pacific Northwest technical cutaway graphic novel, solid uniform ink lines, restrained flat desaturated color, accurate ordinary networks/switch cabinets, no futuristic computers. Ethan Mercer lean lanky 22-year-old with tousled dark hair, battered charcoal canvas jacket over gray hoodie, mechanical pencil, index cards bound in red, green, yellow, blue bands in open drawer. Jules Brooks 34-year-old woman with straight dark shoulder-length hair silver streak, plaid flannel, headset/mug; older experienced bearded engineer Jared; Maya, focused black-haired accounting woman; Leah Moreno, 35-year-old plant ops lead in high-visibility safety vest and side-shield safety glasses, holding scratched metal clipboard and rugged field laptop. **Panel 1:** Ethan grips flashcards at desk as Jared arrives holding old clipboard with blank paper asking to keep a legacy switch script, Jules interrupts with a sensible glance; old switch rack in depth. **Panel 2:** Ethan and Jared study an unlabeled packet capture drawn as open exposed red boxes on ordinary desktop monitor, Jared realizes a password traveled unprotected then works to replace Telnet with a properly secured SSH/key-auth administration session, green quiet network indicators after. **Panel 3:** divided view of Maya at accounting desk handling obsolete mail client while Leah phones from a crowded but safely operating industrial-equipment production line at the Willamette River plant with side-shield glasses, Toughbook and scratched clipboard; tiny inset facilities vendor Dale in parked truck with appliance. Different protocol habits collide with business uptime. **Panel 4:** Seattle hotel contractor Sam on a remote-call tile, Ethan and Jules at office reject direct public access to finance workstation, instead sketch secure VPN into hardened jump host across firewall as a subtle nonverbal geometry overlay. **Panel 5:** gloomy quiet Saturday morning: Ethan alone at desk with phone, warehouse Gresham packing crew and Ken stand idle after wrong network port is shut; older Jared finally calls from plain home kitchen, visibly irritable, six old management switches remain behind a jump-host workaround, unresolved personal cost. Distinct human actions and physical equipment in each panel, balanced composition, blank areas reserved for later overlays. **clean composition, no text, no letters, no words, no numbers, no watermarks, unlabeled components, unprinted display screens, no speech balloons or faux code, no company logos.**

## Separate live lettering

| Panel | Caption / dialogue | Placement |
|---|---|---|
| 1 | Caption: “August. A year on the desk. Every ticket wanted a port opened.” Jared: “My script still expects Telnet.” | Top-left caption, Jared balloon |
| 2 | Ethan: “Your password crossed the network in cleartext. Let's use SSH with keys.” | Upper-right balloon |
| 3 | Maya: “My mail works here, not at home.” Leah: “Can we send the plant alarms across the WAN?” Ethan: “Only inside an encrypted tunnel.” | Three short bubbles by their respective participants |
| 4 | Ethan: “VPN first. Then a jump host. We won't expose Remote Desktop to hotel Wi-Fi.” | Compact bottom/right bubble |
| 5 | Caption: “Six old switches still needed a jump-host workaround. Two weeks later I shut the wrong Gresham port and held the pack station thirty-five minutes.” Jared: “You should've called on-call.” | Bottom caption; small Jared balloon |

## Alt text

“Five-panel comic about security tradeoffs. Ethan examines colored flashcards as Jared requests legacy Telnet; a capture exposes a password and they use encrypted SSH instead; Maya's mail and Leah's plant telemetry create different secure-protocol decisions; a remote hotel contractor is routed through VPN and a jump host; later Ethan shuts the wrong Gresham switch port, stopping packing work while Jared's delayed reply costs time.”

## QA checklist

- [x] Visual QA: five narrative bands with documentary split-view insets, consistent faces for Ethan/Jules.
- [x] Visual QA: no readable raster words, letters, numerals, ports/IPs, brands, screen codes, or speech balloons.
- [x] Leah wears side-shield glasses/high-vis vest with Toughbook and clipboard on generic industrial equipment line.
- [x] Visuals differentiate open cleartext packet stream and secure key path, workplace WAN boundary, and RDP via internal jump host. Exact protocol terms belong to lettering.
- [x] Final row visibly shows wrong-port Gresham outage and Jared's delayed kitchen phone call, with legacy switches included.
- [ ] Integration QA: live browser lettering and accessible alt text, not baked into PNG (owner/integrator).

**Verified output:** `ep07-page.png`, PNG RGB 1024×1536, SHA-256 `39db2daed23f139f8679bc9ff13630b2b13abb74ad3e8f89fe66307eb63109d2`. Reviewed visually; secure-protocol lesson and unrefunded Saturday cost survive.

