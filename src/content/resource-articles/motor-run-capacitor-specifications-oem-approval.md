---
type: "new"
existing_url: ""
status: "ready-for-human-publishing"
seo_title: "How to Choose Motor Run Capacitors for Continuous Duty"
meta_description: "The voltage across a motor run capacitor and the temperature at its mounting point help determine the life rating, case, film and fill to specify."
suggested_slug: "industrial-motor-run-capacitor-specifications"
primary_keyword: "motor run capacitors"
supporting_keywords: ["continuous duty motor run capacitors", "motor run capacitor thermal rating", "polypropylene motor run capacitors", "resin-filled and oil-filled motor run capacitors"]
target_region: "Global"
sources_checked: "2026-12-01"
author: "Frank"
author_role: "Content Researcher"
---

# How to choose motor run capacitors for continuous duty

## Quick Answer

Choose motor run capacitors for the position that stays energized while the motor runs, not by case shape or the µF on an old label. Match the motor's specified capacitance and tolerance, rate the AC voltage for what appears across the capacitor terminals rather than the mains, and check the frequency and the temperature at the mounted position. Then compare the expected running hours with the model's operation class: a 20,000-hour target points to class A, declared at your conditions, rather than class B. If the motor also has a switched start branch, that capacitor needs its own start-duty specification.

## Is it a run position or a start position?

