FM.module(5, { title: 'Laminar and Turbulent Flow', intro: 'Rerun Osborne Reynolds’ dye experiment, average a noisy velocity probe, classify flows in real equipment, and read velocity profiles.' });

function dyeSim(host, D, nu) {
  host.innerHTML = `<div class="sim"><div id="dfig"></div><div class="ctrl"><label>Water velocity <span class="val" id="vv"></span><input type="range" id="vs" min="1" max="100" value="20"></label><div class="readout" id="dro"></div><p class="small">Pipe D = ${D * 1000} mm, ν = ${nu.toExponential(2)} m²/s.</p></div></div>`;
  const s = host.querySelector('#vs'); let t = 0, timer;
  const draw = () => {
    const V = +s.value / 100 * 0.6, Re = V * D / nu;
    const amp = Re < 2100 ? 0 : Re < 4000 ? (Re - 2100) / 1900 * 14 : 32;
    let lines = '';
    const n = Re < 4000 ? 1 : 9;
    for (let k = 0; k < n; k++) {
      let d = 'M20 90';
      for (let x = 20; x <= 400; x += 6) {
        const grow = Math.min(1, (x - 20) / 120);
        const burst = Re >= 2100 && Re < 4000 ? (Math.sin((x - t * 9) / 23) > 0.2 ? 1 : 0.15) : 1;
        const y = 90 + amp * grow * burst * (Math.sin(x / 9 + t + k) * 0.6 + (Math.random() - 0.5) * 1.2) + (n > 1 ? (k - 4) * grow * 6 : 0);
        d += ` L${x} ${Math.max(62, Math.min(118, y)).toFixed(1)}`;
      }
      lines += `<path d="${d}" fill="none" stroke="#c0392b" stroke-width="${n > 1 ? 2.5 : 2}" opacity="${n > 1 ? 0.35 : 1}"/>`;
    }
    host.querySelector('#dfig').innerHTML = FM.svg(420, 180, `<rect x="20" y="60" width="380" height="60" fill="#eef6fd" stroke="#456" stroke-width="2"/>
      <path d="M10 90 H20" stroke="#c0392b" stroke-width="3"/><text x="12" y="50" font-size="11">dye injector</text>${lines}
      <text x="210" y="150" font-size="14" text-anchor="middle" font-weight="700" fill="#003865">${Re < 2100 ? 'laminar' : Re < 4000 ? 'transitional' : 'turbulent'}</text>`, 'Reynolds dye experiment');
    host.querySelector('#vv').textContent = V.toFixed(3) + ' m/s';
    host.querySelector('#dro').innerHTML = `Re = VD/ν = ${Math.round(Re)}`;
    t += 0.35;
  };
  s.oninput = draw; draw(); timer = setInterval(() => { if (!document.body.contains(host)) return clearInterval(timer); draw(); }, 140);
}

FM.add({ lo: '5.1', short: 'Three regimes', kind: 'Reynolds’ dye experiment', title: 'Rerun Osborne Reynolds’ 1883 dye experiment',
  goal: 'Distinguish laminar, transitional and turbulent pipe flow.',
  build() {
    const D = FM.pick([0.015, 0.02, 0.025]);
    const T = FM.pick([[10, 1.31e-6], [20, 1.00e-6], [40, 0.658e-6]]);
    const Vc = 2100 * T[1] / D;
    return {
      intro: 'Slowly raise the velocity and watch the dye streak. Then sort the observations.',
      parts: [
        { type: 'sim', mount: h => dyeSim(h, D, T[1]) },
        { type: 'sort', bins: ['Laminar', 'Transitional', 'Turbulent'], items: [
          ['Dye stays a thin, straight thread down the pipe', 0], ['Dye flickers: calm stretches broken by bursts', 1], ['Dye mixes across the whole pipe within a few diameters', 2],
          ['Friction factor f<sub>D</sub> = 64/Re, independent of roughness', 0], ['Friction depends on Re and on wall roughness', 2], ['Behaviour is sensitive to inlet disturbances and vibration', 1],
          ['Fluid layers slide smoothly past each other', 0], ['Velocity fluctuates randomly in all three directions', 2]] },
        { type: 'num', q: `For the pipe in the simulation (D = ${D * 1000} mm) with water at <b>${T[0]} °C</b> (ν = ${T[1].toExponential(2)} m²/s), at what velocity does Re reach 2100?`, fields: [{ label: 'V at Re = 2100', unit: 'm/s', ans: Vc }] }],
      solution: `Laminar flow has viscosity damping disturbances, so the dye stays a thread and f<sub>D</sub> = 64/Re. In the transitional range (about 2100–4000) turbulent “puffs” come and go, and the behaviour depends on disturbances. Turbulent flow mixes the dye across the pipe; friction then depends on Re and roughness.<br>
        V = Re·ν/D = 2100 × ${T[1].toExponential(2)} / ${D} = <b>${FM.sig(Vc, 3)} m/s</b>. Warm water has a lower ν, so it becomes turbulent at a lower speed.`
    };
  } });

