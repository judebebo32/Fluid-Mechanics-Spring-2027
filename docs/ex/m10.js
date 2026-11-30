FM.module(10, { title: 'Dimensional Analysis & Beyond', intro: 'Catch dimensionally broken equations, crack π-group puzzles, match dimensionless numbers to the forces they compare, scale a model to a prototype, and spot when simple methods break down.' });

const DIMS = { // [M, L, T]
  'ρ': [1, -3, 0], 'V': [0, 1, -1], 'D': [0, 1, 0], 'L': [0, 1, 0], 'μ': [1, -1, -1], 'g': [0, 1, -2], 'Δp': [1, -1, -2], 'p': [1, -1, -2],
  'Q': [0, 3, -1], 'σ': [1, 0, -2], 'F': [1, 1, -2], 'h': [0, 1, 0], 'ω': [0, 0, -1], 'P': [1, 2, -3], 'ν': [0, 2, -1], 'c': [0, 1, -1], 'τ': [1, -1, -2] };
const dimStr = v => { const n = ['M', 'L', 'T'], s = v.map((e, i) => e ? n[i] + (e !== 1 ? '<sup>' + e + '</sup>' : '') : '').join(''); return s || '1 (dimensionless)'; };

FM.add({ lo: '10.1', short: 'Homogeneity', kind: 'Equation inspector', title: 'Equation inspector: which of these can be right?',
  goal: 'Check equations for dimensional homogeneity.',
  build() {
    const pool = [
      ['Δp = ρgh', 1], ['Δp = f (L/D) ρV²/2', 1], ['τ = μ V / h', 1], ['P = ρ g Q H', 1], ['V = √(2gh)', 1], ['F = ρ Q V', 1],
      ['Δp = ρ V / 2', 0], ['Q = V D', 0], ['h<sub>L</sub> = K V²/2', 0], ['F = μ V', 0], ['V = √(2Δp)', 0], ['P = ρ Q H', 0]];
    const items = FM.shuffle(pool).slice(0, 8);
    return {
      intro: 'Every additive term in a physical equation must carry the same dimensions. Sort each equation (H is a head in metres, f and K are dimensionless).',
      parts: [
        { type: 'sort', bins: ['✅ Homogeneous', '❌ Broken'], items: items.map(([t, ok]) => [t, ok ? 0 : 1]) },
        { type: 'choice', q: 'What are the dimensions of dynamic viscosity μ?', opts: ['M L⁻¹ T⁻¹', 'L² T⁻¹', 'M L T⁻²', 'M L⁻³'], ans: 0, why: 'τ = μ du/dy ⇒ μ = (M L⁻¹ T⁻²)/(T⁻¹).' },
        { type: 'choice', q: 'The fix for “Δp = ρV/2” is…', opts: ['Δp = ρV²/2', 'Δp = ρV/2g', 'Δp = ρgV/2', 'Δp = μV/2'], ans: 0 }],
      solution: 'Check each term with [ρ] = M L⁻³, [V] = L T⁻¹, [p] = M L⁻¹ T⁻², [Q] = L³ T⁻¹, [μ] = M L⁻¹ T⁻¹. For example, ρV/2 gives M L⁻² T⁻¹, which is not a pressure; ρV²/2 gives M L⁻¹ T⁻², which is. Missing g (h<sub>L</sub> = KV²/2, P = ρQH) and missing ρ (V = √(2Δp)) are the classic slips.'
    };
  } });

