// Shared base for the collection: loading, renderer, scroll film, quality control. Each site brings its own scene.
import * as T from './vendor.js';
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Models are .glb files wrapped as text in a .json, so any static host serves them.
export async function loadModel(url, onProgress = () => {}) {
  const r = await fetch(url); if (!r.ok) throw new Error('model ' + r.status);
  const size = +(r.headers.get('content-length') || 0), parts = []; let n = 0;
  const rd = r.body.getReader();
  for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; onProgress(n, size); }
  const text = await new Blob(parts).text();
  const buf = Uint8Array.from(atob(JSON.parse(text)[0]), (c) => c.charCodeAt(0)).buffer;
  const l = new T.GLTFLoader(); l.setMeshoptDecoder(T.MeshoptDecoder);
  return l.parseAsync(buf, '');
}

export function makeRenderer(canvas, { exposure = 1, alpha = false } = {}) {
  const r = new T.WebGLRenderer({ canvas, antialias: true, alpha, powerPreference: 'high-performance' });
  r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = exposure;
  return r;
}

// Softbox studio: [x,y,z, width,height, brightness] panels facing the centre, baked into an environment map.
export function studioEnv(renderer, panels, ambient = 0x050506, blur = 0.01) {
  const s = new T.Scene(); s.background = new T.Color(ambient);
  for (const [x, y, z, w, h, b, c = 0xffffff] of panels) {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(b), side: T.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  }
  const p = new T.PMREMGenerator(renderer), t = p.fromScene(s, blur, 0.1, 100).texture; p.dispose(); return t;
}

// Scroll film. Keys: { el, at, ...numbers, m:{phone overrides} }. `at` 0..1 is how far through the section's own travel.
export function film(keys) {
  const names = [...new Set(keys.flatMap((k) => Object.keys(k)))].filter((k) => !['el', 'at', 'm'].includes(k));
  let pos = [], full = [];
  const measure = () => {
    const vh = innerHeight, tall = innerWidth / vh < 0.8; let last = {};
    full = keys.map((k) => (last = { ...last, ...k, ...(tall ? k.m : {}) }));
    pos = keys.map((k) => { const r = $(k.el).getBoundingClientRect(); return r.top + scrollY + k.at * Math.max(0, r.height - vh); });
  };
  const sample = (y) => {
    let i = 0; while (i < pos.length - 2 && y >= pos[i + 1]) i++;
    const t = smooth(pos[i], pos[i + 1], y), a = full[i], b = full[i + 1], o = {};
    for (const n of names) o[n] = mix(a[n] ?? 0, b[n] ?? a[n] ?? 0, t);
    return o;
  };
  measure(); addEventListener('resize', measure); addEventListener('load', measure); document.fonts?.ready.then(measure);
  return { sample, measure };
}
export const travel = (el) => { const r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };

export function smoothScroll() {
  if (calm) return null;
  const l = new T.Lenis({ lerp: 0.11, anchors: true, autoRaf: true }); window.__lenis = l; return l;
}

// Drops resolution, then extras, when a device cannot keep up.
export function quality(renderer, onTier, max = 2) {
  let tier = 2, acc = 0, n = 0, wait = 60; const phone = innerWidth < 820;
  const apply = () => { renderer.setPixelRatio(Math.min(devicePixelRatio || 1, [1, 1.3, phone ? 1.75 : max][tier])); onTier(tier); };
  apply();
  return {
    get tier() { return tier; },
    set(t) { tier = t; apply(); },
    tick(dt) {
      if (window.__still || wait-- > 0) return;
      acc += dt; if (++n < 50) return;
      const ms = (acc / n) * 1000; acc = n = 0;
      if (ms > 26 && tier > 0) { tier--; wait = 40; apply(); }
    },
  };
}

export function menu() {
  const b = $('#menu'), n = $('#nav'); if (!b) return;
  const set = (o) => { document.body.classList.toggle('menu-open', o); b.setAttribute('aria-expanded', o); b.textContent = o ? 'Close' : 'Menu'; };
  b.onclick = () => set(!document.body.classList.contains('menu-open'));
  n.addEventListener('click', (e) => e.target.closest('a') && set(false));
  addEventListener('keydown', (e) => e.key === 'Escape' && set(false));
}
export function reveal(sel = '[data-in]') {
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: 0.2 });
  $$(sel).forEach((e) => io.observe(e));
}
export { T };
