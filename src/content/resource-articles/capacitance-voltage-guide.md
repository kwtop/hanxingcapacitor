---
type: "update"
existing_url: "https://www.hanxingcapacitor.com/resources/capacitance-voltage-guide/"
status: "ready-for-human-publishing"
seo_title: "Motor Capacitor Replacement Ratings and Compatibility"
meta_description: "Choose a motor capacitor replacement by matching duty, µF, tolerance and frequency. Compare 370, 440 and 450 VAC, temperature and dual run terminals."
suggested_slug: "capacitance-voltage-guide"
primary_keyword: "motor capacitor replacement ratings"
supporting_keywords: ["motor capacitor tolerance matching", "higher voltage motor capacitor replacement", "motor capacitor 50hz 60hz compatibility", "dual run capacitor replacement matching"]
target_region: "Global"
sources_checked: "2026-12-01"
author: "Frank"
author_role: "Content Researcher"
---

# Motor capacitor replacement ratings and compatibility

## Quick Answer

For motor capacitor replacement ratings, match the specified duty, nominal capacitance or start range, and tolerance first. Match the AC voltage rating or go higher only if the equipment specification allows it. A 440 or 450 VAC run capacitor is then a candidate for a 370 VAC position, provided its frequency, temperature, life class, protection and fitted dimensions also meet the requirements. If the maker specifies a part number, use that part or an authorized substitute. A 50/60 Hz label does not override the motor's capacitance for each frequency, and a dual run replacement must fit both terminal assignments.

## Which capacitor does the motor specify at your frequency?

