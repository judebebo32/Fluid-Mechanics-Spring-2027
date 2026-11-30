FM.module(7, { title: 'Piping Systems, Minor Losses and Pumps', intro: 'Sort major from minor losses, avoid the reference-velocity trap, size a fountain pump, and find a pump’s operating point before it cavitates.' });

FM.add({ lo: '7.1', short: 'Major vs minor', kind: 'Sort it', title: 'Major or minor loss? Sort the culprits',
  goal: 'Distinguish major (wall-friction) and minor (fitting) losses.', random: false,
  build() { return {
    parts: [
      { type: 'sort', bins: ['Major loss (wall friction, f·L/D)', 'Minor loss (K·V²/2g)'], items: [
        ['300 m of straight steel pipe', 0], ['A 90° elbow', 1], ['A partly closed globe valve', 1], ['Fully developed flow along a long hose', 0],
        ['Sharp-edged entrance from a tank', 1], ['A pipe discharging into a reservoir', 1], ['Friction along a heat-exchanger tube bundle', 0], ['A sudden expansion', 1], ['A tee, flow through the branch', 1]] },
      { type: 'choice', q: 'A system has 4 m of pipe, three elbows, two valves and a filter. Is it safe to ignore the “minor” losses?', opts: ['No: in short systems the fitting losses can be larger than the straight-pipe friction', 'Yes, minor losses are always under 10 %', 'Yes, if the flow is turbulent', 'Only if the pipe is smooth'], ans: 0 }],
    solution: 'Major losses come from wall shear along straight, fully developed pipe: h<sub>f</sub> = f(L/D)V²/2g, which grows with length. Minor losses come from separation, mixing and turning at fittings, entrances, exits and area changes: h<sub>m</sub> = K·V²/2g. “Minor” is just a name; in compact plant piping they often dominate.'
  }; } });

FM.add({ lo: '7.2', short: 'Total loss, right V', kind: 'Reference-velocity trap', title: 'Two pipe sizes, one reducer: use the right velocity for each K',
  goal: 'Calculate total head loss with Darcy–Weisbach plus loss coefficients, using the right reference velocity.',
  build() {
    const D1 = 0.1, D2 = FM.pick([0.05, 0.065]), Q = FM.rand(8, 18, 0.5) / 1000;
    const L1 = FM.rand(20, 60, 5), L2 = FM.rand(10, 40, 5), f1 = 0.019, f2 = 0.021, nEl = FM.pick([2, 3, 4]);
    const A = d => Math.PI * d * d / 4, V1 = Q / A(D1), V2 = Q / A(D2), g2 = 2 * 9.81;
    const Kent = 0.5, Kel = 0.75, Kc = 0.35, Kex = 1.0;
    const h1 = (f1 * L1 / D1 + Kent + nEl * Kel) * V1 * V1 / g2;
    const h2 = (f2 * L2 / D2 + Kc + Kex) * V2 * V2 / g2;
    const wrong = (f1 * L1 / D1 + f2 * L2 / D2 + Kent + nEl * Kel + Kc + Kex) * V1 * V1 / g2;
    return {
      intro: `<b>${Q * 1000} L/s</b> of water leaves tank A through a sharp entrance (K = 0.5) into <b>${L1} m of 100 mm</b> pipe (f = 0.019) with <b>${nEl} elbows</b> (K = 0.75 each). A reducer (K = 0.35, <i>based on the downstream velocity</i>) leads to <b>${L2} m of ${D2 * 1000} mm</b> pipe (f = 0.021), which discharges into tank B (K<sub>exit</sub> = 1.0).`,
      parts: [
        { type: 'num', fields: [
          { label: 'V in the 100 mm pipe', unit: 'm/s', ans: V1 }, { label: `V in the ${D2 * 1000} mm pipe`, unit: 'm/s', ans: V2 },
          { label: 'Loss in the 100 mm section (pipe + entrance + elbows)', unit: 'm', ans: h1 },
          { label: `Loss in the ${D2 * 1000} mm section (reducer + pipe + exit)`, unit: 'm', ans: h2 },
          { label: 'Total head loss A → B', unit: 'm', ans: h1 + h2 }] },
        { type: 'choice', q: `A classmate adds all the K values and all the fL/D terms and multiplies by the 100 mm velocity head. Their answer, ${FM.sig(wrong, 3)} m, is…`, opts: ['wrong: each term must use its own section’s velocity', 'right, because Q is the same everywhere', 'right, as long as the flow is turbulent'], ans: 0 },
        { type: 'choice', q: 'Since K<sub>exit</sub> = 1 is already included, should you also add an outlet velocity head V₂²/2g at tank B?', opts: ['No: K<sub>exit</sub> = 1 is exactly that kinetic energy being dissipated in the tank', 'Yes, always', 'Only for laminar flow'], ans: 0 }],
      solution: `V₁ = Q/A₁ = <b>${FM.sig(V1, 4)} m/s</b>; V₂ = Q/A₂ = <b>${FM.sig(V2, 4)} m/s</b> (V₂²/2g = ${FM.sig(V2 * V2 / g2, 3)} m vs V₁²/2g = ${FM.sig(V1 * V1 / g2, 3)} m).<br>
        Section 1: (0.019×${L1}/0.1 + 0.5 + ${nEl}×0.75) × ${FM.sig(V1 * V1 / g2, 4)} = <b>${FM.sig(h1, 4)} m</b>.<br>
        Section 2: (0.021×${L2}/${D2} + 0.35 + 1.0) × ${FM.sig(V2 * V2 / g2, 4)} = <b>${FM.sig(h2, 4)} m</b>.<br>Total = <b>${FM.sig(h1 + h2, 4)} m</b>. Lumping everything with V₁ gives ${FM.sig(wrong, 3)} m, a large error because V² changes by (D₁/D₂)⁴ = ${FM.sig((D1 / D2) ** 4, 3)}×.`
    };
  } });

