"""Generate the Laboratory part of the ENGR 233 GitBook (overview + one page per lab)."""
import os

RAW = "https://raw.githubusercontent.com/judebebo32/Fluid-Mechanics-Spring-2027/main/"
A = ".gitbook/assets/"
DRIVE = "https://drive.google.com/file/d/{}/view"
YT = "https://www.youtube.com/watch?v={}"


def w(path, text):
    os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
    open(path, "w").write(text.strip() + "\n")


def card(f, label):
    return f'{{% file src="../{A}{f}" %}}\n{label}\n{{% endfile %}}\n'


def embed(url, cap):
    return f'{{% embed url="{url}" %}}\n{cap}\n{{% endembed %}}\n'


LABS = [
 dict(n=1, slug="lab-01-introduction", title="Introduction to Fluid Mechanics Experiments",
  short="Lab procedures, fluid measurements, data collection, Excel analysis, plotting and interpretation; fluid properties (density, specific gravity, viscosity)",
  demos=["**Fluid statics and pressure measurement**: piezometers, U-tube and inclined manometers, hydrostatic force on a submerged surface, with supporting calculations"],
  modules=[(1, "module-01-fluid-properties", "Fluid properties"), (2, "module-02-statics-mass-balance", "Fluid statics")],
  goals=["Follow a fluids-lab procedure safely and record raw data properly.",
         "Measure density and specific gravity three ways (hydrometer, pycnometer, graduated cylinder) and compare them.",
         "Assess viscosity qualitatively and with a viscometer; tell Newtonian from non-Newtonian behaviour.",
         "Build an Excel sheet with formulas, fit a line, estimate uncertainty and make a report-quality plot.",
         "Read manometers and relate pressure to depth (statics demonstration)."],
  files=[("lab-01-guide.pdf", "Self-learning guide: Introduction to Fluid Mechanics Experiments (start here)"),
         ("lab-01-manual.pdf", "Lab manual: Fluid Properties"),
         ("lab-01-workbook.pdf", "Lab workbook: pre-lab, data record, Excel analysis, statics demonstration"),
         ("lab-01-data-template.xlsx", "Excel template: practice data, your data, uncertainty calculator")],
  own=[("video", "lab-videos/lab-01-intro.mp4", "Lab 1 introduction (edited)"),
       ("drive", "1K67-JlDICoc4Gq5tCi6syNIb47UVac4-", "Lab 1 walkthrough – Part 2"),
       ("drive", "1Ab6U-BpBmUl3PWgBO48MGZHPDk0wX_QM", "Lab 1 walkthrough – Part 3"),
       ("drive", "18O0wt2RAizn13swuD33GW2WJqDyUKeR7", "Lab 1 walkthrough – Part 4")],
  yt=[("3Toslx694cM", "Armfield F1-10 hydraulics bench and accessories (Armfield)"),
      ("dRbPsMo75bU", "Falling-ball viscometer: measuring viscosity"),
      ("LfqadPBKim8", "Fluid statics demonstration: hydrostatic pressure"),
      ("b6ivZEke67w", "Hydrostatic force on a submerged plane and centre of pressure")],
  before=["Work through the **self-learning guide** (about 60 minutes).", "Complete **Part A (pre-lab)** of the workbook.",
          "Try the practice sheet in the **Excel template** and reproduce the glycerol density (1265 kg/m³).", "Watch the Lab 1 videos."],
  deliver="Completed workbook (Parts A–E) with your Excel sheet and plots attached."),
 dict(n=2, slug="lab-02-tank-drainage-siphon", title="Tank Drainage and Siphon",
  short="Apply Bernoulli's equation and unsteady mass balances to predict and measure drainage and siphon flow",
  demos=["**Bernoulli and flow measurement**: converging–diverging (Venturi) duct with six pressure taps; Venturi and orifice meters; pressure–velocity trade-off"],
  modules=[(3, "module-03-bernoulli", "Bernoulli equation, tanks and siphons"), (4, "module-04-flow-measurement", "Flow measurement")],
  goals=["Combine the mechanical-energy balance (with losses) and an unsteady mass balance to predict level versus time.",
         "Measure drainage through outlet tubes and a siphon and extract an experimental discharge coefficient.",
         "Explain how tube length, outlet elevation and crest height affect the flow.",
         "Observe the static-pressure drop at a Venturi throat and use it to measure flow rate (demonstration)."],
  files=[("lab-02-manual.pdf", "Lab manual: Tank Drainage and Siphon Experiments"),
         ("lab-02-bernoulli-demo.pdf", "Demonstration manual: Bernoulli Equation and Flow Measurement (Venturi apparatus)"),
         ("lab-02-workbook.pdf", "Lab workbook: pre-lab, data record, Bernoulli demonstration, analysis"),
         ("lab-02-data-template.xlsx", "Excel template: level–time data, linearised fit, model curves")],
  own=[],
  yt=[("uAbCqiMMQTU", "Siphon and tank drainage pre-lab video"),
      ("kLrxa16nokY", "Draining tanks: puzzle and demonstration (Fluid Matters)"),
      ("Gku0FZfbmNM", "ChE fluid mechanics: siphon lab experiment"),
      ("K0RhljMbciw", "Armfield F1-15 Bernoulli's theorem demonstration"),
      ("WodwDOSanUA", "Armfield F1-10 bench with F1-15 manometer board: instructions (Armfield)"),
      ("x3bVnho3NXc", "Orifice and free-jet flow experiment")],
  before=["Read the lab manual and the Bernoulli demonstration manual.", "Complete **Part A (pre-lab)**, including your prediction about tube length.",
          "Review [Supplementary Topics: siphons and tank draining](../self-learning/supplementary-topics.md)."],
  deliver="Completed workbook and a short team report (Figures 1–3 and Table 2 of the manual)."),
 dict(n=3, slug="lab-03-reynolds", title="Flow Regimes and Reynolds Number",
  short="Visualise laminar, transitional and turbulent flow with dye; measure flow rate and calculate Reynolds number",
  demos=["**Reynolds flow demonstration**: Osborne Reynolds apparatus with dye injection, identifying regimes by eye and by Re"],
  modules=[(5, "module-05-laminar-turbulent", "Laminar and turbulent flow")],
  goals=["Distinguish laminar, transitional and turbulent pipe flow visually.",
         "Measure flow rate by timed collection and calculate velocity and Reynolds number.",
         "Compare the visual classification with Re and explain disagreements.",
         "Sketch the velocity profiles for each regime."],
  files=[("lab-03-manual.pdf", "Lab manual: Flow Regimes and Reynolds Number (includes data sheets)"),
         ("lab-03-workbook.pdf", "Lab workbook: pre-lab, data record, analysis, link to pipe flow"),
         ("lab-03-data-template.xlsx", "Excel template: flow rate, velocity, Re and regime plot")],
  own=[("drive", "1nLKnCV5Xoi_QNMQZFg1pFGnnkjr2ukLD", "Osborne Reynolds apparatus – Part A"),
       ("video", "lab-videos/lab-03-reynolds-partB.mp4", "Osborne Reynolds demonstration – Part B (edited)")],
  yt=[("7MpO8kuJvzE", "Osborne Reynolds demonstration"),
      ("ikvQHYrO3jY", "Laminar and turbulent flow demonstration (Osborne Reynolds apparatus)")],
  before=["Read the lab manual.", "Complete **Part A (pre-lab)** of the workbook.", "Watch the two Reynolds videos."],
  deliver="Completed manual data sheets and workbook, with the Excel plot attached."),
 dict(n=4, slug="lab-04-pipe-friction", title="Pressure Drop in Pipes and Minor Losses",
  short="Measure pressure drop at different flow rates, calculate Re and experimental friction factors; determine minor-loss coefficients",
  demos=["**Piping system / minor-loss exercise**: losses in bends, elbows, expansions, contractions and valves; total system head for a pump"],
  modules=[(6, "module-06-pipe-friction", "Pipe friction and pressure drop"), (7, "module-07-minor-losses-pumps", "Minor losses and pumps")],
  goals=["Measure head loss versus flow rate in straight pipes and calculate the Darcy friction factor.",
         "Compare f with 64/Re, Blasius and Colebrook/Haaland (Moody chart).",
         "Determine loss coefficients K for common fittings.",
         "Combine major and minor losses to size the pump head for a piping system."],
  files=[("lab-04-manual.pdf", "Lab manual: Pressure Drop in Pipes and Minor Losses"),
         ("lab-04-workbook.pdf", "Lab workbook: pre-lab, data record, analysis, piping-system exercise"),
         ("lab-04-data-template.xlsx", "Excel template: friction factor vs Re (log–log) and fittings K")],
  own=[],
  yt=[("mTFjR8D0bRA", "Armfield fluid friction measurements, C6-MKII (Armfield)"),
      ("A0b5ZahK-iI", "Fluid friction apparatus: friction in a smooth-bore pipe"),
      ("EZHEYCF-O1M", "Fluid friction apparatus: friction in a roughened pipe"),
      ("xXsqpjBs4Lc", "Minor head loss: energy loss in bends and fittings")],
  before=["Read the lab manual.", "Complete **Part A (pre-lab)**: you will need your predicted h_L to choose the manometer.",
          "Review the Moody chart and the Fanning vs Darcy note in [Course Conventions](../course-information/conventions.md)."],
  deliver="Completed workbook (including the piping-system exercise) and a team report."),
 dict(n=5, slug="lab-05-impact-of-jet", title="Impact of a Jet and Fluid Forces",
  short="Measure the force of an impinging jet on different targets and compare with momentum-balance predictions",
  demos=["**Momentum demonstrations**: nozzle reaction, force on a pipe bend, sprinkler/Pelton wheel, jet on a scale (qualitative and quantitative)"],
  modules=[(8, "module-08-momentum-balances", "Momentum balances"), (9, "module-09-momentum-applications", "Applications of momentum balances")],
  goals=["Measure jet force on a flat plate, a 120° cone and a hemispherical cup.",
         "Predict the force from the linear momentum balance, including the gravity correction.",
         "Calculate the momentum-transfer efficiency for each target and explain the differences.",
         "Explain everyday momentum effects using control volumes."],
  files=[("lab-05-manual.pdf", "Lab manual: Impact of a Jet and Fluid Forces"),
         ("lab-05-workbook.pdf", "Lab workbook: pre-lab, data record, analysis, momentum demonstrations"),
         ("lab-05-data-template.xlsx", "Excel template: jet force vs momentum flux, slopes and efficiency")],
  own=[],
  yt=[("n95uDL1Qq2o", "Armfield F1-16-MKIII impact of a jet (Armfield)"),
      ("QS9XaiFjPAY", "Fluid mechanics lab: the impact of jets (Fluid Matters)"),
      ("LKSUgjy1Xpw", "Impact of a jet: momentum experiment")],
  before=["Read the lab manual.", "Complete **Part A (pre-lab)**, including the predicted balancing masses."],
  deliver="Completed workbook and a team report (Figure 1 and Table 3 of the manual)."),
]


