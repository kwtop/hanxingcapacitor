---
type: "update"
existing_url: "https://www.hanxingcapacitor.com/resources/cbb60-water-pump-capacitor-selection/"
status: "ready-for-human-publishing"
seo_title: "Water Pump Capacitors by Motor Model and Start Duty"
meta_description: "Match water pump capacitors to the fitted motor. Identify run and start circuits, compare µF and VAC, and check the restart timing of switched capacitors."
suggested_slug: "cbb60-water-pump-capacitor-selection"
primary_keyword: "water pump capacitors"
supporting_keywords: ["water pump motor capacitor replacement", "pump run capacitor selection", "pump start capacitor duty cycle", "pump capacitor 450 VAC replacement"]
target_region: "Global"
sources_checked: "2026-12-01"
author: "Frank"
author_role: "Content Researcher"
---

# How to select water pump capacitors by motor and duty

## Quick Answer

Pick water pump capacitors from the fitted motor's parts list and wiring diagram, not from the pump's name or horsepower. On a conventional single-phase pump, the diagram shows a continuous run position, a switched start position, or both, and each needs its own specified capacitance, tolerance, rated AC voltage and frequency. For a switched start capacitor, the longest loaded on-time and the shortest rest before the next attempt decide whether a model is suitable; a low hourly average does not. A replacement motor or an electronic variable-speed drive needs its own service documents.

## How do I match water pump capacitors to the installed motor?

Start with the factory motor reference in your pump's parts list, then check it against the nameplate on the motor fitted to the pump on your bench. If the two disagree, which is common after a field repair, that is the first thing you resolve. If the pump has been rebuilt, the fitted motor's complete model and suffix is the reference that leads to its service parts.

Pentair's [SuperFlo replacement parts sheet](https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/parts-sheets/pool-pumps/SuperFlo_Pump.pdf) shows how little a family name settles. It lists motor 355020S for the 1 hp single-speed group, 355003S for the 1 hp two-speed group and 355008S in the energy-efficient group that includes a 1 hp entry. That is three motors behind one pump name and one power rating. So when you are choosing a capacitor for single phase water pump motors, you need the motor's full model and variant.