Your motor's service sheet gives you the required µF value. A capacitor label gives you that part's own rating. The difference is easy to miss on [Bodine's 42R model 0267](https://www.bodine-electric.com/products/ac-motors/42r-series-ac-induction-motor/0267/): the 50 Hz and 60 Hz entries both call for 250 VAC, but the capacitances and part numbers differ, and the 50 Hz entry derates the motor to 1/6 hp.

| Bodine model and supply frequency | Specified run capacitor | Bodine part number |
| --- | --- | --- |
| 0267 at 60 Hz | 45 µF, 250 VAC | 49401145 |
| 0267 at 50 Hz | 40 µF, 250 VAC | 49401147 |
| 0268 at 50 Hz or 60 Hz | 10 µF, 450 VAC | 49401148 |

On the 0267, ordering the 60 Hz capacitor for 50 Hz adds 5 µF to the specified 40 µF, a 12.5% increase in nominal capacitance. Even a 45 µF part rated 50/60 Hz would miss the 50 Hz motor requirement. [Bodine's 0268 specification](https://www.bodine-electric.com/products/ac-motors/42r-series-ac-induction-motor/0268/), by contrast, names one 10 µF part for both supplies. There's no multiplier to apply across the 42R series. If you stock both motors, the part number and frequency row are more reliable pick-list fields than the series name and a voltage.

If the candidate says only 50 Hz, leave it off the 60 Hz buy list until you have the manufacturer's data or written confirmation for that model at the required voltage and duty. A dual-frequency marking settles motor capacitor 50Hz 60Hz compatibility for the part itself, not for the motor's µF. On the 20 µF sample in our [CBB65 product specifications](https://www.hanxingcapacitor.com/products/cbb65-air-conditioner-capacitor/), you can see the 50/60 Hz marking next to the other ratings. It's an example of what to look for, not a recommendation for either Bodine motor.

## Does the capacitor stay in circuit after startup?

If the schematic shows a permanent split capacitor (PSC) motor, the run capacitor stays in the auxiliary winding circuit at operating speed. A switched start capacitor helps the motor accelerate and drops out when the starting mechanism opens. Some motors use both, and the start switch takes out only the starting branch, so in a motor start vs run capacitor replacement you don't swap one type for the other. If you have equal µF readings from the two branches, you still need two parts rated for those different jobs.

For the start position, the longest energized attempt must fit the part's on-time limit at the specified voltage and frequency. The shortest interval between attempts must also meet its rest requirement, and the retry sequence must stay within any limit on repeated starts. One average duty percentage won't show that a single attempt ran too long. If your machine allows warm restarts, your technician needs the timing under those conditions too for motor capacitor duty matching, not just a successful cold start.

If two start capacitors have failed in the same machine, have the technician check the switch or relay before you order a third. Comparing the start capacitor energized time with the equipment's service limits helps identify a late cutout that would put an otherwise correct spare back in the same conditions. A different capacitor rating won't fix a bad relay.

Our [start and run capacitor guide](https://www.hanxingcapacitor.com/resources/start-vs-run-capacitors/) shows the two circuit positions. For the start side, see the scope of [IEC 60252-2](https://webstore.iec.ch/en/publication/1157), which covers specified start capacitor constructions rated up to and including 660 V for asynchronous motors on single-phase mains. The standard's scope doesn't give you the on-time for the part you're buying. For that you need the service sheet and the part's own data.

## How close do the nominal value and tolerance have to be?

For a run position, motor capacitor capacitance selection is simple: buy the specified nominal µF. A different nominal changes current and phase shift in the auxiliary winding and can change torque, motor current and heating. [Bodine's guidance for PSC motors and gearmotors](https://www.bodine-electric.com/faqs/ac-motor-run-capacitors/) recommends retaining the specified capacitance and consulting Bodine before going to a higher voltage rating. If you're considering another nominal, the motor maker or the engineer responsible for the equipment has to clear that change, even if it appears close on paper.

Tolerance is how far a new part is allowed to measure from its own nominal value under the specified test conditions. Our [CBB65 temperature marking guide](https://www.hanxingcapacitor.com/resources/cbb65-capacitor-temperature-ratings/) shows a 20 µF ±5% part. Five percent of 20 µF is 1 µF, giving 19 to 21 µF. At ±10%, the same 20 µF nominal gives 18 to 22 µF. A single reading of 20.2 µF suits either band; ordering the wider tolerance still allows units below 19 or above 21 µF.

If your service specification permits a tighter tolerance at the same nominal, motor capacitor tolerance matching means comparing the two bands under the same test conditions. Near either limit, the tester needs the measurement frequency and temperature specified by the method. Those are not necessarily the supply frequency and operating temperature printed on the can. A reading on a used capacitor helps diagnose its condition, but even a good reading doesn't establish what the manufacturer originally specified.

Some start positions specify a capacitance range rather than a nominal with a percentage. In that case your quote should match the specified range, voltage and starting duty, not a number inferred from the midpoint. If all you have is a worn label or a reading from a failed part, hold the order until you can recover the service value for the fitted motor.

## When is 440 or 450 VAC an acceptable higher rating?

If your service sheet gives 370 VAC as a minimum and permits a higher AC rating, the 370V vs 440V motor capacitor choice is open: either 440 or 450 VAC clears the voltage requirement for a run replacement. The rest of the comparison still has to pass. In a 440V vs 450V motor capacitor comparison at a 450 VAC minimum, the part with only a 440 VAC rating is 10 VAC short; it isn't an alternative. If the bill of materials names a fixed part, a higher voltage motor capacitor replacement still needs the maker's or responsible engineer's approval.

When you compare motor capacitor replacement ratings, take the required VAC from the capacitor entry, not the motor's line voltage. Bodine's 0267, for example, pairs a 115 V motor listing with a 250 VAC run capacitor. The component sits in the winding circuit. Even a lower voltage measured across the capacitor at one operating point would not change the service minimum. Where engineering calls for a measurement, a qualified technician uses the authorized test procedure and reports the conditions along with the reading.

If the equipment calls for an IEC operation class, your supplier has to show you the rated life at 450 VAC, or at the other documented voltage being offered, at the required temperature. A class given for cooler or lower-voltage operation isn't enough. The safety or failure-protection class is a different field. We show how to read the two markings in our [IEC 60252-1 classes guide](https://www.hanxingcapacitor.com/resources/iec-60252-1-capacitor-safety-classes/). A short factory dielectric test at a higher voltage is not a rating for continuous service.

[IEC 60252-1](https://webstore.iec.ch/en/publication/1154) covers specified motor capacitor constructions rated up to and including 660 V. Its scope includes asynchronous motors supplied from a single-phase system up to 100 Hz and capacitors for supplying three-phase asynchronous motors from a single-phase system. The IEC warns that operating above rated voltage reduces life expectancy. The standard's scope doesn't assign a life class or prove certification for the part in your quote.

The installed drawing is the last check on a higher-voltage candidate. You need the height with the connector seated, the bracket's permitted grip area and any clearance the drawing specifies for a protective device. We publish case and connection options for CBB65, but a case size from that family page isn't a fit check. If the new connector fouls the cover or the bracket blocks the protective feature, look for a different drawing before buying the quantity.

## Which installed temperature should you compare?

Compare the temperature at the point specified for the component and the equipment, not whatever reading is easiest to take. The air at the capacitor position in a closed enclosure might be hotter than the air in the room. The case beside a compressor or motor housing can also differ from the air around it. If the candidate datasheet and the equipment procedure use different reference points, get the temperature basis resolved before you compare the motor capacitor replacement temperature rating with the equipment's number.

A qualified technician logs where the sensor was, the cover configuration, supply, load and where the machine was in its cycle. A continuous run calls for the specified stabilized condition; a cycling unit calls for the conditions and interval in its test procedure. A reading with the cover off doesn't tell you that the part will stay within its rating with the cover shut. The changed airflow alone could make a marginal location look cooler than it is in service.

In our [CBB65 climatic category guide](https://www.hanxingcapacitor.com/resources/cbb65-capacitor-temperature-ratings/), a 40/85/21 code denotes a lower category temperature of −40 °C, an upper category temperature of +85 °C and a 21-day damp-heat test category. A 40/70/21 part has an upper category temperature of +70 °C, a difference of 15 °C. The last number is not a warehouse storage allowance or a service-life claim; storage limits and any voltage or life derating come from the manufacturer's documents.

If the equipment calls for a +85 °C category, hold a +70 °C part even if a single field reading looks cool enough. A change requires the responsible engineer to substantiate the revised requirement across the specified operating conditions. The person signing off also needs to see any limits on voltage, temperature and life together, especially if the only available test was run at light load.

## Which two terminal pairs have to agree on a dual run part?

For the conventional C, HERM and FAN markings, the compressor section is between C and HERM and the fan section is between C and FAN. C is common to the two sections; the equipment drawing shows where it connects in the unit. If the new kit has different markings, you need its diagram beside the unit drawing before anyone connects it.

Our [single and dual run guide](https://www.hanxingcapacitor.com/resources/single-vs-dual-run-capacitors/) shows a 50+5 µF, 450 VAC, ±5% CBB65 sample. If the equipment calls for 50 µF on the compressor and 5 µF on the fan at ±5%, the numerical bands are 47.5 to 52.5 µF and 4.75 to 5.25 µF, respectively. For dual run capacitor replacement matching, you need results for both terminal pairs. Adding the two values to get 55 µF loses the assignment that determines which winding gets which capacitance.

The same guide compares 35+5 and 45+5 µF combinations. Both fan sections are 5 µF; the compressor sections differ by 10 µF. Your receiving inspection should reject that mismatch even if the lugs look right and the fan section measures in range. A qualified technician checking a fitted part follows the equipment's isolation and discharge procedure, verifies a safe condition before contact and measures the identified sections individually using the specified method. A satisfactory reading doesn't validate a different dual run capacitor replacement terminal mapping.

## How do you sign off motor capacitor replacement ratings?

If you have a current service part number for the fitted motor, order to that number and drawing. For an alternate, your reviewer needs to see the original motor capacitor replacement specification and the candidate side by side. If, for instance, a quotation shows 450 VAC but leaves the life class and temperature basis blank, that line isn't ready to convert to a purchase order.

| What to compare | What to have before sign-off |
| --- | --- |
| Circuit position and duty | Use the service drawing and the part's duty rating. For a switched start branch, include the limits for on-time, rest and retries. |
| Nominal value and tolerance | Match the specified µF or start range and acceptance method. For a dual run part, enter each value against its terminal pair. |
| VAC and frequency | Match the motor's 50 Hz or 60 Hz entry and verify the capacitor's frequency rating. Document any permission to go above the specified VAC. |
| Installed temperature and life | Compare the required temperature point and operating conditions with the candidate's rated life and protection where specified. |
| Physical connection | Verify the drawing revision, mount, fitted envelope and lead or terminal arrangement. |

If the original number is obsolete, start with the OEM's successor for the exact equipment and fitted motor. Our [motor capacitor label guide](https://www.hanxingcapacitor.com/resources/read-motor-capacitor-label/) shows which markings to collect. If you need us to quote a candidate instead, send the motor capacitor replacement ratings from your service sheet and the current installation drawing through our [inquiry guide](https://www.hanxingcapacitor.com/buying-guide/). We can then discuss the electrical rating and case or connection together; the equipment approval stays with the responsible reviewer.

## Frequently Asked Questions

### Can I use a 450 VAC run capacitor in a 370 VAC position?

Yes, if the equipment maker or responsible engineer allows a higher rating and the candidate also meets the rest of the run specification. The nominal capacitance, tolerance, frequency, temperature, life and protection requirements still apply. You also need room for the mounted part and its seated connectors. A 440 VAC part goes through the same checks; neither voltage is blanket permission to replace a fixed OEM part number.

### Can I use a larger µF if it falls within the old tolerance band?

No, not without approval for the different nominal value. A tolerance band describes how far production units may vary from the specified nominal, not what nominal you are free to order. You also need the band on the candidate datasheet. A sample that lands in the overlap doesn't establish that the proposed part will meet the motor's tolerance across production.

### Is a part rated 50 Hz suitable for 60 Hz service?

No, not on the strength of a 50 Hz label alone. The capacitor maker must document 60 Hz suitability at the required voltage and duty, and the motor maker's 60 Hz capacitance still applies. Bodine's 0267 calls for 45 µF at 60 Hz and 40 µF at 50 Hz, both at 250 VAC. A dual-frequency label on the 40 µF component wouldn't make it the 60 Hz replacement.

### Can a start capacitor replace a run capacitor with the same µF?

No. A start-only capacitor is rated for intermittent starting duty, not for a branch that stays energized while the motor runs. In equipment with both types, the service diagram identifies the switched branch and the part that remains in circuit. Your technician should also check the start device if the switched part stays energized beyond its permitted time, including after a restart.

### Where do I check the temperature for the replacement?

At the point defined by the equipment test procedure and the capacitor's rating. That might be the can surface or the nearby air at a defined location, with the covers, load and duty set as the procedure describes. Room temperature alone isn't a substitute for an installed reading. If the two documents specify different points, the technician or engineer needs to reconcile them before accepting the part.

## Sources

- [Bodine Electric: 42R series AC induction motor, model 0267](https://www.bodine-electric.com/products/ac-motors/42r-series-ac-induction-motor/0267/)
- [Bodine Electric: 42R series AC induction motor, model 0268](https://www.bodine-electric.com/products/ac-motors/42r-series-ac-induction-motor/0268/)
- [IEC: IEC 60252-2 AC motor capacitors, motor start capacitors](https://webstore.iec.ch/en/publication/1157)
- [Bodine Electric: AC motor run capacitors FAQ](https://www.bodine-electric.com/faqs/ac-motor-run-capacitors/)
- [IEC: IEC 60252-1 AC motor capacitors, general](https://webstore.iec.ch/en/publication/1154)
- [Hanxing: CBB65 air conditioner capacitor](https://www.hanxingcapacitor.com/products/cbb65-air-conditioner-capacitor/)
- [Hanxing: Start vs run capacitors](https://www.hanxingcapacitor.com/resources/start-vs-run-capacitors/)
- [Hanxing: CBB65 capacitor temperature ratings](https://www.hanxingcapacitor.com/resources/cbb65-capacitor-temperature-ratings/)
- [Hanxing: IEC 60252-1 capacitor safety classes](https://www.hanxingcapacitor.com/resources/iec-60252-1-capacitor-safety-classes/)
- [Hanxing: Single vs dual run capacitors](https://www.hanxingcapacitor.com/resources/single-vs-dual-run-capacitors/)
- [Hanxing: How to read a motor capacitor label](https://www.hanxingcapacitor.com/resources/read-motor-capacitor-label/)
- [Hanxing: Motor capacitor buying guide](https://www.hanxingcapacitor.com/buying-guide/)
