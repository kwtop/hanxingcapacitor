---
type: "update"
existing_url: "https://www.hanxingcapacitor.com/resources/fan-blower-motor-capacitor-selection/"
status: "ready-for-human-publishing"
seo_title: "Fan and Blower Motor Capacitors by Fitted Motor Model"
meta_description: "Match fan and blower motor capacitors by fitted motor and OEM parts list. Compare PSC and ECM, 7.5 vs 8 µF tolerance, and approved 370 to 440 VAC changes."
suggested_slug: "fan-blower-motor-capacitor-selection"
primary_keyword: "fan and blower motor capacitors"
supporting_keywords: ["blower motor capacitor replacement", "PSC blower motor run capacitor", "range hood motor capacitor", "blower capacitor 370V to 440V replacement"]
target_region: "Global"
sources_checked: "2026-12-01"
author: "Frank"
author_role: "Content Researcher"
---

# How to replace fan and blower motor capacitors

## Quick Answer

Choose fan and blower motor capacitors from the fitted motor's specification and the equipment's service parts list, not from the old part's label alone. On a permanent split capacitor (PSC) motor, match the nominal µF, tolerance, AC voltage, frequency and run duty. An electronically commutated (EC) motor has no run capacitor to swap; you order its controller or motor assembly. Exhaust fans and range hoods may list a separate capacitor, a capacitor with its main harness, or a whole blower, so check model, serial and date code first. A 440 VAC part can serve a 370 VAC position only when the manufacturer approves it.

## Which motor is turning the wheel?

The equipment model and serial lead you to the original parts drawing; the nameplate on the motor driving the wheel tells you what is fitted now, and you compare the two. A previous repair can change the motor part number or supply arrangement without changing the equipment label, and if the references differ, the repair instructions for the fitted motor are the ones that apply.

Reading that nameplate, and anything else inside the housing, comes after isolation. Switch the fan or hood off at its disconnect or breaker and make sure nobody can switch it back on, then discharge the run capacitor as the equipment or capacitor maker instructs and confirm zero volts across its terminals with a meter before you touch a lead. A run capacitor can keep its charge after the power is off, and a wall switch or speed control is not isolation.

The wiring diagram shows you the duty of a PSC blower motor run capacitor. In a PSC motor, the run capacitor stays connected in the auxiliary winding circuit during normal operation and helps set the current phase relationship. That branch gives you the circuit position, the motor label or component specification gives you the value, and the parts list tells you which item the equipment maker lets you replace.

