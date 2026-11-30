/* 3D views for the Module 1 Viscosity Explorer (three.js, bundled in ./vendor). */
import * as THREE from 'three';
import { OrbitControls } from './vendor/OrbitControls.js';

const LAB = window.LAB, $ = id => document.getElementById(id);
const hasGL = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
if (!hasGL) { // no 3D support: fall back to the 2D views
  document.querySelector('#v1seg [data-v="2d"]').click(); document.querySelector('#v3seg [data-v="2d"]').click();
  ['v1seg', 'v3seg'].forEach(id => { $(id).querySelector('[data-v="3d"]').disabled = true; $(id).title = '3D view needs WebGL, which this browser has turned off'; });
  throw new Error('WebGL unavailable: using 2D views');
}

function makeView(host, camPos, target) {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  host.appendChild(r.domElement);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
  cam.position.set(...camPos);
  const ctl = new OrbitControls(cam, r.domElement);
  ctl.target.set(...target); ctl.enableDamping = true; ctl.minDistance = 4; ctl.maxDistance = 30; ctl.maxPolarAngle = Math.PI * 0.49;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8899aa, 1.1));
  const sun = new THREE.DirectionalLight(0xffffff, 1.2); sun.position.set(5, 10, 7); scene.add(sun);
  const v = { r, scene, cam, ctl, host };
  v.resize = () => { const w = host.clientWidth, h = host.clientHeight; if (!w) return; v._w = w; v._h = h; r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  v.resize(); window.addEventListener('resize', v.resize);
  return v;
}
function stripeTex(c1, c2, n = 8, horiz = false) {
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const g = cv.getContext('2d');
  g.fillStyle = c1; g.fillRect(0, 0, 256, 256); g.fillStyle = c2;
  for (let i = 0; i < n; i++) horiz ? g.fillRect(0, i * 256 / n, 256, 256 / n / 2.4) : g.fillRect(i * 256 / n, 0, 256 / n / 2.4, 256);
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function label(text, color = '#1b2430', size = 44) {
  const cv = document.createElement('canvas'), g = cv.getContext('2d'); g.font = `600 ${size}px system-ui`;
  cv.width = Math.ceil(g.measureText(text).width) + 20; cv.height = size + 18;
  g.font = `600 ${size}px system-ui`; g.fillStyle = color; g.textBaseline = 'middle'; g.fillText(text, 10, cv.height / 2);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
  s.scale.set(cv.width / cv.height * 0.32, 0.32, 1); s.renderOrder = 10; return s;
}
const speedColor = f => new THREE.Color().setHSL(0.62 - 0.62 * Math.min(1, Math.max(0, f)), 0.85, 0.5); // blue (slow) → red (fast)
const visualGamma = g => g <= 0 ? 0 : Math.min(2.4, 0.35 * Math.log10(1 + g * 3) + 0.004 * g); // same mapping as the 2D view

/* =================== 3D SHEAR CELL =================== */
const LX = 7, H = 2, DZ = 3;
const V1 = makeView($('cell3d'), [5.2, 4.6, 8.4], [0, 1, 0]);
{
  const { scene } = V1;
  const floor = new THREE.Mesh(new THREE.BoxGeometry(LX + 0.8, 0.18, DZ + 0.6), new THREE.MeshStandardMaterial({ color: 0x6b7785, roughness: 0.7 }));
  floor.position.y = -0.09; scene.add(floor);
  const topTex = stripeTex('#003865', '#2c6aa0', 10);
  V1.topTex = topTex;
  const top = new THREE.Mesh(new THREE.BoxGeometry(LX + 0.8, 0.18, DZ + 0.6), new THREE.MeshStandardMaterial({ map: topTex, roughness: 0.5, transparent: true, opacity: 0.92 }));
  top.position.y = H + 0.09; scene.add(top);
  V1.fluidMat = new THREE.MeshPhysicalMaterial({ color: 0x5aa9e6, transparent: true, opacity: 0.22, roughness: 0.15, depthWrite: false, side: THREE.DoubleSide });
  const fluid = new THREE.Mesh(new THREE.BoxGeometry(LX, H, DZ), V1.fluidMat); fluid.position.y = H / 2; scene.add(fluid);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(LX, H, DZ)), new THREE.LineBasicMaterial({ color: 0x33414f, transparent: true, opacity: 0.35 })); edges.position.y = H / 2; scene.add(edges);
  // sliding layers
  V1.layers = [];
  for (let i = 1; i <= 5; i++) {
    const y = H * i / 6, tex = stripeTex('#ffffff00', '#ffffff', 7);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(LX, DZ), new THREE.MeshBasicMaterial({ map: tex, color: 0xffffff, transparent: true, opacity: 0.45, depthWrite: false, side: THREE.DoubleSide }));
    m.rotation.x = -Math.PI / 2; m.position.y = y; scene.add(m); V1.layers.push({ m, tex, f: y / H });
  }
  // tracer particles
  const N = 900, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { pos[3 * i] = (Math.random() - 0.5) * LX; pos[3 * i + 1] = Math.random() * H; pos[3 * i + 2] = (Math.random() - 0.5) * DZ; }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); pg.setAttribute('color', new THREE.BufferAttribute(col, 3));
  V1.pts = new THREE.Points(pg, new THREE.PointsMaterial({ size: 0.075, vertexColors: true })); scene.add(V1.pts);
  // dye sheet (y–z plane that shears)
  const dg = new THREE.PlaneGeometry(DZ, H, 4, 24); dg.rotateY(Math.PI / 2); dg.translate(0, H / 2, 0);
  V1.dyeBase = dg.attributes.position.array.slice();
  V1.dye = new THREE.Mesh(dg, new THREE.MeshStandardMaterial({ color: 0xE87722, transparent: true, opacity: 0.85, side: THREE.DoubleSide, roughness: 0.4 }));
  scene.add(V1.dye); V1.dyeShift = 0;
  // velocity-profile arrows on the front face
  V1.arrows = [];
  for (let i = 1; i <= 6; i++) { const a = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(1.6, H * i / 6, DZ / 2 + 0.02), 0.5, 0x2f6db5, 0.16, 0.1); scene.add(a); V1.arrows.push({ a, f: i / 6 }); }
  V1.profile = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(1.6, 0, DZ / 2 + 0.02), new THREE.Vector3(1.6, H, DZ / 2 + 0.02)]), new THREE.LineBasicMaterial({ color: 0x2f6db5 }));
  scene.add(V1.profile);
  // push arrow
  V1.push = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(-LX / 2 - 0.3, H + 0.45, 0), 1, 0xE87722, 0.35, 0.22); scene.add(V1.push);
  const l1 = label('F = τA (push)', '#c65a0a'); l1.position.set(-LX / 2 + 0.9, H + 0.85, 0); scene.add(l1);
  const l2 = label('moving plate'); l2.position.set(LX / 2 - 0.6, H + 0.5, -DZ / 2); scene.add(l2);
  const l3 = label('fixed plate'); l3.position.set(LX / 2 - 0.5, -0.45, DZ / 2); scene.add(l3);
  const l4 = label('u(y)', '#2f6db5'); l4.position.set(1.9, -0.3, DZ / 2 + 0.05); scene.add(l4);
  const key = document.createElement('div'); key.className = 'key'; key.innerHTML = 'Particle colour = local speed: <span style="color:#2f55d6">■ slow</span> → <span style="color:#d63a2f">■ fast</span>'; $('cell3d').appendChild(key);
}
$('dye').addEventListener('click', () => { V1.dyeShift = 0; });
let lastKey = '';
function step1(dt) {
  const s = LAB.state1(), f = s.f, gv = visualGamma(s.g), U = gv * H * 0.85; // top-plate speed in scene units/s
  if (lastKey !== f.name) { lastKey = f.name; V1.fluidMat.color.set(f.gas ? '#cfe0f0' : f.col); V1.fluidMat.opacity = f.gas ? 0.1 : 0.26; V1.dyeShift = 0; }
  V1.topTex.offset.x -= U * dt / (LX + 0.8) * 1.0;
  V1.layers.forEach(L => { L.tex.offset.x -= U * L.f * dt / LX; L.m.material.color.copy(speedColor(L.f * gv / 2.4 * 1.6)); L.m.material.opacity = U > 0 ? 0.42 : 0.18; });
  const p = V1.pts.geometry.attributes.position, c = V1.pts.geometry.attributes.color;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), u = U * y / H; let x = p.getX(i) + u * dt; if (x > LX / 2) x -= LX; p.setX(i, x);
    const col = speedColor(U > 0 ? (y / H) * Math.min(1, 0.35 + gv / 2.4) : 0); c.setXYZ(i, col.r, col.g, col.b);
  }
  p.needsUpdate = true; c.needsUpdate = true;
  V1.dyeShift += U * dt; if (V1.dyeShift > LX * 0.8) V1.dyeShift = 0;
  const dp = V1.dye.geometry.attributes.position, base = V1.dyeBase, x0 = -LX * 0.32;
  for (let i = 0; i < dp.count; i++) { const y = base[3 * i + 1]; dp.setX(i, x0 + V1.dyeShift * y / H); }
  dp.needsUpdate = true; V1.dye.geometry.computeVertexNormals();
  const scale = 0.25 + 1.4 * gv / 2.4;
  V1.arrows.forEach(A => { const L = U > 0 ? Math.max(0.02, scale * A.f) : 0.001; A.a.setLength(L, Math.min(0.16, L * 0.5 + 0.01), 0.1); A.a.visible = U > 0; });
  V1.profile.geometry.setFromPoints([new THREE.Vector3(1.6, 0, DZ / 2 + 0.02), new THREE.Vector3(1.6 + (U > 0 ? scale : 0), H, DZ / 2 + 0.02)]);
  V1.push.setLength(0.4 + 2.4 * (+$('tau').value / 1000), 0.35, 0.22);
  const cat = LAB.CAT[f.cat];
  $('cap1').innerHTML = `${f.name} · <span style="color:${cat[2]}">${cat[0]}</span> · τ = ${s.t.toPrecision(3)} Pa` + (s.g > 0 ? ` · du/dy = ${s.g.toPrecision(3)} s⁻¹` : s.t > 0 ? ' · <span class="stuck">STUCK: τ below the yield stress</span>' : ' · no push');
}

