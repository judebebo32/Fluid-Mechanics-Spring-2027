"""Generate GitBook-format markdown for ENGR 233 Fluid Mechanics."""
import os, sys, textwrap

OUT = sys.argv[1]
D = lambda i: f"https://drive.google.com/file/d/{i}/view"
FOLDER = "https://drive.google.com/drive/folders/1oxyzwISdohslRk09XztR0PjCfiCFQMVF"
SYLLABUS = ".gitbook/assets/syllabus.pdf"
PDFMAP = {"1RHA-4ykHyJatlGDq3j_44s8Dg85OEGun":"module-01-slides","1UznYBq4x4CQOahY3Kqva-ane96FQwJK-":"module-01-workbook",
 "1j2wwy7ksyLTRRWtpFqC9IAtJpzTiHzOP":"module-02a-slides","17cjWPfXefabuMJM2olKaTXq__WjWb_np":"module-02b-slides","1-GyQ47xrneuj_9QP-1XaDS5h6P_nKz_T":"module-02-workbook",
 "1kopLDhuSAx3hS4gwNyLVupcRX3e6sQjI":"module-03-slides","17f8aRLtaWwMpbZS9YVI5Hdjey74hhuHn":"module-03-workbook",
 "1xcUxoodbk62uoy28EhOcOTwvl7Fo529U":"module-04-slides","1P_y7K6PrjLdskOLVX_Ucnzqe48cp0j7w":"module-04-workbook",
 "1g90iCK0-5krFncc-q4PahN5Hc83npSPS":"module-05-slides","1zmMpd3Vivt0eXtMuV7b-vvmEFInz4cGr":"module-05-workbook",
 "1u5s8iILgmKnIS9Fq_jGhkHK_sUwVD--D":"module-06-slides","1CNAvbFPqMrAWzvrLBSmt6U-0zwCtdca_":"module-06-workbook",
 "1nRgd6U-Lxw6mEGYvDt8b9qp36v5P00C1":"module-07-slides","1SlIGq93XMDJkJFcvfMHfSJ21YhTImmLh":"module-07-workbook",
 "1kgJ3fa7zT6SrVrTMRdyQ6nrwSBIP3dAt":"module-08-slides","10T5nbtnyAIQdGHcrQFCQjn5AEmYwqpfh":"module-08-workbook",
 "1p4rOMVfoUJxkgc0166L5u-OJ8VdhP67h":"module-09-slides"}
PDF = lambda fid: f".gitbook/assets/{PDFMAP[fid]}.pdf"
RAW = "https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/"
SELF = {1:"A. Excel for engineering data analysis",2:"B. Unsteady-state mass balances",3:"C. Siphons and tank draining",
        5:"D. Shell balances and the entrance region",7:"E. Hydraulic diameter and economic pipe size"}


# --- interactive practice links (GitHub Pages site in docs/) ---
PRACTICE_BASE = 'https://judebebo32.github.io/Fluid-Mechanics-Spring-2027'
PRACTICE_SHORT = {
 1:['Fluid or solid? sort','Liquids vs gases sort','Mystery-liquid lab','Virtual rheometer','Property picker'],
 2:['Build the derivation','Diver & atmosphere','Pressure ladder','Manometer walk','Tank fill/drain'],
 3:['Regime sorter','Nozzles & tees','Siphon designer','Flow detective','Rooftop pump sizing'],
 4:['Venturi simulator','Pitot-tube drone','Rotameter logic','Diffuser vs sudden expansion','Orifice calibration'],
 5:['Reynolds dye experiment','Hot-wire signal','Plant-stream audit','Velocity-profile viewer'],
 6:['Wall-shear balance','Live Moody chart','Loss audit','Parallel & series pipes'],
 7:['Major vs minor sort','Reducer line losses','Fountain design','Pump/system-curve sim + NPSH'],
 8:['Jet force-plate sim','Control-volume builder','Bend balance by direction','Reducer & splitter anchors'],
 9:['Plate & elbow supports','Rocket altitude sim','Sudden-expansion puzzle','Eductor designer'],
 10:['Equation inspector','π-group puzzle','Force-ratio matching','Model-test lab','Method triage'],
}
VISC_EXPLORER = '## 🌀 Viscosity Explorer (interactive demo)\n\nSee how viscosity really behaves: push a plate across water, glycerin, ketchup, toothpaste or cornstarch slurry and watch the flow change live; heat liquids and gases to see viscosity fall or rise; compare Newtonian, shear-thinning, yield-stress and shear-thickening flow curves; race fluids down a ramp; then classify a mystery fluid from rheometer data.\n\n{% embed url="{PRACTICE_BASE}/viscosity-explorer.html" %}\nOpen the Viscosity Explorer\n{% endembed %}\n\n'

def practice_block(n):
    rows = '\n'.join(f'| {n}.{k} | [{s}]({PRACTICE_BASE}/module.html?m={n}#lo-{n}-{k}) |' for k, s in enumerate(PRACTICE_SHORT[n], 1))
    return (f"## 🎮 Interactive practice\n\nTest yourself on every learning outcome with randomised, auto-checked exercises "
            f"(simulators, sorting and ordering challenges, and numerical problems with worked solutions). Press **🎲 New version** for fresh numbers.\n\n"
            f"{{% embed url=\"{PRACTICE_BASE}/module.html?m={n}\" %}}\nOpen the Module {n} practice page\n{{% endembed %}}\n\n"
            f"| Outcome | Exercise |\n|---|---|\n{rows}\n\n"
            f"> Your progress is saved in your own browser only. Nothing is sent or graded.\n\n")

