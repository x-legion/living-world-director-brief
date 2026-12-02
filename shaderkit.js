/* SHADERKIT: GLSL ES 1.00 (runs in WebGL1 and WebGL2). Every effect is a pure function of T (seconds), SEED and uniforms.
   No accumulation, no feedback: frame N depends only on its inputs, so seeks and re-renders are identical. */
const PRELUDE = `uniform vec2 R; uniform float T; uniform float SEED; uniform vec3 C0; uniform vec3 C1; uniform vec3 C2; uniform vec3 C3; uniform vec4 P; uniform sampler2D TEX;
#define PI 3.14159265359
#define TAU 6.28318530718
`;
const LIB = `
vec2 so(){ return vec2(SEED*7.31, SEED*3.77); }
float hash21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 hash22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float gnoise(vec2 p){
  vec2 i=floor(p), f=fract(p), u=f*f*f*(f*(f*6.-15.)+10.), s=so();
  float a=dot(hash22(i+s)*2.-1.,f);
  float b=dot(hash22(i+vec2(1.,0.)+s)*2.-1.,f-vec2(1.,0.));
  float c=dot(hash22(i+vec2(0.,1.)+s)*2.-1.,f-vec2(0.,1.));
  float d=dot(hash22(i+vec2(1.,1.)+s)*2.-1.,f-vec2(1.,1.));
  return mix(mix(a,b,u.x),mix(c,d,u.x),u.y)*1.4142;
}
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*gnoise(p); p=p*2.03+vec2(17.1,9.2); a*=.5; } return s; }
float ridge(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*(1.-abs(gnoise(p))); p=p*2.1+vec2(3.3,7.7); a*=.5; } return s; }
vec2 warp(vec2 p,float t){ return p+vec2(fbm(p+vec2(0.,t)),fbm(p+vec2(5.2,1.3-t)))*.8; }
vec3 pal(float t,vec3 a,vec3 b,vec3 c,vec3 d){ return a+b*cos(TAU*(c*t+d)); }
float sdCircle(vec2 p,float r){ return length(p)-r; }
float sdBox(vec2 p,vec2 b){ vec2 d=abs(p)-b; return length(max(d,0.))+min(max(d.x,d.y),0.); }
float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }
float vor(vec2 p,out vec2 cell){
  vec2 i=floor(p), f=fract(p); float md=8.; cell=vec2(0.);
  for(int y=-1;y<=1;y++){ for(int x=-1;x<=1;x++){
    vec2 g=vec2(float(x),float(y)); vec2 o=hash22(i+g+so()); vec2 d=g+o-f; float dd=dot(d,d);
    if(dd<md){ md=dd; cell=i+g; } } }
  return sqrt(md);
}
`;
const MAIN = `
void main(){ vec2 uv=gl_FragCoord.xy/R; vec2 p=(gl_FragCoord.xy-.5*R)/R.y; gl_FragColor=shade(uv,p); }
`;
/* Each effect defines: vec4 shade(vec2 uv, vec2 p). uv is 0..1, p is centred and aspect-corrected (y spans -.5..+.5).
   C0..C3 = your palette (0..1 rgb). P = 4 free floats. Return PREMULTIPLIED rgba when the layer is an overlay (alpha:true). */
