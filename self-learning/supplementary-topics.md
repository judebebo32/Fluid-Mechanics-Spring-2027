# Self-Learning: Supplementary Topics

These syllabus topics are **not covered in the lecture slides or workbooks**. You are still expected to learn them. Each section below lists what to learn, the textbook reading, the key equations, free resources, and practice problems with answers so you can check your work.

| Topic | Module | Textbook (de Nevers) |
|---|---|---|
| **A. Excel for engineering data analysis** | 1 | Ch. 1–2 (property data) |
| **B. Unsteady-state mass balances** | 2 | Ch. 3 |
| **C. Siphons and tank draining** | 3 | Ch. 5, §5.10 |
| **D. Shell balances and the entrance region** | 5 | Ch. 6, §6.1–6.4 |
| **E. Hydraulic diameter and economic pipe size** | 7 | Ch. 6, §6.8–6.12 |

**Suggested time:** about 2–3 hours per topic. Do the reading, work through one resource, then try the practice problems before checking the answers.

---

## A. Excel for engineering data analysis

*Module 1 · Syllabus: "introduction to Excel and engineering data analysis"*

**What you should be able to do**

- Build a clean calculation sheet: labeled inputs, units in their own column, named cells, absolute vs relative references (`$A$1` vs `A1`).
- Plot data as an XY scatter chart, with labeled axes and units. Do not use a "line" chart for engineering data.
- Fit a trendline, or use `LINEST`, to get a correlation and its R².
- Use **Goal Seek** or **Solver** to solve an implicit equation. You will need this for the Colebrook equation in Module 6 and for pump operating points in Module 7.

**Resources**