def w(path, text):
    p = os.path.join(OUT, path)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w") as f:
        f.write(textwrap.dedent(text).lstrip())

MODULES = [
 dict(n=1, slug="module-01-fluid-properties", title="Introduction to Fluid Mechanics and Fluid Properties",
  reading="de Nevers Ch. 1–2",
  topics="Course introduction; role of fluid mechanics in chemical engineering; density, specific gravity and viscosity; pressure and units; introduction to Excel and engineering data analysis.",
  outcomes=["Explain what makes a material a fluid and distinguish fluids from solids.",
            "Differentiate liquids and gases using molecular behaviour.",
            "Define and calculate density, specific volume, specific weight and specific gravity.",
            "Explain viscosity and distinguish Newtonian from non-Newtonian behaviour.",
            "Select the fluid properties that matter for a given engineering problem."],
  materials=[("Lecture slides — Properties of Fluids", "1RHA-4ykHyJatlGDq3j_44s8Dg85OEGun"),
             ("Student workbook — Module 1", "1UznYBq4x4CQOahY3Kqva-ane96FQwJK-")],
  eqs=["Density: ρ = m / V  [kg/m³]", "Specific volume: v = 1/ρ  [m³/kg]",
       "Specific weight: γ = ρg  [N/m³]", "Specific gravity: SG = ρ / ρ_water,ref  [–]",
       "Newton's law of viscosity: τ = μ (du/dy)", "Kinematic viscosity: ν = μ / ρ  [m²/s]",
       "Bulk modulus: K = −V (dp/dV) = ρ (dp/dρ)", "Capillary rise: h = 4σ cosθ / (ρ g D)"],
  ideas=["A fluid deforms continuously under any shear stress, however small; a solid reaches a new equilibrium shape.",
         "'Heavy' (density) and 'thick' (viscosity) are different properties — oil can be lighter than water yet more viscous.",
         "Liquid viscosity falls with temperature; gas viscosity rises. Always report viscosity with its temperature.",
         "Cavitation starts when local absolute pressure drops to the vapour pressure."],
  check=["A liquid has SG = 0.90 and μ = 0.045 Pa·s. What is ν? (Answer: 5.0 × 10⁻⁵ m²/s)",
         "Why must specific gravity be quoted with a reference temperature?",
         "Sketch τ versus du/dy for water, ketchup, toothpaste and a cornstarch slurry."]),
 dict(n=2, slug="module-02-statics-mass-balance", title="Fluid Statics and Mass Balances",
  reading="de Nevers Ch. 2–3",
  topics="Hydrostatic pressure; pressure–depth relationships; pressure measurement and manometers; conservation of mass; steady and unsteady mass balances; volumetric and mass flow rates; average velocity.",
  outcomes=["Derive the hydrostatic equation from a force balance on a fluid element.",
            "Apply hydrostatic relations to liquids and to the (compressible) atmosphere.",
            "Use absolute, gauge and vacuum pressure correctly.",
            "Solve manometer and barometer problems with a systematic pressure walk.",
            "Write steady and unsteady mass balances using ṁ = ρQ = ρVA."],
  materials=[("Lecture slides 2a — Fluid Statics", "1j2wwy7ksyLTRRWtpFqC9IAtJpzTiHzOP"),
             ("Lecture slides 2b — Mass Balance", "17cjWPfXefabuMJM2olKaTXq__WjWb_np"),
             ("Student workbook — Fluid Statics", "1-GyQ47xrneuj_9QP-1XaDS5h6P_nKz_T")],
  eqs=["Hydrostatics: dp/dz = −ρg ;  incompressible: p = p₀ + ρgh",
       "p_abs = p_atm + p_gauge ;  p_abs = p_atm − p_vacuum",
       "Isothermal ideal-gas atmosphere: p₂/p₁ = exp[−Mg(z₂−z₁)/(RT)]",
       "Manometer walk: moving DOWN add ρgΔh, moving UP subtract ρgΔh",
       "Mass balance: dm_sys/dt = Σṁ_in − Σṁ_out",
       "ṁ = ρQ = ρ V_avg A"],
  ideas=["Pressure in a connected static fluid depends only on depth, not container shape.",
         "Pressure is continuous across an interface, but the density used for the next vertical step changes.",
         "At steady state accumulation is zero, so what goes in comes out."],
  check=["20 gal/min of water leaves through a 3-in pipe. What is the velocity? (≈ 0.27 m/s)",
         "A mercury manometer between two water taps at the same height shows 0.18 m. What is Δp? (≈ 22.2 kPa)"]),
 dict(n=3, slug="module-03-bernoulli", title="Bernoulli Equation and Mechanical Energy Balance",
  reading="de Nevers Ch. 5, §5.1–5.7, §5.10",
  topics="Development of the Bernoulli equation; pressure, velocity and elevation terms; assumptions and limitations; Torricelli equation; unsteady flow; applications to tanks and siphons; tank drainage.",
  outcomes=["Classify a flow regime with the Reynolds number.",
            "Use continuity to relate area and velocity.",
            "Apply Bernoulli's equation between two points and state its assumptions.",
            "Extend the energy balance with friction loss and pump work.",
            "Determine pump head and pump power."],
  materials=[("Lecture slides — Bernoulli's Equation", "1kopLDhuSAx3hS4gwNyLVupcRX3e6sQjI"),
             ("Student workbook — Bernoulli's Equation", "17f8aRLtaWwMpbZS9YVI5Hdjey74hhuHn")],
  eqs=["Continuity (incompressible): V₁A₁ = V₂A₂",
       "Bernoulli: p₁/ρ + V₁²/2 + gz₁ = p₂/ρ + V₂²/2 + gz₂",
       "Head form: p/(ρg) + V²/(2g) + z = constant",
       "Torricelli: V = √(2gh)",
       "Extended (head form): p₁/ρg + V₁²/2g + z₁ + h_p = p₂/ρg + V₂²/2g + z₂ + h_L",
       "Hydraulic power: P = ρ g Q h_p ;  shaft power = P / η"],
  ideas=["Bernoulli assumes steady, incompressible, frictionless flow along a streamline with no shaft work.",
         "Where velocity goes up (smaller area, same elevation), pressure goes down.",
         "A pump must supply the elevation rise plus all friction losses — more than Δz alone."],
  check=["Water drains from an open tank through an orifice 5 m below the surface. Ideal exit speed? (9.9 m/s)",
         "Why is the input power to a 75 % efficient pump larger than ρgQh_p?"]),
 dict(n=4, slug="module-04-flow-measurement", title="Bernoulli Applications and Flow Measurement",
  reading="de Nevers Ch. 5, especially §5.5 and §5.8",
  topics="Pitot and Pitot-static tubes; Venturi meter; orifice meter; rotameter; diffusers and sudden expansions; theoretical versus actual flow rates; limitations of Bernoulli's equation.",
  outcomes=["Apply Bernoulli and continuity to common flow-measurement devices.",
            "Distinguish static, dynamic and stagnation pressure.",
            "Explain how a rotameter works.",
            "Compare gradual (diffuser) and sudden expansions.",
            "Distinguish theoretical from actual flow rate using a discharge coefficient."],
  materials=[("Lecture slides — Bernoulli Applications", "1xcUxoodbk62uoy28EhOcOTwvl7Fo529U"),
             ("Student workbook — Bernoulli Applications", "1P_y7K6PrjLdskOLVX_Ucnzqe48cp0j7w")],
  eqs=["Venturi/orifice (ideal): Q_th = A₂ √[2Δp / (ρ(1 − β⁴))],  β = d/D",
       "Actual flow: Q = C_d Q_th",
       "Pitot-static: V = √[2(p₀ − p)/ρ]",
       "Sudden expansion (Borda–Carnot): h_L = (V₁ − V₂)²/(2g) = (V₁²/2g)(1 − A₁/A₂)²"],
  ideas=["C_d ≈ 0.98 for a Venturi, ≈ 0.6 for a sharp-edged orifice: the orifice loses far more energy.",
         "A Pitot tube gives a point velocity; Venturi and orifice meters give the total flow rate.",
         "Static pressure can rise through an expansion even though mechanical energy is lost."]),
 dict(n=5, slug="module-05-laminar-turbulent", title="Laminar and Turbulent Flow",
  reading="de Nevers Ch. 6, §6.1–6.4",
  topics="Reynolds number; Reynolds experiment; laminar, transitional and turbulent flow; shear stress and viscosity; entrance region and fully developed flow; laminar velocity profiles; introduction to shell balances for pipe flow.",
  outcomes=["Distinguish laminar, transitional and turbulent pipe flow.",
            "Explain instantaneous versus time-averaged velocity.",
            "Calculate Re and use it to classify internal flow.",
            "Sketch and interpret laminar and turbulent velocity profiles."],
  materials=[("Lecture slides — Laminar and Turbulent Flows", "1g90iCK0-5krFncc-q4PahN5Hc83npSPS"),
             ("Student workbook — Flow Regimes", "1zmMpd3Vivt0eXtMuV7b-vvmEFInz4cGr")],
  eqs=["Re = ρVD/μ = VD/ν",
       "Darcy–Weisbach: Δp = f_D (L/D)(ρV²/2)",
       "Laminar: f_D = 64/Re  (equivalently f_F = 16/Re)",
       "Colebrook: 1/√f_D = −2 log₁₀[ ε/(3.7D) + 2.51/(Re √f_D) ]",
       "Laminar profile: u(r) = 2V[1 − (r/R)²],  u_max = 2V"],
  ideas=["Low Re: viscosity damps disturbances. High Re: inertia sustains them.",
         "The transition range is not a sharp boundary — inlet disturbances and roughness matter.",
         "Roughness matters in turbulent flow but not in fully developed laminar flow."]),
 dict(n=6, slug="module-06-pipe-friction", title="Pipe Friction and Pressure Drop",
  reading="de Nevers Ch. 6, §6.1–6.7",
  topics="Mechanical energy balance with friction; friction factor; relationship between Reynolds number, roughness and friction factor; friction-factor charts and correlations; pressure-drop calculations; pipe-flow problems.",
  outcomes=["Relate wall shear stress to pressure loss.",
            "Select a friction factor from the flow regime and pipe roughness.",
            "Combine straight-pipe and fitting losses.",
            "Calculate pump head and check simple series and parallel pipe systems."],
  materials=[("Lecture slides — Pipe Friction and Pressure Drop", "1u5s8iILgmKnIS9Fq_jGhkHK_sUwVD--D"),
             ("Student worksheet — Pipe Friction", "1CNAvbFPqMrAWzvrLBSmt6U-0zwCtdca_")],
  eqs=["Force balance (fully developed): Δp = 4τ_w L / D = 2τ_w L / R",
       "Head loss: h_f = f_D (L/D) V²/(2g) ;  Δp_f = ρ g h_f",
       "Hagen–Poiseuille: Δp = 128 μ L Q / (π D⁴)",
       "Darcy ↔ Fanning: f_D = 4 f_F",
       "Series: same Q, losses add.  Parallel: same head loss, flows add."],
  ideas=["Always state which friction factor (Darcy or Fanning) you are using.",
         "Laminar pressure loss is linear in Q; turbulent loss scales roughly with Q².",
         "In a short system, fitting losses can exceed straight-pipe friction."]),
 dict(n=7, slug="module-07-minor-losses-pumps", title="Piping Systems, Minor Losses and Pumps",
  reading="de Nevers Ch. 6, §6.8–6.12; selected Ch. 10",
  topics="Enlargements and contractions; valves, bends and fittings; loss coefficients; noncircular channels and hydraulic diameter; economic pipe diameter and velocity; introduction to pumps; pump head, power and efficiency; basic pump and system curves.",
  outcomes=["Distinguish major (wall-friction) and minor (fitting) losses.",
            "Calculate total head loss with Darcy–Weisbach plus loss coefficients, using the right reference velocity.",
            "Apply the mechanical energy balance to find required pump head.",
            "Calculate hydraulic and shaft power; find the operating point; check NPSH."],
  materials=[("Lecture slides — Piping Systems, Minor Losses and Pumps", "1nRgd6U-Lxw6mEGYvDt8b9qp36v5P00C1"),
             ("Student workbook — Minor Losses and Pumps", "1SlIGq93XMDJkJFcvfMHfSJ21YhTImmLh")],
  eqs=["Minor loss: h_m = K V_ref²/(2g)",
       "Total loss: h_L = Σh_f + Σh_m",
       "Pump head between open reservoirs: h_p = Δz + h_L",
       "System curve: H_sys = Δz + kQ²  ;  operating point where H_pump = H_sys",
       "Hydraulic diameter (noncircular ducts): D_h = 4A / P_wetted",
       "NPSH_A = (p_abs,suction − p_v)/(ρg) + V²/(2g)  (at the suction flange)"],
  ideas=["Each K value goes with a specific reference velocity — you cannot add K values from different diameters.",
         "With K_exit = 1 at a free surface, do not also add an outlet velocity head.",
         "Closing a valve steepens the system curve: flow drops, pump head rises."]),
 dict(n=8, slug="module-08-momentum-balances", title="Momentum Balances",
  reading="de Nevers Ch. 7, §7.1–7.2",
  topics="Conservation of linear momentum; control-volume analysis; momentum flux; pressure, gravitational and wall-shear forces; development and application of the momentum balance.",
  outcomes=["Apply Newton's second law to a flowing fluid.",
            "Choose a control volume and identify all external forces on it.",
            "Write and simplify the linear momentum balance in each direction.",
            "Calculate forces on plates, pipes, reducers, elbows and splitters."],
  materials=[("Lecture slides — Momentum Balances", "1kgJ3fa7zT6SrVrTMRdyQ6nrwSBIP3dAt"),
             ("Student workbook — Momentum Balances", "10T5nbtnyAIQdGHcrQFCQjn5AEmYwqpfh")],
  eqs=["Steady flow: ΣF = Σ_out β ṁ V − Σ_in β ṁ V   (vector; write one equation per direction)",
       "Forces on the fluid: pressure (p A, pointing into the CV), weight (mg), wall force R",
       "Force of fluid on wall = −R",
       "β = 1 for uniform flow; β = 4/3 for fully developed laminar pipe flow"],
  ideas=["Use gauge pressure when atmospheric pressure acts all around the control volume.",
         "A bend at constant speed still needs a force — momentum is a vector.",
         "Solve for the wall force on the fluid first, then reverse its sign."]),
 dict(n=9, slug="module-09-momentum-applications", title="Applications of Momentum Balances",
  reading="de Nevers Ch. 7, §7.3",
  topics="Jet–surface interactions; forces in pipes, bends and reducers; rockets and jets; sudden expansions; eductors, ejectors, aspirators, jet mixers and jet pumps.",
  outcomes=["Size supports for jet impact on plates and anchor loads at elbows.",
            "Estimate rocket and jet thrust including the exit-pressure term.",
            "Combine momentum, continuity and energy balances for a sudden expansion.",
            "Analyse eductors and mixing junctions with an axial momentum balance."],
  materials=[("Lecture slides — Applications of Momentum Balances", "1p4rOMVfoUJxkgc0166L5u-OJ8VdhP67h")],
  eqs=["Jet on a stationary normal plate: F = ṁ V",
       "Rocket thrust: F = ṁ Vₑ + (pₑ − p_atm) Aₑ",
       "Sudden expansion (momentum + energy): p₂ − p₁ = ρV₂(V₁ − V₂);  h_L = (V₁ − V₂)²/(2g)",
       "Eductor mixing section: p₁A + ṁ_m V_m + ṁ_s V_s ≈ p₂A + (ṁ_m + ṁ_s) V_d"],
  ideas=["Every application here is the same balance from Module 8 — pick the CV, list forces, write fluxes.",
         "The thrust pressure term changes with altitude because ambient pressure falls."],
  no_workbook=True),
]

