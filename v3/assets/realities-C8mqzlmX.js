import{A as e,D as t,K as n,T as r,W as i,Y as a,dt as o,g as s,it as c,st as l}from"./three-CYMx6biW.js";import{a as u,d,f,h as p,i as m,m as h,n as g,s as _,t as v,u as y}from"./craft-aruXjDVc.js";function b(e,t){let n={tm:{value:0},kind:{value:t}},r=y(e,new l(540,24,16),new c({uniforms:n,side:1,depthWrite:!1,vertexShader:`varying vec3 D;void main(){D=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`,fragmentShader:`uniform float tm,kind;varying vec3 D;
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
  }`}));return r.frustumCulled=!1,r.renderOrder=8,e=>{n.tm.value=e}}function x(o){let l=b(o,2),h=d(853),x={tm:{value:0}},S=y(o,new a(720,700,160,144),new c({uniforms:x,vertexShader:`varying vec3 P;uniform float tm;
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
   }`}),0,-22,-48);S.rotation.x=-v/2,m(o);let C=new r;o.add(C);let w=m(C);for(let e=0;e<2;e++)for(let t of[-1,1])for(let n=0;n<34;n++){let r=t*(76+h()*38+62*e),i=18*n-392,a=11+h()*15,o=h()*41+11+e*24;w.rod(g(r,-32,i),g(r+h()*9,o-22,i),a,e?5338510:2508129,!1,a*.04),w.rod(g(r+3,o*.68-22,i),g(r+5,o-20,i),a*.39,12641775,!1,a*.039)}w.end();let T=new e(new t(1,1),new i({flatShading:!0,roughness:.21,color:9296639,emissive:341577}),160);T.frustumCulled=!1,o.add(T);let E=Array.from({length:160},(e,t)=>[(t%2?1:-1)*(44+h()*60),h()*400,4+h()*13,5+h()*20]),D=new r;o.add(D);let O=m(D);O.rod(g(0,-29),g(0,-7),16,2700361,!1,8);for(let e=0;e<5;e++)O.rod(g(0,-7+e*5),g(0,-2+e*5),4-e*.38,e%2?10625586:13226707,!1,3.62-e*.38);O.rod(g(0,18),g(0,19),3.7,1384248),O.rod(g(0,19),g(0,23),2,16777146,!0),O.rod(g(0,23),g(0,26),3.4,2695987,!1,.23);for(let e=0;e<10;e++)O.rod(g(2*u(p*e/10),19,2*f(p*e/10)),g(2*u(p*e/10),23,2*f(p*e/10)),.12,1581880);O.end(),_(D,[[0,21,0,45,16767874]]);let k=y(D,new s(9,115,32,1,!0).rotateZ(v/2).translate(57.5,0,0),new c({transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`varying float f;void main(){f=1.-position.x/115.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying float f;void main(){gl_FragColor=vec4(1.,.85,.54,.24*f*f);}`}),0,21),A=new n,j=_(o,Array.from({length:2300},()=>[h()*118-59,h()*74-19,h()*180-146,.07+h()*.23,10675199]));return e=>{l(e),x.tm.value=e,C.position.z=e*9,D.position.set(45,0,(e-13.2)*15),k.rotation.y=2.14+e*.87,j.position.set(e*1.3,-e*.86,e*4),E.forEach(([t,n,r,i],a)=>{A.position.set(t,-24,(n+e*16)%400-295),A.rotation.set(.25*f(a),a,.21*u(a)),A.scale.set(r,i,r*.72),A.updateMatrix(),T.setMatrixAt(a,A.matrix)}),T.instanceMatrix.needsUpdate=!0}}function S(e){let t=b(e,4),n=d(191),a=16756537,s=2693170,c=new r;e.add(c);let l=m(c);for(let e of[22,24,33,38,40,44])y(c,new o(e,e===38?1.38:.32,8,90),new i({color:a,metalness:.45,roughness:.32}));for(let e=0;e<60;e++){let t=p*e/60;l.box(35*f(t),35*u(t),1,e%5?.28:1.04,e%5?2.45:5.8,1,a,-t,0,!0),e%5||(l.rod(g(24*f(t),24*u(t),0),g(33*f(t),33*u(t),0),.48,s),l.box(28*f(t),28*u(t),.2,3,3,2,16764782,v/4-t))}l.orb(0,0,2,3.6,a,!0),l.end();let x=[21,33].map(e=>{let t=new r;c.add(t);let n=m(t);return n.box(0,e*.4,2.4,1.67,e*1.2,1.25,s),n.box(0,e*.4,3.1,.34,e*1.2,.3,16764006,0,0,!0),n.box(0,e,2.45,3.15,3.15,1.4,a,v/4),n.end(),t}),S=Array.from({length:10},(t,i)=>{let o=new r;e.add(o);let c=m(o);for(let e=0;e<24;e++){let t=p*e/24;c.box(14*f(t),14*u(t),0,3.83,2.31,2.8,11163434,-t),c.box(16*f(t),16*u(t),0,1.84,2.54,2.58,a,-t),c.box(14*f(t),14*u(t),1.5,3.79,.29,.12,a,-t,0,!0),e%4==0&&c.rod(g(),g(14*f(t),14*u(t),0),.87,8796197)}return c.rod(g(0,0,-3),g(0,0,3),3.22,s),c.orb(0,0,3,1.22,a,!0),c.end(),o.scale.setScalar(1.2+.67*n()),o}),C=_(e,Array.from({length:3500},()=>[n()*138-69,n()*82-27,n()*173-143,.053+n()*.43,16764004]));return e=>{t(e),h(e,7,10);let n=e*.92-2.57*Math.max(0,e-8.5)**2*.12;x[0].rotation.z=-.87-n*.16,x[1].rotation.z=-n,c.position.set(-5,21,-141+e*4),c.rotation.y=.16*f(e*.4);for(let[t,r]of S.entries()){let i=t%2?1:-1;r.position.set(i*(65+5*u(t+e*.48)),16+25*f(t*3.78),t*34-365+13*e),r.rotation.set(.27*f(t),.52*i,.32*i*n)}C.position.y=-1+e-2*Math.max(0,e-8.5),C.rotation.z=.09*n}}export{b as atmosphere,x as ice,S as timepiece};