- [EngineerExcel: free Excel course for engineers](https://engineerexcel.com/excel-free-training/). A free course by a practicing P.E., built around engineering examples.
- [freeCodeCamp: free Excel courses and tutorials](https://www.freecodecamp.org/news/excel-classes-online-free-excel-training-courses). Includes a full 3-hour video course for complete beginners.
- [Microsoft Excel video training](https://support.microsoft.com/en-us/office/excel-video-training-9bc05390-e94c-46af-a5b3-d7c22f6990bb). The official short videos on formulas, charts and Goal Seek.

**Practice problems**

1. The viscosity of water is 1.307, 1.002, 0.653, 0.467 and 0.355 mPa·s at 10, 20, 40, 60 and 80 °C. Fit the Andrade form ln μ = A + B/T, with T in kelvin. Use it to estimate μ at 50 °C.
2. Use Goal Seek to find the friction factor from the Colebrook equation for Re = 79,400 and ε/D = 0.0005. Compare your answer with the Moody chart.

<details><summary>Answers</summary>

1. A ≈ −6.33 and B ≈ 1860 K, so μ(50 °C) ≈ 0.56 mPa·s. The tabulated value is 0.547 mPa·s.
2. Set up a cell for f, a cell for the residual of the Colebrook equation, then Goal Seek the residual to 0 by changing f. You should find f_D ≈ 0.0210. Check that your Darcy/Fanning convention matches the [Course Conventions](../course-information/conventions.md).

</details>

---

## B. Unsteady-state mass balances

*Module 2 · Syllabus: "steady and unsteady mass balances"*

**What you should be able to do**

- Write the general balance, **accumulation = in − out (+ generation − consumption)**, and keep the accumulation term.
- Turn it into a differential equation, separate variables, and integrate using the initial condition.
- Handle the classic cases: filling or draining tanks, and a well-mixed tank whose concentration changes over time.

**Key equations**

- Total mass: dm/dt = Σṁ_in − Σṁ_out
- Constant-density tank of cross-section A: A·dh/dt = Q_in − Q_out
- Well-mixed tank, constant V and Q, clean feed: dc/dt = −(Q/V)c, so c(t) = c₀·e^(−t/τ) with τ = V/Q

**Resources**

- [LibreTexts: Introduction to Unsteady-state Operations](https://eng.libretexts.org/Bookshelves/Chemical_Engineering/Foundations_of_Chemical_and_Biological_Engineering_I_(Verret_Qiao_Barghout)/05%3A_Unsteady-state_Operations_and_Process_Control/5.01%3A_Introduction_to_Unsteady-state_Operations). An open textbook chapter that starts from a draining-tank example.
- [LearnChemE: Material balances on transient processes, example problems](https://learncheme.com/quiz-yourself/interactive-self-study-modules/material-balances-on-transient-processes/material-balances-on-transient-processes-example-problems/). Try each problem first, then watch the screencast solution.
- [LearnChemE interactive simulation: transient material balance](https://learncheme.github.io/demos/TransientMaterialBalances/dist). A draining tank with continuous feed. Change the sliders and watch the response.
- [METU self-study module: unsteady material and energy balances (PDF)](https://ocw.metu.edu.tr/mod/resource/view.php?id=9686). Worked tank-level examples.
- [TU Delft OCW: mass balance examples](https://ocw.tudelft.nl/course-lectures/1-2-mass-balance-examples/). Short videos, including a stirred-tank dilution problem.
- [BYU ChE 374, Lecture 6: mass balance examples (PDF)](https://www.et.byu.edu/~mjm82/che374/Fall2024/LectureNotes/Lecture_6_notes.pdf). Fluid-mechanics notes covering fixed and variable control volumes.

**Practice problems**

1. A vertical cylindrical tank, 2 m in diameter, receives water at 0.010 m³/s while 0.006 m³/s is withdrawn. How long does the level take to rise 1 m?
2. A 100 L well-mixed vessel contains a dye at concentration c₀. Clean water flows in and out at 10 L/s. When does the concentration reach c₀/2?

<details><summary>Answers</summary>

1. dh/dt = 0.004 / (π·1²) = 1.27×10⁻³ m/s, so t ≈ 785 s ≈ 13 min.
2. τ = 10 s, and t = τ·ln 2 ≈ 6.9 s.

</details>

---

## C. Siphons and tank draining

*Module 3 · Syllabus: "unsteady flow; applications to tanks and siphons; tank drainage"*

**What you should be able to do**

- Apply Bernoulli along a siphon to find the exit velocity and the pressure at the crest.
- Find the maximum crest height before the pressure falls to the vapor pressure, at which point cavitation breaks the siphon.
- Combine Torricelli (quasi-steady Bernoulli) with an unsteady mass balance to find draining time.

**Key equations**

- Siphon exit velocity, frictionless: V = √(2g·Δz), where Δz is the drop from the free surface to the outlet
- Crest pressure: p_crest = p_atm − ρg·z_crest − ρV²/2, where z_crest is measured above the free surface
- Cavitation limit: p_crest ≥ p_vap
- Draining, with orifice area A_o and discharge coefficient C_d: A_t·dh/dt = −C_d·A_o·√(2gh)
- Time to drain from h₀ to empty: t = (A_t / (C_d·A_o))·√(2h₀/g)

**Resources**

- [Purdue (Wassgren): siphon over a hill without cavitation, worked example (PDF)](https://engineering.purdue.edu/~wassgren/teaching/ME30800/Examples/bernoulli_02.pdf). The textbook siphon-cavitation analysis, done step by step.
- [University of Washington (Finlayson): tank drainage problem](https://faculty.washington.edu/finlayso/ebook/fluid/tank/tank.htm). Solves draining with combined mechanical-energy and mass balances, following Bird et al.
- [University at Buffalo CE 427: mathematical modeling of tank draining (PDF)](https://wwwcourses.sens.buffalo.edu/ce427/Fall05Tank%20Draining.pdf). A lab handout that builds three draining models of increasing complexity.
- [LibreTexts: The Siphon](https://phys.libretexts.org/Courses/Prince_Georges_Community_College/General_Physics_I%3A_Classical_Mechanics/52%3A_Fluid_Dynamics/52.05%3A_The_Siphon). A short conceptual Bernoulli treatment.

**Practice problems**

1. A siphon drains water at 20 °C (ρ = 998 kg/m³, p_vap = 2.34 kPa) from an open tank. The outlet is 3 m below the free surface and the crest is 1.5 m above it. Ignore friction. Find (a) the exit velocity, (b) the absolute pressure at the crest, and (c) the maximum crest height before cavitation.
2. An open cylindrical tank, 1 m in diameter, holds water to a depth of 2 m. It drains through a 2.5 cm sharp-edged orifice in the bottom (C_d = 0.61). How long does it take to empty?

<details><summary>Answers</summary>

1. (a) V = √(2·9.81·3) ≈ 7.67 m/s. (b) p ≈ 101.3 − 14.7 − 29.4 ≈ 57.3 kPa abs. (c) z_max = (p_atm − p_vap)/(ρg) − 3 ≈ 10.1 − 3 ≈ 7.1 m above the free surface. Friction would make this smaller.
2. A_t/A_o = (1/0.025)² = 1600, so t = (1600/0.61)·√(2·2/9.81) ≈ 1675 s ≈ 28 min.

</details>

---

## D. Shell balances and the entrance region

*Module 5 · Syllabus: "entrance region and fully developed flow; introduction to shell balances for pipe flow"*

**What you should be able to do**

- Set up a momentum balance on a thin cylindrical shell (thickness Δr, length L) in steady laminar pipe flow, let Δr → 0, and get the shear-stress profile.
- Substitute Newton's law of viscosity, apply the boundary conditions (no slip at the wall, finite velocity at the centerline), and get the parabolic velocity profile.
- Integrate to get the Hagen–Poiseuille equation, and from it the laminar friction factor.
- Explain the entrance region, and estimate the entrance length.

**Key equations** (horizontal pipe of radius R, pressure drop Δp over length L)

- Shear stress: τ_rz = (Δp/L)·r/2
- Velocity profile: v_z(r) = (Δp·R²/(4μL))·[1 − (r/R)²], with v_max = 2·V_avg
- Hagen–Poiseuille: Δp = 32μL·V_avg / D²
- Laminar friction factor: f_Fanning = 16/Re, f_Darcy = 64/Re
- Entrance length (rule of thumb): L_e/D ≈ 0.06·Re (laminar) and ≈ 4.4·Re^(1/6) (turbulent)

**Resources**

- [Wikipedia: Shell balance](https://en.wikipedia.org/wiki/Shell_balance). A clear overview of the method, its assumptions, and a worked pipe-flow case.
- [Ankara University: shell momentum balances and velocity distributions in laminar flow (lecture notes)](https://acikders.ankara.edu.tr/mod/resource/view.php?id=133047). Gives the four-step recipe: shell balance, flux equation, Newton's law, boundary conditions.
- [Ankara University: shell momentum balance and velocity profile in a pipe (slides)](https://acikders.ankara.edu.tr/mod/resource/view.php?id=2823). A pipe-flow derivation that ends in the Hagen–Poiseuille equation.
- [BYU ChE 374 lecture notes](https://www.et.byu.edu/~mjm82/che374/Fall2024/LectureNotes/Lecture_6_notes.pdf). Same course series as Topic B. Browse the later lectures on viscous flow.

**Practice problems**

1. Starting from a shell balance, show that the average velocity is half the maximum velocity for laminar pipe flow.
2. Glycerin (ρ = 1260 kg/m³, μ = 1.41 Pa·s) flows through a horizontal tube with D = 2 cm and L = 1 m, under Δp = 10 kPa. Find V_avg, v_max and Q, and confirm the flow is laminar.

<details><summary>Answers</summary>

1. Q = ∫₀ᴿ v_z·2πr dr = π·Δp·R⁴/(8μL). Dividing by πR² gives V_avg = Δp·R²/(8μL) = v_max/2.
2. V_avg = Δp·D²/(32μL) ≈ 0.089 m/s, v_max ≈ 0.177 m/s, and Q ≈ 2.8×10⁻⁵ m³/s. Re ≈ 1.6, so the flow is laminar.

</details>

---

## E. Hydraulic diameter and economic pipe size

*Module 7 · Syllabus: "noncircular channels and hydraulic diameter; economic pipe diameter and velocity"*

**What you should be able to do**

- Compute the hydraulic diameter of a noncircular duct, and use it in Re, ε/D and the friction-loss equation.
- Know the limits of the hydraulic diameter. It works well for turbulent flow and for shapes that are not too elongated, but it is poor for laminar flow.
- Explain the trade-off behind economic pipe size: a bigger pipe costs more to buy and install but costs less to pump through. The optimum diameter minimizes the total annual cost.
- Use typical velocity guidelines and an optimum-diameter correlation for quick estimates.

**Key equations**

- Hydraulic diameter: D_h = 4A / P_wetted
- Rectangle a × b, running full: D_h = 2ab/(a + b)
- Annulus: D_h = D_outer − D_inner
- Use the **actual** flow area for velocity: V = Q/A, not Q/(πD_h²/4)
- Optimum diameter for turbulent flow in steel pipe (Peters & Timmerhaus, SI units): D_opt ≈ 0.363·Q^0.45·ρ^0.13, with D in m, Q in m³/s and ρ in kg/m³
- Rule of thumb: water and similar liquids run at about 1–3 m/s in process lines

**Resources**

- [NPTEL (IIT): non-circular ducts and hydraulic diameter](https://archive.nptel.ac.in/content/storage2/courses/101103004/module5/lec6/1.html). Shows how the hydraulic radius follows from the momentum balance.
- [FAMU-FSU lecture slide: non-circular pipes](https://web1.eng.famu.fsu.edu/~alvi/EML3016/Lecture-notes-new/pipe%20flow%20considerations/tsld005.htm). Covers when the approximation is acceptable (aspect ratio below about 4 for rectangles).
- [Wikipedia: Hydraulic diameter](https://en.wikipedia.org/wiki/Hydraulic_diameter). A table of D_h for common shapes. Note that D_h = 4 × hydraulic radius, not 2 ×.
- [LMNO Engineering: non-circular duct calculator](https://lmnoeng.com/PipeDuct.php). Use it to check your answers.
- [Chemical Engineering magazine: recommended fluid velocities in pipelines](https://www.chemengonline.com/recommended-fluid-velocities-pipelines/). Explains why velocity rules of thumb need updating as energy and material costs change.

**Practice problems**

1. Find D_h for (a) a 0.30 m × 0.15 m rectangular duct running full, and (b) the annulus between a 3 cm tube and a 5 cm pipe.
2. Water (ρ = 1000 kg/m³) must be pumped at 0.010 m³/s. Estimate the economic pipe diameter and the resulting velocity, then choose the nearest standard pipe size.

<details><summary>Answers</summary>

1. (a) D_h = 2(0.30)(0.15)/0.45 = 0.20 m. (b) D_h = 5 − 3 = 2 cm.
2. D_opt ≈ 0.363·(0.01)^0.45·(1000)^0.13 ≈ 0.112 m, giving V ≈ 1.0 m/s. That is inside the 1–3 m/s guideline. The nearest standard size is 4-inch Schedule 40 (ID 102 mm, V ≈ 1.2 m/s).

</details>

---

*Questions on any of these topics are welcome in office hours. Material from this page may appear on homework and exams in the module it belongs to.*
