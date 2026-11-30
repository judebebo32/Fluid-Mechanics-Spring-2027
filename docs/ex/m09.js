FM.module(9, { title: 'Applications of Momentum', intro: 'Size the support for a jet-washing plate, fly a rocket through the atmosphere, find out where the energy goes in a sudden expansion, and design an eductor.' });

FM.add({ lo: '9.1', short: 'Supports & anchors', kind: 'Support sizing', title: 'Size the support for a jet-cleaning plate and an elbow anchor',
  goal: 'Size supports for jet impact on plates and anchor loads at elbows.',
  build() {
    const d = FM.pick([20, 25, 30, 40]), V = FM.rand(10, 30, 1), u = FM.rand(2, 8, 1), A = Math.PI * (d / 1000) ** 2 / 4;
    const Fs = 1000 * A * V * V, Fm = 1000 * A * (V - u) ** 2;
    const D = FM.pick([0.1, 0.15, 0.2]), Q = FM.rand(30, 90, 5) / 1000, p = FM.rand(100, 400, 25), Ae = Math.PI * D * D / 4, Ve = Q / Ae, m = 1000 * Q;
    const Rx = -(p * 1000 * Ae + m * Ve), Ry = p * 1000 * Ae + m * Ve; // 90° elbow: in +x, out +y, same p
    const Fanc = Math.hypot(Rx, Ry);
    return {
      intro: `<b>A.</b> A <b>${d} mm</b> water jet at <b>${V} m/s</b> hits a flat plate square-on. The water leaves along the plate face.<br>
        <b>B.</b> A horizontal 90° elbow (D = <b>${D * 1000} mm</b>) carries <b>${Q * 1000} L/s</b>. Take the pressure as <b>${p} kPa(g)</b> at both ends (neglect losses).`,
      parts: [
        { type: 'num', q: 'Plate support', fields: [
          { label: 'Force when the plate is held stationary', unit: 'N', ans: Fs },
          { label: `Force when the plate moves away from the jet at ${u} m/s`, unit: 'N', ans: Fm }] },
        { type: 'choice', q: 'For the moving plate, why is the force ρA(V − u)² rather than ρAV(V − u)?', opts: ['The mass flow that reaches the plate is ρA(V − u), because the plate keeps running away', 'Friction on the plate', 'The jet slows down in the air', 'A typo: they are equal'], ans: 0 },
        { type: 'num', q: 'Elbow anchor', fields: [
          { label: 'Magnitude of the anchor force', unit: 'N', ans: Fanc },
          { label: 'Share of the anchor force due to pressure (%)', unit: '%', ans: 100 * p * 1000 * Ae / (p * 1000 * Ae + m * Ve), tol: 0.01 }] },
        { type: 'choice', q: 'The anchor force on a 90° elbow points…', opts: ['Outward, along the bisector (away from the inside of the bend)', 'Inward, toward the centre of curvature', 'Along the inlet flow only', 'Vertically'], ans: 0, why: 'The fluid pushes the elbow out and back: (+p₁A + ṁV) along the inlet direction and (+p₂A + ṁV) opposite to the outlet direction.' }],
      solution: `<b>A.</b> A = ${FM.sig(A, 4)} m². Stationary: F = ρAV² = <b>${FM.sig(Fs, 4)} N</b>. Moving: in the plate frame the jet arrives at (V − u), so F = ρA(V − u)² = <b>${FM.sig(Fm, 4)} N</b>.<br>
        <b>B.</b> V = ${FM.sig(Ve, 4)} m/s, ṁ = ${FM.sig(m, 4)} kg/s, pA = ${FM.sig(p * 1000 * Ae, 4)} N. Each component of the force on the elbow is pA + ṁV = ${FM.sig(-Rx, 4)} N, so |F| = √2 × that = <b>${FM.sig(Fanc, 4)} N</b>. Pressure accounts for ${FM.sig(100 * p * 1000 * Ae / (-Rx), 3)}% of it.`
    };
  } });

