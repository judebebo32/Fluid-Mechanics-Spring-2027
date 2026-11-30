FM.module(6, { title: 'Pipe Friction and Pressure Drop', intro: 'Turn a pressure drop into wall shear, navigate a live Moody chart, add up a real piping run, and split flow between parallel pipes.' });

FM.colebrook = (Re, rr) => { if (Re < 2100) return 64 / Re; let f = 0.02; for (let i = 0; i < 60; i++) f = Math.pow(-2 * Math.log10(rr / 3.7 + 2.51 / (Re * Math.sqrt(f))), -2); return f; };

FM.add({ lo: '6.1', short: 'Wall shear ↔ Δp', kind: 'Force balance', title: 'From a pressure-drop reading to the wall shear stress',
  goal: 'Relate wall shear stress to pressure loss.',
  build() {
    const D = FM.pick([0.025, 0.05, 0.1]), L = FM.pick([5, 10, 20]), dp = FM.rand(4, 40, 0.5), V = FM.rand(1, 3, 0.1);
    const tw = dp * 1000 * D / (4 * L), f = 8 * tw / (1000 * V * V);
    return {
      intro: `In fully developed flow, a water pipe of <b>D = ${D * 1000} mm</b> shows a frictional pressure drop of <b>${dp} kPa</b> over <b>L = ${L} m</b>. The mean velocity is <b>${V} m/s</b>.` +
        FM.svg(400, 130, `<rect x="40" y="35" width="320" height="60" fill="#cfe6fb" stroke="#456" stroke-width="2"/><text x="20" y="70" font-size="13">p₁A →</text><text x="365" y="70" font-size="13">← p₂A</text>
          <path d="M70 32 h260" stroke="#b3261e" stroke-width="2" marker-end="url(#ar6)"/><path d="M330 98 h-260" stroke="#b3261e" stroke-width="2" marker-end="url(#ar6)"/>
          <text x="200" y="24" font-size="12" text-anchor="middle" fill="#b3261e">τ<tspan font-size="9">w</tspan> acts on the fluid against the flow (wall area πDL)</text>
          <defs><marker id="ar6" markerWidth="8" markerHeight="8" refX="0" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#b3261e"/></marker></defs>`, 'force balance'),
      parts: [
        { type: 'choice', q: 'Which force balance on the cylinder of fluid is correct?', opts: ['Δp·πD²/4 = τ<sub>w</sub>·πDL', 'Δp·πDL = τ<sub>w</sub>·πD²/4', 'Δp = τ<sub>w</sub>', 'Δp·πD²/4 = ρV²·πDL'], ans: 0 },
        { type: 'num', fields: [
          { label: 'Wall shear stress τ<sub>w</sub>', unit: 'Pa', ans: tw },
          { label: 'Darcy friction factor f<sub>D</sub> = 8τ<sub>w</sub>/(ρV²)', unit: '–', ans: f }] },
        { type: 'choice', q: 'If the same Δp were measured in a pipe of twice the diameter (same L), τ<sub>w</sub> would be…', opts: ['twice as large', 'half as large', 'four times as large', 'the same'], ans: 0, why: 'τ<sub>w</sub> = ΔpD/(4L): for a fixed Δp and L, it scales with D.' }],
      solution: `Pressure force = wall shear force: Δp(πD²/4) = τ<sub>w</sub>(πDL), so <b>τ<sub>w</sub> = ΔpD/(4L)</b> = ${dp * 1000} × ${D} / (4 × ${L}) = <b>${FM.sig(tw, 4)} Pa</b>.<br>
        Combine with Darcy–Weisbach, Δp = f(L/D)ρV²/2: f<sub>D</sub> = 8τ<sub>w</sub>/(ρV²) = 8 × ${FM.sig(tw, 4)} / (1000 × ${V}²) = <b>${FM.sig(f, 3)}</b>. (Fanning: f<sub>F</sub> = τ<sub>w</sub>/(½ρV²) = ${FM.sig(f / 4, 3)}.)`
    };
  } });

