---
type: "new"
existing_url: ""
status: "ready-for-human-publishing"
seo_title: "Motor Capacitor Connector Compatibility and Lead Design"
meta_description: "A connector can fit the capacitor blade and still have the wrong pinout. The drawing needs to show the viewing side, wire length and crimp contact."
suggested_slug: "motor-capacitor-terminals-wire-leads-and-connector-compatibility"
primary_keyword: "motor capacitor connector compatibility"
supporting_keywords: ["motor capacitor blade width and thickness", "motor capacitor terminal spacing", "motor capacitor with custom lead length", "motor capacitor terminal group identification"]
target_region: "Global"
sources_checked: "2026-12-01"
author: "Frank"
author_role: "Content Researcher"
---

# Motor Capacitor Connector Compatibility for Existing Harnesses

## Quick Answer

A replacement motor capacitor must connect to the same points in the circuit. Its contacts must also seat fully and lock into the existing wiring harness. On a quick-connect part, match the blade width, thickness, spacing and retention features to the exact receptacle drawing. On a multiway plug, identify the view and key on both drawings and map each occupied cavity to its original circuit node. Don't infer capacitance sections from the wire count. If you need custom leads, specify the finished length from defined points, the exit direction and the terminals. Verify fit and wiring on a sample with the actual mating parts before buying production quantities.

## How do you check motor capacitor connector compatibility?

The retained harness decides which interface you need. An individual push-on receptacle slips onto one blade. A plug housing, by contrast, locates several contacts in a fixed pattern. The equipment drawing or harness parts list should give you the part number of the receptacle or housing on the end you're keeping. If that number is missing, identify it before assuming that a connector of the same color or pitch will mate.

On a motor capacitor with quick connect terminals, the blade has to fit within the receptacle's width and thickness limits and reach the point where the retention feature engages. Measuring the old tab helps you identify the family. It won't show what thickness produces a sound connection across a new lot, and a tight first fit doesn't prove that the detent has engaged. That is why you need the manufacturer's drawing or specified mating part as well as the bench fit.

