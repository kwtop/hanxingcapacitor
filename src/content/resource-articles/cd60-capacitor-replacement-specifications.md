---
type: "update"
existing_url: "https://www.hanxingcapacitor.com/resources/cd60-capacitor-replacement-specifications/"
status: "ready-for-human-publishing"
seo_title: "CD60 Capacitor Replacement for a Switched Start Circuit"
meta_description: "A CD60 replacement must suit the pump or compressor’s starting circuit. The approved cutoff, µF range, AC rating and duty limits matter as much as case size."
suggested_slug: "cd60-capacitor-replacement-specifications"
primary_keyword: "CD60 capacitor replacement"
supporting_keywords: ["CD60 AC motor start capacitor", "CD60 500 µF 300 VAC", "CD60 tolerance and temperature", "CD60 capacitor production lead time"]
target_region: "Global"
sources_checked: "2026-12-01"
author: "Frank"
author_role: "Content Researcher"
---

# How to specify a CD60 capacitor replacement for a motor start circuit

## Quick Answer

A CD60 capacitor replacement has to match the approved AC motor start circuit, including the device that cuts the capacitor out once the motor is up to speed. The fitted motor and its starting switch or controller give you the allowed capacitance range, AC voltage at the capacitor, starting duty and connection. If the position stays connected while the motor runs, it needs the equipment's specified run capacitor, not a CD60.

Our P038 photograph shows 500 µF, 300 VAC, 50/60 Hz and ±5%. For an order, the exact model's datasheet confirms production tolerance and timing, and the drawing, sample and batch inspection must name that same build.

## Which CD60 capacitor replacement fits the pump or compressor?