FM.add({ lo: '7.3', short: 'Pump head from MEB', kind: 'Fountain design', title: 'Design the campus fountain: how much pump head?',
  goal: 'Apply the mechanical energy balance to find required pump head.',
  build() {
    const zj = FM.rand(1.5, 4, 0.1), Vj = FM.rand(6, 14, 0.5), hL = FM.rand(1.5, 5, 0.1), dj = FM.pick([20, 25, 30]);
    const H = zj + Vj * Vj / (2 * 9.81) + hL, Q = Vj * Math.PI * (dj / 1000) ** 2 / 4, rise = Vj * Vj / (2 * 9.81);
    return {
      intro: `A fountain pump draws from an open pond and shoots a vertical <b>${dj} mm</b> jet out of a nozzle <b>${zj} m</b> above the pond surface, at <b>${Vj} m/s</b>. The losses in the pipe and nozzle total <b>${hL} m</b>.` +
        FM.svg(260, 200, `<rect x="10" y="150" width="240" height="40" fill="#cfe6fb"/><path d="M60 175 H130 V${150 - zj * 25}" fill="none" stroke="#456" stroke-width="6"/><circle cx="60" cy="175" r="10" fill="#E87722"/>
          <path d="M130 ${150 - zj * 25} V10" stroke="#2f6db5" stroke-width="3" stroke-dasharray="4 3"/><text x="140" y="${154 - zj * 25}" font-size="12">nozzle, ${zj} m</text><text x="140" y="30" font-size="12">jet ↑ ${Vj} m/s</text>`, 'fountain'),
      parts: [
        { type: 'choice', q: 'Choose the points for the energy balance:', opts: ['1 = pond surface (p = 0, V ≈ 0); 2 = nozzle exit (p = 0, V = V<sub>jet</sub>)', '1 = pump inlet; 2 = pump outlet', '1 = pond surface; 2 = top of the jet (V = 0)'], ans: 0, why: 'Option 3 also works if done carefully, but the nozzle-exit choice is cleanest because the jet’s kinetic energy is part of what the pump must supply.' },
        { type: 'num', fields: [
          { label: 'Required pump head', unit: 'm', ans: H }, { label: 'Flow rate', unit: 'L/s', ans: Q * 1000 }, { label: 'Ideal jet height above the nozzle', unit: 'm', ans: rise }] }],
      solution: `MEB from the pond surface (1) to the nozzle exit (2): H<sub>p</sub> = (z₂ − z₁) + V₂²/2g + h<sub>L</sub> = ${zj} + ${FM.sig(Vj * Vj / 19.62, 4)} + ${hL} = <b>${FM.sig(H, 4)} m</b>.<br>
        Here the jet’s velocity head is real kinetic energy delivered, not a loss: unlike a pipe into a tank, there is no K<sub>exit</sub>.<br>Q = V<sub>j</sub>A<sub>j</sub> = <b>${FM.sig(Q * 1000, 4)} L/s</b>. Bernoulli above the nozzle (no air drag): rise = V²/2g = <b>${FM.sig(rise, 4)} m</b>.`
    };
  } });