An EC motor, also called an ECM, commutates electronically. In the integrated example in [ebm-papst's technical FAQ](https://www.ebmpapst.com/us/en/support/faq.html), the same electronics convert incoming mains power for the DC side. So an AC supply marking does not settle the PSC vs ECM blower capacitor question, and on an EC unit you follow the fitted motor's service information for its module or motor assembly and any separately listed parts.

One fan family can ship with either motor. Greenheck offers optional Vari-Green EC motors on selected higher-volume SP and CSP ceiling exhaust fans, according to its [ceiling exhaust fan options FAQ](https://www.greenheck.com/resources/faqs/product-faqs/ceiling-exhaust-fans-faqs/ceiling-exhaust-fans-faqq2). Where a family has more than one motor option, the order record or serial shows which motor and control shipped, and you confirm those fitted references before ordering a service part.

An EC blower takes its speed command on a separate path. Greenheck's [QEID manual](https://content.greenheck.com/public/DAMProd/Original/10001/481954_QEIQEID_iom.pdf) describes a supplied speed dial or an external 0–10 VDC signal for the EC option. You need to know which one the field unit uses before you treat low speed as a motor fault, because that signal is part of the control circuit, not the motor's power input.

A service replacement can change the electrical specification. Greenheck's [SP-A190 parts page](https://www.greenheck.com/shop/browse-by-product-model/ceiling-exhaust-fans/sp-a/sp-a190) says its 277 V replacement motor option is no longer available. It lists a 115 V replacement route that needs transformer 383167 on a 277 V unit, plus an alternate fan route for 277 V service. The motor and supply arrangement are part of that repair, so a capacitor request written from a legacy supply designation leaves out the facts that decide it.

The same page lists SP-A190 power pack 918897 and repeats the transformer condition for an existing 277 V unit. If your service history names a power pack, trace that assembly's motor and supply arrangement before you rely on the old motor label in the equipment file. The installed motor's own circuit then shows which components are still serviceable one by one.

The symptom points to the circuit, not straight to a blower motor capacitor replacement. Low airflow can come from a control, the supply, the motor or the air path. Your technician notes which operating mode was affected and whether the fitted motor is the original or a listed successor, which ties the diagnosis to the circuit, whether that is a stand-alone PSC run capacitor or an electronic drive.

## Which service part does your exhaust fan or hood take?

The [Broan LP80 and LP110 service parts list, p. 8](https://www.broan-nutone.com/getmedia/3b74a131-9c63-4ef3-824e-d7731a25bb66/Guide-Installation-LP80-LP110.pdf?ext=.pdf) puts both capacitors at drawing key 4: capacitor 77001297 for the LP80 and 1100050 for the LP110. The key finds the part on the drawing; for blower capacitor part number matching, the model-specific number is what you order.

Blower assemblies are listed by model as well. The same guide pairs the LP80 with 97020043 and the LP110 with 1100048, each at the blower position. If a blower was replaced in service, your technician compares that reference with the parts list alongside the capacitor number. Two part numbers give you a far better service history than a note that names only the position or the airflow.

An erratic fan has more than one possible cause. Broan's troubleshooting section calls for checking that the blower wheel is secure on the motor shaft and that both turn freely, a check done with the power off. A binding shaft changes the repair. Once your technician has ruled out a mechanical cause and traced the fault to the capacitor circuit, the model-specific parts table identifies the exhaust fan motor capacitor or other electrical spare.

Some range hoods call for a companion capacitor with the blower. In the [Broan BW5030SSL and BW5036SSL service guide](https://broan-nutone.com/getmedia/a425d444-0ebf-49bd-bcdb-b826c591bedb/Installation-Guide-BW5030SSL-BW5036SSL.pdf), the motor/blower assembly is S1103298 and the capacitor is S1103300, and the note says to replace the capacitor whenever you replace that motor/blower assembly. So your service record names both the blower and the range hood motor capacitor for that repair, even though the capacitor has its own line in the table.

On a Broan EW46, the serial and date code pick the table. The second-generation capacitor-and-main-harness assembly S99271703 applies only when the serial number is 463202103220001 or later and the date code is 12C22PI1 or later; the first-generation table lists S99271685 when both fields fall before those thresholds. If one field points to each table, Broan should confirm the part before you order, using §15 of the [Broan EW46 installation guide](https://www.broan-nutone.com/getmedia/f9354bc5-12cb-40b9-b528-b126c466c5cf/Installation-Guide-EW46.pdf?ext=.pdf#page=11) and the [Broan EW46 product and parts page](https://broan-nutone.com/en-us/product/rangehoods/ew4630ss).

The EW46 split changes the electronic board and motor/blower numbers too. The first generation lists board S97021443 and blower S97021444; the second lists S97021532 and S97021533 for the same positions. Those references let your technician work out the fitted configuration when one assembly has already been replaced. When date and serial disagree, Broan needs both labels and the service history to name the repair.

| Documented equipment match | What the manual identifies |
| --- | --- |
| Broan LP80 and LP110 | Separately listed capacitors 77001297 and 1100050 at the same drawing key |
| Broan BW5030SSL and BW5036SSL | S1103300 capacitor called for when replacing S1103298 motor/blower assembly |
| Broan EW46 generation split | S99271685 or S99271703 capacitor-and-main-harness assembly, according to serial and date |

These tables give you the part identity and how far down the repair can go. A serial-specific assembly entry is enough to order the OEM replacement even where the table gives no separate capacitor rating. A substitute from another maker still needs the equipment or motor manufacturer's electrical requirements for that position. Once that requirement is known, we make fan and blower motor capacitors in the two run formats on our [fan and blower application page](https://www.hanxingcapacitor.com/applications/fans-and-ventilation/): CBB61 rectangular cases across a 250–450 VAC series range and CBB60 cylindrical cases across 110–450 VAC. Whichever side of fan capacitor rectangular vs cylindrical your unit needs, those are catalog ranges, not approvals for a Broan or Greenheck position.

## Which nominal capacitance and tolerance apply to this motor?

Your motor model is where the fan motor capacitor microfarad rating comes from. The [Regal Rexnord HVAC replacement motor catalog](https://static1.squarespace.com/static/62e82212c59a32421f3d7ea5/t/63c6c2c3c26f2957540badde/1673970386458/Regal%2BHVAC%3AR%2BReplacement%2BMotors%2BCatalog.pdf) lists the Century 942 fan/blower motor as a 115 V, 1/4 hp motor needing a 7.5 µF, 370 V capacitor. Supply voltage and capacitor rating sit side by side on one line and are clearly different numbers. Tolerance and any approved alternatives for your installation come from the current motor specification.

Supply voltage can change the value. In the [Century stock motor catalog entry for FSE6000](https://static1.squarespace.com/static/62e82212c59a32421f3d7ea5/t/6324d1053e238f3b0c90f678/1663357192942/Century_Stock_Motor_Catalog_1100.pdf#page=76), at the 1/3 hp high-speed (black lead) setting, Century lists 7.5 µF at a 208 V supply and 5 µF at a 230 V supply, both as 370 V capacitors. You need the fitted supply and the authorized speed setting before you pick the row.

On the same catalog page as the 942, the [Century 5-inch blower listing](https://static1.squarespace.com/static/62e82212c59a32421f3d7ea5/t/63c6c2c3c26f2957540badde/1673970386458/Regal%2BHVAC%3AR%2BReplacement%2BMotors%2BCatalog.pdf#page=73) gives a 5 µF, 370 V capacitor for the 115 V BL6519V1, a 1/4–1/6 hp motor. A request for "115 V, quarter horsepower" fits both descriptions and can bring back the wrong capacitor. The installed motor number, approved output and speed tap decide the row.

Your default is to keep the specified nominal. Your motor requirement gives the nominal and the allowed variation; a candidate's fan capacitor capacitance tolerance describes how far its real capacitance can sit from the number on its own label. Both go on your service sheet when you compare the specified part with a substitute the manufacturer has documented for the same circuit, and when you send us a replacement request, we work from that nominal and tolerance, not from a reading off the old part.

A reading of 7.70 µF could come from either a 7.5 µF or an 8 µF capacitor. If both labels specify ±5%, the first range is 7.5 µF × (1 ± 0.05) = 7.125–7.875 µF. The second is 8 µF × (1 ± 0.05) = 7.600–8.400 µF. They overlap from 7.600 to 7.875 µF. Choose the nominal capacitance in the approved motor or component specification, since the meter alone cannot tell you which replacement to order.

The edges show the difference. An 8.00 µF reading sits inside the 8 µF band but 0.125 µF above the 7.5 µF maximum. A tolerance band describes variation in a known part, while a reading from a degraded capacitor describes its present condition, and only the model marking or original documentation gives its intended nominal. Any reading is taken on a capacitor that has been isolated and discharged first.

Part of the 8 µF range never fits the original requirement at all. At ±5% it can reach 8.400 µF, a full 0.525 µF above the 7.5 µF upper limit of 7.875 µF, so one candidate reading inside the overlap hides that gap. When you compare offered parts, the approved nominal and tolerance decide whether the proposed specification matches.

More capacitance also changes the motor circuit. [Oriental Motor's guidance](https://faq.orientalmotor.com/can-i-use-capacitors-other-than-the-one-that-comes-with-the-ac-motor) links incorrect capacitance to torque loss, vibration and overheating in its AC motors. A fan built around a specified speed tap and airflow needs its original electrical setting restored. Our [capacitance and voltage guide](https://www.hanxingcapacitor.com/resources/capacitance-voltage-guide/) works the same arithmetic on a 20 µF part, 19–21 µF at ±5% and 18–22 µF at ±10%, and makes the same point: a wider tolerance is not permission to order a different nominal.

## When does 440 VAC fit a 370 VAC position?

When the motor or equipment manufacturer approves it. You match the original voltage or go higher within the approved specification, and never go lower. For a blower capacitor 370V to 440V replacement, the first question is whether the service instructions permit the higher rating for the original duty or name a specific substitute. The VAC on the case is the component's own rating; the motor circuit sets the voltage across the capacitor, and the equipment supply marking is a separate part of the match.

A 370-to-440 VAC substitution and a 7.5-to-8 µF change need separate approvals. Once the manufacturer accepts the voltage, you still check the specified nominal capacitance, tolerance, run duty, frequency, temperature and connection, and the candidate's body and connected terminals in the installed position.

Component documentation sometimes ties a rating to particular operating conditions. A quoted 440 VAC figure has to apply to that exact part, at its frequency and duty. On a ventilation fan with speed taps or several approved supply arrangements, you also need the right motor circuit position, which is why your service paperwork keeps the capacitor datasheet next to the motor and equipment references.

A dual marking needs a model reference behind it. If a listing says "370/440", the maker's documentation defines what that means on that capacitor and which conditions go with each number. A plain 370 VAC can falls short wherever the required minimum is 440 VAC, so for any blower capacitor voltage replacement you confirm which way the substitution runs before you compare the model's other ratings.

Temperature and installation still count. The replacement has to meet its fan capacitor temperature rating at the spot where it sits in the running hood or blower, and its connections and body have to suit that spot. We make [CBB61 fan run capacitors](https://www.hanxingcapacitor.com/products/cbb61-fan-capacitor/) in several electrical and connection options across 0.5–35 µF, and the model documentation gives the rating and configuration of each part. The series narrows your search once your motor specification is settled.

## What goes on the service sheet with the blower reference?

One service sheet keeps the match intact when a motor or part number is superseded. With the fitted motor label and the original equipment serial, your technician can see whether the repair follows the original blower, a replacement motor or a listed assembly. When a stand-alone film run capacitor is specified, we review our fan and blower capacitors against those approved circuit requirements.

| Match field | What proves it |
| --- | --- |
| Safe access | Power isolated at the disconnect or breaker, run capacitor discharged by the maker's method, zero volts confirmed before any reading or removal |
| Equipment and fitted motor | Exact model and serial, motor reference, supply configuration, and installed control type |
| Service part or assembly | Parts-list row, drawing position, and official supersession where given |
| Capacitor specification | Run circuit, specified nominal µF and tolerance, AC voltage, frequency, and duty |
| Substitution approval | Equipment or motor requirement permitting the change, candidate model data, and required installed conditions |

The fitted motor's specification belongs next to the service part on that sheet. With an approved stand-alone capacitor requirement in hand, send it to us with the original label and we will propose a matching run-capacitor model. When the parts list calls for a blower or controller assembly, that assembly reference goes to the equipment maker's parts desk with the model number.

## Frequently Asked Questions

### How do I match a new capacitor to an existing blower motor?

Start from three things: the fitted motor's full model, its approved capacitor specification and the equipment parts list. The OEM row shows whether the capacitor has its own service number or comes with a blower or other assembly. If the motor was changed, the replacement motor's documentation may call for a different capacitor. The old part's label helps only when you know its origin and circuit position.

### Do Broan LP80 and LP110 use the same capacitor?

No. The Broan service guide lists capacitor 77001297 for the LP80 and 1100050 for the LP110, both at drawing key 4. The key locates the capacitor on the drawing; the number you order is the one for your model, or any supersession Broan confirms. Both appear on page 8 of the [Broan LP80 and LP110 service parts list](https://www.broan-nutone.com/getmedia/3b74a131-9c63-4ef3-824e-d7731a25bb66/Guide-Installation-LP80-LP110.pdf?ext=.pdf).

### Can I use an ECM capacitor in a PSC blower?

No. A PSC blower needs its specified motor run capacitor. An electronically commutated motor controls commutation with electronics, and its service parts come from the fitted module or motor assembly. Some EC motors take AC mains at the input, so the supply marking does not settle it. The exact fitted motor and its circuit decide which replacement path applies, even when the blower housing looks the same.

### Can an 8 µF capacitor replace a 7.5 µF run part?

No, not unless the equipment maker approves 8 µF for that position. Use 7.5 µF when that is the motor's specified nominal. At ±5%, the two labels overlap between 7.600 and 7.875 µF, so one measured value can sit inside both bands, but the 8 µF part can still reach 8.400 µF. The documented motor requirement and the part's own label set the electrical match.

### Can a 440 VAC run capacitor replace a 370 VAC blower part?

Yes, when the equipment or motor manufacturer permits the higher voltage and the candidate meets the rest of the approved specification: nominal µF, tolerance, run duty, frequency, connection, installed temperature and fit. Going the other way, from 440 to 370 VAC, is never a safe default. Both VAC numbers are capacitor ratings, while the blower's supply designation is part of the separate motor check.

## Sources

- [ebm-papst: Technical FAQ](https://www.ebmpapst.com/us/en/support/faq.html)
- [Greenheck: Ceiling exhaust fans FAQ](https://www.greenheck.com/resources/faqs/product-faqs/ceiling-exhaust-fans-faqs/ceiling-exhaust-fans-faqq2)
- [Greenheck: QEI/QEID installation, operation and maintenance manual](https://content.greenheck.com/public/DAMProd/Original/10001/481954_QEIQEID_iom.pdf)
- [Greenheck: SP-A190 parts](https://www.greenheck.com/shop/browse-by-product-model/ceiling-exhaust-fans/sp-a/sp-a190)
- [Broan-NuTone: LP80 and LP110 installation guide](https://www.broan-nutone.com/getmedia/3b74a131-9c63-4ef3-824e-d7731a25bb66/Guide-Installation-LP80-LP110.pdf?ext=.pdf)
- [Broan-NuTone: BW5030SSL and BW5036SSL installation guide](https://broan-nutone.com/getmedia/a425d444-0ebf-49bd-bcdb-b826c591bedb/Installation-Guide-BW5030SSL-BW5036SSL.pdf)
- [Broan-NuTone: EW46 installation guide, replacement parts](https://www.broan-nutone.com/getmedia/f9354bc5-12cb-40b9-b528-b126c466c5cf/Installation-Guide-EW46.pdf?ext=.pdf#page=11)
- [Broan-NuTone: EW46 range hood product and parts page](https://broan-nutone.com/en-us/product/rangehoods/ew4630ss)
- [Regal Rexnord: HVAC/R replacement motors catalog](https://static1.squarespace.com/static/62e82212c59a32421f3d7ea5/t/63c6c2c3c26f2957540badde/1673970386458/Regal%2BHVAC%3AR%2BReplacement%2BMotors%2BCatalog.pdf)
- [Century: Stock motor catalog 1100, FSE6000 entry](https://static1.squarespace.com/static/62e82212c59a32421f3d7ea5/t/6324d1053e238f3b0c90f678/1663357192942/Century_Stock_Motor_Catalog_1100.pdf#page=76)
- [Regal Rexnord: HVAC/R replacement motors catalog, Century 5-inch blower listing](https://static1.squarespace.com/static/62e82212c59a32421f3d7ea5/t/63c6c2c3c26f2957540badde/1673970386458/Regal%2BHVAC%3AR%2BReplacement%2BMotors%2BCatalog.pdf#page=73)
- [Oriental Motor: Can I use capacitors other than the one that comes with the AC motor?](https://faq.orientalmotor.com/can-i-use-capacitors-other-than-the-one-that-comes-with-the-ac-motor)
- [Hanxing: Fans and ventilation](https://www.hanxingcapacitor.com/applications/fans-and-ventilation/)
- [Hanxing: Capacitance and voltage guide](https://www.hanxingcapacitor.com/resources/capacitance-voltage-guide/)
- [Hanxing: CBB61 fan capacitor](https://www.hanxingcapacitor.com/products/cbb61-fan-capacitor/)
