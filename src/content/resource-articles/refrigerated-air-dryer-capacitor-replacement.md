---
type: "new"
existing_url: ""
status: "ready-for-human-publishing"
seo_title: "Refrigerated Air Dryer Capacitor Replacement by Model"
meta_description: "If the compressor in a refrigerated air dryer has been replaced, the original parts list may no longer identify the right capacitor for the fitted motor."
suggested_slug: "refrigerated-air-dryer-capacitor-replacement"
primary_keyword: "refrigerated air dryer capacitor replacement"
supporting_keywords: ["refrigerated air dryer capacitor", "dryer supply version", "refrigerating compressor capacitor", "condenser fan capacitor"]
target_region: "Global"
sources_checked: "2026-12-01"
author: "Frank"
author_role: "Content Researcher"
---

# Refrigerated Air Dryer Capacitor Replacement by Model and Circuit

## Quick Answer

The right replacement for a refrigerated air dryer capacitor depends on the dryer model, serial number, power supply and motor circuit. Use all four to identify the service part or assembly. If the compressor was replaced, use its fitted label and kit paperwork as well. If the maker allows a separate capacitor, match the specified µF, tolerance, duty, frequency and AC voltage; go higher in voltage only with the maker's permission, never lower. Before measuring or replacing a part, a qualified technician isolates power, verifies it is off, discharges the capacitor and follows the dryer's pressure safety procedure. An alternate also needs to fit wired up and stay within its temperature limit.

## Which dryer model and supply version do you have?

