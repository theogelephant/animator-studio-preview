// The studio car: a real 3D car with doors, nose, wheels, lamps and paint that can be opened, repainted and polished.
// Taught to the Animator from sites/collection/01-drivex (Dec 30, 2026). Used by designs/studio-car.js.
// Car: Car Concept by Eric Chadwick, (c) 2024 Darmstadt Graphics Group GmbH, CC BY 4.0, modified. The page must keep that credit.
import { T, clamp, mix, smooth, calm, loadModel, makeRenderer, studioEnv, film, quality } from './studio-car/kit.js';
const here = new URL('./studio-car/', import.meta.url).href;

/* ---------- light that really reflects: ceiling tubes solved per pixel in the paint ---------- */
const U = { uLong: { value: 0 }, uBars: { value: 0 }, uTravel: { value: 0 }, uSweep: { value: 2 }, uGlow: { value: 0 }, uDull: { value: 0 } };
function lit(mat, gain = 1, paint) {
  const own = { uGain: { value: gain }, uFrom: { value: new T.Color() }, uTo: { value: new T.Color() }, uPaint: { value: paint ? 1 : 0 } };
  mat.userData.own = own;
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, own);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <project_vertex>', '#include <project_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vWP; uniform float uLong,uBars,uTravel,uSweep,uGlow,uDull,uGain,uPaint; uniform vec3 uFrom,uTo;
float bar(float x,float w,float s){return smoothstep(w+s,w,abs(x));}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float swp=(vWP.z+2.2)/4.8; if(uPaint>.5) diffuseColor.rgb=mix(uFrom,uTo,smoothstep(uSweep+.015,uSweep-.015,swp)); float dull=uPaint*uDull*smoothstep(uSweep-.01,uSweep+.02,swp); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.195,.185)+diffuseColor.rgb*.4,dull);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.95,dull);').replace('material.clearcoat = clearcoat;', 'material.clearcoat = clearcoat;')
      .replace('#include <opaque_fragment>', `
vec3 Vw=normalize(vWP-cameraPosition), Nw=inverseTransformDirection(normal,viewMatrix), Rw=reflect(Vw,Nw);
if(Rw.y>.03){ vec2 h=vWP.xz+Rw.xz*(3.4-vWP.y)/Rw.y; float far=exp(-length(h-vWP.xz)*.09);
 vec2 w=min(fwidth(h),vec2(6.)); float L=bar(abs(h.x)-1.7,.13,.09+w.x)/(1.+w.x*3.)*step(abs(h.y),9.)+bar(abs(h.x)-3.6,.05,.08+w.x)/(1.+w.x*4.)*.6;
 float B=bar(mod(h.y+uTravel,4.5)-2.25,.22,.16+min(w.y,1.5))/(1.+w.y*2.)*step(abs(h.x),3.2);
 float F=.05+.95*pow(1.-clamp(dot(-Vw,Nw),0.,1.),4.);
 outgoingLight+=vec3(1.,.985,.96)*(L*uLong+B*uBars)*far*(.16+F)*2.6*uGain*(1.-dull*.93); }
if(uPaint>.5) outgoingLight+=vec3(1.)*uGlow*smoothstep(.035,0.,abs(swp-uSweep))*.9;
#include <opaque_fragment>`);
  };
  return mat;
}


