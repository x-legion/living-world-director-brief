/* 3D MATERIAL SHADERS for THREE.ShaderMaterial (GLSL ES 1.00 style; three converts it for WebGL2).
   They use only three's built-ins: position, normal, modelViewMatrix, projectionMatrix, normalMatrix.
   Set uniforms from t every frame (uTime, uK ...). Displacement does not recompute normals: fine for soft organic motion. */
const NOISE3 = `float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float vn(vec3 p){ vec3 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1.,0.,0.)),u.x),mix(h31(i+vec3(0.,1.,0.)),h31(i+vec3(1.,1.,0.)),u.x),u.y),
             mix(mix(h31(i+vec3(0.,0.,1.)),h31(i+vec3(1.,0.,1.)),u.x),mix(h31(i+vec3(0.,1.,1.)),h31(i+vec3(1.,1.,1.)),u.x),u.y),u.z); }`;
const PLAIN_VERT = `varying vec3 vN; varying vec3 vV; varying vec3 vPos;
void main(){ vPos=position; vN=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`;
const MATERIALS = {
organic: { // a living blob: noise-displaced surface, fresnel rim. uniforms: uTime, uAmp (~.35), uC0,uC1,uC2
  vertex: `uniform float uTime; uniform float uAmp; varying vec3 vN; varying vec3 vV; varying float vD;
${NOISE3}
void main(){ float d=vn(position*1.6+vec3(0.,uTime*.35,0.))-.5; vec3 pos=position+normal*d*uAmp; vD=d; vN=normalize(normalMatrix*normal);
  vec4 mv=modelViewMatrix*vec4(pos,1.); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
  fragment: `uniform vec3 uC0; uniform vec3 uC1; uniform vec3 uC2; varying vec3 vN; varying vec3 vV; varying float vD;
void main(){ vec3 n=normalize(vN), v=normalize(vV); float f=pow(1.-clamp(dot(n,v),0.,1.),2.5);
  vec3 base=mix(uC0,uC1,smoothstep(-.35,.35,vD)); float l=clamp(dot(n,normalize(vec3(.4,.8,.5))),0.,1.);
  gl_FragColor=vec4(base*(.35+.65*l)+uC2*f,1.); }`,
},
iridescent: { // thin-film look: hue ramps with viewing angle. uniforms: uTime, uC0
  vertex: PLAIN_VERT,
  fragment: `uniform float uTime; uniform vec3 uC0; varying vec3 vN; varying vec3 vV; varying vec3 vPos;
void main(){ vec3 n=normalize(vN), v=normalize(vV); float f=1.-clamp(dot(n,v),0.,1.);
  vec3 film=.5+.5*cos(6.28318*(vec3(0.,.33,.67)+f*1.2+uTime*.04)); float l=clamp(dot(n,normalize(vec3(.4,.8,.5))),0.,1.);
  gl_FragColor=vec4(mix(uC0*(.3+.7*l),film,.25+.6*f),1.); }`,
},
dissolve: { // noise threshold with a glowing front. uniforms: uK 0..1 (progress), uC0 body, uC1 edge glow
  vertex: PLAIN_VERT,
  fragment: `uniform float uK; uniform vec3 uC0; uniform vec3 uC1; varying vec3 vN; varying vec3 vV; varying vec3 vPos;
${NOISE3}
void main(){ float n=vn(vPos*3.); float k=uK*1.1-.05; if(n<k) discard; float edge=1.-smoothstep(0.,.06,n-k);
  vec3 nn=normalize(vN); float l=clamp(dot(nn,normalize(vec3(.4,.8,.5))),0.,1.);
  gl_FragColor=vec4(uC0*(.3+.7*l)+uC1*edge*1.5,1.); }`,
},
};
if (typeof module !== 'undefined') module.exports = { MATERIALS };