const EFFECTS = {
flow: `vec4 shade(vec2 uv,vec2 p){ float t=T*.05; vec2 q=warp(p*1.2,t); float n=fbm(q*1.3+t)*.5+.5; float m=fbm(q*2.+3.)*.5+.5;
  vec3 col=mix(C0,C1,smoothstep(.2,.7,n)); col=mix(col,C2,smoothstep(.55,.95,m)*.6); col+=C3*pow(clamp(n,0.,1.),4.)*.35; return vec4(col,1.); }`,
contours: `vec4 shade(vec2 uv,vec2 p){ float n=fbm(p*1.6+vec2(T*.03,0.))*.5+.5; float l=1.-smoothstep(0.,.05,abs(fract(n*9.)-.5));
  return vec4(mix(C0,C1,n)+C2*l*.8,1.); }`,
blobs: `vec4 shade(vec2 uv,vec2 p){ float d=10.;
  for(int i=0;i<6;i++){ float fi=float(i); vec2 c=vec2(sin(T*.3+fi*2.1+SEED),cos(T*.23+fi*1.7+SEED*2.))*vec2(.55,.3);
    d=smin(d,sdCircle(p-c,.12+.05*sin(T*.5+fi)),.35); }
  float body=1.-smoothstep(0.,.01,d); float rim=exp(-abs(d)*18.);
  vec3 col=mix(C0,C1,uv.y); col=mix(col,C2,body*.85); col+=C3*rim*.5; return vec4(col,1.); }`,
cells: `vec4 shade(vec2 uv,vec2 p){ vec2 cell; float d=vor(p*4.+vec2(T*.05,0.),cell); float h=hash21(cell);
  float pulse=.5+.5*sin(T*.8+h*TAU); vec3 col=mix(C0,C1,h); col=mix(col,C2,pulse*.35);
  col+=C3*(1.-smoothstep(0.,.12,d))*.8; col*=.75+.25*smoothstep(0.,.5,d); return vec4(col,1.); }`,
tunnel: `vec4 shade(vec2 uv,vec2 p){ float r=max(length(p),.02), a=atan(p.y,p.x); vec2 tc=vec2(a/PI*3.,.35/r+T*.35);
  float lines=(1.-smoothstep(0.,.05,abs(fract(tc.x)-.5)))+(1.-smoothstep(0.,.05,abs(fract(tc.y)-.5)));
  float n=gnoise(vec2(cos(a)*1.5+tc.y*.7,sin(a)*1.5-tc.y))*.5+.5;
  vec3 col=mix(C0,C1,n)+C2*clamp(lines,0.,1.)*.8; col*=smoothstep(0.,.6,r); col+=C3*exp(-r*3.)*.4; return vec4(col,1.); }`,
caustics: `vec4 shade(vec2 uv,vec2 p){ vec2 q=mod((p+.5)*TAU*1.5,TAU)-250.; float t=T*.5+23.; vec2 i=q; float c=1.; float inten=.005;
  for(int n=0;n<5;n++){ float tt=t*(1.-(3.5/float(n+1))); i=q+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x));
    c+=1./max(length(vec2(q.x/(sin(i.x+tt)/inten+1e-4),q.y/(cos(i.y+tt)/inten+1e-4))),1e-3); }
  c/=5.; c=1.17-pow(max(c,0.),1.4); float v=pow(clamp(abs(c),0.,1.),8.);
  return vec4(mix(C0,C1,uv.y)+C2*v,1.); }`,
kaleido: `vec4 shade(vec2 uv,vec2 p){ float a=atan(p.y,p.x), r=length(p); float k=6.; a=abs(mod(a,TAU/k)-PI/k); vec2 q=vec2(cos(a),sin(a))*r;
  float n=fbm(q*3.+vec2(T*.05,0.))*.5+.5; return vec4(mix(mix(C0,C1,n),mix(C2,C3,n),smoothstep(.3,.8,n)),1.); }`,
halftone: `vec4 shade(vec2 uv,vec2 p){ float n=fbm(p*1.4+vec2(T*.04,0.))*.5+.5; vec2 f=fract(rot(.35)*(gl_FragCoord.xy/(R.y/60.)))-.5;
  float m=1.-smoothstep(n*.48-.04,n*.48+.04,length(f)); return vec4(mix(C0,C1,m),1.); }`,
raymarch: `float map(vec3 p){ float d=p.y+.6;
  for(int i=0;i<3;i++){ float fi=float(i); vec3 c=vec3(sin(T*.4+fi*2.)*.9,.1+.2*sin(T*.6+fi),cos(T*.33+fi*1.7)*.5); d=smin(d,length(p-c)-.45,.5); }
  return d; }
vec4 shade(vec2 uv,vec2 p){ vec3 ro=vec3(0.,.4,-3.), rd=normalize(vec3(p,1.6)); float t=0.; float hit=0.;
  for(int i=0;i<40;i++){ float d=map(ro+rd*t); if(d<.002){ hit=1.; break; } t+=d; if(t>8.) break; }
  vec3 col=mix(C0,C1,uv.y);
  if(hit>.5){ vec3 pos=ro+rd*t; vec2 e=vec2(.003,0.);
    vec3 n=normalize(vec3(map(pos+e.xyy)-map(pos-e.xyy),map(pos+e.yxy)-map(pos-e.yxy),map(pos+e.yyx)-map(pos-e.yyx)));
    float l=clamp(dot(n,normalize(vec3(.5,.8,-.4))),0.,1.); float fr=pow(1.-clamp(dot(n,-rd),0.,1.),3.);
    col=mix(C2,C3,l)+C3*fr*.5; col=mix(col,C1,1.-exp(-t*.08)); }
  return vec4(col,1.); }`,
/* overlays: use with alpha:true and CSS mix-blend-mode */
rays: `vec4 shade(vec2 uv,vec2 p){ vec2 d=p-P.xy; float r=length(d), a=atan(d.y,d.x); float k=gnoise(vec2(a*5.,T*.15))*.5+.5;
  k=pow(k,3.)*exp(-r*1.4); return vec4(C0*k,k); }`,
ripple: `vec4 shade(vec2 uv,vec2 p){ float k=P.x; float r=length(p-P.yz); float ring=exp(-pow((r-k*1.6)*14.,2.))*(1.-k); return vec4(C0*ring,ring); }`,
grain: `vec4 shade(vec2 uv,vec2 p){ float g=hash21(gl_FragCoord.xy+floor(T*30.)*17.17); return vec4(vec3(.5+(g-.5)*.5),1.); }`,
vignette: `vec4 shade(vec2 uv,vec2 p){ float a=smoothstep(.45,1.15,length(p))*P.x; return vec4(0.,0.,0.,a); }`,
/* texture effects: TEX holds a canvas-2D render of your text or UI (premultiplied alpha). P.x = effect amount 0..1 */
texsplit: `vec4 shade(vec2 uv,vec2 p){ float k=P.x; vec2 w=vec2(sin(uv.y*24.+T*2.),0.)*.004*k; vec2 o=vec2(.006*k,0.);
  vec4 r=texture2D(TEX,uv+w+o), g=texture2D(TEX,uv+w), b=texture2D(TEX,uv+w-o); return vec4(r.r,g.g,b.b,max(max(r.a,g.a),b.a)); }`,
dissolve: `vec4 shade(vec2 uv,vec2 p){ vec4 s=texture2D(TEX,uv); float n=fbm(p*3.+SEED)*.5+.5; float k=P.x*1.2-.1;
  float edge=smoothstep(k-.05,k,n)-smoothstep(k,k+.08,n); float keep=step(k,n);
  return vec4(s.rgb*keep+C0*edge*s.a,s.a*max(keep,edge)); }`,
pixelate: `vec4 shade(vec2 uv,vec2 p){ float cells=mix(24.,1920.,P.x*P.x); vec2 u2=(floor(uv*cells)+.5)/cells; return texture2D(TEX,u2); }`,
};
/* RUNNER: one full-screen triangle. scale<1 renders small and lets CSS upscale (cheap for soft fields). Returns null if WebGL is unavailable. */
function shaderLayer(canvas, shadeSrc, opts = {}) {
  const sc = opts.scale || 1, W = Math.round(1920 * sc), H = Math.round(1080 * sc);
  canvas.width = W; canvas.height = H;
  if (canvas.style) { canvas.style.width = '1920px'; canvas.style.height = '1080px'; }
  const attr = { preserveDrawingBuffer: true, antialias: false, alpha: !!opts.alpha, premultipliedAlpha: true };
  const gl = canvas.getContext('webgl2', attr) || canvas.getContext('webgl', attr);
  if (!gl) return null;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const fs = '#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n' + PRELUDE + LIB + shadeSrc + MAIN;
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 Q; void main(){ gl_Position=vec4(Q,0.,1.); }'));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
  gl.bindAttribLocation(prog, 0, 'Q'); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.useProgram(prog); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.viewport(0, 0, W, H);
  const loc = {}, U = (n) => (n in loc ? loc[n] : (loc[n] = gl.getUniformLocation(prog, n)));
  let tex = null;
  return {
    gl, W, H,
    texture(source, w, h) { // canvas/img in a browser, or (data, w, h) in tests. Call again whenever the source changes.
      if (!tex) tex = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      if (w) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, source);
      else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    },
    draw(tSec, u = {}) { // u: { seed, colors:[[r,g,b]x4], p:[x,y,z,w] }
      gl.useProgram(prog); gl.uniform2f(U('R'), W, H); gl.uniform1f(U('T'), tSec); gl.uniform1f(U('SEED'), u.seed || 0);
      for (let i = 0; i < 4; i++) { const c = (u.colors && u.colors[i]) || [0, 0, 0]; gl.uniform3f(U('C' + i), c[0], c[1], c[2]); }
      const k = u.p || []; gl.uniform4f(U('P'), k[0] || 0, k[1] || 0, k[2] || 0, k[3] || 0); gl.uniform1i(U('TEX'), 0);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
if (typeof module !== 'undefined') module.exports = { PRELUDE, LIB, MAIN, EFFECTS, shaderLayer };
