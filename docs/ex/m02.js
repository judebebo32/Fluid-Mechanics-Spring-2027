FM.module(2, { title: 'Fluid Statics and Mass Balances', intro: 'Rebuild the hydrostatic equation, dive into the ocean and fly into the atmosphere, climb the pressure ladder, walk a manometer, and keep a tank from overflowing.' });

FM.add({ lo: '2.1', short: 'Derive hydrostatics', kind: 'Put it in order', title: 'Rebuild the hydrostatic equation from a force balance',
  goal: 'Derive the hydrostatic equation from a force balance on a fluid element.', random: false,
  build() { return {
    intro: 'Put the derivation steps in a logical order using ▲ and ▼. Take z positive upward.',
    parts: [
      { type: 'order', steps: [
        'Choose a small element of fluid at rest, with sides dx, dy, dz',
        'List the z-forces: pressure p·dx·dy on the bottom face, −(p + (dp/dz)dz)·dx·dy on the top face, and the weight −ρg·dx·dy·dz',
        'Set the sum of the z-forces to zero (no acceleration, and no shear in a static fluid)',
        'Divide through by the element volume dx·dy·dz',
        'Obtain dp/dz = −ρg',
        'For constant ρ, integrate: p = p₀ + ρgh, where h is the depth below the point where p = p₀'] },
      { type: 'choice', q: 'Repeating the force balance in the horizontal x-direction gives dp/dx = 0. What does that mean in practice?',
        opts: ['Points at the same elevation in the same continuous, static fluid have the same pressure', 'Pressure does not change with depth', 'The tank shape changes the pressure at the bottom', 'Horizontal pressure forces are always zero'], ans: 0,
        why: 'This is why a manometer walk can jump horizontally across a continuous fluid, and why tank shape does not matter, only the depth (the hydrostatic paradox).' },
      { type: 'choice', q: 'Three open tanks hold water to the same depth: a narrow tube, a wide cylinder, and a cone that widens upward. Which bottom pressure is largest?',
        opts: ['The cone, because it holds the most water', 'The narrow tube', 'All three are equal', 'The wide cylinder'], ans: 2,
        why: 'p = p<sub>atm</sub> + ρgh depends only on the depth h, not on the volume or the shape.' }],
    solution: 'ΣF<sub>z</sub> = p·dxdy − (p + (∂p/∂z)dz)dxdy − ρg·dxdydz = 0 ⇒ ∂p/∂z = −ρg. The same balance in x and y gives ∂p/∂x = ∂p/∂y = 0. With constant ρ and depth h = z₀ − z: <b>p = p₀ + ρgh</b>. Pressure depends only on depth, never on the shape of the container.'
  }; } });

