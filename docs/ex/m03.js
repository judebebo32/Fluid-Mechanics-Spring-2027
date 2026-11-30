FM.module(3, { title: 'Bernoulli Equation and Mechanical Energy Balance', intro: 'Sort flows by Reynolds number, squeeze a fire hose, run a siphon, play flow detective with total head, and size a pump motor.' });

const FLUIDS3 = { water: [1000, 1.0e-3], 'SAE 30 oil': [880, 0.29], glycerin: [1260, 1.41], air: [1.20, 1.8e-5] };

FM.add({ lo: '3.1', short: 'Reynolds regime', kind: 'Reynolds sorting', title: 'Laminar, transitional or turbulent? Sort six real flows',
  goal: 'Classify a flow regime with the Reynolds number.',
  build() {
    const bands = [[300, 1600, 0], [2700, 3500, 1], [9000, 150000, 2]];
    const cards = [];
    const plan = FM.shuffle([0, 0, 1, 2, 2, 2]);
    plan.forEach(b => {
      const [lo, hi, bin] = bands[b];
      let name, rho, mu, D, Re, V;
      do { name = FM.pick(Object.keys(FLUIDS3)); [rho, mu] = FLUIDS3[name];
        D = FM.pick([0.01, 0.025, 0.05, 0.1, 0.2]); Re = FM.rand(lo, hi); V = Re * mu / (rho * D);
      } while (V > 25 || V < 0.01);
      const Vr = +V.toPrecision(2); const ReR = rho * Vr * D / mu;
      const binR = ReR < 2100 ? 0 : ReR <= 4000 ? 1 : 2;
      cards.push({ t: `${name}, D = ${D * 100} cm, V = ${FM.sig(Vr, 2)} m/s`, bin: binR, Re: ReR, name, rho, mu, D, V: Vr });
    });
    const c0 = cards[0];
    return {
      intro: 'Properties: water ρ = 1000 kg/m³, μ = 1.0×10⁻³ Pa·s; SAE 30 oil ρ = 880, μ = 0.29; glycerin ρ = 1260, μ = 1.41; air ρ = 1.20, μ = 1.8×10⁻⁵. Use Re = ρVD/μ, with laminar below about 2100, transitional from 2100 to 4000, and turbulent above 4000.',
      parts: [
        { type: 'sort', bins: ['Laminar', 'Transitional', 'Turbulent'], items: cards.map(c => [c.t, c.bin]) },
        { type: 'num', q: `Report the Reynolds number for: <b>${c0.t}</b>.`, fields: [{ label: 'Re', unit: '–', ans: c0.Re }] }],
      solution: cards.map(c => `${c.t}: Re = ${c.rho} × ${FM.sig(c.V, 2)} × ${c.D} / ${FM.sig(c.mu, 2)} = <b>${FM.sig(c.Re, 3)}</b> → ${['laminar', 'transitional', 'turbulent'][c.bin]}`).join('<br>') +
        '<br>Notice how a viscous oil can be laminar at a speed where water would be fully turbulent. Re compares inertia (ρVD) with viscous resistance (μ).'
    };
  } });

