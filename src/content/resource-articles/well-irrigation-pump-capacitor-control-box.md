---
type: "update"
existing_url: "https://www.hanxingcapacitor.com/resources/well-irrigation-pump-capacitor-control-box/"
status: "ready-for-human-publishing"
seo_title: "Well Pump Capacitors by Control Box Model and Relay"
meta_description: "Match well pump capacitors to the motor, control box, date code and relay. Check start and run ratings, restart limits, and when to replace the whole box."
suggested_slug: "well-irrigation-pump-capacitor-control-box"
primary_keyword: "well pump capacitors"
supporting_keywords: ["well pump control box capacitor replacement", "well pump start capacitor relay compatibility", "well pump run capacitor", "irrigation pump control box capacitor"]
target_region: "Global"
sources_checked: "2026-12-01"
author: "Frank"
author_role: "Content Researcher"
---

# How to match well pump capacitors to the control box

## Quick Answer

Match well pump capacitors to the part numbers listed for the fitted control box, not to the horsepower or the supply voltage. On a three-wire submersible motor, the box model, date code and wiring diagram give you the start capacitor, any run capacitor and the relay as one set; keep each part's µF, AC voltage and duty. A two-wire motor with internal starting controls follows the motor's own service instructions instead. If the relay, overload or enclosure has failed, look for the manufacturer's service assembly before you buy a capacitor. Have a qualified technician isolate and lock out the supply before opening the box, then discharge the capacitors as directed by the manufacturer and verify zero voltage before handling them.

## Which motor and box are in service?

Start with two nameplates. From the motor you need the model, voltage, phase, frequency and lead configuration; from the control box, the full item number and date code. If only the pump-end number is readable, use it to find the original assembly, then check the service history for a later motor or box swap. With both plates on one record, your parts desk can check the electrical load and the starting and protection arrangement together, and the same plates, with the capacitor labels and box diagram, are what we ask for with a pump enquiry.

The date code, the well pump capacitor wiring diagram and the capacitor labels all sit inside the box, so you need safe access before any reading. Switch off the pump circuit at its disconnect and lock it off. Then discharge both capacitors the way the box or capacitor maker specifies, and confirm zero volts across each pair of terminals with a meter rated for the circuit. A capacitor can hold its charge after the breaker opens, and where a bleed resistor is fitted you still confirm zero volts rather than trust it.

A factory listing can tie both references to one pump. Franklin's [10JRD05S4-3W230 well pump listing](https://www.franklinwater.com/products/submersible-well-pumps/residential-duty-submersible-well-pumps/3200-series-4-inch-submersible-well-pumps/j-class-3200-series-submersible-well-pump/j-class-3200-3-wire-stainless-steel-sku-collection/96331035/) connects its half-horsepower 230 V, 60 Hz pump to the 2145059004 GS motor and the 2801054915 control box, with a separate pump-end number, 96341000. If you hold that complete pump item number, you can trace the documented box model before you check the plates for field replacements.

Wire count decides the service path. Franklin's [2022 60 Hz AIM manual](https://geotemp.geotechenv.com/Manuals/Franklin_AIM/Electric_Submersible_Motors_AIM.pdf) describes three-wire single-phase motors that need an external control box, and two-wire motors in its covered range that carry their starting arrangement inside the motor. Both counts refer to power leads; the equipment ground is a separate conductor. On a two-wire motor the surface equipment may only switch power, and you will find no submersible motor control box capacitor to look up.

The box family name narrows the search without finishing it. Franklin's [control-box catalog](https://www.franklinwater.com/products/submersible-motors-and-control-boxes/submersible-motor-control-boxes/motor-control-boxes/) puts half-horsepower 230 V boxes in two families, Quick Disconnect (QD) and Capacitor Run Control (CRC), and only the CRC adds a run capacitor. The same catalog lists a 115 V QD item separately, so "half-horsepower QD" on a work order still leaves you without the supply and the parts.