/* =================== 3D POUR RACE =================== */
const RL = 7, LW = 0.95, GAP = 0.35;
const V3 = makeView($('race3d'), [1.2, 4.8, 12], [0, 1.5, 0]);
{
  const { scene } = V3;
  V3.ramp = new THREE.Group(); scene.add(V3.ramp);
  const width = 4 * LW + 5 * GAP;
  const deck = new THREE.Mesh(new THREE.BoxGeometry(RL + 0.6, 0.16, width), new THREE.MeshStandardMaterial({ color: 0x9aa6b4, roughness: 0.6 }));
  deck.position.set(RL / 2, -0.08, 0); V3.ramp.add(deck);
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.02, width), new THREE.MeshStandardMaterial({ map: stripeTex('#111111', '#ffffff', 8, true) }));
  fin.position.set(RL, 0.01, 0); V3.ramp.add(fin);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(9, 64), new THREE.MeshStandardMaterial({ color: 0xe6ebf1 })); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.2; scene.add(ground);
  V3.support = new THREE.Group(); [-1, 1].forEach(sg => { const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1, 0.18), new THREE.MeshStandardMaterial({ color: 0x8a96a3 })); post.position.z = sg * width * 0.4; V3.support.add(post); }); scene.add(V3.support);
  V3.lanes = [];
  for (let i = 0; i < 4; i++) {
    const z = -width / 2 + GAP + LW / 2 + i * (LW + GAP);
    const groove = new THREE.Mesh(new THREE.BoxGeometry(RL, 0.01, LW), new THREE.MeshStandardMaterial({ color: 0xffffff })); groove.position.set(RL / 2, 0.005, z); V3.ramp.add(groove);
    const mat = new THREE.MeshPhysicalMaterial({ color: 0x5aa9e6, roughness: 0.12, clearcoat: 1, transmission: 0, transparent: true, opacity: 0.95 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(1, 0.22, LW * 0.92), mat); body.position.set(0.5, 0.11, z);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(LW * 0.46, LW * 0.46, 0.22, 24, 1, false, 0, Math.PI), mat);
    cap.position.set(0, 0.11, z); V3.ramp.add(body); V3.ramp.add(cap);
    const res = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.7, LW * 0.95), mat.clone()); res.position.set(-0.3, 0.35, z); V3.ramp.add(res);
    V3.lanes.push({ z, mat, body, cap, res, key: '' });
  }
  const finL = label('finish (0.5 m)', '#1b2430', 40); finL.position.set(RL, 0.6, -width / 2 - 0.2); V3.ramp.add(finL);
}
function setLabel(sprite, text, color) {
  const cv = document.createElement('canvas'), g = cv.getContext('2d'), size = 40; g.font = `600 ${size}px system-ui`;
  cv.width = Math.ceil(g.measureText(text).width) + 20; cv.height = size + 18; g.font = `600 ${size}px system-ui`; g.fillStyle = color; g.textBaseline = 'middle'; g.fillText(text, 10, cv.height / 2);
  sprite.material.map?.dispose(); sprite.material.map = new THREE.CanvasTexture(cv); sprite.material.map.colorSpace = THREE.SRGBColorSpace; sprite.material.needsUpdate = true;
  sprite.scale.set(cv.width / cv.height * 0.34, 0.34, 1);
}
function step3() {
  const th = +$('th').value, rad = th * Math.PI / 180, race = LAB.race();
  V3.ramp.position.set(-RL / 2 * Math.cos(rad), RL * Math.sin(rad) + 0.25, 0);
  V3.ramp.rotation.z = -rad;
  const hi = RL * Math.sin(rad) + 0.2; if (!V3.userMoved) { V3.ctl.target.y += ((hi / 2) - V3.ctl.target.y) * 0.1; V3.cam.position.lerp(new THREE.Vector3(1.2, 4.2 + hi * 0.55, 11 + hi * 0.9), 0.1); } V3.support.scale.y = Math.max(0.05, hi); V3.support.position.set(-RL / 2 * Math.cos(rad), hi / 2 - 0.2, 0);
  V3.lanes.forEach((L, i) => {
    const k = LAB.RACE[i], f = LAB.FL[k];
    if (L.key !== k) { L.key = k; L.mat.color.set(f.col); L.res.material.color.set(f.col); }
    const len = Math.max(0.02, race.x[i] * RL);
    L.body.scale.x = len; L.body.position.x = len / 2; L.cap.position.x = len; L.cap.visible = true;
    L.res.visible = race.x[i] < 1;
    const stuck = LAB.filmV(f, th) <= 0; L.mat.emissive?.set(stuck ? 0x0a3a20 : 0x000000);
  });
  const done = race.done.map(i => LAB.FL[LAB.RACE[i]].name);
  $('cap3').innerHTML = LAB.RACE.map((k, i) => `<span style="color:${LAB.FL[k].col};text-shadow:0 0 1px #0006">■</span> Lane ${i + 1}: ${LAB.FL[k].name}`).join(' &nbsp; ') + `<br>Ramp tilt θ = ${th}°` + (done.length ? ` · finished: ${done.map((n, j) => ['🥇', '🥈', '🥉', '4th'][j] + ' ' + n).join(' ')}` : race.on ? ' · racing…' : ' · press ▶ Start race');
}

/* =================== loop =================== */
let last = performance.now();
function tick(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if ($('p1').classList.contains('on') && window.VIEW.p1 === '3d') { if (V1.host.clientWidth !== V1._w || V1.host.clientHeight !== V1._h) V1.resize(); step1(dt); V1.ctl.update(); V1.r.render(V1.scene, V1.cam); }
  if ($('p3').classList.contains('on') && window.VIEW.p3 === '3d') { if (V3.host.clientWidth !== V3._w || V3.host.clientHeight !== V3._h) V3.resize(); step3(); V3.ctl.update(); V3.r.render(V3.scene, V3.cam); }
  V3.ctl.addEventListener('start', () => { V3.userMoved = true; });
requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
