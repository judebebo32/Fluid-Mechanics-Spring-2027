DOCS = []

# ---------------------------------------------------------------- LAB 4 MANUAL
DOCS.append(dict(out="lab-04-manual", lab=4, kind="Lab Manual",
title="Pressure Drop in Pipes and Minor Losses", md=r"""
# Goals
- Measure the pressure drop along straight pipes over a range of flow rates and calculate Reynolds number and the experimental Darcy friction factor.
- Compare measured friction factors with f = 64/Re (laminar), the Blasius correlation, and the Colebrook/Haaland equations or the Moody chart.
- Measure the head loss across pipe fittings (bends, elbows, sudden expansion/contraction, valves) and determine their loss coefficients K.
- Combine major and minor losses to estimate the total head a pump must supply to a simple piping system.
# Background
Review de Nevers Chapter 6 and the Module 5–7 workbooks. Lab 3 showed how the flow regime depends on Re; this lab measures what that regime costs in pressure.
## Major (friction) losses
For steady, fully developed flow in a horizontal pipe of constant diameter, the energy balance between two pressure taps a distance L apart reduces to
EQ: h_L = Δp / (ρ g) = f (L/D) (V² / 2g)        (Darcy–Weisbach)
so the experimental friction factor is
EQ: f = 2 g D h_L / (L V²)        with        V = 4Q / (π D²),   Re = ρ V D / μ
TABLE: Regime | Friction-factor relation
| Laminar (Re < 2300) | f = 64 / Re |
| Smooth turbulent (4000 < Re < 10⁵) | Blasius: f = 0.316 Re^(−0.25) |
| Rough or smooth turbulent | Colebrook: 1/√f = −2.0 log₁₀[ (ε/D)/3.7 + 2.51/(Re√f) ] |
| Explicit approximation | Haaland: 1/√f = −1.8 log₁₀[ ((ε/D)/3.7)^1.11 + 6.9/Re ] |
## Minor losses
Fittings, valves and changes in area add losses that scale with the velocity head:
EQ: h_m = K (V² / 2g)
For a sudden expansion from area A₁ to A₂, momentum and energy balances give K = (1 − A₁/A₂)² based on the upstream velocity. When a fitting has different inlet and outlet velocities, account for the change in velocity head when converting the measured static-pressure difference to a loss.
## System head requirement
For a system that lifts fluid by Δz between two open reservoirs, the pump must supply
EQ: H_pump = Δz + [ Σ f (L/D) + Σ K ] (V² / 2g)
# Apparatus
Fluid friction apparatus on a hydraulics bench (Armfield C6-MKII type, or F1-18 pipe-friction type), with:
- Smooth pipes of several internal diameters and a test length L between pressure tappings (record from the apparatus plate)
- Optionally a roughened pipe (record ε if given)
- Fittings: 90° bends and elbows, sudden expansion and contraction, gate and globe valves
- Pressure measurement: water manometer, mercury/differential manometer, or digital pressure meter with flexible probes
- Flow measurement: bench volumetric tank and stopwatch (and Venturi/orifice meter if fitted)
- Thermometer
# Safety and good practice
- Bleed all air from the pipes and from the manometer or pressure-meter lines before taking readings. Air bubbles are the main cause of bad data in this lab.
- Change the flow with the outlet control valve slowly. Do not exceed the range of the manometer.
- If a mercury manometer is fitted, follow the instructor's instructions and never open the manometer vents.
# Procedure
## Part A: Friction in straight pipes
1. Record the water temperature, and the diameter and tapping length for each pipe you will test.
2. Open the isolating valves so that flow passes only through the first test pipe. Start the bench pump and bleed air from the system.
3. Fully open the flow control valve. Wait for steady readings, then record the pressure difference across the tappings and measure Q by timed collection (at least 30 s).
4. Reduce the flow in 8–10 steps down to very low flow, recording Δp and Q at each step. Include several low-flow points to capture laminar flow in the smallest pipe if the apparatus allows (use the header tank or a low-pressure supply if instructed).
5. Repeat Steps 2–4 for at least two other pipes (including the roughened pipe if present).
## Part B: Minor losses
6. Route flow through the fittings line. Connect the pressure meter across one fitting at a time (tappings immediately upstream and downstream).
7. For each fitting, record Δp at four or more flow rates, measuring Q each time.
8. For the valves, record Δp and Q at fully open and at two partially closed positions (count the number of turns).
9. Record the length of straight pipe between each fitting's tappings so that its friction loss can be subtracted.
## Shutdown
10. Close the pressure-meter valves, stop the pump, and leave the bench in the condition the instructor specifies.
# Data analysis and required results
1. Convert all readings to SI. Calculate V, Re, h_L and the experimental f for every straight-pipe run.
2. Plot log h_L versus log V for each pipe and determine the exponent n (h_L ∝ Vⁿ) in the laminar and turbulent regions.
3. Plot experimental f versus Re on log–log axes with the laminar, Blasius and Colebrook/Haaland curves. Estimate the relative roughness of the roughened pipe from the data.
4. For each fitting, subtract the straight-pipe friction loss between the tappings (and the change in velocity head, if any) and plot h_m versus V²/2g. The slope is K. Compare with handbook values.
5. Use your measured f and K values to calculate the pump head needed for the design scenario in the workbook.
## Required tables and figures
- Table 1: Pipe data (D, L, ε if known) and fluid properties.
- Table 2: Q, V, Re, h_L and f for each run.
- Table 3: K values for each fitting (experimental and handbook).
- Figure 1: h_L versus V (log–log) for each pipe.
- Figure 2: f versus Re with theory curves (Moody-style).
- Figure 3: h_m versus V²/2g for the fittings.
# Discussion questions
1. What exponents n did you find for laminar and turbulent flow? How do they compare with theory (1 and about 1.75–2)?
2. Where do your friction factors deviate most from the correlations, and why? Consider entrance length, transition, temperature and pressure-reading resolution.
3. Rank the fittings by K. Which fittings dominate the losses in your design scenario?
4. Why is a globe valve a poor choice for an on/off service line?
5. How does the uncertainty in D affect f? (Note that f ∝ D⁵ at fixed Q.)
# Laboratory report
Submit a team report with the standard sections. Emphasise Figures 1–3 and your system-head calculation, and explain how the Darcy–Weisbach equation, Re, and the minor-loss model were used.
"""))

