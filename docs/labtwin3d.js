import * as THREE from "three";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js";

function stage(box, ratio, cam, target) {
  const W = box.clientWidth || 600, H = Math.round(W * ratio);
  box.style.height = H + "px"; box.style.position = "relative";
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)); r.setSize(W, H, false); r.domElement.style.cssText = "width:100%;height:100%;display:block";
  box.innerHTML = ""; box.appendChild(r.domElement);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, W / H, 0.01, 50);
  camera.position.set(...cam);
  const ctl = new OrbitControls(camera, r.domElement); ctl.target.set(...target); ctl.enableDamping = true; ctl.update();
  scene.add(new THREE.AmbientLight(0xffffff, 0.75)); const d = new THREE.DirectionalLight(0xffffff, 0.8); d.position.set(2, 3, 2); scene.add(d);
  const floor = new THREE.GridHelper(4, 16, 0xbfc8d4, 0xdfe5ec); floor.position.y = -0.001; scene.add(floor);
  const hint = document.createElement("div"); hint.textContent = "drag to rotate · scroll to zoom";
  hint.style.cssText = "position:absolute;right:8px;bottom:6px;font:11px system-ui;color:#5b6775;pointer-events:none"; box.appendChild(hint);
  let dirty = true;
  ctl.addEventListener("change", () => { dirty = true; });
  const api = { scene, camera, r, ctl, box, draw() { dirty = true; },
    resize() { const W2 = box.clientWidth; if (!W2) return; const H2 = Math.round(W2 * ratio); box.style.height = H2 + "px"; r.setSize(W2, H2, false); camera.aspect = W2 / H2; camera.updateProjectionMatrix(); dirty = true; } };
  (function loop() { if (box.offsetParent !== null && !document.hidden) { ctl.update(); if (dirty) { dirty = false; r.render(scene, camera); } } requestAnimationFrame(loop); })();
  window.addEventListener("resize", () => api.resize());
  return api;
}
const glass = () => new THREE.MeshPhysicalMaterial({ color: 0xcfe6f7, transparent: true, opacity: 0.22, roughness: 0.1, side: THREE.DoubleSide, depthWrite: false });
const water = (o) => new THREE.MeshStandardMaterial({ color: 0x3d8fd6, transparent: true, opacity: o || 0.7 });

/* Lab 3: glass pipe with dye particles. Particle: {x:0..1, r:-1..1, a: azimuth} */
export function pipe(box) {
  const S = stage(box, 0.5, [0.9, 0.5, 2.0], [0.85, 0, 0]);
  const Lp = 1.8, R = 0.1;
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(R, R, Lp, 32, 1, true), glass()); tube.rotation.z = Math.PI / 2; tube.position.x = Lp / 2; S.scene.add(tube);
  const tank = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.4, 0.4), glass()); tank.position.set(-0.17, 0, 0); S.scene.add(tank);
  const tw = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.3, 0.38), water(0.5)); tw.position.set(-0.17, -0.04, 0); S.scene.add(tw);
  const N = 2600, pos = new Float32Array(N * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xd1202e, size: 0.016, sizeAttenuation: true, transparent: true, opacity: 0.85 }));
  pts.frustumCulled = false; S.scene.add(pts);
  const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.2, 8), new THREE.MeshStandardMaterial({ color: 0xc0392b })); needle.rotation.z = Math.PI / 2; needle.position.set(0.05, 0, 0); S.scene.add(needle);
  return { S, update(P) { const n = Math.min(N, P.length); for (let i = 0; i < n; i++) { const q = P[i]; if (q.a === undefined) q.a = Math.random() * 6.283; pos[3 * i] = q.x * Lp; pos[3 * i + 1] = q.r * R * 0.94 * Math.cos(q.a); pos[3 * i + 2] = q.r * R * 0.94 * Math.sin(q.a); }
    geo.setDrawRange(0, n); geo.attributes.position.needsUpdate = true; S.draw(); } };
}

