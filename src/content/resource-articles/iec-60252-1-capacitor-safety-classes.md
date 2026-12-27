---
type: "update"
existing_url: "https://www.hanxingcapacitor.com/resources/iec-60252-1-capacitor-safety-classes/"
status: "ready-for-human-publishing"
seo_title: "Motor Capacitor Safety Classes and IEC 60252 Coverage"
meta_description: "Compare IEC 60252 safety classes and older P markings, then verify your model's overpressure clearance, CE Declaration of Conformity and CQC certificate."
suggested_slug: "iec-60252-1-capacitor-safety-classes"
primary_keyword: "motor capacitor safety classes"
supporting_keywords: ["IEC 60252-1 vs IEC 60252-2", "motor capacitor P1 P2 markings", "motor capacitor overpressure protection clearance", "motor capacitor certificate model coverage"]
target_region: "Global"
sources_checked: "2026-12-01"
author: "Frank"
author_role: "Content Researcher"
---

# Motor capacitor safety classes under IEC 60252

## Quick Answer

Motor capacitor safety classes tell you how a qualified capacitor is meant to behave when it fails. If your equipment requires an open circuit after a failure, look for documented S2 protection for the exact part, rather than a general self-healing claim. IEC 60252-1 maps the old P0, P1 and P2 designations to S0, S1 and S2; S3 has its own segmented-film requirement. A dedicated start capacitor needs a separate review under Part 2. For a can with an overpressure disconnector, the required travel must still be free after you fit the wires and close the lid.

## Which part of IEC 60252 belongs on the purchase order?