FM.add({ lo: '10.2', short: 'Buckingham π', kind: 'Exponent puzzle', title: 'Crack the π groups',
  goal: 'Apply the Buckingham π theorem with repeating variables.',
  build() {
    const probs = [
      { name: 'pressure drop in a pipe', vars: ['Δp', 'ρ', 'V', 'D', 'μ', 'L'], k: 6, r: 3, target: 'μ', grp: 'Re⁻¹ = μ/(ρVD)', exps: [-1, -1, -1] },
      { name: 'drag on a sphere', vars: ['F', 'ρ', 'V', 'D', 'μ'], k: 5, r: 3, target: 'F', grp: 'F/(ρV²D²)', exps: [-1, -2, -2] },
      { name: 'pump power', vars: ['P', 'ρ', 'ω', 'D', 'Q'], k: 5, r: 3, target: 'P', grp: 'P/(ρω³D⁵)', exps: [-1, -3, -5] },
      { name: 'capillary-wave speed', vars: ['c', 'ρ', 'σ', 'L', 'g'], k: 5, r: 3, target: 'σ', grp: 'σ/(ρgL²) (Bond⁻¹)', exps: [-1, -1, -2] }];
    const P = FM.pick(probs);
    const isPump = P.name === 'pump power', isCap = P.name === 'capillary-wave speed';
    const rep = isPump ? ['ρ', 'ω', 'D'] : isCap ? ['ρ', 'g', 'L'] : ['ρ', 'V', 'D'];
    return {
      intro: `Problem: <b>${P.name}</b> depends on ${P.vars.join(', ')}. Repeating variables: <b>${rep.join(', ')}</b>.<br><div class="given">${P.vars.map(v => `${v}: ${dimStr(DIMS[v])}`).join(' · ')}</div>`,
      parts: [
        { type: 'num', fields: [{ label: 'Number of variables k', unit: '', ans: P.k, abs: 0.1 }, { label: 'Number of independent dimensions r', unit: '', ans: P.r, abs: 0.1 }, { label: 'Number of π groups', unit: '', ans: P.k - P.r, abs: 0.1 }] },
        { type: 'num', q: `Form π = ${P.target} · ${rep[0]}<sup>a</sup> ${rep[1]}<sup>b</sup> ${rep[2]}<sup>c</sup>. Find the exponents that make it dimensionless.`, fields: [
          { label: 'a', unit: '', ans: P.exps[0], abs: 0.05 }, { label: 'b', unit: '', ans: P.exps[1], abs: 0.05 }, { label: 'c', unit: '', ans: P.exps[2], abs: 0.05 }] },
        { type: 'choice', q: 'A good set of repeating variables must…', opts: ['Together contain every dimension, but not be able to form a π group among themselves', 'Include the dependent variable', 'All have the same dimensions', 'Be dimensionless'], ans: 0 }],
      solution: `k = ${P.k}, r = 3 (M, L, T) ⇒ <b>${P.k - 3} π groups</b>. Setting the M, L and T exponents of ${P.target}·${rep[0]}<sup>a</sup>${rep[1]}<sup>b</sup>${rep[2]}<sup>c</sup> to zero gives a = ${P.exps[0]}, b = ${P.exps[1]}, c = ${P.exps[2]}, i.e. π = <b>${P.grp}</b>.`
    };
  } });

FM.add({ lo: '10.3', short: 'Groups as force ratios', kind: 'Matching game', title: 'Match each number to the forces it compares',
  goal: 'Interpret Re, Fr, We, Ma, Eu and f as force ratios.', random: false,
  build() { return {
    intro: 'Each dimensionless group compares two effects. Sort them, then pick the one that governs each situation.',
    parts: [
      { type: 'sort', bins: ['Inertia / viscous', 'Inertia / gravity', 'Inertia / surface tension', 'Inertia / compressibility', 'Pressure / inertia'], items: [
        ['Re = ρVD/μ', 0], ['Fr = V/√(gL)', 1], ['We = ρV²L/σ', 2], ['Ma = V/c', 3], ['Eu = Δp/(ρV²)', 4]] },
      { type: 'choice', q: 'Ship waves and open-channel flow are governed mainly by…', opts: ['Fr', 'Re', 'Ma', 'We'], ans: 0 },
      { type: 'choice', q: 'Droplet break-up in a spray nozzle is governed mainly by…', opts: ['We', 'Fr', 'Ma', 'Eu'], ans: 0 },
      { type: 'choice', q: 'The Darcy friction factor f = 8τ<sub>w</sub>/(ρV²) is best read as…', opts: ['Wall shear stress relative to the dynamic pressure', 'Gravity relative to inertia', 'Compressibility relative to inertia', 'A purely empirical number with no physical meaning'], ans: 0 }],
    solution: 'Re: inertia vs viscous. Fr: inertia vs gravity (free surfaces). We: inertia vs surface tension (drops, bubbles, thin films). Ma: flow speed vs sound speed (compressibility). Eu: pressure differences vs inertia (a pressure coefficient; f and K are close relatives). f: wall shear relative to ρV²/8.'
  }; } });

