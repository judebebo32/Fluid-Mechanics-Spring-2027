DOCS = []

# ---------------------------------------------------------------- LAB 2 MANUAL
DOCS.append(dict(out="lab-02-manual", lab=2, kind="Lab Manual",
title="Tank Drainage and Siphon Experiments", md=r"""
# Goals
- Apply the mechanical energy (Bernoulli) equation with losses and an unsteady mass balance to predict how fast a tank drains through an outlet tube and through a siphon.
- Measure liquid level versus time and compare it with the model.
- Determine an experimental discharge (loss) coefficient and explain what it represents physically.
- Explore how outlet length and siphon outlet elevation change the drainage rate.
# Background
Review de Nevers Chapters 5–6 (Bernoulli equation, unsteady mass balances) and the Lab 1 self-learning guide (Excel, plotting, uncertainty).
## Drainage through a bottom outlet tube
A tank of cross-sectional area A_T contains liquid at height h above the tank bottom. It drains through a vertical tube of internal area a whose exit is a distance z_e below the tank bottom. Apply the mechanical energy balance between the free surface (1) and the tube exit (2). Both are at atmospheric pressure, and the surface velocity is negligible when A_T ≫ a:
EQ: g (h + z_e) = (v²/2) (1 + K_ent + f L/d)
which gives the quasi-steady exit velocity
EQ: v = C √[2g (h + z_e)]        C = 1 / √(1 + K_ent + f L/d)
C is the velocity (discharge) coefficient: C = 1 for an ideal, frictionless outlet (Torricelli). An unsteady mass balance on the tank links the level to the outflow:
EQ: A_T dh/dt = − a v = − a C √[2g (h + z_e)]
Separating variables and integrating from h₀ at t = 0:
EQ: √(h + z_e) = √(h₀ + z_e) − (a C / A_T) √(g/2) · t
A plot of √(h + z_e) versus t should therefore be a **straight line** whose slope gives C. The time to drain from h₀ to h₁ is
EQ: t = (A_T / (a C)) √(2/g) [ √(h₀ + z_e) − √(h₁ + z_e) ]
NOTE: **Key insight:** a longer outlet tube adds driving head (z_e) but also adds friction (f L/d). Whether it speeds up or slows down drainage depends on which effect wins. Predict before you measure.
## Siphon drainage
A siphon is a tube that rises over the tank wall and discharges at a point below the liquid surface. Once primed, the same energy balance applies, with z_e now the vertical distance from the tank bottom down to the siphon outlet and with extra losses for the bends:
EQ: v = C_s √[2g (h + z_e)]        C_s = 1 / √(1 + K_ent + ΣK_bends + f L/d)
The flow continues while the outlet stays below the free surface. The pressure is lowest at the crest, a height z_c above the free surface:
EQ: p_crest = p_atm − ρ g z_c − ρ (v²/2)(1 + K_ent + f L_up/d)
If p_crest falls toward the vapour pressure of the liquid (or dissolved air comes out of solution), the siphon breaks. For water at room temperature this limits z_c to well under 10 m; in the lab you will see air bubbles collect at the crest long before that limit.
## Friction factor
For the outlet tube, use f = 64/Re for laminar flow (Re < 2300) and the Blasius relation f = 0.316 Re^(−0.25) for smooth turbulent flow (4000 < Re < 10⁵). Because v changes as the tank drains, you may either use an average f, or solve for v at each level by iteration in Excel.
# Apparatus
- Transparent cylindrical drainage tank with a level scale (mm), mounted on the hydraulics bench
- Interchangeable bottom outlet tubes of different lengths (record each L and inside diameter d)
- Flexible siphon tube with a clip; ruler or tape to measure crest and outlet heights
- Stopwatch (phone) or video recording of the level scale; thermometer
- Hydraulics bench volumetric tank for an independent flow-rate check
Record the tank inside diameter D_T, each tube's d and L, and z_e for every configuration before you start.
# Safety and good practice
- Keep the bench area dry and route the discharge into the bench channel or a bucket.
- Do not prime the siphon by mouth. Fill the tube by submerging it, or use the bench supply with the outlet clipped.
- Make sure the tank is level and the outlet is vertical before each run.
# Procedure
## Part A: Drainage through a bottom outlet tube
1. Fit the shortest outlet tube. Close the outlet with a stopper or clip and fill the tank to the top mark (h₀). Record h₀ and the water temperature.
2. Start a video recording of the level scale (include a stopwatch in view), or prepare to call out times.
3. Remove the stopper and start timing. Record the time at which the level passes each 20–25 mm mark down to a low level h₁ (do not let the tank empty completely, to avoid vortex and air-entrainment effects).
4. Repeat the run once more for the same tube. The two runs should agree within a few per cent.
5. Repeat Steps 1–4 for at least one longer outlet tube.
6. For one tube, measure the outflow directly at a fixed level by holding the level steady with the bench supply and collecting outflow in the volumetric tank (Q = V/t). This gives a steady-state check of C.
## Part B: Siphon drainage
7. Remove the outlet tube and plug the bottom connection. Fill the tank to h₀.
8. Prime the siphon tube (fully water-filled, no bubbles) and clip its outlet. Place the inlet well below the surface and fix the outlet at a measured height z_e below the tank bottom.
9. Measure the crest height above the initial free surface, z_c.
10. Open the clip, start timing, and record level versus time as in Part A, until the level approaches the siphon inlet.
11. Repeat with the outlet at a second, lower elevation. Observe what happens if you raise the outlet above the free surface.
12. Optional: raise the crest in steps and note when bubbles begin to accumulate at the crest.
# Data analysis and required results
1. For every run, tabulate t, h and √(h + z_e) (SI units).
2. Plot √(h + z_e) versus t for each configuration. Fit a straight line and use its slope to calculate the experimental C (or C_s).
3. Compute the theoretical C from 1/√(1 + K_ent + f L/d) using K_ent ≈ 0.5 (sharp entrance) and a friction factor evaluated at the average Reynolds number. State the value of d, L, T, ρ and μ used.
4. Overlay predicted h(t) curves (ideal C = 1 and theoretical C with losses) on the measured h(t) data for each configuration.
5. Compare measured and predicted drainage times from h₀ to h₁ (percent difference).
6. For the siphon, estimate the minimum pressure at the crest at the start of the run.
## Required tables and figures
- Table 1: Configuration data (D_T, d, L, z_e, h₀, h₁, T).
- Table 2: Experimental C, theoretical C, drainage times (measured, ideal, with losses), and percent differences.
- Figure 1: h versus t for all outlet tubes, measured (markers) and predicted (lines).
- Figure 2: √(h + z_e) versus t with linear fits.
- Figure 3: h versus t for the two siphon outlet elevations.
# Discussion questions
1. Why is √(h + z_e) linear in time? What assumption does the quasi-steady approach make, and when would it fail?
2. Did the longer outlet tube drain the tank faster or slower? Explain using the driving head and loss terms.
3. Your experimental C is less than 1. Which loss terms explain the difference? Is the flow in the outlet tube laminar or turbulent during the run?
4. How does lowering the siphon outlet change the drainage rate, and why does the siphon stop if the outlet is raised above the free surface?
5. What limits the height of the siphon crest? Estimate the maximum crest height for water at 20 °C.
6. Identify the largest source of uncertainty in C and how it could be reduced.
# Laboratory report
Submit a short team report (abstract, introduction, methods, results, discussion, conclusion) focused on clear presentation of Figures 1–3 and Table 2. Explain how the Bernoulli equation and the unsteady mass balance were combined, rather than only listing results.
"""))

