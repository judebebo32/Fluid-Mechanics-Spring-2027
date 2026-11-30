FM.module(8, { title: 'Momentum Balances', intro: 'Feel a jet push on a force plate, draw control volumes like a pro, write an elbow balance component by component, and size the anchors on a reducer and a splitter.' });

FM.add({ lo: '8.1', short: 'Newton II for fluids', kind: 'Force-plate simulator', title: 'Push a force plate with a water jet',
  goal: "Apply Newton's second law to a flowing fluid.",
  build() {
    const d = FM.pick([10, 15, 20, 25]), V = FM.rand(5, 20, 0.5), A = Math.PI * (d / 1000) ** 2 / 4, m = 1000 * V * A, F = m * V;
    return {
      intro: 'A horizontal water jet strikes a flat plate held at right angles to it; the water leaves along the plate face. Explore how the force depends on the jet speed and size.',
      parts: [
        { type: 'sim', mount(host) {
          host.innerHTML = `<div class="sim"><div id="jf"></div><div class="ctrl"><label>Jet velocity <span class="val" id="jv"></span><input type="range" id="js" min="2" max="30" value="10"></label>
            <label>Nozzle diameter <span class="val" id="dv"></span><input type="range" id="ds" min="5" max="40" value="20"></label><div class="readout" id="jro"></div></div></div>`;
          const upd = () => {
            const v = +host.querySelector('#js').value, dd = +host.querySelector('#ds').value / 1000, mm = 1000 * v * Math.PI * dd * dd / 4, FF = mm * v;
            const w = Math.max(2, dd * 300);
            host.querySelector('#jf').innerHTML = FM.svg(420, 200, `<rect x="10" y="${100 - w / 2 - 6}" width="70" height="${w + 12}" fill="#9aa5b1"/><rect x="80" y="${100 - w / 2}" width="220" height="${w}" fill="#2f6db5" opacity=".75"/>
              <rect x="300" y="20" width="12" height="160" fill="#456"/><path d="M300 ${100 - w / 2} Q290 60 296 20 M300 ${100 + w / 2} Q290 140 296 180" stroke="#2f6db5" stroke-width="${Math.max(1, w / 2)}" fill="none" opacity=".7"/>
              <path d="M318 100 H${318 + Math.min(90, FF / 12)}" stroke="#b3261e" stroke-width="5" marker-end="url(#fa)"/><text x="322" y="80" font-size="12" fill="#b3261e">F on plate</text>
              <defs><marker id="fa" markerWidth="6" markerHeight="6" refX="0" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#b3261e"/></marker></defs>`, 'jet on plate');
            host.querySelector('#jv').textContent = v + ' m/s'; host.querySelector('#dv').textContent = (dd * 1000).toFixed(0) + ' mm';
            host.querySelector('#jro').innerHTML = `ṁ = ${mm.toFixed(2)} kg/s<br>F = ṁV = ${FF.toFixed(1)} N`;
          };
          host.querySelector('#js').oninput = host.querySelector('#ds').oninput = upd; upd();
        } },
        { type: 'choice', q: 'Doubling the jet velocity (same nozzle) multiplies the force by…', opts: ['2', '4', '8', '√2'], ans: 1, why: 'F = ṁV = ρAV², and both ṁ and V double.' },
        { type: 'num', q: `A <b>${d} mm</b> water jet at <b>${V} m/s</b> hits the plate.`, fields: [{ label: 'Mass flow ṁ', unit: 'kg/s', ans: m }, { label: 'Force on the plate', unit: 'N', ans: F }] },
        { type: 'choice', q: 'If the incoming stream were fully developed <b>laminar</b> pipe flow rather than a uniform jet, the momentum flux would be…', opts: ['β·ṁV with β = 4/3, so larger than ṁV', 'exactly ṁV', 'β·ṁV with β = 1/2', 'zero, because the flow is laminar'], ans: 0, why: 'The parabolic profile carries more momentum than a flat profile with the same mean velocity: β = 4/3 for laminar pipe flow.' }],
      solution: `Newton's second law for a control volume in steady flow: ΣF = Σ<sub>out</sub>ṁV − Σ<sub>in</sub>ṁV. In the jet direction, the water leaves sideways (zero x-velocity), so F<sub>on fluid</sub> = 0 − ṁV, and the plate feels <b>F = ṁV</b>.<br>
        ṁ = ρVA = 1000 × ${V} × ${FM.sig(A, 4)} = <b>${FM.sig(m, 4)} kg/s</b>; F = ${FM.sig(m, 4)} × ${V} = <b>${FM.sig(F, 4)} N</b>. The free jet is at atmospheric pressure, so there are no pressure terms in gauge.`
    };
  } });

