---
type: "new"
existing_url: ""
status: "ready-for-human-publishing"
seo_title: "Motor Start Capacitor Ratings and Restart Qualification"
meta_description: "A restart log shows how long the motor start capacitor stays connected and how much time it has to cool between attempts. Both affect the duty cycle."
suggested_slug: "motor-start-capacitor-duty-switching-qualification"
primary_keyword: "motor start capacitor"
supporting_keywords: ["single-phase motor start capacitor", "start capacitor duty cycle calculation", "start capacitor relay compatibility", "motor start capacitor rapid restart suitability"]
target_region: "Global"
sources_checked: "2026-12-01"
author: "Frank"
author_role: "Content Researcher"
---

# How to qualify a motor start capacitor and its controls

## Quick Answer

A motor start capacitor qualifies when its capacitance range, AC voltage, frequency and intermittent-duty limits cover the motor's starting circuit, and the relay or switch removes it before those limits are reached. For a replacement, keep the µF range, the capacitor voltage rating and the relay listed for that exact motor or compressor. Rapid restarts are the common exception: a low average duty can still hide starts that come too close together, so check the longest on-time, the shortest start-to-start gap and the discharge path. Our CD60 is an AC electrolytic start capacitor for switched duty only.

## Why does this motor need start assist?

Starting torque comes from your motor's design, not from the capacitor alone. A single-phase motor start capacitor sits in the auxiliary winding branch during acceleration and gives that winding the phase shift and current the motor maker designed for. Supply, load and the switching device shape the same few seconds, so when your motor starts slowly there are several causes to rule out before you change the µF.

Bodine's [discussion of capacitor motors](https://www.bodine-electric.com/blog/hotrodding-capacitor-motors/) puts numbers on the tradeoff for a typical 1/15 hp capacitor-start motor. Doubling the rated capacitance gives about 50% more starting torque, while the starting current nearly doubles. That extra current goes through the start winding and the switch contacts. The figures describe that motor; your own torque requirement and circuit limits still come from your motor's data.