The [Molex drawing for housing 39-01-2040](https://www.molex.com/content/dam/molex/molex-dot-com/products/automated/en-us/salesdrawingpdf/555/5557/039012040_sd.pdf) places it in the four-circuit row of the 5557 family. It shows 4.20 mm nominal contact spacing, with a latch and two rows of cavities, and identifies mating and contact series. The pitch is a dimension; on its own it won't tell you the mate. Keep the maker's exact mating connector reference in the request rather than substituting a look-alike at the same pitch.

Your engineer should identify the latch and cavity 1 on each drawing and note which side you're viewing. The mating face on one sheet and the wire-entry end on the other can look like mirror images. The manufacturer's mating map establishes which cavities meet; the harness drawing carries cavity 1 through to the wire-entry view. A mirrored load can latch perfectly and still send a wire to the wrong node. The assembly check ties each occupied cavity back to its far end before the unit is put into service.

The 5557 drawing also calls for routing the wires so that the contacts can float in their pockets. A plug that mates freely on the bench may bind once the harness is clipped to the cover. Your sample check should include the bundle as it will be dressed in the unit, with the latch engaged and the wires free of side load at the housing.

## Which blade dimensions and spacing have to match?

If the service manual names the receptacle series, start there. For the single-phase equipment covered by its [HM-9447-3E operating manual](https://www.orientalmotor.com/products/pdfs/opmanuals/HM-9447-3E.pdf#page=21), Oriental Motor specifies FASTON Terminal 187 Series if crimp terminals are used. That doesn't approve every blade sold with that width. For the particular receptacle, you still need the accepted motor capacitor blade width and thickness, usable insertion length and retention geometry. The end view shows which way the tabs face, and the side view shows where a hole or detent meets the mating contact.

On a rigid two-position housing, both blades need to land in the connector's permitted positions. To compare motor capacitor terminal spacing, take the side-view intervals from the same locating face and use a center-to-center measurement for pitch. A drawing that gives outside-edge spacing is solving a different problem. That measurement helps you see whether two insulating sleeves will foul each other, but it isn't the center distance a plug expects.

If the position ranges don't overlap at all, rule out the part before ordering a sample. Partial overlap isn't a pass either. As a drawing example, if the connector accepts 9.8 to 10.2 mm from a datum and the blade can be 9.6 to 10.0 mm from it, a blade at 9.9 mm might mate, but the permitted 9.6 mm blade is 0.2 mm outside. The drawing limits must fit the accepted mating range or be resolved by engineering. A sample at the overlap doesn't settle the rest of the lot.

With separate push-on receptacles you have more freedom to position the wire than with a rigid housing, but each contact still needs the specified width, thickness and retention. The sleeve can be wider than the metal barrel. With one sleeve in place, the installer needs enough room to push the second on without pushing the wires out of their route. Your fitted check needs the least favorable spacing and the actual sleeves and wire exit directions; it isn't enough to try bare contacts on one part.

## How do you identify terminal groups and capacitance sections?

An electrical node is a point shared by connections that are electrically tied together. A blade is one place to attach a wire. The capacitor in Oriental Motor's HM-9447-3E manual has four physical blades but two nodes: A and B are tied internally, as are C and D. For that installation, [Oriental Motor](https://www.orientalmotor.com/products/pdfs/opmanuals/HM-9447-3E.pdf#page=21) calls for one lead per individual terminal and the included cap to insulate the connections. Two blades on one node aren't permission to put two wires into a contact intended for one.

Our [single- and dual-run guide](https://www.hanxingcapacitor.com/resources/single-vs-dual-run-capacitors/) shows another arrangement: a conventional dual-run part with two capacitance sections and three terminal groups. The sections share one group. The part marking gives their capacitances, the circuit diagram gives the pairs, and your harness drawing handles motor capacitor terminal group identification by assigning the physical contacts to each group. A spare blade on the common group won't add another section, and an unused plug cavity won't remove one.

Figure 19 in the [Allied Air 7AC14F installation manual](https://s7d2.scene7.com/is/content/AlliedAirEnterprises/RESI_AIRCONDITIONERS_7AC14F_INSTALLATIONMANUAL.pdf) identifies C12 as the dual capacitor and shows F, C and H on its single-phase wiring diagram for the 41 and 47 models. That sheet also requires replacement wires of like size, rating, insulation thickness and termination. Those requirements go with that equipment. Three conductors can bring out three nodes for two sections, but don't assume that topology from a three-wire count on a different motor; motor capacitor wire count vs capacitance sections is a drawing question, not a counting one. More than one lead might go to the same node, or a housing might have empty cavities.

Your shop drawing should name the node, physical terminal or cavity and far-end connection for each conductor. That gives the technician a way to check two wires of the same color. If two existing leads go to the same node, the print should show whether they go to separate contacts on that node or to a specified splice. Combining them just to fit a new housing changes the assembly and needs approval even if the readings between nodes are unchanged.

A qualified technician verifies the specified pairs only after confirming isolation and safe discharge under the equipment procedure. For a two-section part, the report should name each measured pair and its result. A correctly measured section confirms the result for those terminals; it doesn't approve a different harness, motor or capacitor revision.

## Where should the finished lead length start and end?

If you order a motor capacitor with custom lead length, the drawing needs two points that the supplier and receiving inspector can both find. The start is often the case exit face or the outer face of a grommet. Where it ends depends on what your installer needs to reach: a conductor tip, crimp shoulder or connector mating face. A plug-ended lead for a tight compartment is best specified to the assembly reference that defines its reach, not the length of wire on the spool.

The finished harness dimension is different from the raw cut length because part of the wire goes into the termination. Your drawing should say whether the lead is measured gently straightened under no tension or along the installed route, and give the tolerance between the two defined points. If the lead reaches only when pulled taut, it doesn't meet the installed requirement. A long sample trimmed to fit still needs a motor capacitor lead end termination prepared to the specified strip length and joining method.

We ask for finished length and mating connector details in our [OEM capacitor guide](https://www.hanxingcapacitor.com/oem/). On the installation view, mark the face the wire leaves and the motor capacitor wire exit direction, including where a sleeve or strain relief begins. That way we can discuss your route with the cover and harness clip in position, not just a lead long enough to reach the connector in a straight line.

For a bare end, specify the strip length. A tinned end needs the approved process and length of tinning if the joining method calls for it. For a crimp end, identify the terminal part number, conductor gauge and insulation diameter. If you are buying the harness assembled, the contact, housing and any secondary lock all need their own part identification. A terminal drawing for one wire does not let you add a second wire to the barrel to reproduce a shared node.

The [Molex Mini-Fit Jr. contact drawing](https://www.molex.com/content/dam/molex/molex-dot-com/products/automated/en-us/salesdrawingpdf/555/5556/039000039_sd.pdf?inline=) lists 39-00-0039 for one 18–24 AWG wire with an insulation diameter range of 1.30–3.10 mm. The same drawing gives 39-00-0059 a two-conductor option for 22+22 AWG as well as a single-wire range. If your wire schedule calls for a double crimp, it's the exact contact and documented conductor combination that must match, subject to the manufacturer's application requirements. The example doesn't approve two wires in 39-00-0039 or on the Oriental Motor terminal above.

In a crimp pull test, the joint being checked is the wire to the terminal. The terminal's retention in the housing and the latch's retention with the mate have their own test methods and limits. A wire that passes pull testing is no help if the contact backs out when the plug is seated. The sample should be built with the intended secondary lock, where the assembly uses one, and checked in that condition.

## What should you send for a custom terminal layout?

We review motor capacitor connector compatibility against the drawings and the mating parts you intend to keep. If a standard terminal and the existing harness match, there's no reason to change the connection. If a blade needs to move or a lead must exit on the other side, a motor capacitor custom terminal layout needs a drawing that shows the new geometry without losing the circuit assignments. A retained connector and its part number are better references than a photo of the body alone.

| What you send for review | What we need to establish |
| --- | --- |
| Equipment circuit and capacitor drawing | Match each wire or terminal group to its node, and identify the capacitance between the specified pairs. |
| Retained harness and mating views | Name the housing and contacts, viewing side, latch or key, and occupied and unused cavities. |
| Blade and receptacle detail | Give blade width, thickness, insertion length, retention and spacing, plus room for the seated sleeves. |
| Finished leads | Define both length references and tolerance, exit direction, insulation, wire and end processing. |
| Fitted sample | Verify the pin map, full seating and retention, adjacent connector clearance and specified electrical checks. |
| Purchase specification | Name the capacitor and harness revisions, accepted terminals and sample ID; define which changes require a new review. |

Your fitted sample has to pass the approved connection checks with the actual receptacles and routed wires. The equipment's required ratings and insulation still need to be documented for the parts in the order. A connector that latches at the right pitch doesn't prove those electrical requirements. Where there is a service disconnect, the installer also needs room to operate the release and unplug it without loading the wire. The fit check should include that movement, not just the position with the lid shut.

A mating-face photo helps receiving identify the orientation; the drawing and measured results identify which version was checked. If a later revision moves a cavity, changes a contact part number or reroutes a lead, the engineer reviews the affected latch, pin or clearance checks before the buyer releases it. Neither the old sample nor a catalog designation transfers that approval to the change.

When you [send us a model inquiry](https://www.hanxingcapacitor.com/contact/), include the capacitor and mating connector part numbers. Send the pin map and finished-lead drawing with the inquiry reference, flagging any positions or dimensions still to be settled. We can review a standard or custom configuration and discuss what needs to pass on the sample before you place a production order.

## Frequently Asked Questions

### What makes a motor capacitor compatible with an existing connector?

A compatible replacement retains the original circuit nodes and fully seats and locks in the retained harness. For individual receptacles you need matching blade geometry and retention. A multiway plug also needs the specified housing, cavity assignments and latch orientation. Verify the drawings against the actual mating parts and routed harness before you accept the connector for production.

### Are equal blade widths enough for a capacitor quick connect?

No. The receptacle also needs the correct blade thickness, insertion length and retention feature. With a rigid plug, pitch and orientation have to match as well. Compare drawings for the exact part numbers from the same reference points. One sample that fits where two tolerance ranges overlap doesn't qualify every part that can be made to the offered drawing.

### How do I find the common terminal group on a capacitor?

The common group is the node that the drawing shows as shared by the capacitance sections. More than one blade can be connected to that node. For example, Allied Air shows F, C and H on its C12 dual capacitor in Figure 19, but you still need the diagram and physical markings for your own capacitor to map the leads.

### Do three wires on a capacitor always mean three capacitance sections?

No. Three wires can bring out the three nodes of a dual-run capacitor with two sections sharing one common point. Other harnesses use more than one wire on a node or leave a plug cavity empty. The drawing and marked section values establish the number of sections and which pairs to check; the wire count alone doesn't settle either question.

### Where should the length of a finished capacitor lead end?

At the feature that fixes the fit in your assembly: a stripped tip, a crimp shoulder or the connector mating face, for example. The drawing also needs the starting face, tolerance and condition in which you measure the lead. Then your supplier sets the raw cut length and you can check the finished lead using the same references as the supplier.

### Can you review a custom capacitor terminal layout with my existing harness?

Yes. We can review a model-specific layout with the equipment diagram, mating part numbers and a dimensioned view of your assembly. Those references show which terminals or leads can be considered and what needs to be checked with the real harness. The configuration for production needs its own accepted drawing and sample, including the mating components you intend to keep.

## Sources

- [Molex: Mini-Fit Jr. receptacle housing 39-01-2040 sales drawing](https://www.molex.com/content/dam/molex/molex-dot-com/products/automated/en-us/salesdrawingpdf/555/5557/039012040_sd.pdf)
- [Oriental Motor: Operating manual HM-9447-3E, capacitor connection](https://www.orientalmotor.com/products/pdfs/opmanuals/HM-9447-3E.pdf#page=21)
- [Allied Air: 7AC14F installation manual](https://s7d2.scene7.com/is/content/AlliedAirEnterprises/RESI_AIRCONDITIONERS_7AC14F_INSTALLATIONMANUAL.pdf)
- [Molex: Mini-Fit Jr. crimp terminal 39-00-0039 sales drawing](https://www.molex.com/content/dam/molex/molex-dot-com/products/automated/en-us/salesdrawingpdf/555/5556/039000039_sd.pdf?inline=)
- [Hanxing: Single vs dual run capacitors](https://www.hanxingcapacitor.com/resources/single-vs-dual-run-capacitors/)
- [Hanxing: OEM motor capacitors](https://www.hanxingcapacitor.com/oem/)
- [Hanxing: Contact](https://www.hanxingcapacitor.com/contact/)