FM.add({ lo: '2.2', short: 'Liquids & atmosphere', kind: 'Dive and climb', title: 'From the sea floor to the mountain top',
  goal: 'Apply hydrostatic relations to liquids and to the (compressible) atmosphere.',
  build() {
    const h = FM.rand(8, 60, 1), rhoS = 1025, pa = 101.325;
    const z = FM.rand(1500, 8000, 100), T = FM.rand(255, 290, 1), M = 0.02897, R = 8.314, g = FM.g;
    const pdg = rhoS * g * h / 1000, pda = pa + pdg;
    const piso = pa * Math.exp(-M * g * z / (R * T));
    const rho0 = pa * 1000 * M / (R * T);
    const pinc = pa - rho0 * g * z / 1000;
    return {
      intro: `<b>Part A: the dive.</b> A diver descends to <b>${h} m</b> in seawater (ρ = 1025 kg/m³). Atmospheric pressure is 101.325 kPa.<br><br>
        <b>Part B: the climb.</b> A balloon rises to <b>${z} m</b>. Treat the air as an ideal gas (M = 0.02897 kg/mol, R = 8.314 J/(mol·K)) at a constant <b>${T} K</b>, with p = 101.325 kPa at z = 0.`,
      parts: [
        { type: 'num', q: 'Part A', fields: [
          { label: 'Gauge pressure at the diver', unit: 'kPa', ans: pdg },
          { label: 'Absolute pressure at the diver', unit: 'kPa', ans: pda }] },
        { type: 'num', q: 'Part B. For an isothermal atmosphere, dp/dz = −ρg with ρ = pM/(RT), which integrates to p = p₀ exp(−Mgz/(RT)).', fields: [
          { label: 'Isothermal-model pressure at the balloon', unit: 'kPa', ans: piso },
          { label: 'Constant-density estimate p₀ − ρ₀gz, using ρ₀ at sea level', unit: 'kPa', ans: pinc, tol: 0.03 }] },
        { type: 'choice', q: 'Why do the two Part B answers differ, while Part A needed no such care?',
          opts: ['Air is compressible, so its density falls with height; seawater density is almost constant', 'The diver is in a liquid, where hydrostatics does not apply', 'Gravity is weaker at altitude', 'The isothermal model ignores gravity'], ans: 0,
          why: 'For gases ρ depends on p, so dp/dz = −ρg must be integrated with ρ = pM/(RT). Assuming constant density overestimates the pressure drop at large heights.' }],
      solution: `<b>A.</b> p<sub>gauge</sub> = ρgh = 1025 × 9.81 × ${h} = ${FM.sig(pdg * 1000, 4)} Pa = <b>${FM.sig(pdg, 4)} kPa</b>; p<sub>abs</sub> = 101.325 + ${FM.sig(pdg, 4)} = <b>${FM.sig(pda, 4)} kPa</b>.<br>
        <b>B.</b> Mg/(RT) = 0.02897 × 9.81 / (8.314 × ${T}) = ${FM.sig(M * g / (R * T), 4)} 1/m, so p = 101.325 exp(−${FM.sig(M * g * z / (R * T), 4)}) = <b>${FM.sig(piso, 4)} kPa</b>.<br>
        Constant density: ρ₀ = p₀M/(RT) = ${FM.sig(rho0, 4)} kg/m³, so p ≈ 101.325 − ${FM.sig(rho0, 4)} × 9.81 × ${z}/1000 = <b>${FM.sig(pinc, 4)} kPa</b>, which is ${FM.sig(100 * (piso - pinc) / piso, 3)} % below the isothermal value. The constant-density error grows with height.`
    };
  } });

