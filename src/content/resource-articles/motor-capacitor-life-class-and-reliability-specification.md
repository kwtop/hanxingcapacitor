---
type: "new"
existing_url: ""
status: "ready-for-human-publishing"
seo_title: "Motor Capacitor Life Class Selection and Reliability"
meta_description: "What does a motor capacitor’s life class tell you about service hours? Voltage and case temperature affect the comparison, and the warranty has separate terms."
suggested_slug: "motor-capacitor-life-class-and-reliability-specification"
primary_keyword: "motor capacitor life class selection"
supporting_keywords: ["motor capacitor life at rated voltage", "motor capacitor endurance test documentation", "motor capacitor climatic category 40/85/21", "motor capacitor design life vs warranty"]
target_region: "Global"
sources_checked: "2026-12-01"
author: "Frank"
author_role: "Content Researcher"
---

# Motor Capacitor Life Class Selection for Continuous Operation

## Quick Answer

Choose the motor capacitor's life class from the hours it spends energized and from its rating for the voltage, case temperature, frequency and duty in your machine. IEC 60252-1 Class B is rated for 10,000 probable hours under its stated conditions, so it falls short of a 12,000-hour target; look for a documented Class A rating at the right conditions instead. One capacitor can carry different classes at different voltages. The endurance report supports the rating for the tested construction; the quotation or contract sets the warranty, including when it starts.

## How many hours does the capacitor need to run?

Start with when you expect to service or replace the part, then count back through the time the capacitor circuit is energized. If a fan cycles, the hours the motor circuit is active are usually a better measure than the hours the cabinet has power. A schedule, controller log or measured duty profile can give you that time. If the schedule changes from season to season, count those periods separately instead of assuming the busiest week runs all year.

A non-leap year has 8,760 hours. Use that figure for a capacitor energized around the clock. A seasonal motor may run only part of each day; its capacitor could have a much lower hour requirement over the same calendar interval. Write the run schedule next to the total so the next engineer knows what to recalculate if the shift pattern or season gets longer.

The controller log is only as good as the signal it records. A log of the call for cooling, for example, may include time when a protective control has stopped the fan. Where the timing isn't clear, have the equipment engineer relate the log to the winding diagram and actual operating sequence before using it as the basis for a life requirement.

**Example:** A fan capacitor is energized for 12 hours a day on 200 days each season. That is 2,400 hours per season and 12,000 hours in five seasons. In this Class A vs Class B motor capacitor selection, a Class B rating of 10,000 hours is 2,000 hours short. A Class A row meets the hour target if it covers the specified voltage, case temperature, frequency and duty. You don't need to overbuy a life class for a shorter schedule, but the book value only helps you if its conditions match the job.