async function build(R, opts) {
  const S = new T.Scene(); S.background = new T.Color(0x000000); S.fog = new T.Fog(0x000000, 16, 46);
  const cam = new T.PerspectiveCamera(30, 1, .1, 90);
  S.environment = studioEnv(R, [[-6, 2.2, 1, 7, .7, 9], [6, 2.6, -1, 8, .5, 7], [0, 7, 0, 2.2, 9, 3.2], [0, 1.6, 9, 5, .35, 5], [0, 2.4, -9, 6, .5, 5], [-4, .4, 7, 1.5, 1.5, .8], [7, 1.2, 5, 5, 2.4, .55], [-7, 1.5, -5, 6, 3, .45]], 0x0a0b0e, .012);
  const key = new T.DirectionalLight(0xffffff, .5); key.position.set(-3, 6, 4); S.add(key);

  const g = await loadModel(opts.model, opts.onLoad);
  const car = new T.Group(), root = g.scene; car.add(root); S.add(car);
  const by = (n) => root.getObjectByName(n);

  /* materials */
  const paints = [], mats = new Map(); let head, tail;
  root.traverse((o) => {
    if (!o.isMesh) return; const m = o.material, n = m.name || ''; if (mats.has(m)) { o.material = mats.get(m); return; }
    let r = m;
    if (/^Paint/.test(n)) { r = new T.MeshPhysicalMaterial({ name: n, normalMap: null, aoMap: m.aoMap, metalness: .55, roughness: .42, clearcoat: 1, clearcoatRoughness: .035, side: m.side }); r.userData.slot = n.startsWith('Paint 1') ? 0 : 1; lit(r, 1, true); paints.push(r); }
    else if (n === 'Glass') { r = new T.MeshPhysicalMaterial({ color: 0x020203, metalness: 0, roughness: .03, transparent: true, opacity: .62, envMapIntensity: 1.4, side: m.side }); lit(r, .9); }
    else if (n === 'Headlight') { r = new T.MeshBasicMaterial({ color: 0xffffff }); head = r; }
    else if (n === 'Brakelight') { r = new T.MeshBasicMaterial({ color: 0xff1208 }); tail = r; }
    else if (/Interior 3/.test(n)) { r = m.clone(); r.userData.trim = 1; paints.trim = [...(paints.trim || []), r]; }
    else if (m.isMeshStandardMaterial) { r = m; r.envMapIntensity = 1; if (/Rim/.test(n)) { r.metalness = 1; r.roughness = .28; r.color.set(0x8a8d92); r.emissive?.set(0); lit(r, .35); } if (/Tireside/.test(n)) { r.map = null; r.color.set(0x0c0c0d); r.roughness = .7; } if (/Brake$/.test(n)) { r.color.set(0x8d0f12); r.emissive?.set(0); } }
    mats.set(m, r); o.material = r;
  });
  const setPaint = (i, now) => {
    for (const p of paints) { const o = p.userData.own; o.uFrom.value.copy(o.uTo.value); o.uTo.value.set(i[p.userData.slot]); }
    paints.trim?.forEach((t) => t.color.set(opts.trim ?? 0x1a1714));
    T.gsap.killTweensOf(U.uSweep); T.gsap.killTweensOf(U.uGlow);
    if (now || calm) { U.uSweep.value = 2; U.uGlow.value = 0; return; }
    T.gsap.fromTo(U.uSweep, { value: -.1 }, { value: 1.15, duration: 1.5, ease: 'power2.inOut' }); T.gsap.fromTo(U.uGlow, { value: 2.4 }, { value: 0, duration: 1.5, ease: 'power2.in' });
  };
  setPaint(opts.paint, true); setPaint(opts.paint, true);

  /* a plate with the brand on it */
  { const c = document.createElement('canvas'); c.width = 512; c.height = 156; const x = c.getContext('2d'); x.fillStyle = '#0b0b0c'; x.fillRect(0, 0, 512, 156); x.fillStyle = '#e9e9e9'; x.font = '600 92px Instrument, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; let px = 92; x.font = `600 ${px}px system-ui, Arial`; while (x.measureText(opts.plate).width > 460 && px > 30) x.font = `600 ${(px -= 4)}px system-ui, Arial`; x.fillText(opts.plate, 256, 84);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const old = by('License_Plate') || by('License Plate'), box = new T.Box3().setFromObject(old); old.visible = false;
    const p = new T.Mesh(new T.PlaneGeometry(.36, .11), new T.MeshStandardMaterial({ map: t, roughness: .5, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .25 })); p.position.set(0, (box.min.y + box.max.y) / 2, box.min.z - .006); p.rotation.y = Math.PI; car.add(p); }

  /* wheels: find each axle, then steer and spin about it */
  const wheels = ['FrontL', 'FrontR', 'RearL', 'RearR'].map((n) => {
    const w = by('Wheel' + n); w.updateWorldMatrix(true, true); const pts = [], v = new T.Vector3();
    w.traverse((o) => { if (o.isMesh) { const a = o.geometry.attributes.position; for (let i = 0; i < a.count; i += 23) pts.push(v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld).clone()); } });
    const box = new T.Box3().setFromPoints(pts), c = box.getCenter(new T.Vector3()); let best = 9, yaw = 0;
    for (let a = -.5; a <= .5; a += .01) { let lo = 9, hi = -9; for (const p of pts) { const x = (p.x - c.x) * Math.cos(a) - (p.z - c.z) * Math.sin(a); lo = Math.min(lo, x); hi = Math.max(hi, x); } if (hi - lo < best) { best = hi - lo; yaw = a; } }
    const steer = new T.Group(), spin = new T.Group(); steer.position.copy(c); steer.rotation.y = yaw; car.add(steer); steer.add(spin); car.updateWorldMatrix(true, true);
    for (const o of [...w.children]) (/BrakePad/.test(o.name) ? steer : spin).attach(o);
    return { steer, spin, yaw, front: n.startsWith('F'), c };
  });

  /* hinged parts */
  const hinge = (names, at) => { const h = new T.Group(); h.position.set(...at); car.add(h); car.updateWorldMatrix(true, true); for (const n of names) { const o = by(n); if (o) h.attach(o); } return h; };
  const doorL = hinge(['BodyDoorLColor1'], [1.0, .62, .98]), doorR = hinge(['BodyDoorRColor1'], [-1.0, .62, .98]);
  const nose = hinge(['BodyHood'], [0, .2, 2.36]);
  const anchors = { door: [doorL, new T.Vector3(.02, .3, -1.1)], cabin: [car, new T.Vector3(.42, .5, -.05)], engine: [car, new T.Vector3(.1, .74, 1.85)], disc: [car, new T.Vector3(1.12, .46, 1.48)] };

  /* lamps */
  const dot = (stops, w = 256, h = 256) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), gr = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); stops.forEach(([a, b]) => gr.addColorStop(a, b)); x.setTransform(1, 0, 0, h / w, 0, 0); x.fillStyle = gr; x.fillRect(0, 0, w, w); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };
  const soft = dot([[0, 'rgba(255,255,255,1)'], [.12, 'rgba(255,255,255,.55)'], [.35, 'rgba(255,255,255,.12)'], [1, 'rgba(255,255,255,0)']]);
  const spr = (x, y, z, w, h, col) => { const s = new T.Sprite(new T.SpriteMaterial({ map: soft, color: col, blending: T.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); s.position.set(x, y, z); s.scale.set(w, h, 1); car.add(s); return s; };
  const heads = [], tails = [];
  for (const s of [-1, 1]) { heads.push(spr(.6 * s, .66, 2.33, .62, .34, 0xdfeaff), spr(.6 * s, .66, 2.36, 2.3, .05, 0xc6dbff)); tails.push(spr(.35 * s, .96, -1.72, .9, .28, 0xff1a0c)); }
  const beamMat = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: { k: { value: 0 } }, vertexShader: 'varying vec2 u;varying vec3 n,v;void main(){u=uv;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec2 u;varying vec3 n,v;uniform float k;void main(){float a=pow(abs(dot(n,v)),1.6)*pow(u.y,2.6);gl_FragColor=vec4(vec3(.8,.9,1.)*a*k*.16,1.);}' });
  const beams = [-1, 1].map((s) => { const c = new T.Mesh(new T.CylinderGeometry(.05, .95, 6.5, 40, 1, true).translate(0, -3.25, 0), beamMat); c.position.set(.6 * s, .66, 2.3); c.rotation.set(-Math.PI / 2 + .07, 0, 0); c.rotation.z = -.05 * s; car.add(c); return c; });
  const pool = new T.Mesh(new T.PlaneGeometry(5.4, 9), new T.MeshBasicMaterial({ map: soft, color: 0xaebfe0, transparent: true, blending: T.AdditiveBlending, depthWrite: false, opacity: 0 })); pool.rotation.x = -Math.PI / 2; pool.position.set(0, .012, 5.6); S.add(pool);
  const redPool = new T.Mesh(new T.PlaneGeometry(4.6, 3.4), pool.material.clone()); redPool.material.color.set(0xff1509); redPool.rotation.x = -Math.PI / 2; redPool.position.set(0, .012, -2.9); S.add(redPool);

  /* floor: polished concrete, blurred reflection */
  const small = innerWidth < 820, floor = new T.Reflector(new T.CircleGeometry(30, 64), { textureWidth: small ? 512 : 1024, textureHeight: small ? 512 : 1024, clipBias: .001, multisample: 0, shader: {
    name: 'floor', uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, uK: { value: 1 }, uT: { value: 0 }, uL: { value: 0 } },
    vertexShader: 'uniform mat4 textureMatrix;varying vec4 vU;varying vec3 vP;void main(){vU=textureMatrix*vec4(position,1.);vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform sampler2D tDiffuse;uniform float uK,uT,uL;varying vec4 vU;varying vec3 vP;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 q=vec2(vP.x,vP.z+uT);float g=n(q*1.3)*.55+n(q*5.)*.3+n(q*21.)*.15;vec2 u=vU.xy/vU.w;float r=.0035+.006*g;vec3 c=vec3(0.);float w=0.;
for(int i=0;i<14;i++){float a=float(i)*2.4,s=sqrt((float(i)+.5)/14.);float k=1.-s*.6;c+=min(texture2D(tDiffuse,u+vec2(cos(a)*.7,sin(a)*1.6)*s*r).rgb,vec3(6.))*k;w+=k;}c/=w;
float d=length(vP.xz);vec3 V=normalize(cameraPosition-vP);float F=.22+.6*pow(1.-V.y,3.);float base=.012*(.45+g)*exp(-d*.16)*(1.+uL*2.);
vec3 o=c*F*uK*(.72+.5*g)+vec3(base);o*=smoothstep(27.,9.,d);gl_FragColor=vec4(o,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` } });
  floor.rotation.x = -Math.PI / 2; S.add(floor);
  const plain = new T.Mesh(new T.CircleGeometry(30, 48), new T.MeshBasicMaterial({ map: soft, color: 0x15161a, fog: false })); plain.rotation.x = -Math.PI / 2; plain.visible = false; S.add(plain);

  const lampIn = new T.PointLight(0xfff1df, 0, 3.4, 1.6); lampIn.position.set(0, 1.35, .15); car.add(lampIn); const lampBay = new T.PointLight(0xffffff, 0, 3, 1.6); lampBay.position.set(.3, 1.5, 1.9); car.add(lampBay);
  /* studio tubes and tunnel */
  const tube = (n) => { const m = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, fog: true }), n); m.frustumCulled = false; S.add(m); return m; };
  const room = tube(20), M = new T.Matrix4(), put = (m, i, x, y, z, a, b, c) => m.setMatrixAt(i, M.makeScale(a, b, c).setPosition(x, y, z));
  for (let i = 0; i < 20; i++) { const s = i % 2 ? 1 : -1, k = i >> 1; put(room, i, s * 8.2, 2.1, k * 2.6 - 11.7, .05, k % 5 === 2 ? 0 : 3.2, .05); }
  return { S, cam, car, wheels, doorL, doorR, nose, anchors, head, tail, heads, tails, beamMat, pool, redPool, floor, plain, room, put, lampIn, lampBay, setPaint };
}

/* camera and state for each kind of job. sx/sy move the car in the frame; m = phone */
const BASE = { tx: 0, ty: .52, tz: .2, az: 37, el2: 7, d: 8.4, fov: 28, sx: .19, sy: -.02, lamp: .6, tail: .4, room: 0, long: 1, rot: 0, hover: 0, door: 0, nose: 0, dull: 0, sweep: 2, m: { d: 16.4, sx: 0, sy: .2 } };
const KINDS = {
  hero: [{ hover: 1, lamp: 1 }, { hover: 1, lamp: 1, az: 58, el2: 5, rot: .7 }],
  wash: [{ az: 88, el2: 4, d: 9.4, room: 1, rot: -.6, m: { d: 18.5, room: 0 } }, { az: 112, el2: 8, d: 9, room: 1, rot: 1.2, m: { d: 18.5, room: 0 } }],
  cabin: [{ tz: -.1, az: 100, el2: 12, d: 6.4, sx: .2, door: .25, m: { d: 11.5 } }, { tz: -.1, az: 124, el2: 24, d: 5.2, sx: .22, door: 1, m: { d: 9 } }],
  paint: [{ az: 60, el2: 12, d: 7.8, dull: 1, sweep: -.1, m: { d: 15.6 } }, { az: 72, el2: 9, d: 7.6, dull: 1, sweep: 1.15, rot: .5, m: { d: 15.6 } }],
  wheel: [{ tx: 1, ty: .42, tz: 1.46, az: 74, el2: 7, d: 3.7, fov: 29, m: { d: 5.6, sy: .16 } }, { tx: 1, ty: .42, tz: 1.46, az: 52, el2: 4, d: 3, rot: 1.6, m: { d: 4.8, sy: .16 } }],
  engine: [{ tz: 1.3, ty: .66, az: 62, el2: 24, d: 6, nose: .3, m: { d: 11 } }, { tz: 1.5, ty: .66, az: 96, el2: 36, d: 4.8, nose: 1, m: { d: 9 } }],
  lamp: [{ tx: .4, ty: .6, tz: 1.9, az: 44, el2: 7, d: 4.6, lamp: 0, tail: 0, m: { d: 7 } }, { tx: .5, ty: .6, tz: 2, az: 30, el2: 5, d: 3.3, lamp: 1, tail: 0, m: { d: 5.6 } }],
  tail: [{ tz: -.4, az: 200, el2: 9, d: 7.8, tail: 1, m: { d: 14.5 } }, { tz: -.4, az: 222, el2: 7, d: 7.4, tail: 1, room: 1, rot: 2, m: { d: 14.5, room: 0 } }],
  front: [{ az: 14, el2: 5, d: 8, lamp: 1, m: { d: 14 } }, { az: -18, el2: 8, d: 7.8, lamp: 1, rot: .6, m: { d: 15 } }],
  top: [{ az: 60, el2: 48, d: 10, m: { d: 18 } }, { az: 88, el2: 74, d: 11, m: { d: 20 } }],
  end: [{ az: 214, el2: 8, d: 8.6, tail: 1, lamp: .8, m: { sy: .3, d: 17 } }, { az: 224, el2: 7, d: 10, tail: 1, lamp: .8, m: { sy: .3, d: 18 } }],
};
export const kinds = Object.keys(KINDS);

/* cfg: canvas, plate, paint [body, trim], beats [{ el, kind, paint? }] in page order, onReady, onLost */
export async function mount(cfg) {
  const canvas = cfg.canvas, R = makeRenderer(canvas, { exposure: 1.05 });
  const c0 = await build(R, { model: here + 'car.json', paint: cfg.paint || [0x050506, 0x050506], plate: cfg.plate || '', onLoad: cfg.onLoad });
  const { S, cam } = c0, keys = [];
  for (const b of cfg.beats) { const [p, q] = KINDS[b.kind] || KINDS.front, last = b === cfg.beats[cfg.beats.length - 1]; [[p, .06], [q, last ? 1 : .94]].forEach(([k, at]) => keys.push({ el: b.el, at, ...BASE, ...k, m: { ...BASE.m, ...k.m } })); }
  const F = film(keys);
  const Q = quality(R, (t) => { c0.floor.visible = t > 0; c0.plain.visible = t === 0; size(); });
  function size() { const w = canvas.clientWidth, h = canvas.clientHeight; if (w && h) { R.setSize(w, h, false); cam.aspect = w / h; } }
  addEventListener('resize', size); size();
  let px = 0, mx = 0, yaw = 0, yv = 0, drag = null, cur = null, prev = performance.now(), clock = 0, on = 0, last = -1, dead = false, tint = -1;
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') px = e.clientX / innerWidth - .5; if (drag !== null) { yv = -(e.clientX - drag) * .32; yaw += yv; drag = e.clientX; } });
  canvas.addEventListener('pointerdown', (e) => { drag = e.clientX; yv = 0; }); const drop = () => { drag = null; }; addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  canvas.addEventListener('webglcontextlost', () => { dead = true; cfg.onLost?.(); });
  const els = cfg.beats.map((b) => document.querySelector(b.el));
  function draw(t) {
    if (dead) return; const dt = Math.min(.05, Math.max(0, (t - prev) / 1000)); prev = t; clock += dt; Q.tick(dt); on = Math.min(1, on + dt / 1.6);
    const y = scrollY, s = F.sample(y), moved = last >= 0 && Math.abs(y - last) > 1; last = y;
    const k = !cur || window.__still ? 1 : 1 - Math.exp(-dt * 9); cur ??= { ...s }; for (const n in s) cur[n] = mix(cur[n], s[n], k); const c = cur, still = calm || window.__still, ig = still ? 1 : on < .3 ? 0 : on < .36 ? .7 : on < .44 ? .12 : smooth(.44, .8, on), up0 = still ? 1 : smooth(0, .55, on);
    let near = 0; els.forEach((e, i) => { if (e.getBoundingClientRect().top < innerHeight * .5) near = i; }); if (near !== tint) { const p = cfg.beats[near].paint || cfg.paint || [0x050506, 0x050506], q = tint < 0 ? null : cfg.beats[tint].paint || cfg.paint || [0x050506, 0x050506]; tint = near; if (!q || p[0] !== q[0]) c0.setPaint(p, !q); }
    if (c.dull > .02) { T.gsap.killTweensOf(U.uSweep); T.gsap.killTweensOf(U.uGlow); U.uSweep.value = c.sweep; U.uGlow.value = 1.6 * c.dull; } else if (!T.gsap.isTweening(U.uSweep)) { U.uSweep.value = 2; U.uGlow.value = 0; }
    U.uDull.value = c.dull; U.uLong.value = c.long * up0; U.uBars.value = 0;
    c0.car.position.y = c.hover * (.1 + (calm ? 0 : Math.sin(clock * 1.1) * .018));
    for (const w of c0.wheels) w.steer.rotation.y = w.yaw;
    const sw = smooth(0, .7, c.door), up = smooth(.15, 1, c.door); c0.doorL.rotation.set(up * .95, -sw * .42, 0, 'YXZ'); c0.doorR.rotation.set(up * .95, sw * .42, 0, 'YXZ'); c0.nose.rotation.x = c.nose * .95;
    const L = c.lamp * ig, TL = c.tail * ig, view = Math.cos(((c.az + yaw) * Math.PI) / 180) * Math.cos((c.el2 * Math.PI) / 180);
    c0.head.color.setScalar(.08 + L * 6); c0.tail.color.setRGB(.1 + TL * 5, TL * .16, TL * .07); c0.beamMat.uniforms.k.value = L; c0.pool.material.opacity = L * .13; c0.redPool.material.opacity = TL * .16;
    c0.heads.forEach((h, i) => { h.material.opacity = L * smooth(-.1, .75, view) * (i % 2 ? .75 : 1); }); c0.tails.forEach((h) => { h.material.opacity = TL * smooth(.15, -.7, view) * .8; });
    c0.lampIn.intensity = c.door * 7; c0.lampBay.intensity = c.nose * 9;
    c0.room.visible = c.room > .01; if (c0.room.visible) { c0.room.material.opacity = c.room * up0; const a = ((c.az + yaw) * Math.PI) / 180, sx = Math.sin(a), cz = Math.cos(a); for (let i = 0; i < 20; i++) { const q = i % 2 ? 1 : -1, j = i >> 1, z = j * 2.6 - 11.7, off = q * 8.2 * sx + z * cz > 1 || (innerWidth > 820 && q * 8.2 * cz - z * sx < -1.6); c0.put(c0.room, i, q * 8.2, 2.1, z, .05, off || j % 5 === 2 ? 0 : 3.2, .05); } c0.room.instanceMatrix.needsUpdate = true; }
    if (drag === null) { yaw += yv; yv *= Math.exp(-dt * 4); if (moved) yaw *= Math.exp(-dt * 3); } yaw = ((yaw + 540) % 360) - 180; mx += (px - mx) * (1 - Math.exp(-dt * 3));
    const az = ((c.az + yaw + mx * 9) * Math.PI) / 180, el = (clamp(c.el2, .8, 88) * Math.PI) / 180, W = canvas.clientWidth, H = canvas.clientHeight;
    cam.position.set(c.tx + Math.sin(az) * Math.cos(el) * c.d, Math.max(.12, c.ty + Math.sin(el) * c.d), c.tz + Math.cos(az) * Math.cos(el) * c.d); cam.fov = c.fov; cam.setViewOffset(W, H, -c.sx * W, c.sy * H, W, H); cam.lookAt(c.tx, c.ty, c.tz); cam.updateMatrixWorld();
    S.environmentRotation.y = c.rot + mx * .5 + (calm ? 0 : Math.sin(clock * .25) * .12); S.environmentIntensity = up0;
    R.render(S, cam);
  }
  /* nothing is drawn while the car is hidden behind the rest of the page */
  let live = true; const loop = (t) => { if (!live || dead) return; draw(t); requestAnimationFrame(loop); };
  const wake = () => { const v = !document.hidden && !(cfg.away && cfg.away()); if (v && !live) { live = true; prev = performance.now(); requestAnimationFrame(loop); } else if (!v) live = false; };
  addEventListener('scroll', wake, { passive: true }); document.addEventListener('visibilitychange', wake);
  draw(performance.now()); requestAnimationFrame(loop);
  return { setPaint: (p) => { cfg.paint = p; cfg.beats.forEach((b) => delete b.paint); c0.setPaint(p); }, measure: F.measure };
}