FM.add({ lo: '2.3', short: 'Abs / gauge / vacuum', kind: 'Pressure ladder', title: 'Climb the pressure ladder in Denver',
  goal: 'Use absolute, gauge and vacuum pressure correctly.',
  build() {
    const site = FM.pick([['Denver, CO', 83.4], ['Lewisburg, PA', 99.6], ['sea level', 101.3], ['Mexico City', 77.9]]);
    const pa = site[1];
    const gauge = FM.rand(120, 600, 5), vac = FM.rand(15, Math.round(pa - 10), 1), absX = FM.rand(30, 300, 5);
    const pT = pa + gauge, pV = pa - vac;
    const y = p => 210 - p / (Math.max(pT, absX, pa) * 1.1) * 190;
    const fig = FM.svg(360, 230, `<line x1="120" y1="${y(0)}" x2="340" y2="${y(0)}" stroke="#b3261e" stroke-width="2"/><text x="115" y="${y(0) + 4}" font-size="12" text-anchor="end" fill="#b3261e">absolute zero</text>
      <line x1="120" y1="${y(pa)}" x2="340" y2="${y(pa)}" stroke="#003865" stroke-width="2" stroke-dasharray="6 4"/><text x="115" y="${y(pa) + 4}" font-size="12" text-anchor="end" fill="#003865">local atmosphere</text>
      <circle cx="180" cy="${y(pT)}" r="6" fill="#E87722"/><text x="192" y="${y(pT) + 4}" font-size="12">tyre</text>
      <circle cx="250" cy="${y(pV)}" r="6" fill="#2f6db5"/><text x="262" y="${y(pV) + 4}" font-size="12">vacuum line</text>
      <line x1="150" y1="${y(0)}" x2="150" y2="20" stroke="#999"/><text x="150" y="14" font-size="11" text-anchor="middle">p ↑</text>`, 'pressure ladder');
    return {
      intro: `You are in <b>${site[0]}</b>, where the barometer reads <b>${pa} kPa</b>. A tyre gauge reads <b>${gauge} kPa</b>, and a vacuum gauge on a filter line reads <b>${vac} kPa vacuum</b>.` + fig,
      parts: [
        { type: 'num', fields: [
          { label: 'Absolute pressure in the tyre', unit: 'kPa', ans: pT },
          { label: 'Absolute pressure in the vacuum line', unit: 'kPa', ans: pV }] },
        { type: 'num', q: `A gas cylinder's pressure is <b>${absX} kPa absolute</b>. Report its gauge pressure. A negative value means it is below atmospheric.`, fields: [
          { label: 'Gauge pressure of the cylinder', unit: 'kPa', ans: absX - pa, abs: 0.6 }] },
        { type: 'choice', q: 'Which pressure must you use in the ideal-gas law pV = nRT?', opts: ['Absolute', 'Gauge', 'Vacuum', 'Any of them, as long as the units are consistent'], ans: 0,
          why: 'The ideal-gas law (and NPSH, and vapour-pressure comparisons) refers to absolute zero. Gauge pressure only works in equations where atmospheric pressure cancels.' }],
      solution: `p<sub>abs</sub> = p<sub>atm</sub> + p<sub>gauge</sub> = ${pa} + ${gauge} = <b>${FM.sig(pT, 4)} kPa</b>.<br>
        p<sub>abs</sub> = p<sub>atm</sub> − p<sub>vac</sub> = ${pa} − ${vac} = <b>${FM.sig(pV, 4)} kPa</b>.<br>
        p<sub>gauge</sub> = p<sub>abs</sub> − p<sub>atm</sub> = ${absX} − ${pa} = <b>${FM.sig(absX - pa, 4)} kPa</b>${absX < pa ? ', which is negative, i.e. a vacuum of ' + FM.sig(pa - absX, 3) + ' kPa' : ''}.<br>Always state which reference you are using: “kPa(a)” or “kPa(g)”.`
    };
  } });