FM.add({ lo: '3.2', short: 'Continuity', kind: 'Squeeze the hose', title: 'Fire-hose nozzle and a splitting tee',
  goal: 'Use continuity to relate area and velocity.',
  build() {
    const D1 = FM.pick([38, 45, 64]), D2 = FM.pick([16, 19, 22, 25]), V1 = FM.rand(1.5, 4, 0.1);
    const V2 = V1 * (D1 / D2) ** 2, Q = V1 * Math.PI * (D1 / 1000) ** 2 / 4;
    const Dm = FM.pick([100, 150]), Vm = FM.rand(1, 2.5, 0.1), Qb = FM.rand(0.25, 0.6, 0.05);
    const Qm = Vm * Math.PI * (Dm / 1000) ** 2 / 4, Qbr = Qb * Qm, D3 = FM.pick([50, 65, 80]);
    const V3 = (Qm - Qbr) / (Math.PI * (D3 / 1000) ** 2 / 4);
    return {
      intro: `<b>Nozzle:</b> water flows through a hose of inner diameter <b>${D1} mm</b> at <b>${V1} m/s</b> and leaves through a nozzle of diameter <b>${D2} mm</b>.<br>
        <b>Tee:</b> a ${Dm} mm main carries water at ${Vm} m/s. At a tee, <b>${Math.round(Qb * 100)} %</b> of the flow goes into branch 2; the rest goes into branch 3, a <b>${D3} mm</b> pipe.`,
      parts: [
        { type: 'num', q: 'Nozzle', fields: [
          { label: 'Volumetric flow Q', unit: 'L/s', ans: Q * 1000 },
          { label: 'Jet velocity V₂', unit: 'm/s', ans: V2 }] },
        { type: 'choice', q: 'If the nozzle diameter is halved (same Q), the jet velocity becomes…', opts: ['2 × larger', '4 × larger', '√2 × larger', 'unchanged'], ans: 1, why: 'V ∝ 1/A ∝ 1/D², so halving D quadruples V.' },
        { type: 'num', q: 'Tee', fields: [{ label: 'Velocity in branch 3', unit: 'm/s', ans: V3 }] }],
      solution: `Continuity for an incompressible fluid: Q = V₁A₁ = V₂A₂.<br>Q = ${V1} × π(${D1 / 1000})²/4 = ${FM.sig(Q, 4)} m³/s = <b>${FM.sig(Q * 1000, 4)} L/s</b>.<br>
        V₂ = V₁(D₁/D₂)² = ${V1} × (${D1}/${D2})² = <b>${FM.sig(V2, 4)} m/s</b>.<br>
        Tee: Q₁ = ${Vm} × π(${Dm / 1000})²/4 = ${FM.sig(Qm, 4)} m³/s, so Q₃ = (1 − ${Qb})Q₁ = ${FM.sig(Qm - Qbr, 4)} m³/s and V₃ = Q₃/A₃ = <b>${FM.sig(V3, 4)} m/s</b>.`
    };
  } });

