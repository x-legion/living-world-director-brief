/* KIT: deterministic helpers. Every value is a pure function of time t (ms) and seeds.
   No Date, no Math.random, no DOM. Paste at the top of the page script. */
const TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const remap = (x, a, b, c, d) => c + (d - c) * clamp((x - a) / (b - a), 0, 1);
const seg = (t, a, b) => clamp((t - a) / (b - a));        // progress 0..1 of t inside [a,b] (same unit as t)
const smooth = (u) => u * u * (3 - 2 * u);

/* seeded random: mulberry32 */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* seeded 3D gradient noise, returns about -1..1. Use for drift, wobble, flow fields. */
function makeNoise(seed) {
  const r = rng(seed), perm = Array.from({ length: 256 }, (_, i) => i), p = new Uint8Array(512);
  for (let i = 255; i > 0; i--) { const j = (r() * (i + 1)) | 0; [perm[i], perm[j]] = [perm[j], perm[i]]; }
  for (let i = 0; i < 512; i++) p[i] = perm[i & 255];
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10), L = (a, b, t) => a + t * (b - a);
  const grad = (h, x, y, z) => { h &= 15; const u = h < 8 ? x : y, v = h < 4 ? y : (h === 12 || h === 14) ? x : z; return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); };
  return (x, y = 0, z = 0) => {
    const X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255;
    x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z);
    const u = fade(x), v = fade(y), w = fade(z);
    const A = p[X] + Y, AA = p[A] + Z, AB = p[A + 1] + Z, B = p[X + 1] + Y, BA = p[B] + Z, BB = p[B + 1] + Z;
    return L(
      L(L(grad(p[AA], x, y, z), grad(p[BA], x - 1, y, z), u), L(grad(p[AB], x, y - 1, z), grad(p[BB], x - 1, y - 1, z), u), v),
      L(L(grad(p[AA + 1], x, y, z - 1), grad(p[BA + 1], x - 1, y, z - 1), u), L(grad(p[AB + 1], x, y - 1, z - 1), grad(p[BB + 1], x - 1, y - 1, z - 1), u), v), w);
  };
}

/* easing: all take u in 0..1 and return 0..1 (back/elastic overshoot past 1 on purpose) */
const ease = {
  in2: (u) => u * u, out2: (u) => 1 - (1 - u) * (1 - u), io2: (u) => u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2,
  in3: (u) => u * u * u, out3: (u) => 1 - Math.pow(1 - u, 3), io3: (u) => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2,
  outExpo: (u) => u >= 1 ? 1 : 1 - Math.pow(2, -10 * u), inExpo: (u) => u <= 0 ? 0 : Math.pow(2, 10 * u - 10),
  ioExpo: (u) => u <= 0 ? 0 : u >= 1 ? 1 : u < .5 ? Math.pow(2, 20 * u - 10) / 2 : (2 - Math.pow(2, -20 * u + 10)) / 2,
  outBack: (u, s = 1.70158) => { const c = s + 1; return 1 + c * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2); },
  outElastic: (u) => u <= 0 ? 0 : u >= 1 ? 1 : Math.pow(2, -10 * u) * Math.sin((u * 10 - 0.75) * (TAU / 3)) + 1,
};
/* css-style cubic-bezier easing: const e = bez(.2,.8,.2,1); e(u) */
function bez(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const X = (s) => ((ax * s + bx) * s + cx) * s, Y = (s) => ((ay * s + by) * s + cy) * s, dX = (s) => (3 * ax * s + 2 * bx) * s + cx;
  return (u) => {
    if (u <= 0) return 0; if (u >= 1) return 1;
    let s = u;
    for (let i = 0; i < 8; i++) { const e = X(s) - u; if (Math.abs(e) < 1e-6) return Y(s); const d = dX(s); if (Math.abs(d) < 1e-6) break; s -= e / d; }
    let lo = 0, hi = 1; s = u;
    for (let i = 0; i < 24; i++) { const e = X(s); if (Math.abs(e - u) < 1e-6) break; if (e < u) lo = s; else hi = s; s = (lo + hi) / 2; }
    return Y(s);
  };
}
/* analytic damped spring 0->1 over normalized time u (0..1). zeta<1 overshoots; k = stiffness (higher = snappier) */
function spring(u, k = 14, zeta = 0.45) {
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  const w = k, wd = w * Math.sqrt(Math.max(1e-6, 1 - zeta * zeta));
  if (zeta >= 1) return 1 - Math.exp(-w * u) * (1 + w * u);
  return 1 - Math.exp(-zeta * w * u) * (Math.cos(wd * u) + (zeta * w / wd) * Math.sin(wd * u));
}

/* the world's pulse: slow breath 0..1 and a beat that spikes then decays. phase offsets make layers breathe out of sync */
const breath = (t, periodMs, phase = 0) => 0.5 - 0.5 * Math.cos(TAU * (t / periodMs + phase));
const beat = (t, periodMs, decay = 6) => { const f = ((t % periodMs) + periodMs) % periodMs / periodMs; return Math.exp(-decay * f); };
/* decaying shake after an impact at t0: returns {x,y,r} in px/deg. pass a noise fn from makeNoise */
function shake(t, t0, amp, durMs, n, freq = 0.03) {
  const k = t - t0; if (k < 0 || k > durMs) return { x: 0, y: 0, r: 0 };
  const d = Math.pow(1 - k / durMs, 2), s = k * freq;
  return { x: n(s, 1.7, 0) * amp * d, y: n(s, 9.2, 0) * amp * d, r: n(s, 4.1, 0) * amp * 0.08 * d };
}
/* idle life: slow organic wander for any value. a = amplitude, f = cycles per second */
const wander = (n, t, a, f = 0.25, off = 0) => n(t / 1000 * f, off, 0) * a;
if (typeof module !== 'undefined') module.exports = { TAU, clamp, lerp, remap, seg, smooth, rng, makeNoise, ease, bez, spring, breath, beat, shake, wander };