Pumps and boxes age at different rates. If your box was replaced at some point, the parts lookup starts from that box's own date code and diagram, while the motor identification stays with the original application. That is where a parts engineer catches a box that was never a listed pairing for the motor, before anyone orders a capacitor. Franklin's [AIM resource library](https://www.franklinwater.com/resources/franklin-aim/) keeps the 50 Hz and 60 Hz manuals apart, and a 50 Hz box is a different lookup.

## What do Franklin's capacitor and relay rows say?

Table 50 of the [Franklin 2022 AIM manual](https://geotemp.geotechenv.com/Manuals/Franklin_AIM/Electric_Submersible_Motors_AIM.pdf#page=58) lists two half-horsepower, 230 V control boxes. Both use a 220 V start capacitor, yet the well pump capacitor microfarad rating and the relay differ by box.

| 60 Hz control box | Documented start capacitor | Documented run capacitor | Documented QD relay |
| --- | --- | --- | --- |
| 2801054915, 230 VAC QD | 275 464 105, 59–71 µF, 220 V | Start-only arrangement | 223 415 902 |
| 2824055015, 230 VAC CRC | 275 464 126, 43–53 µF, 220 V | 156 362 101, 15 µF, 370 V | 223 415 912 |

The two start ranges do not overlap. The QD range begins at 59 µF and the CRC range ends at 53 µF, a 6 µF gap between boxes with the same supply voltage and horsepower. Each box also has its own relay reference. So for a well pump control box capacitor replacement, your default is the exact OEM row for that box, or a supersession Franklin has confirmed, fitted with the motor and switching arrangement the row describes.

One part number can also cover two builds. Franklin's [2823008110 catalog entry](https://www.franklinwater.com/products/submersible-motors-and-control-boxes/submersible-motor-control-boxes/motor-control-boxes/standard-control-boxes-sku-collection/2823008110/) lists standard control box 2823008110 for 230 VAC, 60 Hz, 1 to 1.5 hp motors, while [Table 51 of the 2022 AIM](https://geotemp.geotechenv.com/Manuals/Franklin_AIM/Electric_Submersible_Motors_AIM.pdf#page=59) shows two builds under that number with different run capacitances and different start capacitor references.

| 2823008110 build in the 2022 AIM service table | Start component | Run component | Voltage relay |
| --- | --- | --- | --- |
| 10 µF run configuration | 275 464 113, 105–126 µF, 220 V | 155 328 102, 10 µF, 370 V | 155 031 102 |
| 15 µF run configuration | 275 464 137, 105–126 µF, 220 V | 155 328 101, 15 µF, 370 V | 155 031 102 |

The [June 2026 Franklin AIM manual](https://fele.widen.net/content/mrbmponfcz/pdf/M1311_60Hz_AIM_Manual.pdf#page=35) still shows both run values, but prints start part 275 464 113 in both rows. That difference between editions is not a supersession notice. Franklin still dates the 15 µF build with both overloads to code 11C19 (March 2011) and newer. The archived [2823008110 wiring diagrams](https://geotemp.geotechenv.com/Manuals/Franklin_AIM/Electric_Submersible_Motors_AIM.pdf#page=62) put 11C19 in both captions. If that's the code on your box, have Franklin confirm the service part against the installed wiring and overloads before you order.

Both 2823008110 builds specify 105–126 µF at 220 V for starting. A well pump run capacitor in those rows is rated 370 V, at 10 or 15 µF depending on the build. Any substitute we quote or you approve has to meet the start band or the run nominal and tolerance, the AC voltage, the frequency and the switched or continuous duty for that position.

We build well pump capacitors in two series, as our [water pump applications page](https://www.hanxingcapacitor.com/applications/pumps-and-water-systems/) shows: CBB60 film capacitors for run duty across 2–100 µF and 110–450 VAC, and CD60 electrolytic capacitors for switched start duty across 20–1500 µF and 110–330 VAC. Both Franklin run values and the 105–126 µF, 220 V start band fall inside those ranges. That is a catalog fact only. Your approval of a given model for a Franklin box comes from the box maker's parts information or your own engineering sign-off on that exact model.

## How does the starting device take the capacitor out of circuit?

The box diagram answers the well pump start vs run capacitor question for your fitted motor. A start capacitor works through a starting device that opens its branch as the motor comes up to speed; a run capacitor, where fitted, stays in its winding circuit after cutout. That is the difference between the two Table 50 rows: the QD lists only a start position, while the CRC lists both.

Franklin's AIM separates its solid-state QD relay from a potential relay. In the QD, a reed switch and triac respond to the way the winding currents change as the motor accelerates. In a potential-relay circuit, the rising voltage across the start winding pulls in the relay and opens the starting contacts. The two designs carry different part references and different circuit drawings, so a relay from one tells you nothing about the other.

Your service record should carry the relay number next to the capacitor, because well pump start capacitor relay compatibility is part of the match. A different start capacitance or relay changes what the starting circuit sees before cutout, which is why an approved pairing is written for a specific motor and box. Where the box uses a specified overload or discharge arrangement as part of the service component, review it with the capacitor. A motor that runs after the repair shows only that one start succeeded.

Potential relays come in voltage variants. Table 52B of the AIM gives 155 031 102 with kit 305 213 902 for the 230 V standard-duty relay, and 155 031 103 with kit 305 213 903 for the 208 V standard-duty relay. Your existing part number and the box configuration decide the row; two relay bodies that look alike do not.

Cutout is checked on a live circuit, so it is a job for a qualified technician working to the equipment maker's test procedure, with the box isolated and both capacitors discharged before any test lead goes on or comes off. What you want back is the measured cutout time and the test conditions on the fitted motor and box. If the start branch stays energized, look at the starting device, the voltage during acceleration and whether the pump reached speed. A new start capacitor left in circuit fails the same way as the old one.

We read the duty from the circuit position first and compare ratings second. If your box has both positions, you get two quote lines, a CBB60 candidate for the run position and a CD60 candidate for the start position, and each line stands only where the OEM component specification permits that match.

## How many starts can the motor and start capacitor take?

For the motor, Franklin gives a daily figure. Table 3 of the [2022 60 Hz AIM](https://geotemp.geotechenv.com/Manuals/Franklin_AIM/Electric_Submersible_Motors_AIM.pdf#page=4) allows a maximum of 300 starts per 24 hours for its covered encapsulated single-phase submersible motors up to 0.75 hp, and 100 for the 1 through 5.5 hp group. The same section calls for at least one minute of running to dissipate starting heat. Those limits apply to the covered motor; for the start capacitor you work from the capacitor's own data.

The capacitor's clock runs only while its branch is connected. Energized time runs from branch connection to cutout or interruption, rest runs from there to the next connection, and a model can also state its own limit on well pump capacitor starts per hour. A pressure controller's run-time log shows how long the motor stayed on, not when the start branch dropped out, so the well pump capacitor relay cutout time has to come from the technician's start-branch reading.

A daily count can hide your worst gap. Irrigation zone changes, pressure controls and retries after a power loss can bunch several starts into a few minutes. The start history you need records the longest energized interval and the shortest off interval across normal and restart sequences, with supply, load and frequency noted. A count well inside the 24-hour motor limit can still contain a sequence the starting device or capacitor cannot take.

Reset times are product-specific. For its covered two-wire BIAC motors, Franklin describes a reset of approximately five seconds after stopping and explains what can happen if the motor is called again before reset. That figure describes those internal starting controls only. On a three-wire motor with an external QD or potential-relay box, you take the switching conditions from the motor and box documentation and the rest requirement from the capacitor specification.

A duty-cycle percentage on its own can mislead you. Our [CD60 start capacitor duty guide](https://www.hanxingcapacitor.com/resources/cd60-start-capacitor-duty-cycle/) works the arithmetic: 2 seconds on and 118 seconds off is a 1.67% duty cycle, and so is 3 seconds on and 177 seconds off, yet the second pattern keeps the capacitor in circuit 50% longer on every start. That is why we ask for the maximum on-time and the minimum rest as two separate numbers, and why the well pump start capacitor duty rating of the selected model, under its declared conditions, sets the limit. A date-stamped controller history plus the technician's cutout reading lets your electrical reviewer check a proposed replacement against them.

## Should you replace the capacitor or the whole control box?

In the well pump capacitor vs control box replacement decision, you can replace only the capacitor or its kit when three things are true: the technician has identified the capacitor as the failed part, the relay and protection test good, and the equipment maker lists a service component for that box. A hum, a trip or a failure to build pressure is a symptom, not a diagnosis. Without proof that the matched relay opens and the protection works, a capacitor-only repair is a guess.

The number on the capacitor and the service item are often different numbers, which is the usual catch in well pump capacitor part number matching. Table 50A of the 2022 AIM pairs the 230 V QD start capacitor 275 464 105 with service kit 305 207 905, the CRC start capacitor 275 464 126 with kit 305 207 926, and the CRC run capacitor 156 362 101 with kit 305 203 907. You use the number on the can to find the row, then order the kit or the supersession Franklin confirms.

If the fault reaches the controls, your answer changes. A relay that will not open, damaged overloads or a damaged enclosure can make the approved box or an OEM service assembly the right repair. Franklin's catalog notes that removing the QD lid disconnects the control components, and the service parts information shows whether a cover assembly or another item covers the fault and whether the base can stay.

A complete box still has to match your motor. It needs the same start system, overload protection and supply, plus any control interface the installation uses. While the technician settles an uncertain cutout or an 11C19 boundary question, leave the capacitor-only decision open. When an irrigation pump has to be back on line before a watering window, a day spent confirming that the irrigation pump control box capacitor really is the failed part costs you less than a replacement that leaves the real fault in place.

Before the old part comes out, the same rule applies as for reading the labels: isolate, discharge, confirm zero volts. Then send your parts outlet one record that puts the diagnosed fault next to the exact service reference and the inspected motor and box, so it can quote a capacitor, a kit or the complete box from the same facts.

| Service match to keep | What proves it |
| --- | --- |
| Safe access | Disconnect locked off, both capacitors discharged by the maker's method, zero volts confirmed before any reading, test or removal |
| Fitted motor and box | Motor model, lead configuration, supply, phase and Hz, plus box item, date code and the diagram for that build |
| Capacitor circuit | Named start or run position, specified µF band or nominal and tolerance, component VAC and duty |
| Starting and protection items | Relay or starting-device reference, specified overloads, and any kit reference |
| Starting conditions | Longest branch energization, shortest rest and close restart pattern with motor operating conditions |
| Repair scope | Fault diagnosis and the OEM component, kit or assembly path for the exact installed combination |

Once the motor, box and parts are on one record, send it to us with the capacitor labels and we will propose a CBB60 or CD60 model for each position for your component review. At a date-code transition, or where an older part has been superseded, Franklin's identification of the service item decides what goes on the order.

## Frequently Asked Questions

### Does the run capacitor value change on Franklin box 2823008110?

Yes. Franklin's 2823008110 control box has 10 µF and 15 µF run-capacitor builds in the 2022 60 Hz AIM manual, both rated 370 V. The 15 µF build starts at date code 11C19 (March 2011), and that code appears in both wiring captions. If your box carries 11C19, send Franklin the installed wiring and overload arrangement and get the service part confirmed before you order, as listed in [Table 51](https://geotemp.geotechenv.com/Manuals/Franklin_AIM/Electric_Submersible_Motors_AIM.pdf#page=59).

### When does an irrigation pump need a complete control box?

Only when the diagnosed fault is in the switching, overload or enclosure parts and the manufacturer's repair path is the box or a service assembly. An isolated capacitor failure, with the relay and protection testing good, is fixed with the listed capacitor or service kit. Either way, a replacement box has to be an approved pairing for the fitted motor and its supply, so check the motor plate before you order.

### Can two 230 V well pump boxes use different start relays?

Yes. Franklin's 230 V, 60 Hz half-horsepower QD box 2801054915 uses relay 223 415 902, while CRC box 2824055015 uses 223 415 912, and their start capacitors differ too. The CRC design also adds a separate run capacitor. Any substitute needs a service part reference or an approval for the exact box, motor and switching arrangement, because the supply voltage on the plate does not settle the match.

### Does every well pump control box have a run capacitor?

No. The box parts list and wiring diagram show which positions are fitted. In Franklin's half-horsepower 230 V table, QD box 2801054915 has only the switched start position, while CRC box 2824055015 adds a 15 µF, 370 V run capacitor that stays in circuit during normal running. When a box has two capacitors, both ratings and both part numbers go on your service record.

### Is the daily start limit enough to choose a start capacitor?

No. Franklin's 300 or 100 starts per 24 hours is a motor limit. The start capacitor also has to survive the longest time its branch is energized, the shortest rest and the closest sequence of starts at the stated conditions. A controller can stack several quick retries well inside the daily limit. The fitted switching device decides when the capacitor drops out, and the capacitor model's data sets its own limits.

### Do I match the capacitor voltage to the 230 V box plate?

No. Use the well pump capacitor voltage rating listed for its circuit position. In Franklin's 230 V control-box examples, the start capacitors are rated 220 V and the CRC run capacitor 370 V. The box plate identifies the supply for that motor arrangement, while the parts list gives each component's VAC, capacitance range or nominal value and duty. A substitute should never be rated below the listed component voltage.

## Sources

- [Franklin Electric: J-Class 3200 3-wire pump 10JRD05S4-3W230](https://www.franklinwater.com/products/submersible-well-pumps/residential-duty-submersible-well-pumps/3200-series-4-inch-submersible-well-pumps/j-class-3200-series-submersible-well-pump/j-class-3200-3-wire-stainless-steel-sku-collection/96331035/)
- [Franklin Electric: 2022 60 Hz AIM manual](https://geotemp.geotechenv.com/Manuals/Franklin_AIM/Electric_Submersible_Motors_AIM.pdf)
- [Franklin Electric: Submersible motor control boxes](https://www.franklinwater.com/products/submersible-motors-and-control-boxes/submersible-motor-control-boxes/motor-control-boxes/)
- [Franklin Electric: AIM resource library](https://www.franklinwater.com/resources/franklin-aim/)
- [Franklin Electric: 2022 60 Hz AIM manual, Tables 50 and 50A](https://geotemp.geotechenv.com/Manuals/Franklin_AIM/Electric_Submersible_Motors_AIM.pdf#page=58)
- [Franklin Electric: 2823008110 standard control box](https://www.franklinwater.com/products/submersible-motors-and-control-boxes/submersible-motor-control-boxes/motor-control-boxes/standard-control-boxes-sku-collection/2823008110/)
- [Franklin Electric: 2022 60 Hz AIM manual, Table 51](https://geotemp.geotechenv.com/Manuals/Franklin_AIM/Electric_Submersible_Motors_AIM.pdf#page=59)
- [Franklin Electric: June 2026 60 Hz AIM manual](https://fele.widen.net/content/mrbmponfcz/pdf/M1311_60Hz_AIM_Manual.pdf#page=35)
- [Franklin Electric: 2022 60 Hz AIM manual, 2823008110 wiring diagrams](https://geotemp.geotechenv.com/Manuals/Franklin_AIM/Electric_Submersible_Motors_AIM.pdf#page=62)
- [Franklin Electric: 2022 60 Hz AIM manual, Table 3](https://geotemp.geotechenv.com/Manuals/Franklin_AIM/Electric_Submersible_Motors_AIM.pdf#page=4)
- [Hanxing: Pumps and water systems](https://www.hanxingcapacitor.com/applications/pumps-and-water-systems/)
- [Hanxing: CD60 start capacitor duty cycle](https://www.hanxingcapacitor.com/resources/cd60-start-capacitor-duty-cycle/)
