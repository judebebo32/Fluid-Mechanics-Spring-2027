FM.module(4, { title: 'Bernoulli Applications and Flow Measurement', intro: 'Watch the piezometers dip in a venturi, fly a pitot tube, explain a rotameter, compare a diffuser with a sudden expansion, and calibrate a meter the way you do in the lab.' });

function venturiSim(host) {
  host.innerHTML = `<div class="sim"><div id="vfig"></div><div class="ctrl">
    <label>Flow rate Q <span class="val" id="qv"></span><input type="range" id="qs" min="0" max="100" value="45"></label>
    <label>Throat diameter <span class="val" id="dv"></span><input type="range" id="ds" min="20" max="45" value="30"></label>
    <div class="readout" id="vro"></div><p class="small">Pipe D = 60 mm, water. Piezometer heights are shown to scale (1 px ≈ 2 cm).</p></div></div>`;
  const q = host.querySelector('#qs'), ds = host.querySelector('#ds');
  const upd = () => {
    const Q = +q.value / 100 * 0.006, d = +ds.value / 1000, D = 0.06;
    const V1 = Q / (Math.PI * D * D / 4), V2 = Q / (Math.PI * d * d / 4);
    const dh = (V2 * V2 - V1 * V1) / (2 * 9.81);
    const h1 = 160, r = d / D * 40;
    const h2 = Math.max(4, 180 - r - dh * 50);  // free surface at y = 20 + drop, measured from the throat wall at y = 200 - r
    host.querySelector('#vfig').innerHTML = FM.svg(420, 260, `
      <path d="M20 180 H120 L190 ${200 - r} H230 L330 180 H400 V220 H330 L230 ${200 + r} H190 L120 220 H20 Z" fill="#cfe6fb" stroke="#456" stroke-width="2"/>
      <rect x="66" y="${180 - h1}" width="10" height="${h1}" fill="#2f6db5" opacity=".8"/><rect x="66" y="20" width="10" height="160" fill="none" stroke="#456"/>
      <rect x="205" y="${200 - r - h2}" width="10" height="${h2}" fill="#2f6db5" opacity=".8"/><rect x="205" y="20" width="10" height="${180 - r}" fill="none" stroke="#456"/>
      <rect x="350" y="${180 - h1 + Math.min(150, dh * 50 * 0.1)}" width="10" height="${h1 - Math.min(150, dh * 50 * 0.1)}" fill="#2f6db5" opacity=".8"/><rect x="350" y="20" width="10" height="160" fill="none" stroke="#456"/>
      <text x="71" y="245" font-size="12" text-anchor="middle">1</text><text x="210" y="245" font-size="12" text-anchor="middle">throat</text><text x="355" y="245" font-size="12" text-anchor="middle">3</text>`, 'venturi');
    host.querySelector('#qv').textContent = (Q * 1000).toFixed(2) + ' L/s';
    host.querySelector('#dv').textContent = (d * 1000).toFixed(0) + ' mm';
    host.querySelector('#vro').innerHTML = `V₁ = ${V1.toFixed(2)} m/s<br>V<sub>throat</sub> = ${V2.toFixed(2)} m/s<br>head drop = ${(dh * 100).toFixed(1)} cm<br>(≈10 % is not recovered at 3)`;
  };
  q.oninput = ds.oninput = upd; upd();
}