FM.add({ lo: '5.2', short: 'Instantaneous vs mean', kind: 'Probe signal', title: 'A hot-wire probe in turbulent flow: find the signal in the noise',
  goal: 'Explain instantaneous versus time-averaged velocity.',
  build() {
    const U = FM.rand(1.5, 4, 0.1), I = FM.rand(0.06, 0.15, 0.01);
    const N = 12; let us = [];
    for (let i = 0; i < N; i++) us.push(+(U + U * I * (Math.random() * 2 - 1) * 1.7).toFixed(2));
    const mean = us.reduce((a, b) => a + b, 0) / N;
    const rms = Math.sqrt(us.reduce((a, b) => a + (b - mean) ** 2, 0) / N);
    const pts = []; for (let i = 0; i <= 200; i++) pts.push(U + U * I * 1.6 * (Math.sin(i * 0.31) * 0.5 + Math.sin(i * 0.77 + 1) * 0.3 + (Math.random() - 0.5) * 0.9));
    const ymin = U * (1 - 3 * I), ymax = U * (1 + 3 * I), gy = v => 150 - (v - ymin) / (ymax - ymin) * 130;
    const fig = FM.svg(420, 180, `<line x1="40" y1="150" x2="410" y2="150" stroke="#333"/><line x1="40" y1="15" x2="40" y2="150" stroke="#333"/>
      <path d="${pts.map((v, i) => (i ? 'L' : 'M') + (40 + i * 1.85).toFixed(1) + ' ' + gy(v).toFixed(1)).join(' ')}" fill="none" stroke="#2f6db5" stroke-width="1.3"/>
      <text x="225" y="172" font-size="12" text-anchor="middle">time t</text><text x="12" y="85" font-size="12" transform="rotate(-90 12 85)" text-anchor="middle">u(t), m/s</text>
      <text x="36" y="${gy(ymax) + 10}" font-size="10" text-anchor="end">${ymax.toFixed(1)}</text><text x="36" y="${gy(ymin)}" font-size="10" text-anchor="end">${ymin.toFixed(1)}</text>`, 'velocity signal');
    return {
      intro: 'A hot-wire anemometer at the pipe centre records the axial velocity u(t). You download 12 samples taken at random times:' + fig +
        `<div class="given">${us.map((u, i) => `u<sub>${i + 1}</sub> = <b>${u}</b>`).join(' · ')} m/s</div>`,
      parts: [
        { type: 'num', q: 'Decompose u = ū + u′.', fields: [
          { label: 'Time-averaged velocity ū', unit: 'm/s', ans: mean, tol: 0.01 },
          { label: 'RMS fluctuation √(mean of u′²)', unit: 'm/s', ans: rms, tol: 0.05 },
          { label: 'Turbulence intensity u′<sub>rms</sub>/ū', unit: '%', ans: 100 * rms / mean, tol: 0.05 }] },
        { type: 'choice', q: 'What is the time average of the fluctuation u′ itself?', opts: ['Zero', 'Equal to u′<sub>rms</sub>', 'Equal to ū', 'It grows with time'], ans: 0, why: 'By definition u′ = u − ū, so its average is zero. That is why we use the RMS to measure how strong the fluctuations are.' },
        { type: 'choice', q: 'When we write V = Q/A for turbulent pipe flow in this course, which velocity is it?', opts: ['A time-averaged (and area-averaged) velocity', 'The instantaneous velocity at the centre', 'The peak velocity in the signal', 'The fluctuation u′'], ans: 0 }],
      solution: `ū = (Σu<sub>i</sub>)/12 = <b>${FM.sig(mean, 4)} m/s</b>.<br>u′<sub>i</sub> = u<sub>i</sub> − ū; u′<sub>rms</sub> = √(Σu′²/12) = <b>${FM.sig(rms, 3)} m/s</b>.<br>Intensity = ${FM.sig(rms, 3)}/${FM.sig(mean, 4)} = <b>${FM.sig(100 * rms / mean, 3)} %</b> (typically 3–10 % at a pipe centreline).<br>
        Engineering equations (continuity, Bernoulli, Darcy–Weisbach) use time-averaged quantities; the fluctuations show up indirectly, through the extra mixing and friction they cause.`
    };
  } });

