import{$ as e,A as t,C as n,D as r,E as i,G as a,O as o,Q as s,U as c,_ as l,b as u,ct as d,d as f,et as p,h as m,it as h,j as g,k as _,m as v,mt as y,ot as b,q as x,st as S,ut as C,w,z as T}from"./three-CELYSnVo.js";import{_ as E,b as D,c as O,d as k,f as A,g as j,l as M,p as N,u as P,v as F,x as I,y as L}from"./index-BV82ij3W.js";function R(e){let t={value:0},n={value:0},r=E(1912);L(e,`
  vec2 p=vec2(d.x+.39*d.z,d.y-.32*d.x+.29*d.z+.34);
  p.y+=.23*sin(d.x*3.+t*.029);p.x+=t*.004;
  float dust=fb(p*3.+fb(p*6.));
  float lane=exp(-abs(p.y+.74*dust-.41)*3.2);
  float veil=fb(p*12.-dust*3.);
  vec3 mist=mix(vec3(.016,.09,.38),vec3(.69,.068,.25),smoothstep(.15,.83,dust));
  c=vec3(.004,.002,.023)+mist*(.1+lane*pow(veil,2.)*4.2);
  c+=vec3(.03,.13,.23)*pow(lane,3.)*dust;
  c+=vec3(.9,.32,.11)*pow(max(0.,dot(d,normalize(vec3(.57,.36,-1.)))),48.)*.45;
  float wish=smoothstep(27.5,34.8,t);
  vec3 blue=vec3(.007,.005,.046)+vec3(.015,.084,.173)*dust;
  float a=atan(d.x,-d.z);
  float band=abs(d.y-.25-.11*sin(a*3.+t*.17)-.15*veil);
  blue+=mix(vec3(.38,.049,.16),vec3(.072,.037,.27),dust)*exp(-6.*band);
  c=mix(c,blue,wish);
 `,{t});let a=N(e,Array.from({length:4700},(e,t)=>{let n=I*r(),i=r()*2-1,a=Math.sqrt(1-i*i),o=78+r()*150;return[o*a*A(n),o*i,o*a*F(n),.22+r()**8*2.7,[16767381,16056314,11974911][t%3]]})),s=new i;e.add(s);let l=new o(6.7,21),u=l.attributes.position,d=[],f=[];for(let e=0;e<u.count;e+=3){let t=M();for(let n=0;n<3;n++)t.add(M().fromBufferAttribute(u,e+n));t.divideScalar(3);let n=r();for(let e=0;e<3;e++)d.push(...t.toArray()),f.push(n)}l.setAttribute(`centerTri`,new w(d,3)),l.setAttribute(`seed`,new w(f,1));let p=j(s,l,new S({side:2,uniforms:{t,b:n},vertexShader:`attribute vec3 centerTri;attribute float seed;uniform float b,t;varying vec3 p,n,w;varying float r;
 void main(){
   r=seed;p=position/6.7;
   vec3 axis=normalize(centerTri+vec3(seed*16.,3.,5.));
   vec3 d=position-centerTri;float a=seed*b*16.;
   vec3 offset=d*cos(a)+cross(axis,d)*sin(a)+axis*dot(axis,d)*(1.-cos(a));
   vec3 v=centerTri*(1.+(1.+6.*seed)*b*b)+offset*(1.-smoothstep(.29,1.,b));
   v.z-=b*b*14.;
   vec4 world=modelMatrix*vec4(v,1.);
   w=world.xyz;n=mat3(modelMatrix)*p;
   gl_Position=projectionMatrix*viewMatrix*world;
 }`,fragmentShader:`uniform float b,t;varying vec3 p,n,w;varying float r;
 float h(vec3 q){q=fract(q*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float field3(vec3 q){
  vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);vec2 e=vec2(1.,0.);
  return mix(mix(mix(h(i),h(i+e.xyy),f.x),mix(h(i+e.yxy),h(i+e.xxy),f.x),f.y),
    mix(mix(h(i+e.yyx),h(i+e.xyx),f.x),mix(h(i+e.yxx),h(i+e.xxx),f.x),f.y),f.z);
 }
 float fb(vec3 q){float v=0.,k=.5;for(int i=0;i<5;i++){v+=field3(q)*k;q=q*2.15+1.6;k*=.5;}return v;}
 void main(){
   vec3 N=normalize(n),eye=normalize(cameraPosition-w);
   float rim=1.-abs(dot(N,eye)),light=dot(N,normalize(vec3(.76,.49,.19)));
   float swirl=fb(p*4.+vec3(t*.02,0.,0.));
   float bands=fb(p*vec3(3.,16.,3.)+2.6*swirl+vec3(.0,t*.032,0.));
   vec3 col=mix(vec3(.005,.016,.115),vec3(.026,.59,.79),smoothstep(.26,.65,bands));
   col=mix(col,vec3(1.,.73,.46),smoothstep(.47,.67,swirl+.052*sin(46.*bands)));
   col=mix(col,vec3(.99,.97,.94),smoothstep(.55,.74,bands));
   col*=vec3(.063,.057,.127)+max(light,0.)*1.52;
   float fracture=smoothstep(11.62,12.77,t)*(1.-smoothstep(13.71,15.78,t));
   float line=abs(bands-.47);
   col+=vec3(.92,.44,.12)*(1.-smoothstep(.005,.029,line))*(.23+.77*b)*smoothstep(.17,.61,swirl);
   col+=fracture*vec3(1.,.52,.092)*(1.36*exp(-line*140.)+.56*exp(-line*21.));
   col+=vec3(.13,.5,1.3)*pow(rim,2.4)+vec3(1.,.84,.61)*pow(rim,6.);
   col=mix(col,mix(vec3(1.,.18,.06),vec3(.45,.94,1.),r),smoothstep(.0,.44,b));
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
 }`}));p.frustumCulled=!1;let m=j(s,new h(8,13.4,192,1),new S({side:2,transparent:!0,depthWrite:!1,uniforms:{b:n},vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform float b;void main(){
    float d=length(p),a=(.35+.24*sin(d*27.)+.18*sin(d*163.))*(.47+.48*sin(d*4.7));
    a+=.8*exp(-abs(d-11.3)*28.)+.7*exp(-abs(d-12.14)*18.);
    a*=smoothstep(8.,8.5,d)*(1.-smoothstep(12.7,13.4,d));
    gl_FragColor=vec4(mix(vec3(.14,.43,.93),vec3(1.,.78,.44),.5+.5*sin(d*3.)),a*(1.-smoothstep(.03,.51,b)));
    #include <colorspace_fragment>
   }`})),g=N(s,[[0,0,0,85,16763763],[0,0,0,61,16732795],[0,0,0,45,16775915]]),_=N(s,Array.from({length:1950},(e,t)=>{let n=r()*I,i=6+r()**2*24;return[i*A(n),i*F(n),r()*12-11,.33+r()*1.14,[16764531,8977151,16733066][t%3]]})),v=j(s,new y(1,.018,6,150),new c({color:16770749,transparent:!0,depthWrite:!1,blending:2})),b=new i;e.add(b);let x=j(b,new h(5.3,17,192),new c({color:8813562,side:2,transparent:!0,opacity:.09,depthWrite:!1}),0,-.08,-1);x.rotation.x=Math.PI/2;for(let e of[5.3,5.5,9.5,16.9])j(b,new y(e,.018,5,168),new c({color:16760713}),0,-.06,-1).rotation.x=Math.PI/2;return e=>{b.position.y=-15*(1-D(e,14,20)),t.value=e,a.rotation.y=e*.009;let r=D(e,0,5),i=D(e,4.6,9),o=D(e,11.58,13.9);s.position.set(17-14*r-3*i+3.1*F(o*Math.PI),6.5+.74*F(e*.71)+1.2*F(o*Math.PI),30-41*r-7*i);let c=n.value=D(e,12.4,19.1);p.visible=c<1,p.rotation.set(.16,e*.133+o*.62,.3+.15*o),m.rotation.set(1.37+.24*F(e*.44),-.33+.37*o,.21),m.visible=c<.51,m.scale.setScalar(1+2*c),g.visible=c>0&&c<1,g.position.z=6.9;let l=F(c*Math.PI);for(let e=0;e<3;e++)g.geometry.attributes.size.setX(e,l*[85,61,45][e]);g.geometry.attributes.size.needsUpdate=!0,_.visible=c>0&&e<24,_.scale.setScalar(.05+c*1.4+D(e,19,24)*6),_.rotation.z=c*.5,v.visible=c>0&&c<1,v.scale.setScalar(5.8+c*47),v.material.opacity=l,v.rotation.x=.52}}function z(e){let t=new a({color:e,roughness:.89});return t.onBeforeCompile=e=>{e.vertexShader=`varying vec3 wool;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 wool=position;`),e.fragmentShader=`varying vec3 wool;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
    float furFresnel=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);
    vec3 P=floor(wool*vec3(240.,128.,241.));
    float speckle=fract(52.982*fract(dot(P,vec3(.06711056,.00583715,.027199))));
    float lock=sin(21.*wool.x+sin(11.*wool.y)+wool.z*7.);
    outgoingLight*=.911+speckle*.149+.046*lock;
    outgoingLight+=furFresnel*mix(vec3(.31,.103,.071),vec3(.6,.35,.55),normal.y*.5+.5)*(.53+.56*speckle);
    #include <opaque_fragment>`)},t}function B(e){let n=E(4421),r=new t;r.setAttribute(`position`,new w([-.5,0,0,.5,0,0,.07,1,0],3));let i=[];for(let e=0;e<12900;e++){let e=n()*2-1,t=Math.sqrt(1-e*e),r=I*n();i.push(t*A(r),e,t*F(r),n())}r.setAttribute(`fiber`,new _(new Float32Array(i),4));let a=j(e,r,new S({side:2,vertexShader:`
   attribute vec4 fiber;varying vec3 c;
   void main(){
     vec3 axis=fiber.xyz;
     vec3 n=normalize(axis/vec3(3.32,2.58,2.29));
     vec3 v=normalize(cross(n,vec3(.001,1.,.001)));
     vec3 p=axis*vec3(3.32,2.58,2.29);
     vec3 brush=normalize(n+vec3(.31*sign(n.x),-.66,-.13)+v*(fiber.w-.5));
     float lengthScale=1.-smoothstep(.41,.69,axis.z);
     p+=lengthScale*(brush*(.087+.098*fiber.w)*position.y+v*position.x*.037);
     vec4 eye=modelViewMatrix*vec4(p,1.);
     vec3 N=normalize(normalMatrix*n);
     float rim=pow(1.-clamp(dot(N,normalize(-eye.xyz)),0.,1.),2.8);
     c=vec3(.14,.126,.184)*(.51+.51*fiber.w+.37*N.y)+vec3(.79,.48,.52)*rim*(.34+.5*fiber.w);
     gl_Position=projectionMatrix*eye;
   }`,fragmentShader:`varying vec3 c;void main(){
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
   }`}));return a.frustumCulled=!1,e=>{r.instanceCount=e?3350:12900}}function V(e){let t=new f,n=[],r=E(1900);for(let e=0;e<19;e++)for(let t=0;t<90;t++)n.push(e,t/90,r());t.setAttribute(`position`,new w(n,3));let i={value:0},a={value:0},o=new p(t,new S({uniforms:{age:i,at:a},blending:2,transparent:!0,depthWrite:!1,vertexShader:`
     uniform float age,at;
     varying vec3 c; varying float intensity;
     void main(){
       float n=position.x, delay=position.y, sampleSeed=position.z;
       bool inner=n>=12.;
       float a=6.2831853*n/(inner?7.:12.)-(at*.27+3.);
       float radius=1.21*(inner?.59:1.12);
       vec3 origin=vec3(radius*cos(a),1.1+.19*sin(at*1.56)+1.21*(3.51+(inner?.32:0.)),-6.+radius*sin(a));
       float q=6.2831853*n/19.;
       float dt=age-.095*mod(n,4.)-delay*.64;
       float t=clamp(dt/(2.05+.31*cos(5.*q)),0.,1.);
       float wave=sin(3.14159*t);
       vec3 gate=vec3(19.*cos(q),12.+8.*sin(q),-23.+8.*cos(4.*q));
       vec3 path=mix(origin,gate,t*t*(3.-2.*t));
       path+=wave*vec3(2.1*sin(6.*t+q),7.2,-4.*cos(4.*t+q));
       path+=delay*vec3(sin(72.*sampleSeed),cos(29.*sampleSeed),0.)*(.09+.54*t);
       vec4 eye=modelViewMatrix*vec4(path,1.);
       gl_Position=projectionMatrix*eye;
       gl_PointSize=clamp((132.+430.*pow(1.-delay,13.))/max(1.,-eye.z),1.,43.);
       c=mix(vec3(1.,.51,.06),vec3(1.,.90,.69),sampleSeed);
       intensity=smoothstep(.0,.13,dt)*(1.-smoothstep(.72,1.,t))*(1.-delay)*.83;
     }`,fragmentShader:`
     varying vec3 c; varying float intensity;
     void main(){
       vec2 p=gl_PointCoord-.5;
       gl_FragColor=vec4(c,intensity*exp(-dot(p,p)*27.));
       #include <colorspace_fragment>
     }`}));return e.add(o),o.frustumCulled=!1,(e,t,n)=>{o.visible=!n&&t>=0&&t<3.36,i.value=t,a.value=e-t}}function H(e){let t=E(3012),n=V(e),r=new i;e.add(r);let a=k(r),o=[],s=[],c=E(1902),l=2693448,d=15769415,m=16764804;for(let e=0;e<8;e++){let n=15-11*e,r=21+2.3*e,i=(e,t)=>M(t*A(Math.PI*e/36),-1+t*F(Math.PI*e/36),n);for(let e=0;e<36;e++)if(a.rod(i(e,r),i(e+1,r),.27,l),a.rod(i(e,r+.82),i(e+1,r+.82),.076,d,!0),a.rod(i(e,r+e%2*.82),i(e+1,r+(e+1)%2*.82),.062,d),e%2==0){let n=i(e,r),s=M(n.x,n.y-.75-2.9*t(),n.z);a.rod(n,s,.024,d),a.orb(s.x,s.y,s.z,.155,m,!0,1,1.56),o.push([s.x,s.y,s.z,3.8,m])}for(let e of[-1,1]){let t=M(e*r,-1,n);a.orb(t.x,t.y,t.z,.62,d,!0),a.rod(t,M(e*r,-11,n),.38,l)}}for(let e=0;e<22;e++){let n=e%2?1:-1,r=4-e*2.7,i=n*(18+t()*12),u=6+14*t(),d=M(i,-6,r),f=M(i+n*2,u*.67-3,r-1);a.rod(d,f,.45,l,!1,.144);for(let e=0;e<7;e++){let n=e*2.399963,r=1.4+t()*4.6,i=f.clone().add(M(r*A(n),r*.69+t()*2.2,F(n)*r));a.rod(f,i,.097,9849181,!1,.033);for(let e=0;e<9;e++){let n=i.clone().add(M(2*t()-1,1.72*t(),t()*2-1)),r=[16746084,16764785,16735106,16767900][e%4],l=t()*.18+.042;a.orb(n.x,n.y,n.z,l,r,!0);let u=.43+l*2.85;for(let e=0;e<14;e++){let e=c()*I,t=Math.sqrt(c())*u;s.push(n.x+A(e)*t,n.y+.51*u*(c()-.95),n.z+F(e)*t)}e%2==0&&o.push([n.x,n.y,n.z,1.77+t(),r])}}}a.end(),N(r,o);let h={value:0},g={value:0},_={value:0},y={tm:h,opening:g,breath:_},b=new f;b.setAttribute(`position`,new w(s,3));let x=new p(b,new S({uniforms:y,vertexShader:`
    uniform float tm;varying float seed;varying vec3 col;
    void main(){
      seed=fract(dot(position,vec3(57.7,21.3,32.1)));
      vec3 p=position;
      p.x+=.12*sin(tm*1.72+position.z+position.x*.4)*seed;
      vec4 view=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*view;
      gl_PointSize=clamp((92.+258.*seed)/max(1.,-view.z),1.,45.);
      col=mix(vec3(.108,.009,.083),vec3(.896,.207,.201),seed*seed);
    }`,fragmentShader:`
    varying float seed;varying vec3 col;
    void main(){
      vec2 p=gl_PointCoord-.5;
      float r=length(p);
      float a=atan(p.y,p.x)+seed*6.28;
      float edge=.355+.108*cos(5.*a);
      if(r>edge)discard;
      vec3 c=col*(.58+1.23*r+.45*cos(a))+vec3(.83,.37,.11)*(1.-smoothstep(.0,.145,r));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}));r.add(x);let C=j(e,new v(91,96),new S({uniforms:y,transparent:!0,depthWrite:!1,side:2,vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
   varying vec2 p;uniform float tm,opening,breath;
   void main(){
    float r=length(p),a=atan(p.y,p.x);
    float path=.5+.5*sin(r*.93+sin(a*19.)*.7-tm*.48);
    float line=exp(-19.*abs(fract(r*.24)-.5));
    float rays=pow(.5+.5*cos(a*38.+tm*.47+.6*sin(r*.27)),21.);
    float ring=exp(-abs(r-67.*breath)*.41)*sin(breath*3.14159);
    float dust=fract(52.982*fract(dot(floor(p*8.),vec2(.06711056,.00583715))));
    vec3 c=mix(vec3(.016,.006,.053),vec3(.067,.029,.153),path);
    c+=vec3(.86,.43,.12)*(.29*line+.23*rays+1.4*ring+smoothstep(.97,.999,dust)*.93);
    c+=vec3(.83,.14,.29)*exp(-abs(r-14.)*.57);
    vec2 seat=(p-vec2(-10.45,9.1))*vec2(.19,.254);
    float shadow=exp(-dot(seat,seat));
    c*=1.-.91*shadow;
    c+=vec3(.64,.22,.094)*exp(-abs(length(seat)-1.21)*32.);
    c*=1.-.73*exp(-dot(p,p)*.063);
    gl_FragColor=vec4(c,opening*(1.-smoothstep(41.,89.,r))*.94);
    #include <colorspace_fragment>
   }`}),0,-.52,-6);C.rotation.x=-Math.PI*.5;let T=new f,O=[];for(let e=0;e<2540;e++)O.push(t(),t(),t());T.setAttribute(`position`,new w(O,3));let P=new p(T,new S({uniforms:y,blending:2,transparent:!0,depthWrite:!1,vertexShader:`
 uniform float tm,opening;varying vec3 tint;varying float strength;
 void main(){
   float a=position.x*6.2831853;
   float t=smoothstep(.03,.93,opening-(position.y-.5)*.24);
   float swing=.15*sin(tm*1.6)+.28*position.z;
   float l=(.774+.023*sin(2.6*tm)+.013*position.y);
   float r=sin(a);
   vec3 path=vec3(16.*r*r*r,13.*cos(a)-5.*cos(2.*a)-2.*cos(3.*a)-cos(4.*a),0.)*l;
   vec3 p=mix(vec3((1.-position.y)*127.*sin(a),94.*position.z-46.,-40.*position.y),path,t);
   p+=vec3(sin(211.*a+tm),cos(91.*a+tm),sin(31.*a-tm))*(.13+position.z*position.z*.91);
   p+=vec3(9.8,14.2,-42.+.7*cos(3.*a+swing));
   vec4 eye=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*eye;
   gl_PointSize=clamp((305.+1320.*pow(position.y,8.))/max(1.,-eye.z),1.,27.);
   strength=opening*(.92+.83*pow(.5+.5*cos(tm*3.+position.y*55.),3.));
   tint=mix(vec3(1.,.13,.14),vec3(1.,.79,.32),position.z);
 }`,fragmentShader:`varying float strength;varying vec3 tint;
 void main(){
   float r=length(gl_PointCoord-.5);
   gl_FragColor=vec4(tint,exp(-r*r*22.)*strength);
   #include <colorspace_fragment>
 }`}));P.frustumCulled=!1,e.add(P);let L=new u(16760661,0);return L.position.set(1,1,-1),e.add(L),({t,low:i,still:a})=>{h.value=a?0:t;let o=e.userData.blown||0,c=e.userData.wishAge??-1;n(t,c,!!a),b.setDrawRange(0,i?8400:s.length/3);let l=g.value=D(t,29.3,36);_.value=o,P.visible=l>.008,T.setDrawRange(0,i?1650:2540),r.visible=l>.01,C.visible=t>29.3,r.position.z=-178*(1-l),r.scale.set(1+.43*(1-l),1+.68*(1-l),1),r.rotation.y=(1-l)*(a?0:.11),L.intensity=l*1.65+(a?0:F(o*Math.PI)*1.3+1.6*D(c,.27,1.8)*(1-D(c,1.8,3.8)))}}function U(e,t=0,n=0,r=0){let a=new i;return a.position.set(t,n,r),e.add(a),a}var W=16772308,G=2693427,K=8026514,q=16747138,J=16759873;function Y(e){let t=U(e,-4.75,0,-10),r=U(t,0,4,.6),i=new C(1,36,24),o=new C(1,16,10),s=new Map,l=B(r);function u(e,t,n,r,c,l,u,d,f=.74){let p=d===K||d===W||d===16774111;p&&!s.has(d)&&s.set(d,z(d));let m=p?s.get(d):new a({color:d,roughness:f}),h=j(e,Math.max(c,l,u)>.51?i:o,m,t,n,r);return h.scale.set(c,l,u),h}u(t,0,1.9,-1,2.52,2.96,2.74,K),u(t,0,1.4,.56,1.95,2.4,1.39,W),u(t,0,3.38,-.16,2.21,.53,2.4,11866680),u(t,0,1.96,2.05,.38,.38,.38,J,.17),u(t,0,1.89,2.42,.066,.077,.034,G);let f=U(t,-1.7,.3,-1.4);P(f,[M(),M(-2,.4,0),M(-3.55,2,.4),M(-4.3,4,0),M(-5.3,4.32,.5)],.53,K),P(f,[M(-5.3,4.32,.5),M(-5.82,4,.67),M(-6.07,3.5,.74)],.54,W),u(f,-6.07,3.5,.74,.54,.54,.54,W),u(r,0,0,0,3.32,2.58,2.29,K),u(r,0,-.85,.56,3.17,1.68,1.87,W),u(r,0,-.13,1.44,.76,1.35,.93,W);let p=[];for(let e of[-1,1]){let i=U(r,2.12*e,1.86,.04);i.rotation.z=-e*.32;let s=new d;s.moveTo(-1.27,-.8),s.quadraticCurveTo(-1.4,.7,-.19,1.82),s.quadraticCurveTo(0,2,.19,1.82),s.quadraticCurveTo(1.4,.7,1.27,-.8),s.closePath();for(let e=0;e<2;e++){let t=j(i,new n(s,{depth:e?.09:1,bevelSegments:4,bevelSize:e?.06:.17,bevelThickness:.14}),new a({color:e?q:K}),0,-.1,e?.64:-.53);e&&t.scale.setScalar(.71)}for(let t=0;t<2;t++)u(r,(.42+t*.66)*e,1.75-t*.16,1.47,.21,.56,.115,5460075).rotation.set(-.81,.17*e,e*.18);let l=U(r,1.34*e,.02,2.03);l.rotation.y=.27*e,p.push(l),u(l,0,0,0,.62,.71,.24,2167592,.13),u(l,0,.01,.057,.56,.64,.22,12154672,.29),u(l,0,.055,.107,.493,.57,.204,1051423,.14);let f=j(l,new y(.538,.015,6,44),new c({color:16762484}),0,.014,.139);f.scale.y=1.13;for(let[e,t,n]of[[-.19,.29,.14],[.24,-.21,.07],[-.335,.118,.043]])j(l,o,new c({color:16774095}),e,t,.3).scale.setScalar(n);u(r,1.97*e,-.69,1.96,.42,.18,.13,q).rotation.y=.52*e,u(r,.46*e,-.86,2.21,.78,.62,.43,16774111),P(r,[M(0,-.81,2.64),M(.29*e,-1.09,2.67),M(.56*e,-1.04,2.66)],.044,G);for(let t=-1;t<=1;t++)P(r,[M(1.74*e,-1+t*.17,2.14),M(2.84*e,-1+t*.31,2.48),M(3.84*e,-1.18+t*.58,2.52)],.021,W,!0);e<0&&u(t,-1.41,.59,2.25,1.08,.76,1.35,W)}u(r,0,-.7,2.68,.29,.2,.17,8926280);let m=U(t,1.4,1.6,.8);u(m,1.25,0,.4,1.93,.84,.9,K),u(m,2.91,0,.6,1.13,1.01,1.06,W),u(m,3.01,-.19,1.56,.52,.39,.12,q);for(let e=-1;e<2;e++)u(m,3.02+.48*e,.47-.12*e*e,1.47,.19,.2,.13,q);return(e,n)=>{l(n);let i=D(e,5.2,9.5),a=D(e,8.35,11.1),o=D(e,10.9,11.63),s=D(e,11.63,13.43),c=D(e,13,20);t.visible=i>.005;let u=D(e,27.7,36.3);t.scale.setScalar(2.45-.67*c-.33*u),t.position.set(-37+17*i+1.05*(o-s)+8.4*c+1.15*u,-4.95+(.68-.49*u)*F(e*.71)-12*(1-i)+1.2*c+5.54*u,-21+5*c+.9*u),t.rotation.set(.02,.24+.12*F(e),-.036+.053*F(e*.87));let d=o-s;m.position.set(1.4+.68*d,1.6+.94*d,.8+.32*d),m.scale.x=1+.38*d,m.rotation.set(0,-.27,.11-.38*a+.83*o-.33*s+.33*c*F(e*2)),r.position.y=4.83+.14*F(e*2.7)+.62*F(D(e,11.88,14.5)*O),r.rotation.set(.14+.08*A(e*1.35)+.12*u,.22+.12*A(e*.76),-.12+.14*F(e*.82)),f.rotation.z=-.26+.26*F(e*1.64);for(let t of p)t.scale.y=.043+.957*D(Math.abs(F(e*.83+.9)),.01,.12)}}function X(t){let n=U(t,0,1,-6),r=k(n,64),i=U(n,0,3.32,0),o=k(i),s=[];for(let e=0;e<3;e++){let t=3.1-e*.81,i=e*.86;r.rod(M(0,i,0),M(0,i+.87,0),t,[3417443,8405895,16749437][e]),r.rod(M(0,i+.04,0),M(0,i+.1,0),t+.04,J,!0),j(n,new y(t,.037,5,88),new c({color:16759124}),0,i+.16,0).rotation.x=O/2;let o=new l(t+.055,t+.043,.22,120,4,!0),s=o.attributes.position;for(let t=0;t<s.count;t++){let n=Math.atan2(s.getZ(t),s.getX(t)),r=(.5+.5*A(n*(18-e*4)))**2*(.14+.09*A(n*3.1));s.setY(t,s.getY(t)-r*(1-o.attributes.uv.getY(t)))}o.computeVertexNormals(),j(n,o,new a({color:e===1?16759492:16773078,roughness:.31}),0,i+.77);let u=48-e*12;for(let e=0;e<u;e++){let n=I*e/u;r.orb(t*A(n),i+.79,t*F(n),.218,W,!1,1,1+.47*F(n*6)),e%2==0&&r.orb(t*A(n),i+.38,t*F(n),.079,J,!0),e%3==0&&r.orb((t-.21)*A(n),i+1.04,(t-.21)*F(n),.156,13637691,!1,1,1.27)}}for(let e=0;e<19;e++){let t=I*e/(e<12?12:7),n=e<12?1.12:.59,i=n*A(t),a=n*F(t),c=e<12?0:.32;r.rod(M(i,2.52,a),M(i,3.28+c,a),.055,e%2?J:W);for(let t=0;t<4;t++)r.rod(M(i,2.7+t*.14,a),M(i,2.74+t*.14,a),.056,e%2?11867713:16221561);r.rod(M(i,3.28+c,a),M(i,3.39+c,a),.017,G),o.orb(i,.19+c,a,.079,16772502,!0,1,2.22),s.push([i,.19+c,a,1.49,16740379])}r.end(),o.end(),N(i,s);let u=new e(16751154,8,7);n.add(u),u.position.set(0,3.7,0);let d=U(n);for(let e of[3.3,3.6,4.85])j(d,new y(e,.024,6,128),new c({color:16765077}),0,-.1,0).rotation.x=O/2;let f=Array.from({length:530},(e,t)=>{let n=t*9.41,r=3.6+.84*F(t*12.248);return[A(n)*r,.54*F(t*87.381),F(n)*r,.2+.2*A(t*63.1),t%2?16749400:16768407]});return N(d,f),e=>{let r=D(e,15.7,19.24);n.visible=r>.001,n.scale.setScalar(r*(1.21+.15*F(O*r))),n.position.set(0,1.1+.19*F(e*1.56),-18+12*r),n.rotation.y=e*.27+3*r,d.rotation.set(.18*A(e),e,.23*F(e));let a=(1-(t.userData.blown||0))*D(e,17.4,19.08);i.visible=a>.015,i.scale.y=a*(1+.11*F(16*e)),u.intensity=a*(7+1.5*F(16*e))}}function Z(e){let t=E(992),n=[16757825,16728206,6937343,16772542,13597439],r=[],i=[];for(let e=0;e<6;e++){let a=(e%2?1:-1)*(8+20*t()),o=10+13*t(),s=-26-24*t();for(let c=0;c<136;c++){let c=t()*I,l=t()*2-1,u=Math.sqrt(1-l*l),d=9+t()*5;for(let t=0;t<5;t++)r.push([e*.72,a,o,s,d*u*A(c),d*l,d*u*F(c),t*.039]),i.push([a,o,s,t?.57:1.55,n[e%5]])}}let a=N(e,i),o=a.geometry.attributes;a.frustumCulled=!1;let l=new g(new s(.105,.21),new c({side:2}),480),u=new x,d=Array.from({length:480},(e,r)=>(l.setColorAt(r,new m(n[r%n.length])),[t()*I,t()*8,6+8*t(),t()*5]));return l.frustumCulled=!1,e.add(l),e=>{if(a.visible=e>17,l.visible=e>17,!(e<17)){for(let t=0;t<r.length;t++){let[n,i,a,s,c,l,u,d]=r[t],f=(e-17-n)%4.32-d;if(f<0||f>2.65){o.size.setX(t,0);continue}let p=(1-Math.exp(-f*1.3))*.77;o.position.setXYZ(t,i+c*p,a+l*p-f*f*1.92,s+u*p),o.size.setX(t,(d?.72:1.88)*(1-D(f,.53,2.65)))}o.size.needsUpdate=o.position.needsUpdate=!0;for(let t=0;t<d.length;t++){let[n,r,i,a]=d[t],o=(e-17-a*.11)%5.1,s=r*(1-Math.exp(-o));u.position.set(s*A(n)+.34*F(e*4+a),3+o*(i-3.31*o),-5+s*F(n)),u.rotation.set(n+o*5,o*4,a+e),u.scale.setScalar(o<0||u.position.y<.2?0:1),u.updateMatrix(),l.setMatrixAt(t,u.matrix)}l.instanceMatrix.needsUpdate=!0}}}function Q(){let e=new b,t=R(e),n=Y(e),i=X(e),a=Z(e),o=H(e),s=new u(16768957,2.45);s.position.set(6,12,8);let c=new u(16742061,3.21);return c.position.set(-8,2,-11),e.add(s,c,new r(14608127,11900133,1.94)),{scene:e,spawn:(e,t)=>t.set(0,0,10),focus:(e,t)=>t.set(0,3.98,-6),ground:(e,t)=>t.set(T.clamp(t.x,-5.05,5.05),0,T.clamp(t.z,4.5,13.4)),ride(e,t){return e>=20?!1:(t.set(0,-15*(1-D(e,14,20)),10),!0)},takeover:e=>e<20.5||e>31.8,update(e){let r=e.t;t(r),n(r,e.low),i(r),a(r),o(e)},director({t:e,aspect:t},n){let r=D(e,0,6),i=D(e,5.5,10),a=D(e,12,19),o=D(e,29.3,39.7),s=D(e,20,33);n.position.set(-4+4*r-4*i+7*a-5.8*s+3*o,5.5+3*F(r*O)+1.4*i-2.67*a+3.6*o,10+6*r+2*i-10*a-1.4*F(s*O)+12*o),n.lookAt(12*(1-r)-7*i+6*a-1.72*D(e,20,27)*(1-o),6.8-.35*i-2.6*a+3.45*o,7-25*r+12*a),n.rotateZ(.44*(1-r)-.09*F(a*O)),n.fov=71-19*r-2*i+9*F(a*O)-3*s+9*o+Math.max(0,1.55-t)*16}}}export{Q as buildLanterns};