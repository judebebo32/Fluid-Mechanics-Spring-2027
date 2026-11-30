FM.module(1, { title: 'Introduction to Fluid Mechanics and Fluid Properties', intro: 'Five challenges, one per learning outcome: decide what counts as a fluid, think like a molecule, identify a mystery liquid, read a rheogram, and pick the properties an engineer really needs. <br>🌀 Want to see viscosity in action first? Try the <a href="viscosity-explorer.html"><b>Viscosity Explorer</b></a>: push, heat and race Newtonian and non-Newtonian fluids.' });

FM.add({ lo: '1.1', short: 'Fluid vs solid', kind: 'Sort it', title: 'Fluid or solid? Judge by the response to shear',
  goal: 'Explain what makes a material a fluid and distinguish fluids from solids.', random: false,
  build() { return {
    intro: 'The defining test is <b>how a material responds to a shear stress</b>. Sort each statement or example.',
    parts: [
      { type: 'sort', bins: ['Fluid', 'Solid'], items: [
        ['Keeps deforming for as long as any shear stress acts, however small', 0],
        ['Under a shear stress, deforms to a new shape and then stops', 1],
        ['Shear stress depends on the <i>rate</i> of deformation', 0],
        ['Shear stress depends on the <i>amount</i> of deformation (strain)', 1],
        ['Cannot stay at rest while a shear stress acts on it', 0],
        ['Holds a shear stress while at rest, like a loaded steel beam', 1],
        ['Honey slowly spreading across a tilted plate', 0],
        ['A steel ruler bent slightly springs back when released', 1],
        ['Air flowing over an aircraft wing', 0]] },
      { type: 'choice', q: 'A fluid is completely at rest in a tank. What is the shear stress inside it?',
        opts: ['Zero everywhere', 'Equal to the pressure', 'Largest at the bottom of the tank', 'It depends on the viscosity'], ans: 0,
        why: 'If any shear stress acted, the fluid would deform continuously and so could not be at rest. Only normal stress (pressure) acts in a static fluid.' }],
    solution: 'A <b>fluid</b> deforms continuously under any shear stress, so its stress is tied to the <i>rate</i> of strain (τ = μ du/dy for a Newtonian fluid). A <b>solid</b> deforms by a finite amount and reaches equilibrium, so its stress is tied to the strain itself. A fluid at rest therefore carries no shear stress at all; only pressure acts.'
  }; } });

FM.add({ lo: '1.2', short: 'Liquids vs gases', kind: 'Molecule thinking', title: 'Liquid, gas, or both? Think at the molecular scale',
  goal: 'Differentiate liquids and gases using molecular behaviour.', random: false,
  build() { return {
    intro: 'Sort each property. Use <b>Both</b> when it is true of every fluid.',
    parts: [
      { type: 'sort', bins: ['Liquid', 'Gas', 'Both'], items: [
        ['Molecules closely packed, with strong intermolecular forces', 0],
        ['Molecules far apart, with weak intermolecular forces', 1],
        ['Forms a free surface in an open container', 0],
        ['Expands to fill any container completely', 1],
        ['Density changes a lot with pressure (highly compressible)', 1],
        ['Usually treated as incompressible in engineering problems', 0],
        ['Viscosity falls as temperature rises', 0],
        ['Viscosity rises as temperature rises', 1],
        ['Deforms continuously under a shear stress', 2],
        ['Has no fixed shape of its own', 2]] },
      { type: 'choice', q: 'Why does the viscosity of <b>air</b> increase when it is heated?',
        opts: ['Faster molecules carry more momentum between fluid layers', 'Intermolecular attraction becomes stronger', 'The air becomes denser', 'Heating makes the gas behave like a liquid'], ans: 0,
        why: 'In a gas, viscosity comes from molecules carrying momentum between layers. Hotter molecules move faster and exchange more momentum. In a liquid, viscosity comes from cohesive forces, which weaken on heating, so liquid viscosity falls.' }],
    solution: 'Liquids: closely packed molecules, strong cohesion, a free surface, nearly incompressible, and viscosity that falls with T. Gases: widely spaced molecules, fill their container, very compressible, and viscosity that rises with T because momentum transfer is by molecular motion. Both are fluids, so both deform continuously under shear and have no fixed shape.'
  }; } });

