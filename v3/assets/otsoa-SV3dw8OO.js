import{A as e,H as t,K as n,T as r,Y as i,at as a,b as o,h as s,it as c,l,ot as u}from"./three-CYMx6biW.js";import{a as d,d as f,f as p,h as m,l as h,m as g,t as _,u as v}from"./craft-aruXjDVc.js";var y=1051687,b=16774352,x=16767801,S=15739495,C=1306354;function w(e=!1){return new c({defines:e?{CITY:1}:{},vertexShader:`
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
  }`})}function T(t,r){let i=[],a=new n;function o(e,t,n,r,o,s,c,l=0,u=0){a.position.set(e,t,n),a.rotation.set(0,u,l,`YXZ`),a.scale.set(r,o,s),a.updateMatrix(),i.push([a.matrix.clone(),c])}function c(){let n=new e(new l,r,i.length);return i.forEach(([e,t],r)=>{n.setMatrixAt(r,e),n.setColorAt(r,new s(t))}),t.add(n),n}return{box:o,end:c}}function E(e){let n=w(!0),i=f(1457),o=[3154790,2505589,7153524,4671912,1978984,1660811],s=[C,S,x,14893311,b],c=Array.from({length:10},(t,a)=>{let c=new r;e.add(c);let{box:l,end:u}=T(c,n);l(0,-38,0,85,1,47.98,2104388);for(let e of[-1,1]){for(let t=0;t<4;t++){l(e*(3+6*t),-37.43,0,.26,.08,47.82,7958422);for(let n=0;n<4;n++)l(e*(6+t*6),-37.4,n*12-18,.33,.09,4,16767919)}l(e*31,-35.61,0,9,3.8,47.98,6771347),l(e*31,-33.5,0,7,.55,47.98,y);for(let t of[-1,1])l(e*31+t*2.7,-33.11,0,.39,.39,47.98,x);for(let t=0;t<3;t++){let n=t*14-17,r=s[(t+a)%s.length];l(8*e,-36.4,n,3.7,1.8,7.2,r),l(8*e,-35.26,n,3.4,.8,4,y);for(let t of[-1,1])l(8*e+t,-36.19,n+3.67,.88,.55,.18,b)}for(let t=0;t<3;t++){let u=e*(56+t*33+i()*2),d=(i()-.5)*4,f=(t===0?37:80)+i()*63+t*7,p=22+i()*8,m=30+i()*5,g=o[(a+t+(e===1?2:0))%6],v=s[(a+t+ +(e===1))%5];if(l(u,(f-40)*.5,d,p,f+40,m,g),l(u,f,d,p+.96,1.13,m+1,y),l(u,f+.78,d,p+.87,.48,m+.9,v),l(u,f+4.4,d,p*.73,6.8,m*.76,5056620),l(u,f+8.1,d,p*.76,.43,m*.79,x),l(u,f+10.2,d,7,4.1,10,y),l(u,f+19,d,.44,18,.44,3543877),l(u,f+28,d,.83,1.2,.83,S),!(t>0)){for(let e of[-1,1])l(u+e*p*.47,f*.5-20,d+m*.502,1.53,f+40,.82,y),l(u+e*p*.47,f*.5-20,d+m*.502+.43,.49,f+40,.22,v);for(let e=0;e<4;e++)l(u,f-2.6-e*13,d,p+.73,1.41,m+.72,4662375);for(let t=-1;t<=1;t++)l(u-e*(p*.5+.27),6,d+t*11,.66,Math.min(67,f*1.35),.94,v);if(a===2&&e===-1||a===5&&e===1||a===8&&e===-1){let t=new r;t.position.set(e*40,24,0),t.rotation.y=-e*_/2,c.add(t);let i=T(t,n);i.box(0,0,0,38,10,.95,y);for(let e of[-1,1])i.box(0,4.98*e,.49,38,.33,.42,v),i.box(18.83*e,0,.49,.35,10,.42,v);for(let e of[-1,1])i.box(0,e*3.6,-2.36,26,.36,4,y);i.end(),h(t,`ОТСО-СИТИ`,36,7.7,0,.4,.59,`#fff484`,`#231541`)}else{l(u,17,d+m*.5+.52,11.8,26.7,.8,y),l(u,17,d+m*.5+1,11,26,.42,v),l(u,17,d+m*.5+1.35,6.6,6.6,.24,y,.785),l(u,17,d+m*.5+1.51,3.7,3.7,.19,b,.785);for(let e of[-1,1])for(let t=0;t<3;t++)l(u,17+(7+t*1.72)*e,d+m*.5+1.44,7-t*1.65,.62,.27,y)}}}}return u(),c}),l=T(e,n);l.box(0,-39.55,-321,89,2.4,219,13587846);for(let e=0;e<34;e++){let t=10+23*i();Math.abs(e-16.5)<6.5||l.box((e-16.5)*6.7,t*.5-40,-392-i()*17,7.8,t,16,5581430)}l.end();let d=new a;d.moveTo(-92,-52);for(let e=-16;e<=16;e++)d.lineTo(e*5.7,-9+p(e*.67)*5+i()*4);return d.lineTo(92,-52),d.closePath(),v(e,new u(d),new t({color:15895966}),0,0,-410),(e,t)=>{for(let n=0;n<c.length;n++){let r=-78-n*48+e*20,i=r-480*Math.floor((r+355)/480);c[n].position.z=i,c[n].visible=i>(t?-243:-340)&&i<106}}}var D=[6.05,9.74,13.66];function O(e){let t=0;for(let n=1;n<D.length;n++)Math.abs(e-D[n])<Math.abs(e-D[t])&&(t=n);return t}function k(t,a,u,f){let m=a>0,h=m?1343231:16722480,S=m?C:x,w=m?3222665:10293571,T=new r;t.add(T);let E=new r,k=[];function A(e,t,r,i){let a=new n;return a.position.set(t,r,i),e.add(a),a}function j(e,t,n,r,i,a,o,s,c=0){let l=A(e,t,n,r);l.scale.set(i,a,o),l.rotation.z=c,k.push({joint:l,color:s})}j(E,0,0,0,2.38,3,1.52,w),j(E,0,.68,0,2.99,1.9,1.82,h),j(E,0,1.6,0,2.7,.48,1.77,S),j(E,0,-1.31,0,2.41,.7,1.48,y),j(E,0,-.92,0,2.48,.39,1.58,S),j(E,0,-.94,.83,.68,.58,.22,b),j(E,0,.52,1,1.25,1.25,.25,y,_/4),j(E,0,.52,1.16,.93,.93,.13,S,_/4),j(E,0,.52,1.27,.23,.64,.15,b,m?-.62:.3);let M=A(E,0,1.84,.12);j(M,0,1.33,0,2.43,2.42,2.25,h),j(M,0,1.37,1.13,2.49,.96,.31,y),j(M,0,.44,1.14,1.46,.56,.14,w),j(M,0,2.29,1.11,.48,.48,.23,S,_/4);for(let e of[-1,1])if(j(E,e*1.03,1.04,.95,1.25,.35,.21,b,e*.43),j(E,e*.88,-.44,.75,.49,.5,.16,h),j(M,e*.58,1.37,1.33,.84,.39,.18,S,.28*e),j(M,e*.62,1.39,1.44,.51,.23,.08,b,.28*e),j(M,e*1.27,1.22,0,.41,1.13,1.38,w),j(M,e*1.49,1.32,.08,.23,.76,.76,S,_/4),m)j(M,e*1.39,2.6,-.42,.49,2.52,.83,S,-.27*e),j(M,e*1.52,2.37,-.83,.52,2,.56,b,-.27*e);else for(let t=0;t<3;t++){let n=(t+.5)*.49;j(M,e*p(n)*2.12,1.4+d(n)*2.12,-.45,.63,1.84,.61,t%2?h:S,-n*e)}let N=[-1,1].map(e=>{let t=A(E,e*1.67,1.14,0),n=A(t,0,-1.73,0);j(t,0,-.68,0,1.04,2,1.25,y),j(t,0,-.04,0,1.35,1.12,1.71,h),j(t,0,.33,0,1.46,.28,1.76,S),j(n,0,-.7,0,1.31,1.7,1.54,h);for(let e=0;e<2;e++)j(n,0,-.34-e*.36,0,1.4,.21,1.6,e?S:b);j(n,0,-1.73,0,1.49,1.09,1.53,S);for(let e=0;e<3;e++)j(n,e*.45-.45,-1.95,.74,.38,.54,.24,b);j(n,-e*.7,-1.53,.39,.36,.78,.79,w);let r=A(E,e*.68,-1.42,0),i=A(r,0,-1.95,0);return j(r,0,-.89,0,1.15,2.1,1.36,y),j(r,e*.57,-.8,0,.18,1.57,.79,h),j(i,0,-1.04,0,1.16,2.47,1.28,w),j(i,0,-.28,.38,1.28,.97,1.12,h),j(i,0,-1.77,0,1.25,.44,1.38,S),j(i,0,-2.31,.27,1.29,.89,1.98,h),j(i,0,-2.74,.27,1.31,.22,2.02,y),{arm:t,elbow:n,thigh:r,knee:i,s:e}}),P=new e(new l,u,k.length);k.forEach(({color:e},t)=>P.setColorAt(t,new s(e))),P.frustumCulled=!1,P.instanceMatrix.setUsage(o),T.add(P);let F=v(T,new i(1,1,16,24),new c({side:2,uniforms:{time:f,tint:{value:new s(h)},trim:{value:new s(S)}},vertexShader:`varying vec2 p;uniform float time;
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
   }`}));return F.frustumCulled=!1,T.scale.x=a,e=>{let t=e-D[O(e)],n=g(e,.7,4.52),r=g(e,15.2,17.92),i=g(t,-1.08,-.075)*(1-g(t,.1,.79)),o=g(t,.05,.79)*(1-g(t,.79,1.75)),s=g(t,-1.42,-.75)*(1-g(t,-.75,-.24)),c=16+1.8*p(e*1.69),l=(13.25+1.97*p(e*2.15+a)+2.82*o+4.4*s)*(1-i)+6.33*i;T.position.set(a*l,c+(1-i)*a*(4.4*d(e*2.2)+2*o)+r*90+91*(1-n),-38+(1-i)*a*5*d(e*2.11)-75*(1-n)-42*r),T.visible=n>.06&&r<.98,E.rotation.z=.69+.16*p(e*3)*(1-i)-.91*o-.41*s,E.rotation.y=-.23+.14*p(e*2),M.rotation.y=-.39-.22*s,M.rotation.z=-E.rotation.z*.51;for(let{arm:t,elbow:n,thigh:r,knee:a,s:o}of N){let c=o===-1;t.rotation.z=c?-1.26-.16*p(e*4)-1.04*i+.75*s:.92+.48*p(e*3)+.21*i,n.rotation.z=c?(-1.28+.32*p(e*3))*(1-i):-.87-.5*p(e*3.1),t.rotation.x=c?-.34*(1-i):-.32,r.rotation.z=c?-.63+.42*d(e*3)-.35*i:.42+.37*p(e*3.3),r.rotation.x=c?-.72:.12,a.rotation.z=.65+.35*p(e*2+o),a.rotation.x=.64}E.updateMatrixWorld(!0);for(let e=0;e<k.length;e++)P.setMatrixAt(e,k[e].joint.matrixWorld);P.instanceMatrix.needsUpdate=!0}}function A(o){let _=[`БАМ!`,`КРАК!`,`БУМ!`],w=new r;o.add(w);let T=_.map((e,t)=>{let n=new r;w.add(n);for(let[t,r,i]of[[11.1,.18,`#160d31`],[10.5,.21,`#fff688`]]){let a=h(n,e,t,5.21,0,0,r,i);a.material.transparent=!1,a.material.alphaTest=.42,a.material.depthWrite=!0}return n.rotation.z=t===1?-.13:.18,n}),E=f(9927);function k(e,n,r){let i=new a;for(let e=0;e<40;e++){let t=m*e/40,r=n*(e%2?.54:.89+.19*p(81*e)),a=d(t)*r*1.3,o=p(t)*r*.82;e?i.lineTo(a,o):i.moveTo(a,o)}return i.closePath(),v(w,new u(i),new t({color:e}),0,0,r)}k(y,10,-.3),k(x,9.3,-.25),k(S,7.77,-.2),k(y,6.2,-.12);let A=v(o,new i(90,53),new c({transparent:!0,depthWrite:!1,uniforms:{life:{value:0}},vertexShader:`varying vec2 p;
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
    }`})),j=new e(new l,new t,65);j.frustumCulled=!1,o.add(j);let M=new n,N=Array.from({length:65},(e,t)=>(j.setColorAt(t,new s([b,x,C,S,y][t%5])),[m*E(),E()*9+13,E()*8+2,E()*2+.43]));return(e,t,n)=>{let r=O(e),i=e-D[r],a=Math.max(0,i),o=16+1.8*p(D[r]*1.69),s=i>-.1&&i<1.17;if(w.visible=i>-.005&&i<.88,j.visible=i>0&&s,A.visible=s,s){w.position.set(0,o+.65+a*5,-34+a*3),w.scale.setScalar((.08+.75*g(i,0,.117)-.16*g(i,.117,.37)+.067*t)*(1-g(i,.55,.88))),w.rotation.z=.1*p(a*12)*Math.exp(-a*3),T.forEach((e,t)=>{e.visible=t===r}),A.position.set(0,o,-45),A.material.uniforms.life.value=a,j.count=n?38:65;for(let e=0;e<j.count;e++){let[t,n,r,i]=N[e],s=2+n*(1-Math.exp(-a*3));M.position.set(s*d(t),o+s*p(t)-a*a*6,-37+r*a),M.rotation.set(0,.35*p(a*5+t),t+a*.63);let c=1-g(a,.35,1.1);M.scale.set(c*i,c*.34,c*.19),M.updateMatrix(),j.setMatrixAt(e,M.matrix)}j.instanceMatrix.needsUpdate=!0}}}function j(e){let t={value:0},n=E(e),r=w(),i=k(e,-1,r,t),a=k(e,1,r,t),o=A(e);return(e,r,s)=>{t.value=e,n(e,s),i(e),a(e),o(e,r,s)}}export{j as metropolis};