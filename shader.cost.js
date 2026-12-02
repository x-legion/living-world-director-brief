const { EFFECTS, shaderLayer } = require('./shaderkit.js'); const createGL = require('gl');
const colors = [[.05,.08,.16],[.10,.30,.55],[.95,.45,.20],[.90,.95,1.0]];
function ms(effect, sc) {
  const W = Math.round(1920*sc), H = Math.round(1080*sc), gl = createGL(W,H,{preserveDrawingBuffer:true,alpha:true});
  const layer = shaderLayer({width:0,height:0,style:{},getContext:t=>t==='webgl'?gl:null}, EFFECTS[effect], {scale:sc});
  const buf = new Uint8Array(W*H*4), run = (t)=>{ layer.draw(t,{seed:3,colors}); gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,buf); };
  run(0); const N = sc>=1?2:4, t0 = process.hrtime.bigint(); for (let i=0;i<N;i++) run(1+i*.033);
  return Number(process.hrtime.bigint()-t0)/1e6/N;
}
console.log('effect      480x270   960x540  1920x1080   (ms per frame incl. readback, THIS sandbox)');
for (const e of ['grain','flow','cells','caustics','raymarch']) {
  const r = [.25,.5,1].map(s=>ms(e,s)); console.log(e.padEnd(10), r.map(x=>x.toFixed(0).padStart(8)).join('  '), '   1080p/270p = x'+(r[2]/r[0]).toFixed(1));
}