FM.add({ lo: '9.2', short: 'Rocket & jet thrust', kind: 'Altitude flight sim', title: 'Fly the rocket: thrust versus altitude',
  goal: 'Calculate rocket and jet thrust including the exit-pressure term.',
  build() {
    const md = FM.rand(20, 80, 5), Ve = FM.rand(2000, 3000, 100), De = FM.pick([0.4, 0.5, 0.6]), pe = FM.rand(40, 90, 5), Ae = Math.PI * De * De / 4;
    const alts = [[0, 101.3], [5, 54.0], [10, 26.4], [20, 5.5], [40, 0.3]];
    const [zA, pA] = FM.pick(alts.slice(1, 4));
    const T0 = md * Ve + (pe - 101.3) * 1000 * Ae, Tz = md * Ve + (pe - pA) * 1000 * Ae;
    return {
      intro: `A rocket engine exhausts <b>${md} kg/s</b> at <b>${Ve} m/s</b> through a <b>${De} m</b> nozzle exit. The exit pressure is <b>${pe} kPa (abs)</b>. Drag the altitude slider to watch the pressure term change.`,
      parts: [
        { type: 'sim', mount(host) {
          host.innerHTML = `<div class="sim"><div id="rk"></div><div class="ctrl"><label>Altitude <span class="val" id="zv"></span><input type="range" id="zs" min="0" max="4" step="1" value="0"></label><div class="readout" id="rro"></div></div></div>`;
          const upd = () => {
            const i = +host.querySelector('#zs').value, [z, pa] = alts[i], T = md * Ve + (pe - pa) * 1000 * Ae, pt = (pe - pa) * 1000 * Ae;
            const plume = pe > pa ? 18 + (pe - pa) / 4 : 18 - (pa - pe) / 8;
            host.querySelector('#rk').innerHTML = FM.svg(260, 240, `<rect width="260" height="240" fill="hsl(215,60%,${Math.max(8, 85 - z * 2)}%)"/>
              <path d="M130 20 L150 60 V140 H110 V60 Z" fill="#eee" stroke="#456"/><path d="M118 140 L112 156 H148 L142 140 Z" fill="#456"/>
              <path d="M112 156 L${130 - plume} 230 H${130 + plume} L148 156 Z" fill="#E87722" opacity=".8"/>
              <text x="8" y="20" font-size="12" fill="${z > 10 ? '#fff' : '#000'}">${z} km · p<tspan font-size="9">atm</tspan> = ${pa} kPa</text>`, 'rocket');
            host.querySelector('#zv').textContent = z + ' km';
            host.querySelector('#rro').innerHTML = `ṁV<sub>e</sub> = ${(md * Ve / 1000).toFixed(1)} kN<br>(p<sub>e</sub> − p<sub>atm</sub>)A<sub>e</sub> = ${(pt / 1000).toFixed(1)} kN<br><b>Thrust = ${(T / 1000).toFixed(1)} kN</b><br>${pe > pa ? 'Under-expanded: the plume flares out' : 'Over-expanded: the plume is pinched'}`;
          };
          host.querySelector('#zs').oninput = upd; upd();
        } },
        { type: 'num', fields: [
          { label: 'Thrust at sea level (101.3 kPa)', unit: 'kN', ans: T0 / 1000 },
          { label: `Thrust at ${zA} km (p<sub>atm</sub> = ${pA} kPa)`, unit: 'kN', ans: Tz / 1000 }] },
        { type: 'choice', q: 'A nozzle designed so that p<sub>e</sub> = p<sub>atm</sub> at cruise altitude is called…', opts: ['Perfectly (optimally) expanded', 'Choked', 'Over-expanded', 'Subsonic'], ans: 0 },
        { type: 'choice', q: 'A turbojet takes in air at the flight speed V₀. Its thrust (ignoring fuel mass and the pressure term) is…', opts: ['ṁ(V<sub>e</sub> − V₀)', 'ṁV<sub>e</sub>', 'ṁ(V<sub>e</sub> + V₀)', 'ṁV₀'], ans: 0, why: 'Unlike a rocket, a jet engine must accelerate incoming air, which arrives carrying momentum ṁV₀.' }],
      solution: `Thrust = ṁV<sub>e</sub> + (p<sub>e</sub> − p<sub>atm</sub>)A<sub>e</sub>, with A<sub>e</sub> = ${FM.sig(Ae, 4)} m² and ṁV<sub>e</sub> = ${FM.sig(md * Ve / 1000, 4)} kN.<br>
        Sea level: (${pe} − 101.3) kPa × A<sub>e</sub> = ${FM.sig((pe - 101.3) * Ae, 4)} kN ⇒ T = <b>${FM.sig(T0 / 1000, 4)} kN</b>.<br>
        ${zA} km: (${pe} − ${pA}) kPa × A<sub>e</sub> = ${FM.sig((pe - pA) * Ae, 4)} kN ⇒ T = <b>${FM.sig(Tz / 1000, 4)} kN</b>. Thrust rises with altitude as the back-pressure falls. Use absolute pressures, or gauge pressures consistently.`
    };
  } });