# ---------------------------------------------------------------- LAB 4 WORKBOOK
DOCS.append(dict(out="lab-04-workbook", lab=4, kind="Student Workbook", student=True,
title="Pressure Drop in Pipes and Minor Losses", md=r"""
# Part A. Pre-lab
1. Derive f = 2gDh_L/(LV²) from the energy balance for horizontal, fully developed pipe flow.
LINES: 4
2. Water at 20 °C flows at 0.20 L/s through a smooth pipe with D = 10.9 mm and tappings 1.0 m apart. Find V, Re, f (Blasius) and the expected h_L in mm of water.
LINES: 5
3. At what flow rate would that pipe be at Re = 2300? What h_L would you then expect from f = 64/Re? Can a water manometer resolve this?
LINES: 4
4. Explain why f ∝ D⁵ at fixed Q, and what this means for measuring D.
LINES: 3

# Part B. Data record
Water temperature: ______ °C     ρ = ______ kg/m³     μ = ______ Pa·s
## B1. Straight pipes
TABLE: Pipe | D (mm) | L (m) | Run | Volume (L) | Time (s) | Δh or Δp | h_L (m)
ROWS: 18
## B2. Fittings and valves
TABLE: Fitting | Volume (L) | Time (s) | Δp across fitting | Straight length between taps (m) | Notes
ROWS: 14

# Part C. Analysis
Use the Lab 4 Excel template.
TABLE: Pipe | Exponent n (laminar) | Exponent n (turbulent) | Re range | Mean deviation from Blasius (%)
ROWS: 3
TABLE: Fitting | K experimental | K handbook | Difference (%)
ROWS: 6
1. Comment on agreement between your f values and the correlations.
LINES: 4

# Part D. Piping-system exercise
A process line delivers water at 0.35 L/s from an open tank to a second open tank 2.5 m higher. The line is 18 m of smooth pipe (D = 17.2 mm) with an entrance (K = 0.5), four 90° elbows, one gate valve fully open, one globe valve fully open, and an exit (K = 1.0). Use your measured K values where available.
1. Calculate V and Re, and select f.
LINES: 3
2. Calculate the major loss, the sum of minor losses, and the total pump head H_pump.
LINES: 5
3. What fraction of H_pump is due to fittings? Suggest one design change to reduce the pump head.
LINES: 3
4. Conclusion (3–4 sentences).
LINES: 4
"""))

