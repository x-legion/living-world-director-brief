const K = require('./kit.js'); const assert = require('assert');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };
// determinism
const a = K.rng(42), b = K.rng(42); for (let i = 0; i < 1000; i++) ok(a() === b(), 'rng same seed');
const c = K.rng(43); ok(K.rng(42)() !== c(), 'rng different seeds differ');
let s = 0; const r = K.rng(7); for (let i = 0; i < 20000; i++) s += r(); ok(Math.abs(s / 20000 - 0.5) < 0.01, 'rng mean ~0.5');
// noise
const n1 = K.makeNoise(5), n2 = K.makeNoise(5), n3 = K.makeNoise(6); let mx = 0, same = true, diff = false, maxStep = 0, prev = n1(0, 0.3, 0.7);
for (let i = 1; i < 5000; i++) { const x = i * 0.01, v = n1(x, 0.3, 0.7); mx = Math.max(mx, Math.abs(v)); if (v !== n2(x, 0.3, 0.7)) same = false; if (v !== n3(x, 0.3, 0.7)) diff = true; maxStep = Math.max(maxStep, Math.abs(v - prev)); prev = v; }
ok(same, 'noise deterministic'); ok(diff, 'noise seed matters'); ok(mx <= 1.05, 'noise bounded ' + mx); ok(maxStep < 0.1, 'noise continuous ' + maxStep);
// easing endpoints + monotonic for non-overshoot
for (const k of ['in2', 'out2', 'io2', 'in3', 'out3', 'io3', 'outExpo', 'inExpo', 'ioExpo']) { ok(Math.abs(K.ease[k](0)) < 1e-3 && Math.abs(K.ease[k](1) - 1) < 1e-3, k + ' endpoints'); let p = -1; for (let u = 0; u <= 1.0001; u += .01) { const v = K.ease[k](Math.min(1, u)); ok(v >= p - 1e-9, k + ' monotonic'); p = v; } }
ok(K.ease.outBack(0.8) > 1, 'outBack overshoots'); ok(K.ease.outElastic(.3) !== 1 && K.ease.outElastic(1) === 1, 'elastic ends at 1');
// bezier
const e = K.bez(.2, .8, .2, 1); ok(e(0) === 0 && e(1) === 1, 'bez endpoints'); let pv = 0; for (let u = 0; u <= 1; u += .01) { const v = e(u); ok(v >= pv - 1e-6, 'bez monotonic'); pv = v; } ok(Math.abs(K.bez(.25, .25, .75, .75)(.37) - .37) < 1e-3, 'linear bezier');
// spring
let over = 0; for (let u = 0; u <= 1; u += .01) over = Math.max(over, K.spring(u, 14, .35)); ok(over > 1.02, 'underdamped overshoots'); ok(Math.abs(K.spring(1, 14, .45) - 1) < 1e-9, 'spring ends at 1'); ok(K.spring(.999, 14, .45) > .97 && K.spring(.999, 14, .45) < 1.03, 'spring near 1 at end');
let mono = true, pp = 0; for (let u = 0; u <= 1; u += .01) { const v = K.spring(u, 14, 1.2); if (v < pp - 1e-9) mono = false; pp = v; } ok(mono, 'overdamped monotonic');
// seg / remap / pulse / shake
ok(K.seg(5, 10, 20) === 0 && K.seg(25, 10, 20) === 1 && K.seg(15, 10, 20) === .5, 'seg');
ok(K.breath(0, 4000) < 1e-9 && Math.abs(K.breath(2000, 4000) - 1) < 1e-9, 'breath'); ok(K.breath(1000, 4000, .5) !== K.breath(1000, 4000, 0), 'phase offsets differ');
ok(K.beat(0, 1000) === 1 && K.beat(999, 1000) < .01, 'beat decays');
const nz = K.makeNoise(1); const sh0 = K.shake(100, 100, 20, 400, nz), sh1 = K.shake(499, 100, 20, 400, nz), sh2 = K.shake(700, 100, 20, 400, nz);
ok(Math.hypot(sh1.x, sh1.y) < 0.2 && sh2.x === 0 && sh2.y === 0, 'shake decays to zero'); ok(K.shake(50, 100, 20, 400, nz).x === 0, 'no shake before impact');
// purity: same inputs same outputs across calls (state-free)
for (let t = 0; t < 90000; t += 1337) ok(K.wander(nz, t, 10) === K.wander(nz, t, 10), 'wander pure');
console.log('KIT TESTS PASSED:', n, 'assertions');