# ---------- module pages ----------
for m in MODULES:
    lines = [f"# Module {m['n']}: {m['title']}\n"]
    lines.append(f"> **Textbook:** {m['reading']}\n>\n> **Syllabus topics:** {m['topics']}")
    if m["n"] in SELF:
        lines.append(f">\n> 📘 **Self-learning required:** part of this module is not in the slides. See [Supplementary Topics — {SELF[m['n']]}](../self-learning/supplementary-topics.md).")
    lines.append("")
    lines.append("## Learning outcomes\n\nBy the end of this module you should be able to:\n")
    lines += [f"{i}. {o}" for i, o in enumerate(m["outcomes"], 1)]
    lines.append("\n## Course materials\n")
    for name, fid in m["materials"]:
        lines.append(f'{{% file src="../{PDF(fid)}" %}}\n{name}\n{{% endfile %}}\n')
    if m.get("no_workbook"):
        lines.append("*No student workbook is issued for this module — see \"Practice\" below.*")
    lines.append("\n## Key equations\n")
    lines += [f"- {e}" for e in m["eqs"]]
    lines.append("\n## Big ideas\n")
    lines += [f"- {i}" for i in m["ideas"]]
    if m.get("check"):
        lines.append("\n## Quick self-check\n")
        lines += [f"- {c}" for c in m["check"]]
    if m["n"] == 1:
        lines.append("\n" + VISC_EXPLORER.replace("{PRACTICE_BASE}", PRACTICE_BASE).rstrip("\n"))
    lines.append("\n" + practice_block(m["n"]).rstrip("\n"))
    lines.append("\n## How to work through this module\n")
    if m.get("no_workbook"):
        lines.append(textwrap.dedent("""\
        1. Read de Nevers §7.3 before class.
        2. Go through the lecture slides; for each application, redraw the control volume and list every force yourself.
        3. **Practice (no workbook this module):** re-solve the Module 8 workbook problems using a *different* control volume, then attempt the end-of-chapter problems in de Nevers Ch. 7 that cover jets, bends, rockets and eductors.
        4. Bring questions to class — this module's ideas appear on the exam alongside Module 8.
        """))
    else:
        lines.append(textwrap.dedent("""\
        1. Read the textbook sections listed above.
        2. Go through the lecture slides.
        3. Attempt every workbook question **before** checking resources, showing units and reasoning.
        4. Submit the completed workbook at the end of the week (part of the 10 % participation and workbook grade).
        """))
    nav = []
    if m["n"] > 1:
        p = MODULES[m["n"] - 2]; nav.append(f"← [Module {p['n']}](../{p['slug']}/README.md)")
    if m["n"] < 9:
        q = MODULES[m["n"]]; nav.append(f"[Module {q['n']}](../{q['slug']}/README.md) →")
    else:
        nav.append("[Module 10](../module-10-self-learning/README.md) →")
    lines.append("\n---\n\n" + " &nbsp;|&nbsp; ".join(nav) + "\n")
    w(f"{m['slug']}/README.md", "\n".join(lines))