FM.add({ lo: '5.3', short: 'Re in equipment', kind: 'Plant walk-through', title: 'Walk through the plant and classify every flow',
  goal: 'Calculate Re and use it to classify internal flow.',
  build() {
    const cases = FM.shuffle([
      ['Cooling water, 50 mm pipe, 1.2 m/s', 1000, 1.0e-3, 0.05, 1.2],
      ['Glycerin transfer line, 25 mm pipe, 0.3 m/s', 1260, 1.41, 0.025, 0.3],
      ['Hot heavy fuel oil, 80 mm pipe, 1.0 m/s', 950, 0.04, 0.08, 1.0],
      ['Blood in a 3 mm arteriole, 0.15 m/s', 1060, 3.5e-3, 0.003, 0.15],
      ['Compressed air, 25 mm line, 10 m/s', 6.0, 1.8e-5, 0.025, 10],
      ['Honey filling nozzle, 10 mm, 0.05 m/s', 1420, 8, 0.01, 0.05],
      ['Molasses in a 50 mm line, 0.5 m/s', 1400, 5, 0.05, 0.5],
      ['Ethylene glycol coolant, 25 mm line, 2.0 m/s', 1110, 0.016, 0.025, 2.0],
      ['Cold-water service line, 15 mm, 0.2 m/s', 1000, 1.3e-3, 0.015, 0.2]]).slice(0, 6);
    const k = Math.floor(Math.random() * cases.length);
    const Re = c => c[1] * c[4] * c[3] / c[2];
    const bin = r => r < 2100 ? 0 : r <= 4000 ? 1 : 2;
    const tbl = '<table style="border-collapse:collapse;font-size:.9rem">' + '<tr><th align="left">Stream</th><th>ρ (kg/m³)</th><th>μ (Pa·s)</th></tr>' + cases.map(c => `<tr><td style="padding:3px 10px 3px 0">${c[0]}</td><td align="center">${c[1]}</td><td align="center">${FM.sig(c[2], 2)}</td></tr>`).join('') + '</table>';
    return {
      intro: 'A plant walk-through. Compute Re = ρVD/μ for each stream, then sort.' + `<div class="given">${tbl}</div>`,
      parts: [
        { type: 'sort', bins: ['Laminar (Re < 2100)', 'Transitional', 'Turbulent (Re > 4000)'], items: cases.map(c => [c[0], bin(Re(c))]) },
        { type: 'num', q: `Report Re for: <b>${cases[k][0]}</b>.`, fields: [{ label: 'Re', unit: '–', ans: Re(cases[k]) }] },
        { type: 'choice', q: 'For the laminar streams, which friction-factor relation applies?', opts: ['f<sub>D</sub> = 64/Re', 'Colebrook with the pipe roughness', 'f<sub>D</sub> = 0.02 always', 'f<sub>D</sub> = 16/Re in the Darcy form'], ans: 0 }],
      solution: cases.map(c => `${c[0]}: Re = ${c[1]} × ${c[4]} × ${c[3]} / ${FM.sig(c[2], 2)} = <b>${FM.sig(Re(c), 3)}</b> → ${['laminar', 'transitional', 'turbulent'][bin(Re(c))]}`).join('<br>') +
        '<br>Viscous liquids (glycerin, honey, molasses) are usually laminar in process piping; water and gases are almost always turbulent. 64/Re is the Darcy form; 16/Re is Fanning.'
    };
  } });