FM.add({ lo: '7.4', short: 'Operating point & NPSH', kind: 'Pump-curve simulator', title: 'Find the operating point, then check for cavitation',
  goal: 'Calculate hydraulic and shaft power; find the operating point; check NPSH.',
  build() {
    const H0 = FM.rand(30, 50, 1), a = FM.rand(0.03, 0.06, 0.005), dz = FM.rand(8, 18, 1), k = FM.rand(0.02, 0.05, 0.005), eta = FM.pick([0.62, 0.68, 0.72, 0.78]);
    const Q = Math.sqrt((H0 - dz) / (a + k)), H = dz + k * Q * Q, Ph = 1000 * 9.81 * Q / 1000 * H, Ps = Ph / eta;
    const T = FM.pick([[20, 2.34], [60, 19.9], [80, 47.4]]), zs = FM.pick([-4, -3, -2, 1, 2]), hs = FM.rand(0.5, 1.5, 0.1), NPSHr = FM.rand(2.5, 4.5, 0.5);
    const rho = T[0] === 20 ? 998 : T[0] === 60 ? 983 : 972;
    const NPSHa = (101.3 - T[1]) * 1000 / (rho * 9.81) + zs - hs;
    return {
      intro: `Pump curve: H = <b>${H0} − ${a}Q²</b>; system curve: H = <b>${dz} + ${k}Q²</b> (H in m, Q in L/s). Use the valve slider to see how throttling moves the operating point.`,
      parts: [
        { type: 'sim', mount(host) {
          host.innerHTML = `<div class="sim"><div id="pc"></div><div class="ctrl"><label>Valve throttling (multiplies k) <span class="val" id="kv"></span><input type="range" id="ks" min="100" max="600" value="100"></label><p class="small">The dot marks the operating point; read it approximately, then calculate it exactly.</p></div></div>`;
          const ks = host.querySelector('#ks'); const Qm = Math.sqrt(H0 / a) * 1.05, X = q => 50 + q / Qm * 340, Y = h => 210 - h / (H0 * 1.15) * 190;
          const upd = () => {
            const kk = k * ks.value / 100, q = Math.sqrt((H0 - dz) / (a + kk)), h = dz + kk * q * q;
            let dp = '', ds = ''; for (let i = 0; i <= 60; i++) { const x = i / 60 * Qm; dp += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(Math.max(0, H0 - a * x * x)).toFixed(1); ds += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(Math.min(H0 * 1.15, dz + kk * x * x)).toFixed(1); }
            host.querySelector('#pc').innerHTML = FM.svg(420, 250, `<rect x="50" y="20" width="340" height="190" fill="#fff" stroke="#333"/><path d="${dp}" fill="none" stroke="#E87722" stroke-width="2.5"/><path d="${ds}" fill="none" stroke="#2f6db5" stroke-width="2.5"/>
              <circle cx="${X(q)}" cy="${Y(h)}" r="6" fill="#003865"/><text x="${X(2)}" y="${Y(H0) - 6}" font-size="11" fill="#E87722">pump</text><text x="${X(Qm * 0.6)}" y="${Y(Math.min(H0 * 1.1, dz + kk * (Qm * 0.6) ** 2)) - 6}" font-size="11" fill="#2f6db5">system</text>
              <text x="220" y="240" font-size="11" text-anchor="middle">Q (L/s)</text><text x="14" y="115" font-size="11" transform="rotate(-90 14 115)" text-anchor="middle">H (m)</text>
              ${[0, 0.25, 0.5, 0.75, 1].map(t => `<text x="${X(t * Qm)}" y="224" font-size="10" text-anchor="middle">${(t * Qm).toFixed(0)}</text>`).join('')}${[0, 0.5, 1].map(t => `<text x="46" y="${Y(t * H0) + 3}" font-size="10" text-anchor="end">${(t * H0).toFixed(0)}</text>`).join('')}`, 'pump and system curves');
            host.querySelector('#kv').textContent = (ks.value / 100).toFixed(1) + '×';
          };
          ks.oninput = upd; upd();
        } },
        { type: 'num', q: `Valve fully open (the given system curve). Pump efficiency at this point: <b>${Math.round(eta * 100)} %</b>.`, fields: [
          { label: 'Operating flow Q', unit: 'L/s', ans: Q }, { label: 'Operating head H', unit: 'm', ans: H },
          { label: 'Hydraulic power ρgQH', unit: 'kW', ans: Ph / 1000 }, { label: 'Shaft power', unit: 'kW', ans: Ps / 1000 }] },
        { type: 'num', q: `<b>NPSH check.</b> The water is at <b>${T[0]} °C</b> (p<sub>v</sub> = ${T[1]} kPa, ρ = ${rho} kg/m³). The supply tank is open to 101.3 kPa, and its surface is <b>${zs > 0 ? zs + ' m above' : -zs + ' m below'}</b> the pump inlet. Suction-line losses are ${hs} m. The pump needs NPSH<sub>R</sub> = <b>${NPSHr} m</b>.`, fields: [
          { label: 'NPSH available', unit: 'm', ans: NPSHa, abs: 0.15 }] },
        { type: 'choice', q: 'Will the pump cavitate?', opts: ['No: NPSH<sub>A</sub> > NPSH<sub>R</sub> (check the margin)', 'Yes: NPSH<sub>A</sub> < NPSH<sub>R</sub>'], ans: NPSHa > NPSHr ? 0 : 1 }],
      solution: `Operating point: ${H0} − ${a}Q² = ${dz} + ${k}Q², so Q = √[(${H0} − ${dz})/(${a} + ${k})] = <b>${FM.sig(Q, 4)} L/s</b> and H = <b>${FM.sig(H, 4)} m</b>.<br>
        P<sub>h</sub> = ρgQH = 1000 × 9.81 × ${FM.sig(Q / 1000, 4)} × ${FM.sig(H, 4)} = <b>${FM.sig(Ph / 1000, 4)} kW</b>; P<sub>shaft</sub> = P<sub>h</sub>/η = <b>${FM.sig(Ps / 1000, 4)} kW</b>.<br>
        Throttling steepens the system curve: Q falls and the pump head rises.<br>
        NPSH<sub>A</sub> = (p<sub>atm</sub> − p<sub>v</sub>)/(ρg) + z<sub>s</sub> − h<sub>L,s</sub> = (101.3 − ${T[1]})×1000/(${rho}×9.81) ${zs >= 0 ? '+ ' + zs : '− ' + (-zs)} − ${hs} = <b>${FM.sig(NPSHa, 3)} m</b>, ${NPSHa > NPSHr ? 'above' : '<b>below</b>'} NPSH<sub>R</sub> = ${NPSHr} m. ${NPSHa > NPSHr ? 'It is OK, but check the margin.' : 'It will cavitate. Fixes: lower the pump, cool the liquid, or reduce the suction losses.'} Hot water and suction lifts are the usual culprits.`
    };
  } });
