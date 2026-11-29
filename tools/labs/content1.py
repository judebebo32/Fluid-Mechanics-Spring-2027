DOCS = []

# ---------------------------------------------------------------- LAB 1 GUIDE
DOCS.append(dict(out="lab-01-guide", lab=1, kind="Self-Learning Guide",
title="Introduction to Fluid Mechanics Experiments", md=r"""
# How to use this guide
This guide is self-paced preparation for the ENGR 233 laboratory. Work through it before your first lab session and keep it open during every lab afterwards. It covers how a fluids experiment is run, how common fluid measurements are made, how to record and analyse data in Excel, and how to plot and interpret results. The fluid-statics (pressure measurement) demonstration is included in Section 7.
NOTE: **By the end of this guide you should be able to:** follow a lab procedure safely; read balances, cylinders, manometers and gauges correctly; measure a flow rate by timed collection; estimate measurement uncertainty; build a clean Excel data sheet with formulas; fit a straight line and interpret the slope; and produce a report-quality plot.
## What to do, in order
1. Read Sections 1–6 (about 60 minutes) and watch the linked videos on the lab page.
2. Complete the Pre-Lab section of the Lab 1 Workbook.
3. Download the Lab 1 Excel template and work the practice data set in Section 5.
4. Come to lab with the workbook, the Lab 1 manual, and a laptop with Excel.

# 1. The experimental process
Every experiment in this course follows the same five steps. Learning the pattern now makes later labs faster.
TABLE: Step | What you do | Typical output
| 1. Plan | Read the manual, identify the governing equation, list what must be measured and what is fixed. | A list of variables and a blank data table |
| 2. Set up | Level and check the apparatus, remove air, zero instruments, record apparatus IDs and dimensions. | Recorded constants (D, L, A, unit ID, temperature) |
| 3. Acquire | Change one variable at a time, wait for steady state, take repeated readings. | Raw data in the workbook and Excel |
| 4. Reduce | Convert units, apply the data-reduction equations (e.g. Q = V/t, V = Q/A). | Calculated quantities |
| 5. Analyse | Plot, fit, compare with theory, estimate uncertainty, explain differences. | Figures, tables, conclusions |
## Good laboratory practice
- Wear safety glasses and closed-toe shoes. Water on the floor is the most common hazard in a fluids lab: wipe spills at once.
- Keep electrical cords and laptops away from benches and sumps.
- Open and close valves slowly; sudden changes cause pressure surges and unreadable manometers.
- Wait for steady state. A reading taken while levels are still moving is not data.
- Record raw readings exactly as read, with units, *before* you calculate anything. Never record only the calculated result.
- Record the apparatus ID, fluid temperature, and any dimensions you used.
- Note anything unusual (bubbles, leaks, drifting readings) next to the data point.

# 2. Units and significant figures
Use SI units for every calculation, even if instruments read in mL, L/min, mm H₂O or psi. Convert at the start of the Excel sheet, in clearly labelled columns.
TABLE: Quantity | Common lab reading | SI conversion
| Volume | 1 L; 1 mL | 1×10⁻³ m³; 1×10⁻⁶ m³ |
| Flow rate | 1 L/min | 1.667×10⁻⁵ m³/s |
| Length | 1 mm | 1×10⁻³ m |
| Pressure head | 1 mm H₂O | 9.81 Pa (at ρ = 1000 kg/m³) |
| Pressure | 1 psi; 1 bar | 6895 Pa; 1×10⁵ Pa |
| Viscosity | 1 cP | 1×10⁻³ Pa·s |
| Temperature | °C | K = °C + 273.15 (property tables use °C or K) |
Report results with the number of significant figures your measurement supports. If a cylinder reads to ±0.5 mL on 50 mL, the volume has at most three significant figures, so a density reported as 1.2613 g/cm³ implies precision you do not have. Carry full precision inside Excel and round only the reported value.

# 3. Common fluid measurements
## 3.1 Mass and volume
A **balance** measures mass. Tare the container first, place the balance on a level surface away from drafts, and read only when the display is stable. A **graduated cylinder** measures volume: read the bottom of the meniscus at eye level. For water the meniscus is concave; for mercury it is convex (read the top). A **pycnometer** holds a fixed, calibrated volume and gives much better density accuracy than a cylinder.
EQ: ρ = m / V          SG = ρ / ρ_water          γ = ρ g
## 3.2 Temperature
Fluid properties (especially viscosity) depend strongly on temperature. The viscosity of water falls by roughly 2–3 % per °C near room temperature, so a 3 °C error in temperature changes a Reynolds number by several per cent. Record the water temperature at the start and end of each lab.
## 3.3 Flow rate by timed collection
Most labs in this course measure volumetric flow rate Q by collecting fluid for a measured time:
EQ: Q = V_{coll} / t      or, by weighing,      Q = m_{coll} / (ρ t)
On the Armfield F1-10 hydraulics bench, the volumetric tank has a sight tube scaled in litres. Close the tank's dump valve, start the stopwatch as the level passes a convenient mark, and stop it after a known volume. Use collection times of at least 30 s (longer at low flow) so that the reaction time of the person with the stopwatch (about ±0.2 s) is a small fraction of t. Repeat each measurement at least twice.
## 3.4 Pressure
- **Piezometer**: a vertical open tube; the liquid rises to height h, so the gauge pressure is p = ρgh.
- **U-tube manometer**: measures a pressure *difference* between two points. With manometer fluid density ρ_m and process fluid density ρ: Δp = (ρ_m − ρ) g Δh.
- **Air–water (inverted) manometer bank**: used on the Bernoulli and friction rigs; each tube reads a static head, so Δp ≈ ρ g Δh.
- **Bourdon gauge / digital transducer**: direct reading; check the zero with no flow.
## 3.5 Viscosity
Viscosity can be compared qualitatively (stirring or ball-drop tests) or measured with a rotational or capillary viscometer. In a falling-ball viscometer, a sphere of diameter d falling at terminal velocity u_t in a liquid obeys Stokes' law when the Reynolds number of the sphere is below about 0.1:
EQ: μ = (ρ_s − ρ) g d² / (18 u_t)

# 4. Measurement uncertainty
Every measurement has an uncertainty. Reporting it tells the reader how much to trust the result and whether a difference from theory is real.
## 4.1 Types of error
- **Random error**: scatter that changes from reading to reading (stopwatch reaction time, fluctuating manometer). Reduce it by repeating and averaging.
- **Systematic error (bias)**: a consistent offset (a balance that is not zeroed, reading the meniscus from above, an uncalibrated cylinder). Repeating does not reduce it; calibration and good technique do.
- **Resolution**: the smallest division you can read. A common estimate is ± half of the smallest division for analog scales and ± one last digit for digital displays.
## 4.2 Repeated readings
For n repeated readings x₁ … xₙ, report the mean and its standard uncertainty:
EQ: x̄ = Σxᵢ / n        s = √[ Σ(xᵢ − x̄)² / (n − 1) ]        u(x̄) = s / √n
In Excel: =AVERAGE(range), =STDEV.S(range), and =STDEV.S(range)/SQRT(COUNT(range)).
## 4.3 Propagation of uncertainty
When a result R is calculated from measured quantities, combine the relative uncertainties. For products and quotients (R = x·y/z):
EQ: u_R / R = √[ (u_x/x)² + (u_y/y)² + (u_z/z)² ]
For powers (R = xⁿ), the relative uncertainty is multiplied by |n|. Example: Re = 4ρQ/(πDμ). If Q has 2 % uncertainty, D has 1 %, and μ (from temperature) has 2 %, then u_Re/Re = √(2² + 1² + 2²) = 3 %.
NOTE: **Rule of thumb:** look for the largest term in the propagation. Improving the other measurements will not help much. Very often the dominant term is the timing of the flow-rate collection or the reading of a small manometer difference.

# 5. Data analysis in Excel
## 5.1 Lay out the sheet
1. Put constants (diameter, temperature, ρ, μ, g) in a labelled block at the top. Give each a cell name (Formulas → Define Name), for example D, rho, mu.
2. Put raw data in columns, one row per run, with units in the header: *Run | V (mL) | t (s) | h₁ (mm) …*
3. Put calculated columns to the right, each with a header and units: *Q (m³/s) | V (m/s) | Re*.
4. Never type a calculated number. Every calculated cell is a formula that refers to raw data, so a corrected reading updates everything.
## 5.2 Useful formulas
TABLE: Task | Excel formula
| Unit conversion, mL → m³ | =B5*1E-6 |
| Flow rate | =C5/D5   (volume ÷ time) |
| Area from diameter | =PI()*D^2/4   (D a named cell) |
| Reynolds number | =rho*F5*D/mu |
| Mean and standard deviation | =AVERAGE(B5:B9), =STDEV.S(B5:B9) |
| Slope and intercept of a straight line | =SLOPE(y-range, x-range), =INTERCEPT(y-range, x-range) |
| R² of a straight line | =RSQ(y-range, x-range) |
| Slope with its standard error | select 2×5 cells, =LINEST(y, x, TRUE, TRUE), Ctrl+Shift+Enter |
| Power-law fit y = a xᵇ | fit ln y vs ln x: b = SLOPE(LN(y), LN(x)), a = EXP(INTERCEPT(LN(y), LN(x))) |
| Percent difference from theory | =ABS(exp − theory)/theory*100 |
## 5.3 Worked example: density from a mass–volume line
A student adds glycerol to a tared cylinder in steps and records the volume and mass:
TABLE: V (mL) | 10.0 | 20.0 | 30.0 | 40.0 | 50.0
| m (g) | 12.4 | 25.3 | 37.6 | 50.6 | 63.0 |
A single point gives ρ = 63.0/50.0 = 1.260 g/mL. A better estimate uses all five points: the slope of m versus V is the density, and the intercept should be close to zero (a non-zero intercept reveals a tare error). SLOPE gives 1.265 g/mL = 1265 kg/m³, with R² = 0.9999. The literature value for pure glycerol at 20 °C is about 1261 kg/m³, a difference of about 0.3 %.
NOTE: **Why fit a line?** Fitting uses all the data, averages out random reading errors, separates a constant offset (intercept) from the property you want (slope), and the scatter about the line gives an honest uncertainty.

# 6. Plotting and interpreting data
## 6.1 Rules for a report-quality figure
- Use an **XY (scatter)** chart for measured data, never a "Line" chart (which spaces x-values evenly regardless of their values).
- Show measured data as **markers only**; show theory or a fitted model as a **line**.
- Label both axes with the quantity and units, e.g. *Flow rate, Q (L/min)*.
- Add a legend when there is more than one series, and error bars where uncertainty is known.
- Choose axis ranges that show the data clearly; start at zero only if zero is meaningful.
- Write a caption that says what is plotted and under what conditions: *Figure 2. Head loss versus mean velocity in the 10 mm smooth pipe, T = 21 °C.*
## 6.2 Choosing axes that make a straight line
Many fluid relations become straight lines on the right axes. Plotting this way turns a curve into a slope you can compare with theory.
TABLE: Relation | Plot | Slope gives
| Torricelli drainage, √h vs t | √h vs t | −(a/A)√(2g)/2 · C_d |
| Jet force F = ρ A v²(1 + cos θ) | F vs ṁv | (1 + cos θ) |
| Laminar pipe flow h_L ∝ V | h_L vs V | 32μL/(ρ g D²) |
| Turbulent pipe flow h_L ∝ Vⁿ | log h_L vs log V | n ≈ 1.75–2 |
| Minor loss h_L = K V²/2g | h_L vs V²/2g | K |
## 6.3 Interpreting results
Discussion paragraphs should answer four questions: (1) What trend do the data show? (2) Does it agree with theory, and by how much (percent difference compared with your uncertainty)? (3) If not, what physical effect or measurement problem explains the difference? (4) What would you change to improve the experiment? A difference smaller than the combined uncertainty is *not* evidence that theory is wrong.

# 7. Demonstration: fluid statics and pressure measurement
In a fluid at rest, pressure increases linearly with depth and is the same at all points at the same elevation in a connected body of the same fluid:
EQ: p = p₀ + ρ g h          dp/dz = −ρ g
## 7.1 What you will see
- **Piezometer and connected vessels**: the free surface reaches the same height in tubes of different shape and diameter connected to one reservoir. Pressure depends only on depth, not on container shape.
- **U-tube manometer**: a pressure difference applied across the tube produces a level difference Δh; with water as the gauge fluid, 10 mm of difference corresponds to about 98 Pa.
- **Inclined manometer**: tilting the tube at angle α spreads a small vertical rise Δh over a longer reading L = Δh / sin α, improving resolution for small pressures.
- **Hydrostatic force on a submerged surface** (Armfield F1-12 type apparatus): a quadrant is balanced with weights as water is added. The resultant force on the vertical face is F = ρ g h_c A, acting at the centre of pressure below the centroid: y_cp = y_c + I_xc /(y_c A).
## 7.2 Supporting calculations
1. A U-tube manometer filled with water shows Δh = 42 mm between two taps on an air line. Δp = (1000 − 1.2)(9.81)(0.042) ≈ 412 Pa.
2. The same Δp read on an inclined manometer at α = 15° gives a reading along the tube of L = 42 / sin 15° = 162 mm, nearly four times easier to read.
3. A rectangular face 75 mm wide is submerged to a depth of 100 mm. h_c = 0.050 m, A = 0.0075 m², F = 1000 × 9.81 × 0.050 × 0.0075 = 3.68 N, acting at y_cp = 0.050 + (0.075×0.1³/12)/(0.050 × 0.0075) = 0.0667 m below the surface (two-thirds of the depth).
Record your demonstration readings in Part D of the Lab 1 Workbook.

# 8. Further reading (free)
- H. Ahmari and S. M. Kabir, *Applied Fluid Mechanics Lab Manual*, Mavs Open Press (open textbook): chapters on error analysis, fluid properties, and hydrostatic pressure.
- J. R. Taylor, *An Introduction to Error Analysis* (library copy) for a deeper treatment of uncertainty.
- Course text: de Nevers, *Fluid Mechanics for Chemical Engineers*, Chapters 1–2.
"""))