FM.add({ lo: '1.3', short: 'ρ, v, γ, SG', kind: 'Mystery liquid lab', title: 'Identify the mystery liquid from a lab measurement',
  goal: 'Define and calculate density, specific volume, specific weight and specific gravity.',
  build() {
    const liquids = [['ethanol', 789], ['light machine oil', 880], ['water', 998], ['seawater', 1025], ['glycerin', 1260], ['mercury', 13546]];
    const L = FM.pick(liquids);
    const V = FM.pick([50, 100, 150, 200, 250]);            // mL
    const rho = L[1] * FM.rand(0.995, 1.005);
    const m = +(rho * V / 1000).toFixed(1);                  // g
    const rhoC = m / V * 1000;                               // kg/m3  (g/mL * 1000)
    const g = FM.g;
    const opts = liquids.map(x => `${x[0]} (ρ ≈ ${x[1]} kg/m³)`);
    return {
      intro: `A student pours a liquid into a graduated cylinder. Its volume is <b>${V} mL</b> and the liquid's mass is <b>${m} g</b> (the empty cylinder's mass has already been subtracted).` +
        FM.svg(260, 150, `<rect x="95" y="10" width="70" height="130" rx="6" fill="none" stroke="#567" stroke-width="2"/>
          <rect x="97" y="${140 - Math.min(120, V / 2.2)}" width="66" height="${Math.min(120, V / 2.2) - 2}" fill="#cfe6fb"/>
          ${[0, 1, 2, 3, 4, 5].map(i => `<line x1="95" x2="108" y1="${138 - i * 22}" y2="${138 - i * 22}" stroke="#567"/>`).join('')}
          <text x="175" y="${145 - Math.min(120, V / 2.2)}" font-size="13" fill="#003865">${V} mL</text>
          <text x="10" y="80" font-size="13" fill="#003865">m = ${m} g</text>`, 'graduated cylinder'),
      parts: [
        { type: 'num', q: 'Use ρ<sub>water,ref</sub> = 1000 kg/m³ and g = 9.81 m/s².', fields: [
          { label: 'Density ρ', unit: 'kg/m³', ans: rhoC },
          { label: 'Specific volume v', unit: 'm³/kg', ans: 1 / rhoC },
          { label: 'Specific weight γ', unit: 'N/m³', ans: rhoC * g },
          { label: 'Specific gravity SG', unit: '–', ans: rhoC / 1000 }] },
        { type: 'choice', q: 'Which liquid is it most likely to be?', opts, ans: liquids.indexOf(L) }],
      solution: `ρ = m/V = ${m} g ÷ ${V} mL = ${(m / V).toFixed(4)} g/mL = <b>${FM.sig(rhoC, 4)} kg/m³</b> (1 g/mL = 1000 kg/m³).<br>
        v = 1/ρ = <b>${FM.sig(1 / rhoC, 4)} m³/kg</b>.<br>γ = ρg = ${FM.sig(rhoC, 4)} × 9.81 = <b>${FM.sig(rhoC * g, 4)} N/m³</b>.<br>
        SG = ρ/ρ<sub>water</sub> = <b>${FM.sig(rhoC / 1000, 4)}</b>, which matches <b>${L[0]}</b>.<br>
        Unit trap: mL is 10<sup>−6</sup> m³ and g is 10<sup>−3</sup> kg, so g/mL × 1000 gives kg/m³.`
    };
  } });