Clause 3.9 of the [IEC 60252-1 consolidated text](https://www.normsplash.com/Samples/IEC/137918879/IEC-60252-1-2010-AMD1-2013-CSV-en-fr-2.pdf) sets the operation classes at 30,000 hours for A, 10,000 for B, 3,000 for C and 1,000 for D. These are minimum probable design lives at rated duty, voltage, temperature and frequency. The classes are intended to represent a probable failure rate of no more than 3% over that life, for the failure types the standard defines. That's a statistical rating, not a replacement interval for your individual part.

In a Class C vs Class D motor capacitor selection for a requirement of 3,000 hours at the stated conditions, Class C can meet the hour target, whereas Class D falls short. For a requirement above 10,000 hours, a B marking by itself won't cover it. If your machine has long hot periods and short cool ones, record the hours in each load and temperature range. Your supplier needs that profile to offer a supported rating or estimate; averaging unlike stresses on your own can hide the period that governs the choice.

## Which voltage row supports the required life?

The voltage on the motor's nameplate is not the voltage rating to copy onto the run capacitor line. The [Bodine 0267 motor specification](https://www.bodine-electric.com/products/ac-motors/42r-series-ac-induction-motor/0267/) lists a 115 V motor and calls for a 250 VAC run capacitor. Even within that motor model, the specified value is 45 µF at 60 Hz and 40 µF at 50 Hz. That example belongs to the 0267. For your motor, work from its own capacitor specification and the electrical conditions across the capacitor terminals.

Clause 3.9 of IEC 60252-1 allows different classes with corresponding voltages for the same capacitor, so motor capacitor life at rated voltage depends on which voltage row you read. The Class A row on a lower-voltage line cannot support the example fan's purchase unless its rated conditions cover that application. Match the full model suffix and the applicable line at the intended capacitor voltage, including the maker's conditions for temperature, frequency and duty. A family page with a maximum VAC and the highest advertised class may be quoting two different rows.

| What you receive with the quote | What you need before you approve it |
| --- | --- |
| A family page with one maximum VAC rating | The published operation class and rated conditions for the exact orderable model |
| Two operation classes beside different voltages | The row that covers the required capacitor terminal voltage and installed duty |
| A life row limited to intermittent duty | A documented continuous-duty rating when the capacitor stays energized |
| A report for another capacitance or case | The supplier's documented basis for including the proposed construction |

If the voltages you expect in service fall between published rows, ask the manufacturer which rating applies. Don't interpolate a longer operation life between the two entries. A capacitor mounted in a hot cabinet may have less margin than one next to an air inlet; give the supplier the worst intended voltage and case temperature, along with the model and frequency. Have the applicable row attached to the quotation so your receiving team isn't left to infer it from the label.

## What should you look for in an endurance report?

Class hours describe life in service at rated conditions. Test hours describe the duration of a bench test under its specified stresses. For motor capacitor endurance test documentation, find the standard and edition, completed test duration, applied voltage, temperature, frequency and duty schedule, then the acceptance criteria and measured results. The report should identify the tested model or the documented construction group that includes the part you plan to buy.

Read beyond the pass statement. A table of before and after capacitance readings lets you see the drift against the limit. The report also needs the other checks its method requires and the outcome for any failed or interrupted runs. If the only page you receive lists samples that finished, you can't tell whether other specimens failed or were removed. Our [inspection report guide](https://www.hanxingcapacitor.com/resources/motor-capacitor-inspection-report-checklist/) distinguishes these qualification records from the checks that accompany a production shipment.

Your equipment may need a tighter change in capacitance at its planned service interval than the supplier's method allows. Keep that equipment limit beside the qualification criterion. A class and duration won't tell you whether the tested change is near either limit. You need the measured data and a basis for relating the qualification and its conditions to the model and duty specified for your machine.

If the report gives only a percentage change, see what the lab used as its baseline. A change from the first reading on each specimen and a deviation from the marked nominal value describe different things. Keep the initial reading, final reading and reference for the limit together so your reviewer doesn't compare a drift result with a delivery tolerance.

Sometimes the report is for another case or capacitance in the same series. Your supplier can show you why that build represents the one you're ordering or identify what additional tests would be needed. Keep the supporting report reference and any limits on its coverage with the exact orderable part. The short capacitance test at goods-in can find a wrong part or provide a baseline, but doesn't qualify a changed film, winding or case as a motor capacitor for continuous operation.

## Which temperature and humidity conditions belong on the specification?

Our [photographed 20 µF CBB65 label](https://www.hanxingcapacitor.com/resources/cbb65-capacitor-temperature-ratings/) carries 40/85/21: −40 °C lower category temperature, +85 °C upper category temperature and a 21-day damp-heat test category. The same guide explains 40/70/21, which has a +70 °C upper category temperature with the same lower category temperature and damp-heat duration. Put the code for the actual ordered model on your drawing. A photo showing motor capacitor climatic category 40/85/21 on the sample can't fill in a missing rating for another suffix.

The 21-day marking is the motor capacitor damp heat category, a test category under defined conditions, not a promise for a cabinet that regularly gets wet inside. Describe the humidity your unit sees in operation and where condensation could form. A unit standing idle near a humid air stream and a sealed pack coming out of cold storage may see moisture for different reasons. A cold case can collect condensation when it is still below the dew point of the warmer air around it. Describe that transfer as well as the hours the cabinet runs.

For motor capacitor temperature rating selection, measure the case where the applicable specification calls for it. When the limit is the hottest outside case point, check it under representative high load with the actual bracket, enclosure and airflow. A sensor at the air inlet can read cooler than the can next to a motor or heat sink. Include the switch-on condition too, so your engineer can check the lower category temperature as well as the hottest run.

Keep the test position, sensor location, air temperature and equipment load with the result. If production moves the capacitor next to a discharge-air stream or changes its bracket, that record shows which assumptions no longer hold. The P029 label provides an operating-category reference; for transport and inventory, obtain the model's applicable storage temperature, humidity and packaging limits instead. If cold or long storage requires a check before unpacking or assembly, put it on the receiving instructions.

## What film and process information helps you judge life?

Our [workshop process gallery](https://www.hanxingcapacitor.com/factory/process-gallery/) shows the film line, reels and assembly equipment; the [manufacturing and quality overview](https://www.hanxingcapacitor.com/factory/) identifies film constructions for CBB60, CBB61 and CBB65. A production photo shows you what the process looks like; it says nothing about motor capacitor film quality and lifetime for a given model. For a life-class purchase, you need to know which film and winding the model actually uses and whether that construction is the one the endurance report covers.

In [published film-capacitor experiments by Du and Zhang](https://www.mdpi.com/2079-9292/13/14/2886), repeated self-healing reduced active electrode area and capacitance in the samples studied. That is a reason to read the measured capacitance drift as well as the report conclusion. It doesn't set a drift limit for every motor capacitor. For the unit you're buying, check its own method and limits along with the construction described in the report.

The qualification should follow the changes that can affect it. A revised dielectric grade, film thickness, electrode pattern, winding or case and fill can leave the same µF and VAC printed on the label. Put the drawing revision next to the approved model in your motor capacitor reliability specification and ask which changes require review before shipment. If the supplier proposes a change, have it show which earlier tests still cover it and which need new support.

At the next delivery, match the model, date or lot mark and approved revision with the incoming paperwork. If you have both builds on the shelf, you can then see which lot the endurance report covers and hold only the new lot for review. Checking the nominal capacitance on both versions won't resolve that question.

## What should the quote say about life and warranty?

Our [quotation and order terms](https://www.hanxingcapacitor.com/terms/) state that our models carry at least a three-year warranty. Your written quotation or contract sets the motor capacitor warranty terms: the start date, coverage, exclusions and claim procedure. The technical line should still give the operation class at its stated conditions. That's the motor capacitor design life vs warranty split: a higher class changes the rated operating hours, while the terms of that purchase decide which goods can be claimed and when.

A shipment-based start date can use up some coverage while you are holding stock for a planned installation. If two suppliers quote the same technical class, compare the warranty start event before treating their terms as equal. The quote should say whether the start is shipment, delivery or another agreed event, what remedy is available and who handles any agreed freight. Our terms ask for the order reference, model, batch mark and a description of the issue on an existing order.

| What you're buying | What belongs in the order file |
| --- | --- |
| Required continuous duty | Time energized, operating schedule, load states and electrical conditions |
| Life rating | Exact model, voltage, frequency, case temperature and duty for the stated operation class |
| Installed environment | Case measurement point and hot and cold limits, humidity and condensation, with separate storage conditions |
| Endurance support | Tested model or covered construction, method, duration, conditions, limits and actual results |
| Production revision | The approved build, lot identity and what changes must be reviewed |
| Warranty | Start event, term, coverage, exclusions, remedy and claim route |

Bring the duty profile, operating hours, terminal voltage and case temperature to the discussion about the part number. Our [model inquiry guide](https://www.hanxingcapacitor.com/buying-guide/) lists the motor, circuit and documents to send. With those details we can identify the model rating to review and put the supporting documents and warranty terms on the written quotation.

## Frequently Asked Questions

### How do I choose between Class A, B, C and D motor capacitors?

Pick the first documented class that meets the required energized hours at the specified voltage, case temperature, frequency and duty. IEC 60252-1 classes A, B, C and D correspond to 30,000, 10,000, 3,000 and 1,000 probable hours. For a 12,000-hour application, B falls short; look for an A row at the actual operating conditions rather than the highest class printed anywhere in the catalog.

### Can the same capacitor have two life ratings at different voltages?

Yes. IEC 60252-1 allows one motor capacitor to have more than one operation class with corresponding voltages. Read the class from the row that covers the exact model, terminal voltage, temperature, frequency and duty you need. If the quote only gives a class for a lower voltage, ask for the applicable rating before releasing the order.

### Does a 30,000-hour life class require a 30,000-hour test?

No. The 30,000 hours in a Class A motor capacitor rating describe probable operating life at its rated conditions. The endurance method sets the bench duration and stresses. To accept the qualification, check the tested model or covered construction, method, completed duration, limits and actual results, and link that report to the life row on the purchase specification.

### What does 40/85/21 tell me about heat and humidity?

It means a −40 °C lower category temperature, a +85 °C upper category temperature and a 21-day damp-heat test category for the marked capacitor. Compare those conditions with the temperature at the installed case and the likely humidity and condensation. For stock and transit, use the model's separate written storage and packaging conditions rather than the operating label.

### What film-related change should trigger a reliability review?

A change to the dielectric, electrode, winding, case or fill should trigger a review when it affects the construction covered by the endurance report. The supplier should identify the revised build and show why the earlier test still covers it or supply new evidence. Keep the approved revision with the part and batch marks, even if the nominal ratings are unchanged.

### Does buying a higher life class extend the warranty?

No, not by itself. A higher life class gives a higher probable operating-hours rating at its stated conditions. The written quotation or contract defines the warranty start event, coverage, exclusions and claim route. Keep the order number, model and batch mark so the part can be matched to the agreed terms if a claim comes up.

## Sources

- [Normsplash: IEC 60252-1:2010+AMD1:2013 consolidated version sample](https://www.normsplash.com/Samples/IEC/137918879/IEC-60252-1-2010-AMD1-2013-CSV-en-fr-2.pdf)
- [Bodine Electric: 42R series AC induction motor, model 0267](https://www.bodine-electric.com/products/ac-motors/42r-series-ac-induction-motor/0267/)
- [MDPI Electronics: Du and Zhang, film capacitor self-healing study](https://www.mdpi.com/2079-9292/13/14/2886)
- [Hanxing: Motor capacitor inspection report checklist](https://www.hanxingcapacitor.com/resources/motor-capacitor-inspection-report-checklist/)
- [Hanxing: CBB65 capacitor temperature ratings](https://www.hanxingcapacitor.com/resources/cbb65-capacitor-temperature-ratings/)
- [Hanxing: Process gallery](https://www.hanxingcapacitor.com/factory/process-gallery/)
- [Hanxing: Factory](https://www.hanxingcapacitor.com/factory/)
- [Hanxing: Quotation and order terms](https://www.hanxingcapacitor.com/terms/)
- [Hanxing: Motor capacitor buying guide](https://www.hanxingcapacitor.com/buying-guide/)