FM.add({ lo: '8.2', short: 'Control volume & forces', kind: 'CV builder', title: 'Draw the control volume and list every external force',
  goal: 'Choose a control volume and identify all external forces on it.', random: false,
  build() { return {
    intro: 'A horizontal 90° reducing elbow is bolted into a water line. Inlet 1 points east; outlet 2 points north. The line is pressurised (gauge pressures p₁, p₂ > 0), and the outside is at atmospheric pressure.' +
      FM.svg(300, 230, `<path d="M20 160 H150 Q200 160 200 110 V20" fill="none" stroke="#456" stroke-width="34"/><path d="M20 160 H150 Q200 160 200 110 V20" fill="none" stroke="#cfe6fb" stroke-width="28"/>
        <rect x="40" y="135" width="190" height="60" fill="none" stroke="#E87722" stroke-width="2" stroke-dasharray="6 4"/><rect x="170" y="10" width="60" height="185" fill="none" stroke="#E87722" stroke-width="2" stroke-dasharray="6 4"/>
        <text x="10" y="150" font-size="12">1 →</text><text x="210" y="16" font-size="12">↑ 2</text><text x="240" y="120" font-size="11" fill="#E87722">CV (dashed)</text>`, 'elbow control volume'),
    parts: [
      { type: 'choice', q: 'Which forces act <b>on the fluid</b> in the control volume (in the horizontal plane)? Use gauge pressure.', opts: ['p₁A₁ at the inlet, pushing into the CV (east)', 'p₂A₂ at the outlet, pushing into the CV (south)', 'The force of the elbow walls on the fluid, R (unknown)', 'Atmospheric pressure on the outside of the elbow', 'The momentum flux ṁV₂ (this is a force)', 'Gravity, in the east–west direction'], ans: [0, 1, 2],
        why: 'Pressure always pushes <i>into</i> the CV. Atmospheric pressure cancels when you use gauge pressure. ṁV terms are momentum fluxes, not forces. Weight acts vertically, out of this plane.' },
      { type: 'order', q: 'Put the momentum-balance procedure in order.', steps: [
        'Draw the CV so that it cuts the inlets and outlets at right angles to the flow',
        'Mark the inlet and outlet velocities and set up x–y axes',
        'List every external force on the fluid: pressures (into the CV), weight, and the unknown wall force R',
        'Write ΣF = Σṁ V<sub>out</sub> − Σṁ V<sub>in</sub> separately for x and y',
        'Solve for R<sub>x</sub> and R<sub>y</sub> (the force of the wall on the fluid)',
        'Reverse the sign to get the force of the fluid on the elbow (what the anchor must resist)'] }],
    solution: 'On the fluid: p₁A₁ (east, into the CV), p₂A₂ (south, into the CV, because the outlet faces north), and the wall force R = (R<sub>x</sub>, R<sub>y</sub>). The wall shear is part of R. Using gauge pressure removes the atmospheric pressure, which acts all round. Momentum fluxes go on the right-hand side of the balance, not in ΣF. Solve for R, then the fluid pushes on the elbow with −R.'
  }; } });

FM.add({ lo: '8.3', short: 'Balance by direction', kind: 'Component by component', title: 'Write the x and y balances for a bend',
  goal: 'Write and simplify the linear momentum balance in each direction.',
  build() {
    const th = FM.pick([45, 60, 90, 120, 135, 180]), D = FM.pick([0.1, 0.15]), Q = FM.rand(20, 60, 5) / 1000, p1 = FM.rand(100, 300, 10), dp = FM.rand(5, 20, 1);
    const p2 = p1 - dp, A = Math.PI * D * D / 4, V = Q / A, m = 1000 * Q, c = Math.cos(th * Math.PI / 180), s = Math.sin(th * Math.PI / 180);
    const Rx = m * (V * c - V) - p1 * 1000 * A + p2 * 1000 * A * c;
    const Ry = m * V * s + p2 * 1000 * A * s;
    return {
      intro: `A horizontal constant-diameter bend (D = <b>${D * 1000} mm</b>) turns <b>${Q * 1000} L/s</b> of water through <b>${th}°</b>. Inlet: flow in +x, p₁ = <b>${p1} kPa(g)</b>. Outlet: flow at ${th}° from +x (toward +y), p₂ = <b>${FM.sig(p2, 4)} kPa(g)</b>.`,
      parts: [
        { type: 'choice', q: 'Which is the correct x-momentum balance, with R<sub>x</sub> the force of the bend on the fluid?', opts: [
          'p₁A − p₂A cosθ + R<sub>x</sub> = ṁ(V cosθ − V)',
          'p₁A + p₂A cosθ + R<sub>x</sub> = ṁ(V − V cosθ)',
          'p₁A − p₂A + R<sub>x</sub> = 0, because the speed does not change',
          '−p₁A + p₂A cosθ + R<sub>x</sub> = ṁ(V cosθ + V)'], ans: 0 },
        { type: 'num', fields: [
          { label: 'Velocity V', unit: 'm/s', ans: V },
          { label: 'R<sub>x</sub> (force of the bend on the fluid)', unit: 'N', ans: Rx, abs: Math.max(5, Math.abs(Rx) * 0.02) },
          { label: 'R<sub>y</sub> (force of the bend on the fluid)', unit: 'N', ans: Ry, abs: Math.max(5, Math.abs(Ry) * 0.02) },
          { label: 'Magnitude of the force on the bend', unit: 'N', ans: Math.hypot(Rx, Ry) }] }],
      solution: `A = ${FM.sig(A, 4)} m², V = Q/A = <b>${FM.sig(V, 4)} m/s</b>, ṁ = ${FM.sig(m, 4)} kg/s, cos${th}° = ${FM.sig(c, 3)}, sin${th}° = ${FM.sig(s, 3)}.<br>
        x: p₁A − p₂A cosθ + R<sub>x</sub> = ṁ(V cosθ − V) ⇒ R<sub>x</sub> = ṁV(cosθ − 1) − p₁A + p₂A cosθ = <b>${FM.sig(Rx, 4)} N</b>.<br>
        y: −p₂A sinθ + R<sub>y</sub> = ṁV sinθ ⇒ R<sub>y</sub> = (ṁV + p₂A) sinθ = <b>${FM.sig(Ry, 4)} N</b>.<br>
        The fluid pushes on the bend with (−R<sub>x</sub>, −R<sub>y</sub>), of magnitude <b>${FM.sig(Math.hypot(Rx, Ry), 4)} N</b>. At pressures like these, the pressure terms dominate the momentum terms.`
    };
  } });

