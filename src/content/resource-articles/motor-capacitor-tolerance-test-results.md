---
type: "update"
existing_url: "https://www.hanxingcapacitor.com/resources/motor-capacitor-tolerance-test-results/"
status: "ready-for-human-publishing"
seo_title: "Motor Capacitor Test Results, Tolerance and Accuracy"
meta_description: "Read motor capacitor test results. Compare capacitance near a limit, insulation resistance, withstand, dissipation factor and both dual-run sections."
suggested_slug: "motor-capacitor-tolerance-test-results"
primary_keyword: "motor capacitor test results"
supporting_keywords: ["motor capacitor capacitance tolerance test", "motor capacitor LCR measurement conditions", "motor capacitor borderline test results", "dual run capacitor section testing"]
target_region: "Global"
sources_checked: "2026-12-01"
author: "Frank"
author_role: "Content Researcher"
---

# How to Read Motor Capacitor Test Results

## Quick Answer

Judge motor capacitor test results against the test method and limits for the exact model. A capacitance reading inside the specified band is not always a pass. If your rule requires the whole measurement interval to fit inside the band and it crosses a limit, keep the original reading and hold the part for the agreed recheck. Review insulation resistance, dielectric withstand and dissipation factor against their own conditions and limits. For a dual-run capacitor, you need a result for each section, labeled with its terminal pair, before you can accept the capacitance checks.

## What capacitance limits apply to your part?

For a motor capacitor capacitance tolerance test, you need the specified nominal µF, the tolerance and, on a dual-run part, the section that was measured. For a symmetric percentage tolerance, multiply the nominal by one minus the tolerance fraction to get the lower limit and by one plus it to get the upper limit. If the minus and plus percentages differ, use each on its own side. If the drawing lists a minimum and maximum in µF instead, use those numbers directly. Don't apply a percentage to them again.

The can may carry the nominal and tolerance but not the bench settings. The controlled method for the ordered model sets the motor capacitor LCR measurement conditions: frequency, signal, part temperature and any conditioning. If the bench used a different motor capacitor test frequency, the lab needs to show you that the method allows it or repeat the measurement under the specified conditions. If the can's mark conflicts with the ordered drawing, settle the model and revision before choosing either limit.

