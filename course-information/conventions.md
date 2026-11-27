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
