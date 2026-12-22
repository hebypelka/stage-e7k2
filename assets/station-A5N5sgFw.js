import{E as e,Q as t,U as n,V as r,X as i,Z as a,at as o,b as s,bt as c,d as l,et as u,h as d,j as f,l as p,m,mt as h,ot as g,st as _,w as v,yt as y,z as b}from"./three-CELYSnVo.js";import{_ as x,b as S,c as C,d as w,f as T,g as E,h as D,l as O,m as k,p as A,v as j,x as M,y as N}from"./index-BbySycgq.js";function P(e,t,n){let r=new _({uniforms:{t,night:n},vertexShader:`varying vec2 p;varying vec3 world;
    void main(){p=position.xy;world=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,fragmentShader:`varying vec2 p;varying vec3 world;uniform float t,night;
    float line(float d,float w){return 1.-smoothstep(w,w+.032,abs(d));}
    void main(){
      float r=length(p),a=atan(p.y,p.x);
      float grooves=.5+.5*cos(r*75.+cos(a*19.)*7.);
      float star=pow(.5+.5*cos(a*24.-r*2.),5.)*.41+.59*grooves;
      vec3 c=mix(vec3(.006,.015,.025),vec3(.012,.097,.119),star);
      c*=.77+.23*sin(2.*a+.31)*cos(r);
      vec2 h=normalize(cameraPosition-world).xy;
      float l=dot(p,vec2(.68,.75))+.46-3.1*dot(h,vec2(.93,.43));
      float glint=.104*exp(-abs(l)*1.31)+.032*exp(-abs(l+.63)*12.);
      vec3 gold=vec3(.806,.438,.132);
      c+=gold*(line(r-2.67,.008)*.41+line(r-2.26-.26*cos(12.*a),.009)*.31+line(r-.57,.014)*.64);
      c+=gold*line(r-1.96,.008)*.17;
      vec2 sub=p+vec2(0.,1.32);
      c+=gold*line(length(sub)-.51,.018);
      c+=gold*line(length(sub)-.38,.018)*smoothstep(.0,.45,cos(atan(sub.y,sub.x)*16.));
      c+=vec3(.22,.72,.95)*night*exp(-10.*abs(r-2.45));
      c+=glint*vec3(.88,.911,1.)*(.44+.56*smoothstep(-3.,3.,p.y));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`});E(e,new m(4.23,96),r,0,0,.03);let i=w(e);for(let e=0;e<48;e++){let t=M*e/48;i.orb(4.26*j(t),4.26*T(t),.177,e%4?.04:.088,14260054)}i.rod(O(0,0,.29),O(0,0,.64),.25,16561232),i.rod(O(0,0,.65),O(0,0,.69),.109,2503492),i.end()}function F(e,t){let n=x(30319),r=1582892,i=13736542,a=w(e,8),o=w(t,10);for(let e of[-1,1]){for(let t=0;t<10;t++){let n=5.92*e,o=26-t*9;for(let e of[.23,.57,2.74,3.18,4.04]){let t=e===3.18||e===4.04?.328:e<.55?.26:.148;a.rod(O(n,e-.07,o),O(n,e+.07,o),t,e===2.74||e===.57?i:r)}a.rod(O(n,4.07,o),O(n,4.31,o),.38,r,!1,.083),a.orb(n,4.36,o,.075,i),a.rod(O(n,2.88,o),O(n,3.19,o),.123,r,!1,.314);for(let e=0;e<4;e++){let t=M*e/4+.785,i=O(n+.323*T(t),3.22,o+.323*j(t));a.rod(i,i.clone().add(O(0,.82,0)),.019,r)}}for(let t=0;t<92;t++){let r=30-t;for(let t of[-1,1]){let n=10*e+1.63*t;a.box(n,-.256,r,.55,.084,.34,4732466);for(let e of[-1,1])a.box(n+.19*e,-.196,r,.097,.11,.14,9666666)}for(let t=0;t<9;t++){let i=10*e+(n()-.5)*5.84;a.box(i,-.47,r+.31+n()*.32,.16+.22*n(),.1+n()*.16,.18+n()*.19,[4798516,4668732,6771794,4076338][t%4],n()*.67,n()*3)}}for(let t=0;t<8;t++){let a=18*t;for(let t=-4;t<4;t++){let s=a+t*2+1;o.box(2.38*e,3.21,s,.09,.067,1.65,r),o.box(2.38*e,2.91,s,.092,1.54,.064,r),o.box(2.39*e,2.16,s,.12,.08,1.63,i);let c=n()*.39+.06;for(let t of[-1,1])o.box(2.375*e,2.91,s+(.734-c*.5)*t,.03,1.26,c,9846827);for(let t of[-.61,.61])o.box(2.336*e,1.07,s+t,.065,.091,.087,i),o.box(2.364*e,4.82,s+t,.079,.12,.089,r)}for(let t of[-1,1]){let n=a+t*6.28;o.rod(O(1.38*e,.22,n),O(2.22*e,.22,n),.43,r),o.rod(O(2.24*e,.22,n),O(2.34*e,.22,n),.24,i)}for(let t of[-5,0,5]){o.box(e*1.1,4.87,a+t,1.22,.31,1.9,1451819);for(let n=0;n<5;n++)o.box(e*1.1,5.04,a+t-.61+.29*n,1.11,.07,.07,5454128)}}}a.end(),o.end()}function I(e,n,s){let l=new i,u=O(),d=O(),f=new a,p=new y,m=new y,h=new r,g=new c(1,1,{colorSpace:o}),v={t:n,night:s,view:{value:h},reflection:{value:g.texture},enabled:{value:0}},b=E(e,new t(13.9,95),new _({uniforms:v,vertexShader:`varying vec3 w; varying vec4 at;uniform mat4 view;
 void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;at=view*p;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec3 w;varying vec4 at;uniform float t,night,enabled;
 uniform sampler2D reflection;
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 float n(vec2 p){vec2 k=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(k),hash(k+vec2(1,0)),f.x),mix(hash(k+vec2(0,1)),hash(k+1.),f.x),f.y);}
 void main(){
  vec2 p=w.xz;
  vec2 grid=p*vec2(.72,.49);grid.y+=step(1.,mod(floor(grid.x),2.))*.5;
  float salt=hash(floor(grid));
  vec2 tile=abs(fract(grid)-.5);
  float seam=smoothstep(.486,.499,max(tile.x,tile.y));
  float patches=n(p*vec2(.56,1.33))+n(p*vec2(1.43,4.6))*.25;
  float wet=smoothstep(.31,.78,patches);
  vec2 grain=vec2(n(p*vec2(6.,16.)),n(p.yx*vec2(11.,9.)))-.5;
  vec3 ray=normalize(w-cameraPosition);
  float grazing=pow(max(0.,1.-abs(ray.y)),3.);
  vec3 c=mix(vec3(.033,.06,.073),vec3(.11,.149,.158),salt);
  c*=mix(1.,.51,night);
  float path=pow(abs(cos(p.x*.535)),19.)*(.44+.56*pow(.5+.5*cos(.7*p.y),2.));
  float shade=smoothstep(.05,.13,abs(fract((p.y-p.x*.47)/8.)-.5));
  c+=vec3(.81,.37,.11)*path*(.44+grazing+.12*grain.x);
  c*=.64+.36*shade;
  float brass=2.-smoothstep(.013,.046,abs(abs(p.x)-4.95))-smoothstep(.009,.032,abs(abs(p.x)-5.13));
  c=mix(c,vec3(.85,.44,.101),brass*.72);
  if(enabled>.5 && at.w>.001){
   vec2 uv=at.xy/at.w*.5+.5+grain*(.002+.014*(1.-wet));
   vec3 part=texture2D(reflection,uv).rgb;
   c=mix(c,part,min(.79,.12+(.27+.36*wet)*grazing+.15*wet));
  } else c+=mix(vec3(1.,.49,.18),vec3(.09,.55,.83),night)*exp(-abs(p.x)*1.5)*grazing;
  c*=(1.-seam*.67)*(1.+grain.y*.12);
  vec2 foot=vec2(abs(p.x)-4.4,mod(p.y+31.+1.368,2.737)-1.368);
  float occlusion=exp(-dot(foot,foot)*3.2)*smoothstep(-32.,-30.,p.y)*(1.-smoothstep(20.,22.,p.y));
  vec2 lightBase=vec2(abs(p.x)-5.92,mod(p.y-26.+4.5,9.)-4.5);
  c*=1.-.72*occlusion-.61*exp(-dot(lightBase,lightBase)*2.1);
  c+=mix(vec3(.28,.11,.029),vec3(.53,.19,.035),night)*exp(-dot(lightBase,lightBase)*.49);
  c*=mix(1.-.47*pow(.5+.5*cos(.785398*(p.y-p.x*.47)),18.),1.,night);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`}),0,0,-14);return b.rotation.x=-C/2,(t,n,r)=>{if(v.enabled.value=0,t.low||n.position.y<.14||t.t>-.01)return;let i=Math.min(.48,Math.sqrt(295e3/(r.domElement.width*r.domElement.height)));g.setSize(Math.max(1,Math.round(r.domElement.width*i)),Math.max(1,Math.round(r.domElement.height*i))),l.position.copy(n.position),l.position.y*=-1,l.up.set(0,1,0).applyQuaternion(n.quaternion),l.up.y*=-1,d.set(0,0,-1).applyQuaternion(n.quaternion),d.y*=-1,l.lookAt(d.add(l.position)),l.near=n.near,l.far=n.far,l.projectionMatrix.copy(n.projectionMatrix),l.updateMatrixWorld(),f.set(u.set(0,1,0),-.004).applyMatrix4(l.matrixWorldInverse),p.set(f.normal.x,f.normal.y,f.normal.z,f.constant);let a=l.projectionMatrix.elements;m.set((Math.sign(p.x)+a[8])/a[0],(Math.sign(p.y)+a[9])/a[5],-1,(1+a[10])/a[14]);let o=p.dot(m);if(o<=1e-4)return;p.multiplyScalar(2/o),a[2]=p.x,a[6]=p.y,a[10]=p.z+1,a[14]=p.w,l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),h.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse);let s=r.getRenderTarget();b.visible=!1;try{r.setRenderTarget(g),r.render(e,l),v.enabled.value=1}finally{b.visible=!0,r.setRenderTarget(s)}}}function L(i,a,o,c,p){let m=x(303),g=16762743,y=12943421,b=1323062,D=w(i),k=[];for(let e of[-1,1])for(let t=0;t<13;t++){let n=34-8*t,r=17*e;for(let t=0;t<12;t++){let i=C*t/24,a=C*(t+1)/24;D.rod(O(r-4*e*(1-T(i)),8+4*j(i),n),O(r-4*e*(1-T(a)),8+4*j(a),n),.076,y)}for(let e of[2.4,11.35])D.box(r,e,n-4,.27,.12,7.99,y);for(let t=0;t<9;t++)D.orb(r-.17*e,11.11,n-t*.89,.057,g,!0);if(t%2==0){for(let t of[-.5,.5])D.rod(O(14*e,6+t-.04,n),O(14*e,6+t+.04,n),.52,y),D.rod(O(14*e,6+t-.15,n),O(14*e,6+t+.14,n),.24,b);for(let t=0;t<6;t++){let r=t*M/6,i=O(14*e+.416*T(r),5.48,n+.416*j(r));D.rod(i,i.clone().add(O(0,1.04,0)),.033,b)}}let i=13.35;D.box(e*18.6,i,n-4,.15,3.54,8.05,b);for(let r=0;r<7;r++){let a=n-r*1.08-.72;D.box(e*18.49,i,a,.085,2.88,.84,t%2?10706744:16763776,0,0,!0),D.box(e*18.4,i,a,.11,.13,.93,b)}k.push([e*17.85,i,n-4,9,16750643])}D.end(),A(i,k);let N=w(o);for(let e=0;e<8;e++)for(let t of[-1,1]){let n=e*18;for(let e=-4;e<=4;e++)N.box(2.373*t,2.87,n+e*2,.087,1.6,.105,y);for(let e of[.42,.59,.78,1.3,1.45,3.75,4.13])N.box(2.35*t,e,n,.102,.056,17.74,e<1?b:y);for(let e of[-1,1])N.box(2.38*t,1.92,n+e*8.01,.12,3.42,1.09,b),N.box(2.46*t,2.89,n+e*8.01,.045,1.29,.74,16766089,0,0,!0),N.box(2.46*t,1.74,n+e*8.01,.045,.075,.49,g)}N.end();let P=new e;i.add(P);let F=new t(1,1,12,2),I=new f(F,new _({transparent:!0,depthWrite:!1,side:2,uniforms:{night:p},vertexShader:`varying vec2 v;varying float id;uniform float night;
   void main(){
    v=uv; float i=instanceMatrix[3].x,s=instanceMatrix[3].y;
    float z=34.-8.*(i+uv.y);
    float open=smoothstep(i*.032,.57+i*.032,night);
    float a=uv.x*1.568*(1.-.97*open);
    vec3 p=vec3(s*17.12*cos(a),12.07+12.17*sin(a),z);
    id=i; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,fragmentShader:`varying vec2 v;varying float id;uniform float night;
   void main(){
    vec2 grid=fract(v*vec2(14.,5.));vec2 d=abs(grid-.5);
    float rib=smoothstep(.47,.49,max(d.x,d.y));
    float trim=smoothstep(.96,.977,v.x);
    vec3 c=mix(vec3(.049,.13,.16),vec3(.72,.37,.13),.5+.38*sin(7.*id+floor(v.x*14.)*3.1));
    c=mix(c,vec3(.02,.031,.023),rib);
    gl_FragColor=vec4(mix(c,vec3(1.,.63,.18),trim),.28+.32*rib+.36*trim);
    #include <colorspace_fragment>
   }`}),26);for(let e=0;e<26;e++)I.setMatrixAt(e,new r().makeTranslation(e>>1,e%2?1:-1,0));I.frustumCulled=!1,P.add(I);let L=new e;a.add(L);let R=w(L),z=[];for(let e=0;e<96;e++){let t=M*e/96,n=e%4?.17:.43;R.box(4.79*T(t),4.79*j(t),.02,n,.079,.13,e%4?y:g,t,0,!0),e%8||(R.orb(T(t)*5.29,j(t)*5.29,.11,.14,g,!0),z.push([T(t)*5.29,j(t)*5.29,.2,2.19,16750115]))}R.end(),A(L,z);for(let e of[4.57,5,5.29])E(L,new h(e,.039,6,96),new n({color:g}));let B=new e;i.add(B);let V=w(B),H=[];for(let e=0;e<7;e++){let t=15.28+e*.61,n=-22-6*e;for(let r=0;r<60;r++){let i=r*M/60+.07*e;V.box(t*T(i),t*j(i),n,r%5?.4:1.55,r%5?.067:.18,.14,r%5?5232895:g,i,0,!0),r%5==0&&H.push([t*T(i),t*j(i),n,4,16752448])}}V.end(),A(B,H);let U=new u(new l().setAttribute(`position`,new v(Array.from({length:168},()=>[m(),m(),m()]).flat(),3)),new _({uniforms:{t:c,night:p},depthWrite:!1,transparent:!0,vertexShader:`uniform float t,night;varying float fade;varying float warmth;
   void main(){
    float life=fract(position.x+t*.27);
    float side=position.y>.5?1.:-1.;
    vec3 p=vec3(side*(9.6-life*2.8+1.6*sin(8.*position.y+life)),.23+life*3.6,position.z*71.-45.+life*7.);
    vec4 eye=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*eye;
    fade=life*(1.-life)*.56*smoothstep(1.,9.,-eye.z);
    warmth=night;gl_PointSize=clamp((1.+life*4.4)*540./max(1.,-eye.z),2.,230.);
   }`,fragmentShader:`varying float fade;varying float warmth;void main(){
    float a=max(0.,1.-length(gl_PointCoord-.5)*2.);
    gl_FragColor=vec4(mix(vec3(1.,.65,.34),vec3(.34,.71,1.),warmth),a*a*fade);
    #include <colorspace_fragment>
   }`}));U.frustumCulled=!1,i.add(U);let W=new d(13734776),G=new d(860744),K=i.children.find(e=>e instanceof s),q=new d(16766618),J=new d(7982847);return(e,t,n=!1)=>{let r=p.value=S(e,-11.8,-3.6);L.rotation.z=.12*t+(n?0:r*M*.83),B.position.y=8,B.visible=r>.05,B.rotation.z=n?0:r*1.29,B.scale.setScalar(1+2.35*(1-r)),K.color.copy(q).lerp(J,r),K.intensity=3.55-1.42*r,i.fog.color.copy(W).lerp(G,r)}}function R(){let t=new g,r={t:{value:0},night:{value:0}},i=x();k(t,13734776,.012,12047087,9789513,16766618,[-15,26,-32],3.7),N(t,`float l=distance(d,normalize(vec3(.12,.13,-1.)));
 c=mix(vec3(1.,.51,.25),vec3(.023,.104,.235),smoothstep(.0,.56,d.y));
 vec2 p=d.xz/max(.01,d.y+.13);
 float f=fb(p*1.4+t*.007);
 c+=vec3(.91,.42,.25)*smoothstep(.48,.81,f);
 c+=vec3(1.,.68,.37)*(.13/(l+.03)+2.*(1.-smoothstep(.071,.075,l)));
 float a=atan(d.x,-d.z),h=d.y+.085;
 float aurora=exp(-6.*abs(h-.48-.14*sin(4.*a+t*.24)-.08*sin(9.*a)));
 vec3 cool=mix(vec3(.021,.089,.148),vec3(.002,.004,.043),smoothstep(.02,.85,h));
 cool+=vec3(.025,.69,.65)*aurora*(.24+.46*fb(vec2(a*31.,h+t*.07)));
 cool+=vec3(.35,.19,.57)*pow(max(0.,1.-abs(h+.27*sin(a*2.)-.61)),9.);
 vec2 s=vec2(a,h)*171.;
 cool+=step(.985,hash(floor(s)))*(1.-smoothstep(.04,.37,length(fract(s)-.5)));
 c=mix(c,cool,night);`,r,`uniform float night;`);let a=w(t),o=[],s=13338961,c=1323575,l=4682608,u=16766085;for(let e=0;e<14;e++){let t=34-e*8;for(let n of[-1,1]){let r=17*n;a.rod(O(r,0,t),O(r,12,t),.38,c);for(let e of[.4,1.3,9,10.6,11.8])a.rod(O(r,e-.15,t),O(r,e+.15,t),.57,s);a.rod(O(r,7,t),O(n*12,15,t),.19,c),a.rod(O(r,8,t),O(r,12,t-4),.13,l),a.box(r,9.5,t,.9,.42,8,c),a.box(r,.65,t,.25,.25,8,s),e%2==0&&(a.rod(O(r,8,t),O(n*14,8,t),.09,s),a.rod(O(n*14,8,t),O(n*14,6,t),.06,c),a.orb(n*14,6,t,.43,u,!0,1,1.42),o.push([n*14,6,t,7,16750899]))}function n(e,n){return O(n*T(e*C/28),12+.71*n*j(e*C/28),t)}for(let t=0;t<28;t++)a.rod(n(t,17),n(t+1,17),.18,c),a.rod(n(t,15.7),n(t+1,15.7),.09,l),a.rod(n(t,t%2?17:15.7),n(t+1,t%2?15.7:17),.064,s),e<13&&a.rod(n(t,17),n(t,17).add(O(0,0,-8)),.055,c)}let d=new e;t.add(d),d.position.set(0,10.8,-13);let f=w(d);f.rod(O(0,0,-.52),O(),4.48,c),P(d,r.t,r.night);for(let e of[2.83,3.8,4.14,4.39])E(d,new h(e,e>4.35?.19:.043,8,88),new n({color:e>4.2?s:u}),0,0,.16);for(let e=0;e<60;e++){let t=M*e/60;f.box(3.54*j(t),3.54*T(t),.2,e%5?.046:.16,e%5?.26:.62,.1,u,-t,0,!0),e%5||f.orb(2.84*j(t),2.84*T(t),.24,.095,u,!0)}f.end();let m=[2.5,3.4].map((t,r)=>{let i=new e;return d.add(i),E(i,new p(.14,t+.5,.09),new n({color:u}),0,t/2-.25,.36+r*.1),i});D(d,`XIX`,2.4,.74,0,1.22,.21),a.rod(O(0,24,-13),O(0,15,-13),.18,s),a.rod(O(0,23.94,-14),O(0,23.94,-12),.25,c),a.box(0,4.7,-13,15.4,2.4,.74,c);for(let e of[-1,1]){a.rod(O(0,19,-13),O(e*3,14,-13),.11,c),a.rod(O(e*7.3,4,-13),O(e*7.3,22.9,-13),.081,s),a.rod(O(e*7.3,22.85,-14),O(e*7.3,22.85,-12),.19,c);for(let t of[5.93,8.1,17.1,22.9])a.rod(O(7.3*e,t-.11,-13),O(7.3*e,t+.11,-13),.21,s);a.rod(O(e*7.3,13,-13),O(e*4.58,10.75,-13),.061,s),a.box(6.8*e,6.6,-13.02,2.65,2.68,.22,c)}D(t,`E N C O R E`,14.8,2.15,0,4.7,-12.58,`#ffdea2`,`#112528`);for(let e of[-1,1]){D(t,e===1?`19`:`30`,2.4,2.4,e*6.8,6.6,-12.84,`#122c2a`,`#ffca75`),a.box(17.2*e,-1.7,-17,8.4,3.4,116,3295306),a.box(13.32*e,.02,-17,.16,.04,116,u),a.box(20*e,2,-17,.28,4,116,c);for(let t=0;t<14;t++){let n=34-8*t;a.box(20*e,6.81,n,.36,9,.29,l);for(let t of[5,8,11])a.box(20*e,t,n,.31,.16,8,c);for(let t=1;t<=4;t++)a.box(20*e,6,n-1.6*t,.09,10,.083,c);a.box(16*e,.65,n-3,.93,.098,4.73,10310708,0,0,!1);for(let t of[-1,1])a.box(16*e,.3,n-3+1.93*t,.9,.61,.16,c);for(let t of[.82,1.1,1.38])a.box(16.38*e,t,n-3,.19,.24,4.73,8930085);if(t%2==1)for(let t of[.36,.985]){let r=14.75*e;a.box(r,t,n,.65,.56,1.25,t>.8?10301473:2709092);for(let e of[-1,1])a.box(r,t,n+.38*e,.68,.59,.071,s);a.box(r,t+.34,n,.15,.13,.33,c)}}for(let t=0;t<9;t++){let n=21-t*9;a.box(5.9*e,.49,n,1.02,1,1.02,c),a.box(5.9*e,1.03,n,1.14,.12,1.14,s);for(let t=0;t<15;t++){let r=M*t/15;a.rod(O(5.9*e,1,n),O(5.9*e+T(r)*.59,1.3+i()*.86,n+.59*j(r)),.17,t%2?5404257:2380617,!1,.022)}}a.box(10*e,-.62,-8,6,.22,132,3482920);for(let t=-20;t<110;t++)a.box(10*e,-.39,35-t,5.8,.22,.38,5453351);for(let t of[-1,1])a.box(10*e+t*1.63,-.17,-10,.2,.3,138,10853506);for(let t=0;t<10;t++){let n=26-t*9;a.rod(O(5.92*e,0,n),O(5.92*e,3.58,n),.073,c),a.orb(5.92*e,3.6,n,.27,u,!0,1,1.5),a.box(5.92*e,4.05,n,.74,.15,.74,c),o.push([5.92*e,3.6,n,3.7,16755785])}a.box(6.7*e,.016,-14,.18,.036,95,16764531,0,0,!0)}a.box(0,-.32,-14,14,.62,95,2962745);let _=new e,v=w(_);t.add(_);for(let e=0;e<8;e++){let t=e*18;v.box(0,2.35,t,4.6,4.3,17.74,e%2?868423:6955552),v.box(0,4.56,t,4.82,.38,17.88,1319205);for(let e of[1,3.92])v.box(0,e,t,4.69,.097,17.64,s);for(let e=0;e<8;e++)v.box(0,2.92,t+e*2-7,4.64,1.48,1.47,3614497),v.box(0,2.89,t+e*2-7,4.72,1.28,1.31,i()>.3?u:11360558,0,0,!0);for(let e of[-1,1])v.orb(e*1.5,1.9,t-8.91,.37,u,!0)}v.end();for(let e of[-1,1])for(let t=0;t<44;t++){let t=i()*140-90,n=i()*24+4,r=e*(29+i()*45);a.box(r,n*.5-5,t,7,n,9,3425362),a.rod(O(r,n-5,t),O(r,n+3,t),.09,c),a.box(r,n-4.9,t,7.44,.32,9.3,c);for(let o=0;o<n-5;o+=2.6){for(let n=-3;n<=3;n+=2)a.box(r-3.52*e,o,t+n,.12,1.38,1.32,i()>.48?16362855:c,0,0,!0);a.box(r,o+1,t,7.34,.16,9.23,l)}}a.end(),A(t,o),F(t,_);let y=I(t,r.t,r.night),R=L(t,d,_,r.t,r.night),z=A(t,Array.from({length:790},()=>[(i()-.5)*35,i()*21,i()*82-52,i()*.19+.02,16767624])),B=0;return{scene:t,spawn:(e,t)=>t.set(0,0,16),focus:(e,t)=>t.set(0,6.8,-13),ground:(e,t)=>t.set(b.clamp(t.x,-3.52,3.52),0,b.clamp(t.z,-38,26)),beforeDraw:y,update(e){B+=e.still?0:e.dt,r.t.value=B,z.position.y=j(B*.36)*1.5,R(e.t,B,e.still),_.position.set(10,0,e.t>-16?46-83*S(e.t,-14,-2):-26),m[0].rotation.z=-.66-.88*r.night.value,m[1].rotation.z=e.t>=-14?-M*S(e.t,-14,-2)*1.98:-B*.38,d.rotation.z=.017*j(B)},takeover:e=>e<0&&e>-7.8,director(e,t){let n=e.t,r=S(n,-4.5,0),i=S(n,-12,-6.5)*(1-S(n,-6.5,-4));t.position.set(-4.18+9.65*r+3.1*i,4.6-1.6*r-2.7*i,18-27*r+4*i),t.lookAt(10*r,8.5-6*r+6*i,-15-55*r),t.fov=52+19*r+15*i}}}export{R as buildStation};