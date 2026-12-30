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
5. Describe, qualitatively, when compressibility and non-Newtonian behavior change the methods used in Modules 3–9.

## Weekly homework

A problem set of about 1 to 2 hours, built on real-life situations: dimensional homogeneity, Buckingham Pi, similitude, Mach number. Show units and reasoning, and attempt every problem before looking at the key.

{% file src="../.gitbook/assets/homework-10-problems.pdf" %}
Homework 10: problems
{% endfile %}

{% file src="../.gitbook/assets/homework-10-solutions.pdf" %}
🔒 Homework 10 solution key (typeset, password-protected). The instructor releases the password after the due date.
{% endfile %}

{% file src="../.gitbook/assets/homework-10-solutions-handwritten.pdf" %}
🔒 Homework 10 solution key (handwritten style, separate password)
{% endfile %}

## 🎮 Interactive practice

Test yourself on every learning outcome with randomized, auto-checked exercises (simulators, sorting and ordering challenges, and numerical problems with worked solutions). Press **🎲 New version** for fresh numbers.

{% embed url="https://judebebo32.github.io/Fluid-Mechanics-Spring-2027/module.html?m=10" %}
Open the Module 10 practice page
{% endembed %}

| Outcome | Exercise |
|---|---|
| 10.1 | [Equation inspector](https://judebebo32.github.io/Fluid-Mechanics-Spring-2027/module.html?m=10#lo-10-1) |
| 10.2 | [π-group puzzle](https://judebebo32.github.io/Fluid-Mechanics-Spring-2027/module.html?m=10#lo-10-2) |
| 10.3 | [Force-ratio matching](https://judebebo32.github.io/Fluid-Mechanics-Spring-2027/module.html?m=10#lo-10-3) |
| 10.4 | [Model-test lab](https://judebebo32.github.io/Fluid-Mechanics-Spring-2027/module.html?m=10#lo-10-4) |
| 10.5 | [Method triage](https://judebebo32.github.io/Fluid-Mechanics-Spring-2027/module.html?m=10#lo-10-5) |

> Your progress is saved in your own browser only. Nothing is sent or graded.

## Suggested study plan (about 12 hours)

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
