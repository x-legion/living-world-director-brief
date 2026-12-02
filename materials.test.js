const { MATERIALS } = require('./materials.js'); const crypto = require('crypto');
const createGL = require('gl'); const W = 192, H = 108;
const gl = createGL(W, H, { preserveDrawingBuffer: true, alpha: true });
// --- tiny math: row-free column-major mat4 helpers ---
const persp = (fov, a, n, f) => { const t = 1 / Math.tan(fov / 2); return [t / a,0,0,0, 0,t,0,0, 0,0,(f+n)/(n-f),-1, 0,0,2*f*n/(n-f),0]; };
const mul = (a, b) => { const o = new Array(16).fill(0); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c*4+r] += a[k*4+r] * b[c*4+k]; return o; };
const rotY = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c,0,-s,0, 0,1,0,0, s,0,c,0, 0,0,0,1]; };
const trans = (x, y, z) => [1,0,0,0, 0,1,0,0, 0,0,1,0, x,y,z,1];
// --- unit sphere ---
const pos = [], nor = [], idx = [], LA = 40, LO = 56;
for (let i = 0; i <= LA; i++) { const th = i * Math.PI / LA; for (let j = 0; j <= LO; j++) { const ph = j * 2 * Math.PI / LO, x = Math.sin(th)*Math.cos(ph), y = Math.cos(th), z = Math.sin(th)*Math.sin(ph); pos.push(x,y,z); nor.push(x,y,z); } }
for (let i = 0; i < LA; i++) for (let j = 0; j < LO; j++) { const a = i*(LO+1)+j, b = a+LO+1; idx.push(a,b,a+1, b,b+1,a+1); }
const buf = (data, T, tgt) => { const b = gl.createBuffer(); gl.bindBuffer(tgt, b); gl.bufferData(tgt, data, gl.STATIC_DRAW); return b; };
const pb = buf(new Float32Array(pos), 0, gl.ARRAY_BUFFER), nb = buf(new Float32Array(nor), 0, gl.ARRAY_BUFFER), ib = buf(new Uint16Array(idx), 0, gl.ELEMENT_ARRAY_BUFFER);
// three's ShaderMaterial prefix equivalents
const VPRE = 'uniform mat4 modelViewMatrix; uniform mat4 projectionMatrix; uniform mat3 normalMatrix; attribute vec3 position; attribute vec3 normal; attribute vec2 uv;\n';
const FPRE = 'precision highp float;\n';
function build(m) {
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
  const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VPRE + m.vertex)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FPRE + m.fragment));
  gl.bindAttribLocation(p, 0, 'position'); gl.bindAttribLocation(p, 1, 'normal'); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); return p;
}
function render(prog, u, angle) {
  gl.useProgram(prog); gl.viewport(0, 0, W, H); gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  const mv = mul(trans(0, 0, -3.2), rotY(angle)), pr = persp(40 * Math.PI / 180, W / H, .1, 50);
  const nm = [mv[0],mv[1],mv[2], mv[4],mv[5],mv[6], mv[8],mv[9],mv[10]];
  gl.uniformMatrix4fv(gl.getUniformLocation(prog, 'modelViewMatrix'), false, new Float32Array(mv));
  gl.uniformMatrix4fv(gl.getUniformLocation(prog, 'projectionMatrix'), false, new Float32Array(pr));
  gl.uniformMatrix3fv(gl.getUniformLocation(prog, 'normalMatrix'), false, new Float32Array(nm));
  for (const [k, v] of Object.entries(u)) { const l = gl.getUniformLocation(prog, k); if (l) Array.isArray(v) ? gl.uniform3f(l, v[0], v[1], v[2]) : gl.uniform1f(l, v); }
  gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, nb); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
  const o = new Uint8Array(W * H * 4); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, o); return o;
}
const hash = (b) => crypto.createHash('sha1').update(b).digest('hex').slice(0, 10);
const covered = (b) => { let n = 0; for (let i = 3; i < b.length; i += 4) if (b[i] > 0) n++; return n / (W * H); };
const stdv = (b) => { let s = 0, s2 = 0, n = 0; for (let i = 0; i < b.length; i += 4) if (b[i+3] > 0) { const v = (b[i]+b[i+1]+b[i+2])/3; s += v; s2 += v*v; n++; } const m = s/Math.max(n,1); return Math.sqrt(Math.max(0, s2/Math.max(n,1) - m*m)); };
const C = { uC0: [.1,.2,.45], uC1: [.9,.5,.2], uC2: [.7,.9,1] };
let pass = 0, fail = 0; const t = (ok, msg) => { ok ? pass++ : (fail++, console.log('FAIL', msg)); };
for (const name of Object.keys(MATERIALS)) {
  let prog; try { prog = build(MATERIALS[name]); } catch (e) { t(false, name + ' compile: ' + e.message.slice(0, 200)); continue; }
  const u0 = { ...C, uTime: 0, uAmp: .35, uK: .0 }, u1 = { ...C, uTime: 4, uAmp: .35, uK: .0 };
  const a = render(prog, u0, .3), b = render(prog, u1, .3), b2 = render(prog, u1, .3);
  t(covered(a) > .08, name + ' sphere not drawn'); t(stdv(a) > 3, name + ' flat/blank shading'); t(hash(b) === hash(b2), name + ' not deterministic');
  if (name !== 'dissolve') t(hash(a) !== hash(b), name + ' does not animate with uTime');
  if (name === 'dissolve') { const full = covered(render(prog, { ...u0, uK: 0 }, .3)), half = covered(render(prog, { ...u0, uK: .6 }, .3)), mostly = covered(render(prog, { ...u0, uK: 1 }, .3));
    t(full > half && half > mostly, `dissolve coverage should shrink: ${full.toFixed(2)} > ${half.toFixed(2)} > ${mostly.toFixed(2)}`); }
  console.log('ok  ', name.padEnd(11), 'coverage', covered(a).toFixed(2), 'shading std', stdv(a).toFixed(1));
}
console.log(`MATERIAL TESTS: ${pass} checks passed, ${fail} failed`); process.exit(fail ? 1 : 0);