function moodySim(host) {
  host.innerHTML = `<div class="sim"><div id="mf"></div><div class="ctrl">
    <label>log₁₀ Re <span class="val" id="rev"></span><input type="range" id="res" min="300" max="800" value="500"></label>
    <label>Relative roughness ε/D<select id="eps" style="width:100%;margin-top:4px"><option value="0">smooth (0)</option><option value="0.0001">0.0001</option><option value="0.001" selected>0.001</option><option value="0.005">0.005</option><option value="0.02">0.02</option></select></label>
    <div class="readout" id="mro"></div></div></div>`;
  const X = lr => 50 + (lr - 3) / 5 * 340, Y = f => 210 - (Math.log10(f) + 2.1) / 1.2 * 190;
  const curve = rr => { let d = ''; for (let lr = 3.4; lr <= 8; lr += 0.05) { const f = FM.colebrook(Math.pow(10, lr), rr); d += (d ? 'L' : 'M') + X(lr).toFixed(1) + ' ' + Y(f).toFixed(1); } return d; };
  const lam = `M${X(2.8 + 0.2)} ${Y(64 / 1000)} L${X(Math.log10(2100))} ${Y(64 / 2100)}`;
  const base = [0, 0.0001, 0.001, 0.005, 0.02].map(r => `<path d="${curve(r)}" fill="none" stroke="#aab6c6" stroke-width="1.2"/>`).join('');
  const upd = () => {
    const lr = +host.querySelector('#res').value / 100, rr = +host.querySelector('#eps').value, Re = Math.pow(10, lr), f = FM.colebrook(Re, rr);
    host.querySelector('#mf').innerHTML = FM.svg(420, 250, `<rect x="50" y="20" width="340" height="190" fill="#fff" stroke="#333"/>${base}<path d="${lam}" stroke="#1d7a46" stroke-width="2"/>
      <path d="${curve(rr)}" fill="none" stroke="#E87722" stroke-width="2.5"/>
      <rect x="${X(Math.log10(2100))}" y="20" width="${X(Math.log10(4000)) - X(Math.log10(2100))}" height="190" fill="#E87722" opacity=".08"/>
      <circle cx="${X(lr)}" cy="${Y(f)}" r="6" fill="#003865"/>
      ${[3, 4, 5, 6, 7, 8].map(e => `<text x="${X(e)}" y="226" font-size="10" text-anchor="middle">10${['³', '⁴', '⁵', '⁶', '⁷', '⁸'][e - 3]}</text>`).join('')}
      ${[0.01, 0.02, 0.04, 0.08].map(v => `<text x="46" y="${Y(v) + 3}" font-size="10" text-anchor="end">${v}</text>`).join('')}
      <text x="220" y="244" font-size="11" text-anchor="middle">Reynolds number</text><text x="14" y="115" font-size="11" transform="rotate(-90 14 115)" text-anchor="middle">Darcy f</text>
      <text x="${X(3.2)}" y="${Y(0.06) - 6}" font-size="10" fill="#1d7a46">64/Re</text>`, 'Moody chart');
    host.querySelector('#rev').textContent = Math.round(Re).toLocaleString();
    host.querySelector('#mro').innerHTML = `Re = ${Math.round(Re).toLocaleString()}<br>ε/D = ${rr}<br>f<sub>D</sub> = ${f.toFixed(4)}<br>${Re < 2100 ? 'laminar: roughness irrelevant' : Re < 4000 ? 'transitional: uncertain' : 'turbulent (Colebrook)'}`;
  };
  host.querySelector('#res').oninput = host.querySelector('#eps').onchange = upd; upd();
}

FM.add({ lo: '6.2', short: 'Friction factor', kind: 'Live Moody chart', title: 'Navigate the Moody chart, then pick f for two real pipes',
  goal: 'Select a friction factor from the flow regime and pipe roughness.',
  build() {
    const mats = [['drawn tubing / PVC', 0.0015], ['commercial steel', 0.045], ['galvanised iron', 0.15], ['cast iron', 0.26]];
    const m = FM.pick(mats), D = FM.pick([0.05, 0.08, 0.1, 0.15]), V = FM.rand(1, 3, 0.1);
    const Re = 1000 * V * D / 1.0e-3, rr = m[1] / 1000 / D, f = FM.colebrook(Re, rr);
    const Do = FM.pick([0.025, 0.04, 0.05]), Vo = FM.rand(0.3, 1, 0.05), Reo = 880 * Vo * Do / 0.29;
    return {
      intro: 'Explore: drag Re across the chart and change ε/D. In which regime does roughness stop mattering? Where do the rough curves go flat (fully rough)?',
      parts: [
        { type: 'sim', mount: moodySim },
        { type: 'num', q: `<b>Pipe A:</b> water (ρ = 1000, μ = 1.0×10⁻³) at <b>${V} m/s</b> in a <b>${D * 1000} mm ${m[0]}</b> pipe (ε = ${m[1]} mm).`, fields: [
          { label: 'Re', unit: '–', ans: Re }, { label: 'ε/D', unit: '–', ans: rr, tol: 0.02 }, { label: 'Darcy f (Colebrook or Moody)', unit: '–', ans: f, tol: 0.05 }] },
        { type: 'num', q: `<b>Pipe B:</b> SAE 30 oil (ρ = 880, μ = 0.29 Pa·s) at <b>${Vo} m/s</b> in a <b>${Do * 1000} mm</b> commercial-steel pipe.`, fields: [
          { label: 'Darcy f', unit: '–', ans: 64 / Reo, tol: 0.03 }] },
        { type: 'choice', q: 'For Pipe B, does the pipe roughness affect f?', opts: ['No: the flow is laminar, so f = 64/Re', 'Yes: steel is rough', 'Only if the pipe is long', 'Yes, because oil is viscous'], ans: 0 }],
      solution: `<b>A:</b> Re = ρVD/μ = ${FM.sig(Re, 4)} (turbulent); ε/D = ${m[1]}/${D * 1000} = ${FM.sig(rr, 3)}. Colebrook, 1/√f = −2log₁₀(ε/3.7D + 2.51/(Re√f)), solved by iteration, gives <b>f ≈ ${FM.sig(f, 3)}</b>. Swamee–Jain or a chart reading within about 5 % is fine.<br>
        <b>B:</b> Re = 880 × ${Vo} × ${Do} / 0.29 = ${FM.sig(Reo, 3)}, which is laminar, so f = 64/Re = <b>${FM.sig(64 / Reo, 3)}</b>, independent of roughness.`
    };
  } });