Start with the wiring diagram for the installed motor version. In a permanent split capacitor (PSC) motor, the run capacitor sits in series with the auxiliary winding during starting and stays there for as long as the motor runs, as [a motor manufacturer's description of capacitor motors](https://www.bodine-electric.com/blog/hotrodding-capacitor-motors/) explains. A capacitor-start, capacitor-run motor adds a separately switched start capacitor. Once that branch opens, the run capacitor carries on with the winding until the motor stops.

Mixing up motor run vs motor start capacitor duties costs you a capacitor and sometimes a motor. A start capacitor built for a few seconds of service overheats if it is left in a run position, and a film run capacitor with a convenient case can't be assumed to meet a starting requirement. In our range, CBB60, CBB61 and CBB65 are film run families and CD60 is an AC electrolytic family for intermittent starting, as [our start and run capacitor guide](https://www.hanxingcapacitor.com/resources/start-vs-run-capacitors/) sets out.

For industrial motor run capacitors, your equipment file should name the motor, its supply version and the capacitor's position on the diagram. A machine can keep its sales name when a later revision changes the winding or starting arrangement, so the motor tag and electrical drawing identify the version you are qualifying. Where a motor has both positions, give each its own circuit reference so nobody applies run ratings to the start branch, or the reverse.

Continuous duty describes the capacitor's job while the motor runs, not how many hours the machine works. A fan that sits idle overnight still needs continuous duty motor run capacitors, because the part stays in circuit every time the fan turns. How many hours that adds up to over the service interval is a separate figure, covered under temperature and life below.

## Which voltage, frequency and tolerance should you specify?

Specify the motor run capacitor AC voltage rating the motor maker requires for the capacitor position, not the supply voltage. With motor run capacitors for single phase motors, the capacitor shares its branch with the winding, so the voltage across it can differ from the mains. A motor fed at a lower supply voltage can still call for a 450 VAC run capacitor, as [our capacitance and voltage guide](https://www.hanxingcapacitor.com/resources/capacitance-voltage-guide/) explains. Order to the mains label and you can end up with a part rated below what it sees every hour the motor runs.

Record the terminal voltage as an RMS value, with the load and supply condition that produced it. If the model has separate limits for transients, keep them beside the continuous rating. The [IEC 60252-1 overview](https://webstore.iec.ch/en/publication/1154) notes that running above rated voltage reduces life expectancy, so compare your measured figure with the rating for continuous operation, not with a short-term allowance.

Frequency changes the current through the same part. For the same capacitance and sinusoidal RMS terminal voltage, ideal capacitor current is 20% higher at 60 Hz than at 50 Hz. From `I = 2πfCV`, the ratio at fixed C and V is 60/50, as the [OpenStax treatment of capacitive reactance](https://openstax.org/books/college-physics-ap-courses-2e/pages/23-11-reactance-inductive-and-capacitive) shows. A 50/60 Hz marking means the model is rated for both, but the 50 Hz and 60 Hz versions of one machine can put different voltages across the capacitor, so use the terminal voltage you measured on each.

Keep the motor's nominal capacitance and treat the motor run capacitor capacitance tolerance as a separate field. The P029 single-run reference on [our CBB65 page](https://www.hanxingcapacitor.com/products/cbb65-air-conditioner-capacitor/) is marked 20 µF ±5%, 450 VAC and 50/60 Hz. At ±5% that is 19–21 µF under the specified measurement conditions; the same guide shows ±10% on a 20 µF part allowing 18–22 µF. A wider tolerance is no reason to fit 25 µF on a 20 µF winding: more capacitance changes current and phase in the auxiliary winding, and with them torque, vibration and heating.

A dual-run can needs two rows on your specification. The sections share a common terminal, but the equipment drawing assigns one capacitance to the compressor and the other to the fan, each with its own tolerance and terminal voltage. Your engineer reviewing a substitute should see both branches assessed, not just the larger value.

A higher VAC rating is a common substitution, but only where the motor maker permits it, and it settles nothing else. The candidate still has to match capacitance, tolerance, frequency, duty, temperature and installed fit. A 440 VAC part and a 450 VAC part can also differ in construction and operation class. Note on your equipment drawing which supply versions the substitution covers, or the next buyer will apply it to all of them.

## How hot does it run, and for how many hours?

You measure temperature where the model's limit is defined, because a motor run capacitor thermal rating only applies at its own reference point. A room thermometer describes the air reaching the machine; the capacitor may sit next to a compressor, windings or control gear in a closed compartment. The model datasheet says whether its limit applies to ambient air, the case surface or another point, and your reading should be taken there with the final mounting, enclosure and load.

You test with the cover closed and in the hottest permitted state. An open panel on the bench makes the reading look better than service will be. A blower approved for a range of airflow, or a pump allowed to run at more than one permitted load, should be measured at the combination that heats the capacitor most, with supply, load and airflow written next to the reading.

A climatic marking is a test category, not an operating limit at your mounting point. On the CBB65 sample in [our temperature ratings guide](https://www.hanxingcapacitor.com/resources/cbb65-capacitor-temperature-ratings/), 40/85/21 means a lower category temperature of −40 °C, an upper category temperature of +85 °C and a 21-day damp-heat test; a 40/70/21 part has a +70 °C upper limit. The datasheet gives the operating limit and the point it applies to, so don't compare your case reading with an ambient limit.

The difference in degrees Celsius between the model's upper case limit and your measured peak at the same point is the observed temperature margin. A margin of only a few degrees can disappear across permitted supply, load and airflow variation, or inside measurement uncertainty. When your margin is thin, choose a model with a higher upper category or improve cooling around the capacitor; one good reading is not enough to sign off.

You also need to check the cold end. After a long shutdown in an unheated plant room, the capacitor starts from far below the summer temperature you measured. The model's operating range needs to cover that cold start as well as the warm running condition; its storage range only covers time on the shelf.

For motor run capacitor reliability specifications, count running hours, not calendar years. A maintenance interval says when service is planned; the duty schedule gives the expected run time the capacitor accumulates before then. IEC 60252-1 describes operation classes in terms of probable life, and as [our class guide](https://www.hanxingcapacitor.com/resources/iec-60252-1-capacitor-safety-classes/) summarizes, classes A, B, C and D correspond to 30,000, 10,000, 3,000 and 1,000 hours under rated conditions. A warranty is a separate purchase term.

**How many hours will the capacitor run between services?** At an assumed 4,000 hours a year, a five-year interval adds up to 4,000 hours/year × 5 years = 20,000 hours. Under rated conditions, the probable life is 10,000 hours for class B and 30,000 hours for class A. Those figures apply only if the declared voltage, frequency and temperature match the installation. The CBB65 in our label guide reads 40/85/21 C P1. That particular sample is class C. For a 20,000-hour target, specify a model documented as class A for the intended conditions.

If the supplier declared its class at a different operating point, your engineer needs a written basis before applying it to the equipment. Keep the operation class and its report next to the protection class, the motor run capacitor safety class that is a separate requirement (S0–S3, or P0–P2 on older markings), and confirm on the model drawing any clearance a protective mechanism needs.

## What does self-healing film give your motor?

In a metallized polypropylene capacitor, the film is the dielectric and a thin metal layer on it forms the electrodes. At a small breakdown site the metal clears locally, isolates the fault and the capacitor keeps working. That is the benefit of self healing motor run capacitors: one weak spot doesn't end the part's life. The cost is that each event takes a little electrode area with it. Experimental work on [metallized polypropylene capacitors](https://www.mdpi.com/2079-9292/13/14/2886) shows repeated self-healing reducing the effective electrode area and the measured capacitance.

So the starting capacitance and the drift allowed with use are two different numbers. If your motor needs a tight capacitance window, you need the initial tolerance and the permitted change under the declared endurance conditions read separately. If the datasheet gives only the first, ask for the second before approving the part for a long-life application.

We describe metallized polypropylene film in [our CBB60 specifications](https://www.hanxingcapacitor.com/products/cbb60-motor-run-capacitor/) and the CBB65 specifications. Two polypropylene motor run capacitors can share a dielectric and still differ in voltage, temperature category, encapsulation or the enclosure a protective device needs. Keep dielectric, fill, case and protection as separate fields on your equipment record. When the motor designer specifies a film type or protection arrangement, ask for the offered model's construction in writing.

## Plastic case or metal can?

Settle the electrical rating first, then pick the case your equipment can hold and clear. Our [motor capacitor catalog](https://www.hanxingcapacitor.com/products/) lists three run formats: CBB60 in an insulated cylindrical plastic case, CBB61 in an insulated rectangular plastic case, and CBB65 in a metal can with single- and dual-run models.

| Run format | When it suits the equipment |
| --- | --- |
| Insulated cylindrical CBB60 | The equipment accepts the cylindrical body and its fixing, with clearance above the connections and around any base stud. |
| Insulated rectangular CBB61 | The pocket or mounting surface works with that model's fixing, terminal end and full installed outline. |
| Metal-can CBB65 | The clamp fits the can, and the cabinet keeps the clearance needed for its terminals and any specified protective movement. |

The clamp is part of your review. If the model's protection relies on room to move, the equipment needs that clearance with the capacitor fastened and wired as the drawing shows. A metal can may also sit near conductive surfaces and heat sources, so check spacing against your motor run capacitor insulation requirements as well as fit. Our [mounting and dimensions guide](https://www.hanxingcapacitor.com/resources/dimensions-terminals-mounting/) explains how to define the fitted envelope around the case and its fixing.

Case material and dielectric are separate choices. A plastic case motor run capacitor and a metal case motor run capacitor may both hold metallized polypropylene yet carry different mounting, insulation and temperature conditions. A dual-run CBB65 puts two sections in one can for a compressor and fan circuit; a single-run case carries one. A matching can diameter only shows that the part fits the bracket, not that it matches the circuit.

## Resin-filled or oil-filled: how do you compare them?

Our [buyer FAQ](https://www.hanxingcapacitor.com/faq/) explains that film run capacitor configurations use epoxy resin or vegetable oil depending on the model, so the fill is a model fact, not a family one. To compare resin-filled and oil-filled motor run capacitors, give each supplier the same nominal capacitance and tolerance, RMS terminal voltage, frequency, continuous duty, enclosure and airflow conditions, and service hours. Then ask for data on the exact model at those conditions.

| Dry resin filled motor run capacitor | Oil filled motor run capacitor |
| --- | --- |
| **Material and insulation.** Verify the cured resin, insulation construction and case limits for the offered model. If the equipment prohibits liquid fill, get a model-specific declaration that the construction meets that requirement. | **Material and insulation.** Verify the oil type, insulation construction and case limits for the offered model. Check the oil against the equipment's material and fluid requirements. |
| **Installation.** Check the drawing for the case, mounting position, insulation spacing and any clearance needed for protection. | **Installation.** Check the drawing for the case, mounting position, insulation spacing and protective clearance. Confirm that the installed orientation and clamp are allowed for the sealed assembly. |
| **Condition on receipt.** Identify the encapsulation and the visual or dimensional limits the incoming inspector can check. | **Condition on receipt.** Confirm the seal specification, the agreed leakage checks and what receiving or service staff do if they see oil. |
| **Operating data.** Obtain the exact model's continuous-duty, thermal and life data at the agreed electrical conditions and measurement points. | **Operating data.** Obtain the exact model's continuous-duty, thermal and life data at the same electrical conditions and comparable installation, including any orientation limits attached to the results. |

The default is simple. If your equipment prohibits liquid fill, choose a dry-resin model with a written declaration of its construction. If oil is allowed and the fitted orientation, seal and leakage controls meet your requirements, both stay open, and the choice comes down to which model shows the better electrical, thermal and endurance results in the same installation. Results taken at different loads, temperatures or test duties don't decide it; hold the choice until you have matching data or an engineering basis for comparing them.

You put the approved fill beside the part number and revision on your purchase record. If a supplier later changes the resin, oil, case or seal, your engineer can see what the existing qualification covered and which checks need repeating.

## What should you send with a run capacitor inquiry?

Send the motor, the capacitor's position and the installed conditions that make up your motor run capacitor operating requirements through [our capacitor inquiry](https://www.hanxingcapacitor.com/contact/). We review candidate models against that record, with your measured or required condition beside our rating for the same condition, so a mismatch in measuring point or frequency shows up before samples are made.

| Required input | What your equipment record should identify |
| --- | --- |
| Motor and duty | Motor model and revision, capacitor position, supply, normal operating states and expected running hours. |
| Electrical | Nominal µF and tolerance for each section, rated frequency and VAC, and the capacitor-terminal conditions used for the decision. |
| Temperature and life | Measurement location, enclosure and permitted load, upper and lower conditions, required service hours and the basis for the model's class. |
| Fitted construction | Case, fixing, clearance and any required film, fill or protective movement. |

## Frequently Asked Questions

### Does a run capacitor stay connected after the motor starts?

Yes. The run capacitor stays in circuit for as long as the motor runs, and in a PSC motor it also helps during starting. Some motors add a separate start capacitor that a switch or relay takes out once the motor is up to speed, while the run capacitor stays connected. The wiring diagram for the installed motor version shows which position needs continuous duty and which has its own start specification.

### Which AC voltage belongs in a run capacitor specification?

The rated AC voltage the motor maker specifies for that capacitor position, which can be higher than the supply. The voltage across the capacitor differs from the mains, so a motor on a lower supply can still need a 450 VAC run capacitor. A higher-rated substitute is acceptable only where the motor maker allows it, and it still has to match capacitance, tolerance, duty, frequency, temperature and fit.

### Where should a thermal qualification measure temperature?

At the point the capacitor model defines for its limit. A case limit needs a reading at the specified spot on the case, in the final enclosure with the cover closed; an ambient limit applies to the air as the model defines it. Record load, supply and airflow with each reading, because the same capacitor can run noticeably hotter with reduced cooling than it did on an open bench.

### What does self-healing mean for the capacitance over time?

It means some capacitance loss over the part's life. When the metallized film clears around a local breakdown, the capacitor keeps working, but that patch of electrode no longer contributes to capacitance, and repeated events reduce the measured value. For your motor, check both the initial tolerance and the change the exact model allows under its declared endurance conditions, and compare them with the window the winding accepts.

### Does a metal can tell me whether a run capacitor is oil-filled?

No. A metal can identifies the case and helps you check the mounting, but our film run capacitors use resin or vegetable oil depending on the model. The exact model and revision documents state the fill and sealing conditions. If your enclosure prohibits liquid, get the fill declared in writing; if oil is allowed, confirm the permitted orientation and leakage controls for that model.

## Sources

- [Bodine Electric: Description of capacitor motors](https://www.bodine-electric.com/blog/hotrodding-capacitor-motors/)
- [HAN XING: Start and run capacitor guide](https://www.hanxingcapacitor.com/resources/start-vs-run-capacitors/)
- [HAN XING: Capacitance and voltage guide](https://www.hanxingcapacitor.com/resources/capacitance-voltage-guide/)
- [IEC Webstore: IEC 60252-1 overview](https://webstore.iec.ch/en/publication/1154)
- [OpenStax: Reactance, inductive and capacitive](https://openstax.org/books/college-physics-ap-courses-2e/pages/23-11-reactance-inductive-and-capacitive)
- [HAN XING: CBB65 page](https://www.hanxingcapacitor.com/products/cbb65-air-conditioner-capacitor/)
- [HAN XING: Temperature ratings guide](https://www.hanxingcapacitor.com/resources/cbb65-capacitor-temperature-ratings/)
- [HAN XING: Class guide](https://www.hanxingcapacitor.com/resources/iec-60252-1-capacitor-safety-classes/)
- [MDPI: Metallized polypropylene capacitors](https://www.mdpi.com/2079-9292/13/14/2886)
- [HAN XING: CBB60 specifications](https://www.hanxingcapacitor.com/products/cbb60-motor-run-capacitor/)
- [HAN XING: Motor capacitor catalog](https://www.hanxingcapacitor.com/products/)
- [HAN XING: Mounting and dimensions guide](https://www.hanxingcapacitor.com/resources/dimensions-terminals-mounting/)
- [HAN XING: Buyer FAQ](https://www.hanxingcapacitor.com/faq/)
- [HAN XING: Capacitor inquiry](https://www.hanxingcapacitor.com/contact/)