# ---------- Module 10 ----------
w("module-10-self-learning/README.md", f"""
# Module 10: Dimensional Analysis and Special Fluid Flows (Self-Learning)

> **Textbook:** de Nevers Ch. 9; introductory material from Ch. 8 and Ch. 13
>
> **Syllabus topics:** Models and similitude; dimensional homogeneity; dimensionless numbers; Buckingham π method; physical interpretation of Reynolds and other dimensionless groups; brief introduction to compressible and non-Newtonian fluid flow; course integration and review.

> **Note:** This module is self-directed. There are no lecture slides or workbook for Module 10. Work through the guide below on your own — the topics remain part of the course.

## Learning outcomes

1. Check any engineering equation for dimensional homogeneity.
2. Use the Buckingham π method (method of repeating variables) to find the dimensionless groups for a problem.
3. Interpret Re, Fr, We, Ma, Eu and the friction factor as ratios of forces or effects.
4. Use similitude to scale results from a model to a full-size prototype.
5. Describe, qualitatively, when compressibility and non-Newtonian behaviour change the methods used in Modules 3–9.

{practice_block(10)}## Suggested study plan (about 12 hours)

| Step | Activity | Time |
|---|---|---|
| 1 | Read de Nevers Ch. 9 (dimensional analysis and similitude) | 3 h |
| 2 | Work through the Buckingham π readings and worked examples below | 3 h |
| 3 | Practice problems (end of this page and de Nevers Ch. 9) | 3 h |
| 4 | Skim de Nevers Ch. 8 (compressible flow) and Ch. 13 (non-Newtonian flow) introductions | 2 h |
| 5 | Course integration: redo one problem from each of Modules 1–9 | 1 h+ |

## Buckingham π method — the procedure

1. List all *k* variables that affect the quantity of interest.
2. Write each variable's dimensions in M, L, T (and Θ if needed).
3. Find *r*, the number of independent dimensions → there are **k − r** π groups.
4. Choose *r* repeating variables that together contain all the dimensions (typically ρ, V, D).
5. Combine the repeating variables with each remaining variable to form a dimensionless group.
6. Check every group is dimensionless and, where possible, rearrange into named groups (e.g. Re).

**Example to try:** pressure drop in a straight pipe depends on ρ, V, D, μ, L and ε. Show that
Δp/(ρV²) = φ(Re, L/D, ε/D) — the basis of the Moody chart you used in Modules 5–6.

## Common dimensionless groups

| Group | Definition | Ratio of |
|---|---|---|
| Reynolds, Re | ρVD/μ | inertia / viscous forces |
| Froude, Fr | V/√(gL) | inertia / gravity |
| Weber, We | ρV²L/σ | inertia / surface tension |
| Mach, Ma | V/c | flow speed / speed of sound |
| Euler, Eu | Δp/(ρV²) | pressure / inertia forces |
| Relative roughness | ε/D | geometric ratio |

## Open learning resources

**Dimensional analysis and similitude**

- [Dimensional Analysis for Engineers and Scientists — J. G. Leishman (free online textbook)](https://pressbooks.pub/dimensionalanalysis/) — chapters on homogeneity, the Buckingham π method, similarity and worked examples.
- [Purdue ME 309 reading: Buckingham Pi and the method of repeating variables (C. Wassgren, PDF)](https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/DimensionalAnalysis_BuckinghamPi_MethodOfRepeatingVariables_Reading.pdf)
- [MIT OCW 2.25 Advanced Fluid Mechanics — Dimensional Analysis (notes and problem sets)](https://ocw.mit.edu/courses/2-25-advanced-fluid-mechanics-fall-2013/pages/dimensional-analysis/)
- [MIT OCW 2.25 class notes: Similarity (PDF)](https://ocw.mit.edu/courses/2-25-advanced-fluid-mechanics-fall-2013/resources/mit2_25f13_similarity/)
- [MIT OCW 16.01 Unified Engineering notes: Buckingham Pi theorem, dynamic similarity, Mach and Reynolds numbers](https://ocw.mit.edu/courses/16-01-unified-engineering-i-ii-iii-iv-fall-2005-spring-2006/resources/f04_fall/)

**Non-Newtonian flow (introduction)**

- [Non-Newtonian Fluid Math — D. Wheeler, BYU (PDF)](https://www2.et.byu.edu/~wheeler/Non-Newtonian_Fluid_Math.pdf) — power-law fluids and pressure drop in pipes.
- [BYU ChE 374 lecture notes: Non-Newtonian fluids (PDF)](https://ignite.byu.edu/che374/lectures/Lecture_36_notes.pdf) — note it uses both Darcy and Fanning factors (f_F = f_D/4).

**Compressible flow (introduction)**

- de Nevers Ch. 8 — read the introduction and the sections on Mach number and when compressibility matters (roughly Ma > 0.3).

## Practice problems

1. Show that the Darcy–Weisbach equation Δp = f (L/D)(ρV²/2) is dimensionally homogeneous. What are the dimensions of f?
2. The drag force F on a sphere depends on ρ, μ, V and D. Use the Buckingham π method to show F/(ρV²D²) = φ(Re).
3. A 1:20 scale model of a spillway is tested in water. Which dimensionless group must match between model and prototype? If the prototype velocity is 10 m/s, what model velocity is needed?
4. Air flows at 120 m/s at 20 °C (c ≈ 343 m/s). Calculate Ma. Is the incompressible assumption from Module 3 reasonable?
5. A shear-thinning slurry is pumped through a pipe. Explain why using a single "viscosity" from a handbook could give the wrong pressure drop.

## Course integration and review

Use the [formula sheet](../resources/formula-sheet.md) and redo one workbook problem from each module without notes. Pay particular attention to the [course conventions](../course-information/conventions.md) on friction factors and Reynolds-number thresholds.

---

← [Module 9](../module-09-momentum-applications/README.md)
""")