/* Lab 2: tank with water level and outlet tube / siphon */
export function tank(box) {
  const S = stage(box, 0.8, [1.6, 0.9, 2.2], [0.1, 0.2, 0]);
  const Rt = 0.15, Ht = 0.6;
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(Rt, Rt, Ht, 40, 1, true), glass()); shell.position.y = Ht / 2; S.scene.add(shell);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(Rt, Rt, 0.01, 40), new THREE.MeshStandardMaterial({ color: 0x8b97a7 })); S.scene.add(base);
  const wat = new THREE.Mesh(new THREE.CylinderGeometry(Rt * 0.99, Rt * 0.99, 1, 40), water(0.72)); S.scene.add(wat);
  const tubeMat = new THREE.MeshStandardMaterial({ color: 0x5b6775 }); let tubeGroup = new THREE.Group(); S.scene.add(tubeGroup);
  const mark = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.003, 0.02), new THREE.MeshStandardMaterial({ color: 0xE87722 })); mark.position.x = Rt + 0.03; S.scene.add(mark);
  let key = "";
  function setTube(cfg) {
    const k = cfg.mode + cfg.L + cfg.zc + cfg.ze; if (k === key) return; key = k; S.scene.remove(tubeGroup); tubeGroup = new THREE.Group();
    const cyl = (a, b) => { const v = new THREE.Vector3().subVectors(b, a), m = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, v.length(), 12), tubeMat); m.position.copy(a).addScaledVector(v, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().normalize()); tubeGroup.add(m); };
    if (cfg.mode === "tube") { const L = Math.min(cfg.L, 1.0); cyl(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -L, 0)); }
    else { const zc = Math.min(cfg.zc, 0.5), top = 0.4 + zc, xr = 0.4, ze = Math.min(cfg.ze, 0.5); cyl(new THREE.Vector3(0.05, 0.05, 0), new THREE.Vector3(0.05, top, 0)); cyl(new THREE.Vector3(0.05, top, 0), new THREE.Vector3(xr, top, 0)); cyl(new THREE.Vector3(xr, top, 0), new THREE.Vector3(xr, -ze, 0)); }
    S.scene.add(tubeGroup);
  }
  return { S, update(h, cfg) { wat.scale.y = Math.max(h, 0.001); wat.position.y = h / 2; mark.position.y = h; setTube(cfg); S.draw(); } };
}

/* Lab 5: jet hitting a deflector on a weigh-pan */
export function jet(box) {
  const S = stage(box, 0.75, [0.22, 0.16, 0.26], [0, 0.09, 0]);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.04, 24), new THREE.MeshStandardMaterial({ color: 0x8b97a7 })); base.position.y = 0.02; S.scene.add(base);
  const jetMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1, 12), water(0.85)); S.scene.add(jetMesh);
  const spray = new THREE.Group(); S.scene.add(spray);
  const dMat = new THREE.MeshStandardMaterial({ color: 0x003865, side: THREE.DoubleSide });
  let tk = "", dm = new THREE.Group(); S.scene.add(dm);
  function mkTarget(k) { S.scene.remove(dm); dm = new THREE.Group();
    if (k === "flat") dm.add(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.004, 32), dMat));
    else if (k === "cone") { const c = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.04, 32, 1, true), dMat); c.position.y = 0.02; dm.add(c); }
    else { const h = new THREE.Mesh(new THREE.SphereGeometry(0.045, 32, 16, 0, 6.283, Math.PI / 2, Math.PI / 2), dMat); h.position.y = 0.045; dm.add(h); }
    S.scene.add(dm); }
  return { S, update(Q, k, imb) { if (k !== tk) { tk = k; mkTarget(k); }
    const s = 0.035 + 0.04, py = 0.04 + s + Math.max(-0.01, Math.min(0.01, -imb * 0.006)); dm.position.y = py - (k === "cone" ? 0.02 : k === "hemi" ? 0.045 : 0);
    const jh = py - 0.04; jetMesh.scale.y = jh; jetMesh.position.y = 0.04 + jh / 2; jetMesh.scale.x = jetMesh.scale.z = 0.6 + Q * 2;
    while (spray.children.length) spray.remove(spray.children[0]);
    const n = 14, ang = k === "flat" ? 0 : k === "cone" ? 0.45 : 1.2;
    for (let i = 0; i < n; i++) { const a = i / n * 6.283, len = 0.04 + Q * 0.06, dir = new THREE.Vector3(Math.cos(a) * 0.05, -Math.sin(ang) * 0.05, Math.sin(a) * 0.05);
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.0015, 0.0015, len, 6), water(0.7)); m.position.set(Math.cos(a) * 0.06, py - 0.004, Math.sin(a) * 0.06);
      m.rotation.z = Math.PI / 2; m.rotation.y = -a; if (ang > 0) m.rotation.x = 0; spray.add(m); }
    S.draw(); } };
}
window.LT3 = { pipe, tank, jet, THREE }; window.dispatchEvent(new Event("lt3-ready"));
