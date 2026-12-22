import{D as e,E as t,G as n,H as r,J as i,O as a,Q as o,U as s,Y as c,_ as l,_t as u,b as d,bt as f,ct as p,d as m,et as h,g,h as _,j as v,k as y,l as b,lt as x,mt as S,ot as ee,q as C,st as w,u as T,ut as E,w as D,x as te,z as ne}from"./three-CELYSnVo.js";import{_ as O,b as k,c as A,d as j,f as M,g as N,h as re,i as ie,l as P,p as F,r as ae,t as oe,u as I,v as L,x as R}from"./index-BbySycgq.js";function se(e){let n=Array.from({length:5},(n,r)=>{let i=new t;e.add(i);let a=j(i),o=1320007,s=14743807;a.orb(.5,0,0,1.3,o,!1,2.7,.89),a.orb(.93,-.42,0,1.14,s,!1,2.55,.69),a.rod(P(-4.4,.15,0),P(-1.3,0,0),.26,o,!1,1.13),a.rod(P(-.67,.24,0),P(-1.54,2.76,0),.67,o,!1,.063);for(let e of[-1,1])a.orb(1.86,.24,e*1.14,.171,s,!1,3,1.6),a.orb(2.68,.17,e*.97,.081,8977151,!0),a.rod(P(.71,-.24,e),P(-.52,-.96,e*2.71),.58,o,!1,.12),a.rod(P(-4.22,.15,0),P(-5.3,.24,e*1.74),.39,o,!1,.05);return a.end(),i.scale.setScalar(r?.97+r*.21:2.43),i});return e=>{n.forEach((t,n)=>{let r=(e-4.9-n*1.04)/5.28,i=-49+89*r,a=35-3*n;t.position.set(i,-24+a*L(r*A),-24-9*n),t.rotation.z=Math.atan2(A*a*M(r*A),89),t.visible=r>-.11&&r<1.12})}}function ce(e){let t=new v(new i,new n({metalness:.43,roughness:.27,emissive:2168137}),96),r=[],a=new C;for(let e=0;e<96;e++){let n=e<48?4914643:16733924;t.setColorAt(e,new _(e%4?n:16772530)),r.push([0,0,0,e%48==0?18:6,n])}let o=F(e,r);return o.frustumCulled=t.frustumCulled=!1,e.add(t),e=>{if(t.visible=o.visible=e>56.5&&e<69.6,t.visible){for(let n=0;n<96;n++){let r=n%48,i=(e-57)*1.25-r*.094+(n<48?0:A),s=-102+21*(e-56.5)-r*2.04,c=20+3*L(r*.1+e),l=(1-r/52)*(r?2:3)*k(e,56.5,58)*(1-k(e,67.1,69.6));a.position.set(c*M(i),c*.74*L(i)+5,s),a.rotation.set(.63*M(i),-.92*L(i),i),a.scale.set(l,l*.91,l*1.62),a.updateMatrix(),t.setMatrixAt(n,a.matrix),o.geometry.attributes.position.setXYZ(n,a.position.x,a.position.y,s+.36),o.geometry.attributes.size.setX(n,l*(r===0?7:4))}t.instanceMatrix.needsUpdate=o.geometry.attributes.position.needsUpdate=o.geometry.attributes.size.needsUpdate=!0}}}function le(e){let n=new t;e.add(n);let r=O(675),i=j(n);for(let e of[-1,1]){i.rod(P(0,13*e,0),P(0,14.4*e,0),9.2,11029277),i.rod(P(0,12.7*e,0),P(0,13.2*e,0),9.35,16765548,!0);let t=N(n,new l(8,.63,12.7,40,1,!0),new s({color:16758348,wireframe:!0,transparent:!0,opacity:.26,depthWrite:!1}),0,6.35*e);t.rotation.z=e===1?0:A}for(let e=0;e<4;e++){let t=8.5*M(R*e/4+.68),n=8.5*L(R*e/4+.68);i.rod(P(t,-13,n),P(t,13,n),.4,14850625)}i.end();let a=F(n,Array.from({length:950},()=>[r(),r(),r(),r()*.7+.4,16768628]));a.frustumCulled=!1;let o=a.geometry.attributes.position;return e=>{let t=k(e,7.3,9.26);n.position.set(13-8*t,15+2*L(e*.71),-117+e*7),n.rotation.set(.17,.3*e,A*t);for(let t=0;t<o.count;t++){let n=12.4-24.8*((t*.618+e*.26+5)%1),r=(.17+Math.max(0,Math.abs(n)-1)*.52)*(t*.793%1);o.setXYZ(t,r*M(t*17),n,r*L(t*17))}o.needsUpdate=!0}}function ue(e,n,r,a){let s={value:0},c={value:0},u={value:0},d={value:0},f={tm:s,kick:c,travel:u,resonance:d},p=O(115);function m(e,t,n,r,i,a=!1){let o=[];for(let e=0;e<n;e++)o.push(p(),p(),p(),p());t.setAttribute(`seed`,new y(new Float32Array(o),4));let s=new w({uniforms:f,transparent:a,depthWrite:!a,side:2,vertexShader:`attribute vec4 seed;uniform float tm,kick,travel,resonance;
    varying vec3 c;varying float a;varying vec2 st;
    void main(){st=uv;a=1.;vec3 p=position;
    ${r}
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 c; varying float a;varying vec2 st;
    void main(){vec3 col=c;float alpha=a;
    ${i}
    gl_FragColor=vec4(col,alpha);
    #include <colorspace_fragment>
    }`}),c=new v(t,s,n);return c.frustumCulled=!1,e.add(c),c}let h=m(e,new o(1,1,2,1),1580,`
   float z=mod(seed.y*162.+travel*1.14,162.)-104.;
   float h=seed.z*6.283185+tm*.84;
   float s=seed.x<.5?-1.:1.;
   float r=10.+18.*seed.w;
   float a1=tm*(.79+seed.y*3.)+seed.z*18.;
   p.z+=.29*abs(p.x);p.y*=1.8;
   p.xy=mat2(cos(a1),sin(a1),-sin(a1),cos(a1))*p.xy;
   p.yz=mat2(cos(h),sin(h),-sin(h),cos(h))*p.yz;
   p*=.09+.38*seed.x;
   p+=vec3(s*(14.+r*.59+8.*cos(h+z*.051)),7.+r*sin(h+z*.079),z);
   c=mix(vec3(.99,.074,.21),vec3(1.,.75,.51),seed.w);
   c*=.81+.32*sin(h);
   `,`if(length((st-.5)*vec2(1.,.92))>.49)discard;`),g=new t;e.add(g);let _=j(g),x=[];for(let e=0;e<10;e++){let t=(e%2?1:-1)*(34+12*p()),n=28-e*23,r=-7+p()*8,i=12+9*p();_.box(t,r-6,n,14,9,13,2503492),_.box(t,r-.8,n,15.2,2.4,14,2515549),_.box(t,r+i*.5,n,1.63,i,1.64,4728118);for(let e=0;e<8;e++){let a=R*e/8,o=M(a)*(5+6*p()),s=L(a)*8,c=r+i+3*p()-2;_.rod(P(t,r+i*.58,n),P(t+o,c,n+s),.49,4138040,!1,.24);for(let e=0;e<9;e++){let r=2+p()*3.5;_.box(t+o+p()*6-3,c+.9+e*.31,n+s+5*p()-2.5,r,1.37+p()*2,r*.94,[10299227,13449057,16278660,16753838][Math.floor(e*.43)])}e%2==0&&(_.rod(P(t+o,c,n+s),P(t+o,c-4,n+s),.054,7741764),_.box(t+o,c-4,n+s,1.03,1.68,1.03,16756040,0,0,!0),x.push([t+o,c-4,n+s,6,16738834]))}}_.end(),F(g,x);let S=m(n,new l(.13,1,1,5,2),298,`
   float side=seed.x<.5?-1.:1.,z=mod(seed.z*306.+(tm-36.)*17.,306.)-235.;
   float lift=smoothstep(42.4,47.55,tm-seed.y*1.34-z*.014);
   float h=(12.+seed.w*57.)*lift;
   float u=position.y+.5;
   float width=2.+11.*seed.w;
   float tilt=.13+seed.x*.26;
   p=vec3(side*(34.+40.*seed.y-u*h*tilt)+p.x*width,-24.+u*h,z+p.z*width);
   float slope=.6+.4*dot(normal,normalize(vec3(.4,.8,-.4)));
   c=mix(vec3(.006,.037,.112),vec3(.041,.47,.68),u);
   c+=vec3(.35,.76,1.)*pow(u,5.)+vec3(.012,.28,.22)*seed.z;
   c*=slope;
   c+=smoothstep(.77,1.,u)*.23;
   `,`
   float seam=abs(fract(st.x*5.)-.5);
   col+=vec3(.26,.64,.92)*smoothstep(.455,.5,seam)*st.y;
   `),ee=m(n,new i(1),1380,`
    float s=seed.x>.5?1.:-1.;
    float t=fract(seed.y+tm*.37);
    float h=smoothstep(42.2,46.,tm-seed.w);
    p*=.09+.67*seed.y;
    p+=vec3(s*(34.+seed.z*13.-t*16.),-21.+t*(1.-t)*(137.+seed.x*108.)*h,
       mod(seed.w*151.+17.*tm,151.)-99.);
    c=mix(vec3(.041,.56,.81),vec3(.65,1.,1.),seed.z);
    `,``),C=m(r,new i(1),510,`
   float z=mod(seed.x*246.+(tm-54.)*11.,246.)-169.;
   float a0=floor(seed.y*12.)*.523599+z*.032+tm*.33;
   float h=11.+seed.w*15.,r=53.+seed.z*3.-resonance*13.;
   float wave=.5+.5*cos(.133*z+tm*3.);
   float radius=r+position.y*h*.68+1.6*wave;
   p=vec3(cos(a0)*radius-sin(a0)*position.x*5.,sin(a0)*radius+cos(a0)*position.x*5.,z+position.z*7.);
   vec3 base=mix(vec3(.91,.018,.44),vec3(.01,.74,.92),step(.46,seed.z));
   base=mix(base,vec3(1.,.46,.014),resonance*.48);
   float face=normal.y<0.?.86:.22;
   c=base*(.04+face*(.39+pow(wave,6.)*(1.15+.34*kick)))+.046;
   c*=.55+.45*resonance;
   `,`col+=vec3(.39,.91,1.)*pow(abs(st.y-.5)*2.,9.);`),T=m(r,new b,280,`
   float z=mod(seed.x*249.+tm*27.,249.)-176.;
   float a0=seed.y*6.28318+z*.051+.84*tm;
   float r=19.+seed.z*3.+4.*sin(tm+.18*z);
   p=vec3(position.x*.15+r*cos(a0),position.y*.15+r*sin(a0),z+position.z*(.5+seed.w*7.));
   c=mix(vec3(.063,.93,1.),vec3(.97,.22,.52),seed.z);
   `,``),E=new t;a.add(E);let D=j(E),te=[];for(let e=0;e<6;e++){let t=31+e*4.6,n=-e*19;for(let e=0;e<76;e++){let r=R*e/76,i=R*(e+1)/76;D.rod(P(t*L(r),t*M(r),n),P(t*L(i),t*M(i),n),.15,15109176),D.box(t*L(r),t*M(r),n,e%4?.17:.51,e%4?.86:3.26,.3,e%4?16362073:16770723,-r,0,!0),e%4==0&&(D.orb((t+2.55)*L(r),(t+2.55)*M(r),n,.43,16761952,!0),te.push([(t+2.55)*L(r),(t+2.55)*M(r),n,4.91,16102733]))}}D.end(),F(E,te);let ne=m(a,new b,1140,`
   float t=tm-81.;
   float path=tm-2.*max(.0,t);
   float a0=seed.y*6.283185+path*.42;
   float r=21.+38.*seed.z;
   p=vec3(r*cos(a0)+p.x*.15,r*sin(a0)+p.y*.15+12.,mod(path*32.+seed.x*232.,232.)-147.+p.z*(.86+seed.w*5.));
   c=mix(vec3(.97,.46,.017),vec3(.61,.95,1.),seed.w);
   `,``);return(e,t)=>{let{t:n,low:r,still:i}=e;s.value=n,c.value=i?0:e.kick,u.value=t,d.value=oe(n,60.9,64.6,68.1,71.3),h.visible=!i&&n<18.6,h.count=r?675:1580,g.position.z=t-84,g.visible=n<17.5,S.visible=n>40,S.count=r?156:298,ee.visible=n>43&&!i,ee.count=r?493:1380,C.count=r?299:510,T.visible=n>61.5&&!i,T.count=r?140:280;let a=k(n,79.8,84.6);E.position.set(0,5,-168+a*185-48*k(n,85,91)),E.rotation.z=.17*n-2.27*a,ne.visible=n>80.5&&!i,ne.count=r?360:1140}}var z=1051687,B=16774352,V=16767801,H=15739495,U=1306354;function de(e=!1){return new w({defines:e?{CITY:1}:{},vertexShader:`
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
  }`})}function fe(e,t){let n=[],r=new C;function i(e,t,i,a,o,s,c,l=0,u=0){r.position.set(e,t,i),r.rotation.set(0,u,l,`YXZ`),r.scale.set(a,o,s),r.updateMatrix(),n.push([r.matrix.clone(),c])}function a(){let r=new v(new b,t,n.length);return n.forEach(([e,t],n)=>{r.setMatrixAt(n,e),r.setColorAt(n,new _(t))}),e.add(r),r}return{box:i,end:a}}function pe(e){let n=de(!0),r=O(1457),i=[3154790,2505589,7153524,4671912,1978984,1660811],a=[U,H,V,14893311,B],o=Array.from({length:10},(o,s)=>{let c=new t;e.add(c);let{box:l,end:u}=fe(c,n);l(0,-38,0,85,1,47.98,2104388);for(let e of[-1,1]){for(let t=0;t<4;t++){l(e*(3+6*t),-37.43,0,.26,.08,47.82,7958422);for(let n=0;n<4;n++)l(e*(6+t*6),-37.4,n*12-18,.33,.09,4,16767919)}l(e*31,-35.61,0,9,3.8,47.98,6771347),l(e*31,-33.5,0,7,.55,47.98,z);for(let t of[-1,1])l(e*31+t*2.7,-33.11,0,.39,.39,47.98,V);for(let t=0;t<3;t++){let n=t*14-17,r=a[(t+s)%a.length];l(8*e,-36.4,n,3.7,1.8,7.2,r),l(8*e,-35.26,n,3.4,.8,4,z);for(let t of[-1,1])l(8*e+t,-36.19,n+3.67,.88,.55,.18,B)}for(let o=0;o<3;o++){let u=e*(56+o*33+r()*2),d=(r()-.5)*4,f=(o===0?37:80)+r()*63+o*7,p=22+r()*8,m=30+r()*5,h=i[(s+o+(e===1?2:0))%6],g=a[(s+o+ +(e===1))%5];if(l(u,(f-40)*.5,d,p,f+40,m,h),l(u,f,d,p+.96,1.13,m+1,z),l(u,f+.78,d,p+.87,.48,m+.9,g),l(u,f+4.4,d,p*.73,6.8,m*.76,5056620),l(u,f+8.1,d,p*.76,.43,m*.79,V),l(u,f+10.2,d,7,4.1,10,z),l(u,f+19,d,.44,18,.44,3543877),l(u,f+28,d,.83,1.2,.83,H),!(o>0)){for(let e of[-1,1])l(u+e*p*.47,f*.5-20,d+m*.502,1.53,f+40,.82,z),l(u+e*p*.47,f*.5-20,d+m*.502+.43,.49,f+40,.22,g);for(let e=0;e<4;e++)l(u,f-2.6-e*13,d,p+.73,1.41,m+.72,4662375);for(let t=-1;t<=1;t++)l(u-e*(p*.5+.27),6,d+t*11,.66,Math.min(67,f*1.35),.94,g);if(s===2&&e===-1||s===5&&e===1||s===8&&e===-1){let r=new t;r.position.set(e*40,24,0),r.rotation.y=-e*A/2,c.add(r);let i=fe(r,n);i.box(0,0,0,38,10,.95,z);for(let e of[-1,1])i.box(0,4.98*e,.49,38,.33,.42,g),i.box(18.83*e,0,.49,.35,10,.42,g);for(let e of[-1,1])i.box(0,e*3.6,-2.36,26,.36,4,z);i.end(),re(r,`ОТСО-СИТИ`,36,7.7,0,.4,.59,`#fff484`,`#231541`)}else{l(u,17,d+m*.5+.52,11.8,26.7,.8,z),l(u,17,d+m*.5+1,11,26,.42,g),l(u,17,d+m*.5+1.35,6.6,6.6,.24,z,.785),l(u,17,d+m*.5+1.51,3.7,3.7,.19,B,.785);for(let e of[-1,1])for(let t=0;t<3;t++)l(u,17+(7+t*1.72)*e,d+m*.5+1.44,7-t*1.65,.62,.27,z)}}}}return u(),c}),c=fe(e,n);c.box(0,-39.55,-321,89,2.4,219,13587846);for(let e=0;e<34;e++){let t=10+23*r();Math.abs(e-16.5)<6.5||c.box((e-16.5)*6.7,t*.5-40,-392-r()*17,7.8,t,16,5581430)}c.end();let l=new p;l.moveTo(-92,-52);for(let e=-16;e<=16;e++)l.lineTo(e*5.7,-9+L(e*.67)*5+r()*4);return l.lineTo(92,-52),l.closePath(),N(e,new x(l),new s({color:15895966}),0,0,-410),(e,t)=>{for(let n=0;n<o.length;n++){let r=-78-n*48+e*20,i=r-480*Math.floor((r+355)/480);o[n].position.z=i,o[n].visible=i>(t?-243:-340)&&i<106;let a=0;for(let t=0;t<W.length;t++){let n=e-W[t]-Math.abs(i+37)*.006;n>0&&(a+=(t===1?-1:1)*Math.sin(n*3.1)*Math.exp(-1.04*n)*1.12)}let s=k(e,9.43,12.37)*(1-k(e,14.61,17.33));o[n].rotation.z=a+.96*s*Math.sin(i*.019+e*.68),o[n].scale.x=1+.22*Math.abs(a),o[n].position.y=6*Math.abs(a)}}}var W=[6.05,9.74,13.66];function me(e){let t=0;for(let n=1;n<W.length;n++)Math.abs(e-W[n])<Math.abs(e-W[t])&&(t=n);return t}function he(e,n,r,i){let a=n>0,s=a?1343231:16722480,c=a?U:V,l=a?3222665:10293571,u=new t;e.add(u);let d=new t,f=[];function p(e,t,n,r){let i=new C;return i.position.set(t,n,r),e.add(i),i}function m(e,t,n,r,i,a,o,s,c=0){let l=p(e,t,n,r);l.scale.set(i,a,o),l.rotation.z=c,f.push({joint:l,color:s})}m(d,0,0,0,2.38,3,1.52,l),m(d,0,.68,0,2.99,1.9,1.82,s),m(d,0,1.6,0,2.7,.48,1.77,c),m(d,0,-1.31,0,2.41,.7,1.48,z),m(d,0,-.92,0,2.48,.39,1.58,c),m(d,0,-.94,.83,.68,.58,.22,B),m(d,0,.52,1,1.25,1.25,.25,z,A/4),m(d,0,.52,1.16,.93,.93,.13,c,A/4),m(d,0,.52,1.27,.23,.64,.15,B,a?-.62:.3);let h=p(d,0,1.84,.12);m(h,0,1.33,0,2.43,2.42,2.25,s),m(h,0,1.37,1.13,2.49,.96,.31,z),m(h,0,.44,1.14,1.46,.56,.14,l),m(h,0,2.29,1.11,.48,.48,.23,c,A/4);for(let e of[-1,1])if(m(d,e*1.03,1.04,.95,1.25,.35,.21,B,e*.43),m(d,e*.88,-.44,.75,.49,.5,.16,s),m(h,e*.58,1.37,1.33,.84,.39,.18,c,.28*e),m(h,e*.62,1.39,1.44,.51,.23,.08,B,.28*e),m(h,e*1.27,1.22,0,.41,1.13,1.38,l),m(h,e*1.49,1.32,.08,.23,.76,.76,c,A/4),a)m(h,e*1.39,2.6,-.42,.49,2.52,.83,c,-.27*e),m(h,e*1.52,2.37,-.83,.52,2,.56,B,-.27*e);else for(let t=0;t<3;t++){let n=(t+.5)*.49;m(h,e*L(n)*2.12,1.4+M(n)*2.12,-.45,.63,1.84,.61,t%2?s:c,-n*e)}let g=[-1,1].map(e=>{let t=p(d,e*1.67,1.14,0),n=p(t,0,-1.73,0);m(t,0,-.68,0,1.04,2,1.25,z),m(t,0,-.04,0,1.35,1.12,1.71,s),m(t,0,.33,0,1.46,.28,1.76,c),m(n,0,-.7,0,1.31,1.7,1.54,s);for(let e=0;e<2;e++)m(n,0,-.34-e*.36,0,1.4,.21,1.6,e?c:B);m(n,0,-1.73,0,1.49,1.09,1.53,c);for(let e=0;e<3;e++)m(n,e*.45-.45,-1.95,.74,.38,.54,.24,B);m(n,-e*.7,-1.53,.39,.36,.78,.79,l);let r=p(d,e*.68,-1.42,0),i=p(r,0,-1.95,0);return m(r,0,-.89,0,1.15,2.1,1.36,z),m(r,e*.57,-.8,0,.18,1.57,.79,s),m(i,0,-1.04,0,1.16,2.47,1.28,l),m(i,0,-.28,.38,1.28,.97,1.12,s),m(i,0,-1.77,0,1.25,.44,1.38,c),m(i,0,-2.31,.27,1.29,.89,1.98,s),m(i,0,-2.74,.27,1.31,.22,2.02,z),{arm:t,elbow:n,thigh:r,knee:i,s:e}}),y=new v(new b,r,f.length);f.forEach(({color:e},t)=>y.setColorAt(t,new _(e))),y.frustumCulled=!1,y.instanceMatrix.setUsage(te),u.add(y);let x=N(u,new o(1,1,16,24),new w({side:2,uniforms:{time:i,tint:{value:new _(s)},trim:{value:new _(c)}},vertexShader:`varying vec2 p;uniform float time;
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
   }`}));return x.frustumCulled=!1,u.scale.x=n,e=>{let t=me(e),r=e-W[t],i=k(e,.7,4.52),a=k(e,15.2,17.92),o=(t===2?0:1)*k(r,-1.08,-.075)*(1-k(r,.1,.79)),s=k(r,.05,.79)*(1-k(r,.79,1.75)),c=k(r,-1.42,-.75)*(1-k(r,-.75,-.24)),l=16+1.8*L(e*1.69),p=(13.25+1.97*L(e*2.15+n)+2.82*s+4.4*c)*(1-o)+6.33*o;u.position.set(n*p,l+(1-o)*n*(4.4*M(e*2.2)+2*s)+a*90+91*(1-i),-38+(1-o)*n*5*M(e*2.11)-75*(1-i)-42*a);let m=k(e,6.6,9.5),_=k(e,8.85,9.6)*(1-k(e,9.82,10.64)),v=k(e,10.85,12.4)*(1-k(e,13.68,14.4)),b=k(e,13.64,15.92);u.position.y+=n*8.6*L(m*A)-n*7*L(b*A),u.position.z+=n*12*L(m*R)+b*11,u.position.x+=n*(b*16-3*v),u.rotation.z=n*((n<0?R:-.47)*m+(n>0?.47*k(e,9.8,11.3):0)+b*R),u.visible=i>.06&&a<.98,d.rotation.z=.69+.16*L(e*3)*(1-o)-.91*s-.41*c,d.rotation.z-=_*(n<0?1.52:1.04)+v*.49,d.rotation.y=-.23+.14*L(e*2),h.rotation.y=-.39-.22*c,h.rotation.z=-d.rotation.z*.51;for(let{arm:t,elbow:r,thigh:i,knee:a,s}of g){let l=s===-1;t.rotation.z=l?-1.26-.16*L(e*4)-1.04*o+.75*c:.92+.48*L(e*3)+.21*o,r.rotation.z=l?(-1.28+.32*L(e*3))*(1-o):-.87-.5*L(e*3.1),t.rotation.x=l?-.34*(1-o):-.32,i.rotation.z=l?-.63+.42*M(e*3)-.35*o:.42+.37*L(e*3.3),i.rotation.x=l?-.72:.12,a.rotation.z=.65+.35*L(e*2+s),a.rotation.x=.64;let u=_*Number(n<0&&l);i.rotation.z+=(-.72-i.rotation.z)*u,i.rotation.x*=1-u,a.rotation.z*=1-u,a.rotation.x*=1-u;let d=v+(n>0?_:0);t.rotation.z+=(-1.78-t.rotation.z)*d,r.rotation.z+=(-.22-r.rotation.z)*d,t.rotation.x+=(-s*.36-t.rotation.x)*d}d.updateMatrixWorld(!0);for(let e=0;e<f.length;e++)y.setMatrixAt(e,f[e].joint.matrixWorld);y.instanceMatrix.needsUpdate=!0}}function ge(e){let n=[`БАМ!`,`ДЗЫНЬ!`,`БАБАХ!`],r=N(e,new a(1,1),new s({color:U,wireframe:!0}),2,15,-38),i=[-1,1].map(t=>{let n=N(e,new a(1,1),new s({color:t>0?V:U})),r=N(n,new a(1.38,1),new s({color:B,wireframe:!0})),i=N(e,new l(.34,1,1,7),new s({color:t>0?H:U}));return e=>{let a=k(e,11,12.8)*(1-k(e,13.66,14.08)),o=k(e,12.77,13.66);n.visible=i.visible=a>.005,n.position.set(t*(8.1-7.7*o),16+1.8*L(e*1.69)+t*(1-o)*3*L(e*3),-37),n.scale.setScalar(a*(2.5+.23*L(e*23))),r.rotation.set(e*3,e*2,e),i.position.copy(n.position),i.position.x+=t*o*5,i.rotation.z=t*A/2,i.scale.set(a,10*o,a)}}),c=new t;e.add(c);let u=n.map((e,n)=>{let r=new t;c.add(r);for(let[t,n,i]of[[11.1,.18,`#160d31`],[10.5,.21,`#fff688`]]){let a=re(r,e,t,5.21,0,0,n,i);a.material.transparent=!1,a.material.alphaTest=.42,a.material.depthWrite=!0}return r.rotation.z=n===1?-.13:.18,r}),d=O(9927);function f(e,t,n){let r=new p;for(let e=0;e<40;e++){let n=R*e/40,i=t*(e%2?.54:.89+.19*L(81*e)),a=M(n)*i*1.3,o=L(n)*i*.82;e?r.lineTo(a,o):r.moveTo(a,o)}return r.closePath(),N(c,new x(r),new s({color:e}),0,0,n)}f(z,10,-.3),f(V,9.3,-.25),f(H,7.77,-.2),f(z,6.2,-.12);let m=N(e,new o(90,53),new w({transparent:!0,depthWrite:!1,uniforms:{life:{value:0}},vertexShader:`varying vec2 p;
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
    }`})),h=new v(new b,new s,65);h.frustumCulled=!1,e.add(h);let g=new C,y=Array.from({length:65},(e,t)=>(h.setColorAt(t,new _([B,V,U,H,z][t%5])),[R*d(),d()*9+13,d()*8+2,d()*2+.43]));return(e,t,n)=>{let a=k(e,8.27,9.43)*(1-k(e,9.74,10.63));r.visible=a>0,r.rotation.x=e*3,r.scale.set(2*a,7*a,7*a);for(let t of i)t(e);let o=me(e),s=e-W[o],l=Math.max(0,s),d=16+1.8*L(W[o]*1.69),f=s>-.1&&s<1.17;if(c.visible=s>-.005&&s<.88,h.visible=s>0&&f,m.visible=f,f){c.position.set(0,d+.65+l*5,-34+l*3),c.scale.setScalar((.08+.75*k(s,0,.117)-.16*k(s,.117,.37)+.067*t)*(1-k(s,.55,.88))),c.rotation.z=.1*L(l*12)*Math.exp(-l*3),u.forEach((e,t)=>{e.visible=t===o}),m.position.set(0,d,-45),m.material.uniforms.life.value=l,h.count=n?38:65;for(let e=0;e<h.count;e++){let[t,n,r,i]=y[e],a=2+n*(1-Math.exp(-l*3));g.position.set(a*M(t),d+a*L(t)-l*l*6,-37+r*l),g.rotation.set(0,.35*L(l*5+t),t+l*.63);let o=1-k(l,.35,1.1);g.scale.set(o*i,o*.34,o*.19),g.updateMatrix(),h.setMatrixAt(e,g.matrix)}h.instanceMatrix.needsUpdate=!0}}}function _e(e){let t={value:0},n=pe(e),r=de(),i=he(e,-1,r,t),a=he(e,1,r,t),o=ge(e);return(e,r,s)=>{t.value=e,n(e,s),i(e),a(e),o(e,r,s)}}function ve(e,t){let n={tm:{value:0},kind:{value:t}},r=N(e,new E(540,24,16),new w({uniforms:n,side:1,depthWrite:!1,vertexShader:`varying vec3 D;void main(){D=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`,fragmentShader:`uniform float tm,kind;varying vec3 D;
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
     float split=smoothstep(6.38,11.44,t);
     float crown=abs(h-.22-.081*sin(phi*6.+t*.76)-b*.17);
     vec3 light=mix(vec3(.021,1.,.51),vec3(.21,.064,.94),smoothstep(.01,.17,crown));
     c=mix(c,c*vec3(.21,.39,.69)+light*exp(-5.3*crown)*(.31+.69*n(vec2(phi*180.+t*.4,t*.08))),split);
   }else{
     float l=distance(d,normalize(vec3(.14,.28,-1.)));
     c=mix(vec3(.84,.24,.055),vec3(.026,.004,.046),smoothstep(.0,.73,abs(h)));
     c+=vec3(1.,.42,.09)*exp(-2.8*l)*1.5;
     c*=.46+.78*a+.34*b;
     c+=vec3(.82,.43,.09)*pow(hash(floor(d.xy*221.+d.z*42.)),169.);
   }
   if(kind>3.){
     float shift=smoothstep(6.91,10.43,t);
     vec2 sky=vec2(atan(d.x,-d.z),d.y+.04*sin(d.x*3.1));
     vec2 trails=sky*vec2(41.,148.);
     trails.x+=smoothstep(8.,13.,t)*12.;
     float streak=step(.973,hash(floor(trails)))*(1.-smoothstep(.02,.36,length((fract(trails)-.5)*vec2(.71,1.))));
     vec3 night=vec3(.006,.011,.036)+vec3(.031,.164,.26)*b+vec3(.94,.47,.06)*streak;
     night+=vec3(.69,.31,.06)*exp(-abs(length(d.xy)-.44)*41.);
     c=mix(c,night,shift);
   }
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`}));return r.frustumCulled=!1,r.renderOrder=8,e=>{n.tm.value=e}}function ye(e){let r=ve(e,2),i=O(853),s={tm:{value:0}},c=N(e,new o(720,700,160,144),new w({uniforms:s,vertexShader:`varying vec3 P;uniform float tm;
  void main(){P=(modelMatrix*vec4(position,1.)).xyz;
   float x=P.x,z=P.z-tm*16.;
   float split=smoothstep(7.5,11.7,tm+.012*P.z);
   P.y+=split*(9.*exp(-abs(abs(x)-29.)*.14)-14.*exp(-abs(x)*.085));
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
    c+=vec3(.01,.63,.74)*smoothstep(7.46,12.,tm)*exp(-abs(p.x)*.052)*(.64+.31*k);
    c=mix(c,vec3(.23,.36,.51),smoothstep(95.,342.,length(P-cameraPosition)));
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`}),0,-22,-48);c.rotation.x=-A/2,j(e);let l=new t;e.add(l);let u=j(l);for(let e=0;e<2;e++)for(let t of[-1,1])for(let n=0;n<34;n++){let r=t*(76+i()*38+62*e),a=18*n-392,o=11+i()*15,s=i()*41+11+e*24;u.rod(P(r,-32,a),P(r+i()*9,s-22,a),o,e?5338510:2508129,!1,o*.04),u.rod(P(r+3,s*.68-22,a),P(r+5,s-20,a),o*.39,12641775,!1,o*.039)}u.end();let d=new v(new a(1,1),new n({flatShading:!0,roughness:.21,color:9296639,emissive:341577}),160);d.frustumCulled=!1,e.add(d);let f=Array.from({length:160},(e,t)=>[(t%2?1:-1)*(44+i()*60),i()*400,4+i()*13,5+i()*20]),p=new t;e.add(p);let m=j(p);m.rod(P(0,-29),P(0,-7),16,2700361,!1,8);for(let e=0;e<5;e++)m.rod(P(0,-7+e*5),P(0,-2+e*5),4-e*.38,e%2?10625586:13226707,!1,3.62-e*.38);m.rod(P(0,18),P(0,19),3.7,1384248),m.rod(P(0,19),P(0,23),2,16777146,!0),m.rod(P(0,23),P(0,26),3.4,2695987,!1,.23);for(let e=0;e<10;e++)m.rod(P(2*M(R*e/10),19,2*L(R*e/10)),P(2*M(R*e/10),23,2*L(R*e/10)),.12,1581880);m.end(),F(p,[[0,21,0,45,16767874]]);let h=N(p,new g(9,115,32,1,!0).rotateZ(A/2).translate(57.5,0,0),new w({transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`varying float f;void main(){f=1.-position.x/115.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying float f;void main(){gl_FragColor=vec4(1.,.85,.54,.24*f*f);}`}),0,21),_=new C,y=F(e,Array.from({length:2300},()=>[i()*118-59,i()*74-19,i()*180-146,.07+i()*.23,10675199]));return e=>{r(e),s.tm.value=e,l.position.z=e*9,p.position.set(45,0,(e-13.2)*15),h.rotation.y=2.14+e*.87,y.position.set(e*1.3,-e*.86,e*4),f.forEach(([t,n,r,i],a)=>{_.position.set(t,-24,(n+e*16)%400-295),_.rotation.set(.25*L(a),a,.21*M(a)),_.scale.set(r,i,r*.72),_.updateMatrix(),d.setMatrixAt(a,_.matrix)}),d.instanceMatrix.needsUpdate=!0}}function be(e){let r=ve(e,4),i=O(191),a=16756537,o=2693170,s=new t;e.add(s);let c=j(s);for(let e of[22,24,33,38,40,44])N(s,new S(e,e===38?1.38:.32,8,90),new n({color:a,metalness:.45,roughness:.32}));for(let e=0;e<60;e++){let t=R*e/60;c.box(35*L(t),35*M(t),1,e%5?.28:1.04,e%5?2.45:5.8,1,a,-t,0,!0),e%5||(c.rod(P(24*L(t),24*M(t),0),P(33*L(t),33*M(t),0),.48,o),c.box(28*L(t),28*M(t),.2,3,3,2,16764782,A/4-t))}c.orb(0,0,2,3.6,a,!0),c.end();let l=[21,33].map(e=>{let n=new t;s.add(n);let r=j(n);return r.box(0,e*.4,2.4,1.67,e*1.2,1.25,o),r.box(0,e*.4,3.1,.34,e*1.2,.3,16764006,0,0,!0),r.box(0,e,2.45,3.15,3.15,1.4,a,A/4),r.end(),n}),u=Array.from({length:10},(n,r)=>{let s=new t;e.add(s);let c=j(s);for(let e=0;e<24;e++){let t=R*e/24;c.box(14*L(t),14*M(t),0,3.83,2.31,2.8,11163434,-t),c.box(16*L(t),16*M(t),0,1.84,2.54,2.58,a,-t),c.box(14*L(t),14*M(t),1.5,3.79,.29,.12,a,-t,0,!0),e%4==0&&c.rod(P(),P(14*L(t),14*M(t),0),.87,8796197)}return c.rod(P(0,0,-3),P(0,0,3),3.22,o),c.orb(0,0,3,1.22,a,!0),c.end(),s.scale.setScalar(1.2+.67*i()),s}),d=F(e,Array.from({length:3500},()=>[i()*138-69,i()*82-27,i()*173-143,.053+i()*.43,16764004]));return e=>{r(e),k(e,7,10);let t=e*.92-2.57*Math.max(0,e-8.5)**2*.12;l[0].rotation.z=-.87-t*.16,l[1].rotation.z=-t,s.position.set(-5,21,-141+e*4),s.rotation.y=.16*L(e*.4);for(let[n,r]of u.entries()){let i=n%2?1:-1;r.position.set(i*(65+5*M(n+e*.48)),16+25*L(n*3.78),n*34-365+13*e),r.rotation.set(.27*L(n),.52*i,.32*i*t)}d.position.y=-1+e-2*Math.max(0,e-8.5),d.rotation.z=.09*t}}function xe(e,n){let r=new t;e.add(r),r.visible=!1;let a={tm:{value:0},res:{value:new u},world:{value:n},tint:{value:new _},fade:{value:0}},c=O(885),l=e=>31+1.6*M(e*7)+.77*L(e*16)+1.2*L(23*e),d=(e,t)=>P(l(e)*M(e),l(e)*L(e),t),f=new o(1,1,160,20),p=f.attributes.position;for(let e=0;e<p.count;e++){let t=f.attributes.uv.getY(e),n=d(f.attributes.uv.getX(e)*R+.46*t,t*48);p.setXYZ(e,n.x,n.y,n.z)}let m=N(r,f,new w({uniforms:{tm:a.tm,tint:a.tint,fade:a.fade},transparent:!0,side:2,depthWrite:!1,blending:2,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform float tm,fade;uniform vec3 tint;
 void main(){
  float a=v.x*6.2831853;
  float line=pow(.5+.5*cos(a*57.+v.y*3.+sin(a*23.)),8.);
  float span=abs(fract(v.y*7.+tm*2.7)-.5);
  float energy=.116+.48*line+exp(-span*26.)*.62+.4*pow(.5+.5*sin(a*9.+v.y*16.+tm*6.),4.);
  vec3 c=tint*energy+vec3(.91,.67,1.)*pow(line,5.)*.65;
  gl_FragColor=vec4(c,fade*(.39+.61*sin(v.y*3.14159)));
 }`}));m.frustumCulled=!1;let h=N(r,new o(75,75),new w({uniforms:a,side:2,vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform vec2 res;uniform sampler2D world;uniform float tm,fade;uniform vec3 tint;
 void main(){
   float a=atan(p.y,p.x);
   float d=31.+1.6*cos(a*7.)+.77*sin(a*16.)+1.2*sin(a*23.)-length(p);
   if(d<0.)discard;
   vec2 uv=gl_FragCoord.xy/res;
   float halo=exp(-d*.37);
   vec3 c=texture2D(world,clamp(uv+halo*.03*vec2(cos(a*5.+tm),sin(a*4.-tm)),0.,1.)).rgb;
   c+=fade*(tint*halo*1.45+vec3(1.2,.98,1.04)*exp(-d*1.72));
   gl_FragColor=vec4(c,1.);
 }`}));h.frustumCulled=!1;let g=new t;r.add(g);for(let e=0;e<=4;e++){let t=Array.from({length:89},(t,n)=>d(R*n/88+.115*e,e*12));I(g,t,e===4?.72:.29,16774383,!0);let n=I(g,t.map(e=>e.multiply(P(1.045,1.045,1))),.92,16721127,!0);n.material.color=a.tint.value}let y=new v(new i,new s,480),b=new C;for(let e=0;e<y.count;e++){let t=R*c(),n=34+c()**2*21;b.position.set(n*M(t),n*L(t),c()*67-9),b.rotation.set(c(),c(),t),b.scale.set(.34+c()*1.7,.34+c()*1.25,1+c()*4),b.updateMatrix(),y.setMatrixAt(e,b.matrix),y.setColorAt(e,new _([16531162,6758879,16767726,2681855,2560064][e%5]))}return r.add(y),{root:r,portal:h,update(e,t,n,i,o){a.tm.value=n,a.res.value.set(i,o),a.tint.value.setHex([16721644,3976959,9512447,16742178,16528521][e]);let s=k(t,-5,-3.6)*(1-k(t,1.7,2.6));a.fade.value=s,r.scale.setScalar(Math.max(.001,s)),r.position.set(0,0,t*31+1.4),r.rotation.z=n*.27,y.rotation.z=-n*.73}}}var G=[16.9,35.9,54.9,72.9,91.9];function Se(e){return G.reduce((t,n)=>t+Number(e>=n),0)}function Ce(e,t){let n=[new f(1,1),new f(1,1)],i=xe(e,n[1].texture),a={a:{value:n[0].texture},left:{value:0},tm:{value:0},px:{value:new u},kick:{value:0}},s=new ee,l=new c(-1,1,1,-1,0,1);return s.add(new r(new o(2,2),new w({uniforms:a,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 v;uniform sampler2D a;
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
  }`}))),Object.assign((r,o,c,u=null,d=!1)=>{let{t:f,low:p}=r,m=Se(f),h=G.findIndex(e=>f-e>=-5&&f-e<2.6);if(e.userData.era=m,h<0&&(m===0||m===5)){c.render(e,o);return}let g=d?24:c.domElement.width,_=d?16:c.domElement.height,v=Math.min(1,Math.sqrt((p?48e4:105e4)/(g*_))),y=(r,i)=>{let a=n[r];a.setSize(Math.max(1,Math.round(g*v)),Math.max(1,Math.round(_*v))),t(i),c.setRenderTarget(a),c.render(e,o)},b=m;try{if(h>=0){i.update(h,f-G[h],f,u?.width??Math.max(1,Math.round(g*v)),u?.height??Math.max(1,Math.round(_*v)));let e=o.position.z>i.root.position.z+.12;b=e?h:h+1,e&&y(1,h+1),i.portal.visible=e,i.root.visible=!0}if(e.userData.era=b,u){t(b),c.setRenderTarget(u),c.render(e,o);return}y(0,b)}finally{i.root.visible=!1,t(m),c.setRenderTarget(u)}a.left.value=b,a.kick.value=r.kick,a.tm.value=f,a.px.value.set(1/n[0].width,1/n[0].height),c.render(s,l)},{warm:e=>e.compileAsync(s,l)})}var K=`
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
`,we=`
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
    float resonant=smoothstep(61.,65.,tm);
    c=mix(c,mix(vec3(.031,.004,.087),vec3(.006,.076,.139),resonant)+.021*cloud,cave);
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
  }`,Te=`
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
`,Ee=`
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
    c+=vec3(.044,.54,.73)*cave*smoothstep(61.,66.,tm)*rim*rim;
    c+=vec3(1.,.34,.056)*.13*smoothstep(80.,82.,tm)*(1.-smoothstep(89.,91.,tm))*top;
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
  }`;function De(){let e={tm:{value:0},pulse:{value:0},dusk:{value:0},cave:{value:0},exitSky:{value:0},travel:{value:0},veil:{value:new _}},t=new w({uniforms:e,vertexShader:Te,fragmentShader:Ee}),n=new r(new E(480,40,22),new w({side:1,depthWrite:!1,uniforms:e,vertexShader:`varying vec3 direction;void main(){direction=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=p.xyww;}`,fragmentShader:we}));return n.renderOrder=10,n.frustumCulled=!1,{ink:t,sky:n,glow:new w({uniforms:e,blending:2,transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 shade; attribute float radius;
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
      }`}),u:e}}var q=12989733,J=16759626,Y=2236212,Oe=2109522,X=7349049,ke=[16750993,16734613,15153530,16763600],Ae=[1088641,3372636,8567651,428425],Z=class{paint;bits=[];lamps=[];state;constructor(e,t=139){this.paint=e,this.state=t}rand=()=>(this.state=Math.imul(this.state,1664525)+1013904223>>>0)/4294967296;block=(e,t,n,r,i,a,o,s=0,c=0,l=0,u=0,d=0)=>{this.bits.push([e,t,n,r,i,a,o,s,c,l,u,d])};glow=(e,t,n,r,i)=>this.lamps.push([e,t,n,r,i]);lantern=(e,t,n,r,i=16745769)=>{this.block(e,t,n,r,r*1.48,r,i,1),this.block(e,t+r*.86,n,r*.92,r*.24,r*.92,Y),this.block(e,t-r*.86,n,r*.92,r*.24,r*.92,q),this.glow(e,t,n,r*5,i)};finish(){let e=new t,n=new b,i=new Float32Array(this.bits.length*2);n.setAttribute(`typeSeed`,new y(i,2));let a=new v(n,this.paint.ink,this.bits.length),o=new C,s=new _;if(this.bits.forEach(([e,t,n,r,c,l,u,d,f,p,m,h],g)=>{o.position.set(e,t,n),o.scale.set(r,c,l),o.rotation.set(h,m,p),o.updateMatrix(),a.setMatrixAt(g,o.matrix),a.setColorAt(g,s.setHex(u)),i.set([d,f],g*2)}),a.frustumCulled=!1,e.add(a),this.lamps.length){let t=[],n=[],i=[],a=[],o=[];this.lamps.forEach(([e,r,c,l,u],d)=>{s.setHex(u);for(let t=0;t<4;t++)n.push(e,r,c),i.push(l),a.push(...s.toArray());t.push(-1,-1,1,-1,1,1,-1,1),o.push(4*d,4*d+1,4*d+2,4*d,4*d+2,4*d+3)});let c=new m;c.setIndex(o),c.setAttribute(`position`,new D(n,3)),c.setAttribute(`uv`,new D(t,2)),c.setAttribute(`shade`,new D(a,3)),c.setAttribute(`radius`,new D(i,1));let l=new r(c,this.paint.glow);l.frustumCulled=!1,e.add(l)}return e}tree(e,t,n,r,i){let a=this.block,o=this.rand,s=i?ke:Ae;a(e,t+2*r,n,r,4*r,r,4727607),a(e-.9*r,t+3*r,n,r*2,.83*r,r,3740968);let c=i?9:5;for(let l=0;l<c;l++){let u=l*2.39,d=(1-l/c)*3.1*r,f=r*(1.9+o()*.94);i?a(e+Math.cos(u)*d,t+r*(3+l*.29),n+Math.sin(u)*d,f,r*(1.5+o()),f,s[l%4]):a(e,t+r*(3+l*1.14),n,d*1.7,r*1.44,d*1.7,s[l%4])}}castle(e,t,n,r,i){let a=this.block;for(let o=0;o<i;o++){let i=t+5*r*o,s=(5.6-o*.65)*r;a(e,i+1.85*r,n,s*1.49,r*3.7,s*1.49,o%2?11021862:15160888),a(e,i+.19*r,n,s*1.84,.5*r,s*1.84,Y);for(let t of[-1,1]){a(e,i+1.98*r,n+t*s*.76,s*1.18,1.52*r,.16*r,J,1),a(e+t*s*.76,i+1.98*r,n,.16*r,1.52*r,s*1.18,J,1);for(let o=-2;o<=2;o++)a(e+o*s*.29,i+2*r,n+t*s*.785,.18*r,2.4*r,.22*r,X),a(e+t*s*.785,i+2*r,n+o*s*.29,.22*r,2.4*r,.18*r,X);for(let o of[-1,1])a(e+t*s,i+3.89*r,n+o*s,r*.65,r*.9,r*.65,J,3),a(e+t*s*.86,i+3.48*r,n+o*s*.86,r*.93,r*.72,r*.93,Oe)}a(e,i+3.23*r,n,s*2.02,.16*r,s*2.02,16756057,1);for(let t=0;t<4;t++)a(e,i+(3.5+t*.43)*r,n,s*(2-.29*t),.49*r,s*(2-.29*t),t%2?2372688:2506330)}let o=t+5*i*r;a(e,o+2.25*r,n,.41*r,r*4.5,.41*r,14190391);for(let t=0;t<4;t++)a(e,o+t*r,n,(2.3-t*.4)*r,r*.37,(2.3-t*.4)*r,J,3);this.glow(e,o+3*r,n,8*r,J)}island(e,t,n,r,i,a){let o=this.block,s=this.rand,c=r/12,l=Math.sign(e),u=[3358809,4408936,5453912,3232369];for(let i=0;i<5;i++){let a=2*r-i*3.5*c;o(e,t-c*(1+i*3),n,a,3.2*c,a*.88,u[i%4])}for(let i=0;i<21;i++){let l=i/21*Math.PI*2,d=(4+17*s())*c,f=e+Math.sin(l)*r*.93,p=n+Math.cos(l)*r*.83;o(f,t-d*.5,p,c*3.7,d,c*3.7,u[i%4]),o(f,t+.45*c,p,c*3.78,c,c*3.78,a?4237700:8896099),i%3==0&&o(f,t-d,p,.44*c,9*c,.45*c,a?7601875:16227042,3)}o(e,t+c*.53,n,1.98*r,c*.99,1.73*r,4763271);for(let i=0;i<5;i++){let o=i*1.29+.2;this.tree(e+Math.cos(o)*r*.73,t+c,n+Math.sin(o)*r*.73,c*(.61+s()*.64),a)}i?this.castle(e,t+c,n,c*(.72+s()*.52),i):this.tree(e,t+c,n,c*2.1,a);let d=e-l*r*1.16;o(e-l*r*.86,t+.95*c,n,8*c,.47*c,c*3.65,4517351,3);for(let e=-1;e<=1;e++){let r=(44+s()*32)*c;o(d,t+c-r*.5,n+e*1.18*c,1.47*c,r,1.19*c,5568495,2),o(d,t+c-r*1.05,n+e*1.18*c,.85*c,r*.06,.84*c,5568495,2)}}gate(e,t,n,r){let i=this.block;for(let a of[-1,1]){i(e+19*r*a,t,n,1.86*r,55*r,2.2*r,q),i(e+19*r*a,t-15*r,n,2.57*r,14*r,2.64*r,Y);for(let o of[16,21,24])i(e+19*r*a,t+o*r,n,2.91*r,.53*r,2.86*r,J,3);i(e+27*r*a,t+24*r,n,9*r,1.4*r,3.61*r,Y,0,0,.24*a);for(let i=0;i<3;i++)this.lantern(e+a*(13+i*2)*r,t+(16-i)*r,n+1.6*r,r*.94)}i(e,t+23*r,n,47*r,1.7*r,3.62*r,Y),i(e,t+21.4*r,n,54*r,1.68*r,2.65*r,q),i(e,t+17.4*r,n,46*r,1.18*r,1.94*r,q),i(e,t+19.2*r,n,3*r,4*r,1.3*r,X),i(e,t+19.2*r,n+.73*r,2.32*r,3.35*r,.35*r,J,3);for(let a=-9;a<=9;a++){let o=14.75+.023*a*a;i(e+1.54*r*a,t+o*r,n+1.3*r,1.61*r,.19*r,.24*r,14719813,0,0,a*.029),a%2==0&&i(e+1.54*r*a,t+(o-.68)*r,n+1.3*r,.47*r,r,.25*r,16772774)}}};function je(e,t){let n=new Z(e,t),r=n.block;for(let e=-6;e<=6;e++){let t=Math.sqrt(1-e*e/46)*5.5;r(0,0,e*1.74,t*1.75,t*2,1.76,Math.abs(e)%3==0?13579558:16770734),e%2==0&&r(0,0,e*1.74+.84,t*1.78,t*2.03,.22,X);for(let i of[-1,1])r(i*t*.89,0,e*1.74,.22,Me(e)*.83,1.72,J,3),e%4==0&&(r(i*1.48,-6.8,e*1.59,.18,7.66,.19,X),n.lantern(i*2.03,-9,e*1.6,.65))}r(0,-10,0,4,.83,15,X),r(0,-10.65,0,3.54,.56,12,Y),r(0,-9,0,3.39,1.38,7.76,16750138,1),r(0,-8.12,0,4.2,.43,9.3,Oe),r(0,-8.85,-5.7,.32,4,.28,X),r(0,-7.41,-5.7,.11,1.14,2.1,q,6);for(let e of[-1,1])r(0,e*2.1,11,1,6,3,q,0,0,0,0,.62*e),r(e*2.1,0,11,6,1,3,Y,0,0,-.32,.62*e);return n.finish()}function Me(e){return e%3==0?1:1.75}function Ne(e,t,n){let r=new Z(e),i=r.block,a=n?100:64,o=2*Math.PI/a;for(let e=0;e<a;e++){let a=o*e,s=Math.cos(a),c=Math.sin(a);for(let e=0;e<2;e++){let n=t*(1+e*.115);i(s*n,c*n,0,.024*t,o*n*1.016,.031*t,e?16748089:16767865,1,0,a)}let l=e%(n?5:4)==0;i(s*t*1.05,c*t*1.05,0,t*(l?.23:.07),t*(l?.04:.013),.045*t,l?J:10111261,3,0,a),l&&(i(s*t*1.22,c*t*1.22,0,t*.071,t*.071,t*.068,16760127,1,0,a+.785),r.glow(s*t*1.22,c*t*1.22,.056*t,t*.36,16738852))}return r.finish()}function Pe(e){let t=new Z(e),n=t.block,r=1604472,i=16770998,a=16074786;for(let e=-8;e<=9;e++){let t=e*1.44,a=8.5-.062*e*e,o=-5.4+.22*Math.cos(e);n(0,o,t,a*1.92,6.9,1.47,604484),n(0,o-3.1,t,a*1.56,2,1.45,i),n(0,o+2.6,t,a*1.72,3.2,1.46,r);for(let i of[-1,1])n(a*.87*i,o+1.93,t,2.12,3,1.38,e%3==0?4639152:r,0,0,-i*.56),n(a*i,o-.12,t,1.3,1.89,1.41,e%2?1140330:1480330,0,0,-i*.31),e%3==0&&n(a*i,o-.12,t,1.43,.31,1.44,J,3,0,-i*.31)}for(let e=0;e<34;e++){let t=e/34,o=4.32*(1-t*.84),s=12.4+e*1.24,c=-5.1-t*6;if(n(0,c,s,1.94*o,o*1.74,1.37,e%2?r:1083528,5),n(0,c-o*.88,s,1.55*o,o*.56,1.36,i,5),n(0,c+o,s,.45*o,o*(e%3==0?1.05:.61),1.33,e%3?a:J,5),e>24)for(let t of[-1,1])n(t*(e-24)*.39,c,s,2.32,1.15,1.42,e%2?a:J,5)}for(let e of[-1,1]){for(let t=0;t<19;t++){let o=e*(6.5+t*.91),s=-3+.084*t,c=-5+.32*t,l=(1-t/23)*(12.62+.36*t);n(o,s,c+l*.5,.96,.53,l,t%3?433302:3786139,4),n(o,s+.31,c+l*.5,.91,.16,l*.74,t%2?3779994:1279101,4),n(o,s,c,1.22,1.06,1.59,t%4?i:J,4),n(o,s,c+l,.92,.6,1.8,t%4?a:J,4),n(o,s,c+l*.73,.94,.87,1.17,16107872,4),t<11&&n(o,s-.2,10+t*.68,1.19,.81,4.2,t%2?r:4241303,4)}for(let t of[-7,6]){n(5*e,-9,t,2.3,5,3.88,r,0,0,e*.51),n(7*e,-11,t-1,2.41,1.92,4.41,5420171);for(let r=-1;r<=1;r++)n(7*e+r*.89,-11.3,t-3.6,.72,1.07,1.81,i)}}n(0,-1.13,0,15,1.72,19.5,X);for(let e=-15;e<=15;e++)n(0,-.175,e*.612,14.18,.35,.599,[8926504,10437426,10505527,9188910][(e+16)%4]);for(let e of[-1,1]){n(6.94*e,-.17,0,.38,.38,19.5,J),n(7.23*e,.87,0,.31,.29,19.6,q),n(7.23*e,1.07,0,.34,.11,19.62,Y),n(7.43*e,-.8,0,.52,.33,19.6,J,3);for(let r=-3;r<=3;r++)n(7.23*e,.03,r*3,.46,2.37,.46,q),n(7.23*e,1.3,r*3,.53,.2,.53,J,3),n(7.61*e,-1.36,r*3,.27,1.67,.76,14037278),r%2!=0&&t.lantern(7.23*e,1.91,r*3,.57);for(let t=-1;t<10;t++)n(e*3.1,.022,t*.85,.35,.03,.35,15972180,0,0,0,.785);n(e*3.47,.018,3.66,.074,.026,10.96,J,3),n(e*5.84,2.49,-5.6,.43,5.08,.43,q),n(e*5.84,5.07,-5.6,1.66,.31,1.71,Y),n(e*5.84,5.37,-5.6,.45,.36,.45,J,3),t.lantern(e*5.84,4.16,-5.6,1);for(let t=0;t<6;t++)n(e*5.84,3.14-t*.38,-5.38,.8,.4,.12,t%3?16538151:J,6,3.46)}n(0,.35,-5.12,10.35,.7,5.2,2371907),n(0,.76,-5.12,10.47,.12,5.27,J,3),n(0,.87,-5.12,10.35,.1,5.2,q),n(0,.94,-5.12,10,.04,5,11089704);for(let e=-11;e<=11;e++)n(e*.42,.4,-2.496,.19,.19,.086,e%2?J:a,1,0,.785);return t.finish()}function Fe(e){let t=new Z(e),n=t.block,r=16771261,i=56e4,a=2805421,o=14695450,s=2887968;n(0,.75,1,9.43,8.35,8.12,i),n(0,2.24,-1.46,8.84,5.51,5,a),n(0,-1.33,-4.05,7.7,3.5,6.21,r),n(0,.22,-4.25,7.5,2.24,5.91,i),n(0,.91,-6.7,7.83,1.38,1.9,a),n(0,-2.74,-4.57,7.7,1.1,5.37,s),n(0,-3.66,-4.28,7.67,1.1,6.16,r),n(0,-4.32,-3.25,6.97,.56,5.17,i),n(0,4.81,-2.25,2.41,2.41,3.52,J,3,0,.785),n(0,4.81,-4.15,1.41,1.41,.4,16074275,1,0,.785);for(let e of[-1,1]){n(e*2.25,1.08,-7.67,1.33,.68,.32,s,0,0,e*.26),n(e*2.86,-2.63,-7.22,.73,1.69,.61,r),n(e*2.88,2.52,-3.97,3.14,2.74,.57,s),n(e*3.14,2.47,-4.28,2.4,1.73,.19,16753947,1),n(e*3.03,2.47,-4.41,.58,1.65,.18,s),n(e*2.68,2.89,-4.54,.42,.42,.13,16772567,1),n(e*3.59,3.89,-4.38,4.16,1.16,.83,r,0,0,e*.39),n(e*4.86,4.45,-4.39,2.27,.64,.98,16729636,0,0,e*.39),t.glow(e*3.1,2.6,-4.68,3.21,16749604);for(let t=0;t<5;t++){let i=1.42-t*.2;n(e*(3.28+t*.69),4.8+t*1.16,.47+t*.71,i,i*1.72,i*1.52,t<3?r:J)}n(e*6.02,6.84,2.1,2.93,.74,.8,r,0,0,e*.41),n(e*7.04,7.76,2.1,.62,1.61,.71,J);for(let t=0;t<10;t++){let r=t*.362;n(e*(4.4+Math.sin(r)*1.6),.2+Math.cos(r)*5.12,1,2.2,2.29,6.7,t%2?o:16745262,0,0,e*(r-.42)),n(e*(4.8+Math.sin(r)*1.87),.2+Math.cos(r)*5.7,2.48,1.44,1.73,5.22,t%2?J:o,0,0,e*(r-.42))}for(let t=0;t<25;t++){let i=-6.66+t*.56,a=3.76+Math.sin(t*.067)*10,o=-.7-1.42*Math.sin(t*.36);n(a*e,o,i,.77,.41,.88,r,4,0,0,-e*.54)}n(e*13.8,-1.69,7.31,1.36,1.9,2.1,o,4)}return t.finish()}var{PI:Ie,sin:Q,cos:Le,max:Re,min:ze}=Math,Be=e=>Re(0,ze(1,e)),$=(e,t,n)=>{let r=Be((e-t)/(n-t));return r*r*(3-2*r)},Ve=(e,t,n)=>e+(t-e)*n,He=e=>e*13+45*$(e,9,16)+105*$(e,52,61)+140*$(e,83,98),Ue=e=>41*($(e,49,60)-$(e,71,81)),We=e=>20*$(e,0,9)+24*$(e,23,29)-22*$(e,35,43)+23*$(e,76,90);function Ge(e){let t=new Z(e,151),n=t.block,r=t.rand,i=[2629702,2301520,4531287,1253700,1384509];for(let e=0;e<32;e++){let a=(e-16)*10,o=5-5*Math.cos((e-16)*.19);for(let s of[-1,1]){let c=s*(47+r()*10);n(c,3,a,14+r()*9,113,11,i[e%5]),n(c*.71,3,a,3+r()*8,101,8,i[(e+2)%5]),n(0,s*(57+o)+3,a,116,26,10.2,i[(e+1)%5]);for(let c=0;c<8;c++){let l=2+r()*8,u=3+r()*17,d=(c-3.5)*9+2*r();if(n(d,s*(43+o-u*.5)+3,a,l,u,7.3,i[(e+c)%5]),r()>.44){let i=(e+c)%3==0?13129213:2750177,l=r()*.4-.2;n(d,s*(41+o-u)+3,a,1.37,7,1.61,i,3,0,l),n(d-1.42,s*(41+o-u)+3.6,a,.82,4,.86,i,3,0,l+.28),t.glow(d,s*(41+o-u)+3,a+1,12,i)}}if(e%2==0){let r=e%4?4390878:16734667;n(s*31,-15+19*Q(.58*e),a,6,6,4,r,3,0,.785),t.glow(s*30,-15+19*Q(.58*e),a,13,r)}for(let e=0;e<4;e++){let e=r()*39-17;n(s*(29+r()*5),e,a+r()*7,.18+r(),.43+r()*.3,.68,9501934,1)}}}return t.finish()}function Ke(e,t){let n=new Z(e,t+936),r=n.rand,i=n.block;for(let e of[-1,1]){let a=t%4!=2,o=13+r()*6,s=7+r()*18-8*e;n.island(e*(65+r()*11),s,r()*42-23,o,3+t%3,a),n.island(e*(49+r()*11),s-24,38+r()*9,5+r()*4,0,!a),n.island(e*(106+r()*43),s-30,-47,27,t%2==1?4:0,a);for(let t=0;t<13;t++){let n=e*(52+t*4+qe(r)),a=4*qe(r),o=qe(r)*3+20,s=r()*3.1+.91;i(n,o,a,s,s*.65,s,2375766),i(n,o+.39*s,a,s*1.04,s*.15,s*1.05,6337418)}for(let t=0;t<8;t++){let n=e*(137+t*6),a=r()*56+16,o=r()*110-55,s=10+r()*23;i(n,a-88,o,s,135,s,2708854),i(n,a-15,o,s*.88,14,s*.88,5734792),i(n,a-6,o,s*.74,7,s*.74,11460062)}}return n.finish()}function qe(e){return e()*20-10}function Je(e){let t=new Z(e,108);for(let e=0;e<260;e++){let n=(e%2?1:-1)*(37+62*t.rand()),r=t.rand()*59-18,i=t.rand()*295-188,a=.35+t.rand()*1.14;t.block(n,r,i,a,a*1.44,a,e%3==0?16662301:16746534,7,6*t.rand()),t.block(n,r-a*.82,i,a*.72,a*.18,a*.72,6822696,7,6*t.rand())}return t.finish()}function Ye(e){let t=new m,n=new Float32Array(2040);for(let e=0;e<n.length;e++)n[e]=Math.sin(e*315.17+.153)*7383.23%1;t.setAttribute(`position`,new T(n,3));let r=new h(t,new w({uniforms:e.u,depthWrite:!1,transparent:!0,vertexShader:`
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
      }`}));return r.frustumCulled=!1,r}function Xe(){let n=new ee,r=De(),i=r.u;n.name=`Пять ветров`,n.background=new _(6072266);let a=Pe(r),o=Fe(r),s=new t,c=Ne(r,6.52,!1);c.position.set(0,3,-8.51),s.add(a,o,c);let l=[`five`,`mellsher`].map((e,t)=>{let n=new ae(ie(e));return n.root.position.set(t?2.16:-2.16,.96,-4.67),n.root.scale.setScalar(2.94),n.groundY=.96,n.dance=t?0:4,s.add(n.root),n}),u=Ye(r);n.add(s,r.sky,u);let f=new e(16773342,16755636,1.6),p=new d(16770758,1.95);p.position.set(-4,7,8);let m=new d(7536639,1.53);m.position.set(1,2,-4),n.add(f,p,m);let h=Array.from({length:8},(e,t)=>Ke(r,t)),g=[6.3,12.4].map(e=>{let t=new Z(r);return t.gate(0,0,0,1.89),{start:e,obj:t.finish()}}),v=Array.from({length:6},(e,t)=>je(r,t+1)),y=Ge(r),b=Je(r),x=Ne(r,33,!0),S=Ne(r,26,!0),C=new t;C.add(...h,...g.map(e=>e.obj),...v,b,x,S);let w=new t,T=new t,E=new t,D=new t;n.add(C,y,w,T,E,D);let te=ue(C,T,D,E),O=_e(w),k=ve(w,1),A=ye(T),j=be(E),M=se(T),N=ce(n),re=le(E),P=0;function F(e){w.visible=e===1,T.visible=e===2,y.visible=D.visible=e===3,E.visible=e===4,r.sky.visible=e===0||e===3||e===5,C.visible=e===0||e===5,c.visible=C.visible,u.visible=P<103.5&&e!==2,e===2?(p.color.setHex(10145775),f.color.setHex(7907788),m.color.setHex(8649468)):e===4?(p.color.setHex(16764025),f.color.setHex(16227444),m.color.setHex(16748099)):(p.color.setHex(16772559).lerp(I.setHex(16749418),i.dusk.value),f.color.setHex(16772060).lerp(I.setHex(16755636),i.dusk.value),m.color.setHex(7728639).lerp(I.setHex(16406995),i.dusk.value))}let oe=Ce(n,F),I=new _;function L(e){let t=Math.max(0,e.t),n=$(t,12,25)*(1-$(t,33,45))*.95+$(t,48,57)*(1-$(t,72,81))+$(t,84,96),r=$(t,52,60)*(1-$(t,71,79)),a=$(t,91,100.8),u=He(t);i.tm.value=t,i.cave.value=r,i.pulse.value=e.kick,te(e,u),i.dusk.value=n,i.travel.value=u,i.exitSky.value=a,i.veil.value.setHex(16764583).lerp(I.setHex(7576782),$(t,28,44)).lerp(I.setHex(16749159),$(t,74,82)).lerp(I.setHex(5981307),n).lerp(I.setHex(3284839),r).lerp(I.setHex(1512762),a),p.color.setHex(16772559).lerp(I.setHex(16749418),n),f.color.setHex(16772060).lerp(I.setHex(13225471),n),m.color.setHex(7728639).lerp(I.setHex(16406995),n);for(let t of l)t.beat=e.beat,t.update(e.dt);o.position.set(1.34*Q(t*.71),-3.67+1.12*Q(t*1.7),-16),o.rotation.set(.052*Q(t*1.17),-.18*Q(t*.71),.061*Q(t*2.7)),c.rotation.z=u*.019,c.visible=t<53||t>73;let d=Ue(t)-We(t);h.forEach((n,i)=>{let a=u-i*105,o=a-840*Math.floor((a+420)/840);n.position.set(Q((i+t*.05)*2)*3,d+3*Q(i+t*.48),o),n.visible=Math.abs(o)<(e.low?200:295)&&r<.994});for(let{start:e,obj:t}of g)t.position.set(0,-2.7,u-He(e)),t.visible=Math.abs(t.position.z)<207&&r<.97;if(y.scale.set(1.38,1.44,1.42),y.scale.multiplyScalar(1+$(t,60.9,65.2)*.49),y.position.set(0,0,9*(t-64)),y.visible=t>48&&t<82,v.forEach((e,n)=>{let i=n===5?-1:n%2?1:-1,a=(t-[8,20,27,31,43,82][n])*(n%2?9:15);e.position.set(i*(48+3*Le(t*.27+n)),7+8*Q(n*3.1+.62)+3*Le(t*.63+n),a),e.rotation.set(.028*Q(t),i*.17,.084*Le(t*.67)),e.visible=Math.abs(a)<155&&r<.5}),b.position.set(0,(t-26)*1.6,(t-26)*12),b.visible=t>5&&t<49,x.position.set(0,0,u-He(96.5)),S.position.set(0,0,x.position.z-4.3),x.rotation.z=t*.39,S.rotation.z=-t*.31,S.visible=x.visible=t>83&&t<103,s.position.y=-$(t,100,105.6)*73,C.position.y=-$(t,99,105.6)*116,P=t,t>=11.9&&t<38.6){let n=t-G[0];O(n,e.kick,e.low),k(n)}t>=30.89&&t<57.6&&A(t-G[1]),t>=67.89&&t<94.6&&j(t-G[3]),M(t-G[1]),N(t),re(t-G[3]),F(Se(t))}return{scene:n,update:L,render:oe,warm:oe.warm,spawn:(e,t)=>{t.set(0,0,6.34)},ground:(e,t)=>{t.x=ne.clamp(t.x,-5.38,5.38),t.z=ne.clamp(t.z,-1.69,8.31),t.y=0},focus:(e,t)=>{t.set(0,3.55+$(e,98,105)*13,-4.67)},ride(e,t){return e<99.94?!1:(t.set(0,-$(e,100,105.6)*73,6.34),!0)},takeover:e=>e<2.1||e>=6.4&&e<10.42||G.some((t,n)=>(n===0||n===3)&&e-t>=-4.45&&e-t<2.15)||e>=21&&e<32.45||e>=42&&e<50||e>=57.05&&e<63||e>=79&&e<84.6||e>=93,director:Ze}}function Ze({t:e,aspect:t,kick:n},r){let i=Be((1.66-t)/1.01),a,o,s,c=(t,c,l,u)=>{let d=Be((e-t)/(c-t));a=l,o=u,s=Ve(d,d*d*(3-2*d),.46);let f=e=>Ve(a[e]??0,o[e]??0,s),p=f(3),m=f(4),h=f(5),g=f(0),_=f(1),v=f(2);i>.01&&(g+=(g-p)*.29*i,_+=(_-m)*.12*i,v+=(v-h)*.26*i),r.position.set(g,_,v),r.lookAt(p,m,h),r.rotateZ(f(7)),r.fov=f(6)+i*17-n*.34},l=G.findIndex(t=>e-t>=-4.45&&e-t<2.15);if(l>=0){let t=G[l],n=l%2?1:-1,r=[4*n,10,17,0,1,-22,62,.036*n],i=[18*n,10,23,0,0,-26,66,-.13*n];(l===0||l===2||l===4)&&e<t-1.47?c(t-4.45,t-1.47,[38*n,8,14,0,-2,-18,72,.086*n],i):e<t?c(t-(l%2?4.45:1.47),t,i,r):c(t,t+2.15,r,[-5*n,4.2,10,0,5,-12,55,-.076*n])}else if(e<6.4)c(0,6.4,[-4.6,1.76,6.8,0,3.8,-4.6,53,.037],[2.5,4.36,12.6,0,3.86,-6,51,-.029]);else if(e<12.45)c(6.4,12.45,[19,6,-36,0,-1,-11,66,.074],[24,11,11,0,1.6,-8,64,-.043]);else if(e<21)c(15.2,21,[-6,9,20,0,6,-14,61,.05],[3,4,8,0,5,-11,52,-.04]);else if(e<25.1)c(21,25.1,[6,8,9,0,14,-38,46,-.085],[-4,10,3,0,17,-38,41,.035]);else if(e<28.6)c(25.1,28.6,[-9,14,2,0,17,-38,48,.124],[5,11,5,0,16,-38,41,-.09]);else if(e<32.45)c(28.6,32.45,[8,12,8,0,17,-38,46,-.057],[-4,7,14,0,12,-32,56,.072]);else if(e<39.4)c(34.3,39.4,[0,4.6,9,0,5.5,-11,54,0],[-10,12,25,0,3,-10,62,-.09]);else if(e<42)c(39.4,42,[4,2.6,5,1.6,3.95,-5,48,-.02],[-1,4,6,1,3.66,-5,49,.028]);else if(e<46)c(42,46,[-27,3,15,-26,-5,-34,61,.12],[-16,11,7,10,1,-29,66,.04]);else if(e<50.45)c(46,50.45,[-14,12,23,10,3,-29,67,-.05],[-9,7,25,17,3,-14,68,.08]);else if(e<60.6)c(57.05,60.6,[-16,2,-42,0,-2,-12,56,.082],[7,-.4,-36,0,-2,-13,62,-.06]);else if(e<63)c(60.6,63,[-8,7,19,0,3,-5,65,-.08],[8,8,20,0,2,-5,71,.12]);else if(e<68.5)c(63,68.5,[3.23,1.95,6.3,0,3.9,-4.67,53,.026],[-7.65,7.59,18.3,-.24,4.94,-17,73,-.143]);else if(e<76.2)c(71.3,76.2,[4,9,24,0,7,-16,59,.09],[-4,3.8,11,0,6,-13,55,-.06]);else if(e<79)c(76.2,79,[-3.61,2.2,5.2,0,4,-4.7,53,.066],[3.58,4.4,6.1,.47,3.66,-4.7,53,-.1]);else if(e<84.6)c(79,84.6,[21,16.3,28,0,8,-33,58,.047],[-23,9,20,0,9,-38,63,-.12]);else if(e<90.2)c(84.6,90.2,[-3.8,4.51,11.3,0,4.6,-7.7,58,.04],[4.61,3.05,5.66,0,3.89,-4.69,52,-.04]);else if(e<97.6)c(90.2,97.6,[4,4.6,12,0,7,-15,55,-.04],[0,9.76,20.36,0,2.8,-7,61,0]);else{let t=$(e,97.6,102.8),n=$(e,100.38,105.596);r.position.set(0,9.76+8.8*t,20.36+13.8*t),r.lookAt(0,2.8+16.8*t+68*n,-7),r.rotateZ(t*Ie),r.fov=61+14*Q(t*Ie)-13*n+i*17}}export{Xe as buildArchipelago};