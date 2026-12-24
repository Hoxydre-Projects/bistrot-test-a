import{m as ht}from"./commun-GXI5Y7BK.js";import{c as he,e as W}from"./commun-URRXLMAL.js";import{m as X}from"./commun-642U7NGE.js";import"./commun-3I6VS67R.js";ht();var _e=`.ghost-fibers-container {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.ghost-fibers-canvas {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}
`;var Ue=2400,de=5,Q=2.6,H=7.5,Oe=.56,ve=24,pt={focus:0,part:1,none:2},vt={dots:0,dashes:.45,lines:1},bt={depth:0,along:1,across:2},xt=[0,.75,.35],ke=[[0,0,0,0],[1.9,-4.6,-.08,2.4],[-1.05,2,.12,4.1]],gt=[1,.5,.55],wt=Math.PI/180,yt=1/(2*Math.tan(Oe/2)),P=`#version 300 es
precision highp float;
`,Tt=`
uniform float uTime;
uniform float uTwist;
uniform float uRoll;
uniform float uWaves;
uniform float uWidth;
uniform float uRibbon;
uniform mat3 uOrient;
uniform float uScale;
uniform vec4 uPlace;
uniform float uVolume;

float hash11(float n) {
  return fract(sin(n * 91.3458) * 47453.5453);
}

vec3 centerLocal(float s) {
  float t = uTime;
  float ph = uPlace.w;
  float x = s * ${ve.toFixed(1)};
  float y = uWaves * (0.52 * sin(x * 0.43 + t * 0.31 + ph) + 0.26 * sin(x * 0.79 - t * 0.23 + 1.3 + ph * 0.7)) + uPlace.x + x * uPlace.z;
  float z = uWaves * 0.65 * sin(x * 0.33 + t * 0.19 + 0.7 + ph * 1.3) + uPlace.y;
  return vec3(x, y, z);
}

float twistAt(float s, float layer) {
  float x = s * ${ve.toFixed(1)};
  return uTwist * 0.483 * x + uRoll + uPlace.w * 0.6 + layer * uVolume * 0.42 + 0.5 * sin(x * 0.26 + uTime * 0.27 + uPlace.w);
}

vec3 ribbonPoint(float s, float v, float n, float layer, out vec3 normal) {
  vec3 c0 = centerLocal(s);
  vec3 c1 = centerLocal(s + 0.004);
  vec3 tangent = normalize(c1 - c0);
  vec3 up = vec3(0.0, 1.0, 0.0);
  vec3 n0 = normalize(up - tangent * dot(up, tangent));
  vec3 b0 = cross(tangent, n0);
  float th = twistAt(s, layer);
  vec3 across = cos(th) * n0 + sin(th) * b0;
  vec3 sheet = -sin(th) * n0 + cos(th) * b0;
  float halfWidth = uWidth * (0.78 + 0.22 * cos(s * 3.14159));
  vec3 local = c0 + across * v * halfWidth + sheet * (n + layer * uVolume * 0.16) * halfWidth;
  normal = uOrient * sheet;
  return uOrient * (local * uScale);
}
`,Et=`${P}
${Tt}
uniform mat4 uViewProj;
uniform vec3 uEye;
uniform vec2 uViewport;
uniform float uDpr;
uniform float uFibers;
uniform float uDots;
uniform float uFlow;
uniform float uSize;
uniform float uFocus;
uniform float uDof;
uniform float uMaxCoc;
uniform float uFocal;
uniform float uIntro;
uniform vec4 uPulse;
uniform vec4 uHover;
uniform float uPart;
uniform float uDotLength;
uniform float uSparkle;
uniform float uDepthSpread;
uniform float uGain;
uniform float uTips;
uniform float uTint;
uniform float uGradient;
uniform float uFold;

out vec2 vLocal;
out float vRadius;
out float vSegment;
out vec3 vLight;
out float vTint;

vec3 project(vec3 world, out float depth) {
  vec4 clip = uViewProj * vec4(world, 1.0);
  depth = clip.w;
  vec2 ndc = clip.xy / clip.w;
  return vec3((ndc * 0.5 + 0.5) * uViewport, clip.w);
}

vec2 part(vec2 px) {
  if (uPart <= 0.0 || uHover.w <= 0.0) return px;
  vec2 away = px - uHover.xy;
  float dist = length(away);
  float radius = uHover.z;
  float push = uPart * uHover.w * radius * 0.55 * exp(-dist * dist / (radius * radius));
  return px + away / max(dist, 1e-3) * push * smoothstep(0.0, radius * 0.25, dist);
}

void main() {
  int perFiber = int(uDots);
  int fiber = gl_InstanceID / perFiber;
  int bead = gl_InstanceID - fiber * perFiber;
  float fi = float(fiber);
  float fk = float(bead);

  float seed = hash11(fi * 1.731 + uRibbon * 17.0);
  float s = fract((fk + uFlow + seed * uDots) / uDots) - 0.5;
  float sNext = s + 1.0 / uDots;
  float layer = mod(fi, 3.0) - 1.0;
  float slot = floor(fi / 3.0);
  float perLayer = max(floor(uFibers / 3.0), 1.0);
  float v = ((slot + 0.5) / perLayer) * 2.0 - 1.0 + (hash11(fi * 3.113 + 4.0) - 0.5) * (1.6 / perLayer) + layer * 0.12 / perLayer;
  float depthOffset = (hash11(fi * 7.919 + 2.0) - 0.5) * uDepthSpread * (0.35 + 6.0 * s * s);

  vec3 normal;
  vec3 world = ribbonPoint(s, v, depthOffset, layer, normal);
  vec3 nextNormal;
  vec3 nextWorld = ribbonPoint(sNext, v, depthOffset, layer, nextNormal);

  float depth;
  vec3 p0 = project(world, depth);
  float nextDepth;
  vec3 p1 = project(nextWorld, nextDepth);
  vec2 px = part(p0.xy);
  vec2 pxNext = part(p1.xy);

  float baseRadius = max(0.5 * uSize * uDpr * uFocal / max(depth, 0.1), 0.45);
  float coc = min(uDof * abs(1.0 - uFocus / max(depth, 0.1)) * uViewport.y * 0.035, uMaxCoc * uDpr);
  float radius = baseRadius + coc;
  float spill = max(10.0 * uDpr, baseRadius);
  float energy = pow(baseRadius / min(radius, spill), 1.25) * pow(min(1.0, spill / radius), 2.0);

  vec3 toEye = normalize(uEye - world);
  float facing = abs(dot(normalize(normal), toEye));
  float focalPx = uViewport.y * ${yt.toFixed(5)} / max(depth, 0.1);
  float widthPx = 2.0 * uWidth * uScale * focalPx;
  float stack = (widthPx * facing + 2.0 * baseRadius) / (widthPx + 2.0 * baseRadius);
  float spacingFace = length(nextWorld - world) * focalPx;
  float trail = (length(p1.xy - p0.xy) + 2.0 * baseRadius) / (spacingFace + 2.0 * baseRadius);
  float crowd = sqrt(clamp(stack * trail, 0.002, 1.0));
  float fold = pow(1.0 - facing, 6.0) * uFold;
  float endFade = smoothstep(0.5, 0.4, abs(s)) * smoothstep(1.6, 4.2, depth);
  float tipEnd = mix(0.6, 0.06 + 0.26 * hash11(fi * 9.137 + uPlace.w * 3.0), uTips);
  float tip = exp(-pow((s - tipEnd) / 0.0065, 2.0)) * uTips;
  endFade *= smoothstep(tipEnd + 0.003, tipEnd - 0.001, s);
  float appear = smoothstep(0.0, 0.12, uIntro * 1.3 - (s + 0.5) - seed * 0.12);
  float twinklePhase = hash11(fi * 13.7 + fk * 0.917 + uRibbon * 3.0);
  float twinkle = pow(max(sin(uTime * (1.2 + 2.6 * twinklePhase) * 3.0 + twinklePhase * 61.0), 0.0), 36.0) * uSparkle * (1.0 - 0.85 * uDotLength);
  float pulseGap = abs(s - uPulse.x) - uPulse.y * 0.42;
  float pulse = uPulse.z * exp(-pulseGap * pulseGap / 0.0018) * (abs(uPulse.w - uRibbon) < 0.5 ? 1.0 : 0.35);
  float strength = mix(0.45, 1.0, hash11(fi * 5.37 + 1.0)) * mix(1.0, 0.72, abs(layer) * uVolume);
  float intensity = energy * crowd * strength * endFade * appear * 0.8 * uGain * (1.0 + fold * 7.0 + twinkle * 5.0 + pulse * 4.0 + tip * 7.0);
  float highlight = clamp(fold * 0.55 + twinkle + pulse + tip, 0.0, 1.0);

  vec2 segment = (pxNext - px) * uDotLength;
  float segmentLength = length(segment);
  intensity *= mix(1.0, (2.0 * radius) / (segmentLength + 2.0 * radius) * 1.6, uDotLength);
  vec2 axis = segmentLength > 1e-3 ? segment / segmentLength : vec2(1.0, 0.0);
  vec2 perp = vec2(-axis.y, axis.x);
  vec2 corner = vec2(gl_VertexID == 1 || gl_VertexID == 3 ? 1.0 : 0.0, gl_VertexID >= 2 ? 1.0 : 0.0);
  float along = mix(-radius, segmentLength + radius, corner.x);
  float across = mix(-radius, radius, corner.y);
  vec2 position = px + axis * along + perp * across;

  vLocal = vec2(along, across);
  vRadius = radius;
  vSegment = segmentLength;
  vLight = vec3(intensity, highlight, coc / max(radius, 1e-3));
  float depthTint = clamp(uTint + smoothstep(uFocus, uFocus + 5.0, depth) * 0.5, 0.0, 1.0);
  vTint = uGradient < 0.5 ? depthTint : uGradient < 1.5 ? smoothstep(-0.42, 0.42, s) : clamp(v * 0.5 + 0.5, 0.0, 1.0);
  if (intensity < 0.0005) position = vec2(-1e4);
  gl_Position = vec4(position / uViewport * 2.0 - 1.0, 0.0, 1.0);
}`,Rt=`${P}
uniform mat4 uViewProj;
uniform vec2 uViewport;
uniform float uDpr;
uniform float uTime;
uniform float uSize;
uniform float uFocus;
uniform float uDof;
uniform float uMaxCoc;
uniform float uFocal;
uniform float uIntro;
uniform float uSparkle;
uniform float uScale;
uniform float uGradient;
uniform float uGain;

out vec2 vLocal;
out float vRadius;
out float vSegment;
out vec3 vLight;
out float vTint;

float hash11(float n) {
  return fract(sin(n * 91.3458) * 47453.5453);
}

void main() {
  float id = float(gl_InstanceID);
  vec3 seed = vec3(hash11(id * 1.37 + 0.3), hash11(id * 2.91 + 1.7), hash11(id * 4.17 + 2.9));
  vec3 box = vec3(9.0, 5.4, 6.0);
  vec3 p = (seed - 0.5) * box;
  p.z -= 0.6;
  p += 0.18 * vec3(sin(uTime * 0.21 + seed.x * 40.0), sin(uTime * 0.17 + seed.y * 40.0), sin(uTime * 0.13 + seed.z * 40.0));
  p *= mix(1.0, uScale, 0.5);
  vec4 clip = uViewProj * vec4(p, 1.0);
  float depth = clip.w;
  vec2 px = (clip.xy / clip.w * 0.5 + 0.5) * uViewport;
  float size = uSize * mix(0.5, 1.4, hash11(id * 7.7));
  float baseRadius = max(0.5 * size * uDpr * uFocal / max(depth, 0.1), 0.45);
  float coc = min(uDof * abs(1.0 - uFocus / max(depth, 0.1)) * uViewport.y * 0.035, uMaxCoc * uDpr * 1.6);
  float radius = baseRadius + coc;
  float spill = max(10.0 * uDpr, baseRadius);
  float energy = pow(baseRadius / min(radius, spill), 0.9) * pow(min(1.0, spill / radius), 2.0);
  float twinkle = pow(max(sin(uTime * (0.8 + 1.6 * seed.y) * 2.0 + seed.z * 50.0), 0.0), 8.0);
  float intensity = energy * (0.35 + 0.65 * twinkle) * mix(0.4, 1.0, seed.x) * smoothstep(0.3, 1.0, uIntro) * (depth > 0.2 ? 1.0 : 0.0);
  vec2 corner = vec2(gl_VertexID == 1 || gl_VertexID == 3 ? 1.0 : 0.0, gl_VertexID >= 2 ? 1.0 : 0.0) * 2.0 - 1.0;
  vec2 position = px + corner * radius;
  vLocal = corner * radius;
  vRadius = radius;
  vSegment = 0.0;
  vLight = vec3(intensity * 0.8 * uGain, 0.3 + 0.6 * twinkle * uSparkle, coc / max(radius, 1e-3));
  vTint = uGradient < 0.5 ? 0.45 + 0.55 * seed.y : seed.y;
  gl_Position = vec4(position / uViewport * 2.0 - 1.0, 0.0, 1.0);
}`,Ie=`${P}
uniform vec3 uGlowColor;
uniform vec3 uLineColor;
uniform vec3 uSecondaryColor;
in vec2 vLocal;
in float vRadius;
in float vSegment;
in vec3 vLight;
in float vTint;
out vec4 outColor;
void main() {
  float along = clamp(vLocal.x, 0.0, vSegment);
  float d = length(vec2(vLocal.x - along, vLocal.y));
  float rho = d / max(vRadius, 1e-3);
  if (rho > 1.0) discard;
  float soft = clamp(2.6 / max(vRadius, 1e-3), 0.14, 1.0);
  float disk = 1.0 - smoothstep(1.0 - soft, 1.0, rho);
  float bokeh = disk * (0.94 + 0.08 * smoothstep(0.55, 0.95, rho));
  float core = exp(-rho * rho * 3.2);
  float shape = mix(core, bokeh, smoothstep(0.25, 0.7, vLight.z));
  vec3 color = mix(mix(uGlowColor, uSecondaryColor, vTint), uLineColor, vLight.y);
  outColor = vec4(color * shape * vLight.x, shape * vLight.x);
}`,Z=`${P}
out vec2 vUv;
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}`,St=`${P}
uniform sampler2D uSource;
uniform vec2 uTexel;
in vec2 vUv;
out vec4 outColor;
vec3 pick(vec2 uv) {
  vec3 c = texture(uSource, uv).rgb;
  float peak = max(max(c.r, c.g), c.b);
  return c * smoothstep(0.35, 1.2, peak);
}
void main() {
  vec2 o = uTexel;
  vec3 c = pick(vUv + vec2(-o.x, -o.y)) + pick(vUv + vec2(o.x, -o.y)) + pick(vUv + vec2(-o.x, o.y)) + pick(vUv + vec2(o.x, o.y));
  outColor = vec4(c * 0.25, 1.0);
}`,Ft=`${P}
uniform sampler2D uSource;
uniform vec2 uTexel;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec2 o = uTexel;
  vec3 c = texture(uSource, vUv).rgb * 4.0;
  c += texture(uSource, vUv + vec2(-o.x, -o.y)).rgb;
  c += texture(uSource, vUv + vec2(o.x, -o.y)).rgb;
  c += texture(uSource, vUv + vec2(-o.x, o.y)).rgb;
  c += texture(uSource, vUv + vec2(o.x, o.y)).rgb;
  outColor = vec4(c / 8.0, 1.0);
}`,Mt=`${P}
uniform sampler2D uSource;
uniform vec2 uTexel;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec2 o = uTexel;
  vec3 c = texture(uSource, vUv + vec2(-o.x * 2.0, 0.0)).rgb;
  c += texture(uSource, vUv + vec2(-o.x, o.y)).rgb * 2.0;
  c += texture(uSource, vUv + vec2(0.0, o.y * 2.0)).rgb;
  c += texture(uSource, vUv + vec2(o.x, o.y)).rgb * 2.0;
  c += texture(uSource, vUv + vec2(o.x * 2.0, 0.0)).rgb;
  c += texture(uSource, vUv + vec2(o.x, -o.y)).rgb * 2.0;
  c += texture(uSource, vUv + vec2(0.0, -o.y * 2.0)).rgb;
  c += texture(uSource, vUv + vec2(-o.x, -o.y)).rgb * 2.0;
  outColor = vec4(c / 12.0, 1.0);
}`,Dt=`${P}
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uGlow;
uniform float uBrightness;
uniform float uLightMode;
uniform float uGrain;
uniform float uVignette;
uniform float uFrame;
uniform vec2 uView;
uniform float uDpr;
in vec2 vUv;
out vec4 outColor;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float smoother(float x) {
  x = clamp(x, 0.0, 1.0);
  return x * x * x * (x * (x * 6.0 - 15.0) + 10.0);
}

void main() {
  vec4 scene = texture(uScene, vUv);
  vec3 bloom = texture(uBloom, vUv).rgb;
  vec3 light = (scene.rgb + bloom * uGlow) * uBrightness;
  float reach = max(uVignette * 0.3, 1e-4);
  float mask = uVignette > 0.0 ? smoother(vUv.x / reach) * smoother((1.0 - vUv.x) / reach) * smoother(vUv.y / reach) * smoother((1.0 - vUv.y) / reach) : 1.0;
  vec2 cell = floor(vUv * uView / max(uDpr, 1.0));
  float grain = hash(cell + uFrame * 17.31) + hash(cell * 1.31 + uFrame * 3.7 + 9.1) - 1.0;
  if (uLightMode > 0.5) {
    float amount = scene.a * uBrightness;
    float ink = (1.0 - exp(-amount * 1.5)) * mask;
    ink = clamp(ink * (1.0 + grain * uGrain * 2.0), 0.0, 1.0);
    vec3 hue = clamp(scene.rgb / max(scene.a, 1e-4), 0.0, 1.0);
    vec3 tone = hue * mix(1.0, 0.72, clamp(amount * 0.35, 0.0, 1.0));
    outColor = vec4(tone * ink, ink);
    return;
  }
  vec3 color = (1.0 - exp(-light * 1.25)) * mask;
  float peak = max(color.r, max(color.g, color.b));
  color = max(color + grain * uGrain * (0.25 + 0.75 * sqrt(peak)), 0.0);
  outColor = vec4(color, max(color.r, max(color.g, color.b)));
}`,Lt=["uTime","uTwist","uRoll","uWaves","uWidth","uRibbon","uOrient","uScale","uPlace","uVolume"],Pt=[...Lt,"uViewProj","uEye","uViewport","uDpr","uFibers","uDots","uFlow","uSize","uFocus","uDof","uMaxCoc","uFocal","uIntro","uPulse","uHover","uPart","uDotLength","uSparkle","uDepthSpread","uGain","uTips","uTint","uGradient","uFold","uGlowColor","uLineColor","uSecondaryColor"],Ct=["uViewProj","uViewport","uDpr","uTime","uSize","uFocus","uDof","uMaxCoc","uFocal","uIntro","uSparkle","uScale","uGradient","uGain","uGlowColor","uLineColor","uSecondaryColor"],pe=["uSource","uTexel"],Gt=["uScene","uBloom","uGlow","uBrightness","uLightMode","uGrain","uVignette","uFrame","uView","uDpr"],x=(i,f,b)=>Math.min(b,Math.max(f,i)),Ae=(i,f,b)=>{let h=i.createShader(f);return h?(i.shaderSource(h,b),i.compileShader(h),i.getShaderParameter(h,i.COMPILE_STATUS)?h:(i.deleteShader(h),null)):null},V=(i,f,b,h)=>{let v=Ae(i,i.VERTEX_SHADER,f),E=Ae(i,i.FRAGMENT_SHADER,b),w=i.createProgram();if(!v||!E||!w)return null;if(i.attachShader(w,v),i.attachShader(w,E),i.linkProgram(w),i.deleteShader(v),i.deleteShader(E),!i.getProgramParameter(w,i.LINK_STATUS))return i.deleteProgram(w),null;let C={};for(let G of h)C[G]=i.getUniformLocation(w,G);return{program:w,uniforms:C}},_t=(i,f,b,h)=>{let v=1/Math.tan(i/2),E=1/(b-h);return[v/f,0,0,0,0,v,0,0,0,0,(h+b)*E,-1,0,0,2*h*b*E,0]},Ut=(i,f)=>{let b=new Array(16);for(let h=0;h<4;h+=1)for(let v=0;v<4;v+=1)b[h*4+v]=i[v]*f[h*4]+i[4+v]*f[h*4+1]+i[8+v]*f[h*4+2]+i[12+v]*f[h*4+3];return b},kt=(i,f,b)=>{let h=Math.cos(i),v=Math.sin(i),E=Math.cos(f),w=Math.sin(f),C=Math.cos(b),G=Math.sin(b),ee=[h,0,-v,0,1,0,v,0,h],te=[1,0,0,0,E,w,0,-w,E],oe=[C,G,0,-G,C,0,0,0,1],$=(N,B)=>{let j=new Array(9);for(let M=0;M<3;M+=1)for(let D=0;D<3;D+=1)j[M*3+D]=N[D]*B[M*3]+N[3+D]*B[M*3+1]+N[6+D]*B[M*3+2];return j};return $(oe,$(te,ee))},It=(i,f)=>[i[0]*f[0]+i[3]*f[1]+i[6]*f[2],i[1]*f[0]+i[4]*f[1]+i[7]*f[2],i[2]*f[0]+i[5]*f[1]+i[8]*f[2]],At=({glowColor:i="#8b5cf6",lineColor:f,secondaryColor:b,gradient:h="depth",speed:v=.5,scale:E=1,rotation:w=18,rollSpeed:C=.15,layers:G=3,waves:ee=1,twist:te=1.2,threads:oe=72,volume:$=.7,spread:N=1,density:B=1,thickness:j=1,flow:M=.4,fiberStyle:D="dots",tips:Ne=0,foldGlow:Be=1,perspective:ze=.65,depthOfField:Xe=.85,focusDepth:We=0,particles:He=.5,sparkle:$e=.5,glow:je=.8,brightness:qe=1,vignette:Ke=.3,grain:Ye=.06,mouseInteraction:Je=!0,hoverEffect:Qe="focus",mouseStrength:Ze=1,pulseOnClick:et=!0,intro:tt=!0,lightMode:ot=!1,paused:rt=!1,dpr:nt,...it})=>{let be=W(null),xe=W(null),re=W(null),ge={glowColor:String(i),lineColor:f?String(f):"",secondaryColor:b?String(b):"",gradient:bt[h]??0,speed:Math.max(0,v),scale:x(E,.3,3),rotation:w*wt,rollSpeed:C,layers:x(Math.round(G),1,3),waves:Math.max(0,ee),twist:Math.max(0,te),threads:x(Math.round(oe),6,180),volume:x($,0,2),spread:x(N,.2,3),density:x(B,.2,3),thickness:x(j,.2,4),flow:M,dotLength:vt[D]??0,tips:x(Ne,0,1),foldGlow:x(Be,0,3),perspective:x(ze,0,1),depthOfField:x(Xe,0,2),focusDepth:x(We,-1,1),particles:x(He,0,2),sparkle:x($e,0,2),glow:Math.max(0,je),brightness:Math.max(0,qe),vignette:x(Ke,0,1),grain:Math.max(0,Ye),mouseInteraction:Je,hover:pt[Qe]??0,mouseStrength:Math.max(0,Ze),pulseOnClick:et,intro:tt,lightMode:ot,paused:rt,dpr:nt},_=W(ge);_.current=ge,he(()=>{let U=be.current,p=xe.current,e=p?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!U||!p||!e)return;let at=!!e.getExtension("EXT_color_buffer_float"),q=V(e,Et,Ie,Pt),K=V(e,Rt,Ie,Ct),ne=V(e,Z,St,pe),ie=V(e,Z,Ft,pe),ue=V(e,Z,Mt,pe),Y=V(e,Z,Dt,Gt);if(!q||!K||!ne||!ie||!ue||!Y)return;let st=at?e.RGBA16F:e.RGBA8,ye=()=>({texture:null,framebuffer:e.createFramebuffer(),width:0,height:0}),Te=(t,r,n)=>{if(t.texture&&t.width===r&&t.height===n)return;t.texture&&e.deleteTexture(t.texture);let u=e.createTexture();e.bindTexture(e.TEXTURE_2D,u),e.texStorage2D(e.TEXTURE_2D,1,st,r,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,u,0),t.texture=u,t.width=r,t.height=n},L=ye(),y=Array.from({length:de},ye),ae=e.createVertexArray(),se=document.createElement("canvas");se.width=1,se.height=1;let I=se.getContext("2d",{willReadFrequently:!0}),z=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,o={time:0,roll:0,flow:0,frame:0,intro:_.current.intro&&!z?0:Q,width:1,height:1,fit:1,colorKey:"",glow:[.55,.36,.96],line:[1,.85,.98],secondary:[.44,.29,.77],pointer:{x:0,y:0,inside:!1},hover:{x:0,y:0,presence:0,placed:!1},look:{x:0,y:0,vx:0,vy:0},focus:H+_.current.focusDepth*3,pulse:{s:0,age:9,strength:0,ribbon:0},camera:null},A=0,O=0,J=!0,le=!0,ce=(t,r)=>{if(!I||!t)return r;let n=/^[0-9a-f]{3,8}$/i.test(t)?`#${t}`:t;I.clearRect(0,0,1,1),I.fillStyle="#000000",I.fillStyle=n,I.fillRect(0,0,1,1);let[u,m,l]=I.getImageData(0,0,1,1).data;return[u/255,m/255,l/255]},lt=t=>{let r=`${t.glowColor}|${t.lineColor}|${t.secondaryColor}|${t.lightMode}`;r!==o.colorKey&&(o.colorKey=r,o.glow=ce(t.glowColor,[.55,.36,.96]),o.secondary=t.secondaryColor?ce(t.secondaryColor,o.glow):o.glow.map(n=>n*.8),t.lineColor?o.line=ce(t.lineColor,o.glow):o.line=t.lightMode?o.glow:o.glow.map(n=>n+(1-n)*.72))},ct=(t,r,n,u)=>{let m=ke[n],l=m[3],c=t*ve,d=u*(.52*Math.sin(c*.43+r*.31+l)+.26*Math.sin(c*.79-r*.23+1.3+l*.7))+m[0]+c*m[2],T=u*.65*Math.sin(c*.33+r*.19+.7+l*1.3)+m[1];return[c,d,T]},ft=t=>{let r=o.width/Math.max(o.height,1),n=[0,0,H],u=_t(Oe,r,.1,60),m=[1,0,0,0,0,1,0,0,0,0,1,0,-n[0],-n[1],-n[2],1],l=kt(t.perspective*.85+o.look.x*.22,.12-o.look.y*.14,t.rotation);return{eye:n,viewProj:Ut(u,m),orient:l}},mt=(t,r)=>{let n=t.viewProj,u=n[0]*r[0]+n[4]*r[1]+n[8]*r[2]+n[12],m=n[1]*r[0]+n[5]*r[1]+n[9]*r[2]+n[13],l=n[3]*r[0]+n[7]*r[1]+n[11]*r[2]+n[15];return{x:(u/l*.5+.5)*o.width,y:(.5-m/l*.5)*o.height,depth:l}},Ee=(t,r,n)=>{let u=o.camera;if(!u)return null;let m=null;for(let l=0;l<t.layers;l+=1)for(let c=0;c<=96;c+=1){let d=c/96-.5,T=ct(d,o.time,l,t.waves).map(g=>g*t.scale*o.fit),s=It(u.orient,T),R=mt(u,s),S=Math.hypot(R.x-r,R.y-n);(!m||S<m.gap)&&(m={gap:S,s:d,ribbon:l,depth:R.depth})}return m},Re=()=>{let t=_.current,r=Math.max(1,U.clientWidth),n=Math.max(1,U.clientHeight),u=Math.min(t.dpr||window.devicePixelRatio||1,2),m=Math.max(r,n)*u,l=m>Ue?u*Ue/m:u,c=Math.max(1,Math.round(r*l)),d=Math.max(1,Math.round(n*l));(p.width!==c||p.height!==d)&&(p.width=c,p.height=d),o.width=r,o.height=n,o.fit=x(r/n/1.5,.6,1),me()},fe=(t,r,n,u)=>{e.bindFramebuffer(e.FRAMEBUFFER,r.framebuffer),e.viewport(0,0,r.width,r.height),e.useProgram(t.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,n.texture),e.uniform1i(t.uniforms.uSource,0),e.uniform2f(t.uniforms.uTexel,u[0],u[1]),e.drawArrays(e.TRIANGLES,0,3)},me=()=>{let t=_.current;lt(t);let r=ft(t);o.camera=r;let n=p.height/Math.max(o.height,1),u=t.paused||z?1:x(o.intro/Q,0,1),m=1-(1-u)*(1-u)*(1-u);Te(L,p.width,p.height),e.bindVertexArray(ae),e.bindFramebuffer(e.FRAMEBUFFER,L.framebuffer),e.viewport(0,0,p.width,p.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);let l=Math.round(260*t.density),c=22*x(Math.sqrt(56e3/(t.threads*l*t.layers)),.45,1),d=Math.max(.8*t.thickness,.45)**2/.64,T=Math.pow(t.threads/72*t.density*d,-.75);e.useProgram(q.program);let s=q.uniforms;e.uniform1f(s.uTime,o.time),e.uniform1f(s.uTwist,t.twist),e.uniform1f(s.uRoll,o.roll),e.uniform1f(s.uWaves,t.waves),e.uniform1f(s.uWidth,.62*t.spread),e.uniformMatrix3fv(s.uOrient,!1,r.orient),e.uniform1f(s.uScale,t.scale*o.fit),e.uniformMatrix4fv(s.uViewProj,!1,r.viewProj),e.uniform3f(s.uEye,r.eye[0],r.eye[1],r.eye[2]),e.uniform2f(s.uViewport,p.width,p.height),e.uniform1f(s.uDpr,n),e.uniform1f(s.uFibers,t.threads),e.uniform1f(s.uDots,l),e.uniform1f(s.uFlow,o.flow),e.uniform1f(s.uSize,1.6*t.thickness),e.uniform1f(s.uFocus,o.focus),e.uniform1f(s.uDof,t.depthOfField),e.uniform1f(s.uMaxCoc,c),e.uniform1f(s.uFocal,H),e.uniform1f(s.uIntro,m),e.uniform4f(s.uPulse,o.pulse.s,o.pulse.age,o.pulse.strength,o.pulse.ribbon),e.uniform4f(s.uHover,o.hover.x*n,(o.height-o.hover.y)*n,140*n,o.hover.presence*t.mouseStrength),e.uniform1f(s.uPart,t.hover===1?1:0),e.uniform1f(s.uDotLength,t.dotLength),e.uniform1f(s.uSparkle,t.sparkle),e.uniform1f(s.uDepthSpread,.12),e.uniform1f(s.uVolume,t.volume),e.uniform3f(s.uGlowColor,o.glow[0],o.glow[1],o.glow[2]),e.uniform3f(s.uLineColor,o.line[0],o.line[1],o.line[2]),e.uniform3f(s.uSecondaryColor,o.secondary[0],o.secondary[1],o.secondary[2]),e.uniform1f(s.uTips,t.tips),e.uniform1f(s.uGradient,t.gradient),e.uniform1f(s.uFold,t.foldGlow);for(let a=0;a<t.layers;a+=1){let F=ke[a];e.uniform1f(s.uRibbon,a),e.uniform4f(s.uPlace,F[0],F[1],F[2],F[3]),e.uniform1f(s.uGain,gt[a]*T),e.uniform1f(s.uTint,xt[a]),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,t.threads*l)}let R=Math.round(420*t.particles);if(R>0){e.useProgram(K.program);let a=K.uniforms;e.uniformMatrix4fv(a.uViewProj,!1,r.viewProj),e.uniform2f(a.uViewport,p.width,p.height),e.uniform1f(a.uDpr,n),e.uniform1f(a.uTime,o.time),e.uniform1f(a.uSize,2.2*t.thickness),e.uniform1f(a.uFocus,o.focus),e.uniform1f(a.uDof,t.depthOfField),e.uniform1f(a.uMaxCoc,22),e.uniform1f(a.uFocal,H),e.uniform1f(a.uIntro,m),e.uniform1f(a.uSparkle,t.sparkle),e.uniform1f(a.uScale,t.scale*o.fit),e.uniform1f(a.uGradient,t.gradient),e.uniform1f(a.uGain,1/t.thickness),e.uniform3f(a.uGlowColor,o.glow[0],o.glow[1],o.glow[2]),e.uniform3f(a.uLineColor,o.line[0],o.line[1],o.line[2]),e.uniform3f(a.uSecondaryColor,o.secondary[0],o.secondary[1],o.secondary[2]),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,R)}e.disable(e.BLEND);let S=t.glow>.001&&!t.lightMode;if(e.bindVertexArray(ae),S){y.forEach((a,F)=>{Te(a,Math.max(1,Math.round(p.width/2**(F+1))),Math.max(1,Math.round(p.height/2**(F+1))))}),fe(ne,y[0],L,[.5/L.width,.5/L.height]);for(let a=1;a<de;a+=1)fe(ie,y[a],y[a-1],[1/y[a-1].width,1/y[a-1].height]);e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let a=de-1;a>0;a-=1)fe(ue,y[a-1],y[a],[.5/y[a].width,.5/y[a].height]);e.disable(e.BLEND)}e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,p.width,p.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(Y.program);let g=Y.uniforms;e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,L.texture),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,S?y[0].texture:L.texture),e.uniform1i(g.uScene,0),e.uniform1i(g.uBloom,1),e.uniform1f(g.uGlow,S?t.glow:0),e.uniform1f(g.uBrightness,t.brightness),e.uniform1f(g.uLightMode,t.lightMode?1:0),e.uniform1f(g.uGrain,t.grain),e.uniform1f(g.uVignette,t.vignette),e.uniform1f(g.uFrame,o.frame%977),e.uniform2f(g.uView,p.width,p.height),e.uniform1f(g.uDpr,n),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.bindVertexArray(null)},Se=t=>{if(A=0,!le||!J||document.hidden)return;let r=_.current,n=O?(t-O)/1e3:1/60,u=Math.min(.05,n);O=t;let m=!r.paused&&!z;m?(o.frame+=1,o.time+=u*r.speed,o.roll+=u*r.speed*r.rollSpeed,o.flow+=u*r.flow*12,o.intro+=Math.min(n,1)):o.intro<Q&&(o.intro=Q),o.pulse.age+=u,o.pulse.strength=Math.max(0,1-o.pulse.age/1.8)**2;let{pointer:l,hover:c,look:d}=o,T=r.mouseInteraction&&l.inside&&!z;T&&!c.placed&&(c.x=l.x,c.y=l.y,c.placed=!0),c.x+=(l.x-c.x)*(1-Math.exp(-u/.08)),c.y+=(l.y-c.y)*(1-Math.exp(-u/.08));let s=T?1:0;c.presence+=(s-c.presence)*(1-Math.exp(-u/(s>c.presence?.3:.6))),!T&&c.presence<.001&&(c.placed=!1);let R=T?(l.x/o.width-.5)*.5:0,S=T?(.5-l.y/o.height)*.5:0;d.vx+=(30*(R-d.x)-11*d.vx)*u,d.vy+=(30*(S-d.y)-11*d.vy)*u,d.x+=d.vx*u,d.y+=d.vy*u;let g=H+r.focusDepth*3,a=g;if(T&&r.hover===0){let Ge=Ee(r,c.x,c.y);Ge&&(a=g+(Ge.depth-g)*c.presence*Math.min(1,r.mouseStrength))}o.focus+=(a-o.focus)*(1-Math.exp(-u/.35)),me();let F=Math.abs(s-c.presence)>.002||Math.abs(R-d.x)>2e-4||Math.abs(S-d.y)>2e-4||Math.abs(a-o.focus)>.001||o.pulse.strength>.001;m||F?A=requestAnimationFrame(Se):O=0},k=()=>{!A&&le&&J&&!document.hidden&&(A=requestAnimationFrame(Se))},Fe=t=>{let r=U.getBoundingClientRect(),n=t.clientX-r.left,u=t.clientY-r.top;o.pointer.x=n,o.pointer.y=u,o.pointer.inside=n>=0&&u>=0&&n<=r.width&&u<=r.height,k()},Me=t=>{let r=_.current;if(!r.mouseInteraction||!r.pulseOnClick||t.button!==0||z||t.target instanceof Element&&t.target.closest('a, button, input, textarea, select, label, [role="button"]'))return;let n=U.getBoundingClientRect(),u=t.clientX-n.left,m=t.clientY-n.top;if(u<0||m<0||u>n.width||m>n.height)return;let l=Ee(r,u,m);l&&(o.pulse={s:l.s,age:0,strength:1,ribbon:l.ribbon}),k()},De=()=>{o.pointer.inside=!1,k()},Le=()=>{O=0,k()},Pe=new ResizeObserver(Re);Pe.observe(U);let Ce=new IntersectionObserver(t=>{J=t.some(r=>r.isIntersecting),J&&(O=0,k())});return Ce.observe(U),window.addEventListener("pointermove",Fe,{passive:!0}),window.addEventListener("pointerdown",Me),document.documentElement.addEventListener("pointerleave",De),document.addEventListener("visibilitychange",Le),Re(),k(),re.current=()=>{A||me(),k()},()=>{le=!1,cancelAnimationFrame(A),re.current=null,Pe.disconnect(),Ce.disconnect(),window.removeEventListener("pointermove",Fe),window.removeEventListener("pointerdown",Me),document.documentElement.removeEventListener("pointerleave",De),document.removeEventListener("visibilitychange",Le),e.deleteVertexArray(ae),[L,...y].forEach(t=>{t.texture&&e.deleteTexture(t.texture),e.deleteFramebuffer(t.framebuffer)}),[q,K,ne,ie,ue,Y].forEach(t=>e.deleteProgram(t.program))}},[]),he(()=>{re.current?.()});let{className:we="",...ut}=it;return X("div",{ref:be,className:`ghost-fibers-container${we?` ${we}`:""}`,...ut,children:X("canvas",{ref:xe,className:"ghost-fibers-canvas","aria-hidden":"true"})})},Ve=At;var Wt={famille:"fond",lueur:!0,css:_e,vue:i=>X(Ve,{glowColor:i.nuance,lineColor:i.trait,foldGlow:.3,speed:.3,lightMode:i.clair})};export{Wt as default};