FM.add({ lo: '3.3', short: 'Bernoulli', kind: 'Siphon challenge', title: 'Run the siphon, and know when Bernoulli is allowed',
  goal: "Apply Bernoulli's equation between two points and state its assumptions.",
  build() {
    const h1 = FM.rand(0.8, 2.5, 0.1), hc = FM.rand(0.5, 1.5, 0.1), d = FM.pick([10, 12, 15, 20]);
    const V = Math.sqrt(2 * FM.g * h1), Q = V * Math.PI * (d / 1000) ** 2 / 4;
    const pc = -(1000 * FM.g * hc + 1000 * V * V / 2) / 1000; // kPa gauge
    const fig = FM.svg(360, 230, `<rect x="20" y="70" width="150" height="120" fill="none" stroke="#456" stroke-width="2"/><rect x="22" y="90" width="146" height="98" fill="#cfe6fb"/>
      <path d="M120 150 V40 Q120 25 135 25 H215 Q230 25 230 40 V${90 + h1 * 45}" fill="none" stroke="#2f6db5" stroke-width="5"/>
      <circle cx="40" cy="90" r="4" fill="#003865"/><text x="30" y="84" font-size="12" font-weight="700">1</text>
      <circle cx="175" cy="25" r="4" fill="#b3261e"/><text x="170" y="18" font-size="12" font-weight="700">C (crest)</text>
      <circle cx="230" cy="${90 + h1 * 45}" r="4" fill="#003865"/><text x="240" y="${94 + h1 * 45}" font-size="12" font-weight="700">2 (outlet)</text>
      <line x1="300" y1="90" x2="300" y2="${90 + h1 * 45}" stroke="#555"/><text x="306" y="${94 + h1 * 22}" font-size="12">${h1} m</text>
      <line x1="290" y1="25" x2="290" y2="90" stroke="#555"/><text x="296" y="60" font-size="12">${hc} m</text>
      <line x1="170" y1="90" x2="300" y2="90" stroke="#999" stroke-dasharray="4 3"/>`, 'siphon');
    return {
      intro: `A ${d} mm siphon hose drains a large open tank. The outlet (2) is <b>${h1} m</b> below the water surface (1), and the crest (C) is <b>${hc} m</b> above it. Neglect friction.` + fig,
      parts: [
        { type: 'num', fields: [
          { label: 'Outlet velocity V₂', unit: 'm/s', ans: V },
          { label: 'Flow rate Q', unit: 'L/s', ans: Q * 1000 },
          { label: 'Gauge pressure at the crest', unit: 'kPa', ans: pc }] },
        { type: 'sort', q: 'Could you apply Bernoulli (with no losses) directly between the two points?', bins: ['Yes, a reasonable use', 'No, an assumption is broken'], items: [
          ['Water surface to a free jet leaving a short, smooth nozzle', 0],
          ['Inlet to outlet of a 200 m pipeline with significant friction', 1],
          ['Across a running pump', 1],
          ['Along a streamline in steady flow of air at 30 m/s around a car', 0],
          ['Between two points in a pipe while a valve is being closed quickly', 1],
          ['Across a sudden expansion with eddies and mixing', 1]] }],
      solution: `Bernoulli from 1 (p = 0 gauge, V ≈ 0) to 2 (free jet, p = 0): V₂ = √(2gh) = √(2 × 9.81 × ${h1}) = <b>${FM.sig(V, 4)} m/s</b>.<br>
        Q = V₂ × π(${d / 1000})²/4 = <b>${FM.sig(Q * 1000, 4)} L/s</b>.<br>
        From 1 to C, where V<sub>C</sub> = V₂ by continuity: p<sub>C</sub> = −ρg·${hc} − ρV²/2 = <b>${FM.sig(pc, 4)} kPa (g)</b>. The crest is under vacuum; if its absolute pressure fell to the vapour pressure, the siphon would stop.<br>
        Bernoulli needs steady, incompressible, frictionless flow along a streamline with no shaft work. A long pipe (friction), a pump (shaft work), rapid valve closure (unsteady) and a sudden expansion (losses) all break it. For those cases use the mechanical energy balance.`
    };
  } });

FM.add({ lo: '3.4', short: 'Energy balance + friction', kind: 'Flow detective', title: 'Which way is the water flowing, and how much energy is lost?',
  goal: 'Extend the energy balance with friction loss and pump work.',
  build() {
    let z1, z2, hf, p1, dir, H1, H2, p2;
    do { z1 = FM.rand(0, 20, 1); z2 = FM.rand(0, 20, 1); hf = FM.rand(1.5, 8, 0.5);
      p1 = FM.rand(150, 500, 5); dir = Math.random() < 0.5 ? 1 : -1; // +1: flows 1->2
      H1 = p1 / 9.81 + z1; H2 = H1 - dir * hf; p2 = +(9.81 * (H2 - z2)).toFixed(1);
    } while (p2 < 30);
    const H2r = p2 / 9.81 + z2;
    const F = Math.abs(H1 - H2r) * 9.81;
    return {
      intro: `Two pressure gauges sit on the same <b>constant-diameter</b> water pipe, with no pump in between. Point 1 is at z = <b>${z1} m</b> with p = <b>${p1} kPa(g)</b>; point 2 is at z = <b>${z2} m</b> with p = <b>${p2} kPa(g)</b>. Take ρ = 1000 kg/m³.`,
      parts: [
        { type: 'num', q: 'Compute the total head H = p/(ρg) + z (+ V²/2g, which is the same at both points, so leave it out).', fields: [
          { label: 'H₁', unit: 'm', ans: H1 }, { label: 'H₂', unit: 'm', ans: H2r }] },
        { type: 'choice', q: 'Which way is the water flowing?', opts: ['From 1 to 2', 'From 2 to 1', 'It cannot be determined'], ans: dir > 0 ? 0 : 1,
          why: 'Friction can only remove mechanical energy, so flow always goes from high total head to low total head, even uphill.' },
        { type: 'num', fields: [{ label: 'Friction loss F (per unit mass)', unit: 'J/kg', ans: F }] }],
      solution: `H₁ = ${p1}×1000/(1000×9.81) + ${z1} = <b>${FM.sig(H1, 4)} m</b>; H₂ = ${p2}×1000/(1000×9.81) + ${z2} = <b>${FM.sig(H2r, 4)} m</b>.<br>
        Mechanical energy balance with no pump: H<sub>up</sub> = H<sub>down</sub> + h<sub>f</sub>. Since H${dir > 0 ? '₁ > H₂' : '₂ > H₁'}, the flow is <b>${dir > 0 ? 'from 1 to 2' : 'from 2 to 1'}</b>.<br>
        h<sub>f</sub> = |H₁ − H₂| = ${FM.sig(Math.abs(H1 - H2r), 4)} m, so F = g·h<sub>f</sub> = <b>${FM.sig(F, 4)} J/kg</b>.<br>
        Pressure alone is not enough: a high-pressure point can still be downstream if it is much lower in elevation.`
    };
  } });

