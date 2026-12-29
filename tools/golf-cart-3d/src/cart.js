// golf_cart: 2018 Polaris GEM e4 research cart, FAU MPCR Lab.
// Units metres. base_link is REP-103 (X forward, Y left, Z up), origin on the ground midway
// between the axles. The root node rotates that into three.js / glTF Y-up.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import bodyData from './body-data.js';

// Body follows the photos of the real cart and Polaris' published e4 size (135 x 55.5 x 73 in, 101 in wheelbase).
// The pack's cart_parameters.xacro says 3.05 / 2.00 / 1.83 m, which cannot make this side profile. It is kept in
// XACRO below untouched. Sensor heights, spacing and yaw come from it; mounts are moved onto the real roof and pillars.
export const SPEC = {
  length: 3.43, width: 1.40, height: 1.855, wheelbase: 2.565, track: 1.27, wheelRadius: 0.305,
  clearance: 0.15, steerRatio: 16, maxRoadDeg: 28, maxHandDeg: 448,
  sensors: {
    lidar_mid360: { p: [0, 0, 2.055], yaw: 0 },
    zed2i:        { p: [0.905, 0, 1.50], yaw: 0 },
    front_cam:    { p: [0.905, -0.15, 1.50], yaw: 0 },
    cam_fl:       { p: [1.055, 0.675, 1.30], yaw: 0.785 },
    cam_fr:       { p: [1.055, -0.675, 1.30], yaw: -0.785 },
    cam_rl:       { p: [-1.335, 0.660, 1.45], yaw: 2.356 },
    cam_rr:       { p: [-1.335, -0.660, 1.45], yaw: -2.356 },
    zed_mini:     { p: [-1.875, 0, 1.160], yaw: Math.PI },
    gnss_front:   { p: [0.40, 0, 1.888], yaw: 0 },
    gnss_rear:    { p: [-0.60, 0, 1.904], yaw: 0 },
    imu_vn100:    { p: [0, 0, 0.30], yaw: 0 },
  },
};
export const XACRO = {
  length: 3.05, width: 1.40, height: 2.00, wheelbase: 1.83, track: 1.27,
  sensors: { lidar_mid360: [0, 0, 2.20], zed2i: [.45, 0, 1.50], front_cam: [.45, -.15, 1.50], cam_fl: [.35, .65, 1.30], cam_fr: [.35, -.65, 1.30], cam_rl: [-.90, .65, 1.30], cam_rr: [-.90, -.65, 1.30], zed_mini: [-1.30, 0, 1.40], gnss_front: [.6, 0, 2.05], gnss_rear: [-.4, 0, 2.05], imu_vn100: [0, 0, .30] },
};
export const BUS_COLOR = { can_dbw: 0xffd400, can_epas: 0x3fd8ff, can_j1939: 0xff6a3d };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const D2R = Math.PI / 180;

function b64(s, T) { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new T(u.buffer); }
function bakedGeometry(d) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(b64(d.p, Int16Array), v => v / 15000), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(Float32Array.from(b64(d.n, Int16Array), v => v / 32767), 3));
  g.setIndex(new THREE.BufferAttribute(b64(d.i, Uint32Array), 1));
  return g;
}
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const std = (color, roughness = .5, metalness = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });

