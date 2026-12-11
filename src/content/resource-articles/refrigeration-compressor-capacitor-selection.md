---
type: "new"
existing_url: ""
status: "ready-for-human-publishing"
seo_title: "Refrigeration Compressor Capacitors by Sales Code and Duty"
meta_description: "Match refrigeration compressor capacitors to the sales code and circuit. Compare start and run duty, relay, restart timing, installed fit and kit contents."
suggested_slug: "refrigeration-compressor-capacitor-selection"
primary_keyword: "refrigeration compressor capacitors"
supporting_keywords: ["refrigeration compressor run capacitor", "refrigeration compressor start capacitor", "compressor capacitor model matching", "refrigeration compressor capacitor relay matching"]
target_region: "Global"
sources_checked: "2026-12-01"
author: "Frank"
author_role: "Content Researcher"
---

# Refrigeration compressor capacitors by sales code and circuit

## Quick Answer

Order refrigeration compressor capacitors by the compressor sales code and the wiring diagram for the starter actually fitted. Buy the specified assembly where the equipment maker calls for one. If a separate capacitor is allowed, match the specified µF, tolerance, frequency, duty and voltage. Go higher in voltage only if the equipment maker allows it; never go lower. A qualified technician isolates the equipment, verifies power is off and discharges the capacitor per the service procedure before measuring or replacing it. For a batch order, sign off the wired fit and temperature, and verify cutout and the shortest rest for a start part.

## Which code identifies the compressor and its electrical pack?

You need two codes to order by the book: the sales code on the hermetic compressor plate and the pack code on the parts list. The first tells you which motor version you have, and so which hermetic compressor motor capacitor arrangement applies; the second tells you what ships in the carton. On a repaired machine, the fitted starter label and service diagram let you check whether the original pack still matches what is in the cabinet.