FM.add({ lo: '4.1', short: 'Venturi meter', kind: 'Venturi lab', title: 'Play with a venturi, then measure a flow with one',
  goal: 'Apply Bernoulli and continuity to common flow-measurement devices.',
  build() {
    const D1 = FM.pick([80, 100, 150]), beta = FM.pick([0.4, 0.5, 0.6]), D2 = D1 * beta;
    const hm = FM.rand(60, 400, 5);
    const dp = (13550 - 1000) * 9.81 * hm / 1000;
    const A2 = Math.PI * (D2 / 1000) ** 2 / 4;
    const V2 = Math.sqrt(2 * dp / (1000 * (1 - beta ** 4))), Q = A2 * V2;
    return {
      intro: 'First explore: increase Q and shrink the throat. Notice that the throat piezometer drops (the velocity rises, so the pressure falls) and that the pressure only partly recovers downstream.',
      parts: [
        { type: 'sim', mount: venturiSim },
        { type: 'choice', q: 'If the flow rate through a venturi doubles, the pressure difference between inlet and throat…', opts: ['doubles', 'increases about 4 times', 'increases about √2 times', 'does not change'], ans: 1, why: 'Δp ∝ V² ∝ Q², so the meter is a square-root device: Q ∝ √Δp.' },
        { type: 'num', q: `<b>Now measure:</b> a horizontal water venturi has an inlet of <b>${D1} mm</b> and a throat of <b>${FM.sig(D2, 3)} mm</b>. A mercury manometer across it reads <b>${hm} mm</b>. Treat it as ideal (C<sub>d</sub> = 1).`, fields: [
          { label: 'Pressure difference p₁ − p₂', unit: 'kPa', ans: dp / 1000 },
          { label: 'Throat velocity V₂', unit: 'm/s', ans: V2 },
          { label: 'Flow rate Q', unit: 'L/s', ans: Q * 1000 }] }],
      solution: `Manometer: Δp = (ρ<sub>Hg</sub> − ρ)gh = (13 550 − 1000) × 9.81 × ${hm / 1000} = <b>${FM.sig(dp / 1000, 4)} kPa</b>.<br>
        Bernoulli plus continuity (V₁ = V₂β², with β = d/D = ${beta}): V₂ = √[2Δp / (ρ(1 − β⁴))] = √[2 × ${FM.sig(dp, 4)} / (1000 × ${FM.sig(1 - beta ** 4, 4)})] = <b>${FM.sig(V2, 4)} m/s</b>.<br>
        Q = A₂V₂ = ${FM.sig(A2, 4)} × ${FM.sig(V2, 4)} = <b>${FM.sig(Q * 1000, 4)} L/s</b>.`
    };
  } });

FM.add({ lo: '4.2', short: 'Static / dynamic / stagnation', kind: 'Pitot challenge', title: 'Three pressures and a pitot-static tube on a drone',
  goal: 'Distinguish static, dynamic and stagnation pressure.',
  build() {
    const hw = FM.rand(8, 60, 1); // mm water
    const rhoA = FM.pick([1.20, 1.16, 1.10]);
    const dp = 1000 * 9.81 * hw / 1000, V = Math.sqrt(2 * dp / rhoA);
    return {
      intro: 'A pitot-static tube points into the flow. The nose hole faces the flow head-on; the side holes are flush with the tube wall.' +
        FM.svg(380, 120, `<path d="M40 60 H300 Q320 60 320 50 V20" fill="none" stroke="#456" stroke-width="10" stroke-linecap="round"/>
        <circle cx="40" cy="60" r="3" fill="#b3261e"/><text x="18" y="88" font-size="12" fill="#b3261e">nose hole</text>
        <circle cx="140" cy="55" r="3" fill="#2f6db5"/><circle cx="140" cy="65" r="3" fill="#2f6db5"/><text x="120" y="92" font-size="12" fill="#2f6db5">side holes</text>
        <text x="4" y="30" font-size="12">wind →</text>`, 'pitot-static tube'),
      parts: [
        { type: 'sort', q: 'Match each description to the right pressure.', bins: ['Static p', 'Dynamic ρV²/2', 'Stagnation p₀'], items: [
          ['Measured by the side (wall) holes', 0], ['Measured by the nose hole facing the flow', 2], ['The difference between the nose and side readings', 1],
          ['The pressure a fluid particle “feels” as it moves along with the flow', 0], ['Pressure when the flow is brought isentropically to rest', 2], ['Zero when the fluid is not moving', 1]] },
        { type: 'num', q: `A drone's pitot-static tube is connected to a water manometer that reads <b>${hw} mm</b>. The air density is <b>${rhoA} kg/m³</b>.`, fields: [
          { label: 'Dynamic pressure', unit: 'Pa', ans: dp }, { label: 'Airspeed V', unit: 'm/s', ans: V }] },
        { type: 'choice', q: 'If the drone climbs to where the air is less dense and the manometer reading is unchanged, the true airspeed is…', opts: ['higher', 'lower', 'the same'], ans: 0, why: 'V = √(2Δp/ρ): the same Δp with a smaller ρ means a higher velocity.' }],
      solution: `Stagnation = static + dynamic: p₀ = p + ½ρV². The nose senses p₀, the side holes sense p, and the manometer shows the difference, ½ρV².<br>
        ½ρV² = ρ<sub>w</sub>gh = 1000 × 9.81 × ${hw / 1000} = <b>${FM.sig(dp, 4)} Pa</b>.<br>V = √(2 × ${FM.sig(dp, 4)} / ${rhoA}) = <b>${FM.sig(V, 4)} m/s</b> (${FM.sig(V * 3.6, 3)} km/h).`
    };
  } });

