---
cover: .gitbook/assets/cover.png
coverY: 0
---

# ENGR 233: Chemical Engineering Fluid Mechanics

**Bucknell University · Department of Chemical Engineering**

**Instructor: [Prof. Jude Okolie](https://www.judeokolie.com), Assistant Professor of Chemical Engineering**

Every chemical plant is, at heart, a network of fluids on the move. Crude oil is pumped through refineries. Cooling water circulates through heat exchangers. Reactants are fed into reactors, slurries are pushed through pipelines, and cell cultures are stirred in bioreactors. Choosing the right pump, sizing a pipe or predicting the force on a bend means understanding how fluids behave. That understanding is what this course gives you.

ENGR 233 takes you from fluids at rest to fluids in motion. You will build the toolkit chemical engineers use every day: hydrostatics, the Bernoulli and mechanical-energy balances, friction in pipes and fittings, pump selection, and momentum balances. You will also meet dimensional analysis and non-Newtonian flow. The emphasis is on **engineering judgment**: setting up a problem, choosing the right balance, and checking that the answer makes physical sense.

## Course at a glance

| | |
|---|---|
| **Credit** | 1 unit: 3 hours of lecture and 2 hours of lab per week |
| **Prerequisites** | ENGR 100 and ENGR 215 · Corequisite: CHEG 210 |
| **Textbook** | Noel de Nevers, *Fluid Mechanics for Chemical Engineers*, 3rd ed., McGraw-Hill, 2005 |
| **This book covers** | The **lecture** component (10 modules with slides, workbooks, key equations and self-learning guides) and the **laboratory** component (5 structured labs) |
| **Lab** | Five structured experiments with manuals, workbooks, Excel templates and videos. See [Laboratory](laboratory/README.md) |

> 🧪 **About the lab component.** ENGR 233 has a weekly experimental laboratory worth 20 % of your grade. The five labs, with their demonstrations, manuals, workbooks, Excel templates and videos, are in the **[Laboratory](laboratory/README.md)** part of this book. Start with the Lab 1 self-learning guide.

## The big picture: three conservation laws

Almost every problem in this course is one of three balances applied to a well-chosen control volume:

| Balance | What it tells you | Where you use it |
|---|---|---|
| **Mass** | What goes in either comes out or accumulates | Modules 2, 3 and every flow problem after that |
| **Mechanical energy** (Bernoulli + friction + pumps) | How pressure, velocity and elevation trade off, and how much energy friction costs | Modules 3–7 |
| **Momentum** | The forces fluids exert on pipes, bends, plates and nozzles | Modules 8–9 |

Modules 5–7 bring in the real world: viscosity, laminar versus turbulent flow, the friction factor and the Moody chart, minor losses, and pumps. Module 10 steps back to show how dimensionless groups tie everything together.

## What you will be able to do

By the end of the course you should be able to:

1. **Apply fluid-flow fundamentals to process design.** Size pipes, estimate pressure drops and select pumps.
2. **Use momentum balances** to find the forces in jets, bends, reducers and other flow devices.
3. **Reason with dimensionless numbers** such as Re, the friction factor and the loss coefficients, and know when a correlation applies.
4. **Communicate technical work clearly**, with labeled diagrams, stated assumptions, units in every step and a sanity check on the result.

Designing and running experiments (the course's experimental outcome) is developed in the [Laboratory](laboratory/README.md) component.

## How each module works

| Step | What to do | Where |
|---|---|---|
| 1. **Prepare** | Read the textbook sections listed on the module page | de Nevers |
| 2. **Engage** | Come to class, work through the slides and example problems | Lecture slides (PDF) |
| 3. **Practice** | Complete the student workbook, showing units and reasoning | Workbook (PDF) |
| 4. **Fill the gaps** | Work through any self-learning topics for the module | [Supplementary Topics](self-learning/supplementary-topics.md) |
| 5. **Check yourself** | Try the quick self-check and the key-equation list | Module page |

## Expectations

**What we expect from you**

- **Show up and engage.** Attend every class on time, and tell the instructor in advance about any absence, including athletic travel.
- **Plan for 12 hours a week.** A one-unit Bucknell course expects at least 12 hours of academic engagement per week, in and out of class.
- **Do the workbook honestly.** Attempt each question before looking anything up. The workbooks are practice, and wrong attempts are how you learn.
- **Write it like an engineer.** Sketch the system, define the control volume, state assumptions, carry units and box the answer.
- **Name your conventions.** Say which friction factor (Darcy or Fanning) and which Re threshold you use. See [Course Conventions](course-information/conventions.md).
- **Ask early.** If something is not clicking, or a group or assignment issue comes up, raise it right away rather than the week before an exam.
- **Follow the Honor Code and the AI policy.** See [Grading and Policies](course-information/grading-and-policies.md).

**What you can expect from this course**

- Every module's slides, workbook, outcomes and key equations in one place, on this site.
- Consistent conventions across modules, with differences flagged where textbooks disagree.
- Self-learning guides, with worked practice problems and answers, for topics that are not in the slides.
- Assessment that rewards understanding and clear reasoning, not just final numbers.

## Assessment at a glance

| Component | Weight | Notes |
|---|---|---|
| Participation and workbooks | 10 % | Weekly workbooks submitted at the end of each module |
| Assignments | 20 % | Problem sets |
| Laboratory | 20 % | Lab workbooks and team reports. See [Laboratory](laboratory/README.md) |
| Exams | 50 % | Cover lecture modules, including self-learning topics |

Grades are not curved. The full scale is in [Grading and Policies](course-information/grading-and-policies.md).

## Tools you will need

- A scientific calculator, and a spreadsheet such as **Excel**. Goal Seek and Solver are handy for the Colebrook equation and pump operating points. New to Excel? Start with [Topic A of the self-learning guide](self-learning/supplementary-topics.md).
- The textbook, and the [formula sheet](resources/formula-sheet.md).
- A habit of writing units on every number.

## Modules

| # | Module | Learning objectives | Materials |
|---|---|---|---|
| 1 | [Introduction to Fluid Mechanics and Fluid Properties](module-01-fluid-properties/README.md)<br><small>de Nevers Ch. 1–2</small> | • Explain what makes a material a fluid and distinguish fluids from solids.<br>• Differentiate liquids and gases using molecular behavior.<br>• Define and calculate density, specific volume, specific weight and specific gravity.<br>• Explain viscosity and distinguish Newtonian from non-Newtonian behavior.<br>• Select the fluid properties that matter for a given engineering problem. | [Slides](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-01-slides.pdf)<br>[Workbook](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-01-workbook.pdf)<br>[Solutions 🔒](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-01-solutions.pdf) |
| 2 | [Fluid Statics and Mass Balances](module-02-statics-mass-balance/README.md)<br><small>de Nevers Ch. 2–3</small> | • Derive the hydrostatic equation from a force balance on a fluid element.<br>• Apply hydrostatic relations to liquids and to the (compressible) atmosphere.<br>• Use absolute, gauge and vacuum pressure correctly.<br>• Solve manometer and barometer problems with a systematic pressure walk.<br>• Write steady and unsteady mass balances using ṁ = ρQ = ρVA. | [Slides 2a](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-02a-slides.pdf)<br>[Slides 2b](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-02b-slides.pdf)<br>[Workbook](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-02-workbook.pdf)<br>[Solutions 🔒](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-02-solutions.pdf) |
| 3 | [Bernoulli Equation and Mechanical Energy Balance](module-03-bernoulli/README.md)<br><small>de Nevers Ch. 5, §5.1–5.7, §5.10</small> | • Classify a flow regime with the Reynolds number.<br>• Use continuity to relate area and velocity.<br>• Apply Bernoulli's equation between two points and state its assumptions.<br>• Extend the energy balance with friction loss and pump work.<br>• Determine pump head and pump power. | [Slides](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-03-slides.pdf)<br>[Workbook](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-03-workbook.pdf)<br>[Solutions 🔒](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-03-solutions.pdf) |
| 4 | [Bernoulli Applications and Flow Measurement](module-04-flow-measurement/README.md)<br><small>de Nevers Ch. 5, especially §5.5 and §5.8</small> | • Apply Bernoulli and continuity to common flow-measurement devices.<br>• Distinguish static, dynamic and stagnation pressure.<br>• Explain how a rotameter works.<br>• Compare gradual (diffuser) and sudden expansions.<br>• Distinguish theoretical from actual flow rate using a discharge coefficient. | [Slides](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-04-slides.pdf)<br>[Workbook](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-04-workbook.pdf)<br>[Solutions 🔒](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-04-solutions.pdf) |
| 5 | [Laminar and Turbulent Flow](module-05-laminar-turbulent/README.md)<br><small>de Nevers Ch. 6, §6.1–6.4</small> | • Distinguish laminar, transitional and turbulent pipe flow.<br>• Explain instantaneous versus time-averaged velocity.<br>• Calculate Re and use it to classify internal flow.<br>• Sketch and interpret laminar and turbulent velocity profiles. | [Slides](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-05-slides.pdf)<br>[Workbook](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-05-workbook.pdf)<br>[Solutions 🔒](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-05-solutions.pdf) |
| 6 | [Pipe Friction and Pressure Drop](module-06-pipe-friction/README.md)<br><small>de Nevers Ch. 6, §6.1–6.7</small> | • Relate wall shear stress to pressure loss.<br>• Select a friction factor from the flow regime and pipe roughness.<br>• Combine straight-pipe and fitting losses.<br>• Calculate pump head and check simple series and parallel pipe systems. | [Slides](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-06-slides.pdf)<br>[Workbook](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-06-workbook.pdf)<br>[Solutions 🔒](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-06-solutions.pdf) |
| 7 | [Piping Systems, Minor Losses and Pumps](module-07-minor-losses-pumps/README.md)<br><small>de Nevers Ch. 6, §6.8–6.12; selected Ch. 10</small> | • Distinguish major (wall-friction) and minor (fitting) losses.<br>• Calculate total head loss with Darcy–Weisbach plus loss coefficients, using the right reference velocity.<br>• Apply the mechanical energy balance to find required pump head.<br>• Calculate hydraulic and shaft power; find the operating point; check NPSH. | [Slides](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-07-slides.pdf)<br>[Workbook](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-07-workbook.pdf)<br>[Solutions 🔒](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-07-solutions.pdf) |
| 8 | [Momentum Balances](module-08-momentum-balances/README.md)<br><small>de Nevers Ch. 7, §7.1–7.2</small> | • Apply Newton's second law to a flowing fluid.<br>• Choose a control volume and identify all external forces on it.<br>• Write and simplify the linear momentum balance in each direction.<br>• Calculate forces on plates, pipes, reducers, elbows and splitters. | [Slides](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-08-slides.pdf)<br>[Workbook](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-08-workbook.pdf)<br>[Solutions 🔒](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-08-solutions.pdf) |
| 9 | [Applications of Momentum Balances](module-09-momentum-applications/README.md)<br><small>de Nevers Ch. 7, §7.3</small> | • Size supports for jet impact on plates and anchor loads at elbows.<br>• Estimate rocket and jet thrust including the exit-pressure term.<br>• Combine momentum, continuity and energy balances for a sudden expansion.<br>• Analyze eductors and mixing junctions with an axial momentum balance. | [Slides](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/module-09-slides.pdf)<br>*No workbook* |
| 10 | [Dimensional Analysis and Special Fluid Flows](module-10-self-learning/README.md)<br><small>de Nevers Ch. 9; intro Ch. 8 & 13</small> | • Check any equation for dimensional homogeneity.<br>• Use the Buckingham π method to find dimensionless groups.<br>• Interpret Re, Fr, We, Ma and Eu as force ratios.<br>• Use similitude to scale model results to a prototype.<br>• Describe when compressible or non-Newtonian behavior changes the methods. | [Self-learning guide](module-10-self-learning/README.md) |

## Interactive practice

Every module has an [interactive practice page](https://judebebo32.github.io/Fluid-Mechanics-Spring-2027/) with one exercise per learning outcome. The exercises are randomized and auto-checked, and include worked solutions and a mastery tracker.

## Laboratory

| Lab | Experiment | Demonstrations |
|---|---|---|
| 1 | [Introduction to Fluid Mechanics Experiments](laboratory/lab-01-introduction.md): procedures, measurements, Excel analysis, fluid properties | Fluid statics and pressure measurement |
| 2 | [Tank Drainage and Siphon](laboratory/lab-02-tank-drainage-siphon.md) | Bernoulli and flow measurement (Venturi, orifice) |
| 3 | [Flow Regimes and Reynolds Number](laboratory/lab-03-reynolds.md) | Osborne Reynolds dye visualization |
| 4 | [Pressure Drop in Pipes and Minor Losses](laboratory/lab-04-pipe-friction.md) | Piping-system and minor-loss exercise |
| 5 | [Impact of a Jet and Fluid Forces](laboratory/lab-05-impact-of-jet.md) | Momentum demonstrations |

See the [Laboratory overview](laboratory/README.md) for manuals, workbooks, Excel templates and videos.

## Start here

- [Syllabus summary](course-information/syllabus.md)
- [Laboratory overview and Lab 1 self-learning guide](laboratory/README.md)
- [Grading and policies](course-information/grading-and-policies.md)
- [Course conventions: read before Module 3](course-information/conventions.md)
- [Formula sheet](resources/formula-sheet.md)
- [Self-learning: supplementary topics not in the slides](self-learning/supplementary-topics.md)
- [Full syllabus (PDF)](https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/.gitbook/assets/syllabus.pdf)

## About the instructor

**[Jude Okolie](https://www.judeokolie.com)** is an Assistant Professor of Chemical Engineering at Bucknell University. His research focuses on sustainable energy and process systems, including biofuels, hydrogen and waste-to-value processes, and the use of artificial intelligence in chemical engineering. Students have the chance to join his research lab. Find out more on his **[personal website](https://www.judeokolie.com)**.