A reading in the equipment can include paths through other components. For purchase acceptance, the part needs to be isolated as required by the agreed method. A qualified technician isolates power, safely discharges the capacitor and verifies the safe condition under the equipment and instrument instructions before bench measurement. Our [inspection report guide](https://www.hanxingcapacitor.com/resources/motor-capacitor-inspection-report-checklist/) lists the conditions to retain for capacitance and the separate insulation and loss checks. A field reading by itself won't close those requirements.

An OL display isn't a capacitance value. Your technician needs the selected function, range and meter instructions to see whether it means over-range or another instrument-defined state. With an unexpectedly low reading, the first things to review are the range, contacts and terminal pair. Keep the original observation. For acceptance, you need a reading under the agreed method or an explicitly reported result beyond a known measurement limit that your decision rule can use.

## When does a near-limit capacitance reading need a recheck?

The smallest step on the display is its resolution, not its accuracy. To judge motor capacitor borderline test results, your reviewer needs the instrument and range, the method and fixture, and the uncertainty for that setup. Even a current calibration sticker won't give you an uncertainty for that particular reading.

**Example: instrument specification only, not a lab uncertainty estimate.** A purchase specifies 40 µF ±5%, so the limits are 38.0–42.0 µF. The [Fluke 117 user manual's accuracy table](https://assets.fluke.com/manuals/114_____umeng0100.pdf#page=23) gives 0.1 µF resolution and ±(1.9% of the reading + 2 counts) in the standard 100.0 µF capacitance range. The same manual's general specifications state that the accuracy applies for one year after calibration at 18 to 28 °C and 0 to 90% relative humidity.

At a display of 41.8 µF, two counts on that range are 0.2 µF. The error allowance in the table is 0.019 × 41.8 + 0.2 = 0.9942 µF. That puts the meter-only interval at about 40.81–42.79 µF. The display is inside the drawing limits, but 42.79 µF is above the upper limit. Under this example's rule, which requires the entire interval inside the band, hold the part for recheck rather than declaring it good or defective from 41.8 µF alone.

The same meter-specification calculation works at both edges. If X is the display in µF, the lower end, 0.981 × X − 0.2, must be at least 38.0 µF. The upper end, 1.019 × X + 0.2, must be at most 42.0 µF. At 0.1 µF display steps, only 39.0–41.0 µF meets both conditions. That's the display window for this example, not a new tolerance for the capacitor.

At the same reading of 41.8 µF, a recheck would need an upper allowance of no more than 0.2 µF to stay within 42.0 µF under the full-interval rule. More digits alone won't get you there. The lab needs a method and setup that support the smaller allowance. Use the new reading and its uncertainty for the recheck, and keep both results in the file.

The [JCGM guide on conformity assessment](https://www.bipm.org/en/doi/10.59161/JCGM106-2012) explains how decision rules account for measurement uncertainty. The Fluke table supplies just one input: the manufacturer's accuracy specification for a meter mode and range. A lab evaluation also considers calibration data, repeatability, fixture and test conditions. Your purchase and test procedure set the rule before measurement, including whether the part can be accepted, must be held or needs a different measurement when a result is close to a limit.

## When can you compare dissipation-factor readings?

In a motor capacitor dissipation factor test, put each result and its limit on the same basis. D, also written tan δ, is a ratio. For example, 0.005 as a ratio equals 0.5%. If a spreadsheet treats 0.005 as 0.005%, it shows a value 100 times smaller. If that conversion is the only error, the lab can confirm the raw reading and correct the report without taking a new measurement.

The operating frequency on the can describes service, not the test setup. The model's test method sets the bench frequency and any required signal level, temperature and equivalent circuit mode. If the loss limit changes across capacitance bands, you also need the nominal µF to find the right limit. The number that passed on a different rating or under a different method isn't your limit.

For a direct comparison, the approval sample and incoming unit need the same specified settings. If frequency, signal or temperature differs, an apparent increase in D isn't a reason to reject the incoming lot until you have a valid comparison. Use a documented comparison method if the specification permits it, or have the lab measure under the agreed conditions. If the part is still warming or cooling, the room temperature alone won't document its temperature where the method specifies the part itself.

[Hioki's LCR meter guide](https://www.hioki.com/euro-en/learning/usage/lcr-meters_2.html) distinguishes the series (Cs) and parallel (Cp) equivalent circuits and the residuals addressed by open and short correction. If one report says Cs–D and the other says Cp–D, don't treat those setups as interchangeable. The lab needs to identify the fixture and correction as well as the mode, especially if the leads or adapters changed after sample approval.

We list capacitance and loss separately in our inspection guide because a µF pass doesn't give you a D result. If both were measured in the same LCR setup, the report can list the shared settings once and link both readings to them. Where a separate sheet shows only the loss number, you need the matching method revision or the recorded settings before signing off on that result.

## What do you need to verify an insulation-resistance result?

An insulation-resistance reading describes leakage under specified DC conditions. When you run a motor capacitor insulation resistance test, compare the reading with the minimum for the exact model and path. The report should show the DC voltage, the elapsed time at the reading, and any temperature, humidity or conditioning required by the method. A value in megohms without those details isn't enough to say the part meets the requirement.

If the limit is in MΩ, compare it with the resistance in MΩ. If the specification uses a resistance-capacitance product in MΩ·µF, the choice of capacitance comes from the method, not the reviewer. To express the minimum product as a resistance in MΩ, divide by that specified capacitance in µF. The report should identify the capacitance used so your reviewer can reproduce the conversion rather than treating the MΩ·µF number as a limit in MΩ.

If a sheet says “60 seconds,” your reviewer should know what event started the clock. A reading taken immediately after voltage is applied can include the effect of charging and isn't comparable with a reading at the required time. The time and DC level come from the method for that model; 60 seconds on one sheet doesn't set the time for another model.

Terminal-to-terminal resistance doesn't stand in for resistance to the case or its defined electrode. If the lab grouped terminals or used an electrode, the connection arrangement should match the method and be identifiable from the report. If the report covers a different path from the one your order requires, hold that check for the proper result. Insulation testing is work for qualified staff with the specified equipment, not a continuity check in the machine.

## Which insulation path passed the withstand test?

A dielectric-withstand pass applies to the path, voltage and duration used in that test. Your lab should give the applied level, AC or DC, the waveform or frequency if required, and the pass criterion. “Hipot pass” on a motor capacitor dielectric strength test report won't, on its own, tell you whether the right insulation was tested. The VAC on the capacitor's label doesn't set the withstand test voltage.

The [BIS recommended control table for IS 2993 Part 1](https://www.bis.gov.in/wp-content/uploads/2025/01/PM-IS-2993-Part-1-approved.pdf#page=10) lists the test between terminals under 5.7 and between terminals and case under 5.8. Those are separate paths in India's certification scheme, not settings for a service test or a rule that applies to every capacitor. The lab uses the exact part's governing method for voltage, duration, electrode setup and the pass criteria.

Where both tests are required, your reviewer needs a line for each. The first names the terminals tested. The second identifies the terminal grouping and case connection or electrode. If the case isn't conductive, the procedure may specify an electrode arrangement rather than a connection to the housing. A method number supports the result only if the revision and the path used can be verified against it.

The report should distinguish any specified ramp from the hold at the required voltage. Current while voltage rises isn't the same observation as current during the hold. If the pass criterion concerns breakdown or a defined trip limit, look for the recorded outcome against that criterion. A pass doesn't supply an insulation-resistance value, and a high resistance doesn't fill a missing withstand result. These are controlled tests for trained staff, not checks to improvise on installed equipment.

## How do you read the two sections of a dual-run capacitor?

For dual run capacitor section testing on a conventional common-terminal part, expect a reading from common to the fan section and a second from common to the compressor section. The drawing for the exact model maps each electrical node to a physical terminal group. Several spades on a group can be the same node, so the number or position of blades doesn't identify the section. Until the part and terminal map match the report, don't sign off a pair of numbers with no assigned paths.

Our [CBB65 sample P034](https://www.hanxingcapacitor.com/products/cbb65-air-conditioner-capacitor/) is marked 50+5 µF and ±5%. That gives limits of 47.5–52.5 µF on the 50 µF section and 4.75–5.25 µF on the 5 µF section. The product page gives the visible markings; the terminal drawing still has to tell you which group is which. Both sections must meet their own agreed criteria. A pass on the larger one won't clear a missing or failed result on the smaller one.

In that conventional circuit, if the capacitor is isolated and no external connection is made to common, the two non-common groups put the sections in series. Using the [series capacitance formula](https://openstax.org/books/university-physics-volume-2/pages/8-2-capacitors-in-series-and-in-parallel), nominal sections of 50 and 5 µF work out to (50 × 5) ÷ (50 + 5), or about 4.55 µF. A number like that from the wrong terminal pair isn't proof the 5 µF section is low. You still need the two specified common-to-section readings to judge either section.

The meter range can differ between sections. The [Fluke 117 table](https://assets.fluke.com/manuals/114_____umeng0100.pdf#page=23) lists 0.01 µF resolution on the 10.00 µF range and 0.1 µF on the 100.0 µF range, so two counts contribute 0.02 and 0.2 µF, respectively. If the agreed bench procedure uses a different meter, the lab should report the range and measurement capability it actually used on each section.

## What should the test report show before you sign off?

When you review motor capacitor test results, you need the original value and its unit alongside the path, method revision and limit. The report should identify the part tested and distinguish which setup and limit apply to each measurement on it. The following fields can be in the report or, for requirements such as settings and limits, linked to a specific revision of the controlled method.

| Reading or check | What you need before making the decision |
| --- | --- |
| Capacitance | Exact model and terminal pair, nominal and tolerance or direct limits, measured value and test conditions |
| Near-limit capacitance | Original reading, meter ID and range, fixture, applicable uncertainty and agreed rule or recheck |
| Dissipation factor | Frequency, temperature, signal, circuit mode and fixture correction, ratio or percentage, value and limit |
| Insulation resistance | Path or electrode, DC level, time to reading, environment and conditioning, resistance or resistance-capacitance product and its limit |
| Dielectric withstand | Path and electrode setup, AC or DC, test level and required frequency, ramp and hold as specified, criterion and observed outcome |
| Dual-run sections | A row per pair with its own nominal, limits, range, conditions and result |

If the method is right and the result fails the agreed rule, keep the failure and follow the lot disposition procedure. Missing conditions are a different problem. The lab may be able to supply them and the method revision from its original record; if it can't, keep the check open pending the agreed remeasurement.

When you send us a report to review, include the exact model, terminal pair, drawing and the reading or condition in question. Our [model inquiry guide](https://www.hanxingcapacitor.com/buying-guide/) lists the model and document details to send with it.

## Frequently Asked Questions

### Is a reading inside the microfarad band enough to accept a motor capacitor?

No, not by itself. The reading must come from the specified method and meet your decision rule. If the rule requires the full measurement interval to stay inside the band, an in-band display still needs review when its interval crosses a limit. Keep the original reading, the range and test conditions alongside the result of the prescribed recheck.

### Which voltage and time belong on an insulation-resistance result?

The right values are the DC voltage and time to reading in the method for that model and path. The report also needs to identify the starting point for that interval, the connections and any required temperature, humidity or conditioning. If the limit is a resistance-capacitance product, preserve its units and name the capacitance used for any conversion.

### Does a dielectric-withstand pass tell you the insulation resistance?

No. A dielectric-withstand pass means the named path met the stated criterion at the applied voltage and duration. Insulation resistance is a measurement under its own specified DC conditions and timing. If your order requires both, your reviewer needs the withstand outcome and the measured resistance on separate lines, each with the matching limits and path.

### Can I compare loss readings taken at different frequencies?

Not directly. Both results need the specified bench frequency, temperature, signal and circuit mode, and both need to use the same ratio or percentage convention. The rated operating frequency on the can doesn't set the bench frequency. If the reports used different conditions, request the comparison method the specification allows or a repeat under the agreed settings.

### Which terminal pairs should a dual-run report show?

Two pairs for capacitance. On a conventional common-terminal design, those are common to fan and common to compressor. The drawing identifies the terminal groups for the exact model. The report needs the nominal value, band, conditions and measured result for each. The two non-common groups of an isolated conventional design give a series result, not a substitute for either reading.

## Sources

- [Fluke: 114/115/117 user manual, accuracy specifications](https://assets.fluke.com/manuals/114_____umeng0100.pdf#page=23)
- [BIPM: JCGM 106:2012, the role of measurement uncertainty in conformity assessment](https://www.bipm.org/en/doi/10.59161/JCGM106-2012)
- [Hioki: LCR meter usage guide](https://www.hioki.com/euro-en/learning/usage/lcr-meters_2.html)
- [Bureau of Indian Standards: Product manual for IS 2993 (Part 1):2024, Table 1 tests](https://www.bis.gov.in/wp-content/uploads/2025/01/PM-IS-2993-Part-1-approved.pdf#page=10)
- [OpenStax: University Physics Volume 2, capacitors in series and in parallel](https://openstax.org/books/university-physics-volume-2/pages/8-2-capacitors-in-series-and-in-parallel)
- [Hanxing: Motor capacitor inspection report checklist](https://www.hanxingcapacitor.com/resources/motor-capacitor-inspection-report-checklist/)
- [Hanxing: CBB65 air conditioner capacitor](https://www.hanxingcapacitor.com/products/cbb65-air-conditioner-capacitor/)
- [Hanxing: Motor capacitor buying guide](https://www.hanxingcapacitor.com/buying-guide/)
