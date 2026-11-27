(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,35691,e=>{"use strict";var r=e.i(43476),n=e.i(71645),o=e.i(75056),t=e.i(98903),i=e.i(43257),a=e.i(48455),c=e.i(90072);let s=`
uniform float uTime;
uniform float uFrom;
uniform float uTo;
uniform float uMix;
uniform vec3 uPointer;

float shapeR(vec3 n, float k) {
  vec3 a = abs(n);
  if (k < 0.5) {            // growth: a rising drop
    return 0.98 - 0.2 * n.y + 0.05 * sin(n.x * 5.0 + uTime * 0.8) * sin(n.z * 4.0 + uTime * 0.6);
  } else if (k < 1.5) {     // chatting: two bubbles talking
    return 0.78 + 0.42 * pow(a.x, 2.6);
  } else if (k < 2.5) {     // planning: a calm rounded block
    return 0.86 / pow(pow(a.x, 6.0) + pow(a.y, 6.0) + pow(a.z, 6.0), 1.0 / 6.0);
  } else if (k < 3.5) {     // promotion: reaching out in every direction
    return 0.8 + 0.42 * pow(a.x * a.y * a.z * 5.196, 0.55);
  } else if (k < 4.5) {     // branding: a smooth pebble
    return 0.78 / sqrt(n.x * n.x + n.y * n.y * 3.4 + n.z * n.z);
  } else if (k < 5.5) {     // protection: a cut gem
    return 0.98 / pow(pow(a.x, 1.35) + pow(a.y, 1.35) + pow(a.z, 1.35), 1.0 / 1.35);
  }
  // analytics: a fluted column
  float ang = atan(n.z, n.x);
  return (0.74 / sqrt(n.x * n.x + n.y * n.y * 0.42 + n.z * n.z)) * (0.94 + 0.06 * cos(ang * 12.0));
}

float surfaceR(vec3 n) {
  float r = mix(shapeR(n, uFrom), shapeR(n, uTo), uMix);
  r += 0.07 * max(0.0, dot(n, uPointer));            // leans toward the cursor
  r += 0.012 * sin(dot(n, vec3(7.0, 5.0, 3.0)) + uTime * 1.3);
  return r;
}
`,l=`
  vec3 nDir = normalize(position);
  vec3 tRef = abs(nDir.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 tA = normalize(cross(nDir, tRef));
  vec3 tB = cross(nDir, tA);
  float e = 0.012;
  vec3 p0 = nDir * surfaceR(nDir);
  vec3 dA = normalize(nDir + tA * e);
  vec3 dB = normalize(nDir + tB * e);
  vec3 p1 = dA * surfaceR(dA);
  vec3 p2 = dB * surfaceR(dB);
  vec3 bentNormal = normalize(cross(p1 - p0, p2 - p0));
  if (dot(bentNormal, nDir) < 0.0) bentNormal = -bentNormal;
`;function u({index:e,reduce:o}){let i=(0,n.useRef)(null),a=(0,n.useRef)({from:e,to:e,mix:1,pointer:new c.cE}),f=(0,n.useRef)({uTime:{value:0},uFrom:{value:e},uTo:{value:e},uMix:{value:1},uPointer:{value:new c.cE}}),m=(0,n.useMemo)(()=>{let e=new c.Ox({color:"#eef4fa",metalness:1,roughness:.12,clearcoat:.45,clearcoatRoughness:.12,iridescence:.12,iridescenceIOR:1.3,iridescenceThicknessMinimum:180,iridescenceThicknessMaximum:320,envMapIntensity:1.2});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,f.current),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${s}`).replace("#include <beginnormal_vertex>",`${l}
vec3 objectNormal = bentNormal;`).replace("#include <begin_vertex>","vec3 transformed = p0;")},e},[]),p=(0,n.useMemo)(()=>new c.Pg(1,64),[]);return(0,n.useEffect)(()=>()=>p.dispose(),[p]),(0,n.useEffect)(()=>{let r=a.current;e!==r.to&&(r.from=r.mix>.5?r.to:r.from,r.to=e,r.mix=+!!o)},[e,o]),(0,t.f)((e,r)=>{let n=a.current,t=Math.min(r,1/30);n.mix=c.rB.damp(n.mix,1,3.2,t);let s=new c.cE(e.pointer.x,e.pointer.y,.6).normalize();n.pointer.lerp(o?new c.cE:s,1-Math.exp(-4*t));let l=f.current;l.uTime.value+=o?0:t,l.uFrom.value=n.from,l.uTo.value=n.to,l.uMix.value=n.mix,l.uPointer.value.copy(n.pointer),i.current&&!o&&(i.current.rotation.y+=.18*t,i.current.rotation.x=c.rB.damp(i.current.rotation.x,.25*e.pointer.y,3,t))}),(0,r.jsx)("mesh",{ref:i,geometry:p,material:m})}e.s(["default",0,function({index:e,active:n}){let t=matchMedia("(prefers-reduced-motion: reduce)").matches;return(0,r.jsxs)(o.f,{dpr:[1,1.6],frameloop:n?"always":"never",camera:{position:[0,0,6.2],fov:32},gl:{antialias:!0,alpha:!0,powerPreference:"high-performance"},fallback:null,children:[(0,r.jsx)(u,{index:e,reduce:t}),(0,r.jsxs)(i.f,{resolution:256,frames:1,children:[(0,r.jsx)("color",{attach:"background",args:["#aebfd0"]}),(0,r.jsx)(a.f,{form:"rect",intensity:4,color:"#ffffff",position:[0,4,2],scale:[8,2,1]}),(0,r.jsx)(a.f,{form:"rect",intensity:2.4,color:"#7fb2e0",position:[-5,1,-1],"rotation-y":Math.PI/2,scale:[6,3,1]}),(0,r.jsx)(a.f,{form:"rect",intensity:2,color:"#cfe3f5",position:[5,-1,1],"rotation-y":-Math.PI/2,scale:[6,2,1]}),(0,r.jsx)(a.f,{form:"ring",intensity:1.6,color:"#2f6fa6",position:[0,-3,3],scale:3}),(0,r.jsx)(a.f,{form:"rect",intensity:1.6,color:"#ffffff",position:[0,0,-6],scale:[10,10,1]}),(0,r.jsx)(a.f,{form:"rect",intensity:1.4,color:"#f2f6fa",position:[0,0,6],scale:[10,6,1]})]})]})}])},23675,function(e){e.n(e.i(35691))}]);