FM.add({ lo: '6.3', short: 'Pipe + fitting losses', kind: 'Loss audit', title: 'Audit a pump discharge line: straight pipe vs fittings',
  goal: 'Combine straight-pipe and fitting losses.',
  build() {
    const D = FM.pick([0.05, 0.08, 0.1]), L = FM.rand(8, 60, 1), V = FM.rand(1.2, 3, 0.1), f = FM.rand(0.018, 0.026, 0.001);
    const fit = [['standard 90° elbow', 0.75, FM.rand(2, 6, 1)], ['gate valve, fully open', 0.17, 1], ['globe valve, fully open', 6.0, FM.pick([0, 1])], ['swing check valve', 2.0, 1], ['entrance from tank (sharp)', 0.5, 1], ['exit into tank', 1.0, 1]].filter(x => x[2] > 0);
    const K = fit.reduce((a, x) => a + x[1] * x[2], 0), vh = V * V / (2 * 9.81);
    const hf = f * L / D * vh, hm = K * vh;
    return {
      intro: `Water flows at <b>${V} m/s</b> through <b>${L} m</b> of <b>${D * 1000} mm</b> pipe (f<sub>D</sub> = ${f}). The line contains:` +
        `<div class="given">${fit.map(x => `${x[2]} × ${x[0]} (K = ${x[1]})`).join('<br>')}</div>`,
      parts: [
        { type: 'num', fields: [
          { label: 'Velocity head V²/2g', unit: 'm', ans: vh },
          { label: 'Straight-pipe loss h<sub>f</sub>', unit: 'm', ans: hf },
          { label: 'Fitting losses h<sub>m</sub> = ΣK·V²/2g', unit: 'm', ans: hm },
          { label: 'Total head loss h<sub>L</sub>', unit: 'm', ans: hf + hm },
          { label: 'Equivalent length of the fittings, L<sub>e</sub> = ΣK·D/f', unit: 'm', ans: K * D / f }] },
        { type: 'choice', q: 'In this line, which is larger?', opts: ['The straight-pipe loss', 'The fitting losses'], ans: hf > hm ? 0 : 1, why: 'In short, fitting-heavy systems (pump skids, plant piping) the “minor” losses often dominate.' }],
      solution: `V²/2g = ${V}²/19.62 = <b>${FM.sig(vh, 4)} m</b>.<br>h<sub>f</sub> = f(L/D)(V²/2g) = ${f} × ${FM.sig(L / D, 4)} × ${FM.sig(vh, 4)} = <b>${FM.sig(hf, 4)} m</b>.<br>
        ΣK = ${fit.map(x => `${x[2]}×${x[1]}`).join(' + ')} = ${FM.sig(K, 4)}, so h<sub>m</sub> = <b>${FM.sig(hm, 4)} m</b>.<br>h<sub>L</sub> = <b>${FM.sig(hf + hm, 4)} m</b>, i.e. Δp = ρgh<sub>L</sub> = ${FM.sig(9.81 * (hf + hm), 4)} kPa.<br>
        The fittings behave like an extra L<sub>e</sub> = ΣK·D/f = <b>${FM.sig(K * D / f, 3)} m</b> of straight pipe.`
    };
  } });