# ---------- Home ----------
def mat_cell(m):
    out=[]
    for name, fid in m["materials"]:
        label = "Workbook" if "workbook" in name.lower() or "worksheet" in name.lower() else ("Slides " + name.split()[2] if name.startswith("Lecture slides 2") else "Slides")
        out.append(f"[{label}]({RAW}{PDF(fid)})")
    if m.get("no_workbook"): out.append("*No workbook*")
    return "<br>".join(out)
rows = "\n".join(f"| {m['n']} | [{m['title']}]({m['slug']}/README.md)<br><small>{m['reading']}</small> | " + "<br>".join("• " + o for o in m["outcomes"]) + f" | {mat_cell(m)} |" for m in MODULES)
PROFILE = "https://www.judeokolie.com"
w("README.md", f"""
---
cover: .gitbook/assets/cover.png
coverY: 0
---

# ENGR 233: Chemical Engineering Fluid Mechanics

**Bucknell University · Department of Chemical Engineering**

**Instructor: [Prof. Jude Okolie]({PROFILE}), Assistant Professor of Chemical Engineering**

Every chemical plant is, at heart, a network of fluids on the move. Crude oil is pumped through refineries. Cooling water circulates through heat exchangers. Reactants are fed into reactors, slurries are pushed through pipelines, and cell cultures are stirred in bioreactors. Choosing the right pump, sizing a pipe or predicting the force on a bend means understanding how fluids behave. That understanding is what this course gives you.

ENGR 233 takes you from fluids at rest to fluids in motion. You will build the toolkit chemical engineers use every day: hydrostatics, the Bernoulli and mechanical-energy balances, friction in pipes and fittings, pump selection, and momentum balances. You will also meet dimensional analysis and non-Newtonian flow. The emphasis is on **engineering judgement**: setting up a problem, choosing the right balance, and checking that the answer makes physical sense.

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
4. **Communicate technical work clearly**, with labelled diagrams, stated assumptions, units in every step and a sanity check on the result.

Designing and running experiments (the course's experimental outcome) is developed in the [Laboratory](laboratory/README.md) component.

## How each module works

| Step | What to do | Where |
|---|---|---|
| 1. **Prepare** | Read the textbook sections listed on the module page | de Nevers |
| 2. **Engage** | Come to class, work through the slides and example problems | Lecture slides (PDF) |
| 3. **Practise** | Complete the student workbook, showing units and reasoning | Workbook (PDF) |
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
{rows}
| 10 | [Dimensional Analysis and Special Fluid Flows](module-10-self-learning/README.md)<br><small>de Nevers Ch. 9; intro Ch. 8 & 13</small> | • Check any equation for dimensional homogeneity.<br>• Use the Buckingham π method to find dimensionless groups.<br>• Interpret Re, Fr, We, Ma and Eu as force ratios.<br>• Use similitude to scale model results to a prototype.<br>• Describe when compressible or non-Newtonian behaviour changes the methods. | [Self-learning guide](module-10-self-learning/README.md) |

## Laboratory

| Lab | Experiment | Demonstrations |
|---|---|---|
| 1 | [Introduction to Fluid Mechanics Experiments](laboratory/lab-01-introduction.md): procedures, measurements, Excel analysis, fluid properties | Fluid statics and pressure measurement |
| 2 | [Tank Drainage and Siphon](laboratory/lab-02-tank-drainage-siphon.md) | Bernoulli and flow measurement (Venturi, orifice) |
| 3 | [Flow Regimes and Reynolds Number](laboratory/lab-03-reynolds.md) | Osborne Reynolds dye visualisation |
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
- [Full syllabus (PDF)]({RAW}{SYLLABUS})

## About the instructor

**[Jude Okolie]({PROFILE})** is an Assistant Professor of Chemical Engineering at Bucknell University. His research focuses on sustainable energy and process systems, including biofuels, hydrogen and waste-to-value processes, and the use of artificial intelligence in chemical engineering. Students have the chance to join his research lab. Find out more on his **[personal website]({PROFILE})**.
""")


