// Scroll-driven 3D cart for /projects/golf-cart.
// Build: cd tools/golf-cart-3d && npm i && npm run build  ->  anik-folio/golf-cart/cart3d.js
import * as THREE from 'three';
import { createCart, BUS_COLOR } from './cart.js';

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = x => x * x * (3 - 2 * x);
const mix = (a, b, k) => a + (b - a) * k;

// One keyframe per story step. Camera: azimuth (0 = in front of the cart, 90 = its left side),
// elevation, distance, and either a look-at point in cart metres (t: x forward, y left, z up)
// or a part to zoom in on (focus). xray: everything ahead of this x turns to ghost (9 = solid, -2.2 = all ghost).
const STEPS = [
  { az: 38, el: 13, dist: 9.6, t: [0, 0, .85], xray: 9 },                   // 0 the cart
  { az: 28, el: 24, dist: 2.6, focus: 'front_cam', xray: 9 },               // 1 the phone
  { az: 125, el: 34, dist: 2.1, focus: 'compute_box', xray: -2.2 },         // 2 computer
  { az: 150, el: 28, dist: .85, focus: 'motion_teensy', xray: -2.2 },       // 3 steering + brake board
  { az: 35, el: 28, dist: .85, focus: 'pedals_teensy', xray: -2.2 },        // 4 throttle board
  { az: 58, el: 20, dist: 1.5, focus: 'epas_motor', xray: -2.2 },           // 5 steering motor
  { az: 48, el: 24, dist: 2.6, focus: 'steer_front_left', xray: 9 },        // 6 front wheels
  { az: 72, el: 24, dist: 1.25, focus: 'brake_actuator', xray: -2.2 },      // 7 brake actuator
  { az: 160, el: 38, dist: 1.7, focus: 'estop_button', xray: -2.2 },           // 8 stopping
  { az: 215, el: 15, dist: 9.0, t: [0, 0, .8], xray: 9 },                   // 9 navigation
];
// Parts that light up, with the step they belong to.
const GLOW = [['compute_box', 2], ['motion_teensy', 3], ['pedals_teensy', 4], ['epas_motor', 5], ['brake_actuator', 7]];
// CAN wires draw in at their step and stay.
const WIRES = [['can_dbw_trunk', 3], ['can_dbw_branch', 3], ['can_epas_line', 5], ['can_j1939_line', 7]];
const LABELS = [ // node, text, step: one label per step
  ['front_cam', 'iPhone: camera, GPS, speed', 1],
  ['compute_box', 'computer (today: a MacBook)', 2],
  ['motion_teensy', 'steering + brake board', 3],
  ['pedals_teensy', 'accelerator board: Teensy + 2 DACs', 4],
  ['epas_motor', 'steering motor', 5],
  ['steer_front_left', 'front wheels', 6],
  ['brake_actuator', 'brake actuator', 7],
  ['estop_button', 'stop button', 8],
];

