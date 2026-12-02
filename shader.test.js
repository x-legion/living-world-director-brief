const { EFFECTS, shaderLayer } = require('./shaderkit.js');
const crypto = require('crypto');
const createGL = require('gl');
const SC = 0.05, W = Math.round(1920 * SC), H = Math.round(1080 * SC);       // 96x54
const colors = [[.05, .08, .16], [.10, .30, .55], [.95, .45, .20], [.90, .95, 1.0]];
const OVERLAY = new Set(['rays', 'ripple', 'vignette']);                      // alpha layers
const TEXFX = new Set(['texsplit', 'dissolve', 'pixelate']);
const ANIMATED_STATIC = new Set(['vignette', 'ripple']);        // time-independent by design (ripple is driven by P.x)                                // intentionally time-independent
function make(effect) {
  const gl = createGL(W, H, { preserveDrawingBuffer: true, alpha: true });
  const canvas = { width: 0, height: 0, style: {}, getContext: (t) => (t === 'webgl' ? gl : null) };
  const layer = shaderLayer(canvas, EFFECTS[effect], { scale: SC, alpha: OVERLAY.has(effect) || TEXFX.has(effect) });
  if (TEXFX.has(effect)) {                                                    // test texture: bright diagonal bars on transparent
    const n = 64, d = new Uint8Array(n * n * 4);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const on = ((x + y) >> 3) & 1, i = (y * n + x) * 4; d[i] = on ? 255 : 20; d[i + 1] = on ? 220 : 40; d[i + 2] = on ? 80 : 120; d[i + 3] = on ? 255 : 0; }
    layer.texture(d, n, n);
  }
  return layer;
}
function frame(layer, t, p) {
  layer.draw(t, { seed: 3, colors, p });
  const gl = layer.gl, buf = new Uint8Array(W * H * 4); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, buf); return buf;
}
const hash = (b) => crypto.createHash('sha1').update(b).digest('hex').slice(0, 10);
function stats(buf, alphaMode) {
  let n = 0, s = 0, s2 = 0, sat = 0;
  for (let i = 0; i < buf.length; i += 4) { const v = alphaMode ? buf[i + 3] : (buf[i] + buf[i + 1] + buf[i + 2]) / 3; s += v; s2 += v * v; n++; if (!alphaMode && (buf[i] === 255 && buf[i + 1] === 255 && buf[i + 2] === 255)) sat++; }
  const m = s / n; return { mean: m, std: Math.sqrt(Math.max(0, s2 / n - m * m)), satFrac: sat / n };
}
let pass = 0, fail = 0; const rows = [];
for (const name of Object.keys(EFFECTS)) {
  const tag = (ok, msg) => { ok ? pass++ : fail++; if (!ok) rows.push(`FAIL ${name}: ${msg}`); };
  let layer; try { layer = make(name); } catch (e) { tag(false, 'compile/link: ' + e.message.slice(0, 160)); continue; }
  const p0 = name === 'ripple' ? [0.4, 0, 0] : name === 'rays' ? [0, 0.45, 0, 0] : name === 'vignette' ? [0.9, 0, 0, 0] : [0.7, 0, 0, 0];
  const a = frame(layer, 0, p0), b = frame(layer, 3, p0), c = frame(layer, 3, p0), d = frame(layer, 7, p0);
  const alphaMode = OVERLAY.has(name); const sa = stats(a, alphaMode), sd = stats(d, alphaMode);
  tag(sa.std > 2 || sd.std > 2, `blank output (std ${sa.std.toFixed(2)}/${sd.std.toFixed(2)})`);
  tag(hash(b) === hash(c), 'not deterministic for identical inputs');
  if (!ANIMATED_STATIC.has(name) && !TEXFX.has(name)) tag(hash(a) !== hash(b) || hash(b) !== hash(d), 'does not change over time');
  if (!alphaMode) tag(sa.satFrac < 0.5, `mostly saturated white (${(sa.satFrac * 100).toFixed(0)}%)`);
  if (name === 'ripple') { tag(hash(frame(layer, 3, [0.2, 0, 0, 0])) !== hash(frame(layer, 3, [0.6, 0, 0, 0])), 'progress P.x has no effect'); }
  if (TEXFX.has(name)) { const clean = frame(layer, 3, [0, 0, 0, 0]), fx = frame(layer, 3, [0.8, 0, 0, 0]); tag(hash(clean) !== hash(fx), 'effect amount has no visible effect'); }
  rows.push(`ok   ${name.padEnd(9)} std=${sa.std.toFixed(1).padStart(5)} mean=${sa.mean.toFixed(0).padStart(3)}  t0=${hash(a)} t3=${hash(b)} t7=${hash(d)}`);
}
console.log(rows.join('\n')); console.log(`\nSHADER TESTS: ${pass} checks passed, ${fail} failed`); process.exit(fail ? 1 : 0);