FM.add({ lo: '9.3', short: 'Sudden expansion', kind: 'Three-balance puzzle', title: 'Where does the energy go in a sudden expansion?',
  goal: 'Combine momentum, continuity and energy for a sudden expansion.',
  build() {
    const D1 = FM.pick([50, 75, 100]), ratio = FM.pick([1.5, 2, 2.5, 3]), D2 = D1 * ratio, V1 = FM.rand(2, 8, 0.5), V2 = V1 / ratio ** 2;
    const dp = 1000 * V2 * (V1 - V2) / 1000, hL = (V1 - V2) ** 2 / (2 * 9.81), dpB = 1000 * (V1 * V1 - V2 * V2) / 2 / 1000, K = (1 - 1 / ratio ** 2) ** 2;
    return {
      intro: `Water at <b>${V1} m/s</b> in a <b>${D1} mm</b> pipe enters a <b>${FM.sig(D2, 3)} mm</b> pipe through an abrupt step. Assume the pressure on the step face equals p₁, and neglect wall friction over the short CV.` +
        FM.svg(360, 120, `<path d="M10 40 H140 V15 H350 M10 80 H140 V105 H350" fill="none" stroke="#456" stroke-width="3"/><path d="M150 40 q20 -20 40 0 M150 80 q20 20 40 0" fill="none" stroke="#2f6db5" stroke-dasharray="3 3"/>
          <rect x="120" y="10" width="200" height="100" fill="none" stroke="#E87722" stroke-dasharray="6 4"/><text x="20" y="64" font-size="12">1 → V₁</text><text x="280" y="64" font-size="12">2 → V₂</text><text x="170" y="64" font-size="10" fill="#2f6db5">eddies</text>`, 'sudden expansion'),
      parts: [
        { type: 'order', q: 'Order the derivation.', steps: [
          'Continuity: V₂ = V₁(A₁/A₂)',
          'Momentum on the CV: p₁A₂ − p₂A₂ = ṁ(V₂ − V₁) ⇒ p₂ − p₁ = ρV₂(V₁ − V₂)',
          'Energy: p₁/ρg + V₁²/2g = p₂/ρg + V₂²/2g + h<sub>L</sub>',
          'Substitute: h<sub>L</sub> = (V₁ − V₂)²/2g = K V₁²/2g with K = (1 − A₁/A₂)²'] },
        { type: 'num', fields: [
          { label: 'V₂', unit: 'm/s', ans: V2 },
          { label: 'Pressure rise p₂ − p₁ (momentum)', unit: 'kPa', ans: dp },
          { label: 'Ideal (Bernoulli) pressure rise', unit: 'kPa', ans: dpB },
          { label: 'Head loss h<sub>L</sub>', unit: 'm', ans: hL },
          { label: 'Loss coefficient K (based on V₁)', unit: '', ans: K }] },
        { type: 'choice', q: 'As A₂ → ∞ (a pipe discharging into a large tank), K →…', opts: ['1, so all the kinetic energy is lost', '0', '0.5', '∞'], ans: 0, why: 'That is why the exit-loss coefficient is K = 1.' }],
      solution: `V₂ = ${V1}/${ratio}² = <b>${FM.sig(V2, 4)} m/s</b>. Momentum: p₂ − p₁ = ρV₂(V₁ − V₂) = <b>${FM.sig(dp, 4)} kPa</b>. Bernoulli would predict ρ(V₁² − V₂²)/2 = ${FM.sig(dpB, 4)} kPa.<br>
        The shortfall is the loss: h<sub>L</sub> = (V₁ − V₂)²/2g = <b>${FM.sig(hL, 4)} m</b> (= ${FM.sig(dpB - dp, 4)} kPa ÷ ρg). K = (1 − 1/${ratio}²)² = <b>${FM.sig(K, 3)}</b>. The energy goes into eddies that dissipate as heat, and a gradual diffuser recovers most of it.`
    };
  } });