Secop sells its SC12CLX.2 in two electrical versions that show you the difference. The [195B4006 pack](https://www.secop.com/products/product-selector/single-pack-search/195B4006.pdf) contains the 115 V, 60 Hz CSIR version, sales code 104L1696. The [195B4323 pack](https://www.secop.com/products/product-selector/single-pack-search/195B4323.pdf) uses the same family name for the 208–230 V, 60 Hz CSCR version, sales code 104L2699. If you quote by family alone, compressor capacitor model matching fails, and you can end up with a starting circuit for the wrong supply.

| Published Secop single pack | Compressor sales code and supply | Starting arrangement and what the pack lists |
| --- | --- | --- |
| 195B4006 | SC12CLX.2, 104L1696, 115 V, 60 Hz | CSIR; relay 117U6020 and 240 µF, 125 V start capacitor 117U5023 |
| 195B4323 | SC12CLX.2, 104L2699, 208–230 V, 60 Hz | CSCR; 1,000 mm starting device 117-7040 |
| 195B4146 | SC15CLX.2, 104L1853, 115 V, 60 Hz | CSIR; 600 mm starting device 117-7053 and a preassembled protector, holder and cover |

Secop's [195B4323 pack and configuration sheets](https://www.secop.com/products/product-selector/single-pack-search/195B4323.pdf) list 80 µF start capacitor 117U5373 and 10 µF run capacitor 117-7112 as alternatives for the documented 104L2699 configuration. Those are not two extra loose parts on the pack bill; the bill names starter 117-7040. If you need one capacitor rather than the full starter, your parts desk needs the fitted starter reference and the diagram that applies to it before pricing the order.

One sales code can turn up under more than one documented wiring arrangement. The [195B4146 documentation](https://www.secop.com/products/product-selector/single-pack-search/195B4146.pdf) lists 410 µF start alternative 117U5042 on the R404A CSIR sheet for 104L1853. The R404A CSCR sheet instead lists 410 µF start alternative 117U5043 and a separate 23.5 µF run capacitor, 117-7114. A legible 410 µF marking by itself won't tell you which of those two start parts you have.

## What changes between PSC, CSIR and CSR?

The switch in the drawing is the first thing we look for when someone asks us to quote refrigeration compressor capacitors. A permanent split capacitor (PSC) motor leaves its run capacitance connected in service, which is why a PSC compressor run capacitor is specified for continuous duty. A capacitor-start induction-run (CSIR) motor switches its CSIR compressor start capacitor out after acceleration. A capacitor-start capacitor-run motor (CSR or CSCR) switches out the start capacitor but keeps the run capacitance connected, so you order the CSR compressor capacitor pair together with its starting device.

| Circuit on the compressor drawing | What you need on the parts request |
| --- | --- |
| PSC | The specified continuous run capacitor or run network for the motor and supply |
| CSIR | The start capacitor, the matching switching device or assembly, and the rated start conditions |
| CSR or CSCR | Both capacitor positions and the specified starting device for the pair |

The [Danfoss light-commercial compressor catalog](https://assets.danfoss.com/documents/latest/100190/AF222586432530en-000301.pdf) lists 115–127 V, 60 Hz and start capacitor 123B9309 for both NPY12LRa (123B3137) and NPY12LRb (123B3138). NPY12LRa uses relay 123B9129 in CSIR. NPY12LRb uses relay 123B9130 in a CSR Relay + NTC arrangement and adds run capacitor 123B9216. You could share the specified start part between those orders, not the starter assembly.

The [Danfoss Maneurop NTZ guide, p. 29](https://assets.danfoss.com/documents/latest/588252/AB245486497018en-000802.pdf#page=29) says to order electrical accessories for the single-phase versions separately by their own references. If you give the parts outlet the sales code and wiring diagram, it can price the starter, capacitors and hardware before the installer has a compressor on the bench with nothing to wire it to.

## Which µF, voltage, relay and discharge parts should you match?

Your order has to match the refrigeration compressor capacitor capacitance and tolerance the maker specifies, or the exact start range if it gives one. Keep the specified refrigeration compressor capacitor voltage rating unless the equipment maker permits a higher-rated part, and never choose a lower one. The equipment's supply rating isn't the capacitor's voltage rating: the 195B4006 parts list pairs a 115 V compressor with a 240 µF, 125 V start capacitor, 117U5023, on 6.3 mm blades. Your order needs the capacitor rating and duty for that circuit, not a repeat of the unit nameplate.

In the NTZ guide's table for NTZ048, the A and C run positions are 20 and 10 µF at 50 Hz; at 60 Hz they're 15 and 10 µF. Danfoss specifies 440 V for the refrigeration compressor run capacitor positions and 330 V for the start capacitors, with 100 µF at start position B in this example. Whether the particular build uses that B position depends on the diagram; the PSC circuit doesn't call for a switched start capacitor. You can't transfer the 50 Hz A value to the 60 Hz row just because the compressor says NTZ048.

Our [P038 CD60 product photograph](https://www.hanxingcapacitor.com/products/cd60-start-capacitor/) shows a 500 µF, 300 VAC sample marked ±5%. Its label means 475–525 µF (500 × 0.95 and 500 × 1.05). That arithmetic is for the sample; it does not size the capacitor for your compressor, and the refrigeration compressor capacitor tolerance you need comes from the maker's specification. If your technician measures a safely isolated and discharged capacitor below its marked band, that reading is a reason to check the part, not a new nominal value to order.

For a current-operated start relay, [Secop's starting-device guidance](https://www.secop.com/products/hermetic-compressors-basics/compressors-faq-ac-powered) calls for matching cut-in and cutout currents to the motor. For other designs, including a potential relay, use the equipment maker's pairing rather than those current settings. Wrong cutout can leave the start part connected longer than its duty permits, even if the capacitance is right. With the exact motor and relay references, your parts desk can catch that mismatch during refrigeration compressor capacitor relay matching.

The [NTZ 230 V single-phase CSR diagram without a trickle circuit](https://assets.danfoss.com/documents/latest/588252/AB245486497018en-000802.pdf#page=31) shows a 15 kΩ, 1 W resistor across B. The [Secop 195B4006 component sheet](https://www.secop.com/products/product-selector/single-pack-search/195B4006.pdf#page=4) lists 240 µF part 117U5023 and a 240 µF alternative, 117U5034, marked 15 kΩ. The diagram for your starter gives the required refrigeration compressor capacitor discharge resistor arrangement; the parts list tells you whether the resistor comes with the part or has its own order line. A resistor on the diagram is not proof that the terminals are safe to touch.

## How long is the refrigeration compressor start capacitor on, and how long does it rest?

When you buy a refrigeration compressor capacitor for frequent starts, compare the longest time the start branch stays energized, the shortest rest before it reconnects, and the rate of repetition with the limits for that exact capacitor. Our [CD60 duty guide](https://www.hanxingcapacitor.com/resources/cd60-start-capacitor-duty-cycle/) separates time on from time off. A compressor run can continue long after the relay cuts out the start capacitor, so a thermostat or controller log alone doesn't give you either number for the branch.

The [Danfoss NTZ cycle-rate guidance](https://assets.danfoss.com/documents/latest/588252/AB245486497018en-000802.pdf#page=36) limits the compressor to 12 starts per hour, or six with the soft-start accessory, and recommends a six-minute timeout if the system needs an anti-short-cycle timer. Its [soft-start section for three-phase NTZ motors](https://assets.danfoss.com/documents/latest/588252/AB245486497018en-000802.pdf#page=33) calls for high- and low-side pressure equalization before start and a compressor startup time of less than 0.5 seconds. None of those figures gives you the on-time or rest for a switched start capacitor.

The same NTZ cycle-rate section says five minutes of runtime is generally enough for motor cooling and oil return in most compact circuits. Actual oil return depends on your system design. Your sample report should list that runtime separately from the controller's delay and the actual capacitor cutout.

The NTZ guide describes PSC use with a capillary tube or an expansion valve with a bleed port when pressure equalizes before startup. Its CSR circuit adds starting torque by switching in the start capacitor. If the compressor is slow to come up to speed during a permitted restart, your technician checks the supply, cutout and compressor under the maker's test conditions rather than fitting a larger µF value to get it going.

A qualified technician isolates power, verifies it is off and discharges the capacitors per the OEM procedure before fitting test equipment. The technician then runs the permitted test with the required guards and controller delays in place. For a permitted restart sequence after a power interruption, the log should show the time through cutout and the interval until the next connection. The technician follows the same isolation and discharge procedure before accessing the circuit again.

## What must fit in the compressor compartment?

When we review a mounting drawing, we look at the connected capacitor, not just the bare can. After safe isolation and discharge, a fit check includes the retaining position, fully seated receptacle, insulating sleeve and first lead bend under the cover. The case may clear the panel while the sleeve gets pinched. The fitted part needs the specified support with leads kept off hot surfaces and tubing.

The 6.3 mm dimension on Secop's listing for 117U5023 gives you the terminal width, not the thickness, blade direction or space a receptacle needs to seat, so it can't settle refrigeration compressor capacitor terminal fit on its own. Our [motor capacitor mounting guide](https://www.hanxingcapacitor.com/resources/dimensions-terminals-mounting/) shows the drawings to compare. If the maker allows either a straight or right-angle receptacle, your cabinet and starter layout determine which will fit without bending the blade or straining the harness.

Don't count Secop part 118-1917 as a refrigeration compressor capacitor mounting bracket. In pack 195B4323 it is the M6 compressor mounting bolt joint with a 16 mm diameter. The installation drawing specifies the holder and mounting location for the capacitor itself. If a quote includes a mounting kit, you want the capacitor support identified by its own part reference rather than assumed from the compressor hardware line.

For the cited 104L2699 configuration, Secop gives 10–38 °C ambient and 10–43 °C at the compressor in the machine room, with 3 m/s fan cooling listed. Neither is a refrigeration compressor capacitor thermal rating. The refrigeration compressor capacitor datasheet for the offered part needs to tell you whether to compare nearby air or the capacitor case to its limit. Your wire, receptacle and sleeve also have limits, so room temperature alone won't clear the fitted assembly for production.

For the original matched relay, capacitor or holder, we'd start with the compressor maker's parts channel, such as [Secop's original parts and accessories](https://www.secop.com/distributors/accessories-and-spare-parts), and have the outlet match the sales code. If the equipment maker permits a separate component and you're looking for a refrigeration compressor capacitor supplier, we can review the specified electrical and fitted dimensions against our [CBB65 film run capacitors](https://www.hanxingcapacitor.com/products/cbb65-air-conditioner-capacitor/) or our [CD60 electrolytic start capacitors](https://www.hanxingcapacitor.com/products/cd60-start-capacitor/), depending on the circuit. A series name alone doesn't approve either part for your compressor.

## What goes on the quote, sample approval and lot report?

Secop's [195B4323 pack bill and technical sheet](https://www.secop.com/products/product-selector/single-pack-search/195B4323.pdf) show different covers: 103N2008 in the pack, 103N2009 on the configuration page. The same document lists 550 mm starter 117-7027, 650 mm alternative 117-7046 and the 1,000 mm 117-7040 listed in the box; both pages list cord relief 103N1004. A quote for a complete assembly should name the starter and cover so you don't pay twice for hardware.

When you place a commercial refrigeration capacitor bulk order, compare the price for the same number of ready-to-install sets. Each line on your order needs a kit code or a component part and drawing revision, plus a quantity in pieces or sets. If a kit excludes a required relay, resistor, bracket or cover, get that item priced separately. Your quotes need the same currency, packing and delivery point, with lead time and any sample or tooling charges shown.

When you sign off a refrigeration compressor capacitor sample approval, the signature covers the exact fitted part and drawing revision. Once the technician has safely isolated and discharged the part, the bench measurements record capacitance by position against the specified limits. Any required insulation or withstand test needs its specified method, limits and actual result. The operating report captures the temperature at the specified point and the branch cutout under the permitted restart conditions. If the OEM calls for a warm restart, keep the allowed pressure difference and delay with the measured on-time and rest; keep cold-start results separate.

On delivery, our [inspection report guide](https://www.hanxingcapacitor.com/resources/motor-capacitor-inspection-report-checklist/) calls for a refrigeration compressor capacitor test report with readings tied to the delivered lot, not reused from sample approval. The report identifies the model, revision and lot; it lists what was sampled, the methods and conditions, the limits and actual readings. If your specification calls for [IEC 60252-2](https://webstore.iec.ch/en/publication/1157), name the edition and the motor-start model in the supplier's documentation; a reference to the standard isn't a test result for the lot.

| Keep this with the order | What it needs to show |
| --- | --- |
| Compressor plate, service drawing and parts row | Sales code, supply, circuit and exact kit or component being ordered |
| Component data and installation approval | Duty, µF and tolerance, voltage, frequency, starter and discharge parts, fit and temperature |
| Signed sample and production report | Tested sample and revision, fitted and operating results, electrical limits and checks on the delivered lot |
| Comparable quote | Quantity by part or kit, included items and delivery basis |

For a factory-original refrigeration compressor capacitor replacement, send the equipment parts outlet the compressor plate and fitted accessory reference. If the maker permits an alternate, send us the approved drawing and operating conditions for the specific run or start position.

## Frequently Asked Questions

### Why does SC12CLX.2 appear with two capacitor arrangements?

Secop's SC12CLX.2 has two sales codes in the packs shown here: 104L1696 for 115 V, 60 Hz CSIR and 104L2699 for 208–230 V, 60 Hz CSCR. The first pack lists a separate relay and start capacitor; the second lists a starting device. Order against the sales code and fitted circuit rather than treating the shared compressor family name as a parts reference.

### Does a CSR compressor need both capacitors?

Yes, its diagram specifies switched start capacitance and run capacitance that stays connected in service. Danfoss, for example, lists separate start and run capacitors and a matching relay for NPY12LRb. Your equipment maker may supply the parts separately or as an assembly. Use its list for the exact sales code and fitted circuit to find the rated parts rather than assuming every CSR motor uses the same pair.

### Is the starts-per-hour limit enough to choose the start capacitor?

No. Even within the compressor's hourly limit, an individual attempt can keep the start capacitor on too long or leave it too little rest before the next attempt. Compare the technician's log from the permitted restart sequence with the limits for that capacitor, using the longest time on, shortest rest interval and repetition rate. The controller timeout is not a substitute for those readings.

### Where does the discharge resistor specification come from?

Use the equipment maker's drawing and parts list for the exact starter. Danfoss's 230 V single-phase NTZ CSR diagram without a trickle circuit shows 15 kΩ, 1 W across start capacitor B. The parts list identifies whether the resistor is on the capacitor, part of the starter assembly or ordered separately. The service procedure, not the presence of the resistor, governs safe discharge and verification before work.

### What does a signed compressor capacitor sample approval need?

A signed approval needs the exact part and revision, measured electrical values against the specified limits and the results from the actual mounting position. For a start part, keep the cutout result and the permitted restart conditions with the sample. Sign off that configuration, not others that share the case or the label. The production report later needs its own delivered lot number and results.

### How do I compare a kit quote with a component quote?

Price the same number of complete service sets for the same compressor configuration. A kit quote should name the orderable assembly and what it includes, such as the capacitor, switching device and bracket. A component quote names the individual part and quantity. Add any missing hardware, then compare prices on the same currency, packing and delivery basis, with sample or tooling costs shown separately.

## Sources

- [Secop: Single pack 195B4006](https://www.secop.com/products/product-selector/single-pack-search/195B4006.pdf)
- [Secop: Single pack 195B4323](https://www.secop.com/products/product-selector/single-pack-search/195B4323.pdf)
- [Secop: Single pack 195B4146](https://www.secop.com/products/product-selector/single-pack-search/195B4146.pdf)
- [Danfoss: Light commercial compressors catalog](https://assets.danfoss.com/documents/latest/100190/AF222586432530en-000301.pdf)
- [Danfoss: Maneurop NTZ application guidelines, electrical accessories](https://assets.danfoss.com/documents/latest/588252/AB245486497018en-000802.pdf#page=29)
- [Secop: Compressors FAQ, AC powered](https://www.secop.com/products/hermetic-compressors-basics/compressors-faq-ac-powered)
- [Danfoss: Maneurop NTZ application guidelines, single-phase CSR wiring](https://assets.danfoss.com/documents/latest/588252/AB245486497018en-000802.pdf#page=31)
- [Secop: Single pack 195B4006, component sheet](https://www.secop.com/products/product-selector/single-pack-search/195B4006.pdf#page=4)
- [Danfoss: Maneurop NTZ application guidelines, cycle rate limit](https://assets.danfoss.com/documents/latest/588252/AB245486497018en-000802.pdf#page=36)
- [Danfoss: Maneurop NTZ application guidelines, soft start](https://assets.danfoss.com/documents/latest/588252/AB245486497018en-000802.pdf#page=33)
- [Secop: Accessories and spare parts](https://www.secop.com/distributors/accessories-and-spare-parts)
- [IEC: IEC 60252-2 AC motor capacitors, motor start capacitors](https://webstore.iec.ch/en/publication/1157)
- [Hanxing: CD60 start capacitor](https://www.hanxingcapacitor.com/products/cd60-start-capacitor/)
- [Hanxing: CD60 start capacitor duty cycle](https://www.hanxingcapacitor.com/resources/cd60-start-capacitor-duty-cycle/)
- [Hanxing: Dimensions, terminals and mounting](https://www.hanxingcapacitor.com/resources/dimensions-terminals-mounting/)
- [Hanxing: CBB65 air conditioner capacitor](https://www.hanxingcapacitor.com/products/cbb65-air-conditioner-capacitor/)
- [Hanxing: Motor capacitor inspection report checklist](https://www.hanxingcapacitor.com/resources/motor-capacitor-inspection-report-checklist/)