The plant air compressor supplies compressed air. The dryer has its own compressor to circulate refrigerant. [Section 7.5 of the SMC IDFA manual](https://www.smcworld.com/upfiles/manual/en-jp/files/DOC1090580.pdf#page=49) shows how the refrigerant cools the air at the evaporator, letting moisture separate for drainage. If you're opening a work order for a refrigerated air dryer capacitor replacement, use the dryer asset number, not the tag on the plant air compressor.

Your parts desk needs a picture of the dryer plate showing the full model and suffix, serial number, voltage, phase and frequency. It also needs the wiring diagram revision and the fitted compressor label. A dryer with the same model prefix in the next bay may have a different option and a different wiring sheet.

The cabinet plate tells you how the dryer was built. If the compressor was replaced, its label and the replacement-kit work order help your parts desk find the right lead assembly, overload and mount. A compressor photo alone won't show you whether those accessories came in the kit or were kept from the original build. If you keep both the cabinet diagram and kit paperwork on the dryer asset record, it helps you on a warranty call, too.

The technician follows the model's isolation and pressure procedures before opening the cabinet and discharges the capacitor as specified before handling it. A clear photo of the original part in place lets the parts desk identify it alongside the marked branch on the wiring diagram. Page 11 of the [Sharpe Dryaire 310884E manual](https://www.graco.com/content/dam/graco/tech_documents/manuals/310/310884/310884EN-E.pdf#page=11) shows the serial number tag on the back of the 6880 and 6885 cabinet. The manual gives capacity, electrical data and parts in separate tables; a ticket that lists airflow but omits supply leaves you without the right parts row.

## Which Sharpe 6880 or 6885 parts match your supply?

The [Sharpe Dryaire schematic](https://www.graco.com/content/dam/graco/tech_documents/manuals/310/310884/310884EN-E.pdf#page=10) puts the run capacitor RC, the refrigerating compressor capacitor, on the compressor motor (M) branch and the fault light (LT) on a high-temperature switch circuit. FM marks the fan motor, FPS its pressure switch. A fault light isn't a reason by itself to order a capacitor. The [parts list on page 13](https://www.graco.com/content/dam/graco/tech_documents/manuals/310/310884/310884EN-E.pdf#page=13) gives the following original parts for both models.

| Dryer supply | Run capacitor | Refrigeration compressor | Compressor overload |
| --- | --- | --- | --- |
| 115 V, single phase, 60 Hz | 5910.103.17 | 4130.106.67 | 5925.571.12 |
| 208–230 V, single phase, 60 Hz | 5910.103.18 | 4130.106.68 | 5925.571.13 |
| 220–240 V, single phase, 50 Hz | 5910.103.18 | 4130.106.69 | 5925.571.14 |

Sharpe lists RC 5910.103.18 for the documented 208–230 V, 60 Hz and 220–240 V, 50 Hz single-phase versions of both dryers. At 115 V and 60 Hz, the list calls for 5910.103.17 instead. If the label is unreadable and the technician has identified the RC branch on a factory-configured machine, the supply row is your way to the original part number. The compressor and overload change with each supply row, even where RC doesn't.

The same parts list gives fan motor 6105.226.2 at 115 V, 60 Hz and 6105.226.4 for both higher-voltage versions. A work order for a fan motor and a run capacitor needs an FM line and an RC line, each tied to the supply row. If a prior repair changed either motor, your parts desk also needs the fitted motor label, kit reference if available and the branch marked on the service diagram.

Sharing a run capacitor doesn't make the refrigeration assemblies interchangeable. The [Sharpe technical data](https://www.graco.com/content/dam/graco/tech_documents/manuals/310/310884/310884EN-E.pdf#page=9) identify both compressors as permanent split capacitor (PSC) and list R-134A for the 6880 and R407C for the 6885. When the work extends to the refrigerant circuit or compressor, quote against the exact dryer model and its technical data, not another dryer's shared RC number.

The voltages in the parts table describe the dryer's supply, not the capacitor's voltage rating. The original RC number is enough to request a service quote after you identify the version, but the parts list doesn't give its µF, tolerance or AC voltage. We need the OEM component specification and fitted drawing to compare an alternate, even if both cans look the same.

For a factory Sharpe part, send the service outlet the model, serial, supply and original part number with your request for a refrigeration capacitor replacement quote. [Graco's U.S. service and distributor page](https://www.graco.com/us/en/in-plant-manufacturing/how-to-buy.html) lists local authorized channels for parts and service. The outlet can tell you whether the old number is still orderable, has an approved successor or now comes in an assembly. If it quotes an assembly, verify the included leads and hardware before taking the dryer out of service.

## Which motor does the capacitor serve on your diagram?

A capacitor next to the compressor might be the condenser fan capacitor. Once the technician has followed the dryer's isolation, discharge and pressure procedures, a photo of the part in place shows the bracket and connections. The marked motor branch on the wiring diagram shows what that capacitor serves. Without it, you could put a fan item on a compressor quote.

In [SMC manual DOC1090580, section 7.4, printed page 7-8](https://www.smcworld.com/upfiles/manual/en-jp/files/DOC1090580.pdf#page=48), the IDFA15E1-23 drawing labels the refrigerant compressor capacitor C01 and the fan motor capacitor C11. The standard IDFA6E-20 schematic below it shares the page's legend, but neither component symbol appears on that schematic. Read the branch drawn for your unit, not every component in the legend. Neither symbol is a number you can order.

The [SMC -23 base specification](https://www.smcworld.com/upfiles/manual/en-jp/files/DOC1090580.pdf#page=41) gives 230 VAC, single phase, 50 Hz for the covered -23 models. The [IDFA6E-20-F specification](https://www.smcworld.com/upfiles/manual/en-jp/files/DOC1090580.pdf#page=43) gives 200 VAC at 50 Hz and 200 or 220 VAC at 60 Hz, single phase. The full suffix and supply help your parts desk pull the right service sheet where two machines on the same site both read IDFA6E.

Option T adds a terminal block for operation and failure signals. The [section 15.4 diagram for `IDFA6E-20-*FT*`](https://www.smcworld.com/upfiles/manual/en-jp/files/DOC1090580.pdf#page=68) lists the PTC starter and fan motors FM1 and FM2 but has neither C01 nor C11 in its legend. For the T version, give the service outlet the marked branch on that drawing and the fitted part or assembly reference with the dryer's serial and suffix. The basic drawing for a neighboring dryer won't give you the right order line.

For the dryers covered by DOC1090580, [SMC's restart instructions](https://www.smcworld.com/upfiles/manual/en-jp/files/DOC1090580.pdf#page=30) require at least three minutes after stopping. An earlier restart triggers protection and the dryer won't start. That three-minute rule is for restarting the dryer, not for discharging or rating a capacitor.

The same chapter describes normal fan cycling with compressed-air and ambient temperatures while the compressor keeps running. Your fault report should include stop and restart times, lamp status and which motor stopped. A fan that is off while the compressor is still running doesn't by itself point to a bad capacitor.

When the parts list specifies a compressor electrical pack, fan assembly or accessory set, order the assembly by number and revision. The wiring and mounting are part of what you are buying. A separate capacitor is an option only when the equipment maker permits it and gives the rating and drawing for that position.

## Will the wired capacitor fit and stay within its temperature limit?

The headroom available to the connected part runs from the bracket seat to the first obstruction above it. Your technician checks it after isolating power, verifying it is off, discharging the capacitor and following the dryer's pressure instructions. A panel lip, relay cover or fixed refrigerant line can clear the bare terminals and still catch the seated connector or the first bend in the lead. A side photo with the harness in place shows where you run out of room.

For a strap mount, the part drawing needs to show the clamping zone as well as the body diameter or width. The strap has to catch the case where the drawing permits; a new can that fits the diameter but sits too high is not a good replacement. The side view should show the bracket seat, retainer, sleeve or boot, lead bend and guard so you know the cover closes without leaning on the harness.

A face-on picture shows the terminal groups and lead exit. Our [dimensions and connections guide](https://www.hanxingcapacitor.com/resources/dimensions-terminals-mounting/) shows what the drawings should include: blade width, thickness and spacing, the connector reference where known and the mounting details. On a candidate with several groups, we also need your wiring diagram to see which blades share a node. Photos alone won't tell you that.

The [Sharpe operating conditions](https://www.graco.com/content/dam/graco/tech_documents/manuals/310/310884/310884EN-E.pdf#page=9) give 40–110°F (4–43°C) ambient for the 6880 and 6885. The cited SMC IDFA base tables give 2–40°C and up to 85% relative humidity. For restricted ventilation on the covered IDFA dryers, [SMC's troubleshooting instructions](https://www.smcworld.com/upfiles/manual/en-jp/files/DOC1090580.pdf#page=37) call for at least 600 mm between the ventilation grille and the wall. Those figures apply to the dryer and its installation, so they don't tell you the temperature at a capacitor bracket.

The data sheet for the proposed part tells you where its temperature limit applies, such as the case surface or the air beside it. If the problem only shows up late in a hot shift, a room reading at the cabinet inlet just after a cold start is not enough. A qualified technician sets up any instruments under the isolation, discharge and pressure procedures, then takes the operating reading under the maker's permitted test conditions with the cover and guards fitted. Compare the reading to the limit for that same location, and follow the isolation and discharge procedure again before reopening the cabinet.

## What should you send the parts desk before ordering?

Start with the serial and dryer supply version so the parts outlet can price the specified part or assembly. For a supersession, the quote should tell you whether you reuse the bracket and receptacles or receive new ones. A replacement terminal cover, extra lead or starting accessory can cost you a second visit if your buyer assumes it comes in the carton.

| Check on the repair | What to send | What the service outlet or supplier returns |
| --- | --- | --- |
| Dryer identification | Full model and suffix, serial, asset tag, volts, phase, Hz and diagram revision | Model or serial coverage and supply version |
| Branch identification | Compressor or fan motor ID, schematic symbol and photo of the part in place | Circuit position and orderable part or assembly |
| Changes in the cabinet | Fitted motor or compressor label and replacement-kit work order and number | Approved accessory or supersession for that kit |
| Separate component, if the OEM permits one | Specified duty, µF, tolerance, AC voltage, frequency and temperature basis | Ratings and drawing for the exact candidate |
| Installed fit | Case and bracket envelope, connected height, connector and lead exit | Case and terminal drawing, included hardware and fit limits |
| Return to service | Model-specific checks the technician needs | Applicable equipment instructions and what's supplied with the part |

Your purchase order should name the part or assembly and its revision, with separate lines for any wiring, terminal cover, bracket or starting accessories not included. The technician follows the model's service procedure for installation and any powered checks. For the dryers covered by [SMC DOC1090580 §5.1](https://www.smcworld.com/upfiles/manual/en-jp/files/DOC1090580.pdf#page=31), switching off at the lamp switch leaves the primary line powered. The manual requires upstream power isolation before panel removal and bleeding residual compressed air to a zero gauge reading before parts are replaced.

The technician discharges the capacitor under the maker's procedure after verifying power is off and before measuring or changing it. After the repair, the technician records the installed revision, confirms the guard and lead routing and follows the maker's return-to-service checks. On the covered IDFA models, [SMC's §4.5 restart checks](https://www.smcworld.com/upfiles/manual/en-jp/files/DOC1090580.pdf#page=30) include verifying no compressed-air leaks, condensate flow from the drain tube and an evaporation thermometer reading in the green area.

If the equipment maker permits a separate run part for your refrigerated air dryer capacitor replacement, send us the approved electrical specification, wiring diagram and fitted drawing. Our [CBB65 product range](https://www.hanxingcapacitor.com/products/cbb65-air-conditioner-capacitor/) includes single-run and dual-run capacitors, not a list of approved dryer spares. When the OEM design calls for two run sections in one case, we need both µF values and the terminal-group drawing. Our [single-run and dual-run guide](https://www.hanxingcapacitor.com/resources/single-vs-dual-run-capacitors/) explains why the dryer compressor and condenser fan still need their own motor specs.

If you have only the original service number, have the outlet confirm the serial-specific part first. For a separate capacitor the maker permits, we'll check the rating and fitted drawing against the candidate you plan to order.

## Frequently Asked Questions

### Which capacitor is suitable for a refrigerated air dryer compressor?

Use the listed service part for the compressor branch of the exact dryer, or the specified assembly if the capacitor isn't serviced separately. The model, serial, supply and fitted compressor identify the right drawing and order number. If the maker allows a separate component, use its specified duty, µF, tolerance and voltage with the required terminals, bracket and temperature limit. Don't select by the dryer's input voltage.

### My Sharpe 6885 has an unreadable capacitor label. Can I still identify the part?

Yes, if the 6885 still has its documented factory configuration and the technician has identified the RC position. The [Sharpe parts list](https://www.graco.com/content/dam/graco/tech_documents/manuals/310/310884/310884EN-E.pdf#page=13) gives 5910.103.17 at 115 V, 60 Hz and 5910.103.18 at 208–230 V, 60 Hz or 220–240 V, 50 Hz, all single phase. Use the supply on your dryer plate and the serial so the service outlet can confirm the current orderable part.

### Are C01 and C11 SMC replacement part numbers?

No. On the IDFA15E1-23 drawing in [SMC DOC1090580, printed page 7-8](https://www.smcworld.com/upfiles/manual/en-jp/files/DOC1090580.pdf#page=48), C01 is the refrigerant compressor capacitor and C11 is the fan motor capacitor. Those symbols identify positions, not service parts. Give the service outlet the dryer model, suffix and serial, plus the applicable diagram and fitted part or assembly number. The lower IDFA6E-20 drawing on that same page doesn't show those positions.

### Is the dryer's ambient rating enough to approve a replacement capacitor?

No. The ambient range applies to the installation, and the capacitor has its own limit and measurement point. Air at the cabinet inlet, air beside the bracket and the capacitor case can be at different temperatures. Your technician needs a reading at the point specified on the candidate's data sheet under the maker's permitted operating conditions, with the cover and guards in place.

### What do I send if the original dryer compressor has already been replaced?

Send both plates and the replacement-kit work order: the dryer model and serial, plus the fitted compressor code and kit number. The cabinet diagram with the motor branch marked and a photo of how the part mounts give the service outlet the rest of the fit information. The outlet can then check the current spare against the installed kit, not just the factory compressor list.

## Sources

- [SMC: IDFA operation manual DOC1090580, refrigerant circuit](https://www.smcworld.com/upfiles/manual/en-jp/files/DOC1090580.pdf#page=49)
- [Graco: Sharpe Dryaire 310884E manual, serial tag](https://www.graco.com/content/dam/graco/tech_documents/manuals/310/310884/310884EN-E.pdf#page=11)
- [Graco: Sharpe Dryaire 310884E manual, schematic](https://www.graco.com/content/dam/graco/tech_documents/manuals/310/310884/310884EN-E.pdf#page=10)
- [Graco: Sharpe Dryaire 310884E manual, parts list](https://www.graco.com/content/dam/graco/tech_documents/manuals/310/310884/310884EN-E.pdf#page=13)
- [Graco: Sharpe Dryaire 310884E manual, technical data](https://www.graco.com/content/dam/graco/tech_documents/manuals/310/310884/310884EN-E.pdf#page=9)
- [Graco: How to buy](https://www.graco.com/us/en/in-plant-manufacturing/how-to-buy.html)
- [SMC: IDFA operation manual DOC1090580, electrical circuits](https://www.smcworld.com/upfiles/manual/en-jp/files/DOC1090580.pdf#page=48)
- [SMC: IDFA operation manual DOC1090580, -23 specifications](https://www.smcworld.com/upfiles/manual/en-jp/files/DOC1090580.pdf#page=41)
- [SMC: IDFA operation manual DOC1090580, IDFA6E-20-F specifications](https://www.smcworld.com/upfiles/manual/en-jp/files/DOC1090580.pdf#page=43)
- [SMC: IDFA operation manual DOC1090580, option T wiring](https://www.smcworld.com/upfiles/manual/en-jp/files/DOC1090580.pdf#page=68)
- [SMC: IDFA operation manual DOC1090580, restart](https://www.smcworld.com/upfiles/manual/en-jp/files/DOC1090580.pdf#page=30)
- [SMC: IDFA operation manual DOC1090580, troubleshooting](https://www.smcworld.com/upfiles/manual/en-jp/files/DOC1090580.pdf#page=37)
- [SMC: IDFA operation manual DOC1090580, maintenance safety](https://www.smcworld.com/upfiles/manual/en-jp/files/DOC1090580.pdf#page=31)
- [Hanxing: Dimensions, terminals and mounting](https://www.hanxingcapacitor.com/resources/dimensions-terminals-mounting/)
- [Hanxing: CBB65 air conditioner capacitor](https://www.hanxingcapacitor.com/products/cbb65-air-conditioner-capacitor/)
- [Hanxing: Single vs dual run capacitors](https://www.hanxingcapacitor.com/resources/single-vs-dual-run-capacitors/)