export function mount(stage, stepEls) {
  const canvas = document.createElement('canvas');
  stage.appendChild(canvas);
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  r.localClippingEnabled = true; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.15; r.setClearColor(0x0d0f12, 1);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, .05, 80);

  // soft studio reflections
  const env = new THREE.Scene(); env.background = new THREE.Color(0x05060a);
  const box = (w, h, x, y, z, i, c = 0xffffff) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, .8, 0); env.add(m); };
  box(7, 1.6, 0, 6, 0, 9); box(.9, 5, -6, 2.4, -4.5, 12, 0xdfe9ff); box(.9, 5, 6, 2.4, -4.5, 12, 0xdfe9ff); box(.7, 4.5, 6.5, 2.2, 4.5, 8); box(.7, 4.5, -6.5, 2.2, 4.5, 8); box(3.5, .5, 0, 1, 7.5, 3, 0xffd6e2);
  const pm = new THREE.PMREMGenerator(r); scene.environment = pm.fromScene(env, .02).texture; scene.environmentIntensity = .8;
  const key = new THREE.DirectionalLight(0xffffff, 1.7); key.position.set(2.5, 6, 3); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 2.6, bottom: -2.6, near: 1, far: 14 }); key.shadow.bias = -.0004; key.shadow.normalBias = .01;
  const rim = new THREE.DirectionalLight(0xcfe0ff, 2.2); rim.position.set(-4, 3.2, -4);
  const rimP = new THREE.DirectionalLight(0xff5a8a, .55); rimP.position.set(4, 1.6, -4);
  scene.add(key, rim, rimP);

  // floor: graph paper that fades out, plus a soft contact shadow under the cart
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { k: { value: 1 } },
    vertexShader: 'varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 p; uniform float k; float ln(float x){ float d=abs(fract(x-.5)-.5)/fwidth(x); return 1.-min(d,1.); }
      void main(){ float r=length(p*vec2(.8,1.)); float pool=exp(-r*r*.30)*.09; float grid=max(ln(p.x*2.),ln(p.y*2.))*exp(-r*r*.05)*.11;
        vec2 q=abs(p)-vec2(1.62,.56); float d=length(max(q,0.))+min(max(q.x,q.y),0.); float sh=smoothstep(-.12,.45,d);
        gl_FragColor=vec4((vec3(.80,.88,1.)*pool*sh+vec3(.8,.87,1.)*grid*mix(.35,1.,sh))*k,1.); }` }));
  floor.rotation.x = -Math.PI / 2; scene.add(floor);
  const catcher = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.ShadowMaterial({ opacity: .45 }));
  catcher.rotation.x = -Math.PI / 2; catcher.position.y = .001; catcher.receiveShadow = true; scene.add(catcher);

  const cart = createCart(); scene.add(cart.root); cart.enableXray();
  // the real cart has no lidar or extra cameras: show only the phone
  cart.setSensorsVisible(false); if (cart.nodes.imu_vn100) cart.nodes.imu_vn100.visible = false; cart.nodes.front_cam.visible = true;
  const N = cart.nodes, base = cart.base;
  cart.root.traverse(o => { if (o.isMesh && !o.userData.ghost) { o.castShadow = true; } });

  // packets running along the CAN wires
  const dots = [];
  for (const [w] of WIRES) {
    const c = cart.curves[w], L = c.curve.getLength(), n = Math.max(2, Math.round(L / .16));
    for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.0125, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })); base.add(m); dots.push({ m, w, L, f: i / n }); }
  }
  // halos for small parts
  const haloTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,90,138,.9)'); q.addColorStop(.35, 'rgba(255,60,110,.3)'); q.addColorStop(1, 'rgba(255,60,110,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
  const halo = name => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, transparent: true })); s.renderOrder = 20; scene.add(s); return { s, name }; };
  const halos = [halo('front_cam'), halo('estop_button')];

  // signal meters for the accelerator step
  const sig = document.createElement('div'); sig.className = 'cart-sig';
  sig.innerHTML = '<b>what the ECU sees <i>pedal <span class="p">0%</span></i></b><div><span>signal 1</span><em><u class="a"></u></em><span class="t1"></span></div><div><span>signal 2</span><em><u class="b"></u></em><span class="t2"></span></div><small>signal 2 ≈ 2 × signal 1, like the real pedal</small>';
  stage.appendChild(sig);
  const sig1 = sig.querySelector('.a'), sig2 = sig.querySelector('.b'), sig1t = sig.querySelector('.t1'), sig2t = sig.querySelector('.t2'), sigp = sig.querySelector('.p');
  // HTML callouts
  const tags = LABELS.filter(([n]) => N[n]).map(([n, text, step]) => { const d = document.createElement('div'); d.className = 'cart-tag'; d.textContent = text; stage.appendChild(d); return { n, d, step }; });

  const v = new THREE.Vector3(), T = new THREE.Vector3();
  scene.updateMatrixWorld(true);
  for (const st of STEPS) st.T = st.focus ? N[st.focus].getWorldPosition(new THREE.Vector3()) : new THREE.Vector3(st.t[0], st.t[2], -st.t[1]);
  function orbit(az, el, dist, tgt) {
    const a = az * Math.PI / 180, e = el * Math.PI / 180;
    T.copy(tgt);
    cam.position.set(T.x + dist * Math.cos(e) * Math.cos(a), T.y + dist * Math.sin(e), T.z - dist * Math.cos(e) * Math.sin(a));
    cam.lookAt(T);
  }
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75)); r.setSize(w, h, false);
    cam.aspect = w / h; cam.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(stage); resize();

  const narrow = matchMedia('(max-width: 900px)');
  // continuous step position from the scroll: 0 at step 0 centre, 1 at step 1 centre...
  function stepPos() {
    // on phones the stage covers the top half, so read the cards against the middle of what's left below it
    const sb = stage.getBoundingClientRect().bottom, mid = narrow.matches ? (Math.max(0, sb) + innerHeight) / 2 : innerHeight / 2; let s = 0;
    for (let i = 0; i < stepEls.length; i++) {
      const b = stepEls[i].getBoundingClientRect(), c = b.top + b.height / 2;
      if (c <= mid) s = i; else { const p = stepEls[i - 1]; if (!p) break; const pb = p.getBoundingClientRect(), pc = pb.top + pb.height / 2; s = i - 1 + clamp((mid - pc) / (c - pc)); break; }
    }
    return clamp(s, 0, STEPS.length - 1);
  }

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let sm = stepPos(), visible = true, t0 = performance.now();
  new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible) requestAnimationFrame(frame); }).observe(stage);

  function frame(now) {
    if (!visible) return;
    const time = (now - t0) / 1000, target = stepPos();
    sm += (target - sm) * (reduce ? 1 : .12);
    const s = sm, i = Math.min(Math.floor(s), STEPS.length - 2), k = ease(s - i), A = STEPS[i], B = STEPS[i + 1];
    const drift = reduce ? 0 : Math.sin(time * .25) * 4;
    const d = mix(A.dist, B.dist, k), fit = d > 4 ? clamp(1.25 / cam.aspect, 1, 2.3) : clamp(1.1 / cam.aspect, 1, 1.6); // tall stages need the camera further back
    orbit(mix(A.az, B.az, k) + drift * (d > 4 ? 1 : .3), mix(A.el, B.el, k), d * fit, v.copy(A.T).lerp(B.T, k));

    const near = c => clamp(1 - Math.abs(s - c) / .6);
    const scan = mix(A.xray, B.xray, k);
    cart.setXray(scan, 1, Math.abs(B.xray - A.xray) > .1 && k > .02 && k < .98 ? 1 : 0);
    const inside = scan < 1.2;
    N.hardware.visible = N.can_wiring.visible = inside;
    if (N.brake_pedal) N.brake_pedal.visible = inside;
    if (N.throttle_pedal) N.throttle_pedal.visible = inside;
    
    // steering sweeps with the scroll in the "hands" step, gentle S-curve in the drive
    const st = Math.max(near(5), near(6)) * 26 * Math.sin((s - 4.5) * Math.PI * 1.5) + near(9) * 14 * Math.sin(time * .9);
    cart.setSteer(st);
    // accelerator: the DACs fake both pedal signals; the pedal in the model moves with them
    const thr = near(4) * (.5 + .5 * Math.sin((s - 3.5) * Math.PI * 3));
    if (N.throttle_pedal) N.throttle_pedal.rotation.y = -thr * .16;
    sig.style.opacity = near(4);
    if (near(4) > 0) { const v1 = .54 + thr * (1.50 - .54), v2 = 1.08 + thr * (3.00 - 1.08);
      sig1.style.width = (v1 / 3.3 * 100) + '%'; sig2.style.width = (v2 / 3.3 * 100) + '%';
      sig1t.textContent = v1.toFixed(2) + ' V'; sig2t.textContent = v2.toFixed(2) + ' V'; sigp.textContent = Math.round(thr * 100) + '%'; }
    cart.setBrake(near(7) * (.5 + .5 * Math.sin((s - 6.5) * Math.PI * 3)));
    cart.setEstop(near(8) * (.5 + .5 * Math.sin(time * 4)));
    cart.setRoll(s * 1.4 + (reduce ? 0 : near(9) * time * 2));

    const glow = {};
    for (const [n, c] of GLOW) glow[n] = Math.max(glow[n] || 0, near(c));
    for (const n in glow) if (N[n]) cart.setGlow(n, glow[n] * .95, 0xff5a8a);
    for (const [w, c] of WIRES) cart.setWire(w, inside ? clamp((s - c + .6) / .5) : 0);
    for (const d of dots) {
      const on = inside ? clamp((s - (WIRES.find(x => x[0] === d.w)[1]) + .2) / .3) : 0;
      d.m.visible = on > 0; if (!on) continue;
      const f = (d.f + time * .42 / d.L) % 1; d.m.position.copy(cart.curves[d.w].curve.getPointAt(f)); d.m.scale.setScalar(on * clamp(Math.min(f, 1 - f) * 12));
    }
    for (const h of halos) {
      const c = h.name === 'front_cam' ? 1 : 8, g = near(c);
      N[h.name].getWorldPosition(h.s.position); h.s.scale.setScalar(.08 + .12 * g + (h.name === 'estop_button' ? .06 * Math.sin(time * 6) : 0)); h.s.material.opacity = g;
    }

    scene.updateMatrixWorld();
    const w = stage.clientWidth, hgt = stage.clientHeight;
    for (const t of tags) {
      const g = clamp(1 - Math.abs(s - t.step) / .3);
      N[t.n].getWorldPosition(v); v.project(cam);
      let x = (v.x + 1) / 2 * w, y = (1 - v.y) / 2 * hgt; const ow = t.d.offsetWidth;
      if (x + ow + 24 > w) { x -= ow + 20; t.d.classList.add('flip'); } else t.d.classList.remove('flip');
      x = clamp(x, 6, Math.max(6, w - ow - 6)); y = clamp(y, 40, hgt - 20);
      t.d.style.opacity = g; t.d.style.transform = `translate(${x}px, ${y}px)`;
    }
    r.render(scene, cam);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  stage.classList.add('ready');
}