# ---------- Course info ----------
w("course-information/syllabus.md", f"""
# Syllabus Summary

| | |
|---|---|
| **Course** | ENGR 233: Chemical Engineering Fluid Mechanics |
| **Instructor** | Jude Okolie, Assistant Professor of Chemical Engineering |
| **Credit** | 1 unit (3 hours lecture, 2 hours lab per week) |
| **Prerequisites** | ENGR 100 and ENGR 215. Corequisite: CHEG 210 |
| **Textbook** | de Nevers, *Fluid Mechanics for Chemical Engineers*, 3rd ed. (2005) |

## Course learning outcomes

1. Apply fundamentals of fluid flow to the design of chemical processes.
2. Apply differential versions of the momentum balance to gain insights into important fluid-flow settings.
3. Design and perform experiments to obtain data for the design and analysis of chemical processes.
4. Communicate technical information clearly and concisely in written and oral forms to technical and non-technical audiences.

## Schedule

| Module | Topic | Textbook |
|---|---|---|
""" + "\n".join(f"| {m['n']} | [{m['title']}](../{m['slug']}/README.md) | {m['reading']} |" for m in MODULES) + f"""
| 10 | [Dimensional Analysis and Special Fluid Flows](../module-10-self-learning/README.md) *(self-learning)* | Ch. 9; intro Ch. 8 & 13 |

The full syllabus, including policies and support resources, is available as a [PDF]({RAW}{SYLLABUS}).
""")