The wiring diagram shows which branch a part serves. A start capacitor is switched out once the motor accelerates, while a run capacitor stays in circuit and carries its own continuous rating. The [Copeland scroll start-assist note](https://media.copeland.com/82411071-3d39-4707-b115-b16b010ac753/C071001_0103_1117_E_SinglePhaseScroll_StartAssistComponents.pdf.pdf) shows the split on one compressor: the ZS13KAE-PFJ takes a 330 V start capacitor in its start kit and a separate 35 µF, 370 V run capacitor, part 8565209. Our [start and run capacitor guide](https://www.hanxingcapacitor.com/resources/start-vs-run-capacitors/) explains the two positions, and we quote them on separate lines.

Motor and controls come as a pair. For a compressor, your engineering file should name the model with its suffix, the approved start kit and the wiring diagram. For a well pump with a separate control box, the box revision is part of the requirement, because one pump family can use a different relay and capacitor on a different box revision.

Load and supply belong in the same review of your motor. Copeland's note explains that a weak supply sags under starting current, which cuts starting torque and lengthens the start; in a building it can dim the lights for 300 to 400 milliseconds. Its scrolls normally start without any start components, and the listed kits exist to shorten the start on weak supplies or where the system needs high starting torque. Measure the supply during the start before you order a bigger capacitor, because a sagging supply or a stiff pump stretches the on-time of whatever part you fit.

## Which capacitance, AC voltage and frequency apply?

Capacitance comes either as a range or as a nominal value with a tolerance. A motor start capacitor microfarad range gives both limits directly. A nominal value with a motor start capacitor capacitance tolerance needs converting, and our [CD60 replacement guide](https://www.hanxingcapacitor.com/resources/cd60-capacitor-replacement-specifications/) works the numbers: 500 µF at ±5% is 475–525 µF, while the same 500 µF at ±10% is 450–550 µF. We list the CD60 series at ±10% (K) or ±20% (M), so put the narrower band on the order when the motor needs it, and never apply a tolerance on top of a range the drawing already states.

The [Copeland scroll start-assist table](https://media.copeland.com/82411071-3d39-4707-b115-b16b010ac753/C071001_0103_1117_E_SinglePhaseScroll_StartAssistComponents.pdf.pdf) shows why the range and the relay travel together. Both rows list 330 V for the start capacitor, yet the µF range, the capacitor part and the relay all differ.

| Published compressor | Start capacitor range, rated voltage and part | Potential relay and listed pickup / dropout voltage |
| --- | --- | --- |
| ZS13KAE-PFJ | 88–106 µF, 330 V, 8562346 | 8556610, 190–200 V pickup / 40–105 V dropout |
| ZH13KVE-PFJ | 175–216 µF, 330 V, 8562664 | 8556665, 170–180 V pickup / 40–96 V dropout |

You check the capacitor and the relay against different numbers. The 330 V is the capacitor's AC rating in its start branch; the pickup and dropout voltages describe when the relay opens and recloses. The supply tag only tells you which equipment version you have. Any substitute you approve has to cover the same capacitance interval, duty and controls as the listed pair.

A capacitor part number can be shared even when the relay is not. The same Copeland table pairs capacitor 8562346 with relay 8556665 across the group ending at ZR48K3E-PFJ, while the ZS13KAE-PFJ row pairs it with relay 8556610. When you recover the parts for your equipment, keep the compressor suffix and the relay number with the capacitor number. The capacitor number alone gives you half the match.

The voltage default is simple: use the motor start capacitor voltage rating the motor or compressor maker lists for that position, then check the model's motor start capacitor intermittent duty rating, which is its working rating at the stated duty. A 50/60 Hz marking means the part is rated at either frequency under its documented conditions, and your drawing still decides which winding and start kit go with each supply version. A separately stated surge rating has its own conditions and never replaces the working rating.

## What must the relay or switch do next?

In a potential-relay circuit like the one in the [Copeland start-assist diagram](https://media.copeland.com/82411071-3d39-4707-b115-b16b010ac753/C071001_0103_1117_E_SinglePhaseScroll_StartAssistComponents.pdf.pdf#page=2), normally closed contacts put the start capacitor in series with the start winding when the motor is energized. The relay senses the voltage developing across the start winding (C–S), then picks up and opens as the motor approaches running speed. After shutdown that voltage falls, the relay drops out, and its contacts reclose for the next start.

Both transitions can go wrong. If the relay opens too early, torque falls away before the motor is up to speed and the motor stalls or retries. If it opens late or its contacts stick, the capacitor stays energized past the few seconds it is built for. That is why start capacitor relay compatibility rests on the actual relay part number in your controls file, with its pickup and dropout data, not just "potential relay".

You need three timestamps to separate the events: when the controller commanded power, when the motor reached speed and when the capacitor branch dropped out. If your supply is allowed to vary, capture a start at the lowest permitted voltage and the heaviest load, since that gives the slowest start and the latest opening. The pickup figure in the relay table is a voltage band. Only the trace shows how many seconds your assembly takes to reach it.

A centrifugal switch opens on motor speed instead. The motor maker's drawing sets its opening and reset speeds, while a potential relay works on developed voltage and its own coil rating. A capacitor qualified with one arrangement has been shown to work with that arrangement only, so start capacitor centrifugal switch compatibility needs its own review with the same motor, load and capacitor.

Other start devices bring their own timing. Copeland's note lists a 25-ohm PTC, part 8400057, wired in parallel with the run capacitor for milder voltage drops, and allows the specified start capacitor in series with the PTC if the compressor still fails to start. A PTC still hot from the last attempt behaves differently, so a quick restart depends on the device cooling as well as on the capacitor's rest limit. The exact kit drawing shows which device is in circuit.

Stored charge is the last condition, and it is a safety condition too. Copeland's [AE10-1272 start-component bulletin](https://webapps.copeland.com/online-product-information/Publication/LaunchPDF?Index=AEB&PDF=1272) says its standard start capacitors come with bleed resistors soldered across the terminals; without them, a capacitor still holding charge discharges through the relay contacts on a short cycle and causes sticking contacts or erratic relay operation. Where you have to fit a start capacitor without a soldered-on motor start capacitor bleed resistor, the bulletin calls for a 15,000–18,000 ohm, 2 watt resistor across its terminals, kept clear of the case. The same bulletin tells service staff to disconnect and lock out power and to discharge capacitors for a minimum of two minutes before removing the terminal cover. Those are Copeland service rules for its compressors, not CD60 catalog figures, and your equipment drawing sets the discharge arrangement for your assembly.

## What does the restart log reveal?

The start command is only one event. To judge capacitor duty you need the moment the start branch energizes and the moment the switching device removes it. A fault flag or contactor signal can land at a different time, so your log should state which signal marks the electrical interval. Failed and interrupted starts count, because each one energizes the capacitor without bringing the motor to speed.

Our [CD60 duty-cycle guide](https://www.hanxingcapacitor.com/resources/cd60-start-capacitor-duty-cycle/) does the start capacitor duty cycle calculation as energized time divided by the complete start-to-start cycle, and keeps the maximum on-time as a separate limit. Its worked example shows why a percentage alone misleads. Two seconds on and 118 seconds off gives 1.67% with 30 evenly spaced starts per hour; 3 seconds on and 177 seconds off also gives 1.67%, but with only 20 starts per hour. A model can also limit rest from de-energization to the next start, start-to-start spacing or starts within a window, and each comparison has to use the datasheet's own timing reference.

**Example (assumed limits, not a CD60 rating):** the candidate allows up to 2.8 seconds energized per attempt and at least 120 seconds between the starts of successive energizations, at its rated working voltage and frequency. The 600-second log shows three attempts.

| Attempt | Branch energized, seconds from the start of the log | Time energized | Rest before the next attempt |
| --- | --- | --- | --- |
| 1 | 0.0–1.8 s | 1.8 s | 48.2 s |
| 2 | 50.0–51.9 s | 1.9 s | 153.1 s |
| 3 | 205.0–207.5 s | 2.5 s | No further attempt in this log |

Total energized time is 1.8 + 1.9 + 2.5 = 6.2 seconds, so the ten-minute average is 6.2 ÷ 600 × 100 = 1.03%. The longest attempt, 2.5 seconds, passes the 2.8-second limit. The first two attempts start only 50 seconds apart and fail the 120-second minimum, while the next pair, 155 seconds apart, passes. One failure is enough to settle motor start capacitor rapid restart suitability: the capacitor is not suitable for this restart pattern unless the controller holds the second attempt for at least another 70 seconds and enforces the minimum interval after every actual start. If the second attempt begins at 120 seconds, the third cannot begin before 240 seconds. If the datasheet also caps starts per hour, you need a log that covers the full hour, not ten minutes.

The fix usually sits in your controller. A restart lockout that waits for the model's minimum rest, the relay reclosing and the discharge path costs a minute or two of downtime, while a capacitor that overheats costs a service call. A brief power loss or a failed start is exactly when an operator or controller wants to try again, so your file should say which condition grants permission to restart.

Your interrupted starts need the same timestamps. The moment the start request was withdrawn can differ from the moment the hardware disconnected the branch, and only the second one counts for the capacitor. When you send us a proposed duty, we review energized time, rest and the attempt pattern as three separate requirements.

## Should you specify an electrolytic or film start capacitor?

Start duty is an application rating, not a material. The [IEC 60252-2 scope](https://webstore.iec.ch/en/publication/1157) covers specified film or paper motor start designs and motor start electrolytics with a non-solid electrolyte. Either construction can qualify, but the dielectric on a label leaves the voltage, rest pattern and use conditions to the model's datasheet.

For most single-phase motor and compressor starts, the default is an AC electrolytic. Copeland's bulletin says its start capacitors are of the electrolytic type to obtain high capacitance, are designed for intermittent service only, and meet EIA Standard 463B for heavy duty (Type 1). Our [CD60 product page](https://www.hanxingcapacitor.com/products/cd60-start-capacitor/) lists an aluminum electrolytic construction across 20–1500 µF and 110–330 VAC at 50/60 Hz, with a series temperature range of −20 to +65 °C, and states that the circuit must disconnect CD60 after startup.

An AC electrolytic start capacitor is non-polarized and made for brief use under alternating voltage. An ordinary polarized DC electrolytic is rated for a different service and does not belong in that branch. The exact µF and VAC combination, with its intermittent limits, comes from the selected model's datasheet rather than from the series range.

Film is the exception, used when your motor maker specifies it or when a film part carries explicit start-duty documentation. A film run capacitor with a convenient case is not a start capacitor. For a film vs electrolytic start capacitor comparison, use the same capacitance band, voltage, frequency, longest attempt, rest conditions and installed space, because the construction changes the case size you get for the same µF.

## What should the file show before a start is approved?

One current motor reference keeps you, the motor maker and us working on the same assembly. Your motor maker or equipment engineer owns the torque and switching conditions, and we check the proposed CD60's electrical and intermittent limits against them. Where a datum is missing, such as the relay reset voltage or the model's minimum rest, keep the combination pending and name the gap. Approving it anyway means finding out on the first short cycle.

| Controls input | What the qualification file should establish |
| --- | --- |
| Motor and supply version | Equipment drawing, motor or compressor model with suffix, load, required starting performance and the lowest permitted supply voltage. |
| Capacitor | Permitted capacitance bounds, working AC voltage, frequency, construction and the exact candidate rating. |
| Switching and discharge | Relay, centrifugal switch or kit part number, opening and reset conditions, and the specified bleed resistor or other discharge arrangement. |
| Repeated start behavior | Energization and rest measured at the start branch, permitted attempts and time windows at the rated operating conditions. |
| Service isolation | Power isolation and lockout before work, and the capacitor discharge time the equipment maker specifies. |

Send the drawing, the relay or switch reference and your worst-case start log through [our capacitor inquiry](https://www.hanxingcapacitor.com/contact/). We will propose a CD60 model, send its datasheet with the duty limits, and list anything still open for your equipment approval.

## Frequently Asked Questions

### Should I increase microfarads to get a hesitant motor started?

No. Stay within the capacitance range listed for that motor and its starting device. In Bodine's 1/15 hp example, doubling capacitance added only about 50% torque while nearly doubling starting current, which loads the winding and the switch contacts. A hesitant start often comes from a low supply during starting, a heavy load or a relay opening at the wrong point. Find which one it is first, because a larger capacitor hides the cause.

### Can a low average duty cycle justify another restart?

No. An average cannot show that a motor start capacitor meets its per-attempt, rest and start-count limits. In the 600-second example above the average was 1.03%, yet two starts came 50 seconds apart against an assumed 120-second minimum. Your log needs the longest energized time, the shortest start-to-start gap and the count over the datasheet's window, including failed attempts that energized the start branch.

### Can I use the same capacitor with a different potential relay?

Only if the motor maker or your engineer approves the new pair. Copeland's table pairs capacitor 8562346 with relay 8556610 on the ZS13KAE-PFJ and with relay 8556665 on other models, and those relays pick up at 190–200 V and 170–180 V. A different relay moves the point where the start branch drops out and recloses, which changes on-time, discharge state and restart timing.

### Can film be used in a motor start circuit?

Yes, if that particular film part is rated for motor start duty. IEC 60252-2 covers both film or paper and non-solid electrolytic start constructions, each under its own rating conditions. Compare the film model with an AC electrolytic one on the same capacitance band, working AC voltage, frequency, longest on-time, rest and installed space. A film run capacitor is not a start capacitor, whatever its µF value.

### Is the supply voltage enough to specify the motor start capacitor?

No. The supply marking identifies the equipment version, while the capacitor's own VAC rating comes from the motor drawing or parts list for its position in the circuit. Copeland's ZS13KAE-PFJ shows the difference: its start capacitor is rated 330 V and its run capacitor 370 V on the same compressor. Check the model's working voltage and frequency at the stated intermittent duty, and treat any surge rating as a separate limit.

## Sources

- [Bodine Electric: Discussion of capacitor motors](https://www.bodine-electric.com/blog/hotrodding-capacitor-motors/)
- [Copeland: Single-phase scroll start-assist components](https://media.copeland.com/82411071-3d39-4707-b115-b16b010ac753/C071001_0103_1117_E_SinglePhaseScroll_StartAssistComponents.pdf.pdf)
- [HAN XING: Start and run capacitor guide](https://www.hanxingcapacitor.com/resources/start-vs-run-capacitors/)
- [HAN XING: CD60 replacement guide](https://www.hanxingcapacitor.com/resources/cd60-capacitor-replacement-specifications/)
- [Copeland: Single-phase scroll start-assist wiring diagram](https://media.copeland.com/82411071-3d39-4707-b115-b16b010ac753/C071001_0103_1117_E_SinglePhaseScroll_StartAssistComponents.pdf.pdf#page=2)
- [Copeland: Bulletin AE10-1272, start components](https://webapps.copeland.com/online-product-information/Publication/LaunchPDF?Index=AEB&PDF=1272)
- [HAN XING: CD60 duty-cycle guide](https://www.hanxingcapacitor.com/resources/cd60-start-capacitor-duty-cycle/)
- [IEC Webstore: IEC 60252-2 scope](https://webstore.iec.ch/en/publication/1157)
- [HAN XING: CD60 product page](https://www.hanxingcapacitor.com/products/cd60-start-capacitor/)
- [HAN XING: Capacitor inquiry](https://www.hanxingcapacitor.com/contact/)