FM.add({ lo: '5.4', short: 'Velocity profiles', kind: 'Profile viewer', title: 'Parabolic or blunt? Read and use velocity profiles',
  goal: 'Sketch and interpret laminar and turbulent velocity profiles.',
  build() {
    const V = FM.rand(0.2, 1.5, 0.05), frac = FM.pick([0.25, 0.5, 0.75]);
    const uR = 2 * V * (1 - frac * frac);
    return {
      intro: 'Compare the laminar profile u(r) = 2V[1 − (r/R)²] with a typical turbulent profile (the 1/7-power law, u/u<sub>max</sub> = (1 − r/R)<sup>1/7</sup>). Both carry the <b>same flow rate</b>.',
      parts: [
        { type: 'sim', mount(host) {
          host.innerHTML = `<div class="sim"><div id="pf"></div><div class="ctrl"><label>Radial position r/R <span class="val" id="rv"></span><input type="range" id="rs" min="0" max="100" value="50"></label><div class="readout" id="pro"></div></div></div>`;
          const rs = host.querySelector('#rs');
          const lam = r => 2 * (1 - r * r), tur = r => 1.224 * Math.pow(Math.max(0, 1 - Math.abs(r)), 1 / 7); // normalised by V (u_max/V ≈ 1.224 for n = 7)
          const upd = () => {
            const r = +rs.value / 100; const X = u => 60 + u * 140, Y = rr => 130 - rr * 100;
            let dl = '', dt = '';
            for (let i = -100; i <= 100; i += 2) { const rr = i / 100; dl += (i > -100 ? 'L' : 'M') + X(lam(rr)) + ' ' + Y(rr); dt += (i > -100 ? 'L' : 'M') + X(tur(rr)) + ' ' + Y(rr); }
            host.querySelector('#pf').innerHTML = FM.svg(420, 260, `<line x1="60" y1="30" x2="60" y2="230" stroke="#456" stroke-width="3"/><line x1="40" y1="30" x2="400" y2="30" stroke="#456" stroke-width="3"/><line x1="40" y1="230" x2="400" y2="230" stroke="#456" stroke-width="3"/>
              <path d="${dl}" fill="none" stroke="#2f6db5" stroke-width="2.5"/><path d="${dt}" fill="none" stroke="#E87722" stroke-width="2.5"/>
              <line x1="60" y1="${Y(r)}" x2="${X(lam(r))}" y2="${Y(r)}" stroke="#2f6db5" stroke-dasharray="3 3"/><line x1="60" y1="${Y(r) + 0}" x2="${X(tur(r))}" y2="${Y(r)}" stroke="#E87722" stroke-dasharray="1 3"/>
              <text x="${X(2) + 4}" y="134" font-size="12" fill="#2f6db5">laminar</text><text x="${X(1.224) + 4}" y="110" font-size="12" fill="#E87722">turbulent</text>
              <line x1="${X(1)}" y1="35" x2="${X(1)}" y2="225" stroke="#999" stroke-dasharray="5 4"/><text x="${X(1)}" y="250" font-size="11" text-anchor="middle">u = V (average)</text>`, 'velocity profiles');
            host.querySelector('#rv').textContent = r.toFixed(2);
            host.querySelector('#pro').innerHTML = `laminar u/V = ${lam(r).toFixed(2)}<br>turbulent u/V ≈ ${tur(r).toFixed(2)}`;
          };
          rs.oninput = upd; upd();
        } },
        { type: 'num', q: `Laminar oil flow has an average velocity V = <b>${V} m/s</b>.`, fields: [
          { label: 'Centreline velocity u<sub>max</sub>', unit: 'm/s', ans: 2 * V },
          { label: `Velocity at r = ${frac}R`, unit: 'm/s', ans: uR }] },
        { type: 'choice', q: 'Which statements are true?', opts: [
          'The turbulent profile is flatter in the core and much steeper at the wall',
          'For the same flow rate, the turbulent wall shear stress is higher than the laminar one',
          'In laminar flow, u<sub>max</sub> = 2V; in turbulent flow, u<sub>max</sub> is only about 1.2V',
          'The laminar profile is flat because viscosity mixes the fluid',
          'Velocity is greatest at the wall in turbulent flow'], ans: [0, 1, 2] }],
      solution: `Laminar: u<sub>max</sub> = 2V = <b>${FM.sig(2 * V, 3)} m/s</b>; at r = ${frac}R, u = 2V(1 − ${frac}²) = <b>${FM.sig(uR, 3)} m/s</b>.<br>
        Turbulent mixing transports momentum across the pipe, flattening the core (u<sub>max</sub> ≈ 1.2V) and concentrating the velocity gradient in a thin layer at the wall, which is why the wall shear and friction are higher. The no-slip condition makes u = 0 at the wall in both cases.`
    };
  } });