FM.add({ lo: '9.4', short: 'Eductors & mixing', kind: 'Eductor designer', title: 'Design an eductor (jet pump)',
  goal: 'Analyse eductors and mixing junctions with an axial momentum balance.',
  build() {
    const D = FM.pick([0.05, 0.075, 0.1]), A = Math.PI * D * D / 4, fj = FM.pick([0.1, 0.15, 0.2]), Aj = fj * A, As = A - Aj;
    const Vj = FM.rand(15, 30, 1), Vs = FM.rand(1, 3, 0.5), mj = 1000 * Vj * Aj, ms = 1000 * Vs * As, Vd = (Vj * Aj + Vs * As) / A;
    const dp = (mj * Vj + ms * Vs - (mj + ms) * Vd) / A / 1000;
    return {
      intro: `In a constant-area eductor of diameter <b>${D * 1000} mm</b>, a water jet of area <b>${fj * 100}%</b> of the pipe at <b>${Vj} m/s</b> drags secondary water entering through the surrounding annulus at <b>${Vs} m/s</b>. At the inlet plane both streams share one pressure p₁; downstream they are fully mixed at p₂. Neglect wall friction.` +
        FM.svg(380, 110, `<path d="M10 20 H370 M10 90 H370" stroke="#456" stroke-width="3"/><rect x="10" y="48" width="90" height="14" fill="#2f6db5"/><path d="M100 48 L240 20 M100 62 L240 90" stroke="#2f6db5" stroke-dasharray="4 3"/>
          <text x="15" y="40" font-size="11">secondary → V<tspan font-size="9">s</tspan></text><text x="15" y="80" font-size="11">jet → V<tspan font-size="9">j</tspan></text><text x="270" y="60" font-size="11">mixed → V<tspan font-size="9">d</tspan></text>`, 'eductor'),
      parts: [
        { type: 'num', fields: [
          { label: 'Primary mass flow ṁ<sub>j</sub>', unit: 'kg/s', ans: mj },
          { label: 'Secondary mass flow ṁ<sub>s</sub>', unit: 'kg/s', ans: ms },
          { label: 'Mixed velocity V<sub>d</sub>', unit: 'm/s', ans: Vd },
          { label: 'Pressure rise p₂ − p₁', unit: 'kPa', ans: dp }] },
        { type: 'choice', q: 'Where does the pressure rise come from?', opts: ['The fast jet gives momentum to the slow stream; the mixed flow carries less momentum flux, and the difference appears as pressure', 'The pump motor', 'Gravity', 'Heat released on mixing'], ans: 0 },
        { type: 'choice', q: 'Which uses are typical for an eductor? (Select all.)', opts: ['Drawing vacuum on a vessel with steam or water as the motive fluid', 'Blending chemicals into a water line without a moving pump', 'Generating electricity', 'Lifting sludge or slurry'], ans: [0, 1, 3] }],
      solution: `A = ${FM.sig(A, 4)} m², A<sub>j</sub> = ${FM.sig(Aj, 4)} m², A<sub>s</sub> = ${FM.sig(As, 4)} m².<br>
        ṁ<sub>j</sub> = ρV<sub>j</sub>A<sub>j</sub> = <b>${FM.sig(mj, 4)} kg/s</b>, ṁ<sub>s</sub> = <b>${FM.sig(ms, 4)} kg/s</b>; continuity gives V<sub>d</sub> = (ṁ<sub>j</sub> + ṁ<sub>s</sub>)/ρA = <b>${FM.sig(Vd, 4)} m/s</b>.<br>
        Axial momentum: p₁A + ṁ<sub>j</sub>V<sub>j</sub> + ṁ<sub>s</sub>V<sub>s</sub> = p₂A + (ṁ<sub>j</sub> + ṁ<sub>s</sub>)V<sub>d</sub> ⇒ p₂ − p₁ = <b>${FM.sig(dp, 4)} kPa</b>.`
    };
  } });