FM.add({ lo: '2.4', short: 'Manometer walk', kind: 'Pressure walk', title: 'Walk the manometer from A to B',
  goal: 'Solve manometer and barometer problems with a systematic pressure walk.',
  build() {
    const fl = FM.pick([['water', 1000], ['oil (SG 0.85)', 850], ['brine (SG 1.15)', 1150]]);
    const hm = FM.rand(40, 300, 5); // mm
    const rhoM = 13550, g = FM.g;
    const dp = (rhoM - fl[1]) * g * hm / 1000 / 1000; // kPa
    const H = 40 + hm * 0.45;
    const fig = FM.svg(380, 260, `
      <rect x="20" y="20" width="340" height="36" fill="#cfe6fb" stroke="#456"/><text x="190" y="43" font-size="12" text-anchor="middle">flow of ${fl[0]} →</text>
      <circle cx="100" cy="56" r="4" fill="#003865"/><text x="88" y="72" font-size="13" font-weight="700">A</text>
      <circle cx="280" cy="56" r="4" fill="#003865"/><text x="288" y="72" font-size="13" font-weight="700">B</text>
      <path d="M92 56 V${150 + H} H108 V56 Z" fill="#cfe6fb" stroke="none"/><path d="M272 56 V${150} H288 V56 Z" fill="#cfe6fb" stroke="none"/>
      <path d="M92 ${150 + H} V215 Q92 240 120 240 H260 Q288 240 288 215 V150 H272 V215 Q272 224 260 224 H120 Q108 224 108 215 V${150 + H} Z" fill="#9aa5b1" stroke="none"/>
      <path d="M92 56 V215 Q92 240 120 240 H260 Q288 240 288 215 V56 M108 56 V215 Q108 224 120 224 H260 Q272 224 272 215 V56" fill="none" stroke="#456" stroke-width="1.5"/>
      <line x1="300" y1="150" x2="330" y2="150" stroke="#b3261e"/><line x1="60" y1="${150 + H}" x2="330" y2="${150 + H}" stroke="#b3261e" stroke-dasharray="4 3"/>
      <line x1="325" y1="150" x2="325" y2="${150 + H}" stroke="#b3261e" marker-start="url(#a)" marker-end="url(#a)"/>
      <text x="332" y="${152 + H / 2}" font-size="12" fill="#b3261e">h = ${hm} mm</text>
      <text x="190" y="236" font-size="11" text-anchor="middle" fill="#fff">mercury (ρ = 13 550 kg/m³)</text>
      <defs><marker id="a" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#b3261e"/></marker></defs>`, 'U-tube manometer');
    return {
      intro: `A mercury U-tube manometer connects taps A and B on a horizontal pipe carrying <b>${fl[0]}</b> (ρ = ${fl[1]} kg/m³). The mercury in the left leg (under A) sits <b>${hm} mm</b> lower than in the right leg.` + fig,
      parts: [
        { type: 'choice', q: 'Step 1. Walking from A <b>down</b> through the pipe fluid to the left mercury surface, the pressure…', opts: ['increases by ρ<sub>fluid</sub>g × (drop)', 'decreases by ρ<sub>fluid</sub>g × (drop)', 'stays the same'], ans: 0, why: 'Going down adds ρgΔz; going up subtracts it.' },
        { type: 'choice', q: 'Step 2. Walking <b>up</b> through the mercury by h to the level of the right mercury surface, the pressure…', opts: ['increases by ρ<sub>Hg</sub>gh', 'decreases by ρ<sub>Hg</sub>gh', 'stays the same'], ans: 1 },
        { type: 'choice', q: 'Which tap is at the higher pressure?', opts: ['A', 'B', 'They are equal'], ans: 0, why: 'The mercury is pushed down on the A side, so A pushes harder.' },
        { type: 'num', q: 'Finish the walk. The pipe-fluid columns above the right mercury level cancel.', fields: [{ label: 'p<sub>A</sub> − p<sub>B</sub>', unit: 'kPa', ans: dp }] }],
      solution: `Walk: p<sub>A</sub> + ρg(a + h) − ρ<sub>Hg</sub>gh − ρga = p<sub>B</sub>, where a is the depth from the pipe to the right-hand mercury level. The ρga terms cancel, so<br>
        p<sub>A</sub> − p<sub>B</sub> = (ρ<sub>Hg</sub> − ρ)gh = (13 550 − ${fl[1]}) × 9.81 × ${hm / 1000} = ${FM.sig(dp * 1000, 4)} Pa = <b>${FM.sig(dp, 4)} kPa</b>.<br>
        A common error is to forget the “− ρ” term: the column of pipe fluid above the mercury also has weight.`
    };
  } });