Start with the parts list. The pump or compressor parts list gives the CD60 replacement for the motor and starting device actually fitted. If you are buying a CD60 capacitor for pump motor starting, the pump service manual often assigns the motor and supply version to a specific control box, and the box wiring drawing then shows which component sits where. Our [pump capacitor applications page](https://www.hanxingcapacitor.com/applications/pumps-and-water-systems/) shows the run and start positions side by side.

The starting mechanism can sit in the motor, in a separate control box or in an approved accessory kit. Some pumps carry a start switch on the motor; others need the right starting assembly in its own enclosure. Write the motor, supply version and control-box or kit revision next to the original capacitor reference on your order. An OEM supersession for the complete starter often gives you a different service option from buying a loose capacitor, and you only see it if those references are there.

Pentair's [Pentek IntelliSafe specifications](https://www.pentair.com/en-us/products/residential/water-supply-disposal/water-supply-pumps/pentek-intellisafe.html) show why the controller model matters. The grinder-pump modules come in two full-load current ranges, 5–25 A and 15–30 A, and Pentair describes start-capacitor monitoring and protection when the pump fails to start. The two ranges overlap at 15–25 A, so a 20 A motor could sit under either module. Identify the controller actually installed, take the replacement from its approved parts list, and check the capacitor's electrical and duty limits on the document for that exact part.

Compressors work the same way. An HVAC unit may use a run capacitor on its own, or add an intermittent start capacitor, such as a CD60 compressor start capacitor, with a relay or other switching device. Order a start part for a unit that only has a run position and you have bought the wrong component.

The unit schematic and the compressor make and model show you which position is run and which is switched. The approved accessory entry tells you whether the capacitor is sold separately from the relay or only as part of a kit. Our [HVAC application notes](https://www.hanxingcapacitor.com/applications/hvac-and-refrigeration/) list the information we need for each position.

## How do you read 500 µF and 300 VAC against the series range?

P038 is a photo of a blade-terminal CD60 sample marked 500 µF ±5%, 300 VAC, 50/60 Hz and −40 °C/70 °C/21. A photo is not a part number: if you order a CD60 500uF 300VAC capacitor, the current orderable model ties those figures to a datasheet, drawing and test report. You can request the document for an individual model on our [CD60 motor start capacitors](https://www.hanxingcapacitor.com/products/cd60-start-capacitor/) series page.

| Field used in a purchase | General CD60 information on the series page | P038 photographed marking |
| --- | --- | --- |
| Capacitance and AC voltage | 20–1500 µF and 110–330 VAC across the series | 500 µF and 300 VAC |
| Capacitance tolerance | ±10% or ±20% in the catalog | ±5% |
| Frequency | 50/60 Hz in the series table | 50/60 Hz |
| Catalog temperature range and sample climatic category | −20 to +65 °C in the catalog | −40 °C/70 °C/21 on the sample label |
| Connection | Blade terminals or wire leads, depending on model | Two visible blade terminals |
| Timing | Model-specific information is needed | The visible marking supplies no permitted maximum on-time or restart limit |

The nominal value can stay at 500 µF while the CD60 capacitor tolerance changes the production window a lot. Multiply 500 by one minus and one plus the tolerance and you get the bounds below, using the photographed ±5% as the reference. The same arithmetic lets you read a datasheet against an equipment parts list that states the permitted range directly.

| Tolerance at 500 µF | Calculated bounds | Decision when the approved requirement is 475–525 µF |
| --- | --- | --- |
| ±5% on the current model datasheet | 475–525 µF | This clears the capacitance interval check. The remaining electrical, duty and fit requirements still apply. |
| ±10% on the current model datasheet | 450–550 µF | The manufacturer's permitted production extends 25 µF past each approved limit. A test of one unit does not change those production limits. |
| ±20% on the current model datasheet | 400–600 µF | The permitted production extends 75 µF past each approved limit. You need a different documented specification to meet the selected interval. |

Put the equipment's approved lower and upper capacitance next to the supplier's guaranteed production limits. A sample that measures 505 µF tells you about that one specimen; it says nothing about the rest of the lot if the datasheet allows ±20%. For purchasing approval, the whole production range on the datasheet has to sit inside the equipment limits. Check duty and construction on the same model before you compare prices.

The AC rating applies at the capacitor terminals, not at the mains plug. If you want a different CD60 capacitor voltage rating, the equipment maker or your engineer has to approve the offered build for that start branch, using the motor specification and its switching conditions. That approval covers the original starting function, the allowed capacitance interval and the switch-on and rest limits. A bigger voltage number on the label settles none of those. Nor does it tell you whether the larger case still fits.

## CD60 AC vs DC electrolytic capacitor: what separates the two?

Our CD60 AC motor start capacitor is an aluminum electrolytic design built for that duty. A start branch needs a part rated for alternating voltage and nonpolar service, which is what a CD60 non polarized electrolytic capacitor provides. A general polarized DC electrolytic has a marked polarity for its DC circuit and is not rated for the alternating voltage across a start branch. A DC part with the same microfarads and the same voltage number is still the wrong part. The offered model has to state AC motor-start duty.

[IEC 60252-2](https://webstore.iec.ch/en/publication/1157) covers motor start capacitors for asynchronous motors on single-phase mains. Its scope includes motor-start electrolytic capacitors with a nonsolid electrolyte, as well as certain film and paper designs. "Electrolytic" describes the construction; the application rating is what tells you the part is meant to run across the AC voltage in this circuit. The permitted energized time and rest still come only from the exact model's specification.

By contrast, [IEC 60384-4:2016, Edition 5](https://webstore.iec.ch/en/publication/25648) covers fixed aluminum electrolytic capacitors intended mainly for DC use in electronic equipment. A CD60 replacement needs an AC motor-start rating and documents for the proposed part in the switched branch.

A CD60 works intermittently. If the starting relay or switch fails to drop it out, a new capacitor in the same branch meets the same fault and fails the same way. Your equipment team can check the switching and compare the required timing with the offered model using [our CD60 timing guide](https://www.hanxingcapacitor.com/resources/cd60-start-capacitor-duty-cycle/).

## Which temperature and connection does the offered model meet?

Keep both temperature figures. P038 shows −40 °C/70 °C/21, while the series table gives a CD60 capacitor temperature range of −20 to +65 °C. The 21 is the damp-heat category in days, as [our capacitor label guide](https://www.hanxingcapacitor.com/resources/read-motor-capacitor-label/) explains. Your equipment engineer needs the temperature definition, operating limits and the voltage or duty conditions that go with them for the exact model on the quotation.

If the quoted datasheet and the sample label give different CD60 tolerance and temperature figures for one part number, get a written clarification before you approve anything. Purchasing holds the approval until we identify the applicable revision and send a sample and label that match it. The equipment engineer then compares those limits with the actual temperature around the installed capacitor, and the warehouse follows the model's own storage conditions where they apply.

Our CD60 series comes with blade terminals or wire leads. A CD60 capacitor with blade terminals takes the specified mating connector at the case, and its drawing should give blade width, thickness, positions and the overall height with the approved connector pushed on.

For CD60 capacitor wire leads, the drawing needs the exit point, finished lead length, conductor termination and the route to the approved junction. If your control box holds the original capacitor in a clamp or pocket, the fitted drawing must show body and terminal clearance with the enclosure closed. Measuring the bare cylinder covers only half of that check.

Our [published CD60 case range](https://www.hanxingcapacitor.com/products/cd60-start-capacitor/) runs from approximately 34 × 60 mm to 63 × 110 mm across the series, diameter by height. That is a rough screen, nothing more. If you ask for CD60 capacitor custom dimensions, we treat the case size as a proposal we review, with its dimensions, fit and model limits confirmed on the drawing. A smaller body helps in a tight control box only if that construction still meets the electrical and timing requirements and mounts at the approved points.

Through our [OEM process](https://www.hanxingcapacitor.com/oem/) we review mechanical and electrical changes before quotation and take artwork for the selected model. A CD60 capacitor custom label should carry the agreed electrical rating and the part or batch reference, within the marking rules for that model. The drawing defines a new case or terminals, with the approved artwork revision beside it. Your receiving staff can then see what changed and match packing and reports to the right stock item.

## How do you tie a CD60 quote and lead time to dated approvals?

We supply HAN XING CD60 motor start capacitors. The brand belongs to Hangzhou Zebang Refrigeration Equipment Co., Ltd., and our factory is in Pingxiang County, Xingtai, Hebei, as listed in [our company and factory information](https://www.hanxingcapacitor.com/about/).

If you want a second Chinese source, check the CD60 entries under Published Families in our [Chinese motor capacitor manufacturer comparison](https://www.hanxingcapacitor.com/resources/motor-capacitor-manufacturers-china/). Send the same pump or compressor specification to each candidate and ask for its orderable CD60 part number, production location, duty limits and dimensional drawing. The quotation should name the legal seller and link that model to the sample and report. A catalog entry is a lead; only the completed model paperwork shows what a seller can supply for your circuit.

For CD60 capacitor wholesale orders, our [buying FAQ](https://www.hanxingcapacitor.com/faq/) sets a total minimum order of 5,000 pieces across mixed models, and the written quotation confirms the CD60 capacitor minimum order quantity accepted for each model. Line up voltage, tolerance, start duty, terminal type, case and artwork before you compare each CD60 capacitor price, because the cheaper line is often the ±20% part or a different terminal. Compare sample preparation, setup, packing and shipment to the same named delivery point in the same currency.

We quote the CD60 capacitor production lead time for your model, quantity, artwork and packing, and we list sample preparation, production and transport as separate periods in our [CD60 ordering information](https://www.hanxingcapacitor.com/products/cd60-start-capacitor/).

The clock needs a start. Your order confirmation should name it, such as sample or drawing approval or a payment milestone, and say what counts as production complete. When a quote depends on several approvals, your planner needs to know whether the last open approval starts the period and whether days are business or calendar days. Two quotes that both say "30 days" can span different periods. Under a five-day working week, 30 business days spans roughly six calendar weeks before holidays, while 30 calendar days is just over four weeks.

Use the sample schedule to plan your fit and electrical review; the written quote sets the production start after the required approvals. If you change the case, terminals or artwork during sampling, we confirm in writing which approval and production dates move. Record the agreed dates with the quantity and packing revision for that model.

Stock is different. If a supplier offers a configuration from stock, you need the quantity of that exact model and the date it can be handed over. A line that needs a new case or connector has its own approval and production timing, even when both lines sit on the same quotation.

## What should the sample and batch reports identify?

We provide free test samples for eligible models, and [our buyer FAQ](https://www.hanxingcapacitor.com/faq/) sets out how CD60 capacitor sample order terms are confirmed. The sample drawing and CD60 capacitor datasheet support model approval. A CD60 capacitor batch test report records results for the lot we identify, with the method, measurement conditions and acceptance limits described in [our inspection report guide](https://www.hanxingcapacitor.com/resources/motor-capacitor-inspection-report-checklist/). If you approve a new case, terminal layout or label during sampling, that production revision has to appear on both the report and the order.

| Approval check | What the buying file should identify |
| --- | --- |
| Match the approved start assembly | Motor, equipment revision, switch or controller reference, start-capacitor position and OEM part reference |
| Compare rated limits | AC voltage, frequency, labeled capacitance interval, temperature and written limits for that starting duty |
| Verify the sample build | Supplier model, case drawing, connection revision, artwork and part markings |
| Agree on production inspection | Specified tests and measurement conditions, limits, lot identifier and actual results needed for this order |
| Set the order and delivery conditions | Quantity per model, dates and approvals that start the production period, packing terms and delivery point |

When your start assembly and model requirements are settled, send them through our [CD60 model document request](https://www.hanxingcapacitor.com/products/cd60-start-capacitor/). We return a datasheet, a fitting drawing and written timing limits for the same proposed part, so your equipment team reviews three documents that describe one build.

## Frequently Asked Questions

### Is the pictured CD60 500 µF 300 VAC sample already identified as a current order number?

No. P038 is a photo of a 500 µF, 300 VAC CD60 sample with ±5% tolerance and a 50/60 Hz marking. Use it to describe the rating and physical format you need. Before approving a sample or production quantity, get the current orderable model that ties the proposed build to its datasheet, terminal drawing and starting limits.

### Which capacitor should I buy if the pump parts list describes a complete starting control box?

Usually the box, not a loose capacitor. Buy a separate CD60 only when the equipment documents identify the part and allow component-level replacement. A controller can combine starting and protection functions, and its exact revision decides which parts it accepts. The motor nameplate and control-box model identify the assembly; compare the old capacitor label with the approved replacement reference for it.

### Can I substitute a 300 V polarized DC capacitor for a 300 VAC CD60?

No. A 300 VAC CD60 start branch needs an AC-rated motor start capacitor qualified for the equipment's switching duty, and a 300 V polarized capacitor is built for DC service. Use the approved CD60 model with the stated AC voltage, capacitance limits and duty for that branch. The drawing and parts list show the permitted connection for the replacement.

### What dates should appear on a CD60 production quotation?

At least two: the production period and the specific approval or payment that starts it. Add sample preparation and, where included, the intended dispatch or transport date. A custom case or label can carry its own dated approval. Tie every date to the quoted CD60 model and quantity, so purchasing schedules the right order line and does not plan stock around the wrong one.

### Does the CD60 series temperature range override the marking on P038?

No. P038 shows a climatic category of −40 °C/70 °C/21 for that photographed sample, while the CD60 series table lists −20 to +65 °C as the catalog range. Neither one decides your order. Get the operating temperature limits and duty conditions for the exact offered model, then compare them with the temperature measured where the capacitor is installed.

## Sources

- [HAN XING: Pump capacitor applications page](https://www.hanxingcapacitor.com/applications/pumps-and-water-systems/)
- [Pentair: Pentek IntelliSafe specifications](https://www.pentair.com/en-us/products/residential/water-supply-disposal/water-supply-pumps/pentek-intellisafe.html)
- [HAN XING: HVAC application notes](https://www.hanxingcapacitor.com/applications/hvac-and-refrigeration/)
- [HAN XING: CD60 motor start capacitors](https://www.hanxingcapacitor.com/products/cd60-start-capacitor/)
- [IEC Webstore: IEC 60252-2](https://webstore.iec.ch/en/publication/1157)
- [IEC Webstore: IEC 60384-4:2016, Edition 5](https://webstore.iec.ch/en/publication/25648)
- [HAN XING: CD60 timing guide](https://www.hanxingcapacitor.com/resources/cd60-start-capacitor-duty-cycle/)
- [HAN XING: Capacitor label guide](https://www.hanxingcapacitor.com/resources/read-motor-capacitor-label/)
- [HAN XING: OEM process](https://www.hanxingcapacitor.com/oem/)
- [HAN XING: Company and factory information](https://www.hanxingcapacitor.com/about/)
- [HAN XING: Chinese motor capacitor manufacturer comparison](https://www.hanxingcapacitor.com/resources/motor-capacitor-manufacturers-china/)
- [HAN XING: Buying FAQ](https://www.hanxingcapacitor.com/faq/)
- [HAN XING: Inspection report guide](https://www.hanxingcapacitor.com/resources/motor-capacitor-inspection-report-checklist/)