FM.add({ lo: '10.4', short: 'Similitude', kind: 'Model-test lab', title: 'Run the model test: Reynolds and Froude scaling',
  goal: 'Use similitude to relate a model to its prototype.',
  build() {
    const s = FM.pick([10, 20, 25, 40, 50]), Vp = FM.rand(1, 4, 0.5), Lp = FM.rand(50, 150, 10), Vm = Vp / Math.sqrt(s), Fm = FM.rand(5, 40, 1), Fp = Fm * s ** 3;
    const Up = FM.rand(2, 6, 0.5), sc = FM.pick([5, 8, 10]), nu_a = 1.5e-5, nu_w = 1.0e-6, Um_w = Up * sc * nu_w / nu_a;
    return {
      intro: `<b>A. Ship (Froude).</b> A <b>${Lp} m</b> ship sails at <b>${Vp} m/s</b>. A 1:<b>${s}</b> model is towed in a tank, and the model wave resistance is <b>${Fm} N</b> (same water).<br>
        <b>B. Submerged car part (Reynolds).</b> A component that meets air at <b>${Up} m/s</b> is tested at 1:<b>${sc}</b> scale in a <b>water</b> tunnel (ν<sub>air</sub> = 1.5×10⁻⁵, ν<sub>water</sub> = 1.0×10⁻⁶ m²/s).`,
      parts: [
        { type: 'num', q: 'Ship', fields: [
          { label: 'Model length', unit: 'm', ans: Lp / s },
          { label: 'Model towing speed (Fr matched)', unit: 'm/s', ans: Vm },
          { label: 'Prototype wave resistance', unit: 'kN', ans: Fp / 1000 }] },
        { type: 'num', q: 'Part', fields: [{ label: 'Water speed for matched Re', unit: 'm/s', ans: Um_w }] },
        { type: 'choice', q: 'Why can you rarely match both Fr and Re in a ship model test?', opts: ['Fr needs V<sub>m</sub> ∝ √L<sub>m</sub>, while Re needs V<sub>m</sub> ∝ 1/L<sub>m</sub>; both can hold only with a fluid of impossibly low ν', 'Water is incompressible', 'Models are always too small for gravity to act', 'Fr and Re are the same group'], ans: 0 }],
      solution: `<b>A.</b> L<sub>m</sub> = ${Lp}/${s} = <b>${FM.sig(Lp / s, 3)} m</b>. Fr<sub>m</sub> = Fr<sub>p</sub> ⇒ V<sub>m</sub> = V<sub>p</sub>/√${s} = <b>${FM.sig(Vm, 3)} m/s</b>. Forces scale as ρV²L² ∝ L³ (because V² ∝ L): F<sub>p</sub> = ${Fm} × ${s}³ = <b>${FM.sig(Fp / 1000, 4)} kN</b>.<br>
        <b>B.</b> Re<sub>m</sub> = Re<sub>p</sub> ⇒ U<sub>m</sub> = U<sub>p</sub>(L<sub>p</sub>/L<sub>m</sub>)(ν<sub>m</sub>/ν<sub>p</sub>) = ${Up} × ${sc} × (1.0×10⁻⁶/1.5×10⁻⁵) = <b>${FM.sig(Um_w, 3)} m/s</b>. Water's low ν makes small models feasible.`
    };
  } });

FM.add({ lo: '10.5', short: 'When methods change', kind: 'Scenario triage', title: 'Triage: is the simple method still valid?',
  goal: 'Describe qualitatively when compressibility and non-Newtonian behaviour change the methods.',
  build() {
    const pool = [
      ['Air in a ventilation duct at 15 m/s', 0], ['Natural gas leaving a high-pressure relief valve (choked)', 1], ['Air over an airliner wing at 250 m/s', 1],
      ['Water hammer after a fast valve closure', 1], ['Toothpaste squeezed from a tube', 2], ['Blood in a small arteriole', 2], ['Paint being brushed on (shear-thinning)', 2],
      ['Cooling water in a heat-exchanger tube', 0], ['Drilling mud that holds cuttings at rest', 2], ['Air from a hair dryer', 0]];
    const items = FM.shuffle(pool).slice(0, 7);
    const V = FM.rand(60, 200, 10), c = 343, Ma = V / c;
    return {
      intro: 'For each situation, decide whether incompressible Newtonian methods are fine, whether compressibility matters, or whether the fluid is non-Newtonian.',
      parts: [
        { type: 'sort', bins: ['Incompressible Newtonian is OK', 'Compressibility matters', 'Non-Newtonian'], items },
        { type: 'num', q: `Air flows at <b>${V} m/s</b> (c = 343 m/s).`, fields: [{ label: 'Mach number', unit: '', ans: Ma }] },
        { type: 'choice', q: `With Ma = ${FM.sig(Ma, 2)}, should you treat the air as incompressible?`, opts: Ma < 0.3 ? ['Yes: Ma < 0.3, so density changes are under about 5%', 'No'] : ['No: Ma > 0.3, so density changes exceed about 5% and compressible relations are needed', 'Yes'], ans: 0 },
        { type: 'choice', q: 'For a shear-thinning (power-law, n < 1) fluid, the apparent viscosity…', opts: ['Falls as the shear rate rises', 'Rises as the shear rate rises', 'Is constant', 'Is zero below a yield stress'], ans: 0 }],
      solution: `Ma = ${V}/343 = <b>${FM.sig(Ma, 3)}</b>. The usual rule is that gases with Ma < 0.3 can be treated as incompressible. Choked valves, high-speed aerodynamics and water hammer (a pressure-wave problem, even in a liquid) need compressible methods. Pastes, muds, blood and paint have viscosities that depend on the shear rate (or have a yield stress), so a single μ, the 64/Re law and the Moody chart need generalised forms (for example a generalised Reynolds number).`
    };
  } });