To choose between IEC 60252-1 and IEC 60252-2, look at what the capacitor does once the motor is up to speed. A run capacitor can help start the motor and then stay connected. A dedicated start capacitor, by contrast, comes out of circuit after acceleration. If your motor uses both, list them separately. Our [start and run capacitor guide](https://www.hanxingcapacitor.com/resources/start-vs-run-capacitors/) shows why you need the winding diagram, not just a picture of the two cans in the box.

[IEC 60252-1:2010+A1:2013](https://webstore.iec.ch/en/publication/1154) covers capacitors on asynchronous motor windings supplied by a single-phase system up to 100 Hz, as well as the arrangement it describes for running a three-phase asynchronous motor from a single-phase system. Its scope names paper and plastic-film dielectrics or combinations of the two, with rated voltages up to and including 660 V. That 660 V is the limit of the standard's stated scope. The voltage you can buy and use is the rating on your model documents.

[IEC 60252-2:2010+A1:2013](https://webstore.iec.ch/en/publication/1157) covers motor start capacitors for asynchronous motor windings supplied by a single-phase system at mains frequency. It covers the stated metallized film and paper constructions and non-solid electrolytic start capacitors, also up to 660 V. The [Part 2 amendment to clause 3.29](https://cdn.standards.iteh.ai/samples/19524/66b4cef6484143f583c0aad607c6963b/IEC-60252-2-2010-AMD1-2013.pdf) excludes electrolytic capacitors from its definition of safety protection classes. So for a Part 2 electrolytic start capacitor, you need to check the tests that apply to that construction and its switching duty, even if it sits next to an S-marked film run capacitor.

On a dual-capacitor assembly, put the start capacitor and its switching arrangement on one line of the equipment specification and the continuous run part on another. Each line needs the ratings and construction you require for that position. An invoice that says only “IEC 60252” can't tell you which part, edition or tests the manufacturer used when it qualified either component, so it doesn't define your IEC 60252 motor capacitor requirements.

This also catches a common mix-up with capacitors on the same drawing. The nearby supply filter or the one on the drive board may have a similar case and connector. Follow its connections: if it sits on the power supply or the drive rather than on the winding in the arrangement the standard describes, don't carry the winding capacitor's class or standard over to it.

## What do S0, S1, S2, S3 and the old P marks tell you?

The [2013 amendment to IEC 60252-1, clause 3.22](https://preview.sist.si/sist-preview/19523/9989f6fa1a4948f897bb83382ed4a419/IEC-60252-1-2010-AMD1-2013.pdf) tells you how to read the old P1 and P2 markings on motor capacitors. When choosing a safety class, start with what your equipment can tolerate at that position. If a short across the capacitor would defeat the protection your design relies on, S1 won't meet a specification that calls for open-circuit failure.

| Class | Former designation in the amended IEC text | What the class describes |
| --- | --- | --- |
| S0 | P0 | No specific failure protection is assigned under this classification. |
| S1 | P1 | The capacitor can fail open or short circuit, with the specified protection against fire and electric shock. |
| S2 | P2 | The capacitor is designed to fail open, with the specified protection against fire and electric shock. |
| S3 | The text gives no former P code | A segmented-film construction with protection against fire and shock and less than 1% of rated capacitance remaining in the prescribed failure outcome. |

An open capacitor can still leave a machine unable to start or running without its intended auxiliary-winding circuit. Your equipment engineer needs to check what the motor and its protection do in that state. For a part specified as S1, S2 or S3, ask for qualification for the actual construction and IEC edition. Clause 5.16 of the amendment gives different test routes according to how the capacitor provides its protection; a routine reading on a shipment won't show you the same thing.

Our [CBB65 product photographs](https://www.hanxingcapacitor.com/products/cbb65-air-conditioner-capacitor/) show a 20 µF, 450 VAC sample. The [label close-up](https://www.hanxingcapacitor.com/resources/cbb65-capacitor-temperature-ratings/) shows both C and P1. The P1 on that sample is the older protection designation. Record C separately. It identifies the operation class, which describes the capacitor’s probable life under rated conditions. Neither mark on a photograph tells you which suffix and construction a supplier is quoting now.

What should you do with an old P2 on a return? Use the cross-reference to frame the request, then match the current model, ratings, drawing revision and qualification paperwork before approving the replacement. If the offered part says P2 too, the marking helps you identify it, but it won't settle whether the relevant edition and construction match your equipment's requirements.

## What does self-healing establish about the safety class?

A self-healing film capacitor can recover electrically after a localized breakdown of its dielectric. The [IEC 60252-1 definitions for self-healing and segmented film](https://cdn.standards.iteh.ai/samples/17748/165456b63a394258b3b13529864a43e0/IEC-60252-1-2010.pdf) distinguish that recovery from an electrode pattern designed to isolate sections after local faults. Some sales sheets say “self-healing” and give no safety class. Self-healing describes how the film behaves. On its own, it tells you nothing about which S code to put on the purchase order.

For S3, look for the segmented-film construction and the prescribed destruction-test result, including residual capacitance below 1% of the rated value in the specified failure outcome. That threshold says what should remain after the test. It is not the capacitance tolerance at delivery, and it doesn't replace the rated capacitance your motor needs in operation.

The amendment gives an S1 or S2 motor capacitor with overpressure disconnector protection a different test route. Qualification follows the design. If the replacement retains the same µF and VAC but changes the winding, can, cover or disconnector, have the supplier identify which qualification covers the revised construction. A spot capacitance check can find the wrong rating in a box of parts; it can't tell you how a part will fail.

## How much space does an overpressure disconnector need?

Give it the movement called for on the drawing for the actual capacitor, in the direction the drawing specifies. In some protected metal cans, internal pressure raises the cover or extends the can to break an internal connection. The terminals can move with it. The space you need to reserve is the path the moving parts take, including the installed connections, rather than a general gap above the body.

When you calculate the clearance for an overpressure disconnector, the reference surface on the movement drawing may not be the one used for the overall installed height. Find the nearest obstruction from the specified surface and subtract the tolerances that close the gap: a higher seated connector, a lower shield or a shifted bracket, for example. A drawing with lots of white space around the unconnected can doesn't help if the connector projects into the movement path when the equipment is wired.

**Example:** Assume the capacitor drawing calls for 12 mm of free movement above the cover. There is 13 mm to the wire restraint at nominal dimensions, but the highest connector position and lowest restraint position leave only 10 mm. The worst permitted build is 2 mm short, even though the nominal drawing appears to pass. If you move the restraint, check its position and the routed wire against the same movement drawing before signing off the new layout.

The lid is not always the closest feature. A rib, terminal boot, stiff lead or cable tie may get in the way first. Our [dimensions and mounting guide](https://www.hanxingcapacitor.com/resources/dimensions-terminals-mounting/) shows which parts of the installed envelope to capture. If you haven't received a movement drawing for the part on the quote, get it before you approve an enclosure that relies on the disconnector.

The person signing the fit check should be able to point to the part drawing, the required movement and the feature that sets the smallest installed gap. Put those on the approval drawing with the final bracket, fastener and wiring positions. If only the harness changes on a later build, that record makes it clear which gap to check again without reopening the entire capacitor specification.

## How can you verify CE, CQC and material paperwork for one model?

Start with the suffix on the line you're about to order. The declaration, certificate or report has to cover the model and construction represented by that suffix. For CE and CQC documentation, our [manufacturing and quality guidance](https://www.hanxingcapacitor.com/factory/) lists the covered models, certificate number, issuer and destination among the details to request. If the document uses a family name, ask for the annex or model rules that show your rating and construction within the family. A certificate can be genuine and still cover only a different version.

Where the [EU Low Voltage Directive](https://single-market-economy.ec.europa.eu/sectors/electrical-and-electronic-engineering-industries-eei/low-voltage-directive-lvd_en) applies, Article 15 and Annex IV of Directive 2014/35/EU set out the declaration and its contents. Look for the signed EU Declaration of Conformity, the responsible manufacturer and equipment identity, and the legislation and standards or specifications it names. Under Article 6 the manufacturer draws up the declaration and affixes the CE mark after the applicable conformity assessment demonstrates the safety objectives. A logo on a case isn't a substitute for knowing what the signed document covers.

If you declare conformity for the whole appliance as the equipment manufacturer, keep the approved capacitor on the component list with the supporting part documents. If a component declaration is available and covers the part fitted, keep it with that list. The appliance file has to follow the build actually delivered, including a switch to another suffix after the drawings were released.

The China Quality Certification Centre describes [CQC Mark certification](https://www.cqc.com.cn/www/en/col2173/index.html) as a voluntary product certification service. Its [motor capacitor certification rules](https://www.cqc.com.cn/www/upload/file/2025-12/col1008/1765445722172.pdf) give category 002019 under GB/T 3667.1-2016 for run capacitors and category 002024 under GB/T 3667.2-2016 for start capacitors. Work from the appropriate category to the certificate and any annex; match the holder, model and ratings to the offered part.

A family name alone is particularly risky when the supplier changes construction or plant. The CQC rules use factors such as rated voltage, construction and manufacturing site to define the application unit; self-healing and non-self-healing products are separate units. Under section 5.3, specified changes to listed critical items require a change application, with samples or written evidence as required. For a certified build, look for CQC's approval before accepting the revised version under the certificate.

Use the [CQC certificate search](https://www.cqc.com.cn/www/col5/index.html) to check current status rather than relying on a PDF received with an old order. Select the CQC certificate option and use the number, organization name or certificate QR code as applicable. Compare the returned holder and scope with the annex and your order, and record the lookup date. When receiving sees a changed suffix, they will know which document to ask you to revisit.

RoHS paperwork answers a material question. The [European Commission's RoHS overview](https://environment.ec.europa.eu/topics/waste-and-recycling/rohs-directive_en) describes restricted substances for covered electrical and electronic equipment and links to exemptions. Ask which models or materials the motor capacitor material declaration covers, when it was issued, and whether it relies on an exemption. Wire insulation, plating, filler or formulation can change while the series name stays the same. When that happens, review the material statement along with any affected declaration or certificate.

## What should the approved order say?

The order file should leave the next buyer able to identify the same part without calling the engineer who approved it. Put the exact part number and drawing revision on the order, then attach the actual rating and protection documents. We ask for the equipment position and destination because those are the quickest ways to find which drawing, data sheet, report or certificate you need to review.

| Requirement | What you need in the order file |
| --- | --- |
| Circuit and standard | Equipment and motor position, run or switched start duty, construction, rated voltage and frequency, and the applicable part and edition of the standard. |
| Failure protection | The required class, supporting qualification and the exact construction or variant it covers. |
| Installed movement | The capacitor drawing, required travel and minimum free space with the fasteners, connected wiring and cover in place. |
| Conformity and materials | Responsible manufacturer or certificate holder, exact models and ratings covered, any issuer check and the applicable material statement. |
| Operation class | The life class, if specified, on its own line with the associated rated conditions. |

Send the equipment drawing, motor circuit and required class with the part number or rating you're buying. Our [buying guide](https://www.hanxingcapacitor.com/buying-guide/) lists the destination and documents to include. Before you release the order, make sure the document with the protection claim and the drawing your assembly team will fit both refer to the part on that line.

## Frequently Asked Questions

### Can I use an older P2 mark to establish S2 coverage?

Use P2 as a reference, not as proof for the next purchase. The amended IEC 60252-1 definitions identify P2 as the former designation for S2. A photo confirms what's printed on the pictured part. To approve the replacement, check the current part number and rating against the documents for the offered construction and the IEC edition they cite.

### Does a self-healing mark give me a specific safety class?

No. Self-healing describes electrical recovery after a local dielectric breakdown; the IEC safety class describes the failure protection of the qualified construction. For S3 under IEC 60252-1, look for segmented film and the prescribed residual-capacitance result in the applicable qualification. Record the report reference against the exact capacitor model instead of relying on the wording on a family label.

### How much clearance does an overpressure disconnector need in a closed enclosure?

Use the free travel specified on the drawing for the exact capacitor. Measure in its direction of movement, from the maker's datum to the nearest obstruction with the connector seated, wires routed and enclosure closed. The smallest gap allowed by the assembly drawings must still meet the requirement. A connector or restraint can limit travel before the lid does.

### Can an EU declaration or CQC certificate list a family instead of my exact suffix?

Yes, if the family definition or annex includes the exact suffix, rating and construction you're buying. Check the responsible manufacturer or certificate holder and any limits that affect coverage. For CQC, check current status with the issuer. Keep the model-to-document reference with the order so a new suffix doesn't slip through on the strength of the old certificate.

### Does an electrolytic start capacitor use the same S classes?

No. The amended IEC 60252-2 definition of safety protection classes excludes electrolytic capacitors. For an electrolytic motor start capacitor, use the applicable Part 2 requirements and the model's approved starting and switching duty. If the motor also has a separate film run capacitor, verify the required protection for that run position under its own specification.

## Sources

- [IEC: IEC 60252-1 AC motor capacitors, general](https://webstore.iec.ch/en/publication/1154)
- [IEC: IEC 60252-2 AC motor capacitors, motor start capacitors](https://webstore.iec.ch/en/publication/1157)
- [iTeh Standards: IEC 60252-2:2010/AMD1:2013 sample](https://cdn.standards.iteh.ai/samples/19524/66b4cef6484143f583c0aad607c6963b/IEC-60252-2-2010-AMD1-2013.pdf)
- [SIST: IEC 60252-1:2010/AMD1:2013 preview](https://preview.sist.si/sist-preview/19523/9989f6fa1a4948f897bb83382ed4a419/IEC-60252-1-2010-AMD1-2013.pdf)
- [iTeh Standards: IEC 60252-1:2010 sample](https://cdn.standards.iteh.ai/samples/17748/165456b63a394258b3b13529864a43e0/IEC-60252-1-2010.pdf)
- [European Commission: Low Voltage Directive (LVD)](https://single-market-economy.ec.europa.eu/sectors/electrical-and-electronic-engineering-industries-eei/low-voltage-directive-lvd_en)
- [CQC: CQC Mark certification](https://www.cqc.com.cn/www/en/col2173/index.html)
- [CQC: Motor capacitor certification rules](https://www.cqc.com.cn/www/upload/file/2025-12/col1008/1765445722172.pdf)
- [CQC: Certificate search](https://www.cqc.com.cn/www/col5/index.html)
- [European Commission: RoHS Directive](https://environment.ec.europa.eu/topics/waste-and-recycling/rohs-directive_en)
- [Hanxing: Start vs run capacitors](https://www.hanxingcapacitor.com/resources/start-vs-run-capacitors/)
- [Hanxing: CBB65 air conditioner capacitor](https://www.hanxingcapacitor.com/products/cbb65-air-conditioner-capacitor/)
- [Hanxing: CBB65 capacitor temperature ratings](https://www.hanxingcapacitor.com/resources/cbb65-capacitor-temperature-ratings/)
- [Hanxing: Dimensions, terminals and mounting](https://www.hanxingcapacitor.com/resources/dimensions-terminals-mounting/)
- [Hanxing: Factory](https://www.hanxingcapacitor.com/factory/)
- [Hanxing: Motor capacitor buying guide](https://www.hanxingcapacitor.com/buying-guide/)