# ---------------------------------------------------------------- LAB 5 MANUAL
DOCS.append(dict(out="lab-05-manual", lab=5, kind="Lab Manual",
title="Impact of a Jet and Fluid Forces", md=r"""
# Goals
- Measure the force produced when a water jet strikes targets of different shape.
- Compare measured forces with predictions from the steady-flow linear momentum balance.
- Determine the efficiency of momentum transfer for each target and explain the differences.
- Relate the experiment to qualitative momentum demonstrations (hose reaction, pipe-bend forces, turbines).
# Background
Review de Nevers Chapter 7 and the Module 8 workbook (momentum balances).
## Momentum balance on a target
Water leaves a vertical nozzle of area A with velocity v₀ = Q/A. It rises a height s to the target, slowing slightly under gravity:
EQ: v₁² = v₀² − 2 g s
The target turns the jet through an angle so that it leaves at angle θ to the vertical (θ = 90° for a flat plate, 120° for a conical cup turning the flow back by 60°, 180° for a hemispherical cup). Applying the steady linear momentum balance in the vertical direction to a control volume around the target (neglecting friction on the target and gravity on the thin water film):
EQ: F = ṁ v₁ (1 − cos θ)        with ṁ = ρ Q
In many lab handouts the deflection is described by the outlet angle β measured from the *upward* direction of the leaving flow, giving the equivalent form F = ρ Q v (1 + cos β). Check which convention your target labels use.
TABLE: Target | θ (deg) | 1 − cos θ | Predicted force
| Flat plate | 90 | 1.0 | F = ṁ v₁ |
| Conical cup (120°) | 120 | 1.5 | F = 1.5 ṁ v₁ |
| Hemispherical cup | 180 | 2.0 | F = 2 ṁ v₁ |
A plot of measured F versus ṁv₁ should be a straight line through the origin with slope (1 − cos θ). The ratio of the measured to the theoretical slope is the momentum-transfer efficiency.
## Force measurement on the F1-16 apparatus
The target is carried on a vertical stem whose dead weight is balanced by a spring. A level gauge marks the balanced position. Weights placed on the weight pan restore the target to the marked position, so at balance the jet force equals the applied weight, F = m g. (If your apparatus uses a pivoted lever with a sliding jockey weight instead, take moments about the pivot: F × L_target = W_jockey × Δy.)
# Apparatus
- Armfield F1-10 hydraulics bench with volumetric tank and stopwatch
- F1-16 impact of a jet apparatus: clear cylinder, nozzle (record its diameter; typically 8 mm), stem, spring, level gauge and weight pan
- Targets: flat plate (90°), 120° cone, hemispherical cup (180°)
- Set of slotted masses
- Ruler to measure nozzle-to-target height s
# Safety and good practice
- Level the apparatus using the adjustable feet before starting.
- Increase the flow slowly. Keep weights off the pan when changing targets or adjusting the spring.
- Keep the area around the bench dry.
# Procedure
1. Remove the cover and cylinder, check and record the nozzle diameter, then fit the flat-plate target. Measure the height s from the nozzle exit to the target surface.
2. Reassemble and level the apparatus. With no flow and no weights, adjust the level gauge (or spring nut) so that the pointer aligns with the target mark.
3. Place a known mass (e.g. 50 g) on the weight pan. Start the pump and slowly open the bench valve until the target returns to the marked position.
4. Measure the flow rate by timed collection in the volumetric tank (at least 30 s or 5 L).
5. Increase the mass in steps (e.g. 50 g each) up to the maximum the flow allows, repeating Steps 3–4 for each mass. Aim for at least six points.
6. Repeat Steps 1–5 for the 120° cone and the hemispherical cup.
7. Optionally, repeat one point with the flow decreasing to check for hysteresis in the balance.
# Data analysis and required results
1. For each run calculate Q, ṁ, v₀, v₁ (corrected for the rise s), and measured F = m g.
2. Calculate the theoretical force for each run from F = ṁ v₁ (1 − cos θ).
3. Plot measured F versus ṁ v₁ for all three targets on one chart, with the theoretical lines. Fit a line through the origin to each data set (=LINEST(y, x, FALSE)) to obtain the experimental slope.
4. Compute the momentum-transfer efficiency (experimental slope ÷ theoretical slope) for each target.
## Required tables and figures
- Table 1: Apparatus data (nozzle diameter, area, s, ρ).
- Table 2: m, Q, ṁ, v₀, v₁, F measured and F theoretical for every run.
- Table 3: Experimental and theoretical slopes and efficiency for each target.
- Figure 1: F versus ṁ v₁ for the three targets with theory lines.
- Figure 2: Percent difference versus v₁ for each target.
# Momentum demonstrations
Observe the instructor's demonstrations and record observations in Part D of the workbook:
- **Hose or nozzle reaction**: the backward force on a hand-held nozzle when flow starts (F = ṁ v).
- **Force on a pipe bend**: a flexible tube or bend on a pivot deflects when flow is turned.
- **Rotating sprinkler / Pelton-type wheel**: torque from turning a jet; why a split cup (Pelton bucket) gives nearly 180° deflection.
- **Quantitative check**: a jet striking a plate on a kitchen or bench scale, compared with ρ Q v.
# Discussion questions
1. Rank the targets by measured force at the same flow rate. Explain using the change in momentum.
2. Why is the measured force for the hemispherical cup usually below the ideal 2ṁv₁? Discuss friction, incomplete turning and splashing.
3. How significant was the gravity correction from v₀ to v₁? Under what conditions would it matter more?
4. What is the main source of uncertainty in F and in ṁv₁? Which dominates?
5. Explain why Pelton turbine buckets are shaped to turn the jet through nearly 180°.
# Laboratory report
Submit a team report with standard sections. Focus on Figure 1 and Table 3, and clearly show the control volume and momentum balance used.
"""))