w("course-information/grading-and-policies.md", f"""
# Grading and Policies

## Grade breakdown

| Component | Weight |
|---|---|
| Participation and workbook | 10 % |
| Assignments | 20 % |
| Laboratory | 20 % |
| Exams | 50 % |
| **Total** | **100 %** |

Lecture and laboratory work are assessed separately and combined for the final grade. Grades are not curved. If you think something was graded incorrectly, contact the instructor to discuss it.

## Grade scale

| Grade | % | Grade | % |
|---|---|---|---|
| A | 94.0–100 | C+ | 77.0–79.9 |
| A− | 90.0–93.9 | C | 74.0–76.9 |
| B+ | 87.0–89.9 | C− | 70.0–73.9 |
| B | 84.0–86.9 | D | 60.0–69.9 |
| B− | 80.0–83.9 | F | below 60.0 |

## Expectations

A one-unit Bucknell course carries a minimum expectation of 12 hours of academic engagement per week, in and out of class. Attend every class on time unless you have a valid reason, tell the instructor in advance of absences (including scheduled athletic travel), and raise any problems with the material, group work or assignments early.

## Academic integrity

Follow the Bucknell University Honor Code in all work.

## AI policy

AI may be used in a limited way: to generate ideas and find sources for lab reports. You are responsible for checking anything an AI produces, and you **must cite** AI use. You **may not** use AI to write or format lab reports.

## Accessibility and wellbeing

Students who may need accommodations should contact the Office of Accessibility Resources (OAR) at 570-577-1188 or OAR@bucknell.edu ([bucknell.edu/Accessibility](https://www.bucknell.edu/Accessibility)). For mental-health support contact your Associate Academic Dean or the Dean of Students (570-577-1601); the Counseling & Student Development Center is available 24/7 at 570-577-1604. See the [full syllabus]({RAW}{SYLLABUS}) for more resources.
""")