def lab_page(L, prev, nxt):
    o = [f"# Lab {L['n']}: {L['title']}\n",
         f"> **Experiment:** {L['short']}.\n>\n> **Demonstration:** " + " ".join(L["demos"]) + "\n>\n> **Related lecture modules:** " +
         ", ".join(f"[Module {m}: {t}](../{s}/README.md)" for m, s, t in L["modules"]) + "\n",
         "## Learning goals\n"] + [f"{i+1}. {g}" for i, g in enumerate(L["goals"])]
    o.append("\n## Before the lab\n")
    o += [f"- [ ] {b}" for b in L["before"]]
    o.append("\n## Lab materials\n")
    o += [card(f, lab) for f, lab in L["files"]]
    o.append("\n## Videos\n")
    if L["own"]:
        o.append("### Course videos (watch these first)\n")
        for kind, ref, cap in L["own"]:
            if kind == "video":
                o.append(card(ref, cap + " – select Open to play"))
            else:
                o.append(embed(DRIVE.format(ref), cap))
        o.append("### Additional videos\n")
    else:
        o.append("These videos show the same or very similar Armfield apparatus. Watch at least the first one before the lab.\n")
    o += [embed(YT.format(v), cap) for v, cap in L["yt"]]
    o.append("\n## What to submit\n")
    o.append(L["deliver"] + " Follow the report guidance on the [Laboratory overview](README.md#lab-reports).\n")
    nav = []
    nav.append(f"← [{prev[0]}]({prev[1]})")
    if nxt: nav.append(f"[{nxt[0]}]({nxt[1]}) →")
    o.append("\n---\n\n" + " &nbsp;|&nbsp; ".join(nav))
    return "\n".join(o)


