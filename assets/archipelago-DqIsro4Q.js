import{A as e,C as t,D as n,E as r,H as i,J as a,K as o,O as s,Q as c,R as l,T as u,V as d,W as f,X as p,_ as m,at as h,b as g,ct as _,d as v,ft as y,g as b,gt as x,h as S,it as ee,l as C,mt as w,ot as T,q as E,st as D,u as te,y as ne}from"./three-BLIZdSwk.js";import{c as re,d as O,g as k,h as A,l as j,m as M,n as ie,o as N,p as P,s as F,t as ae,u as I,v as L,y as R}from"./index-C4TRzySd.js";function oe(e){let t=Array.from({length:5},(t,n)=>{let r=new u;e.add(r);let i=j(r),a=1320007,o=14743807;i.orb(.5,0,0,1.3,a,!1,2.7,.89),i.orb(.93,-.42,0,1.14,o,!1,2.55,.69),i.rod(F(-4.4,.15,0),F(-1.3,0,0),.26,a,!1,1.13),i.rod(F(-.67,.24,0),F(-1.54,2.76,0),.67,a,!1,.063);for(let e of[-1,1])i.orb(1.86,.24,e*1.14,.171,o,!1,3,1.6),i.orb(2.68,.17,e*.97,.081,8977151,!0),i.rod(F(.71,-.24,e),F(-.52,-.96,e*2.71),.58,a,!1,.12),i.rod(F(-4.22,.15,0),F(-5.3,.24,e*1.74),.39,a,!1,.05);return i.end(),r.scale.setScalar(n?.97+n*.21:2.43),r});return e=>{t.forEach((t,n)=>{let r=(e-4.9-n*1.04)/5.28,i=-49+89*r,a=35-3*n;t.position.set(i,-24+a*k(r*N),-24-9*n),t.rotation.z=Math.atan2(N*a*I(r*N),89),t.visible=r>-.11&&r<1.12})}}function se(t){let n=new e(new E,new f({metalness:.43,roughness:.27,emissive:2168137}),96),r=[],i=new o;for(let e=0;e<96;e++){let t=e<48?4914643:16733924;n.setColorAt(e,new S(e%4?t:16772530)),r.push([0,0,0,e%48==0?18:6,t])}let a=O(t,r);return a.frustumCulled=n.frustumCulled=!1,t.add(n),e=>{if(n.visible=a.visible=e>56.5&&e<69.6,n.visible){for(let t=0;t<96;t++){let r=t%48,o=(e-57)*1.25-r*.094+(t<48?0:N),s=-102+21*(e-56.5)-r*2.04,c=20+3*k(r*.1+e),l=(1-r/52)*(r?2:3)*L(e,56.5,58)*(1-L(e,67.1,69.6));i.position.set(c*I(o),c*.74*k(o)+5,s),i.rotation.set(.63*I(o),-.92*k(o),o),i.scale.set(l,l*.91,l*1.62),i.updateMatrix(),n.setMatrixAt(t,i.matrix),a.geometry.attributes.position.setXYZ(t,i.position.x,i.position.y,s+.36),a.geometry.attributes.size.setX(t,l*(r===0?7:4))}n.instanceMatrix.needsUpdate=a.geometry.attributes.position.needsUpdate=a.geometry.attributes.size.needsUpdate=!0}}}function ce(e){let t=new u;e.add(t);let n=A(675),r=j(t);for(let e of[-1,1]){r.rod(F(0,13*e,0),F(0,14.4*e,0),9.2,11029277),r.rod(F(0,12.7*e,0),F(0,13.2*e,0),9.35,16765548,!0);let n=M(t,new m(8,.63,12.7,40,1,!0),new i({color:16758348,wireframe:!0,transparent:!0,opacity:.26,depthWrite:!1}),0,6.35*e);n.rotation.z=e===1?0:N}for(let e=0;e<4;e++){let t=8.5*I(R*e/4+.68),n=8.5*k(R*e/4+.68);r.rod(F(t,-13,n),F(t,13,n),.4,14850625)}r.end();let a=O(t,Array.from({length:950},()=>[n(),n(),n(),n()*.7+.4,16768628]));a.frustumCulled=!1;let o=a.geometry.attributes.position;return e=>{let n=L(e,7.3,9.26);t.position.set(13-8*n,15+2*k(e*.71),-117+e*7),t.rotation.set(.17,.3*e,N*n);for(let t=0;t<o.count;t++){let n=12.4-24.8*((t*.618+e*.26+5)%1),r=(.17+Math.max(0,Math.abs(n)-1)*.52)*(t*.793%1);o.setXYZ(t,r*I(t*17),n,r*k(t*17))}o.needsUpdate=!0}}var z=1051687,B=16774352,V=16767801,H=15739495,U=1306354;function le(e=!1){return new h({defines:e?{CITY:1}:{},vertexShader:`
  varying vec3 local,scale,N,col;
  varying float dist;
  void main(){
    scale=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
    local=position*scale;
    col=instanceColor;
    N=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
    vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
    dist=length(p.xyz);gl_Position=projectionMatrix*p;
  }`,fragmentShader:`
  varying vec3 local,scale,N,col;
  varying float dist;
  float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
  void main(){
    vec3 e=scale*.5-abs(local);
    float edge=max(min(e.x,e.y),max(min(e.z,e.y),min(e.x,e.z)));
    float k=dot(N,vec3(-.32,.82,.46));
    float tone=k>.25?1.24:k>-.16?.74:.33;
    vec3 c=col*tone;
    #ifdef CITY
     float stroke=min(.23,.044+dist*.0012);
     if(min(scale.x,scale.z)>6.&&scale.y>10.&&abs(N.y)<.3){
       vec2 p=vec2(dot(local.xz,vec2(1.)),local.y);
       vec2 cell=p/vec2(2.44,2.88);
       vec2 q=abs(fract(cell)-.5);
       float panes=step(q.x,.361)*step(q.y,.339);
       float h=hash(floor(cell)+scale.xy);
       float glass=smoothstep(.22,.91,h);
       float bands=step(.73,hash(vec2(floor(cell.y),scale.y)));
       vec3 sky=mix(vec3(.015,.056,.23),vec3(.02,.88,1.),glass);
       sky=mix(sky,vec3(1.,.51,.144),step(.79,h)+bands*step(h,.39));
       sky+=vec3(.19,.14,.33)*step(.82,fract(.047*p.x+.092*p.y));
       c=mix(c,sky*mix(.24,1.,step(.29,h)),panes*.88);
       c*=.81+.19*step(fract(cell.y),.79);
       c+=vec3(.31,.038,.16)*smoothstep(.0,.51,local.y/scale.y);
     }
     if(scale.y<.8&&min(scale.x,scale.z)>38.)c=col;
     c=mix(vec3(.005,.002,.023),c,smoothstep(.01,stroke,edge));
     float fog=smoothstep(56.,349.,dist);
     c=mix(c,vec3(.92,.33,.41),fog*.91);
    #else
     c+=vec3(.08,.013,.064)*step(k,-.03);
     float stroke=min(.067,.016+.001*dist);
     c=mix(vec3(.004,.002,.018),c,smoothstep(.0,stroke,edge));
    #endif
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
  }`})}function ue(t,n){let r=[],i=new o;function a(e,t,n,a,o,s,c,l=0,u=0){i.position.set(e,t,n),i.rotation.set(0,u,l,`YXZ`),i.scale.set(a,o,s),i.updateMatrix(),r.push([i.matrix.clone(),c])}function s(){let i=new e(new C,n,r.length);return r.forEach(([e,t],n)=>{i.setMatrixAt(n,e),i.setColorAt(n,new S(t))}),t.add(i),i}return{box:a,end:s}}function de(e){let t=le(!0),n=A(1457),r=[3154790,2505589,7153524,4671912,1978984,1660811],a=[U,H,V,14893311,B],o=Array.from({length:10},(i,o)=>{let s=new u;e.add(s);let{box:c,end:l}=ue(s,t);c(0,-38,0,85,1,47.98,2104388);for(let e of[-1,1]){for(let t=0;t<4;t++){c(e*(3+6*t),-37.43,0,.26,.08,47.82,7958422);for(let n=0;n<4;n++)c(e*(6+t*6),-37.4,n*12-18,.33,.09,4,16767919)}c(e*31,-35.61,0,9,3.8,47.98,6771347),c(e*31,-33.5,0,7,.55,47.98,z);for(let t of[-1,1])c(e*31+t*2.7,-33.11,0,.39,.39,47.98,V);for(let t=0;t<3;t++){let n=t*14-17,r=a[(t+o)%a.length];c(8*e,-36.4,n,3.7,1.8,7.2,r),c(8*e,-35.26,n,3.4,.8,4,z);for(let t of[-1,1])c(8*e+t,-36.19,n+3.67,.88,.55,.18,B)}for(let i=0;i<3;i++){let l=e*(56+i*33+n()*2),d=(n()-.5)*4,f=(i===0?37:80)+n()*63+i*7,p=22+n()*8,m=30+n()*5,h=r[(o+i+(e===1?2:0))%6],g=a[(o+i+ +(e===1))%5];if(c(l,(f-40)*.5,d,p,f+40,m,h),c(l,f,d,p+.96,1.13,m+1,z),c(l,f+.78,d,p+.87,.48,m+.9,g),c(l,f+4.4,d,p*.73,6.8,m*.76,5056620),c(l,f+8.1,d,p*.76,.43,m*.79,V),c(l,f+10.2,d,7,4.1,10,z),c(l,f+19,d,.44,18,.44,3543877),c(l,f+28,d,.83,1.2,.83,H),!(i>0)){for(let e of[-1,1])c(l+e*p*.47,f*.5-20,d+m*.502,1.53,f+40,.82,z),c(l+e*p*.47,f*.5-20,d+m*.502+.43,.49,f+40,.22,g);for(let e=0;e<4;e++)c(l,f-2.6-e*13,d,p+.73,1.41,m+.72,4662375);for(let t=-1;t<=1;t++)c(l-e*(p*.5+.27),6,d+t*11,.66,Math.min(67,f*1.35),.94,g);if(o===2&&e===-1||o===5&&e===1||o===8&&e===-1){let n=new u;n.position.set(e*40,24,0),n.rotation.y=-e*N/2,s.add(n);let r=ue(n,t);r.box(0,0,0,38,10,.95,z);for(let e of[-1,1])r.box(0,4.98*e,.49,38,.33,.42,g),r.box(18.83*e,0,.49,.35,10,.42,g);for(let e of[-1,1])r.box(0,e*3.6,-2.36,26,.36,4,z);r.end(),P(n,`ОТСО-СИТИ`,36,7.7,0,.4,.59,`#fff484`,`#231541`)}else{c(l,17,d+m*.5+.52,11.8,26.7,.8,z),c(l,17,d+m*.5+1,11,26,.42,g),c(l,17,d+m*.5+1.35,6.6,6.6,.24,z,.785),c(l,17,d+m*.5+1.51,3.7,3.7,.19,B,.785);for(let e of[-1,1])for(let t=0;t<3;t++)c(l,17+(7+t*1.72)*e,d+m*.5+1.44,7-t*1.65,.62,.27,z)}}}}return l(),s}),s=ue(e,t);s.box(0,-39.55,-321,89,2.4,219,13587846);for(let e=0;e<34;e++){let t=10+23*n();Math.abs(e-16.5)<6.5||s.box((e-16.5)*6.7,t*.5-40,-392-n()*17,7.8,t,16,5581430)}s.end();let c=new T;c.moveTo(-92,-52);for(let e=-16;e<=16;e++)c.lineTo(e*5.7,-9+k(e*.67)*5+n()*4);return c.lineTo(92,-52),c.closePath(),M(e,new D(c),new i({color:15895966}),0,0,-410),(e,t)=>{for(let n=0;n<o.length;n++){let r=-78-n*48+e*20,i=r-480*Math.floor((r+355)/480);o[n].position.z=i,o[n].visible=i>(t?-243:-340)&&i<106}}}var W=[6.05,9.74,13.66];function fe(e){let t=0;for(let n=1;n<W.length;n++)Math.abs(e-W[n])<Math.abs(e-W[t])&&(t=n);return t}function pe(t,n,r,i){let a=n>0,s=a?1343231:16722480,c=a?U:V,l=a?3222665:10293571,d=new u;t.add(d);let f=new u,m=[];function _(e,t,n,r){let i=new o;return i.position.set(t,n,r),e.add(i),i}function v(e,t,n,r,i,a,o,s,c=0){let l=_(e,t,n,r);l.scale.set(i,a,o),l.rotation.z=c,m.push({joint:l,color:s})}v(f,0,0,0,2.38,3,1.52,l),v(f,0,.68,0,2.99,1.9,1.82,s),v(f,0,1.6,0,2.7,.48,1.77,c),v(f,0,-1.31,0,2.41,.7,1.48,z),v(f,0,-.92,0,2.48,.39,1.58,c),v(f,0,-.94,.83,.68,.58,.22,B),v(f,0,.52,1,1.25,1.25,.25,z,N/4),v(f,0,.52,1.16,.93,.93,.13,c,N/4),v(f,0,.52,1.27,.23,.64,.15,B,a?-.62:.3);let y=_(f,0,1.84,.12);v(y,0,1.33,0,2.43,2.42,2.25,s),v(y,0,1.37,1.13,2.49,.96,.31,z),v(y,0,.44,1.14,1.46,.56,.14,l),v(y,0,2.29,1.11,.48,.48,.23,c,N/4);for(let e of[-1,1])if(v(f,e*1.03,1.04,.95,1.25,.35,.21,B,e*.43),v(f,e*.88,-.44,.75,.49,.5,.16,s),v(y,e*.58,1.37,1.33,.84,.39,.18,c,.28*e),v(y,e*.62,1.39,1.44,.51,.23,.08,B,.28*e),v(y,e*1.27,1.22,0,.41,1.13,1.38,l),v(y,e*1.49,1.32,.08,.23,.76,.76,c,N/4),a)v(y,e*1.39,2.6,-.42,.49,2.52,.83,c,-.27*e),v(y,e*1.52,2.37,-.83,.52,2,.56,B,-.27*e);else for(let t=0;t<3;t++){let n=(t+.5)*.49;v(y,e*k(n)*2.12,1.4+I(n)*2.12,-.45,.63,1.84,.61,t%2?s:c,-n*e)}let b=[-1,1].map(e=>{let t=_(f,e*1.67,1.14,0),n=_(t,0,-1.73,0);v(t,0,-.68,0,1.04,2,1.25,z),v(t,0,-.04,0,1.35,1.12,1.71,s),v(t,0,.33,0,1.46,.28,1.76,c),v(n,0,-.7,0,1.31,1.7,1.54,s);for(let e=0;e<2;e++)v(n,0,-.34-e*.36,0,1.4,.21,1.6,e?c:B);v(n,0,-1.73,0,1.49,1.09,1.53,c);for(let e=0;e<3;e++)v(n,e*.45-.45,-1.95,.74,.38,.54,.24,B);v(n,-e*.7,-1.53,.39,.36,.78,.79,l);let r=_(f,e*.68,-1.42,0),i=_(r,0,-1.95,0);return v(r,0,-.89,0,1.15,2.1,1.36,z),v(r,e*.57,-.8,0,.18,1.57,.79,s),v(i,0,-1.04,0,1.16,2.47,1.28,l),v(i,0,-.28,.38,1.28,.97,1.12,s),v(i,0,-1.77,0,1.25,.44,1.38,c),v(i,0,-2.31,.27,1.29,.89,1.98,s),v(i,0,-2.74,.27,1.31,.22,2.02,z),{arm:t,elbow:n,thigh:r,knee:i,s:e}}),x=new e(new C,r,m.length);m.forEach(({color:e},t)=>x.setColorAt(t,new S(e))),x.frustumCulled=!1,x.instanceMatrix.setUsage(g),d.add(x);let ee=M(d,new p(1,1,16,24),new h({side:2,uniforms:{time:i,tint:{value:new S(s)},trim:{value:new S(c)}},vertexShader:`varying vec2 p;uniform float time;
   void main(){
    p=uv;float k=uv.y;float a=uv.x*2.-1.;
    float wave=sin(k*7.7-time*7.+a*.9);
    vec3 v=vec3(.69+10.7*k+k*k*1.23*cos(a*9.425),.95-2.85*k+(1.33+1.92*k)*a+k*wave*1.27,-1.03-k*2.+.45*k*sin(a*8.+time*3.));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
   }`,fragmentShader:`varying vec2 p;uniform vec3 tint,trim;uniform float time;
   void main(){
     float d=min(p.x,1.-p.x),a=sin(p.y*8.-time*7.+p.x);
     vec3 c=tint*(a>0.?1.12:.45);
     if(d<.106||p.y>.91)c=trim;
     if(d<.03||p.y>.98)c=vec3(.01,.0,.024);
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
   }`}));return ee.frustumCulled=!1,d.scale.x=n,e=>{let t=fe(e),r=e-W[t],i=L(e,.7,4.52),a=L(e,15.2,17.92),o=(t===2?0:1)*L(r,-1.08,-.075)*(1-L(r,.1,.79)),s=L(r,.05,.79)*(1-L(r,.79,1.75)),c=L(r,-1.42,-.75)*(1-L(r,-.75,-.24)),l=16+1.8*k(e*1.69),u=(13.25+1.97*k(e*2.15+n)+2.82*s+4.4*c)*(1-o)+6.33*o;d.position.set(n*u,l+(1-o)*n*(4.4*I(e*2.2)+2*s)+a*90+91*(1-i),-38+(1-o)*n*5*I(e*2.11)-75*(1-i)-42*a);let p=L(e,6.6,9.5),h=L(e,8.85,9.6)*(1-L(e,9.82,10.64)),g=L(e,10.85,12.4)*(1-L(e,13.68,14.4)),_=L(e,13.64,15.92);d.position.y+=n*8.6*k(p*N)-n*7*k(_*N),d.position.z+=n*12*k(p*R)+_*11,d.position.x+=n*(_*16-3*g),d.rotation.z=n*((n<0?R:-.47)*p+(n>0?.47*L(e,9.8,11.3):0)+_*R),d.visible=i>.06&&a<.98,f.rotation.z=.69+.16*k(e*3)*(1-o)-.91*s-.41*c,f.rotation.z-=h*(n<0?1.52:1.04)+g*.49,f.rotation.y=-.23+.14*k(e*2),y.rotation.y=-.39-.22*c,y.rotation.z=-f.rotation.z*.51;for(let{arm:t,elbow:r,thigh:i,knee:a,s}of b){let l=s===-1;t.rotation.z=l?-1.26-.16*k(e*4)-1.04*o+.75*c:.92+.48*k(e*3)+.21*o,r.rotation.z=l?(-1.28+.32*k(e*3))*(1-o):-.87-.5*k(e*3.1),t.rotation.x=l?-.34*(1-o):-.32,i.rotation.z=l?-.63+.42*I(e*3)-.35*o:.42+.37*k(e*3.3),i.rotation.x=l?-.72:.12,a.rotation.z=.65+.35*k(e*2+s),a.rotation.x=.64;let u=h*Number(n<0&&l);i.rotation.z+=(-.72-i.rotation.z)*u,i.rotation.x*=1-u,a.rotation.z*=1-u,a.rotation.x*=1-u;let d=g+(n>0?h:0);t.rotation.z+=(-1.78-t.rotation.z)*d,r.rotation.z+=(-.22-r.rotation.z)*d,t.rotation.x+=(-s*.36-t.rotation.x)*d}f.updateMatrixWorld(!0);for(let e=0;e<m.length;e++)x.setMatrixAt(e,m[e].joint.matrixWorld);x.instanceMatrix.needsUpdate=!0}}function me(t){let r=[`БАМ!`,`ДЗЫНЬ!`,`БАБАХ!`],a=M(t,new n(1,1),new i({color:U,wireframe:!0}),2,15,-38),s=[-1,1].map(e=>{let r=M(t,new n(1,1),new i({color:e>0?V:U})),a=M(r,new n(1.38,1),new i({color:B,wireframe:!0})),o=M(t,new m(.34,1,1,7),new i({color:e>0?H:U}));return t=>{let n=L(t,11,12.8)*(1-L(t,13.66,14.08)),i=L(t,12.77,13.66);r.visible=o.visible=n>.005,r.position.set(e*(8.1-7.7*i),16+1.8*k(t*1.69)+e*(1-i)*3*k(t*3),-37),r.scale.setScalar(n*(2.5+.23*k(t*23))),a.rotation.set(t*3,t*2,t),o.position.copy(r.position),o.position.x+=e*i*5,o.rotation.z=e*N/2,o.scale.set(n,10*i,n)}}),c=new u;t.add(c);let l=r.map((e,t)=>{let n=new u;c.add(n);for(let[t,r,i]of[[11.1,.18,`#160d31`],[10.5,.21,`#fff688`]]){let a=P(n,e,t,5.21,0,0,r,i);a.material.transparent=!1,a.material.alphaTest=.42,a.material.depthWrite=!0}return n.rotation.z=t===1?-.13:.18,n}),d=A(9927);function f(e,t,n){let r=new T;for(let e=0;e<40;e++){let n=R*e/40,i=t*(e%2?.54:.89+.19*k(81*e)),a=I(n)*i*1.3,o=k(n)*i*.82;e?r.lineTo(a,o):r.moveTo(a,o)}return r.closePath(),M(c,new D(r),new i({color:e}),0,0,n)}f(z,10,-.3),f(V,9.3,-.25),f(H,7.77,-.2),f(z,6.2,-.12);let g=M(t,new p(90,53),new h({transparent:!0,depthWrite:!1,uniforms:{life:{value:0}},vertexShader:`varying vec2 p;
    void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform float life;
    float hash(float f){return fract(sin(f*87.5)*4322.);}
    void main(){
      float r=length(p);
      float a=atan(p.y,p.x)*23.;
      float seed=hash(floor(a));
      float spike=abs(fract(a)-.5);
      float k=1.-smoothstep(.016,.22,spike);
      float age=life*.85;
      float ray=k*smoothstep(7.+seed*21.+age*13.,10.+seed*21.+age*13.,r);
      float streak=abs(r-(age*26.+3.));
      float rim=1.-smoothstep(.15,.43,streak);
      float glow=exp(-r*.125);
      vec3 c=mix(vec3(.016,.004,.033),vec3(1.,.86,.24),step(.34,seed));
      c=mix(c,vec3(.75,1.,1.),rim);
      float alpha=(max(ray,rim)+glow*.42)*(1.-smoothstep(.25,1.,life));
      gl_FragColor=vec4(c,alpha);
      #include <colorspace_fragment>
    }`})),_=new e(new C,new i,65);_.frustumCulled=!1,t.add(_);let v=new o,y=Array.from({length:65},(e,t)=>(_.setColorAt(t,new S([B,V,U,H,z][t%5])),[R*d(),d()*9+13,d()*8+2,d()*2+.43]));return(e,t,n)=>{let r=L(e,8.27,9.43)*(1-L(e,9.74,10.63));a.visible=r>0,a.rotation.x=e*3,a.scale.set(2*r,7*r,7*r);for(let t of s)t(e);let i=fe(e),o=e-W[i],u=Math.max(0,o),d=16+1.8*k(W[i]*1.69),f=o>-.1&&o<1.17;if(c.visible=o>-.005&&o<.88,_.visible=o>0&&f,g.visible=f,f){c.position.set(0,d+.65+u*5,-34+u*3),c.scale.setScalar((.08+.75*L(o,0,.117)-.16*L(o,.117,.37)+.067*t)*(1-L(o,.55,.88))),c.rotation.z=.1*k(u*12)*Math.exp(-u*3),l.forEach((e,t)=>{e.visible=t===i}),g.position.set(0,d,-45),g.material.uniforms.life.value=u,_.count=n?38:65;for(let e=0;e<_.count;e++){let[t,n,r,i]=y[e],a=2+n*(1-Math.exp(-u*3));v.position.set(a*I(t),d+a*k(t)-u*u*6,-37+r*u),v.rotation.set(0,.35*k(u*5+t),t+u*.63);let o=1-L(u,.35,1.1);v.scale.set(o*i,o*.34,o*.19),v.updateMatrix(),_.setMatrixAt(e,v.matrix)}_.instanceMatrix.needsUpdate=!0}}}function he(e){let t={value:0},n=de(e),r=le(),i=pe(e,-1,r,t),a=pe(e,1,r,t),o=me(e);return(e,r,s)=>{t.value=e,n(e,s),i(e),a(e),o(e,r,s)}}function ge(e,t){let n={tm:{value:0},kind:{value:t}},r=M(e,new _(540,24,16),new h({uniforms:n,side:1,depthWrite:!1,vertexShader:`varying vec3 D;void main(){D=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`,fragmentShader:`uniform float tm,kind;varying vec3 D;
  float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
  float fb(vec2 p){return n(p)*.51+n(p*2.15)*.27+n(p*4.8)*.16+n(p*9.5)*.06;}
  void main(){
   vec3 d=normalize(D);float h=d.y,t=tm;
   vec2 p=d.xz/max(.055,h+.12);p.x+=.1*t;
   float a=fb(p),b=fb(p*2.2+a);
   vec3 c;
   if(kind<1.5){
     c=mix(vec3(1.,.34,.13),vec3(.007,.46,1.),smoothstep(-.25,.78,h));
     c=mix(c,vec3(1.,.86,.51),.7*step(.62,b));
     float l=distance(d,normalize(vec3(.4,.55,-1.)));
     c+=vec3(.97,.64,.18)*(step(l,.18)+.21*exp(-l*3.));
   }else if(kind<3.){
     float l=distance(d,normalize(vec3(-.43,.22,-1.)));
     c=mix(vec3(.24,.38,.53),vec3(.002,.007,.035),smoothstep(.0,.54,abs(h)));
     c+=vec3(.47,.67,.91)*exp(-4.3*l)+vec3(1.7,1.85,2.)*(1.-smoothstep(.092,.095,l));
     float phi=atan(d.x,-d.z);
     float k=abs(h-.47-.106*sin(5.*phi+.28*t)-.066*sin(9.*phi+t*.33)-.13*fb(vec2(12.*phi,t*.33)));
     c+=mix(vec3(.04,.77,.53),vec3(.24,.09,.65),smoothstep(0.,.26,k))*exp(-7.3*k)*(.45+.55*n(vec2(243.*phi+t,1.)));
     c=mix(c,vec3(.22,.32,.49)*b,smoothstep(.43,.75,b)*.77);
     c+=vec3(.72,.91,1.)*pow(hash(floor(d.xy*475.+d.z*33.)),520.)*smoothstep(.11,.52,h);
   }else{
     float l=distance(d,normalize(vec3(.14,.28,-1.)));
     c=mix(vec3(.84,.24,.055),vec3(.026,.004,.046),smoothstep(.0,.73,abs(h)));
     c+=vec3(1.,.42,.09)*exp(-2.8*l)*1.5;
     c*=.46+.78*a+.34*b;
     c+=vec3(.82,.43,.09)*pow(hash(floor(d.xy*221.+d.z*42.)),169.);
   }
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`}));return r.frustumCulled=!1,r.renderOrder=8,e=>{n.tm.value=e}}function _e(t){let r=ge(t,2),i=A(853),a={tm:{value:0}},s=M(t,new p(720,700,160,144),new h({uniforms:a,vertexShader:`varying vec3 P;uniform float tm;
  void main(){P=(modelMatrix*vec4(position,1.)).xyz;
   float x=P.x,z=P.z-tm*16.;
   P.y+=sin(.17*z+.052*x)*1.23+.46*sin(.36*z-.19*x+tm)+1.4*cos(.09*z+.12*x-tm);
   gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:`varying vec3 P;uniform float tm;
   void main(){
    vec3 d=normalize(P-cameraPosition);vec2 p=P.xz-vec2(0.,tm*16.);
    float k=.53*sin(p.y*.38+sin(p.x*.22))+.21*sin(p.y*1.67-p.x*.27+tm)+.2*sin(4.5*p.y+p.x*.72);
    vec3 n=normalize(cross(dFdx(P),dFdy(P))+vec3(0.,.00005,0.));n=normalize(n+vec3(.083*k,0.,.11*k));
    vec3 r=reflect(d,n);
    float l=dot(r,normalize(vec3(-.43,.22,-1.)));
    vec3 c=mix(vec3(.004,.028,.072),vec3(.13,.25,.37),pow(1.-abs(dot(n,d)),3.));
    c+=vec3(.14,.83,.68)*exp(-10.*abs(r.y-.43+.12*sin(7.*r.x+tm*.34)))*.32;
    c+=vec3(.88,.96,1.)*pow(max(0.,l),120.)*1.4;
    c+=.36*smoothstep(2.,3.45,P.y+22.+k);
    c=mix(c,vec3(.23,.36,.51),smoothstep(95.,342.,length(P-cameraPosition)));
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`}),0,-22,-48);s.rotation.x=-N/2,j(t);let c=new u;t.add(c);let l=j(c);for(let e=0;e<2;e++)for(let t of[-1,1])for(let n=0;n<34;n++){let r=t*(76+i()*38+62*e),a=18*n-392,o=11+i()*15,s=i()*41+11+e*24;l.rod(F(r,-32,a),F(r+i()*9,s-22,a),o,e?5338510:2508129,!1,o*.04),l.rod(F(r+3,s*.68-22,a),F(r+5,s-20,a),o*.39,12641775,!1,o*.039)}l.end();let d=new e(new n(1,1),new f({flatShading:!0,roughness:.21,color:9296639,emissive:341577}),160);d.frustumCulled=!1,t.add(d);let m=Array.from({length:160},(e,t)=>[(t%2?1:-1)*(44+i()*60),i()*400,4+i()*13,5+i()*20]),g=new u;t.add(g);let _=j(g);_.rod(F(0,-29),F(0,-7),16,2700361,!1,8);for(let e=0;e<5;e++)_.rod(F(0,-7+e*5),F(0,-2+e*5),4-e*.38,e%2?10625586:13226707,!1,3.62-e*.38);_.rod(F(0,18),F(0,19),3.7,1384248),_.rod(F(0,19),F(0,23),2,16777146,!0),_.rod(F(0,23),F(0,26),3.4,2695987,!1,.23);for(let e=0;e<10;e++)_.rod(F(2*I(R*e/10),19,2*k(R*e/10)),F(2*I(R*e/10),23,2*k(R*e/10)),.12,1581880);_.end(),O(g,[[0,21,0,45,16767874]]);let v=M(g,new b(9,115,32,1,!0).rotateZ(N/2).translate(57.5,0,0),new h({transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`varying float f;void main(){f=1.-position.x/115.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying float f;void main(){gl_FragColor=vec4(1.,.85,.54,.24*f*f);}`}),0,21),y=new o,x=O(t,Array.from({length:2300},()=>[i()*118-59,i()*74-19,i()*180-146,.07+i()*.23,10675199]));return e=>{r(e),a.tm.value=e,c.position.z=e*9,g.position.set(45,0,(e-13.2)*15),v.rotation.y=2.14+e*.87,x.position.set(e*1.3,-e*.86,e*4),m.forEach(([t,n,r,i],a)=>{y.position.set(t,-24,(n+e*16)%400-295),y.rotation.set(.25*k(a),a,.21*I(a)),y.scale.set(r,i,r*.72),y.updateMatrix(),d.setMatrixAt(a,y.matrix)}),d.instanceMatrix.needsUpdate=!0}}function ve(e){let t=ge(e,4),n=A(191),r=16756537,i=2693170,a=new u;e.add(a);let o=j(a);for(let e of[22,24,33,38,40,44])M(a,new y(e,e===38?1.38:.32,8,90),new f({color:r,metalness:.45,roughness:.32}));for(let e=0;e<60;e++){let t=R*e/60;o.box(35*k(t),35*I(t),1,e%5?.28:1.04,e%5?2.45:5.8,1,r,-t,0,!0),e%5||(o.rod(F(24*k(t),24*I(t),0),F(33*k(t),33*I(t),0),.48,i),o.box(28*k(t),28*I(t),.2,3,3,2,16764782,N/4-t))}o.orb(0,0,2,3.6,r,!0),o.end();let s=[21,33].map(e=>{let t=new u;a.add(t);let n=j(t);return n.box(0,e*.4,2.4,1.67,e*1.2,1.25,i),n.box(0,e*.4,3.1,.34,e*1.2,.3,16764006,0,0,!0),n.box(0,e,2.45,3.15,3.15,1.4,r,N/4),n.end(),t}),c=Array.from({length:10},(t,a)=>{let o=new u;e.add(o);let s=j(o);for(let e=0;e<24;e++){let t=R*e/24;s.box(14*k(t),14*I(t),0,3.83,2.31,2.8,11163434,-t),s.box(16*k(t),16*I(t),0,1.84,2.54,2.58,r,-t),s.box(14*k(t),14*I(t),1.5,3.79,.29,.12,r,-t,0,!0),e%4==0&&s.rod(F(),F(14*k(t),14*I(t),0),.87,8796197)}return s.rod(F(0,0,-3),F(0,0,3),3.22,i),s.orb(0,0,3,1.22,r,!0),s.end(),o.scale.setScalar(1.2+.67*n()),o}),l=O(e,Array.from({length:3500},()=>[n()*138-69,n()*82-27,n()*173-143,.053+n()*.43,16764004]));return e=>{t(e),L(e,7,10);let n=e*.92-2.57*Math.max(0,e-8.5)**2*.12;s[0].rotation.z=-.87-n*.16,s[1].rotation.z=-n,a.position.set(-5,21,-141+e*4),a.rotation.y=.16*k(e*.4);for(let[t,r]of c.entries()){let i=t%2?1:-1;r.position.set(i*(65+5*I(t+e*.48)),16+25*k(t*3.78),t*34-365+13*e),r.rotation.set(.27*k(t),.52*i,.32*i*n)}l.position.y=-1+e-2*Math.max(0,e-8.5),l.rotation.z=.09*n}}function ye(t,n){let r=new u;t.add(r),r.visible=!1;let a={tm:{value:0},res:{value:new w},world:{value:n},tint:{value:new S},fade:{value:0}},s=A(885),c=e=>31+1.6*I(e*7)+.77*k(e*16)+1.2*k(23*e),l=(e,t)=>F(c(e)*I(e),c(e)*k(e),t),d=new p(1,1,160,20),f=d.attributes.position;for(let e=0;e<f.count;e++){let t=d.attributes.uv.getY(e),n=l(d.attributes.uv.getX(e)*R+.46*t,t*48);f.setXYZ(e,n.x,n.y,n.z)}let m=M(r,d,new h({uniforms:{tm:a.tm,tint:a.tint,fade:a.fade},transparent:!0,side:2,depthWrite:!1,blending:2,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform float tm,fade;uniform vec3 tint;
 void main(){
  float a=v.x*6.2831853;
  float line=pow(.5+.5*cos(a*57.+v.y*3.+sin(a*23.)),8.);
  float span=abs(fract(v.y*7.+tm*2.7)-.5);
  float energy=.116+.48*line+exp(-span*26.)*.62+.4*pow(.5+.5*sin(a*9.+v.y*16.+tm*6.),4.);
  vec3 c=tint*energy+vec3(.91,.67,1.)*pow(line,5.)*.65;
  gl_FragColor=vec4(c,fade*(.39+.61*sin(v.y*3.14159)));
 }`}));m.frustumCulled=!1;let g=M(r,new p(75,75),new h({uniforms:a,side:2,vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform vec2 res;uniform sampler2D world;uniform float tm,fade;uniform vec3 tint;
 void main(){
   float a=atan(p.y,p.x);
   float d=31.+1.6*cos(a*7.)+.77*sin(a*16.)+1.2*sin(a*23.)-length(p);
   if(d<0.)discard;
   vec2 uv=gl_FragCoord.xy/res;
   float halo=exp(-d*.37);
   vec3 c=texture2D(world,clamp(uv+halo*.03*vec2(cos(a*5.+tm),sin(a*4.-tm)),0.,1.)).rgb;
   c+=fade*(tint*halo*2.8+vec3(2.,1.4,1.8)*exp(-d*1.72));
   gl_FragColor=vec4(c,1.);
 }`}));g.frustumCulled=!1;let _=new u;r.add(_);for(let e=0;e<=4;e++){let t=Array.from({length:161},(t,n)=>l(R*n/160+.115*e,e*12));re(_,t,e===4?.72:.29,16774383,!0);let n=re(_,t.map(e=>e.multiply(F(1.045,1.045,1))),.92,16721127,!0);n.material.color=a.tint.value}let v=new e(new E,new i,480),y=new o;for(let e=0;e<v.count;e++){let t=R*s(),n=34+s()**2*21;y.position.set(n*I(t),n*k(t),s()*67-9),y.rotation.set(s(),s(),t),y.scale.set(.34+s()*1.7,.34+s()*1.25,1+s()*4),y.updateMatrix(),v.setMatrixAt(e,y.matrix),v.setColorAt(e,new S([16531162,6758879,16767726,2681855,2560064][e%5]))}return r.add(v),{root:r,portal:g,update(e,t,n,i,o){a.tm.value=n,a.res.value.set(i,o),a.tint.value.setHex([16721644,3976959,9512447,16742178,16528521][e]);let s=L(t,-5,-3.6)*(1-L(t,1.7,2.6));a.fade.value=s,r.scale.setScalar(Math.max(.001,s)),r.position.set(0,0,t*31+1.4),r.rotation.z=n*.27,v.rotation.z=-n*.73}}}var G=[16.9,35.9,54.9,72.9,91.9];function be(e){return G.reduce((t,n)=>t+Number(e>=n),0)}function xe(e,t){let n=[new x(1,1),new x(1,1)],r=ye(e,n[1].texture),i={a:{value:n[0].texture},left:{value:0},tm:{value:0},px:{value:new w},kick:{value:0}},o=new ee,s=new a(-1,1,1,-1,0,1);return o.add(new d(new p(2,2),new h({uniforms:i,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 v;uniform sampler2D a;
  uniform float left,tm,kick;uniform vec2 px;
  float hash(float x){return fract(sin(x*13.171)*4617.336);}
  vec3 grade(sampler2D pic,float kind,vec2 uv){
    vec2 p=uv-.5;
    float rr=dot(p,p);
    float lens=kind==1.?(.19+.12*kick):kind==3.?.52+.17*sin(tm*3.):kind==4.?.14:0.;
    uv=.5+p*(1.-lens*(.5-rr));
    vec3 c=texture2D(pic,uv).rgb;
    if(kind==1.){
      // Poster ink, edge key and rotated screen dots in physical pixels.
      vec3 x=texture2D(pic,uv+vec2(px.x*1.6,0.)).rgb;
      vec3 y=texture2D(pic,uv+vec2(0.,px.y*1.6)).rgb;
      float edge=smoothstep(.16,.52,length(c-x)+length(c-y));
      vec2 paper=mat2(.866,-.5,.5,.866)*gl_FragCoord.xy/5.;
      float dotmask=1.-smoothstep(.19,.34,length(fract(paper)-.5));
      c=pow(floor(sqrt(max(c,vec3(0.)))*8.+.45)/8.,vec3(2.));
      c*=1.-dotmask*.35*(1.-min(1.,dot(c,vec3(.3,.56,.14))));
      c=mix(c,vec3(.009,.002,.023),.88*edge);
    }else if(kind==2.){
      c=c*vec3(.71,.95,1.14);
      c=(c/(c+.84))*1.56;
    }else if(kind==3.){
      c.r=texture2D(pic,uv+p*.012).r;
      c.b=texture2D(pic,uv-p*.013).b;
      c*=1.+.21*sin(gl_FragCoord.y*2.7+tm*3.);
    }else if(kind==4.){
      float g=dot(c,vec3(.26,.65,.09));
      vec3 sepia=mix(vec3(.016,.004,.02),vec3(1.,.6,.18),g);
      c=mix(c,sepia,.32+.61*smoothstep(80.,82.,tm)*(1.-smoothstep(85.,87.,tm)));
      c+=.022*(hash(floor(uv.x*780.)+floor(uv.y*591.)*79.+floor(tm*19.))-.5);
    }
    return max(vec3(0.),c*(1.-rr*.48));
  }
  void main(){
    vec3 c=grade(a,left,v);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
  }`}))),Object.assign((a,c,l)=>{let{t:u,low:d}=a,f=be(u),p=G.findIndex(e=>u-e>=-5&&u-e<2.6);if(p<0&&(f===0||f===5)){l.render(e,c);return}let m=l.domElement.width,h=l.domElement.height,g=Math.min(1,Math.sqrt((d?63e4:17e5)/(m*h))),_=(r,i)=>{let a=n[r];a.setSize(Math.max(1,Math.round(m*g)),Math.max(1,Math.round(h*g))),t(i),l.setRenderTarget(a),l.render(e,c)},v=f;try{if(p>=0){r.update(p,u-G[p],u,Math.max(1,Math.round(m*g)),Math.max(1,Math.round(h*g)));let e=c.position.z>r.root.position.z+.12;v=e?p:p+1,e&&_(1,p+1),r.portal.visible=e,r.root.visible=!0}_(0,v)}finally{r.root.visible=!1,t(f),l.setRenderTarget(null)}i.left.value=v,i.kick.value=a.kick,i.tm.value=u,i.px.value.set(1/n[0].width,1/n[0].height),l.render(o,s)},{warm:e=>e.compileAsync(o,s)})}var K=`
  uniform float dusk,cave,exitSky,tm,pulse,travel;
  uniform vec3 veil;
  float hash(vec2 p){
    vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float noise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
      mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
  }
`,Se=`
  varying vec3 direction;
  ${K}
  void main() {
    vec3 d=normalize(direction);
    float h=d.y;
    float height=smoothstep(-.1,.78,h);
    vec3 zenith=mix(vec3(.019,.22,.47),vec3(.013,.009,.094),dusk);
    vec3 c=mix(veil,zenith,pow(height,.59));
    vec3 sun=normalize(vec3(-.6,.34+.21*dusk,-1.));
    float l=distance(sun,d);
    vec3 light=mix(vec3(1.,.51,.19),vec3(.76,.19,.42),dusk);
    c+=light*(.34*exp(-l*3.)+.66*exp(-l*10.));
    vec2 coord=d.xz/(abs(h)+.075);
    vec2 land=coord;land.y-=travel*.005;
    vec2 p=floor(land*94.)/94.;
    float cloud=noise(p*vec2(.88,1.88))*.63+.26*noise(p*4.)+.11*noise(p*9.);
    float edge=floor(cloud*11.)/11.;
    vec3 billow=mix(vec3(1.,.82,.74),vec3(.2,.098,.25),dusk);
    billow*=.43+edge;
    billow+=light*.44*exp(-l*3.);
    c=mix(c,billow,smoothstep(.45,.71,edge)*smoothstep(.01,.17,h)*.79);
    float moonDist=length(floor((sun-d)*179.)/179.);
    c=mix(c,mix(vec3(2.,1.37,.68),vec3(1.7,.67,.34),dusk),
      1.-smoothstep(.142,.146,moonDist));
    // The sea of terraced clouds retains the reflection of the sun below the rider.
    if(h<0.){
      float glow=max(0.,1.-abs(dot(vec2(d.x,d.z),normalize(vec2(1.,-.6))))*2.);
      vec3 sea=mix(vec3(.026,.29,.42),vec3(.041,.032,.145),dusk);
      sea=mix(sea,billow*.81,smoothstep(.3,.73,edge));
      sea+=light*pow(glow,6.)*step(.4,hash(floor(land*vec2(11.,52.))))*.49;
      c=mix(c,sea,smoothstep(0.,.26,-h));
    }
    vec2 uv=vec2(atan(d.x,-d.z),asin(clamp(h,-1.,1.)));
    vec2 stars=uv*155.;
    vec2 dotUV=abs(fract(stars)-.5);
    float star=step(.987,hash(floor(stars)))*(1.-smoothstep(.03,.46,length(dotUV)));
    float band=abs(d.y-.33*d.x+.12*sin(6.*d.z+.2*tm));
    vec3 space=vec3(.005,.008,.035)+vec3(.061,.098,.34)*pow(1.-abs(h),6.);
    space+=mix(vec3(.04,.38,.37),vec3(.31,.04,.47),d.x*.5+.5)*
      exp(-band*6.)*(.31+.64*noise(uv*5.+.035*tm)+.3*noise(uv*27.));
    c=mix(c,vec3(.048,.014,.112)+.055*cloud,cave);
    c=mix(c,space,exitSky);
    c+=star*(.19+dusk+exitSky)*(.9+.28*sin(tm*3.+uv.x*120.));
    if(tm>100.){
      // The sky folds into an illuminated paper chrysanthemum during the roll.
      float turn=smoothstep(97.6,102.8,tm),flight=smoothstep(100.38,105.596,tm);
      vec3 axis=normalize(vec3(0.,-6.96+8.*turn+68.*flight,-27.36-13.8*turn));
      vec2 xy=vec2(d.x,dot(d,vec3(0.,-axis.z,axis.y)));
      float r=length(xy),angle=atan(xy.y,xy.x);
      float bloom=smoothstep(100.,103.4,tm)*smoothstep(.0,.85,dot(axis,d));
      float seed=hash(vec2(floor(angle*158.),0.));
      float sweep=fract((r+.38*seed)-tm*(.23+.053*seed));
      vec3 ink=mix(vec3(.94,.14,.34),vec3(.98,.65,.14),.5+.5*cos(angle*8.-tm*2.));
      c+=ink*bloom*(.18+.82*pow(seed,4.))*pow(1.-sweep,10.)*smoothstep(.02,.2,r);
      for(int i=0;i<5;i++){
        float f=float(i),ph=fract((tm-100.)*.33+.2*f);
        float petal=pow(abs(sin(angle*6.+f*.58+tm*.63)),1.44);
        float curve=abs(r-(.035+.98*ph*ph)*(.48+.52*petal));
        c+=ink*bloom*(.07*exp(-curve*24.)+.7*exp(-curve*275.))*(1.-ph);
      }
      c+=bloom*vec3(1.,.51,.17)*exp(-r*22.)*2.;
    }
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
  }`,Ce=`
  attribute vec2 typeSeed;
  varying vec3 col,local,N,scale,world;
  varying float kind,dist;
  ${K}
  void main(){
    vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
    vec3 size=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
    scale=size;
    local=position;
    kind=typeSeed.x;
    float seed=typeSeed.y;
    N=mat3(modelMatrix)*(mat3(instanceMatrix)*(normal/size));
    col=instanceColor;
    if(abs(kind-4.)<.25) {
      // Articulated fins and whiskers.
      float k=max(abs(p.x)-6.,0.);
      p.y+=k*(.29*sin(2.4*tm-k*.105-seed)+.08);
    }
    if(abs(kind-5.)<.25){
      float k=max(p.z-8.,0.);
      p.x+=k*.28*sin(tm*1.72-k*.121);
      p.y+=k*.15*cos(tm*2.35-k*.109);
    }
    if(abs(kind-6.)<.25){
      p.x+=sin(tm*2.05+p.z*.72+seed)*.35;
      p.y+=sin(tm*1.07+p.x*.18+p.z*.07)*.56;
    }
    if(abs(kind-7.)<.25){
      p.x+=2.*sin(.49*tm+seed);
      p.y+=2.*cos(.71*tm+seed*3.);
    }
    world=(modelMatrix*vec4(p,1.)).xyz;
    vec4 view=viewMatrix*vec4(world,1.);
    dist=length(view.xyz);
    gl_Position=projectionMatrix*view;
  }
`,we=`
  varying vec3 col,local,N,scale,world;
  varying float kind,dist;
  ${K}
  void main(){
    vec3 normal=normalize(N);
    float top=normal.y*.5+.5;
    float key=max(0.,dot(normal,normalize(vec3(-.63,.69,.38))));
    float rim=max(0.,dot(normal,normalize(vec3(.4,.26,-.8))));
    vec3 ambient=mix(vec3(.26,.17,.27),vec3(.68,.65,.79),top);
    vec3 direct=vec3(1.18,.88,.57);
    vec3 bounce=vec3(.27,.58,.7);
    ambient=mix(ambient,vec3(.12,.105,.27)+vec3(.14,.17,.32)*top,dusk);
    direct=mix(direct,vec3(.9,.38,.23),dusk);
    bounce=mix(bounce,vec3(.68,.13,.61),dusk);
    vec3 c=col*(ambient+key*direct+rim*bounce);
    // Axis aligned texels on each individual block. This locks detail to the object during flight.
    vec3 cell=floor((local+.5)*scale*3.2);
    float grain=hash(cell.xz+cell.y*vec2(.71,7.19));
    float close=1.-smoothstep(27.,94.,dist);
    vec3 e=(.5-abs(local))*scale;
    float bevel=max(min(e.x,e.y),max(min(e.y,e.z),min(e.x,e.z)));
    c*=.93+close*(.16*(grain-.5)+.22*(1.-smoothstep(0.,.046,bevel)));
    c+=col*.052;
    if(abs(kind-1.)<.25||abs(kind-7.)<.25)c=col*(1.71+pulse*.44);
    if(abs(kind-2.)<.25){
      vec2 w=vec2(dot(local.xz,scale.xz),local.y*scale.y);
      float streak=hash(floor(vec2(w.x*2.,(w.y+tm*23.)*.32)));
      float v=.23+.57*streak*streak+.2*sin(w.y*1.3+tm*16.);
      c=mix(vec3(.016,.44,.68),vec3(.65,1.,1.),v);
      c*=1.-dusk*.25;
      c+=vec3(.3,.76,.76)*(1.-smoothstep(.0,.13,.5-abs(local.y)));
    }
    if(abs(kind-3.)<.25){
      c+=col*(.54+.34*sin(world.y*.23+tm*2.));
    }
    float haze=1.-exp(-pow(dist*(.0065+.003*cave),1.71));
    vec3 mist=veil*(.76+.22*smoothstep(-45.,48.,world.y));
    c=mix(c,mist,haze);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
  }`;function Te(){let e={tm:{value:0},pulse:{value:0},dusk:{value:0},cave:{value:0},exitSky:{value:0},travel:{value:0},veil:{value:new S}},t=new h({uniforms:e,vertexShader:Ce,fragmentShader:we}),n=new d(new _(480,40,22),new h({side:1,depthWrite:!1,uniforms:e,vertexShader:`varying vec3 direction;void main(){direction=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=p.xyww;}`,fragmentShader:Se}));return n.renderOrder=10,n.frustumCulled=!1,{ink:t,sky:n,glow:new h({uniforms:e,blending:2,transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 shade; attribute float radius;
      varying vec3 c; varying vec2 offset;
      ${K}
      void main(){ vec4 p=modelViewMatrix*vec4(position,1.);
        float d=length(p.xyz);
        p.xy+=uv*radius;
        offset=uv;
        gl_Position=projectionMatrix*p;
        c=shade*(.55+.19*pulse)*exp(-d*.009)*smoothstep(.45,4.,d);
      }`,fragmentShader:`varying vec3 c;varying vec2 offset;
      void main(){
        float q=clamp(1.-length(offset),0.,1.);
        gl_FragColor=vec4(c*q*q*q,1.);
      }`}),u:e}}var q=12989733,J=16759626,Y=2236212,Ee=2109522,X=7349049,De=[16750993,16734613,15153530,16763600],Oe=[1088641,3372636,8567651,428425],Z=class{paint;bits=[];lamps=[];state;constructor(e,t=139){this.paint=e,this.state=t}rand=()=>(this.state=Math.imul(this.state,1664525)+1013904223>>>0)/4294967296;block=(e,t,n,r,i,a,o,s=0,c=0,l=0,u=0,d=0)=>{this.bits.push([e,t,n,r,i,a,o,s,c,l,u,d])};glow=(e,t,n,r,i)=>this.lamps.push([e,t,n,r,i]);lantern=(e,t,n,r,i=16745769)=>{this.block(e,t,n,r,r*1.48,r,i,1),this.block(e,t+r*.86,n,r*.92,r*.24,r*.92,Y),this.block(e,t-r*.86,n,r*.92,r*.24,r*.92,q),this.glow(e,t,n,r*5,i)};finish(){let n=new u,r=new C,i=new Float32Array(this.bits.length*2);r.setAttribute(`typeSeed`,new s(i,2));let a=new e(r,this.paint.ink,this.bits.length),c=new o,l=new S;if(this.bits.forEach(([e,t,n,r,o,s,u,d,f,p,m,h],g)=>{c.position.set(e,t,n),c.scale.set(r,o,s),c.rotation.set(h,m,p),c.updateMatrix(),a.setMatrixAt(g,c.matrix),a.setColorAt(g,l.setHex(u)),i.set([d,f],g*2)}),a.frustumCulled=!1,n.add(a),this.lamps.length){let e=[],r=[],i=[],a=[],o=[];this.lamps.forEach(([t,n,s,c,u],d)=>{l.setHex(u);for(let e=0;e<4;e++)r.push(t,n,s),i.push(c),a.push(...l.toArray());e.push(-1,-1,1,-1,1,1,-1,1),o.push(4*d,4*d+1,4*d+2,4*d,4*d+2,4*d+3)});let s=new v;s.setIndex(o),s.setAttribute(`position`,new t(r,3)),s.setAttribute(`uv`,new t(e,2)),s.setAttribute(`shade`,new t(a,3)),s.setAttribute(`radius`,new t(i,1));let c=new d(s,this.paint.glow);c.frustumCulled=!1,n.add(c)}return n}tree(e,t,n,r,i){let a=this.block,o=this.rand,s=i?De:Oe;a(e,t+2*r,n,r,4*r,r,4727607),a(e-.9*r,t+3*r,n,r*2,.83*r,r,3740968);let c=i?9:5;for(let l=0;l<c;l++){let u=l*2.39,d=(1-l/c)*3.1*r,f=r*(1.9+o()*.94);i?a(e+Math.cos(u)*d,t+r*(3+l*.29),n+Math.sin(u)*d,f,r*(1.5+o()),f,s[l%4]):a(e,t+r*(3+l*1.14),n,d*1.7,r*1.44,d*1.7,s[l%4])}}castle(e,t,n,r,i){let a=this.block;for(let o=0;o<i;o++){let i=t+5*r*o,s=(5.6-o*.65)*r;a(e,i+1.85*r,n,s*1.49,r*3.7,s*1.49,o%2?11021862:15160888),a(e,i+.19*r,n,s*1.84,.5*r,s*1.84,Y);for(let t of[-1,1]){a(e,i+1.98*r,n+t*s*.76,s*1.18,1.52*r,.16*r,J,1),a(e+t*s*.76,i+1.98*r,n,.16*r,1.52*r,s*1.18,J,1);for(let o=-2;o<=2;o++)a(e+o*s*.29,i+2*r,n+t*s*.785,.18*r,2.4*r,.22*r,X),a(e+t*s*.785,i+2*r,n+o*s*.29,.22*r,2.4*r,.18*r,X);for(let o of[-1,1])a(e+t*s,i+3.89*r,n+o*s,r*.65,r*.9,r*.65,J,3),a(e+t*s*.86,i+3.48*r,n+o*s*.86,r*.93,r*.72,r*.93,Ee)}a(e,i+3.23*r,n,s*2.02,.16*r,s*2.02,16756057,1);for(let t=0;t<4;t++)a(e,i+(3.5+t*.43)*r,n,s*(2-.29*t),.49*r,s*(2-.29*t),t%2?2372688:2506330)}let o=t+5*i*r;a(e,o+2.25*r,n,.41*r,r*4.5,.41*r,14190391);for(let t=0;t<4;t++)a(e,o+t*r,n,(2.3-t*.4)*r,r*.37,(2.3-t*.4)*r,J,3);this.glow(e,o+3*r,n,8*r,J)}island(e,t,n,r,i,a){let o=this.block,s=this.rand,c=r/12,l=Math.sign(e),u=[3358809,4408936,5453912,3232369];for(let i=0;i<5;i++){let a=2*r-i*3.5*c;o(e,t-c*(1+i*3),n,a,3.2*c,a*.88,u[i%4])}for(let i=0;i<21;i++){let l=i/21*Math.PI*2,d=(4+17*s())*c,f=e+Math.sin(l)*r*.93,p=n+Math.cos(l)*r*.83;o(f,t-d*.5,p,c*3.7,d,c*3.7,u[i%4]),o(f,t+.45*c,p,c*3.78,c,c*3.78,a?4237700:8896099),i%3==0&&o(f,t-d,p,.44*c,9*c,.45*c,a?7601875:16227042,3)}o(e,t+c*.53,n,1.98*r,c*.99,1.73*r,4763271);for(let i=0;i<5;i++){let o=i*1.29+.2;this.tree(e+Math.cos(o)*r*.73,t+c,n+Math.sin(o)*r*.73,c*(.61+s()*.64),a)}i?this.castle(e,t+c,n,c*(.72+s()*.52),i):this.tree(e,t+c,n,c*2.1,a);let d=e-l*r*1.16;o(e-l*r*.86,t+.95*c,n,8*c,.47*c,c*3.65,4517351,3);for(let e=-1;e<=1;e++){let r=(44+s()*32)*c;o(d,t+c-r*.5,n+e*1.18*c,1.47*c,r,1.19*c,5568495,2),o(d,t+c-r*1.05,n+e*1.18*c,.85*c,r*.06,.84*c,5568495,2)}}gate(e,t,n,r){let i=this.block;for(let a of[-1,1]){i(e+19*r*a,t,n,1.86*r,55*r,2.2*r,q),i(e+19*r*a,t-15*r,n,2.57*r,14*r,2.64*r,Y);for(let o of[16,21,24])i(e+19*r*a,t+o*r,n,2.91*r,.53*r,2.86*r,J,3);i(e+27*r*a,t+24*r,n,9*r,1.4*r,3.61*r,Y,0,0,.24*a);for(let i=0;i<3;i++)this.lantern(e+a*(13+i*2)*r,t+(16-i)*r,n+1.6*r,r*.94)}i(e,t+23*r,n,47*r,1.7*r,3.62*r,Y),i(e,t+21.4*r,n,54*r,1.68*r,2.65*r,q),i(e,t+17.4*r,n,46*r,1.18*r,1.94*r,q),i(e,t+19.2*r,n,3*r,4*r,1.3*r,X),i(e,t+19.2*r,n+.73*r,2.32*r,3.35*r,.35*r,J,3);for(let a=-9;a<=9;a++){let o=14.75+.023*a*a;i(e+1.54*r*a,t+o*r,n+1.3*r,1.61*r,.19*r,.24*r,14719813,0,0,a*.029),a%2==0&&i(e+1.54*r*a,t+(o-.68)*r,n+1.3*r,.47*r,r,.25*r,16772774)}}};function ke(e,t){let n=new Z(e,t),r=n.block;for(let e=-6;e<=6;e++){let t=Math.sqrt(1-e*e/46)*5.5;r(0,0,e*1.74,t*1.75,t*2,1.76,Math.abs(e)%3==0?13579558:16770734),e%2==0&&r(0,0,e*1.74+.84,t*1.78,t*2.03,.22,X);for(let i of[-1,1])r(i*t*.89,0,e*1.74,.22,Ae(e)*.83,1.72,J,3),e%4==0&&(r(i*1.48,-6.8,e*1.59,.18,7.66,.19,X),n.lantern(i*2.03,-9,e*1.6,.65))}r(0,-10,0,4,.83,15,X),r(0,-10.65,0,3.54,.56,12,Y),r(0,-9,0,3.39,1.38,7.76,16750138,1),r(0,-8.12,0,4.2,.43,9.3,Ee),r(0,-8.85,-5.7,.32,4,.28,X),r(0,-7.41,-5.7,.11,1.14,2.1,q,6);for(let e of[-1,1])r(0,e*2.1,11,1,6,3,q,0,0,0,0,.62*e),r(e*2.1,0,11,6,1,3,Y,0,0,-.32,.62*e);return n.finish()}function Ae(e){return e%3==0?1:1.75}function je(e,t,n){let r=new Z(e),i=r.block,a=n?100:64,o=2*Math.PI/a;for(let e=0;e<a;e++){let a=o*e,s=Math.cos(a),c=Math.sin(a);for(let e=0;e<2;e++){let n=t*(1+e*.115);i(s*n,c*n,0,.024*t,o*n*1.016,.031*t,e?16748089:16767865,1,0,a)}let l=e%(n?5:4)==0;i(s*t*1.05,c*t*1.05,0,t*(l?.23:.07),t*(l?.04:.013),.045*t,l?J:10111261,3,0,a),l&&(i(s*t*1.22,c*t*1.22,0,t*.071,t*.071,t*.068,16760127,1,0,a+.785),r.glow(s*t*1.22,c*t*1.22,.056*t,t*.36,16738852))}return r.finish()}function Me(e){let t=new Z(e),n=t.block,r=1604472,i=16770998,a=16074786;for(let e=-8;e<=9;e++){let t=e*1.44,a=8.5-.062*e*e,o=-5.4+.22*Math.cos(e);n(0,o,t,a*1.92,6.9,1.47,604484),n(0,o-3.1,t,a*1.56,2,1.45,i),n(0,o+2.6,t,a*1.72,3.2,1.46,r);for(let i of[-1,1])n(a*.87*i,o+1.93,t,2.12,3,1.38,e%3==0?4639152:r,0,0,-i*.56),n(a*i,o-.12,t,1.3,1.89,1.41,e%2?1140330:1480330,0,0,-i*.31),e%3==0&&n(a*i,o-.12,t,1.43,.31,1.44,J,3,0,-i*.31)}for(let e=0;e<34;e++){let t=e/34,o=4.32*(1-t*.84),s=12.4+e*1.24,c=-5.1-t*6;if(n(0,c,s,1.94*o,o*1.74,1.37,e%2?r:1083528,5),n(0,c-o*.88,s,1.55*o,o*.56,1.36,i,5),n(0,c+o,s,.45*o,o*(e%3==0?1.05:.61),1.33,e%3?a:J,5),e>24)for(let t of[-1,1])n(t*(e-24)*.39,c,s,2.32,1.15,1.42,e%2?a:J,5)}for(let e of[-1,1]){for(let t=0;t<19;t++){let o=e*(6.5+t*.91),s=-3+.084*t,c=-5+.32*t,l=(1-t/23)*(12.62+.36*t);n(o,s,c+l*.5,.96,.53,l,t%3?433302:3786139,4),n(o,s+.31,c+l*.5,.91,.16,l*.74,t%2?3779994:1279101,4),n(o,s,c,1.22,1.06,1.59,t%4?i:J,4),n(o,s,c+l,.92,.6,1.8,t%4?a:J,4),n(o,s,c+l*.73,.94,.87,1.17,16107872,4),t<11&&n(o,s-.2,10+t*.68,1.19,.81,4.2,t%2?r:4241303,4)}for(let t of[-7,6]){n(5*e,-9,t,2.3,5,3.88,r,0,0,e*.51),n(7*e,-11,t-1,2.41,1.92,4.41,5420171);for(let r=-1;r<=1;r++)n(7*e+r*.89,-11.3,t-3.6,.72,1.07,1.81,i)}}n(0,-1.13,0,15,1.72,19.5,X);for(let e=-15;e<=15;e++)n(0,-.175,e*.612,14.18,.35,.599,[8926504,10437426,10505527,9188910][(e+16)%4]);for(let e of[-1,1]){n(6.94*e,-.17,0,.38,.38,19.5,J),n(7.23*e,.87,0,.31,.29,19.6,q),n(7.23*e,1.07,0,.34,.11,19.62,Y),n(7.43*e,-.8,0,.52,.33,19.6,J,3);for(let r=-3;r<=3;r++)n(7.23*e,.03,r*3,.46,2.37,.46,q),n(7.23*e,1.3,r*3,.53,.2,.53,J,3),n(7.61*e,-1.36,r*3,.27,1.67,.76,14037278),r%2!=0&&t.lantern(7.23*e,1.91,r*3,.57);for(let t=-1;t<10;t++)n(e*3.1,.022,t*.85,.35,.03,.35,15972180,0,0,0,.785);n(e*3.47,.018,3.66,.074,.026,10.96,J,3),n(e*5.84,2.49,-5.6,.43,5.08,.43,q),n(e*5.84,5.07,-5.6,1.66,.31,1.71,Y),n(e*5.84,5.37,-5.6,.45,.36,.45,J,3),t.lantern(e*5.84,4.16,-5.6,1);for(let t=0;t<6;t++)n(e*5.84,3.14-t*.38,-5.38,.8,.4,.12,t%3?16538151:J,6,3.46)}n(0,.35,-5.12,10.35,.7,5.2,2371907),n(0,.76,-5.12,10.47,.12,5.27,J,3),n(0,.87,-5.12,10.35,.1,5.2,q),n(0,.94,-5.12,10,.04,5,11089704);for(let e=-11;e<=11;e++)n(e*.42,.4,-2.496,.19,.19,.086,e%2?J:a,1,0,.785);return t.finish()}function Ne(e){let t=new Z(e),n=t.block,r=16771261,i=56e4,a=2805421,o=14695450,s=2887968;n(0,.75,1,9.43,8.35,8.12,i),n(0,2.24,-1.46,8.84,5.51,5,a),n(0,-1.33,-4.05,7.7,3.5,6.21,r),n(0,.22,-4.25,7.5,2.24,5.91,i),n(0,.91,-6.7,7.83,1.38,1.9,a),n(0,-2.74,-4.57,7.7,1.1,5.37,s),n(0,-3.66,-4.28,7.67,1.1,6.16,r),n(0,-4.32,-3.25,6.97,.56,5.17,i),n(0,4.81,-2.25,2.41,2.41,3.52,J,3,0,.785),n(0,4.81,-4.15,1.41,1.41,.4,16074275,1,0,.785);for(let e of[-1,1]){n(e*2.25,1.08,-7.67,1.33,.68,.32,s,0,0,e*.26),n(e*2.86,-2.63,-7.22,.73,1.69,.61,r),n(e*2.88,2.52,-3.97,3.14,2.74,.57,s),n(e*3.14,2.47,-4.28,2.4,1.73,.19,16753947,1),n(e*3.03,2.47,-4.41,.58,1.65,.18,s),n(e*2.68,2.89,-4.54,.42,.42,.13,16772567,1),n(e*3.59,3.89,-4.38,4.16,1.16,.83,r,0,0,e*.39),n(e*4.86,4.45,-4.39,2.27,.64,.98,16729636,0,0,e*.39),t.glow(e*3.1,2.6,-4.68,3.21,16749604);for(let t=0;t<5;t++){let i=1.42-t*.2;n(e*(3.28+t*.69),4.8+t*1.16,.47+t*.71,i,i*1.72,i*1.52,t<3?r:J)}n(e*6.02,6.84,2.1,2.93,.74,.8,r,0,0,e*.41),n(e*7.04,7.76,2.1,.62,1.61,.71,J);for(let t=0;t<10;t++){let r=t*.362;n(e*(4.4+Math.sin(r)*1.6),.2+Math.cos(r)*5.12,1,2.2,2.29,6.7,t%2?o:16745262,0,0,e*(r-.42)),n(e*(4.8+Math.sin(r)*1.87),.2+Math.cos(r)*5.7,2.48,1.44,1.73,5.22,t%2?J:o,0,0,e*(r-.42))}for(let t=0;t<25;t++){let i=-6.66+t*.56,a=3.76+Math.sin(t*.067)*10,o=-.7-1.42*Math.sin(t*.36);n(a*e,o,i,.77,.41,.88,r,4,0,0,-e*.54)}n(e*13.8,-1.69,7.31,1.36,1.9,2.1,o,4)}return t.finish()}var{PI:Pe,sin:Q,cos:Fe,max:Ie,min:Le}=Math,Re=e=>Ie(0,Le(1,e)),$=(e,t,n)=>{let r=Re((e-t)/(n-t));return r*r*(3-2*r)},ze=(e,t,n)=>e+(t-e)*n,Be=e=>e*13+45*$(e,9,16)+105*$(e,52,61)+140*$(e,83,98),Ve=e=>41*($(e,49,60)-$(e,71,81)),He=e=>20*$(e,0,9)+24*$(e,23,29)-22*$(e,35,43)+23*$(e,76,90);function Ue(e){let t=new Z(e,151),n=t.block,r=t.rand,i=[2629702,2301520,4531287,1253700,1384509];for(let e=0;e<32;e++){let a=(e-16)*10,o=5-5*Math.cos((e-16)*.19);for(let s of[-1,1]){let c=s*(47+r()*10);n(c,3,a,14+r()*9,113,11,i[e%5]),n(c*.71,3,a,3+r()*8,101,8,i[(e+2)%5]),n(0,s*(57+o)+3,a,116,26,10.2,i[(e+1)%5]);for(let c=0;c<8;c++){let l=2+r()*8,u=3+r()*17,d=(c-3.5)*9+2*r();if(n(d,s*(43+o-u*.5)+3,a,l,u,7.3,i[(e+c)%5]),r()>.44){let i=(e+c)%3==0?13129213:2750177,l=r()*.4-.2;n(d,s*(41+o-u)+3,a,1.37,7,1.61,i,3,0,l),n(d-1.42,s*(41+o-u)+3.6,a,.82,4,.86,i,3,0,l+.28),t.glow(d,s*(41+o-u)+3,a+1,12,i)}}if(e%2==0){let r=e%4?4390878:16734667;n(s*31,-15+19*Q(.58*e),a,6,6,4,r,3,0,.785),t.glow(s*30,-15+19*Q(.58*e),a,13,r)}for(let e=0;e<4;e++){let e=r()*39-17;n(s*(29+r()*5),e,a+r()*7,.18+r(),.43+r()*.3,.68,9501934,1)}}}return t.finish()}function We(e,t){let n=new Z(e,t+936),r=n.rand,i=n.block;for(let e of[-1,1]){let a=t%4!=2,o=13+r()*6,s=7+r()*18-8*e;n.island(e*(65+r()*11),s,r()*42-23,o,3+t%3,a),n.island(e*(49+r()*11),s-24,38+r()*9,5+r()*4,0,!a),n.island(e*(106+r()*43),s-30,-47,27,t%2==1?4:0,a);for(let t=0;t<13;t++){let n=e*(52+t*4+Ge(r)),a=4*Ge(r),o=Ge(r)*3+20,s=r()*3.1+.91;i(n,o,a,s,s*.65,s,2375766),i(n,o+.39*s,a,s*1.04,s*.15,s*1.05,6337418)}for(let t=0;t<8;t++){let n=e*(137+t*6),a=r()*56+16,o=r()*110-55,s=10+r()*23;i(n,a-88,o,s,135,s,2708854),i(n,a-15,o,s*.88,14,s*.88,5734792),i(n,a-6,o,s*.74,7,s*.74,11460062)}}return n.finish()}function Ge(e){return e()*20-10}function Ke(e){let t=new Z(e,108);for(let e=0;e<260;e++){let n=(e%2?1:-1)*(37+62*t.rand()),r=t.rand()*59-18,i=t.rand()*295-188,a=.35+t.rand()*1.14;t.block(n,r,i,a,a*1.44,a,e%3==0?16662301:16746534,7,6*t.rand()),t.block(n,r-a*.82,i,a*.72,a*.18,a*.72,6822696,7,6*t.rand())}return t.finish()}function qe(e){let t=new v,n=new Float32Array(2040);for(let e=0;e<n.length;e++)n[e]=Math.sin(e*315.17+.153)*7383.23%1;t.setAttribute(`position`,new te(n,3));let r=new c(t,new h({uniforms:e.u,depthWrite:!1,transparent:!0,vertexShader:`
      uniform float tm,travel;
      varying float strength;
      void main(){
        vec3 p=vec3(position.x*48.,position.y*32.,position.z*65.);
        p.z=mod(p.z+travel*.73,130.)-65.;
        p.x+=sin(tm+p.y*.85)*1.32;
        p.y=mod(p.y-tm*1.74,64.)-32.;
        vec4 v=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*v;
        float d=length(v.xyz);
        strength=smoothstep(2.,8.,d)*(1.-smoothstep(41.,65.,d));
        gl_PointSize=clamp(38./max(1.,-v.z),1.,7.);
      }`,fragmentShader:`
      uniform float cave,dusk;
      varying float strength;
      void main(){
        vec3 c=mix(vec3(1.,.51,.64),vec3(.27,1.,.98),cave);
        gl_FragColor=vec4(c,strength*.76);
        #include <colorspace_fragment>
      }`}));return r.frustumCulled=!1,r}function Je(){let e=new ee,t=Te(),n=t.u;e.name=`Пять ветров`,e.background=new S(6072266);let i=Me(t),a=Ne(t),o=new u,s=je(t,6.52,!1);s.position.set(0,3,-8.51),o.add(i,a,s);let c=[`five`,`mellsher`].map((e,t)=>{let n=new ae(ie(e));return n.root.position.set(t?2.16:-2.16,.96,-4.67),n.root.scale.setScalar(2.94),n.groundY=.96,n.dance=t?0:4,o.add(n.root),n}),d=qe(t);e.add(o,t.sky,d);let f=new r(16773342,16755636,1.6),p=new ne(16770758,1.95);p.position.set(-4,7,8);let m=new ne(7536639,1.53);m.position.set(1,2,-4),e.add(f,p,m);let h=Array.from({length:8},(e,n)=>We(t,n)),g=[6.3,12.4].map(e=>{let n=new Z(t);return n.gate(0,0,0,1.89),{start:e,obj:n.finish()}}),_=Array.from({length:6},(e,n)=>ke(t,n+1)),v=Ue(t),y=Ke(t),b=je(t,33,!0),x=je(t,26,!0),C=new u;C.add(...h,...g.map(e=>e.obj),..._,y,b,x);let w=new u,T=new u,E=new u;e.add(C,v,w,T,E);let D=he(w),te=ge(w,1),re=_e(T),O=ve(E),k=oe(T),A=se(e),j=ce(E),M=0;function N(e){w.visible=e===1,T.visible=e===2,v.visible=e===3,E.visible=e===4,t.sky.visible=e===0||e===3||e===5,C.visible=e===0||e===5,s.visible=C.visible,d.visible=M<103.5&&e!==2,e===2?(p.color.setHex(10145775),f.color.setHex(7907788),m.color.setHex(8649468)):e===4?(p.color.setHex(16764025),f.color.setHex(16227444),m.color.setHex(16748099)):(p.color.setHex(16772559).lerp(F.setHex(16749418),n.dusk.value),f.color.setHex(16772060).lerp(F.setHex(16755636),n.dusk.value),m.color.setHex(7728639).lerp(F.setHex(16406995),n.dusk.value))}let P=xe(e,N),F=new S;function I(e){let t=Math.max(0,e.t),r=$(t,12,25)*(1-$(t,33,45))*.95+$(t,48,57)*(1-$(t,72,81))+$(t,84,96),i=$(t,52,60)*(1-$(t,71,79)),l=$(t,91,100.8),u=Be(t);n.tm.value=t,n.cave.value=i,n.pulse.value=e.kick,n.dusk.value=r,n.travel.value=u,n.exitSky.value=l,n.veil.value.setHex(16764583).lerp(F.setHex(7576782),$(t,28,44)).lerp(F.setHex(16749159),$(t,74,82)).lerp(F.setHex(5981307),r).lerp(F.setHex(3284839),i).lerp(F.setHex(1512762),l),p.color.setHex(16772559).lerp(F.setHex(16749418),r),f.color.setHex(16772060).lerp(F.setHex(13225471),r),m.color.setHex(7728639).lerp(F.setHex(16406995),r);for(let t of c)t.beat=e.beat,t.update(e.dt);a.position.set(1.34*Q(t*.71),-3.67+1.12*Q(t*1.7),-16),a.rotation.set(.052*Q(t*1.17),-.18*Q(t*.71),.061*Q(t*2.7)),s.rotation.z=u*.019,s.visible=t<53||t>73;let d=Ve(t)-He(t);h.forEach((n,r)=>{let a=u-r*105,o=a-840*Math.floor((a+420)/840);n.position.set(Q((r+t*.05)*2)*3,d+3*Q(r+t*.48),o),n.visible=Math.abs(o)<(e.low?200:295)&&i<.994});for(let{start:e,obj:t}of g)t.position.set(0,-2.7,u-Be(e)),t.visible=Math.abs(t.position.z)<207&&i<.97;if(v.scale.set(1.38,1.44,1.42),v.position.set(0,0,9*(t-64)),v.visible=t>48&&t<82,_.forEach((e,n)=>{let r=n===5?-1:n%2?1:-1,a=(t-[8,20,27,31,43,82][n])*(n%2?9:15);e.position.set(r*(48+3*Fe(t*.27+n)),7+8*Q(n*3.1+.62)+3*Fe(t*.63+n),a),e.rotation.set(.028*Q(t),r*.17,.084*Fe(t*.67)),e.visible=Math.abs(a)<155&&i<.5}),y.position.set(0,(t-26)*1.6,(t-26)*12),y.visible=t>5&&t<49,b.position.set(0,0,u-Be(96.5)),x.position.set(0,0,b.position.z-4.3),b.rotation.z=t*.39,x.rotation.z=-t*.31,x.visible=b.visible=t>83&&t<103,o.position.y=-$(t,100,105.6)*73,C.position.y=-$(t,99,105.6)*116,M=t,t>=11.9&&t<38.6){let n=t-G[0];D(n,e.kick,e.low),te(n)}t>=30.89&&t<57.6&&re(t-G[1]),t>=67.89&&t<94.6&&O(t-G[3]),k(t-G[1]),A(t),j(t-G[3]),N(be(t))}return{scene:e,update:I,render:P,warm:P.warm,spawn:(e,t)=>{t.set(0,0,6.34)},ground:(e,t)=>{t.x=l.clamp(t.x,-5.38,5.38),t.z=l.clamp(t.z,-1.69,8.31),t.y=0},focus:(e,t)=>{t.set(0,3.55+$(e,98,105)*13,-4.67)},ride(e,t){return e<99.94?!1:(t.set(0,-$(e,100,105.6)*73,6.34),!0)},takeover:e=>e<2.1||G.some((t,n)=>(n===0||n===3)&&e-t>=-4.45&&e-t<2.15)||e>=21&&e<32.45||e>=42&&e<50||e>=57.05&&e<63||e>=79&&e<84.6||e>=93,director:Ye}}function Ye({t:e,aspect:t,kick:n},r){let i=Re((1.66-t)/1.01),a,o,s,c=(t,c,l,u)=>{let d=Re((e-t)/(c-t));a=l,o=u,s=ze(d,d*d*(3-2*d),.46);let f=e=>ze(a[e]??0,o[e]??0,s),p=f(3),m=f(4),h=f(5),g=f(0),_=f(1),v=f(2);i>.01&&(g+=(g-p)*.29*i,_+=(_-m)*.12*i,v+=(v-h)*.26*i),r.position.set(g,_,v),r.lookAt(p,m,h),r.rotateZ(f(7)),r.fov=f(6)+i*17-n*.34},l=G.findIndex(t=>e-t>=-4.45&&e-t<2.15);if(l>=0){let t=G[l],n=l%2?1:-1,r=[4*n,10,17,0,1,-22,62,.036*n],i=[18*n,10,23,0,0,-26,66,-.13*n];(l===0||l===2||l===4)&&e<t-1.47?c(t-4.45,t-1.47,[38*n,8,14,0,-2,-18,72,.086*n],i):e<t?c(t-(l%2?4.45:1.47),t,i,r):c(t,t+2.15,r,[-5*n,4.2,10,0,5,-12,55,-.076*n])}else if(e<6.4)c(0,6.4,[-4.6,1.76,6.8,0,3.8,-4.6,53,.037],[2.5,4.36,12.6,0,3.86,-6,51,-.029]);else if(e<12.45)c(6.4,12.45,[4.9,5.6,6.1,0,3.67,-4.8,49,-.032],[-2.81,2.4,4.9,0,3.71,-4.7,51,.019]);else if(e<21)c(15.2,21,[-6,9,20,0,6,-14,61,.05],[3,4,8,0,5,-11,52,-.04]);else if(e<25.1)c(21,25.1,[6,8,9,0,14,-38,46,-.085],[-4,10,3,0,17,-38,41,.035]);else if(e<28.6)c(25.1,28.6,[-9,14,2,0,17,-38,48,.124],[5,11,5,0,16,-38,41,-.09]);else if(e<32.45)c(28.6,32.45,[8,12,8,0,17,-38,46,-.057],[-4,7,14,0,12,-32,56,.072]);else if(e<39.4)c(34.3,39.4,[0,4.6,9,0,5.5,-11,54,0],[-10,12,25,0,3,-10,62,-.09]);else if(e<42)c(39.4,42,[4,2.6,5,1.6,3.95,-5,48,-.02],[-1,4,6,1,3.66,-5,49,.028]);else if(e<46)c(42,46,[-27,3,15,-26,-5,-34,61,.12],[-16,11,7,10,1,-29,66,.04]);else if(e<50.45)c(46,50.45,[-14,12,23,10,3,-29,67,-.05],[-9,7,25,17,3,-14,68,.08]);else if(e<60.6)c(57.05,60.6,[-16,2,-42,0,-2,-12,56,.082],[7,-.4,-36,0,-2,-13,62,-.06]);else if(e<63)c(60.6,63,[-8,7,19,0,3,-5,65,-.08],[8,8,20,0,2,-5,71,.12]);else if(e<68.5)c(63,68.5,[3.23,1.95,6.3,0,3.9,-4.67,53,.026],[-5.65,5.59,7.3,-.24,3.91,-4.67,51,-.06]);else if(e<76.2)c(71.3,76.2,[4,9,24,0,7,-16,59,.09],[-4,3.8,11,0,6,-13,55,-.06]);else if(e<79)c(76.2,79,[-3.61,2.2,5.2,0,4,-4.7,53,.066],[3.58,4.4,6.1,.47,3.66,-4.7,53,-.1]);else if(e<84.6)c(79,84.6,[21,16.3,28,0,8,-33,58,.047],[-23,9,20,0,9,-38,63,-.12]);else if(e<90.2)c(84.6,90.2,[-3.8,4.51,11.3,0,4.6,-7.7,58,.04],[4.61,3.05,5.66,0,3.89,-4.69,52,-.04]);else if(e<97.6)c(90.2,97.6,[4,4.6,12,0,7,-15,55,-.04],[0,9.76,20.36,0,2.8,-7,61,0]);else{let t=$(e,97.6,102.8),n=$(e,100.38,105.596);r.position.set(0,9.76+8.8*t,20.36+13.8*t),r.lookAt(0,2.8+16.8*t+68*n,-7),r.rotateZ(t*Pe),r.fov=61+14*Q(t*Pe)-13*n+i*17}}export{Je as buildArchipelago};