w("course-information/conventions.md", """
# Course Conventions

Different modules (and different textbooks) use different conventions. Read this page before Module 3 and come back to it whenever a friction factor or a Reynolds-number threshold appears.

## Darcy vs Fanning friction factor

| | Darcy, f_D | Fanning, f_F |
|---|---|---|
| Relationship | f_D = 4 f_F | f_F = f_D / 4 |
| Laminar pipe flow | 64 / Re | 16 / Re |
| Head loss | h_f = f_D (L/D) V²/(2g) | h_f = 4 f_F (L/D) V²/(2g) |
| Friction loss per unit mass | F = f_D (L/D) V²/2 | F = 2 f_F (L/D) V² |
| Where used in this course | Modules 5, 6, 7 | Modules 2b and 3 (and de Nevers) |

**Always write down which factor you are using.** Inserting a Fanning value into a Darcy equation underestimates the loss by a factor of 4. Check the vertical axis label of any chart you read from.

## Reynolds-number thresholds for pipe flow

Earlier modules quote laminar flow for Re < 2100; Modules 5–6 use Re < 2300. Both are common engineering guides — the transition is gradual and depends on disturbances and roughness. In this course:

- **Laminar:** Re below about 2100–2300
- **Transitional:** up to about 4000
- **Turbulent:** Re > 4000

If a problem sits near the boundary, say so and justify the correlation you choose.

## Other defaults

- g = 9.81 m/s², ρ_water = 1000 kg/m³ and μ_water = 1.00 × 10⁻³ Pa·s unless stated otherwise.
- Use gauge pressure when atmospheric pressure acts on the whole control volume; use absolute pressure for gases and for NPSH.
- Show units in every substitution.
""")

w("resources/formula-sheet.md", """
# Formula Sheet

## Properties (Module 1)
- ρ = m/V · v = 1/ρ · γ = ρg · SG = ρ/ρ_water
- τ = μ du/dy · ν = μ/ρ
- K = −V dp/dV · h_capillary = 4σ cosθ/(ρgD)

## Statics and mass balance (Module 2)
- dp/dz = −ρg · p = p₀ + ρgh
- p_abs = p_atm + p_gauge
- Isothermal atmosphere: p₂/p₁ = exp[−Mg Δz/(RT)]
- dm/dt = Σṁ_in − Σṁ_out · ṁ = ρVA

## Energy (Modules 3–4, 6–7)
- p₁/ρg + V₁²/2g + z₁ + h_p = p₂/ρg + V₂²/2g + z₂ + h_L
- Torricelli: V = √(2gh)
- Q = C_d A₂ √[2Δp/(ρ(1 − β⁴))] · Pitot: V = √(2Δp/ρ)
- Sudden expansion: h_L = (V₁ − V₂)²/2g
- P_hydraulic = ρgQh_p · P_shaft = P_hydraulic/η

## Friction (Modules 5–7)
- Re = ρVD/μ
- h_f = f_D (L/D) V²/2g · f_D = 4 f_F
- Laminar: f_D = 64/Re · Hagen–Poiseuille: Δp = 128μLQ/(πD⁴)
- Colebrook: 1/√f_D = −2 log₁₀[ε/(3.7D) + 2.51/(Re√f_D)]
- h_m = K V²/2g · D_h = 4A/P_wetted
- NPSH_A = (p_abs − p_v)/ρg + V²/2g

## Momentum (Modules 8–9)
- ΣF = Σ_out βṁV − Σ_in βṁV (per direction)
- Jet on a plate: F = ṁV · Rocket: F = ṁVₑ + (pₑ − p_atm)Aₑ

## Dimensionless groups (Module 10)
- Re = ρVD/μ · Fr = V/√(gL) · We = ρV²L/σ · Ma = V/c · Eu = Δp/ρV²
""")

# ---------- SUMMARY ----------
summ = ["# Summary\n", "* [Welcome](README.md)\n", "## Course Information\n",
        "* [Syllabus Summary](course-information/syllabus.md)",
        "* [Grading and Policies](course-information/grading-and-policies.md)",
        "* [Course Conventions](course-information/conventions.md)\n", "## Modules\n"]
summ += [f"* [Module {m['n']}: {m['title']}]({m['slug']}/README.md)" for m in MODULES]
summ += ["* [Module 10: Dimensional Analysis (Self-Learning)](module-10-self-learning/README.md)\n",
         "## Laboratory\n", "* [Laboratory Overview](laboratory/README.md)",
         "* [Lab 1: Introduction to Fluid Mechanics Experiments](laboratory/lab-01-introduction.md)",
         "* [Lab 2: Tank Drainage and Siphon](laboratory/lab-02-tank-drainage-siphon.md)",
         "* [Lab 3: Flow Regimes and Reynolds Number](laboratory/lab-03-reynolds.md)",
         "* [Lab 4: Pressure Drop in Pipes and Minor Losses](laboratory/lab-04-pipe-friction.md)",
         "* [Lab 5: Impact of a Jet and Fluid Forces](laboratory/lab-05-impact-of-jet.md)\n",
         "## Self-Learning\n", "* [Supplementary Topics (not in slides)](self-learning/supplementary-topics.md)\n",
         "## Resources\n", "* [Formula Sheet](resources/formula-sheet.md)"]
w("SUMMARY.md", "\n".join(summ) + "\n")
w(".gitbook.yaml", "root: ./\nstructure:\n  readme: README.md\n  summary: SUMMARY.md\n")
print("ok")
