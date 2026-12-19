---
type: "update"
existing_url: "https://www.hanxingcapacitor.com/resources/single-vs-dual-run-capacitors/"
status: "ready-for-human-publishing"
seo_title: "Matching Dual Run Capacitors for Compressors and Fans"
meta_description: "Match dual run capacitors to both HVAC motors. Compare 35/5, 45/5 and 50+5 µF, identify C, FAN and HERM, and check approved one- or two-capacitor layouts."
suggested_slug: "single-vs-dual-run-capacitors"
primary_keyword: "dual run capacitors"
supporting_keywords: ["dual run capacitor matched replacement", "C FAN HERM terminals", "370 vs 440 vs 450 VAC", "two single run capacitors instead of dual"]
target_region: "Global"
sources_checked: "2026-12-01"
author: "Frank"
author_role: "Content Researcher"
---

# How to match dual run capacitors to a compressor and fan

## Quick Answer

Match both sections, not just the label. Dual run capacitors for a compressor and outdoor fan need the compressor µF between C and HERM and the fan µF between C and FAN that your unit's wiring diagram and parts list specify, each within its tolerance. A 35/5 and a 45/5 share the 5 µF fan value but differ by 10 µF on the compressor side, so they are not interchangeable. A higher voltage, such as 440 VAC in place of 370 VAC, is the usual acceptable change when the equipment maker allows it. Switch to two single run capacitors only where the equipment documentation shows that layout.

## Which capacitor does your unit diagram call for?

Start with the component legend, not the wire labels. Daikin's [ASX130 service wiring diagram, drawing 0140R00274-B](https://cdn.daikincloud.io/PIM/Assets/Documents/RS6200006r96.pdf#page=128), identifies RCCF as the shared compressor-and-fan run capacitor for the ASX130 variants on that sheet, while C in the same legend is the contactor. At the capacitor symbol, a terminal marked C is the common of the two sections. Two meanings of C on one page is reason enough to read the legend before you pick a part.

Read the full model number from your outdoor unit nameplate. It leads you to the right wiring sheet and to the OEM's orderable service part or approved successor. The diagram shows which load sits on each section and whether the sections share a node, and the replacement's own drawing gives its terminals and ratings. Write both references on the work order, so the person ordering sees the same configuration the technician checked.