# ---------------------------------------------------------------- LAB 5 WORKBOOK
DOCS.append(dict(out="lab-05-workbook", lab=5, kind="Student Workbook", student=True,
title="Impact of a Jet and Fluid Forces", md=r"""
# Part A. Pre-lab
1. Sketch the control volume around the target and derive F = ṁ v₁ (1 − cos θ). State all assumptions.
BOX: 8
LINES: 3
2. A nozzle of diameter 8 mm delivers Q = 0.30 L/s. Find v₀, v₁ for s = 35 mm, and the predicted force on the flat plate and the hemispherical cup. What mass on the weight pan would balance each?
LINES: 5
3. Why does the hemispherical cup ideally give twice the force of the flat plate?
LINES: 3

# Part B. Data record
Nozzle diameter d = ______ mm    Nozzle area A = ______ m²    Height s = ______ mm    Water temperature ______ °C
TABLE: Target | Mass on pan (g) | Volume (L) | Time (s) | Q (m³/s) | v₀ (m/s) | v₁ (m/s) | F meas. (N) | F theory (N)
| Flat plate | | | | | | | | |
| Flat plate | | | | | | | | |
| Flat plate | | | | | | | | |
| Flat plate | | | | | | | | |
| Flat plate | | | | | | | | |
| Flat plate | | | | | | | | |
| 120° cone | | | | | | | | |
| 120° cone | | | | | | | | |
| 120° cone | | | | | | | | |
| 120° cone | | | | | | | | |
| 120° cone | | | | | | | | |
| 120° cone | | | | | | | | |
| Cup 180° | | | | | | | | |
| Cup 180° | | | | | | | | |
| Cup 180° | | | | | | | | |
| Cup 180° | | | | | | | | |
| Cup 180° | | | | | | | | |
| Cup 180° | | | | | | | | |

# Part C. Analysis
Use the Lab 5 Excel template.
TABLE: Target | Theoretical slope (1 − cos θ) | Experimental slope | Efficiency (%)
| Flat plate | 1.0 | | |
| 120° cone | 1.5 | | |
| Cup 180° | 2.0 | | |
1. Explain the differences between the experimental and theoretical slopes.
LINES: 4
2. Estimate the uncertainty in one measured force and one ṁv₁ value.
LINES: 3

# Part D. Momentum demonstrations
TABLE: Demonstration | What was observed | Momentum explanation
| Hose / nozzle reaction | | |
| Force on a pipe bend | | |
| Sprinkler / Pelton wheel | | |
| Jet on a scale | | |
1. For the jet-on-scale demonstration, compare the scale reading with ρQv. Show your calculation.
LINES: 3
2. Conclusion (3–4 sentences).
LINES: 4
"""))