FM.add({ lo: '3.5', short: 'Pump head & power', kind: 'Size the motor', title: 'Lift water to a rooftop tank: pump head and motor power',
  goal: 'Determine pump head and pump power.',
  build() {
    const dz = FM.rand(12, 45, 1), pT = FM.pick([0, 0, 50, 100]), hf = FM.rand(2, 9, 0.5);
    const QLs = FM.rand(4, 25, 0.5), eta = FM.pick([0.6, 0.65, 0.7, 0.75, 0.8]);
    const H = dz + pT * 1000 / (1000 * 9.81) + hf, P = 1000 * 9.81 * QLs / 1000 * H, Ps = P / eta;
    return {
      intro: `A pump moves <b>${QLs} L/s</b> of water from an open sump to a ${pT ? `<b>pressurised tank at ${pT} kPa(g)</b>` : '<b>tank open to the atmosphere</b>'} whose surface is <b>${dz} m</b> higher. The friction loss in the piping is <b>${hf} m</b> of head, and the pump efficiency is <b>${Math.round(eta * 100)} %</b>. Both surfaces are large (V ≈ 0).`,
      parts: [
        { type: 'num', fields: [
          { label: 'Pump head H<sub>p</sub>', unit: 'm', ans: H },
          { label: 'Power delivered to the water, ρgQH<sub>p</sub>', unit: 'kW', ans: P / 1000 },
          { label: 'Shaft (motor) power required', unit: 'kW', ans: Ps / 1000 }] },
        { type: 'choice', q: 'Motors come in 1.5, 2.2, 3, 4, 5.5, 7.5, 11, 15, 22, 30 and 37 kW sizes. Which is the smallest that will do the job?',
          opts: [1.5, 2.2, 3, 4, 5.5, 7.5, 11, 15, 22, 30, 37].map(x => x + ' kW'), ans: [1.5, 2.2, 3, 4, 5.5, 7.5, 11, 15, 22, 30, 37].findIndex(x => x >= Ps / 1000) }],
      solution: `Energy balance from the sump surface (1) to the tank surface (2): H<sub>p</sub> = (z₂ − z₁) + (p₂ − p₁)/(ρg) + h<sub>f</sub> = ${dz} + ${FM.sig(pT / 9.81, 4)} + ${hf} = <b>${FM.sig(H, 4)} m</b>.<br>
        Power to the fluid: ρgQH<sub>p</sub> = 1000 × 9.81 × ${QLs / 1000} × ${FM.sig(H, 4)} = <b>${FM.sig(P / 1000, 4)} kW</b>.<br>
        Shaft power = ${FM.sig(P / 1000, 4)}/${eta} = <b>${FM.sig(Ps / 1000, 4)} kW</b>, so choose the next standard size up, <b>${[1.5, 2.2, 3, 4, 5.5, 7.5, 11, 15, 22, 30, 37].find(x => x >= Ps / 1000)} kW</b>.`
    };
  } });