FM.add({ lo: '6.4', short: 'Series, parallel & pump head', kind: 'Network check', title: 'Split the flow between parallel pipes, then size the pump',
  goal: 'Calculate pump head and check simple series and parallel pipe systems.',
  build() {
    const D1 = FM.pick([0.08, 0.1]), D2 = FM.pick([0.05, 0.065]), L1 = FM.rand(80, 200, 10), L2 = FM.rand(40, 150, 10), f = 0.02;
    const Q = FM.rand(10, 30, 1) / 1000;
    const k = (D, L) => f * L / D / (2 * 9.81) / Math.pow(Math.PI * D * D / 4, 2); // h = k Q^2
    const k1 = k(D1, L1), k2 = k(D2, L2);
    const r = Math.sqrt(k2 / k1); // Q1/Q2
    const Q2 = Q / (1 + r), Q1 = Q - Q2, h = k1 * Q1 * Q1;
    const Ls = FM.rand(30, 80, 5), Ds = 0.1, dz = FM.rand(5, 25, 1);
    const hs = k(Ds, Ls) * Q * Q, Hp = dz + hs + h;
    return {
      intro: `A pump sends <b>${Q * 1000} L/s</b> of water uphill through <b>${Ls} m</b> of 100 mm pipe, then through two <b>parallel</b> branches that rejoin: branch 1 is ${D1 * 1000} mm × ${L1} m; branch 2 is ${D2 * 1000} mm × ${L2} m. The branches discharge into an open tank <b>${dz} m</b> above the open sump. Use f<sub>D</sub> = 0.02 everywhere and neglect minor losses.` +
        FM.svg(400, 120, `<path d="M20 90 H140" stroke="#2f6db5" stroke-width="7"/><circle cx="40" cy="90" r="12" fill="#E87722"/><text x="33" y="94" font-size="11" fill="#fff">P</text>
          <path d="M140 90 Q160 40 200 40 H300 Q340 40 360 90" fill="none" stroke="#2f6db5" stroke-width="6"/><path d="M140 90 Q160 105 200 105 H300 Q340 105 360 90" fill="none" stroke="#2f6db5" stroke-width="3.5"/>
          <text x="250" y="32" font-size="11" text-anchor="middle">branch 1: ${D1 * 1000} mm, ${L1} m</text><text x="250" y="118" font-size="11" text-anchor="middle">branch 2: ${D2 * 1000} mm, ${L2} m</text><text x="80" y="80" font-size="11">${Ls} m of 100 mm</text>`, 'pipe network'),
      parts: [
        { type: 'choice', q: 'What do two parallel branches between the same two nodes have in common?', opts: ['The same head loss', 'The same flow rate', 'The same velocity', 'The same Reynolds number'], ans: 0 },
        { type: 'num', q: 'Parallel branches', fields: [
          { label: 'Flow in branch 1', unit: 'L/s', ans: Q1 * 1000 }, { label: 'Flow in branch 2', unit: 'L/s', ans: Q2 * 1000 }, { label: 'Head loss across the branches', unit: 'm', ans: h }] },
        { type: 'num', q: 'Now treat the whole system as segments in series.', fields: [{ label: 'Required pump head', unit: 'm', ans: Hp }] }],
      solution: `Each branch has h = f(L/D)(V²/2g) = k·Q², with k = fL/(2gDA²). k₁ = ${FM.sig(k1, 4)}, k₂ = ${FM.sig(k2, 4)} s²/m⁵.<br>
        Same head loss: k₁Q₁² = k₂Q₂², so Q₁/Q₂ = √(k₂/k₁) = ${FM.sig(r, 4)}. With Q₁ + Q₂ = ${Q * 1000} L/s: Q₂ = <b>${FM.sig(Q2 * 1000, 4)} L/s</b>, Q₁ = <b>${FM.sig(Q1 * 1000, 4)} L/s</b>, h<sub>branches</sub> = <b>${FM.sig(h, 4)} m</b>.<br>
        Check: k₂Q₂² = ${FM.sig(k2 * Q2 * Q2, 4)} m ✓.<br>Series: the losses add. The 100 mm line loses ${FM.sig(hs, 4)} m, so H<sub>p</sub> = Δz + h<sub>line</sub> + h<sub>branches</sub> = ${dz} + ${FM.sig(hs, 4)} + ${FM.sig(h, 4)} = <b>${FM.sig(Hp, 4)} m</b>.`
    };
  } });