# ---------------------------------------------------------------- LAB 1 WORKBOOK
DOCS.append(dict(out="lab-01-workbook", lab=1, kind="Student Workbook", student=True,
title="Introduction to Fluid Mechanics Experiments and Fluid Properties", md=r"""
# Part A. Pre-lab (complete before the lab)
1. List three habits that make fluids-lab data trustworthy.
LINES: 3
2. Convert: (a) 750 mL to m³; (b) 4.5 L/min to m³/s; (c) 35 mm H₂O to Pa; (d) 1.2 cP to Pa·s.
LINES: 3
3. A pycnometer of volume 25.00 mL has an empty mass of 22.315 g and a filled mass of 53.840 g. Calculate the fluid density in kg/m³ and its specific gravity.
LINES: 3
4. A flow rate is measured by collecting 2.0 L in 38.4 s, 38.9 s and 37.8 s. Report the mean flow rate in m³/s with its standard uncertainty.
LINES: 3
5. Why is a mass-versus-volume slope a better estimate of density than a single mass/volume ratio?
LINES: 3
6. Sketch the expected shape of shear stress versus shear rate for a Newtonian, a shear-thinning, and a shear-thickening fluid.
BOX: 7

# Part B. Data record (fluid properties)
Laboratory temperature: __________ °C        Station / apparatus ID: __________
## B1. Specific gravity by hydrometer
TABLE: Fluid | Temperature (°C) | Hydrometer SG | Observations
| Water | | | |
| Glycerol | | | |
| Mineral oil | | | |
| Unknown water–glycerol mixture | | | |
## B2. Density by pycnometer
Pycnometer volume, Vp = __________ mL
TABLE: Fluid | Mp (g) | Mf (g) | mf = Mf − Mp (g) | ρ (kg/m³) | SG
ROWS: 3
## B3. Density by graduated cylinder (stepwise additions)
Record at least four volume steps for each fluid so that density can be found from a slope.
TABLE: Fluid | V₁ / m₁ | V₂ / m₂ | V₃ / m₃ | V₄ / m₄ | Slope ρ (kg/m³)
| Water | | | | | |
| Glycerol | | | | | |
| Mineral oil | | | | | |
| Unknown mixture | | | | | |
## B4. Viscosity
TABLE: Fluid | Low-rate effort | High-rate effort | Ranking | Newtonian? | Viscometer μ (Pa·s)
| Water | | | | | |
| Glycerol | | | | | |
| Mineral oil | | | | | |
| Water–cornstarch | | | | | |

# Part C. Excel analysis
Use the Lab 1 Excel template. Attach a printout or screenshot of your sheet and plots.
1. Enter your B3 data and plot mass (y) versus volume (x) for each fluid on one XY chart, markers only, with a linear trendline for each.
2. Use =SLOPE, =INTERCEPT and =RSQ to report density, intercept and R² for each fluid.
TABLE: Fluid | Slope ρ (kg/m³) | Intercept (g) | R² | Hydrometer ρ (kg/m³) | Pycnometer ρ (kg/m³)
ROWS: 4
3. Compare the three density methods for glycerol. Which is most accurate and why? Estimate the uncertainty of the cylinder method using the propagation rule.
LINES: 5
4. Use your glycerol and water densities to estimate the mass fraction of glycerol in the unknown mixture (assume ideal mixing: 1/ρ_mix = w_g/ρ_g + (1 − w_g)/ρ_w).
LINES: 4

# Part D. Demonstration: fluid statics and pressure measurement
## D1. Manometer readings
TABLE: Reading | h_left (mm) | h_right (mm) | Δh (mm) | Δp (Pa) | Notes
ROWS: 4
Inclined manometer angle α = ______ °.  Reading along tube L = ______ mm.  Vertical Δh = L sin α = ______ mm.
## D2. Hydrostatic force (if demonstrated)
TABLE: Water depth d (mm) | Balance mass m (g) | Measured moment (N·m) | Theoretical F (N) | Theoretical moment (N·m)
ROWS: 5
1. Why do connected tubes of different shape show the same water level?
LINES: 2
2. Why does an inclined manometer improve the resolution of a small pressure difference? What new error does it introduce?
LINES: 3

# Part E. Interpretation
1. Rank the four fluids by apparent viscosity at low and high stirring rate. Did the ranking change? What does this indicate?
LINES: 4
2. Identify the largest source of uncertainty in today's measurements and propose one change that would reduce it.
LINES: 3
3. Write a 3–4 sentence conclusion that states your measured densities (with uncertainty), the viscosity behaviour observed, and the main lesson about measurement technique.
LINES: 5
"""))