# ---------------------------------------------------------------- LAB 2 WORKBOOK
DOCS.append(dict(out="lab-02-workbook", lab=2, kind="Student Workbook", student=True,
title="Tank Drainage and Siphon Experiments", md=r"""
# Part A. Pre-lab
1. Starting from the mechanical energy balance, derive v = C√[2g(h + z_e)] for the outlet tube, stating every assumption.
LINES: 5
2. Combine this with the unsteady mass balance and integrate to obtain √(h + z_e) versus t.
LINES: 5
3. Prediction: a tank with D_T = 0.30 m drains through a tube with d = 6 mm, L = 0.20 m and z_e = 0.20 m. Taking C = 0.60, how long does it take to drain from h₀ = 0.40 m to h₁ = 0.05 m? Repeat for C = 1.
LINES: 4
4. Will a longer outlet tube drain the tank faster or slower? Write your prediction and reasoning before the lab.
LINES: 3

# Part B. Configuration data
Water temperature: ______ °C     ρ = ______ kg/m³     μ = ______ Pa·s     Tank inside diameter D_T = ______ m
TABLE: Config. | Outlet / siphon | d (mm) | L (m) | z_e (m) | z_c (m) | h₀ (mm) | h₁ (mm)
| A1 | Short tube | | | | – | | |
| A2 | Long tube | | | | – | | |
| B1 | Siphon, outlet 1 | | | | | | |
| B2 | Siphon, outlet 2 | | | | | | |

# Part C. Level–time data
TABLE: h (mm) | A1 run 1 t (s) | A1 run 2 t (s) | A2 run 1 t (s) | A2 run 2 t (s) | B1 t (s) | B2 t (s)
ROWS: 16
## Steady-state check (Part A, Step 6)
Level held at h = ______ mm.   Volume collected ______ L in ______ s, ______ s.   Q = ______ m³/s   →   C = Q / (a√[2g(h + z_e)]) = ______

# Part D. Demonstration: Bernoulli and flow measurement
Use the Lab 2 Bernoulli manual for the Venturi apparatus. Record one set of readings at two flow rates.
TABLE: Q (L/min) | h₁ | h₂ | h₃ | h₄ | h₅ | h₆ (mm H₂O)
ROWS: 2
1. At which tap is the static pressure lowest? Explain using continuity and the Bernoulli equation.
LINES: 3
2. Using the throat and inlet readings, calculate the ideal Venturi flow rate Q = A₂√[2g(h₁ − h₂)/(1 − (A₂/A₁)²)] and compare with the measured Q to find the discharge coefficient C_d.
LINES: 4
3. Why does an orifice plate have a lower discharge coefficient and a larger permanent pressure loss than a Venturi?
LINES: 3

# Part E. Analysis (Excel)
Use the Lab 2 Excel template. Attach your plots.
TABLE: Config. | Slope of √(h+z_e) vs t | C experimental | Re (avg) | C theoretical | t measured (s) | t ideal (s) | t with losses (s)
ROWS: 4
1. Did your prediction about tube length hold? Explain using your results.
LINES: 4
2. Estimate the crest pressure for siphon run B1 at the start of drainage. How close was it to the vapour pressure of water?
LINES: 3
3. Conclusion (3–4 sentences).
LINES: 4
"""))

