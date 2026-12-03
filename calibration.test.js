// Execute the calibration page script in Node with a stub DOM and a REAL WebGL context for the shader layer.
const fs = require('fs'), createGL = require('gl');
const kit = fs.readFileSync('./kit.js', 'utf8'), sk = fs.readFileSync('./shaderkit.js', 'utf8'), page = fs.readFileSync('./page_script.js', 'utf8');
const glc = createGL(480, 270, { preserveDrawingBuffer: false, alpha: false });
const made = [], styles = [];
const ctx2d = { createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData() {}, drawImage() {} };
const mk = () => { const o = { style: {}, className: '', width: 0, height: 0, setAttribute(k, v) { this.attrs = this.attrs || {}; this.attrs[k] = v; }, getContext: (t) => (t === '2d' ? ctx2d : null) }; made.push(o); return o; };
const glCanvas = { width: 0, height: 0, style: {}, getContext: (t) => (t === 'webgl' ? glc : null) };
const byId = { cv: mk(), gl: glCanvas, ft: mk() };
let ready = null, loop = null;
global.document = { addEventListener: (e, f) => { if (e === 'DOMContentLoaded') ready = f; }, createElement: mk, getElementById: (id) => byId[id], body: { appendChild() {} } };
global.requestAnimationFrame = (f) => { loop = f; };
const src = kit.replace(/if \(typeof module[\s\S]*$/, '') + '\n' + sk.replace(/if \(typeof module[\s\S]*$/, '') + '\n' + page;
new Function(src)();                  // syntax + reference errors surface here
ready();                              // run DOMContentLoaded handler
const gl = glc, buf = new Uint8Array(480 * 270 * 4); let draws = 0, nonblank = 0, errs = 0;
const origDraw = glc.drawArrays.bind(glc); glc.drawArrays = (...a) => { draws++; return origDraw(...a); };
const t0 = Date.now();
for (let tick = 1; tick <= 60; tick++) {          // 30 frames = 60 ticks of 1/60 s
  const t = tick * 1000 / 60; const f = loop; loop = null; f(t);
  if (tick % 2 === 0) { gl.readPixels(0, 0, 480, 270, gl.RGBA, gl.UNSIGNED_BYTE, buf); let s = 0; for (let i = 0; i < buf.length; i += 4) s += buf[i]; if (s > 0) nonblank++; }
}
console.log('nodes with transform set:', made.filter(m => m.className === 'n' && /translate/.test(m.style.transform || '')).length, '/ 150');
console.log('webgl draws over 60 ticks (30 frames):', draws, '(expect about 31: frame 0 + one per frame)');
console.log('non-blank shader frames:', nonblank, '/ 30');
console.log('feTurbulence updated:', !!byId.ft.attrs && byId.ft.attrs.baseFrequency);
console.log('stub run ok in', Date.now() - t0, 'ms');