def overview():
    rows = []
    for L in LABS:
        mats = " · ".join(f"[{('Guide' if 'guide' in f else 'Excel' if f.endswith('xlsx') else 'Demo manual' if 'demo' in f else 'Workbook' if 'workbook' in f else 'Manual')}]({RAW}{A}{f})" for f, _ in L["files"])
        rows.append(f"| **{L['n']}** | [{L['title']}]({L['slug']}.md)<br><small>{L['short']}</small> | {'<br>'.join(d.split(': ', 1)[0].replace('**','') for d in L['demos'])} | {mats} |")
    return f"""
# Laboratory Overview

The ENGR 233 laboratory has **five structured experiments**. Each lab has a manual, a student workbook, an Excel data template and videos. Demonstrations are run alongside the main experiment and recorded in the same workbook. The labs follow the lecture modules but are not tied to specific weeks; your instructor will post the rotation schedule.

> 🧪 **New to fluids labs?** Start with the [Lab 1 self-learning guide]({RAW}{A}lab-01-guide.pdf). It covers lab procedures, measurement, uncertainty, Excel analysis and plotting, which you will use in every lab.

## The five labs

| Lab | Experiment | Demonstration | Materials |
|---|---|---|---|
{chr(10).join(rows)}

## How each lab works

| Step | What to do |
|---|---|
| 1. **Prepare** | Read the manual, watch the videos and complete Part A (pre-lab) of the workbook before you arrive. |
| 2. **Run the experiment** | Follow the manual. Record raw readings, with units, in the workbook and in the Excel template. |
| 3. **Observe the demonstration** | Record the demonstration readings and answers in the workbook. |
| 4. **Analyse** | Use the Excel template to reduce the data, make the required plots and compare with theory. |
| 5. **Report** | Submit the workbook and, where required, a short team report. |

## Safety and good practice

- Wear safety glasses and closed-toe shoes. Keep laptops and cords away from benches and sumps; wipe up water immediately.
- Open and close valves slowly. Bleed air from pipes and manometer lines before taking readings.
- Wait for steady state before recording, and repeat flow-rate measurements at least twice.
- Record the apparatus ID, the water temperature and all dimensions you use.
- Leave the bench in the shutdown condition the instructor specifies.

## Lab reports

Team reports use the standard sections: **Abstract, Introduction, Methods, Results, Discussion, Conclusion**. Focus on clear, accurate presentation of results:

- Every figure is an XY scatter chart with labelled axes (quantity and units), data shown as markers and theory as lines, and a descriptive caption.
- Explain how the governing equations (Bernoulli, mass balance, Darcy–Weisbach, momentum balance) were used, rather than only listing numbers.
- Compare with theory using percent differences **and** your estimated uncertainty.
- Answer the discussion questions in the manual within your Discussion section.
- AI may help you generate ideas and find sources, but it may **not** write or format the report, and any use must be cited (see the [syllabus](../course-information/syllabus.md)).

## Free reference

- H. Ahmari and S. M. Kabir, [*Applied Fluid Mechanics Lab Manual*](https://uta.pressbooks.pub/appliedfluidmechanics/) (open textbook covering many of the same Armfield experiments).

---

← [Module 10](../module-10-self-learning/README.md) &nbsp;|&nbsp; [Lab 1](lab-01-introduction.md) →
"""


if __name__ == "__main__":
    w("laboratory/README.md", overview())
    for i, L in enumerate(LABS):
        prev = ("Laboratory overview", "README.md") if i == 0 else (f"Lab {i}", LABS[i - 1]["slug"] + ".md")
        nxt = (f"Lab {i + 2}", LABS[i + 1]["slug"] + ".md") if i + 1 < len(LABS) else ("Supplementary topics", "../self-learning/supplementary-topics.md")
        w(f"laboratory/{L['slug']}.md", lab_page(L, prev, nxt))
    print("ok")