export function createCart() {
  const root = new THREE.Group(); root.name = 'golf_cart';
  const base = new THREE.Group(); base.name = 'base_link'; base.rotation.x = -Math.PI / 2; root.add(base);
  const nodes = {}, skin = [];
  const M = {
    paint: new THREE.MeshPhysicalMaterial({ name: 'navy_gloss', color: 0x0a1c40, roughness: .36, metalness: .3, clearcoat: 1, clearcoatRoughness: .06 }),
    white: new THREE.MeshPhysicalMaterial({ name: 'white_fibreglass', color: 0xe9ebee, roughness: .42, clearcoat: .6, clearcoatRoughness: .2 }),
    black: std(0x0d0e11, .5, .1, { name: 'black_trim' }),
    satin: std(0x16181c, .42, .3, { name: 'satin_black' }),
    seat: std(0x24272d, .75, 0, { name: 'seat_vinyl' }),
    rubber: std(0x0c0c0d, .85, 0, { name: 'tyre' }),
    alloy: std(0x9aa0a8, .3, .9, { name: 'alloy' }),
    alu: std(0xc4c9d0, .35, .9, { name: 'aluminium' }),
    hood: new THREE.MeshPhysicalMaterial({ name: 'hood_plastic', color: 0x14161a, roughness: .55, clearcoat: .25, clearcoatRoughness: .5 }),
    roof: new THREE.MeshPhysicalMaterial({ name: 'roof_white', color: 0xe9ebee, roughness: .4, clearcoat: .6, clearcoatRoughness: .2, side: THREE.DoubleSide }),
    liner: std(0x55585e, .9, 0, { name: 'headliner', side: THREE.DoubleSide }), mat: std(0x101114, .95, 0, { name: 'floor_mat' }),
    frame: std(0x1b1d21, .48, .25, { name: 'frame_black' }), grey: std(0x7d828a, .7, 0, { name: 'dash_grey' }), belt: std(0x5a4f72, .85, 0, { name: 'belt', side: THREE.DoubleSide }),
    gloss: new THREE.MeshPhysicalMaterial({ name: 'gloss_black', color: 0x08090a, roughness: .3, clearcoat: 1 }), machined: std(0xdfe3e8, .25, .85, { name: 'machined' }), chrome: std(0xe6ebf2, .12, 1, { name: 'chrome' }),
    lensClear: new THREE.MeshPhysicalMaterial({ name: 'lens_clear', color: 0xffffff, roughness: .02, transparent: true, opacity: .14, depthWrite: false, clearcoat: 1 }),
    glass: new THREE.MeshPhysicalMaterial({ name: 'glass', color: 0x9fb4c8, roughness: .04, metalness: 0, transparent: true, opacity: .10, depthWrite: false, side: THREE.DoubleSide }),
    lens: new THREE.MeshPhysicalMaterial({ name: 'lens', color: 0xdfe8f2, roughness: .08, metalness: .5, clearcoat: 1 }),
    amber: std(0xff8a1f, .3, 0, { name: 'amber', emissive: 0xff6a00, emissiveIntensity: .35 }),
    red: new THREE.MeshPhysicalMaterial({ name: 'reflector_red', color: 0xc20d12, roughness: .2, clearcoat: 1, emissive: 0x7a0508, emissiveIntensity: .5 }),
    tail: std(0xffe9e4, .3, 0, { name: 'tail_led', emissive: 0xff5a48, emissiveIntensity: .35 }),
    head: std(0xffffff, .3, 0, { name: 'head_led', emissive: 0xdfeaff, emissiveIntensity: .25 }),
  };
  const grp = (name, parent = base) => { const g = new THREE.Group(); g.name = name; parent.add(g); nodes[name] = g; return g; };
  const mesh = (geo, mat, parent, name, isSkin = false) => {
    const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true;
    if (name) { m.name = name; nodes[name] = m; } parent.add(m); if (isSkin) skin.push(m); return m;
  };
  const rbox = (x, y, z, r = .01, s = 3) => new RoundedBoxGeometry(x, y, z, s, Math.min(r, x / 2.01, y / 2.01, z / 2.01));
  const cylAxis = (r, len, axis = 'z', seg = 32, r2 = r) => { const g = new THREE.CylinderGeometry(r2, r, len, seg); if (axis === 'x') g.rotateZ(-Math.PI / 2); if (axis === 'z') g.rotateX(Math.PI / 2); return g; };
  const tube = (pts, r, seg = 60, rs = 12) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), seg, r, rs);
  const at = (m, x, y, z) => { m.position.set(x, y, z); return m; };

  // ---------- body panels (sculpted from the photos, see bake2.py) ----------
  const body = grp('body');
  const baked = (n, mat, parent = body) => mesh(bakedGeometry(bodyData[n]), mat, parent, n, true);
  baked('body_front', M.paint); baked('hood_panel', M.hood); baked('brow_panel', M.paint); baked('body_rear', M.paint);
  const cargo = grp('cargo', body); at(cargo, -1.695, 0, 1.150); cargo.rotation.y = -12 * D2R;   // leans back like the real one
  baked('cargo_box', M.white, cargo);
  const lidHinge = grp('cargo_lid_hinge', cargo); at(lidHinge, .242, 0, 0); const lidM = baked('cargo_lid', M.white, lidHinge); lidM.position.x = -.242;
  for (const y of [-.40, 0, .40]) at(mesh(rbox(.04, .10, .014, .005), M.white, cargo, null, true), .232, y, .036);
  at(mesh(rbox(.035, .035, .018, .005), M.black, cargo, null, true), -.215, 0, .036);
  const sill = grp('sills', body);
  for (const s of [1, -1]) {
    at(mesh(rbox(1.84, .075, .115, .012), M.paint, sill, s > 0 ? 'sill_left' : 'sill_right', true), -.015, s * .655, .238);
    at(mesh(rbox(1.80, .035, .006, .002), M.alu, sill, null, true), -.015, s * .628, .298);
  }
  at(mesh(rbox(1.95, 1.27, .05, .012), M.mat, body, 'floor_pan', true), -.01, 0, .185);

  // ---------- one continuous arch: windshield, roof, rear window ----------
  const AP = [[1.150, 1.000], [1.146, 1.120], [1.108, 1.260], [1.036, 1.400], [.935, 1.530], [.805, 1.645], [.660, 1.727], [.500, 1.778], [.300, 1.800], [0, 1.808], [-.500, 1.808], [-.900, 1.800], [-1.100, 1.786], [-1.235, 1.745], [-1.325, 1.662], [-1.364, 1.550], [-1.366, 1.400], [-1.350, 1.250], [-1.325, 1.080]];
  const archC = new THREE.CatmullRomCurve3(AP.map(([x, z]) => V(x, 0, z)), false, 'centripetal'); archC.arcLengthDivisions = 1200;
  const aP = s => archC.getPointAt(s), aN = s => { const t = archC.getTangentAt(s); return V(-t.z, 0, t.x).multiplyScalar(-1); };   // outward normal
  const sAt = f => { let a = 0, b = 1; const up = f(aP(0)) < 0; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; (f(aP(m)) < 0) === up ? a = m : b = m; } return (a + b) / 2; };
  const zTop = z => .640 - .036 * Math.max(0, Math.min(1, (z - 1.0) / .75));        // half width at the arch, narrower at the roof
  const crown = s => { const p = aP(s); return p.x > .6 ? .085 - .030 * Math.max(0, (p.z - 1.0) / .75) : p.x > -1.1 ? .047 : .034; };
  const smooth = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const crownS = s => { const x = aP(s).x; return x > -.2 ? .047 + smooth(.25, 1.1, x) * .036 : .047 - smooth(-.9, -1.35, x) * .017; };
  /** surface patch between arch fractions s0..s1, u runs across (left to right), lift pushes it along the normal */
  const patch = (s0, s1, hw, lift, nu = 28, nv = 40, flip = false) => {
    const p = [], uv = [], I = [];
    for (let j = 0; j <= nv; j++) { const s = s0 + (s1 - s0) * j / nv, c = aP(s), n = aN(s), k = crownS(s), w = zTop(c.z) - .030; for (let i = 0; i <= nu; i++) { const u = i / nu * 2 - 1, y = -u * w * hw, r = Math.abs(y / w), l = k * (1 - Math.pow(r, 2.3)) + lift - .012; p.push(c.x + n.x * l, y, c.z + n.z * l); uv.push(1 - i / nu, j / nv); } }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; I.push(a, d, b, a, c, d); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
  };
  const sBandLo = sAt(p => p.x - .775), sBandHi = sAt(p => p.x - .545), sRoofEnd = sAt(p => p.x + 1.255), sRear = sAt(p => -(p.x < 0 ? 1.700 - p.z : -1));
  const sR = z => { let a = sRoofEnd, b = 1; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; aP(m).z > z ? a = m : b = m; } return a; };
  const noShadow = m => { m.castShadow = false; m.receiveShadow = false; return m; };
  { const g = noShadow(mesh(patch(0, sBandLo, 1, 0), M.glass, body, 'windshield', true)); g.renderOrder = 5; }
  // roof skin, top and underside
  mesh(patch(sBandHi, sRoofEnd, 1, .004, 36, 60), M.roof, body, 'hardtop', true);
  mesh(patch(sBandHi, sRoofEnd, 1, -.022, 20, 40), M.liner, body, 'headliner', true);
  { const g = noShadow(mesh(patch(sRoofEnd, 1, 1, 0), M.glass, body, 'rear_window', true)); g.renderOrder = 5; }
  mesh(patch(sRoofEnd, sR(1.665), 1, .003, 24, 8), M.black, body, 'rear_window_band', true);
  // black ceramic border round the windshield
  { const f = grp('windshield_border', body), w = (a, b, y0, y1) => { const g = patch(a, b, 1, .0015, 40, 40); const P = g.attributes.position, U = g.attributes.uv; const G = []; const I = g.index.array; for (let i = 0; i < I.length; i += 3) { const u = (U.getX(I[i]) + U.getX(I[i + 1]) + U.getX(I[i + 2])) / 3; if (u >= y0 && u <= y1) G.push(I[i], I[i + 1], I[i + 2]); } g.setIndex(G); mesh(g, M.black, f, null, true); };
    w(0, sBandLo, 0, .05); w(0, sBandLo, .95, 1); w(0, .035, 0, 1); }
  // frame: flat box-section hoop down each side, with a rubber step on its outer face
  const sweep = (y0, wy, d0, d1, s0 = 0, s1 = 1, n = 150) => {   // section spans wy sideways and d0..d1 along the normal
    const r = Math.min(.012, wy * .3), sec = []; const hy = wy / 2, hd = (d1 - d0) / 2, cd = (d0 + d1) / 2;
    for (const [sy, sd, a0] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let k = 0; k <= 4; k++) { const a = (a0 + k / 4) * Math.PI / 2; sec.push([sy * (hy - r) + r * Math.cos(a), cd + sd * (hd - r) + r * Math.sin(a), Math.cos(a), Math.sin(a)]); }
    const N = sec.length, p = [], nn = [], I = [];
    for (let j = 0; j <= n; j++) { const s = s0 + (s1 - s0) * j / n, c = aP(s), m = aN(s), yc = Math.sign(y0) * zTop(c.z) + y0 - Math.sign(y0) * .64; for (const [a, b, na, nb] of sec) { p.push(c.x + m.x * b, yc + a, c.z + m.z * b); nn.push(m.x * nb, na, m.z * nb); } }
    for (let j = 0; j < n; j++) for (let i = 0; i < N; i++) { const a = j * N + i, b = j * N + (i + 1) % N, c = a + N, d = b + N; I.push(a, b, d, a, d, c); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); g.setIndex(I); return g;
  };
  const frame = grp('frame', body);
  for (const s of [1, -1]) {
    const L = s > 0 ? 'left' : 'right';
    mesh(sweep(s * .640, .050, -.078, .006), M.frame, frame, 'frame_hoop_' + L, true);
    mesh(sweep(s * .662, .012, -.040, -.030), M.black, frame, null, true);
    mesh(sweep(s * .612, .020, -.100, -.070), M.black, frame, null, true);
  }
  for (const x of [.44, -.30]) { const s = sAt(p => p.x - x), w = zTop(1.8); mesh(tube([-1, -.5, 0, .5, 1].map(u => { const c = aP(s), n = aN(s), l = crownS(s) * (1 - Math.pow(Math.abs(u), 2.3)) - .045; return V(c.x + n.x * l, u * (w - .03), c.z + n.z * l); }), .014, 24, 8), M.black, frame, null, true); }

  // ---------- graphics that are on the real cart ----------
  const bandTex = canvasTex(2048, 300, (c, w, h) => { c.fillStyle = '#08090b'; c.fillRect(0, 0, w, h); c.fillStyle = '#e9ecf2'; c.textAlign = 'center'; c.font = 'italic 700 104px "Liberation Sans", Arial, sans-serif'; c.fillText('Machine Perception and Cognitive Robotics Lab', w / 2, 186, w * .90); });
  const bandM = mesh(patch(sBandLo, sBandHi, 1, .004, 36, 16), std(0xffffff, .35, 0, { map: bandTex, name: 'windshield_band' }), body, 'windshield_band', true); bandM.userData.keep = true;
  const mpcrTex = canvasTex(2048, 800, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9aa0a8'); g.addColorStop(1, '#d3d7dd'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#2a2d33'; c.lineWidth = 7; c.strokeRect(34, 30, w - 68, h - 60);
    const ln = (a, b, lw) => { c.lineWidth = lw; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); }; c.strokeStyle = '#25282d'; c.lineCap = 'butt';
    const A = [190, 130], B = [610, 130], C = [400, 320], D = [610, 320], E = [190, 545], F = [400, 545], G = [610, 545];
    ln(A, E, 34); ln(B, G, 34); ln(A, C, 34); ln(B, C, 34); for (const [p, q] of [[C, E], [C, F], [C, G], [D, F]]) ln(p, q, 9);
    const dot = (p, col) => { c.fillStyle = col; c.beginPath(); c.arc(...p, 56, 0, 7); c.fill(); c.lineWidth = 8; c.stroke(); }; for (const p of [A, B, E, F, G]) dot(p, '#a3303c'); for (const p of [C, D]) dot(p, '#3e63b8');
    c.fillStyle = '#25282d'; c.textAlign = 'left'; c.font = '400 620px "Liberation Sans", Arial, sans-serif'; c.save(); c.translate(730, 600); c.scale(.915, 1.17); c.fillText('PCR', 0, 0, 1330); c.restore();
    c.textAlign = 'center'; c.font = '700 62px "Liberation Sans", Arial, sans-serif'; c.fillText('MACHINE PERCEPTION AND COGNITIVE ROBOTICS', w / 2, 712, 1420); c.lineWidth = 9; ln([70, 692], [260, 692], 9); ln([w - 260, 692], [w - 70, 692], 9);
  });
  { const g = patch(sR(1.655), sR(1.265), .955, .005, 36, 24, false); const U = g.attributes.uv; for (let i = 0; i < U.count; i++) U.setXY(i, 1 - U.getX(i), 1 - U.getY(i)); const m = mesh(g, std(0xffffff, .55, 0, { map: mpcrTex, name: 'rear_banner' }), body, 'mpcr_banner', true); m.userData.keep = true; m.castShadow = false; }

  const placTex = canvasTex(1200, 420, (c, w, h) => {
    c.fillStyle = '#f3f3f1'; c.fillRect(0, 0, w, h); c.strokeStyle = '#333'; c.lineWidth = 4; c.strokeRect(6, 6, w - 12, h - 12);
    for (const x0 of [30, w - 300]) { c.save(); c.beginPath(); c.rect(x0, 36, 270, h - 72); c.clip(); c.fillStyle = '#f2e312'; c.fillRect(x0, 0, 270, h); c.strokeStyle = '#111'; c.lineWidth = 15; for (let k = -500; k < 800; k += 38) { c.beginPath(); c.moveTo(x0 + k, h); c.lineTo(x0 + k + 330, 0); c.stroke(); } c.restore(); }
    c.textAlign = 'center'; c.fillStyle = '#c8102e'; c.font = 'italic 700 92px Georgia, "DejaVu Serif", serif'; c.fillText('CAUTION:', w / 2, 122);
    c.fillStyle = '#161616'; c.font = 'italic 600 74px Georgia, "DejaVu Serif", serif'; ['Experimental', 'Autonomous', 'Vehicle'].forEach((t, i) => c.fillText(t, w / 2, 212 + i * 82, 560));
  });
  const plateTex = canvasTex(720, 400, (c, w, h) => {
    c.fillStyle = '#c9ced6'; c.fillRect(0, 0, w, h); c.fillStyle = '#10255f'; c.fillRect(22, 22, w - 44, h - 44);
    c.textAlign = 'center'; c.fillStyle = '#fff'; c.font = '700 52px Arial, sans-serif'; c.fillText('FLORIDA ATLANTIC', w / 2, 82); c.fillText('UNIVERSITY', w / 2, h - 42);
    c.font = '900 176px Arial, sans-serif'; c.fillText('FAU', w / 2, 262); c.fillStyle = '#d0202e'; c.fillRect(w / 2 - 170, 284, 340, 12);
  });
  // face a panel backwards (dir -1) or forwards (dir 1); tilt leans its top away from the viewer
  const face = (g, x, y, z, tilt, dir = -1) => { g.position.set(x, y, z); g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, dir, 0), V(-dir * Math.sin(tilt), 0, Math.cos(tilt)), V(dir * Math.cos(tilt), 0, Math.sin(tilt)))); return g; };
  const placMat = std(0xffffff, .5, 0, { map: placTex, name: 'placard' });
  const placard = mesh(new THREE.PlaneGeometry(.60, .21), placMat, cargo, 'caution_placard', true); placard.userData.keep = true; { const z = -.225, t = .225 / .36; face(placard, .075 * t - (.215 - .095 * t) - .011, 0, z, -Math.atan(.17 / .36)); }
  const placF = mesh(new THREE.PlaneGeometry(.50, .175), placMat, body, 'caution_placard_front', true); placF.userData.keep = true; face(placF, 1.757, 0, .405, 0, 1);
  const plate = grp('license_plate', body); face(plate, -1.650, 0, .605, 0);
  mesh(rbox(.31, .165, .012, .006), M.alu, plate, null, true);
  const pf = mesh(new THREE.PlaneGeometry(.305, .16), std(0xffffff, .4, .1, { map: plateTex, name: 'plate' }), plate, null, true); pf.position.z = .0068; pf.userData.keep = true;

  // ---------- lamps ----------
  const lamps = grp('lamps', body);
  const lampG = (name, pos, dir) => { const g = grp(name, lamps); at(g, ...pos); g.quaternion.setFromUnitVectors(V(0, 0, 1), V(...dir).normalize()); return g; };
  const ringM = (g, r, t, m) => { const o = mesh(new THREE.TorusGeometry(r, t, 10, 48), m, g, null, true); return o; };
  const led = (g, r, mat) => { const geo = new THREE.SphereGeometry(r * .125, 10, 8), pts = [[0, 0]]; for (let k = 0; k < 6; k++) pts.push([.38 * Math.cos(k * 1.0472), .38 * Math.sin(k * 1.0472)]); for (let k = 0; k < 12; k++) pts.push([.74 * Math.cos(k * .5236 + .26), .74 * Math.sin(k * .5236 + .26)]); for (const [a, b] of pts) { const l = mesh(geo, mat, g, null, true); l.position.set(a * r, b * r, .011); l.scale.z = .5; } };
  for (const s of [1, -1]) {
    const L = s > 0 ? 'left' : 'right';
    { // round LED headlight, chrome bowl with a cross bar and a domed lens
      const g = lampG('headlight_' + L, [1.352, s * .459, .833], [1, s * .16, .10]);
      mesh(cylAxis(.090, .012, 'z', 48), M.lens, g, null, true); ringM(g, .088, .006, M.black).position.z = .012;
      for (const [y, h] of [[.047, .052], [-.047, .052]]) { const m = at(mesh(rbox(.110, h * .72, .010, .004), M.head, g, null, true), 0, y * .92, .009); m.rotation.z = 0; }
      const bar = at(mesh(rbox(.160, .016, .018, .004), M.chrome, g, null, true), 0, 0, .012); bar.name = 'bar_' + L;
      const d = noShadow(at(mesh(new THREE.SphereGeometry(.176, 36, 10, 0, 6.2832, 0, .52), M.lensClear, g, null, true), 0, 0, -.137)); d.rotation.x = Math.PI / 2; d.renderOrder = 4;
      g.rotateZ(Math.PI / 2);
    }
    { const g = lampG('turn_front_' + L, [1.366, s * .298, .836], [1, s * .10, .06]); const d = at(mesh(new THREE.SphereGeometry(.060, 26, 10, 0, 6.2832, 0, .80), M.amber, g, null, true), 0, 0, -.034); d.rotation.x = Math.PI / 2; ringM(g, .043, .004, M.black).position.z = .004; }
    { const g = lampG('tail_light_' + L, [-1.644, s * .391, .640], [-.985, s * .17, 0]); mesh(cylAxis(.063, .022, 'z', 40), M.lens, g, null, true); ringM(g, .064, .0055, M.satin).position.z = .010; led(g, .063, M.tail); }
    { const g = lampG('reflector_' + L, [-1.648, s * .3445, .402], [-.985, s * .17, 0]); mesh(cylAxis(.043, .022, 'z', 36), M.red, g, null, true); ringM(g, .045, .004, M.satin).position.z = .009; }
    at(mesh(rbox(.085, .006, .034, .002), M.red, lamps, null, true), -1.515, s * .681, .690).rotation.z = s * .10;
  }
  // cowl badge, plain disc
  { const g = lampG('badge', [1.391, 0, .868], [1, 0, .28]); mesh(cylAxis(.033, .008, 'z', 36), M.alu, g, null, true); at(mesh(cylAxis(.028, .009, 'z', 36), std(0x9fc3dc, .3, .2), g, null, true), 0, 0, .001); }
  // wiper and mirrors
  { const w = grp('wiper', body), pt = (s, y, l) => { const c = aP(s), n = aN(s), u = Math.abs(y / (zTop(c.z) - .03)); const q = crownS(s) * (1 - Math.pow(u, 2.3)) - .012 + l; return V(c.x + n.x * q, y, c.z + n.z * q); };
    mesh(tube([pt(.012, .30, .03), pt(.05, .20, .03), pt(.115, -.02, .022)], .007, 20, 8), M.black, w, null, true); mesh(tube([pt(.075, .22, .008), pt(.118, .0, .010), pt(.160, -.24, .008)], .006, 24, 8), M.black, w, null, true); at(mesh(cylAxis(.018, .03, 'x', 20), M.black, w, null, true), 1.225, .30, 1.035); }
  for (const s of [1, -1]) { const g = grp(s > 0 ? 'mirror_left' : 'mirror_right', body);
    at(mesh(rbox(.05, .03, .10, .008), M.black, g, null, true), 1.120, s * .672, 1.115); mesh(tube([V(1.125, s * .675, 1.125), V(1.135, s * .715, 1.135), V(1.115, s * .745, 1.14)], .022, 14, 12), M.black, g, null, true);
    const h = at(mesh(new THREE.SphereGeometry(1, 28, 18), M.satin, g, null, true), 1.075, s * .815, 1.14); h.scale.set(.055, .092, .060); { const q = at(mesh(new THREE.SphereGeometry(1, 28, 14), M.lens, g, null, true), 1.031, s * .815, 1.14); q.scale.set(.014, .076, .049); } }

  // ---------- cabin ----------
  const cabin = grp('cabin');
  mesh(bakedGeometry(bodyData.dash_lower), M.grey, cabin, 'dash_lower', true); mesh(bakedGeometry(bodyData.dash_top), M.satin, cabin, 'dash_top', true);
  const seatG = bakedGeometry(bodyData.bucket_seat);
  for (const [row, dx] of [['front', 0], ['rear', -.715]]) {
    for (const s of [1, -1]) {
      const m = at(mesh(seatG, M.seat, cabin, `seat_${row}_${s > 0 ? 'left' : 'right'}`, true), dx, s * .285, 0);
      at(mesh(rbox(.40, .40, .022, .006), M.black, cabin, null, true), dx + .14, s * .285, .658);
    }
    at(mesh(rbox(.34, 1.02, .43, .02), M.satin, cabin, 'seat_base_' + row, true), dx + .12, 0, .425);
  }
  const strap = (pts, w) => { const c = new THREE.CatmullRomCurve3(pts, false, 'centripetal'), n = 30, p = [], I = []; for (let i = 0; i <= n; i++) { const q = c.getPoint(i / n), t = c.getTangent(i / n), a = V(t.z, 0, -t.x).normalize().multiplyScalar(w / 2); p.push(q.x - a.x, q.y, q.z - a.z, q.x + a.x, q.y, q.z + a.z); if (i < n) { const k = i * 2; I.push(k, k + 1, k + 3, k, k + 3, k + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(I); g.computeVertexNormals(); return g; };
  const belts = grp('belts', cabin);
  for (const s of [1, -1]) {
    at(mesh(rbox(.040, .012, .40, .004), M.black, belts, null, true), -.215, s * .565, 1.585).rotation.y = .10; mesh(strap([V(-.235, s * .568, 1.40), V(-.16, s * .572, 1.05), V(-.075, s * .572, .70)], .048), M.belt, belts, null, true); at(mesh(rbox(.035, .012, .46, .004), M.black, belts, null, true), -.07, s * .575, .46);
    mesh(strap([V(-1.20, s * .560, 1.40), V(-1.00, s * .565, 1.03), V(-.80, s * .565, .70)], .048), M.belt, belts, null, true); at(mesh(rbox(.035, .012, .46, .004), M.black, belts, null, true), -.79, s * .575, .46);
  }
  // steering: wheel, upper column, joint, lower shaft
  const col = grp('steering_column', cabin); col.position.set(.500, .300, 1.185);
  const axis = V(.946, 0, -.324).normalize(); col.quaternion.setFromUnitVectors(V(0, 0, 1), axis);
  at(mesh(cylAxis(.019, .34), M.alloy, col, 'column_shaft', true), 0, 0, .18); at(mesh(cylAxis(.040, .20), M.satin, col, null, true), 0, 0, .15);
  const sw = grp('steering_wheel', col);
  const rimT = mesh(new THREE.TorusGeometry(.176, .0165, 16, 64), M.black, sw, null, true); rimT.receiveShadow = false;
  at(mesh(cylAxis(.055, .035, 'z', 28), M.satin, sw, null, true), 0, 0, .018);
  for (const a of [0, 1.85, -1.85]) { const s = mesh(rbox(.040, .135, .014, .006), M.satin, sw, null, true); s.position.set(Math.sin(a) * .105, -Math.cos(a) * .105, .010); s.rotation.z = a; }

  // ---------- wheels: black with machined V spokes ----------
  const tyreProfile = [[.205, -.052], [.222, -.062], [.250, -.065], [.280, -.062], [.297, -.050], [.3045, -.040], [.305, -.026], [.299, -.0245], [.299, -.0195], [.305, -.018], [.305, -.003], [.299, -.002], [.299, .002], [.305, .003], [.305, .018], [.299, .0195], [.299, .0245], [.305, .026], [.3045, .040], [.297, .050], [.280, .062], [.250, .065], [.222, .062], [.205, .052]].map(a => new THREE.Vector2(...a));
  const vee = (() => { // outline of one V: open at the rim, round-bottomed towards the hub
    const s = new THREE.Shape(), R = .199, a = .300, b = .255, tip = .095, t = .0052; const P = (r, q) => [r * Math.sin(q), r * Math.cos(q)];
    s.moveTo(...P(R, -a)); s.lineTo(...P(tip, -.075)); s.lineTo(...P(tip, .075)); s.lineTo(...P(R, a)); s.lineTo(...P(R, a - .062)); s.lineTo(...P(tip + .013, .012)); s.lineTo(...P(tip + .013, -.012)); s.lineTo(...P(R, -a + .062)); s.closePath(); return s; })();
  const spoke = (() => { const s = new THREE.Shape(), P = (r, q) => [r * Math.sin(q), r * Math.cos(q)]; s.moveTo(...P(.04, -.35)); s.lineTo(...P(.09, -.33)); s.lineTo(...P(.199, -.10)); s.lineTo(...P(.199, .10)); s.lineTo(...P(.09, .33)); s.lineTo(...P(.04, .35)); s.closePath(); return s; })();
  const veeG = new THREE.ExtrudeGeometry(vee, { depth: .004, bevelEnabled: true, bevelSize: .001, bevelThickness: .001, bevelSegments: 1 }), spokeG = new THREE.ExtrudeGeometry(spoke, { depth: .014, bevelEnabled: true, bevelSize: .003, bevelThickness: .003, bevelSegments: 2 });
  const mkWheel = (name, x, y, steer) => {
    let parent = base; const s = Math.sign(y);
    if (steer) { const k = grp('steer_' + name); at(k, x, y, SPEC.wheelRadius); parent = k; }
    const w = grp('wheel_' + name, parent); if (!steer) at(w, x, y, SPEC.wheelRadius);
    mesh(new THREE.LatheGeometry(tyreProfile, 80), M.rubber, w, null, true);
    mesh(new THREE.LatheGeometry([[.208, -.054], [.200, -.050], [.186, -.03], [.186, .03], [.200, .050], [.208, .054], [.212, .050], [.212, -.05], [.208, -.054]].map(a => new THREE.Vector2(...a)), 60), M.gloss, w, null, true);
    const lip = mesh(new THREE.TorusGeometry(.2025, .0032, 8, 72), M.machined, w, null, true); lip.rotation.x = Math.PI / 2; lip.position.y = s * .0535;
    const f = new THREE.Group(); f.name = 'rim_face'; f.rotation.x = -s * Math.PI / 2; f.position.y = s * .030; w.add(f);   // local +z points outboard
    for (let k = 0; k < 8; k++) { const a = mesh(spokeG, M.gloss, f, null, true); a.rotation.z = (k + .5) * Math.PI / 4; const v = mesh(veeG, M.machined, f, null, true); v.rotation.z = k * Math.PI / 4; v.position.z = .0145; }
    at(mesh(cylAxis(.092, .016, 'z', 40), M.gloss, f, null, true), 0, 0, .009); at(mesh(cylAxis(.031, .020, 'z', 32, .027), M.machined, f, null, true), 0, 0, .024);
    for (let k = 0; k < 4; k++) at(mesh(cylAxis(.009, .010, 'z', 6), M.black, f, null, true), .057 * Math.cos(k * 1.5708 + .785), .057 * Math.sin(k * 1.5708 + .785), .020);
    const disc = mesh(cylAxis(.135, .010, 'y', 40), M.alu, w, null, true); disc.position.y = -s * .020;
    return w;
  };
  const hx = SPEC.wheelbase / 2, hy = SPEC.track / 2;
  mkWheel('front_left', hx, hy, true); mkWheel('front_right', hx, -hy, true); mkWheel('rear_left', -hx, hy); mkWheel('rear_right', -hx, -hy);
  const chassis = grp('chassis');
  at(mesh(cylAxis(.028, 1.12, 'y'), M.black, chassis, 'axle_rear', true), -hx, 0, .305); at(mesh(cylAxis(.020, 1.12, 'y'), M.black, chassis, 'axle_front', true), hx, 0, .305);
  for (const s of [1, -1]) at(mesh(rbox(2.9, .05, .06, .01), M.black, chassis, null, true), 0, s * .30, .24);

  // ---------- pedals ----------
  const pedal = (name, y) => { const p = grp(name, cabin); at(p, .895, y, .545); mesh(tube([V(0, 0, 0), V(-.03, 0, -.12), V(-.075, 0, -.215)], .008, 16, 8), M.alu, p); const pad = at(mesh(rbox(.016, .075, .06, .006), M.rubber, p), -.085, 0, -.232); pad.rotation.y = .45; return p; };
  pedal('brake_pedal', .24); pedal('throttle_pedal', .40);

  // ---------- sensors ----------
  const sensors = grp('sensors');
  const sens = (name) => { const s = SPEC.sensors[name], g = grp(name, sensors); at(g, ...s.p); g.rotation.z = s.yaw; return g; };
  const lensAt = (g, x, y, r) => { const b = at(mesh(cylAxis(r, .008, 'x', 24), M.black, g), x, y, 0); const l = at(mesh(new THREE.SphereGeometry(r * .75, 20, 12), std(0x1b2b55, .05, .6), g), x + .003, y, 0); l.scale.x = .35; return b; };
  { const top = SPEC.height, mast = grp('lidar_mast', sensors); at(mast, 0, 0, top + .072);
    const s = new THREE.Shape(), a = .01, t = .003, n = .006; s.moveTo(-a, -a);
    s.lineTo(-t, -a); s.lineTo(-t, -n); s.lineTo(t, -n); s.lineTo(t, -a); s.lineTo(a, -a); s.lineTo(a, -t); s.lineTo(n, -t); s.lineTo(n, t); s.lineTo(a, t); s.lineTo(a, a); s.lineTo(t, a); s.lineTo(t, n); s.lineTo(-t, n); s.lineTo(-t, a); s.lineTo(-a, a); s.lineTo(-a, t); s.lineTo(-n, t); s.lineTo(-n, -t); s.lineTo(-a, -t); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: .20, bevelEnabled: false }); g.translate(0, 0, -.10); mesh(g, M.alu, mast);
    at(mesh(rbox(.08, .08, .006, .002), M.alu, mast), 0, 0, -.068);
    const l = sens('lidar_mid360');
    at(mesh(rbox(.065, .065, .026, .006), M.satin, l), 0, 0, -.017); at(mesh(cylAxis(.0305, .012, 'z', 40), M.black, l), 0, 0, .002);
    const dome = at(mesh(new THREE.SphereGeometry(.0295, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: 0x0a0a12, roughness: .05, clearcoat: 1 }), l, 'lidar_dome'), 0, 0, .007); dome.rotation.x = Math.PI / 2; dome.scale.y = .78;
  }
  { const z = sens('zed2i'); mesh(rbox(.03, .18, .03, .013, 4), M.satin, z); lensAt(z, .014, .06, .010); lensAt(z, .014, -.06, .010); at(mesh(rbox(.02, .03, .10, .004), M.black, z), -.010, 0, .06); }
  { const c = sens('front_cam'); mesh(rbox(.03, .04, .04, .004), M.satin, c); lensAt(c, .018, 0, .014); at(mesh(rbox(.012, .012, .09, .003), M.black, c), -.012, 0, .06); }
  for (const n of ['cam_fl', 'cam_fr', 'cam_rl', 'cam_rr']) { const c = sens(n); mesh(rbox(.04, .04, .04, .005), M.satin, c); lensAt(c, .021, 0, .013); }
  { const z = sens('zed_mini'); mesh(rbox(.025, .12, .025, .011, 4), M.alu, z); lensAt(z, .012, .032, .008); lensAt(z, .012, -.032, .008); }
  for (const n of ['gnss_front', 'gnss_rear']) { const g = sens(n); mesh(rbox(.08, .08, .02, .009, 4), M.white, g); at(mesh(cylAxis(.022, .06, 'z', 24), M.black, g), 0, 0, -.030); }

  // ---------- internal hardware ----------
  const hw = grp('hardware');
  const own = m => m.clone();
  const part = (name, x, y, z) => { const g = grp(name, hw); at(g, x, y, z); return g; };
  { // Pelican 1450 around the VN-100 pose
    const g = part('pelican_1450', 0, 0, .30), k = std(0x1c1e22, .7);
    at(mesh(rbox(.330, .416, .098, .022, 4), k, g), 0, 0, -.0375); at(mesh(rbox(.330, .416, .070, .022, 4), k, g, 'pelican_lid'), 0, 0, .0515);
    for (const s of [1, -1]) { at(mesh(rbox(.018, .045, .06, .005), std(0x2b2e34, .5), g), .168, s * .12, .012); at(mesh(rbox(.29, .02, .012, .004), k, g), 0, s * .10, .086); }
    mesh(tube([V(.165, -.055, .0), V(.19, -.05, .0), V(.19, .05, .0), V(.165, .055, .0)], .008, 20, 8), std(0x2b2e34, .5), g);
    const i = sens('imu_vn100'); mesh(rbox(.05, .04, .02, .003), own(M.alu), i); at(mesh(rbox(.036, .028, .002, .0008), std(0xb01e23, .5), i), 0, 0, .0105);
  }
  { // IP65 box with clear lid, Jetson Orin NX inside. 300 across, 200 fore-aft, 150 tall
    const g = part('compute_box', .12, -.375, .360), c = std(0x8c939c, .55);
    at(mesh(rbox(.20, .30, .012, .004), c, g), 0, 0, -.069);
    for (const s of [1, -1]) { at(mesh(rbox(.20, .010, .12, .004), c, g), 0, s * .145, -.012); at(mesh(rbox(.010, .30, .12, .004), c, g), s * .095, 0, -.012); }
    at(mesh(rbox(.20, .30, .028, .008, 4), new THREE.MeshPhysicalMaterial({ color: 0xcfe0ea, transparent: true, opacity: .13, roughness: .08, depthWrite: false }), g, 'compute_box_lid'), 0, 0, .061);
    for (const s of [1, -1]) for (const q of [1, -1]) at(mesh(cylAxis(.007, .02), M.alu, g), s * .086, q * .136, .062);
    for (const y of [-.09, -.045, 0]) at(mesh(cylAxis(.011, .024, 'x', 16), std(0x111111, .6), g), .108, y, -.03);
    const j = grp('jetson_orin_nx', g); at(j, 0, .02, -.02);
    mesh(rbox(.10, .13, .004, .001), std(0x0f3d2a, .5, .1), j);
    at(mesh(rbox(.075, .080, .012, .002), own(M.satin), j), 0, 0, .010);
    for (let k = -5; k <= 5; k++) at(mesh(rbox(.072, .0022, .022, .0008), own(M.alu), j), 0, k * .0072, .026);
    const fan = at(mesh(cylAxis(.026, .006, 'z', 30), std(0x0b0b0c, .5), j), 0, 0, .038);
    for (let k = 0; k < 7; k++) { const b = at(mesh(rbox(.022, .006, .0025, .001), std(0x33373d, .4), j), .012 * Math.cos(k * .8976), .012 * Math.sin(k * .8976), .042); b.rotation.z = k * .8976; }
    for (const y of [-.05, -.03, .048]) at(mesh(rbox(.016, .014, .012, .001), own(M.alu), j), .046, y, .008);
    at(mesh(rbox(.05, .05, .04, .004), std(0x2a2d33, .5, .3), g), .0, -.10, -.04);
  }
  { // Teensy box on the firewall (faces the cabin), two Teensy 4.1 boards 61 x 18 mm
    const g = part('teensy_box', .845, -.10, .66), c = std(0x8c939c, .55);
    at(mesh(rbox(.012, .19, .105, .004), c, g), .012, 0, 0);
    for (const s of [1, -1]) { at(mesh(rbox(.032, .008, .105, .003), c, g), 0, s * .092, 0); at(mesh(rbox(.032, .19, .008, .003), c, g), 0, 0, s * .049); }
    for (const [n, y] of [['motion_teensy', .042], ['pedals_teensy', -.042]]) {
      const t = grp(n, g); at(t, -.001, y, 0);
      mesh(rbox(.0022, .018, .061, .0006), std(0x0c6b45, .45, .1), t);
      at(mesh(rbox(.0022, .0125, .0125, .0005), std(0x0c0d0f, .35), t), -.0022, 0, -.002);
      at(mesh(rbox(.0035, .008, .0065, .0008), own(M.alu), t), -.0025, 0, .0285);
      at(mesh(rbox(.0025, .013, .013, .0008), own(M.alu), t), -.0020, 0, -.0235);
      for (const s of [1, -1]) for (let k = 0; k < 24; k++) at(mesh(new THREE.BoxGeometry(.0012, .0014, .0014), std(0xe0b040, .3, .9), t), -.0014, s * .0076, -.0285 + k * .00248);
      const led = at(mesh(new THREE.SphereGeometry(.0013, 8, 6), std(0xffffff, .3, 0, { emissive: 0x33ff66, emissiveIntensity: 2 }), t, n + '_led'), -.0025, .0045, .021);
    }
  }
  { // EPAS18: motor + gearbox on the column (moves with the column frame), ECU on the firewall
    const g = part('epas_motor', .868, .300, .800); g.quaternion.setFromUnitVectors(V(0, 0, 1), V(.12, 0, -1).normalize());
    at(mesh(cylAxis(.013, .52, 'z', 20), own(M.alloy), g, 'lower_shaft'), 0, 0, .07);
    mesh(cylAxis(.040, .085, 'z', 32), own(M.alloy), g); at(mesh(rbox(.080, .10, .062, .012), own(M.alloy), g), -.005, .045, 0);
    at(mesh(cylAxis(.043, .125, 'y', 36), std(0x8f959d, .35, .8), g), -.005, .150, 0); at(mesh(cylAxis(.0455, .010, 'y', 36), own(M.satin), g), -.005, .092, 0); at(mesh(cylAxis(.036, .010, 'y', 36), own(M.satin), g), -.005, .215, 0);
    const e = part('epas_ecu', .850, .475, .66), k = std(0x2a2e35, .45, .5);
    mesh(rbox(.030, .175, .136, .005), k, e); for (let i = -6; i <= 6; i++) at(mesh(rbox(.014, .004, .126, .001), k, e), -.019, i * .0125, 0);
    at(mesh(rbox(.02, .06, .018, .003), own(M.black), e), 0, -.03, .075); e.children[0].name = 'ecu_case';
  }
  { // Kar-Tech CAN linear brake actuator
    const g = part('brake_actuator', .665, .24, .285), k = std(0x23262b, .4, .4);
    mesh(rbox(.125, .062, .072, .010), k, g); at(mesh(cylAxis(.026, .10, 'x', 28), own(M.alloy), g), .0, 0, .058); at(mesh(cylAxis(.017, .05, 'x', 24), own(M.alloy), g), .082, 0, 0);
    at(mesh(rbox(.03, .05, .02, .004), own(M.alu), g), -.07, 0, -.01);
    const r = grp('brake_actuator_rod', g); at(mesh(cylAxis(.0085, .07, 'x', 18), own(M.alu), r), .095, 0, 0); at(mesh(rbox(.022, .020, .022, .004), own(M.alu), r), .132, 0, 0);
  }
  { // E-stop mushroom on the dash, faces the driver
    const g = part('estop', .735, .03, 1.045); g.rotation.y = -.62;
    at(mesh(rbox(.075, .075, .035, .008), std(0xffd400, .5), g), 0, 0, .0);
    const b = grp('estop_button', g); at(mesh(cylAxis(.013, .02), own(M.satin), b), 0, 0, .026); const cap = at(mesh(cylAxis(.030, .016, 'z', 36, .027), new THREE.MeshPhysicalMaterial({ color: 0xd3121a, roughness: .3, clearcoat: 1, emissive: 0xd3121a, emissiveIntensity: .15 }), b), 0, 0, .042);
  }
  { // Kilovac contactor
    const g = part('contactor_kilovac', -.60, -.26, .285);
    mesh(cylAxis(.036, .07, 'z', 32), std(0x141518, .45), g); at(mesh(rbox(.09, .06, .010, .003), std(0x141518, .45), g), 0, 0, -.035);
    for (const s of [1, -1]) at(mesh(cylAxis(.007, .025), std(0xc87533, .3, .9), g), 0, s * .017, .046);
  }

  // ---------- CAN wiring ----------
  const wires = grp('can_wiring'), curves = {};
  const wire = (name, bus, pts) => {
    const c = new THREE.CatmullRomCurve3(pts.map(p => V(...p)), false, 'centripetal', .5); curves[name] = { curve: c, bus };
    const seg = 160, g = new THREE.TubeGeometry(c, seg, .0062, 10);
    const m = mesh(g, std(BUS_COLOR[bus], .4, 0, { emissive: BUS_COLOR[bus], emissiveIntensity: .25, name: bus }), wires, name); m.userData.seg = seg; m.userData.rs = 10; m.castShadow = false; return m;
  };
  wire('can_dbw_trunk', 'can_dbw', [[.228, -.375, .330], [.30, -.36, .27], [.42, -.33, .235], [.60, -.32, .235], [.72, -.30, .27], [.80, -.24, .38], [.835, -.18, .50], [.843, -.142, .61]]);
  wire('can_dbw_branch', 'can_dbw', [[.835, -.18, .50], [.825, -.115, .485], [.836, -.07, .52], [.843, -.058, .61]]);
  wire('can_epas_line', 'can_epas', [[.843, -.058, .712], [.83, -.04, .785], [.80, .08, .845], [.79, .22, .860], [.80, .38, .845], [.842, .442, .80], [.850, .445, .745]]);
  wire('can_j1939_line', 'can_j1939', [[.843, -.165, .61], [.80, -.20, .50], [.76, -.14, .34], [.73, -.02, .250], [.70, .12, .245], [.682, .20, .262]]);

  // ---------- animation API ----------
  const api = {
    root, base, nodes, skin, materials: M, curves, spec: SPEC,
    /** road-wheel angle in degrees, + = left. Clamped to +-28. Ackermann split left/right; handwheel turns 16x. */
    setSteer(deg) {
      deg = Math.max(-SPEC.maxRoadDeg, Math.min(SPEC.maxRoadDeg, deg)); const d = deg * D2R; let l = d, r = d;
      if (Math.abs(d) > 1e-4) { const R = SPEC.wheelbase / Math.tan(d), h = SPEC.track / 2; l = Math.atan(SPEC.wheelbase / (R - h)); r = Math.atan(SPEC.wheelbase / (R + h)); const m = SPEC.maxRoadDeg * D2R; l = Math.max(-m, Math.min(m, l)); r = Math.max(-m, Math.min(m, r)); }
      nodes.steer_front_left.rotation.z = l; nodes.steer_front_right.rotation.z = r; sw.rotation.z = -d * SPEC.steerRatio;
    },
    /** distance rolled in metres */
    setRoll(m) { const a = m / SPEC.wheelRadius; for (const n of ['front_left', 'front_right', 'rear_left', 'rear_right']) nodes['wheel_' + n].rotation.y = a; },
    setBrake(k) { nodes.brake_actuator_rod.position.x = k * .035; nodes.brake_pedal.rotation.y = -k * .16; },
    setEstop(k) { nodes.estop_button.position.z = -k * .010; },
    setSensorsVisible(v) { for (const c of sensors.children) if (c !== nodes.imu_vn100) c.visible = v; },
    /** glow 0..1 on an internal part */
    setGlow(name, k, color = 0xffd400) { nodes[name].traverse(o => { if (!o.isMesh) return; const m = o.material; if (!m.userData.e0) m.userData.e0 = [m.emissive.clone(), m.emissiveIntensity]; const [c, i] = m.userData.e0; m.emissive.copy(c).multiplyScalar(i).lerp(new THREE.Color(color).multiplyScalar(.55), k); m.emissiveIntensity = 1; }); },
    /** draw a wire from 0 to 1 */
    setWire(name, k) { const m = nodes[name], n = Math.floor(m.userData.seg * Math.max(0, Math.min(1, k))); m.visible = n > 0; m.geometry.setDrawRange(0, n * m.userData.rs * 6); },
  };

  // ---------- x-ray ----------
  let xr = null;
  /** Everything with x > scanX (metres, base_link) turns to ghost. Call enableXray() once, needs renderer.localClippingEnabled. */
  api.enableXray = () => {
    if (xr) return; const plane = new THREE.Plane(V(-1, 0, 0), 0);
    const U = { scan: { value: 9 }, inv: { value: new THREE.Matrix4() }, k: { value: 1 }, edge: { value: 1 } };
    const vs = `varying vec3 vN; varying vec3 vP; varying float vX; uniform mat4 inv; void main(){ vec4 w=modelMatrix*vec4(position,1.); vX=(inv*w).x; vec4 mv=viewMatrix*w; vP=mv.xyz; vN=normalMatrix*normal; gl_Position=projectionMatrix*mv; }`;
    const ghost = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: vs,
      fragmentShader: `varying vec3 vN; varying vec3 vP; varying float vX; uniform float scan,k,edge; void main(){ if(vX<scan) discard; float f=1.-abs(dot(normalize(vN),normalize(vP))); float r=pow(f,3.2); float e=edge*exp(-(vX-scan)*28.); gl_FragColor=vec4((vec3(.62,.74,.95)*(r*.42+.012)+vec3(1.,.83,0.)*e*.9)*k,1.); }` });
    const line = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `varying float vX; uniform mat4 inv; void main(){ vec4 w=modelMatrix*vec4(position,1.); vX=(inv*w).x; gl_Position=projectionMatrix*viewMatrix*w; }`,
      fragmentShader: `varying float vX; uniform float scan,k; void main(){ if(vX<scan) discard; gl_FragColor=vec4(vec3(.75,.84,1.)*.30*k,1.); }` });
    const ghosts = new THREE.Group(); ghosts.name = 'xray_ghosts'; const mats = new Set();
    for (const m of skin) { mats.add(m.material); if (m.userData.keep) continue; const g = new THREE.Mesh(m.geometry, ghost); g.name = 'ghost'; g.renderOrder = 8; g.userData.ghost = true; g.frustumCulled = false; m.add(g); }
    for (const m of mats) { m.clippingPlanes = [plane]; m.clipShadows = true; m.needsUpdate = true; }
    // station lines: thin slices through the painted panels
    const seg = [];
    for (const n of ['body_front', 'hood_panel', 'body_rear', 'hardtop']) {
      const g = nodes[n].geometry, p = g.attributes.position.array, I = g.index.array;
      const slice = (ax, d) => { for (let i = 0; i < I.length; i += 3) { const h = []; for (let e = 0; e < 3; e++) { const a = I[i + e] * 3, b = I[i + (e + 1) % 3] * 3, da = p[a + ax] - d, db = p[b + ax] - d; if (da * db < 0) { const t = da / (da - db); h.push(p[a] + (p[b] - p[a]) * t, p[a + 1] + (p[b + 1] - p[a + 1]) * t, p[a + 2] + (p[b + 2] - p[a + 2]) * t); } } if (h.length === 6) seg.push(...h); } };
      for (let x = -1.60; x < 1.74; x += .16) slice(0, x + .0003); slice(1, .0003);
      if (n[0] === 'b') { slice(2, .4503); slice(2, .7003); }
    }
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(seg, 3));
    const ls = new THREE.LineSegments(lg, line); ls.name = 'xray_stations'; ls.renderOrder = 9; ls.frustumCulled = false; ls.userData.ghost = true; body.add(ls);
    xr = { plane, U };
  };
  api.setXray = (scanX, ghostGain = 1, edge = 1) => {
    api.enableXray(); root.updateMatrixWorld(true);
    // solid stays where x < scanX
    xr.plane.set(V(-1, 0, 0), scanX).applyMatrix4(base.matrixWorld);
    xr.U.scan.value = scanX; xr.U.inv.value.copy(base.matrixWorld).invert(); xr.U.k.value = ghostGain; xr.U.edge.value = edge;
  };
  api.setSteer(0);
  return api;
}
