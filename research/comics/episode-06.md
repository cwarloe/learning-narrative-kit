# Episode 06 comic production brief — The Portland Flood

**Status:** Visual plate to be generated, then QA; lettering separate.  
**Source:** `docs/portland-desk/narrative/06-the-portland-flood.md`; late May, Year 3; Ethan age 22 and nine months on the desk.  
**Output:** `docs/portland-desk/assets/comics/ep06-page.png` (portrait five-panel page; initial broad panel captures wide basement scene).  
**Character identity reference:** `docs/portland-desk/assets/comics/characters-ethan-jules-v1.png`.

## Art direction and panel script

An emergency response, not a superhero rescue or a generic cyber map. Saturated Willamette Valley blue-grey storm, brown sub-basement water, amber safe emergency work lamps, and clear technician actions. Make flood water realistically **below** raised replacement equipment. The story's team checks for stray voltage before equipment handling; don't depict energized hands reaching into flooded rack blindly. Nothing in the raster may contain labels/numerals, including signs, switch port numbers, laptop CLI, vehicle markings, or an apparent named company logo.

1. **3:30–4:00 a.m., the call.** Wide rainy pre-dawn Building C loading dock; Ethan's beat-up truck pulls beside Jared's 4WD service truck; Jared unloads two new rack switches; Jules in yellow cycling rain shell holds a lantern and a protected wiring schematic. Emergency generator on elevated pad; the dark river beyond. Small inset shows Ethan picking up his phone and field kit, but no tiny text.
2. **Water and dead metal.** High-angle dramatic technical cutaway inside concrete sub-basement, about eight inches of murky brown water at boot level, two lower access switches dark near the tide, upper 48-port patch panel dry above water, multiple authentic blue Cat6 cables and fiber routing. Jared uses electrical meter to confirm safe frame before work; Ethan and Jules in rubber boots stay cautious.
3. **Rebuild above the water.** Hands-on mid-close view: Ethan and Jared mount replacement switches several rack units higher, leaving old dead chassis in scrap bins. Jules directs with an unlabeled wiring map. Distinct twin fiber uplinks from the new switch to overhead conduit, copper patch cords mapped neatly; green status indicators appear, no fake printouts. A small unlabeled translucent linework schematic suggests two aggregated links, three segregated office/telemetry/voice paths, loop-free STP rather than a literal broadcast tornado.
4. **The second outage after power returns.** The utility lights come back. A large office area full of booting desks, docks, printers and handsets; multiple user endpoints are disconnected despite healthy green fiber. Ethan, seated safely on an elevated dry plastic crate, checks an unprinted laptop with a gauge graphic showing all available DHCP lease blocks filled (plain colored squares, zero numbers). Jules and Jared inspect the result.
5. **Mostly restored, not all.** Wide closing image at morning daylight: shipping crew at a counter handwriting labels while twelve label printers remain dark behind them; in foreground Jules puts Ethan onto the overnight rota with an ordinary clipboard at his station, not a medal. Muddy boots and empty coffee cup. Successful desk and phone operation in back, but the delay visibly hurts shipping throughput.

**Exact image-generation prompt:**

> Single portrait 2:3 **five-panel graphic novel page** with independent black-bordered panels, top wide storm establishing shot, middle technical closeups, bottom wide human consequence shot, warm practical equipment light against rainy steel blue Portland. Carefully match the two main adults from provided six-pose image: lanky youthful dark messy-haired Ethan Mercer in charcoal canvas jacket over grey hoodie and work boots (wears heavy protective coveralls and mud boots in flooded scene but remains recognizably himself), pragmatic shoulder-length dark-haired silver-streaked woman Jules Brooks in flannel underneath bright yellow waterproof rain shell, steel commuter bicyclist helmet nearby only in office. Older bearded stocky network engineer Jared is third technician. Documentary-realistic industrial building flood, clean technical cutaway illustration, crisp ligne-claire consistent black line art and accurate equipment geometry with bright task lighting. **Panel 1:** rain-whipped early dark Willamette River industrial Building C loading dock, Ethan arriving by old pickup with field kit, Jared taking two spare rack switches from truck, Jules reading plastic-sleeved blank facility diagram by lantern, elevated diesel generator under storm. **Panel 2:** electrically checked sub-basement floor covered in shallow brown water, high wall rack with two dark failed switches close to water and DRY 48-jack patch panel above; meter in Jared's hands; three workers in rubber boots cautious before handling rack. **Panel 3:** Ethan and Jared mount TWO replacement rack switches well ABOVE flood line, neat precise rows of patch leads, two redundant fiber uplinks to overhead junction, Jules overseeing VLAN segregation; green lights return; lightly ghosted non-lettered lines indicating separate office, plant telemetry and voice service paths. **Panel 4:** morning lights turn on and hundreds of workstations/docks and phones try reconnecting, but a full DHCP address pool as unlabeled colored block schematic fills Ethan's laptop, causing disconnected PCs despite healthy fiber links; he tests from DRY raised equipment area with Jules. **Panel 5:** shipping staff manually writing shipping labels at counter while bank of shipping label printers remains dark, Jules matter-of-factly handing exhausted Ethan an ordinary shift clipboard, river daylight beyond windows, tangible cost and fatigue rather than victory. Natural authentic body mechanics, no danger-glamor, clean gutters, margin for browser text overlays. **clean composition, no text, no letters, no words, no numbers, no watermarks, unlabeled components, unprinted display screens, no lettering or speech balloons, no fake company logos.** Reference sheet defines people, not page layout.

## Separate live lettering

| Panel | Caption / dialogue | Placement |
|---|---|---|
| 1 | Caption: “Late May. The river flooded Building C before four in the morning. We had until the doors opened.” | Top-left |
| 2 | Jules: “Both lower switches are dead. Test the rack before we touch anything.” | Balloon with short leader to Jules |
| 3 | Ethan: “Replacement switches are higher up. The fiber bundle is forwarding all three VLANs without a loop.” | Upper caption/bubble |
| 4 | Jared: “The trunk's up. Why are the desks still disconnected?” Ethan: “The DHCP scope is out of addresses.” | Two compact balloons |
| 5 | Caption: “Most endpoints returned, but twelve shipping printers stayed down until ten. Jared's pooling change slipped two weeks.” Jules: “You're on the overnight rotation.” | Bottom caption, short Jules balloon |

## Alt text

“Five panels follow a Portland flood recovery: a night crew reaches rain-soaked Building C with replacement switches; technicians verify safety beside shallow brown water and a dead rack; they install switches high above the water and restore redundant fiber; a full DHCP pool keeps desks disconnected after power returns; workers handwrite shipping labels while Jules assigns Ethan overnight duty.”

## QA checklist

- [x] Visual QA: five story beats, recognizable Ethan/Jules identity, legible storm and dry raised rack.
- [x] Visual QA: no raster text, numbers, watermarks, counterfeit terminal logs, or speech balloons.
- [x] Meter check appears before rack rebuild; no open live equipment touched in standing floodwater.
- [x] Recovered green switch links coexist with block-filled DHCP display; manual shipping labels make continuing outage visible.
- [ ] Integration QA: live HTML/SVG carries all words and accessible text (owner/integrator).

**Verified output:** `ep06-page.png`, PNG RGB 1024×1536, SHA-256 `ccf0b3514a28922443131036a6e0b941c5778211c6ced7fd1aa0ff085c2a3d8e`. The dry patch panel, elevated replacements and label-printer delay are visually well grounded.