# ---------------------------------------------------------------- LAB 3 WORKBOOK
DOCS.append(dict(out="lab-03-workbook", lab=3, kind="Student Workbook", student=True,
title="Flow Regimes and Reynolds Number", md=r"""
This workbook accompanies the Lab 3 manual (Flow Regimes and Reynolds Number). Complete Part A before the lab. Record data in the manual's tables or in Part B below, then complete Parts C and D using the Lab 3 Excel template.
# Part A. Pre-lab
1. Define the Reynolds number and explain physically what it compares.
LINES: 3
2. Water at 20 °C (ρ = 998 kg/m³, μ = 1.00×10⁻³ Pa·s) flows in a tube of inside diameter 10 mm. What volumetric flow rates (mL/s) correspond to Re = 2300 and Re = 4000?
LINES: 4
3. Water viscosity at 15 °C is 1.14×10⁻³ Pa·s and at 25 °C is 0.89×10⁻³ Pa·s. By what percentage does Re change between these temperatures at the same flow rate?
LINES: 3
4. Sketch the expected dye streak and velocity profile for laminar and turbulent flow.
BOX: 7

# Part B. Data record
Tube inside diameter D = ______ mm      Water temperature T = ______ °C      ν = ______ m²/s
TABLE: Run | Observed regime | Volume (mL) | Time (s) | Q (m³/s) | V (m/s) | Re | Dye behaviour
ROWS: 10
Record runs from very low flow upward. Then repeat two or three runs coming *down* from turbulent flow to check for hysteresis in the transition.

# Part C. Analysis
1. Plot Re (x-axis) against a regime code (1 = laminar, 2 = transitional, 3 = turbulent) for all runs, marking increasing and decreasing flow with different symbols. At what Re did transition begin and end in your apparatus?
LINES: 4
2. Estimate the uncertainty of Re for one run using propagation (volume, time, diameter, viscosity).
LINES: 4
3. Did transition occur at a higher Re when the flow was increased gently than when it was decreased? Explain why inlet disturbances matter.
LINES: 4

# Part D. Connection to pipe flow (preparation for Lab 4)
1. For fully developed laminar flow, the friction factor is f = 64/Re. Compute f for your lowest-flow run.
LINES: 2
2. Why does the head loss in a pipe rise much faster with velocity in turbulent flow than in laminar flow?
LINES: 3
3. Conclusion (3–4 sentences).
LINES: 4
"""))