FM.add({ lo: '1.4', short: 'Viscosity & rheology', kind: 'Rheometer simulation', title: 'Read the rheometer: classify four mystery fluids',
  goal: 'Explain viscosity and distinguish Newtonian from non-Newtonian behaviour.',
  build() {
    const types = FM.shuffle([
      { name: 'Newtonian', K: FM.rand(0.8, 1.4), n: 1, ty: 0 },
      { name: 'Shear-thinning (pseudoplastic)', K: FM.rand(4, 6), n: 0.45, ty: 0 },
      { name: 'Shear-thickening (dilatant)', K: FM.rand(0.05, 0.09), n: 1.7, ty: 0 },
      { name: 'Bingham plastic', K: FM.rand(0.4, 0.7), n: 1, ty: FM.rand(25, 45) }]);
    const letters = ['A', 'B', 'C', 'D'], colors = ['#2f6db5', '#E87722', '#1d7a46', '#8e44ad'];
    const tau = (t, g) => t.ty + t.K * Math.pow(g, t.n);
    const bins = ['Newtonian', 'Shear-thinning (pseudoplastic)', 'Shear-thickening (dilatant)', 'Bingham plastic'];
    const newt = types.find(t => t.name === 'Newtonian');
    return {
      intro: 'A rotational rheometer measures shear stress τ as the shear rate du/dy is increased. Drag the slider to read τ for each fluid, and watch the <b>apparent viscosity</b> τ/(du/dy).',
      parts: [
        { type: 'sim', mount(host) {
          const W = 420, H = 260, gx = x => 50 + x / 100 * 350, gy = y => 230 - y / 200 * 210;
          const curves = types.map((t, i) => { let d = ''; for (let g = 0; g <= 100; g += 2) d += (g ? 'L' : 'M') + gx(g).toFixed(1) + ' ' + gy(Math.min(tau(t, g), 200)).toFixed(1); return `<path d="${d}" fill="none" stroke="${colors[i]}" stroke-width="2.5"/><text x="${gx(100) + 4}" y="${gy(Math.min(tau(t, 100), 200)) + 4}" font-size="13" font-weight="700" fill="${colors[i]}">${letters[i]}</text>`; }).join('');
          host.innerHTML = `<div class="sim"><div>${FM.svg(W, H, `<line x1="50" y1="230" x2="400" y2="230" stroke="#333"/><line x1="50" y1="20" x2="50" y2="230" stroke="#333"/>
            <text x="225" y="255" font-size="12" text-anchor="middle">shear rate du/dy (1/s)</text><text x="14" y="125" font-size="12" transform="rotate(-90 14 125)" text-anchor="middle">shear stress τ (Pa)</text>
            ${[0, 50, 100, 150, 200].map(v => `<text x="44" y="${gy(v) + 4}" font-size="10" text-anchor="end">${v}</text>`).join('')}
            ${[0, 25, 50, 75, 100].map(v => `<text x="${gx(v)}" y="244" font-size="10" text-anchor="middle">${v}</text>`).join('')}
            ${curves}<line id="cur" x1="0" x2="0" y1="20" y2="230" stroke="#999" stroke-dasharray="4 3"/>`, 'rheogram')}</div>
            <div class="ctrl"><label>Shear rate <span class="val" id="gv"></span><input type="range" min="1" max="100" value="40" id="gs"></label><div class="readout" id="ro"></div></div></div>`;
          const s = host.querySelector('#gs'), ro = host.querySelector('#ro'), cur = host.querySelector('#cur'), gv = host.querySelector('#gv');
          const upd = () => { const g = +s.value; gv.textContent = g + ' 1/s'; cur.setAttribute('x1', gx(g)); cur.setAttribute('x2', gx(g));
            ro.innerHTML = types.map((t, i) => `<span style="color:${['#8fc1ff', '#ffb877', '#8fe0ae', '#d3a6ef'][i]}">${letters[i]}</span>: τ = ${tau(t, g).toFixed(1)} Pa, τ/γ̇ = ${(tau(t, g) / g).toFixed(3)} Pa·s`).join('<br>'); };
          s.oninput = upd; upd();
        } },
        { type: 'sort', q: 'Classify each fluid.', bins, items: types.map((t, i) => [`Fluid ${letters[i]}`, bins.indexOf(t.name)]) },
        { type: 'num', q: 'Use the readout to find the dynamic viscosity of the Newtonian fluid.', fields: [{ label: 'μ of the Newtonian fluid', unit: 'Pa·s', ans: newt.K, tol: 0.03 }] }],
      solution: `Look at the <b>apparent viscosity</b> τ/γ̇ as the shear rate rises:<br>
        • Newtonian (fluid ${letters[types.indexOf(newt)]}): a straight line through the origin, so τ/γ̇ is constant = μ = <b>${newt.K.toFixed(3)} Pa·s</b>.<br>
        • Shear-thinning (fluid ${letters[types.findIndex(t => t.n < 1)]}): concave down, so τ/γ̇ <i>falls</i> as γ̇ rises (ketchup, paint, blood).<br>
        • Shear-thickening (fluid ${letters[types.findIndex(t => t.n > 1)]}): concave up, so τ/γ̇ <i>rises</i> (a cornstarch slurry).<br>
        • Bingham plastic (fluid ${letters[types.findIndex(t => t.ty > 0)]}): a straight line with a non-zero intercept, the <b>yield stress</b> τ<sub>y</sub> ≈ ${types.find(t => t.ty > 0).ty.toFixed(0)} Pa, which must be exceeded before it flows (toothpaste, mayonnaise).`
    };
  } });