FM.add({ lo: '2.5', short: 'Mass balances', kind: 'Tank balance', title: 'Will the tank overflow?',
  goal: 'Write steady and unsteady mass balances using ṁ = ρQ = ρVA.',
  build() {
    const D = FM.rand(1.5, 3, 0.1), d = FM.pick([0.05, 0.065, 0.08, 0.1]), V = FM.rand(1.2, 3, 0.1);
    const Qout = V * Math.PI * d * d / 4;
    const Qin = Qout * FM.pick([FM.rand(0.5, 0.85), FM.rand(1.15, 1.6)]);
    const QinL = +(Qin * 1000).toFixed(1);
    const A = Math.PI * D * D / 4, rho = 1000;
    const dhdt = (QinL / 1000 - Qout) / A;
    const h0 = FM.rand(1, 2, 0.1), H = 3;
    const fill = dhdt > 0;
    const t = fill ? (H - h0) / dhdt : h0 / -dhdt;
    return {
      intro: `A cylindrical water tank (diameter <b>${D} m</b>, height ${H} m) receives <b>${QinL} L/s</b>. Water leaves through a pipe of inner diameter <b>${d * 1000} mm</b> at an average velocity of <b>${V} m/s</b>, held constant by a control valve. The level is now <b>${h0} m</b>. Take ρ = 1000 kg/m³.` +
        FM.svg(320, 200, `<rect x="90" y="30" width="140" height="150" fill="none" stroke="#456" stroke-width="2"/><rect x="92" y="${180 - h0 / H * 150}" width="136" height="${h0 / H * 150 - 2}" fill="#cfe6fb"/>
        <path d="M20 20 H120 V40" fill="none" stroke="#2f6db5" stroke-width="5"/><text x="20" y="14" font-size="12">Q<tspan font-size="9">in</tspan> = ${QinL} L/s</text>
        <path d="M230 165 H310" stroke="#2f6db5" stroke-width="5"/><text x="240" y="155" font-size="12">V = ${V} m/s</text><text x="98" y="${175 - h0 / H * 150}" font-size="12">h = ${h0} m</text>`, 'tank'),
      parts: [
        { type: 'num', fields: [
          { label: 'Mass flow in, ṁ<sub>in</sub>', unit: 'kg/s', ans: QinL },
          { label: 'Mass flow out, ṁ<sub>out</sub> = ρVA', unit: 'kg/s', ans: Qout * rho },
          { label: 'Rate of level change dh/dt (+ rising)', unit: 'mm/s', ans: dhdt * 1000, tol: 0.03 }] },
        { type: 'choice', q: 'What happens next?', opts: [`The tank overflows in about ${FM.sig(t / 60, 2)} min`, `The tank empties in about ${FM.sig(t / 60, 2)} min`, 'The level stays steady'], ans: fill ? 0 : 1 },
        { type: 'num', q: 'What inflow would hold the level <b>steady</b>?', fields: [{ label: 'Q<sub>in</sub> for steady state', unit: 'L/s', ans: Qout * 1000 }] }],
      solution: `Unsteady mass balance on the tank: d(ρAh)/dt = ṁ<sub>in</sub> − ṁ<sub>out</sub>, so <b>dh/dt = (Q<sub>in</sub> − Q<sub>out</sub>)/A</b>.<br>
        ṁ<sub>in</sub> = ρQ = 1000 × ${QinL / 1000} = <b>${FM.sig(QinL, 4)} kg/s</b>.<br>Q<sub>out</sub> = V·πd²/4 = ${V} × π × ${d}²/4 = ${FM.sig(Qout, 4)} m³/s, so ṁ<sub>out</sub> = <b>${FM.sig(Qout * rho, 4)} kg/s</b>.<br>
        A = π${D}²/4 = ${FM.sig(A, 4)} m², so dh/dt = (${FM.sig(QinL / 1000, 4)} − ${FM.sig(Qout, 4)})/${FM.sig(A, 4)} = <b>${FM.sig(dhdt * 1000, 3)} mm/s</b>.<br>
        ${fill ? `It rises the remaining ${FM.sig(H - h0, 2)} m in ${FM.sig(t, 3)} s ≈ ${FM.sig(t / 60, 2)} min, so it <b>overflows</b>.` : `It drains ${h0} m in ${FM.sig(t, 3)} s ≈ ${FM.sig(t / 60, 2)} min, so it <b>empties</b>.`}
        At steady state dh/dt = 0, so Q<sub>in</sub> = Q<sub>out</sub> = <b>${FM.sig(Qout * 1000, 4)} L/s</b>.`
    };
  } });