FM.add({ lo: '4.3', short: 'Rotameter', kind: 'Explain the float', title: 'Why does a rotameter float settle where it does?',
  goal: 'Explain how a rotameter works.', random: false,
  build() { return {
    intro: FM.svg(200, 220, `<path d="M80 200 L60 20 H140 L120 200 Z" fill="#eef6fd" stroke="#456" stroke-width="2"/><path d="M88 120 H112 L105 140 H95 Z" fill="#E87722"/>
      <text x="150" y="40" font-size="11">wide top</text><text x="130" y="200" font-size="11">narrow bottom</text><text x="70" y="215" font-size="11">flow ↑</text>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<line x1="${62 + i * 2.7}" x2="${72 + i * 2.7}" y1="${30 + i * 25}" y2="${30 + i * 25}" stroke="#456"/>`).join('')}`, 'rotameter') +
      'A rotameter is a <b>tapered</b> vertical tube with a float inside. Fluid flows upward through the annular gap between the float and the wall.',
    parts: [
      { type: 'choice', q: 'Which forces act on the float when it hovers steadily?', opts: ['Its weight, downward', 'Buoyancy, upward', 'Drag from the fluid flowing past it, upward', 'A magnetic spring force', 'Centrifugal force'], ans: [0, 1, 2] },
      { type: 'order', q: 'The flow rate is suddenly increased. Put the chain of events in order.', steps: [
        'The flow through the annular gap rises, so the drag on the float rises',
        'Drag + buoyancy now exceed the weight, so the float accelerates upward',
        'Higher up, the tube is wider, so the annular gap area increases',
        'The velocity in the gap falls back, and so does the drag',
        'Forces balance again at a new, higher float position, which is read on the scale'] },
      { type: 'choice', q: 'Compared with an orifice meter, what is special about the pressure drop across a rotameter float?', opts: ['It is roughly constant, whatever the flow rate', 'It grows with Q²', 'It is zero', 'It grows linearly with Q'], ans: 0,
        why: 'At equilibrium, Δp × A<sub>float</sub> ≈ weight − buoyancy, which does not depend on Q. The <i>area</i> changes with flow instead of the pressure drop (a variable-area meter).' }],
    solution: 'Force balance on the float: W = F<sub>B</sub> + F<sub>D</sub>. More flow increases the drag; the float rises into a wider part of the tube, the gap velocity falls, and the drag returns to W − F<sub>B</sub> at a higher reading. Because the float weight is fixed, the pressure drop across it is roughly constant. A rotameter is a <b>variable-area, constant-Δp</b> meter, read directly by eye, and it must be vertical and calibrated for the fluid’s density and viscosity.'
  }; } });

FM.add({ lo: '4.4', short: 'Diffuser vs sudden expansion', kind: 'Expansion showdown', title: 'Gradual diffuser vs sudden expansion: who recovers more pressure?',
  goal: 'Compare gradual (diffuser) and sudden expansions.',
  build() {
    const D1 = FM.pick([50, 75, 100]), r = FM.pick([1.5, 2, 2.5]), D2 = D1 * r, V1 = FM.rand(2, 6, 0.1);
    const ar = 1 / (r * r), V2 = V1 * ar, rho = 1000;
    const ideal = rho / 2 * (V1 * V1 - V2 * V2) / 1000;
    const sudden = rho * V2 * (V1 - V2) / 1000;
    const hl = (V1 - V2) ** 2 / (2 * 9.81);
    return {
      intro: `Water at <b>${V1} m/s</b> in a <b>${D1} mm</b> pipe enters a <b>${D2} mm</b> pipe. Compare an ideal (lossless) diffuser with a sudden expansion.` +
        FM.svg(400, 120, `<path d="M10 40 H90 L170 15 H190 V105 H170 L90 80 H10 Z" fill="#cfe6fb" stroke="#456"/><text x="100" y="114" font-size="11">gradual diffuser</text>
          <path d="M220 40 H300 V15 H390 V105 H300 V80 H220 Z" fill="#cfe6fb" stroke="#456"/><path d="M305 30 q10 10 0 20 M305 90 q10 -10 0 -20" fill="none" stroke="#b3261e"/><text x="300" y="114" font-size="11">sudden expansion (eddies)</text>`, 'expansions'),
      parts: [
        { type: 'num', fields: [
          { label: 'Downstream velocity V₂', unit: 'm/s', ans: V2 },
          { label: 'Ideal pressure rise (Bernoulli)', unit: 'kPa', ans: ideal },
          { label: 'Pressure rise across the sudden expansion, ρV₂(V₁ − V₂)', unit: 'kPa', ans: sudden },
          { label: 'Sudden-expansion head loss (V₁ − V₂)²/2g', unit: 'm', ans: hl }] },
        { type: 'choice', q: 'Which statement is correct?', opts: [
          'A gradual diffuser (small total angle, around 7–15°) recovers most of the ideal pressure rise; a sudden expansion loses much of it in eddies',
          'The sudden expansion recovers more pressure because the flow slows down faster',
          'Both recover the same pressure, because continuity sets V₂',
          'A diffuser causes a pressure drop'], ans: 0 }],
      solution: `V₂ = V₁(D₁/D₂)² = ${V1} × ${FM.sig(ar, 3)} = <b>${FM.sig(V2, 4)} m/s</b>.<br>
        Ideal: Δp = ½ρ(V₁² − V₂²) = <b>${FM.sig(ideal, 4)} kPa</b>.<br>
        Sudden expansion (momentum balance): Δp = ρV₂(V₁ − V₂) = <b>${FM.sig(sudden, 4)} kPa</b>, only ${FM.sig(100 * sudden / ideal, 3)} % of the ideal.<br>
        The missing energy is the head loss h<sub>L</sub> = (V₁ − V₂)²/2g = <b>${FM.sig(hl, 4)} m</b>, i.e. K = (1 − A₁/A₂)² = ${FM.sig((1 - ar) ** 2, 3)} based on V₁. A gentle diffuser avoids separation and recovers most of the pressure.`
    };
  } });

FM.add({ lo: '4.5', short: 'Discharge coefficient', kind: 'Bucket & stopwatch', title: 'Calibrate an orifice meter with a bucket and a stopwatch',
  goal: 'Distinguish theoretical from actual flow rate using a discharge coefficient.',
  build() {
    const D = 0.05, d = FM.pick([0.02, 0.025, 0.03]), beta = d / D, Cd = FM.rand(0.6, 0.64, 0.005);
    const hw = FM.rand(0.15, 0.8, 0.01); // m water (inverted air-over-water or water manometer as head)
    const dp = 1000 * 9.81 * hw;
    const Qth = Math.PI * d * d / 4 * Math.sqrt(2 * dp / (1000 * (1 - beta ** 4)));
    const Qact = Cd * Qth;
    const Vol = FM.pick([10, 15, 20]);
    const t = +(Vol / 1000 / Qact).toFixed(1);
    const QactR = Vol / 1000 / t, CdR = QactR / Qth;
    const hw2 = +(hw * FM.rand(1.6, 2.6)).toFixed(2);
    const Q2 = CdR * Qth * Math.sqrt(hw2 / hw);
    return {
      intro: `In the lab, a <b>${d * 1000} mm</b> orifice plate sits in a <b>50 mm</b> water pipe. The piezometers across it differ by <b>${hw} m</b> of water. You collect <b>${Vol} L</b> in the weighing tank in <b>${t} s</b>.`,
      parts: [
        { type: 'num', fields: [
          { label: 'Theoretical flow Q<sub>th</sub>', unit: 'L/s', ans: Qth * 1000 },
          { label: 'Actual flow Q<sub>act</sub>', unit: 'L/s', ans: QactR * 1000 },
          { label: 'Discharge coefficient C<sub>d</sub>', unit: '–', ans: CdR }] },
        { type: 'choice', q: 'Why is C<sub>d</sub> less than 1 for an orifice?', opts: ['The jet contracts (vena contracta) and there is friction, so the real flow is below the ideal Bernoulli value', 'The fluid is compressible', 'The manometer reads too high', 'Bernoulli overestimates the pressure drop'], ans: 0 },
        { type: 'num', q: `Later the piezometer difference is <b>${hw2} m</b>. Use your C<sub>d</sub> to predict the actual flow.`, fields: [{ label: 'Predicted Q<sub>act</sub>', unit: 'L/s', ans: Q2 * 1000 }] }],
      solution: `Q<sub>th</sub> = A<sub>o</sub>√[2gΔh / (1 − β⁴)] with β = ${beta}: = ${FM.sig(Math.PI * d * d / 4, 4)} × √(2 × 9.81 × ${hw} / ${FM.sig(1 - beta ** 4, 4)}) = <b>${FM.sig(Qth * 1000, 4)} L/s</b>.<br>
        Q<sub>act</sub> = V/t = ${Vol} L / ${t} s = <b>${FM.sig(QactR * 1000, 4)} L/s</b>.<br>C<sub>d</sub> = Q<sub>act</sub>/Q<sub>th</sub> = <b>${FM.sig(CdR, 3)}</b> (typical sharp-edged orifices give 0.6–0.65).<br>
        Since Q ∝ √Δh: Q₂ = ${FM.sig(QactR * 1000, 4)} × √(${hw2}/${hw}) = <b>${FM.sig(Q2 * 1000, 4)} L/s</b>.`
    };
  } });
