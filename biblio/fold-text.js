import{a as O}from"./commun-35FUJ5FL.js";import{a as p}from"./commun-3EZODSJ3.js";import{a as ce}from"./commun-LSDEZGLC.js";import{m as Ye}from"./commun-GXI5Y7BK.js";import{c as pe,d as ge,e as me,g as ue}from"./commun-URRXLMAL.js";import{m as i}from"./commun-642U7NGE.js";import"./commun-3I6VS67R.js";Ye();var he=`.fold-text {
  display: inline-block;
  color: var(--fold-text-color, currentColor);
  font-size: var(--fold-text-font-size, inherit);
  font-weight: var(--fold-text-font-weight, inherit);
  line-height: 0.95;
  letter-spacing: -0.04em;
  white-space: pre-wrap;
  user-select: text;
}

.fold-text-sr-only {
  position: absolute;
  user-select: none;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.fold-text-visual {
  display: inline;
}

.fold-text-word {
  display: inline-block;
  white-space: nowrap;
}

.fold-text-segment {
  display: inline-block;
  perspective: var(--fold-perspective, 700px);
  vertical-align: baseline;
}

.fold-text-segment[data-fold-split='line'] {
  display: block;
}

.fold-text-piece {
  --fold-shade: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.58) 0%,
    rgba(0, 0, 0, 0.22) 42%,
    rgba(255, 255, 255, 0.26) 100%
  );
  position: relative;
  display: inline-block;
  backface-visibility: hidden;
  transform-origin: 50% 0%;
}

.fold-text-piece[data-fold-hinge='bottom'] {
  --fold-shade: linear-gradient(0deg, rgba(0, 0, 0, 0.58) 0%, rgba(0, 0, 0, 0.22) 42%, rgba(255, 255, 255, 0.26) 100%);
  transform-origin: 50% 100%;
}

.fold-text-piece[data-fold-hinge='left'] {
  --fold-shade: linear-gradient(90deg, rgba(0, 0, 0, 0.58) 0%, rgba(0, 0, 0, 0.22) 42%, rgba(255, 255, 255, 0.26) 100%);
  transform-origin: 0% 50%;
}

.fold-text-piece[data-fold-hinge='right'] {
  --fold-shade: linear-gradient(
    270deg,
    rgba(0, 0, 0, 0.58) 0%,
    rgba(0, 0, 0, 0.22) 42%,
    rgba(255, 255, 255, 0.26) 100%
  );
  transform-origin: 100% 50%;
}

.fold-text-piece[data-fold-style='blinds'] {
  perspective: var(--fold-perspective, 700px);
}

.fold-text-slat {
  position: relative;
  display: inline-block;
  backface-visibility: hidden;
}

.fold-text-slat[data-fold-slat='b'] {
  position: absolute;
  inset: 0;
  visibility: hidden;
}

.fold-text-piece::after,
.fold-text-slat::after {
  content: attr(data-fold-text);
  position: absolute;
  inset: 0;
  pointer-events: none;
  color: transparent;
  -webkit-text-fill-color: transparent;
  background-image: var(--fold-shade);
  -webkit-background-clip: text;
  background-clip: text;
  opacity: var(--fold-crease, 0);
}

@media (prefers-reduced-motion: reduce) {
  .fold-text-piece,
  .fold-text-slat {
    transform: none !important;
  }

  .fold-text-piece::after,
  .fold-text-slat::after {
    opacity: 0 !important;
  }
}
`;p.registerPlugin(O);var Oe=typeof window>"u"?pe:ge,be={top:{origin:"50% 0%",axis:"rotateX",sign:-1},bottom:{origin:"50% 100%",axis:"rotateX",sign:1},left:{origin:"0% 50%",axis:"rotateY",sign:1},right:{origin:"100% 50%",axis:"rotateY",sign:-1}},Xe={rotateX:{origins:["50% 25%","50% 75%"],clips:["inset(-40% -20% 50% -20%)","inset(50% -20% -40% -20%)"]},rotateY:{origins:["25% 50%","75% 50%"],clips:["inset(-40% 50% -40% -20%)","inset(-40% -20% -40% 50%)"]}},ze=["paper","blinds","flip"],X=.24,u=(f,w,L)=>Math.min(L,Math.max(w,f)),Ve=({text:f="Design unfolds",splitBy:w="char",hinge:L="top",foldStyle:z="paper",duration:R=.65,stagger:xe=.045,staggerFrom:V="start",foldAngle:ve=92,ease:W="power3.out",perspective:we=700,creaseShading:Ee=.55,trigger:E="mount",loopDelay:Se=1.4,hoverRefold:_=!1,refoldRadius:Me=140,refoldAngle:ke=45,fontSize:A=80,fontWeight:Le=800,color:Te="currentColor",className:Pe="",style:$e={}})=>{let q=me(null),T=be[L]?L:"top",G=be[T],l=ze.includes(z)?z:"paper",U=u(Ee,0,1),Z=u(ve,0,180),H=Math.max(0,xe),I=Math.max(0,Se),y=Math.max(1,Me),J=u(ke,0,180),S=E!=="hover",K=ue(()=>{let c=(n,r,g=!1)=>i("span",{className:"fold-text-segment","data-fold-split":g?"line":void 0,children:l==="blinds"?i("span",{className:"fold-text-piece","data-fold-hinge":T,"data-fold-style":"blinds",style:S?{opacity:0}:void 0,children:[i("span",{className:"fold-text-slat","data-fold-text":n,children:n}),i("span",{className:"fold-text-slat","data-fold-slat":"b","data-fold-text":n,children:n})]}):i("span",{className:"fold-text-piece","data-fold-hinge":T,"data-fold-style":l,"data-fold-text":n,style:S?{opacity:0}:void 0,children:n})},r);return w==="line"?f.split(`
`).map((n,r)=>c(n||"\xA0",`line-${r}`,!0)):f.split(/(\s+)/).flatMap((n,r)=>n?/^\s+$/.test(n)?n.split(`
`).flatMap((g,h)=>[h>0?i("br",{},`br-${r}-${h}`):null,g]).filter(Boolean):w==="word"?[c(n,`word-${r}`)]:[i("span",{className:"fold-text-word",children:Array.from(n).map((g,h)=>c(g,`char-${r}-${h}`))},`word-${r}`)]:[])},[f,w,T,l,S]);Oe(()=>{let c=q.current;if(!c)return;let n=Array.from(c.querySelectorAll(".fold-text-piece"));if(!n.length)return;let r=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,{axis:g,sign:h,origin:Re}=G,C=Xe[g],Q=p.parseEase(r?"power1.out":W)||p.parseEase("power3.out"),j=p.parseEase(r?"power1.in":"power2.in"),ee=r?0:l==="flip"?180:Z,Ae=r?0:U,te=_&&!r?J:0,He=l==="flip"&&!r?.45:0,ne=r?Math.min(R,.22):R,re={each:r?Math.min(H,.02):H,from:V},b=n.map(e=>{let t=l==="blinds"?Array.from(e.children):[e];return l==="blinds"?(e.style.opacity="1",t.forEach((o,a)=>{o.style.transformOrigin=C.origins[a],a>0&&(o.style.clipPath=C.clips[a])})):(e.style.transformOrigin=l==="flip"?"50% 50%":Re,e.style.backfaceVisibility=l==="flip"?"visible":""),{element:e,parts:t,t:S?0:1,f:0,r:0,aim:0}}),oe=(e,t)=>String(Ae*u(1-e+t/90,0,1)),M=()=>{b.forEach(e=>{let t=e.r*te;if(l==="blinds"){let m=t<.05;e.parts.forEach((x,v)=>{let fe=v*X,Fe=Q(u((e.t-fe)/(1-X),0,1)),De=j(u((e.f-fe)/(1-X),0,1)),N=Fe*(1-De);Math.abs(1-N)>.002&&(m=!1),x.style.transform=`${g}(${h*((1-N)*ee+t)}deg)`,x.style.opacity=String(u(N,0,1)),x.style.setProperty("--fold-crease",oe(N,t))}),e.parts[0].style.clipPath=m?"none":C.clips[0],e.parts[1].style.visibility=m?"hidden":"visible";return}let o=Q(e.t)*(1-j(e.f)),a=He*Math.sin(Math.PI*u(o,0,1)),s=`${g}(${h*((1-o)*ee+t)}deg)`;e.element.style.transform=a>.001?`translateZ(${a}em) ${s}`:s,e.element.style.opacity=String(u(o,0,1)),e.element.style.setProperty("--fold-crease",oe(o,t))})},k=null,se=null,ie=e=>{k?.kill(),k=p.timeline({onUpdate:M,...e?{repeat:-1,repeatDelay:.35}:{}}),k.fromTo(b,{t:0,f:0},{t:1,duration:ne,ease:"none",stagger:re}),e&&k.to(b,{f:1,duration:ne*.75,ease:"none",stagger:re},`+=${I}`),M()},F=()=>ie(!1);E==="hover"?(M(),c.addEventListener("mouseenter",F)):E==="scroll"?(M(),se=O.create({trigger:c,start:"top 82%",once:!0,onEnter:F})):ie(E==="loop");let d=null,P=null,$=null,D=!1,Ce=e=>{P=b.map(t=>{let o=(t.element.parentElement??t.element).getBoundingClientRect();return{x:o.left-e.left+o.width/2,y:o.top-e.top+o.height/2}}),$={width:e.width,height:e.height}},Y=(e,t)=>{let o=Math.min(t,64)/1e3,a=!1;b.forEach(s=>{let m=s.aim>s.r?14:6;s.r+=(s.aim-s.r)*(1-Math.exp(-m*o)),Math.abs(s.aim-s.r)>.001?a=!0:s.r=s.aim}),M(),a||(p.ticker.remove(Y),D=!1)},B=()=>{let e=c.getBoundingClientRect(),t=d&&d.x>e.left-y&&d.x<e.right+y&&d.y>e.top-y&&d.y<e.bottom+y;t&&(!P||!$||Math.abs(e.width-$.width)+Math.abs(e.height-$.height)>1)&&Ce(e);let o=!1;b.forEach((a,s)=>{let m=0;if(t&&d&&P){let x=P[s],v=Math.hypot(e.left+x.x-d.x,e.top+x.y-d.y)/y;v<1&&(m=1-v*v*(3-2*v))}m!==a.aim&&(o=!0),a.aim=m}),o&&!D&&(D=!0,p.ticker.add(Y))},ae=e=>{d={x:e.clientX,y:e.clientY},B()},le=()=>{d=null,B()},de=()=>{d&&B()};return te&&(window.addEventListener("pointermove",ae,{passive:!0}),window.addEventListener("scroll",de,{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",le)),()=>{c.removeEventListener("mouseenter",F),window.removeEventListener("pointermove",ae),window.removeEventListener("scroll",de,{capture:!0}),document.documentElement.removeEventListener("pointerleave",le),p.ticker.remove(Y),se?.kill(),k?.kill(),p.killTweensOf(b)}},[K,G,l,R,H,V,Z,W,U,E,I,_,y,J,S]);let Ne={"--fold-text-font-size":typeof A=="number"?`${A}px`:A,"--fold-text-font-weight":Le,"--fold-text-color":Te,"--fold-perspective":`${Math.max(120,we)}px`,...$e};return i("span",{ref:q,className:`fold-text ${Pe}`.trim(),style:Ne,children:[i("span",{className:"fold-text-sr-only",children:f}),i("span",{className:"fold-text-visual","aria-hidden":"true",children:K})]})},ye=Ve;var Qe={famille:"titre",css:he+ce,vue:f=>i(ye,{text:f.texte,splitBy:"word",trigger:"view",fontSize:f.corps,fontWeight:f.graisse})};export{Qe as default};