The capacitor lookup is just as specific. In the [Pentek PN923 parts index](https://www.pentair.com/content/dam/extranet/web/nam/pentek/data-sheet/pn923-above-ground-motor-replacement-capacitor-ds.pdf), above-ground motor J218-590, labeled C48J2EC11C3, takes capacitor U18-526. Motor J218-596, labeled C48K2EC11C3, takes U18-525, although both lines share the U118-1 start switch kit. One letter in the motor label changes the capacitor, so your pump capacitor cross reference comes from the capacitor column for the installed motor.

The same index shows a legitimate shared spare. It lists U18-525 for both J218-582A and J218-582A-115, with motor labels C48H2EC11C3 and C48H2EC11C3A1. One spare covers both motors because the manufacturer names the same part against both full references, and keeping both labels in your records saves a second lookup after a service revision.

The wet end and the motor can have separate histories. The pump serial and wet-end model take you back to the original assembly, while a motor-change work order supplies the link to whatever motor was fitted later. Your capacitor follows the motor and switching circuit in service today.

An old capacitor label helps when you know its circuit position and history. When the label is worn, the motor has been changed, or an earlier repair left a different part under the cover, the motor specification wins. A meter reading on a degraded capacitor tells you what it measures now, which can be far from the value the motor was designed around.

Variable-speed models are a different product. Pentair documents the [SuperFlo VS variable-speed pump](https://www.pentair.com/en-us/pool-spa/products/pumps/superflo-vs-variable-speed-pump.html) separately, with an electronic drive and programmable speeds, so its own service documentation applies. A capacitor reference from the conventional SuperFlo sheet covers only the assemblies on that sheet.

## What stays connected after the motor starts?

The diagram answers the water pump start vs run capacitor question for you. A run capacitor stays in the auxiliary-winding circuit during normal operation and helps set the phase between the winding currents. A switched start capacitor is in circuit only during acceleration and drops out when the motor's switch or relay opens. If your motor has both, each position has its own specification.

Many centrifugal pump motor capacitor positions are run positions. The [Myers installation and service manual](https://www.pentair.com/content/dam/extranet/web/nam/myers/residential/manuals/23833a278-mwh50-200-me50-150-series-submersible-effluent-sewage-pumps-iom.pdf) identifies its covered single-phase versions as permanent split capacitor (PSC) motors with no starting relay or switch. The manual lists parts by voltage and phase, so the diagram and the matching model row identify the replacement together.

The part's name can mislead you here. The same Myers manual calls the part a starting capacitor in its replacement instructions, yet describes it as connected during both starting and running. The connection decides the duty, not the word. An intermittent electrolytic start part picked because of the word "starting" would stay energized for the whole pump run and fail early.

In a capacitor-start motor, the start switch or relay sets how long the start capacitor is connected. In a capacitor-start, capacitor-run arrangement, the run part stays in after the start branch opens. The [Franklin Electric control box description](https://www.franklinwater.com/products/submersible-motors-and-control-boxes/submersible-motor-control-boxes/motor-control-boxes/) shows the difference in hardware: its Capacitor Run Control boxes add a run capacitor that its Quick Disconnect boxes do not have. The box type and the motor pairing decide which capacitors you are buying.

Two cans you find side by side with similar voltage markings can still have different jobs. The original service diagram shows whether each sits in the run branch, the switched start branch or an external control box, along with any specified discharge arrangement. Before anyone opens that box, the supply has to be isolated and the capacitors discharged by the method in the pump maker's service manual, because a capacitor holds its charge after the motor stops.

We make metallized polypropylene film [CBB60 motor run capacitors](https://www.hanxingcapacitor.com/products/cbb60-motor-run-capacitor/), listed at 2–100 µF and 110–450 VAC, and intermittent-duty electrolytic [CD60 motor start capacitors](https://www.hanxingcapacitor.com/products/cd60-start-capacitor/), listed at 20–1500 µF and 110–330 VAC. For pump run capacitor selection you would look at CBB60; for a switched start branch you would look at CD60, as long as the specific model meets your measured duty. A two-capacitor motor means two separate matches, two order lines and two datasheets.

## How much time does the start capacitor get to rest?

Start-capacitor on-time runs from the moment its branch is energized to cutout. For each permitted starting load, you need the longest connected interval and the shortest rest before the branch reconnects. Your controller log may record the pump call without showing when the start capacitor actually dropped out.

Illustrative cycle arithmetic: 3 seconds connected and 177 seconds disconnected make a 180-second cycle, so the energized share is 3 ÷ 180, or 1.67%, and even spacing gives 20 starts per hour. These are not ratings. The exact capacitor datasheet gives the allowed on-time, rest and repetition rate at the operating frequency.

Now take a pump that logs 20 attempts in an hour, each with 2.6 seconds of capacitor on-time, and the closest two attempts begin 40 seconds apart. The hourly share is 20 × 2.6 ÷ 3,600, or 1.44%, which looks better than the illustrative cycle. The closest pair, though, leaves 40 − 2.6 = 37.4 seconds of rest, far short of 177 seconds. That pattern fails a rest limit like the one in the example even though the average passes, so pump capacitor starts per hour is only half the check. The usual fix is in your controller, not the capacitor: to give 177 seconds of rest after a 2.6-second start, the retry has to wait until 179.6 seconds after the previous attempt began, another 139.6 seconds beyond the logged 40.

The worst cases come after a failed start, a power interruption or a pressure drop after a short run. Recording real on-time and rest is a job for a qualified technician using the equipment maker's test method, under the documented supply, temperature and pump load. If the branch stays energized until the protection trips, the starter or pump has a fault, and fitting another capacitor will not fix it.

An unloaded motor on your bench reaches switching speed sooner than the installed pump, so your bench trace understates on-time. For a pressure-controlled system, note the starting pressure and water conditions beside the time trace, so you know which load the trace represents. Only the measured start-branch interval can be compared with the component datasheet.

Motor and controller limits apply on top of the capacitor's. In [Table 3 of Franklin Electric's 2016 Australia and New Zealand 50 Hz AIM manual](https://fele.widen.net/content/kwhe2xj22i/pdf/AUS_NZ_2016_aim_manual.pdf?u=bt7ctv#page=7), the covered single-phase submersible motors up to 0.75 hp are allowed a maximum of 300 starts in 24 hours, and the 1 through 5.5 hp group 100. The same section calls for at least one minute of runtime after each start to dissipate starting heat. Those numbers apply only if your motor and installation fall within that manual.

The same manual's [control box wiring drawing](https://fele.widen.net/content/kwhe2xj22i/pdf/AUS_NZ_2016_aim_manual.pdf?u=bt7ctv#page=59) for the 1.5 hp box 2823608119 lists start capacitor 275464113 at 105–126 µF and 220 V, with relay 155031112. Its [relay check on printed page 52](https://fele.widen.net/content/kwhe2xj22i/pdf/AUS_NZ_2016_aim_manual.pdf?u=bt7ctv#page=56) treats a current drop within one second as a sign the relay is operating on its single-phase control boxes. That tests the starter; the capacitor datasheet still has to cover the measured on-time and rest.

A slow start stretches the start interval. Low voltage at the motor during starting, a load the motor cannot turn, or a start switch that fails to open all leave the branch connected longer than intended, and each needs diagnosing against the pump and motor instructions first. Our [CD60 duty guide](https://www.hanxingcapacitor.com/resources/cd60-start-capacitor-duty-cycle/) shows how to combine energized time, rest and frequency into a pump start capacitor duty cycle check for a proposed model.

## Which µF, tolerance and VAC belong on a water pump motor capacitor replacement?

Your motor specification gives you the nominal capacitance, which is the water pump capacitor microfarad rating you order against. A run position usually names one µF value with a percentage tolerance; a start position may give a range or a nominal value with its own tolerance. A documented start range applies only to that circuit and duty. Where the OEM lists an exact replacement part, that listing is your starting point.

Our photographed wired [35 µF CBB60 run capacitor](https://www.hanxingcapacitor.com/products/cbb60-motor-run-capacitor/) is marked ±5%, 450 VAC and 50/60 Hz. Applying 0.95 and 1.05 gives 33.25–36.75 µF under the stated measurement conditions. If your motor needs a 35 µF run part, that band is the water pump capacitor capacitance tolerance you check a new unit against. A 33 µF or 37 µF nominal part is a different capacitor, even if one unit happens to measure inside the band.

A failed part you pull from the pump may have drifted out of its old range, and a reading you take in circuit can include other paths in the motor winding. Without the part's identity and position, even a steady reading can point you to the wrong nominal value. The motor service table and the approved part's marking settle the nominal value; your meter only checks the part you identified.

VAC is the capacitor's own rating, not the supply voltage. The nameplate supply helps identify the motor configuration, while the voltage across the capacitor depends on its winding circuit once the motor runs. That is why the service part for your 230 V pump can carry a much higher VAC rating than the supply.

The default for voltage is the specified rating or higher, never lower. Fitting a pump capacitor 450 VAC replacement in place of a lower-rated run part works when the motor manufacturer allows it and the candidate keeps the capacitance, tolerance, frequency, run duty and fit. A candidate below the stated water pump capacitor voltage rating fails, whatever its µF. Our [capacitance and voltage guide](https://www.hanxingcapacitor.com/resources/capacitance-voltage-guide/) treats the higher VAC as a separate decision from any change in µF.

Frequency travels with voltage and duty. Our 35 µF CBB60 photo shows a 50/60 Hz run part, but a start-capacitor datasheet can give different duty limits at 50 Hz and 60 Hz within one series. If you test starts at one supply frequency, the other stays open unless the component documents cover it.

## What should the pump service record show?

A good service record has one line per capacitor position, so a two-capacitor motor gets two lines. Your technician comes back to it when a pump body is reused with a different motor, a part number is superseded or a controller change alters the retry window. The same line gives us what we need to propose a run or start model.

| Match field | What identifies the replacement |
| --- | --- |
| Fitted motor and control | Complete model and label suffix, supply voltage, phase, frequency, and applicable circuit drawing |
| Capacitor position | Continuous run or switched start, original service part reference, and approved successor where listed |
| Electrical rating | Specified nominal µF and tolerance or approved µF range, rated AC voltage, and applicable frequency |
| Repeated start window | Longest energized attempt, shortest rest, tightest restart group, cycle count, and conditions of the recorded application |
| Exact candidate | Model-specific capacitor datasheet, matching duty, and approved circuit arrangement for this motor |

Our [water pump capacitor application page](https://www.hanxingcapacitor.com/applications/pumps-and-water-systems/) shows how we split run and switched start requirements once you have the motor reference and circuit position. Where the motor plate disagrees with the equipment parts list, the fitted motor's service document is the one to follow. Send it with the old labels and we will propose the model for each position with its datasheet.

## Frequently Asked Questions

### Can I order a replacement capacitor by the pump horsepower?

No. Order by the fitted motor model and its parts list. Pentair's SuperFlo sheet gives three different motor references for 1 hp single-speed, two-speed and energy-efficient entries, and Pentek's index changes the capacitor between motor labels that differ by one letter. The pump serial identifies the original assembly, while the label on a later replacement motor points to the service documents you actually need.

### Which capacitor does a single-phase centrifugal pump use?

It depends on the motor design shown on its diagram. A permanent split capacitor motor uses one continuous run capacitor. A capacitor-start motor uses a switched start capacitor, and a capacitor-start, capacitor-run motor uses both, each with its own specification. Drive-controlled variable-speed variants follow their own service documents. The pump family and power only help you find the right motor information.

### Can a CBB60 replace the start capacitor in a water pump?

No. A switched start branch needs the start capacitor the motor specifies, while a CBB60 continuous-duty run capacitor belongs in a run position. A specific CD60 model can be considered where the motor calls for intermittent start duty and the part meets its capacitance range, rated AC voltage and timing limits. The original drawing confirms the switching and discharge arrangement.

### What starts-per-hour rating do I need for a pump start capacitor?

One that covers your measured on-time, your shortest rest and your worst pattern of attempts, not just the hourly count. In the example above, 20 starts in an hour averaged 1.44%, yet two attempts left only 37.4 seconds of rest. Check the worst normal and retry sequence, then add the motor's own limits, such as Franklin's 300 or 100 starts per 24 hours.

### Can I use a 450 VAC capacitor on a 230 V water pump?

Yes, if 450 VAC is approved for that capacitor position and the part meets the motor's other requirements. The 230 V is the motor supply; the capacitor rating comes from the winding circuit and the motor specification, which often calls for a higher VAC. The candidate still needs the correct µF, tolerance, frequency and start or run duty, and its connections must suit the assembly.

### What tolerance should I use for a replacement run capacitor?

Use the tolerance specified for that motor's capacitor position, commonly ±5% on a run part. Our 35 µF ±5% CBB60 label gives 33.25–36.75 µF under the stated measurement conditions. Tolerance describes variation around 35 µF; it does not let you choose a different nominal value. The motor documentation sets the nominal value, frequency and voltage for the position.

## Sources

- [Pentair: SuperFlo pump replacement parts sheet](https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/parts-sheets/pool-pumps/SuperFlo_Pump.pdf)
- [Pentair: Pentek PN923 above-ground motor replacement capacitor index](https://www.pentair.com/content/dam/extranet/web/nam/pentek/data-sheet/pn923-above-ground-motor-replacement-capacitor-ds.pdf)
- [Pentair: SuperFlo VS variable-speed pump](https://www.pentair.com/en-us/pool-spa/products/pumps/superflo-vs-variable-speed-pump.html)
- [Pentair: Myers MWH50-200 / ME50-150 series installation and service manual](https://www.pentair.com/content/dam/extranet/web/nam/myers/residential/manuals/23833a278-mwh50-200-me50-150-series-submersible-effluent-sewage-pumps-iom.pdf)
- [Franklin Electric: Submersible motor control boxes](https://www.franklinwater.com/products/submersible-motors-and-control-boxes/submersible-motor-control-boxes/motor-control-boxes/)
- [Franklin Electric: 2016 Australia and New Zealand AIM manual, Table 3 starts](https://fele.widen.net/content/kwhe2xj22i/pdf/AUS_NZ_2016_aim_manual.pdf?u=bt7ctv#page=7)
- [Franklin Electric: 2016 Australia and New Zealand AIM manual, control box wiring drawing](https://fele.widen.net/content/kwhe2xj22i/pdf/AUS_NZ_2016_aim_manual.pdf?u=bt7ctv#page=59)
- [Franklin Electric: 2016 Australia and New Zealand AIM manual, relay check](https://fele.widen.net/content/kwhe2xj22i/pdf/AUS_NZ_2016_aim_manual.pdf?u=bt7ctv#page=56)
- [Hanxing: CBB60 motor run capacitor](https://www.hanxingcapacitor.com/products/cbb60-motor-run-capacitor/)
- [Hanxing: CD60 start capacitor](https://www.hanxingcapacitor.com/products/cd60-start-capacitor/)
- [Hanxing: CD60 start capacitor duty cycle](https://www.hanxingcapacitor.com/resources/cd60-start-capacitor-duty-cycle/)
- [Hanxing: Capacitance and voltage guide](https://www.hanxingcapacitor.com/resources/capacitance-voltage-guide/)
- [Hanxing: Pumps and water systems](https://www.hanxingcapacitor.com/applications/pumps-and-water-systems/)