FM.add({ lo: '8.4', short: 'Reducers & splitters', kind: 'Anchor design', title: 'Size the anchors: a reducer and a jet splitter',
  goal: 'Calculate forces on plates, pipes, reducers, elbows and splitters.',
  build() {
    const D1 = FM.pick([0.15, 0.2]), D2 = FM.pick([0.075, 0.1]), Q = FM.rand(30, 80, 5) / 1000, p1 = FM.rand(150, 400, 10);
    const A1 = Math.PI * D1 * D1 / 4, A2 = Math.PI * D2 * D2 / 4, V1 = Q / A1, V2 = Q / A2, rho = 1000;
    const p2 = p1 - rho * (V2 * V2 - V1 * V1) / 2 / 1000; // Bernoulli, lossless
    const Rx = rho * Q * (V2 - V1) - p1 * 1000 * A1 + p2 * 1000 * A2; // force of reducer on fluid
    const Fx = -Rx; // force of fluid on reducer (+ downstream)
    const th = FM.pick([30, 45, 60]), dj = FM.pick([20, 25, 30]), Vj = FM.rand(8, 20, 1), mj = rho * Vj * Math.PI * (dj / 1000) ** 2 / 4;
    const Fs = mj * Vj * (1 - Math.cos(th * Math.PI / 180));
    return {
      intro: `<b>A. Reducer.</b> A horizontal reducer from <b>${D1 * 1000} mm</b> to <b>${D2 * 1000} mm</b> carries <b>${Q * 1000} L/s</b> of water. The inlet pressure is <b>${p1} kPa(g)</b>; find p₂ from Bernoulli (neglect losses).<br>
        <b>B. Splitter.</b> A horizontal <b>${dj} mm</b> water jet at <b>${Vj} m/s</b> hits a symmetric wedge that splits it into two equal streams, each deflected <b>${th}°</b> from the original direction at unchanged speed (free jets).`,
      parts: [
        { type: 'num', q: 'Reducer', fields: [
          { label: 'Outlet pressure p₂', unit: 'kPa(g)', ans: p2 },
          { label: 'Force of the water on the reducer (+ = downstream)', unit: 'N', ans: Fx }] },
        { type: 'num', q: 'Splitter', fields: [{ label: 'Horizontal force on the wedge (along the jet)', unit: 'N', ans: Fs }] },
        { type: 'choice', q: 'Why is there no net sideways force on the symmetric splitter?', opts: ['The two streams carry equal and opposite y-momentum', 'The jet is at atmospheric pressure', 'The wedge is smooth', 'Momentum is a scalar'], ans: 0 }],
      solution: `<b>A.</b> V₁ = ${FM.sig(V1, 4)} m/s, V₂ = ${FM.sig(V2, 4)} m/s; p₂ = p₁ − ρ(V₂² − V₁²)/2 = <b>${FM.sig(p2, 4)} kPa(g)</b>.<br>
        x-balance on the fluid: p₁A₁ − p₂A₂ + R<sub>x</sub> = ṁ(V₂ − V₁) ⇒ R<sub>x</sub> = ${FM.sig(Rx, 4)} N (on the fluid). The water pushes on the reducer with <b>${FM.sig(Fx, 4)} N</b> (downstream), which the anchor or flange bolts must resist.<br>
        <b>B.</b> ṁ = ρV<sub>j</sub>A<sub>j</sub> = ${FM.sig(mj, 4)} kg/s. x-balance: R<sub>x</sub> = Σṁ<sub>out</sub>V cosθ − ṁV = ṁV(cosθ − 1), so the wedge feels <b>ṁV(1 − cosθ) = ${FM.sig(Fs, 4)} N</b> along the jet. The y-components cancel by symmetry.`
    };
  } });