The number beside a capacitor symbol is often only a drawing reference. The [ML14XC1 service literature](https://www.lennox.com/dA/54a433c46e/corp1502b.pdf), for instance, calls the control-box capacitor C12 in its parts arrangement. C12 tells you where the part sits; the service part specification and the wiring figure for your variant give the values and connections.

The label on the can you remove is a good clue and a poor authority. It may be faded, or an earlier technician may have fitted a field substitute or a different fan motor. A replacement fan motor approved by the manufacturer can come with its own capacitor requirement, and the service instructions say whether the shared arrangement stays or the fan branch changes.

The same ASX130 drawing lists an optional compressor start capacitor and start relay as SC and SR, separate from RCCF. A second can you find next to the compressor may therefore belong to the start circuit. Order it on its own line against the start circuit on your unit's diagram, never as part of the run capacitor.

A legible cover diagram settles the topology, but the two µF values may still need a parts lookup when several motor or compressor options share one cabinet and the figure gives only a component identifier. On our [CBB65 air conditioner capacitor page](https://www.hanxingcapacitor.com/products/cbb65-air-conditioner-capacitor/) we show a 20 µF single-run unit and a 50+5 µF dual-run unit, so you can see how each construction is marked.

## What changes between 35/5, 45/5 and 50+5 µF?

The fan section stays at 5 µF in all three. The compressor value rises by 10 µF from 35/5 to 45/5, and by another 5 µF to 50+5. Your compressor's auxiliary winding sees every microfarad of that change, even though the fan section is correct for the outdoor fan. A matching second number settles your fan and nothing else.

Read the values in the order shown on your part's drawing. In the conventional HVAC layout below, all three labels give 5 µF on the fan branch and a different value on the compressor branch. The last column assumes your unit specifies 45 µF for the compressor and 5 µF for the fan; voltage, frequency and fit get checked separately.

| Marked pair | C to HERM, compressor | C to FAN, outdoor fan | Capacitance match for a specified 45+5 µF position |
| --- | --- | --- | --- |
| 35/5 µF | 35 µF | 5 µF | Compressor is 10 µF below the specified nominal value |
| 45/5 µF | 45 µF | 5 µF | Both nominal values match |
| 50+5 µF | 50 µF | 5 µF | Compressor is 5 µF above the specified nominal value |

Slash or plus, the label describes two capacitors sharing one terminal inside the can. On a 50+5 with the conventional layout, 50 µF sits between C and HERM and 5 µF between C and FAN. Each section sees the voltage across its own two points in your equipment circuit.

Our [50+5 µF CBB65 nameplate photo](https://www.hanxingcapacitor.com/products/cbb65-air-conditioner-capacitor/) shows 450 VAC and ±5%; on a listing it would appear as a 50+5 uF 450 VAC dual run capacitor. Applied to each section, that gives 47.50–52.50 µF for the 50 µF section and 4.75–5.25 µF for the 5 µF section. Those bands belong to the photographed part. Across the CBB65 series we list ±5% (J) and ±10% (K), so when your equipment specification calls for the tighter band, put it on the order.

Tolerance hangs off the nominal value, never the other way round. Example: a 45 µF section with a specified ±6% allowance spans 42.30–47.70 µF, using 45 × (1 ± 0.06). The 50 µF section on our photographed label starts at 47.50 µF, so the two bands overlap by 0.20 µF. A meter reading inside that overlap fits either part, which is why the marked nominal value and model code decide the match, not the reading.

When you shortlist a dual run capacitor for compressor and fan duty, put the compressor value and the fan value beside every candidate's part number. A service listing that says "5 µF fan" has settled the fan only. For a 45 µF compressor and a 5 µF fan, a 45/5 dual run capacitor is a clean electrical match, while a 35/5 dual run capacitor leaves your compressor 10 µF short. On a crowded parts screen, the shared 5 hides that difference.

## What do C, FAN and HERM mean on the drawing?

On a standard three-terminal dual run capacitor, C is the common of the two internal sections, FAN is the far end of the fan section and HERM is the far end of the hermetic compressor section. The letters molded into the top or printed on the part drawing identify the C FAN HERM terminals as groups. The unit diagram says which conductor goes to each.

Your two drawings work as a pair. The capacitor drawing shows which blade group carries which function, often from a stated top view, and the unit drawing shows the conductors. A round can turns in its bracket, so HERM may face a different direction than it did on the part you removed while keeping the same electrical function.

For dual run capacitor terminal identification, count electrical groups, not tabs. Each group usually carries several tabs for connectors, so a part can show more tabs than terminals. With a rotated can or a repaired harness, read the marking, check it against the part drawing, then trace the conductor on the unit diagram. If you fit a replacement-motor kit, it can change which conductor reaches a terminal even when the connector still fits.

C means three different things in your cabinet. On the dual run capacitor it is the shared point of two capacitances. On a compressor's C/R/S terminals it is the winding common, and on a thermostat circuit it is the control common. Only the connections on the unit diagram show whether two terminals labeled C are the same node.

Measurement comes after isolation, not before. A qualified technician follows the equipment maker's isolation, lockout and capacitor discharge procedure, then tests each section across its own pair, C–HERM and C–FAN. Measured from HERM to FAN with C left floating, an isolated part reads as its two sections in series: for the 50+5 µF part in our photo, (50 × 5) ÷ (50 + 5) = 4.55 µF, rounded.

The same arithmetic gives 4.38 µF for 35/5 and 4.50 µF for 45/5. The three answers bunch together because the 5 µF section dominates the series value. A reading you take near 4.5 µF across the two outer terminals therefore looks plausible whether the large section is 35, 45 or 50 µF, and only the two common-to-section readings tell them apart.

## When is 440 or 450 VAC an acceptable substitute?

In any 370 vs 440 vs 450 VAC choice, the default is the same voltage or higher, never lower, and only within what the equipment maker allows. The capacitor's VAC mark is its own rating; the equipment nameplate gives the supply voltage. Each section sees the voltage across its own points in the winding circuit, which can differ from line voltage, so a unit on a lower supply can still specify a 450 VAC run capacitor. Our [guide to capacitance and marked voltage](https://www.hanxingcapacitor.com/resources/capacitance-voltage-guide/) treats the VAC choice and the µF choice as two separate decisions.

In a 370 vs 440 volt dual run capacitor decision, the 440 VAC part is a normal candidate for the 370 VAC position when the equipment maker allows the higher rating and both sections match. A 440 vs 450 volt dual run capacitor swap follows the same rule: a 450 VAC model replaces a 440 VAC part. Your equipment instructions may state the allowed higher rating or name one approved replacement. Where they name a part number, the OEM cross-reference decides, which is common when the can you removed is obsolete and the service list gives a successor with a different VAC marking.

The rule only runs one way. If your drawing calls for at least 440 VAC, a 370 VAC part is below it, and a 440 VAC can falls short of a 450 VAC minimum. A supplier description such as "370/440" needs a model datasheet or manufacturer cross-reference that explains the printed rating and its conditions.

Any quote you compare should say whether the voltage is printed on one exact model or describes alternatives across a series. For a 45+5 µF position, keep each candidate's exact model and VAC rating beside its two section values. That catches a common ordering mistake: the listing title shows the right 45+5 µF pair while the drawing attached to the quote describes a different voltage variant.

We list 370–450 VAC for the dual run capacitors in our CBB65 series on the [published product specification](https://www.hanxingcapacitor.com/products/cbb65-air-conditioner-capacitor/), at 50/60 Hz with a series dual run capacitor operating temperature range of −40 to +85 °C. The individual datasheet gives the voltage for one model and pair. Our photographed 50+5 µF unit carries a single 450 VAC marking, which you can check against the equipment requirement once both sections match.

A higher printed voltage does not fix anything else. Your candidate still has to be a continuous-duty motor run part with the required frequency, tolerances, environmental rating, terminals and installed clearance. Compare voltage last, after you have both capacitance values in view.

## When can two single-run capacitors serve the same circuit?

If you're thinking of fitting two single run capacitors instead of dual, use the layout the unit drawing shows; that is the default. The dual run vs single run capacitor difference is in the wiring: a dual run capacitor joins one end of each section at its internal common terminal. Two single run capacitors give four connection points, one section per can, and a drawing for a split layout has to assign all four, so the compressor and fan paths stay as designed.

Lennox's [CHA16 service literature, sections 10–11 and Table 3](https://device.report/m/9eb0d6ae5a81c99faf44c1a9e5fc743b2a3403b935eebe86f4dbde4bf9e1e47c) documents both factory layouts in one family. Its smaller single-phase units use compressor run capacitor C5 and a separate fan capacitor C1, while the larger single-phase units use the paired sections in dual capacitor C12. One family name covers both, so you need the wiring sheet and parts list for the exact size and electrical version on the service ticket.

If you have an OEM service bulletin or equipment engineering approval for a split layout, it should name both continuous-duty capacitors and say how the shared circuit point is kept. Each single part needs its own voltage, frequency and capacitance rating. A separately supplied fan motor brings its own instructions, and an undefined return point or a reused fan lead changes the circuit the original dual part served.

Two cans also need two places to live in your control box. The approved service arrangement covers the extra bracket, insulation and how both parts are secured, and a split that is electrically correct can still fail on space. Where the unit drawing already gives each motor its own run capacitor, the topology is settled and the parts list supplies the two models.

## What should the replacement record show?

A good record for a dual run capacitor matched replacement carries the complete outdoor-unit identification and both section values together. When another unit from the same family arrives with the same fan value and a different compressor, your service team can see the difference in seconds. The five fields below trace the electrical decision from the unit to the selected part.

| Match field | What the service record should show |
| --- | --- |
| Equipment identity | Complete outdoor-unit model and suffix, applicable wiring drawing, and OEM service part or approved successor |
| Compressor section | Nominal µF, allowed tolerance, and the capacitor terminals assigned to that branch |
| Fan section | Nominal µF, allowed tolerance, fan motor identification where applicable, and its capacitor terminals |
| Voltage and duty | Required AC voltage and approved alternative if used, compatible frequency, and continuous motor-run duty |
| Approved arrangement | The exact dual-run item or the two approved single-run items and their controlling circuit drawing |

Send us the two section values and the terminal drawing, and we will match them against our [CBB65 single and dual configurations](https://www.hanxingcapacitor.com/products/cbb65-air-conditioner-capacitor/). Keep the approved replacement number next to the equipment drawing you used, so the next technician can see why this part was fitted to this unit.

## Frequently Asked Questions

### How do I match a dual run capacitor to both motors?

Use three documents: the complete outdoor-unit model, its wiring diagram and the OEM capacitor specification. From them you need the nominal µF and tolerance for the compressor and the outdoor fan, the allowed VAC and the candidate's terminal layout. If the fan or compressor has been replaced, the approved motor instructions may change the branch value or the service arrangement, so check those before ordering.

### Can a 45/5 dual run capacitor replace a 35/5 part?

No, not when the equipment calls for 35 µF on the compressor. Both labels have a 5 µF fan section, but the 45/5 raises the compressor value by 10 µF. Tolerance applies around the nominal value the OEM specifies for each branch, so it cannot cover that gap. A move to 45/5 needs equipment documentation that approves the change for that motor combination.

### On a dual run capacitor C FAN HERM layout, can I identify common by counting the terminal blades?

No. The C marking and the capacitor's terminal drawing identify common on a conventional dual-run part; blade count only shows how many connectors a group accepts. When the can has rotated in its bracket or the markings are too faded to read, use the exact part's terminal-side view and the equipment schematic to identify both sections before you order.

### Will a 450 VAC dual run capacitor replace a 370 VAC model?

Yes, when the equipment maker allows the higher rating and both sections match the specified capacitance, tolerance and frequency. The replacement must also be rated for continuous motor-run duty and meet the protection, connection and installed-clearance requirements. Where the equipment names a specific service part number, use that part or its listed successor rather than choosing by voltage alone.

### Can two single run capacitors replace one dual run capacitor?

Yes, when the equipment has an approved two-capacitor arrangement and the two parts meet the separate compressor and fan specifications. Each needs its documented capacitance and voltage rating, and the drawing must assign every connection, including the shared point where the original design uses one. Without that approval, fit the listed dual-run replacement instead of improvising a split.

## Sources

- [Daikin: ASX130 service wiring diagram, drawing 0140R00274-B](https://cdn.daikincloud.io/PIM/Assets/Documents/RS6200006r96.pdf#page=128)
- [Lennox: ML14XC1 service literature](https://www.lennox.com/dA/54a433c46e/corp1502b.pdf)
- [HAN XING: CBB65 air conditioner capacitor page](https://www.hanxingcapacitor.com/products/cbb65-air-conditioner-capacitor/)
- [HAN XING: Guide to capacitance and marked voltage](https://www.hanxingcapacitor.com/resources/capacitance-voltage-guide/)
- [device.report: Lennox CHA16 service literature](https://device.report/m/9eb0d6ae5a81c99faf44c1a9e5fc743b2a3403b935eebe86f4dbde4bf9e1e47c)