FM.add({ lo: '1.5', short: 'Which property matters?', kind: 'Engineer’s choice', title: 'Five jobs, five property lists: what does the engineer really need?',
  goal: 'Select the fluid properties that matter for a given engineering problem.', random: false,
  build() {
    const P = ['Density ρ (or specific weight γ)', 'Viscosity μ', 'Surface tension σ', 'Vapour pressure p<sub>v</sub>', 'Bulk modulus K'];
    return {
      intro: 'For each job, select <b>every</b> property you would need to look up. Do not select properties that play no role.',
      parts: [
        { type: 'choice', q: '1. Pressure at the bottom of a 12 m tall water storage tank.', opts: P, ans: [0], why: 'Hydrostatics: p = p₀ + ρgh. Viscosity plays no role in a fluid at rest.' },
        { type: 'choice', q: '2. Pressure drop when pumping crude oil through a 40 km pipeline.', opts: P, ans: [0, 1], why: 'Friction depends on Re = ρVD/μ and on the kinetic energy ρV²/2, so both ρ and μ are needed.' },
        { type: 'choice', q: '3. How high water rises in the 0.2 mm pores of a soil sample.', opts: P, ans: [0, 2], why: 'Capillary rise h = 4σcosθ/(ρgD): surface tension pulls the water up and gravity (ρg) resists.' },
        { type: 'choice', q: '4. Whether a pump drawing 80 °C water from an open tank will cavitate.', opts: P, ans: [0, 3], why: 'Cavitation starts when the local absolute pressure falls to p<sub>v</sub>. NPSH also needs ρg to convert pressures to heads. Hot water has a high p<sub>v</sub>.' },
        { type: 'choice', q: '5. The pressure surge (water hammer) when a valve is slammed shut on a long water main.', opts: P, ans: [0, 4], why: 'The pressure wave travels at c = √(K/ρ), and the surge is Δp ≈ ρcΔV, so it needs K and ρ.' }],
      solution: '1: ρ only (hydrostatics). 2: ρ and μ (Reynolds number and friction). 3: σ and ρ (capillary rise). 4: p<sub>v</sub> and ρ (cavitation/NPSH). 5: K and ρ (wave speed √(K/ρ)). The habit to build is to ask <i>which physical effect controls the answer</i> and then fetch only the properties that appear in that equation, quoted at the right temperature.'
    };
  } });
