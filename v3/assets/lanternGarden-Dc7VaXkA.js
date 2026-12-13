import{A as e,D as t,K as n,U as r,W as i,Y as a,h as o,it as s,st as c}from"./three-CYMx6biW.js";import{a as l,c as u,d,f,h as p,i as m,m as h,n as g,p as _,s as v,t as y,u as b}from"./craft-aruXjDVc.js";function x(x){let S=d(3012),C={t:{value:0}};u(x,4339045,.009,11184895,7485250,16768194,[-15,33,12],2.65),_(x,`
 vec3 moon=normalize(vec3(-.44,.32,-1.));
 float l=distance(d,moon);
 vec2 p=vec2(d.x+d.z*.63,d.y+.13*d.z)*3.1;
 float a=fb(p*2.7+t*.007),b=fb(p*5.+a*2.2);
 c=mix(vec3(.39,.102,.136),vec3(.007,.005,.043),smoothstep(.0,.44,abs(d.y)));
 float clouds=pow(.4+a,.85)*smoothstep(.44,.8,b*.64+.56*a);
 c+=vec3(.163,.035,.16)*clouds+vec3(.036,.16,.29)*exp(-abs(p.y-.52+.45*sin(p.x*3.+t*.06))*2.)*a;
 c+=vec3(.97,.42,.18)*exp(-4.3*l)*.46;
 c+=vec3(1.,.73,.43)*(1.-smoothstep(.135,.137,l))*(1.9-.83*fb(p*22.));
 c+=vec3(1.,.63,.37)*exp(-44.*abs(l-.137))*.39;
 c+=vec3(.76,.7,1.)*pow(hash(floor(p*98.)),394.)*(.25+.23*sin(t*1.6+p.x*143.))*smoothstep(.075,.28,d.y);
 c*=1.-clouds*.32;`,C);let w=m(x),T=[],E=6104113,D=1578283,O=12791845,k=15968068,A=16767603;for(let e=0;e<3;e++){let t=new a(1,1,300,8),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=n.getX(t),i=n.getY(t)+.5,a=r*p,o=87+e*52+12*f(a*8)+22*(1-i),s=25+e*11+11*l(a*7+e)+9*f(a*13)+6*f(a*23+e)+4*f(a*38)+S()*4;n.setXYZ(t,f(a)*o,-17+i*s,l(a)*o)}t.computeVertexNormals(),b(x,t,new r({color:[1906480,2825540,4463940][e],flatShading:!0,side:2}))}function j(e,t,n,r){w.rod(g(e,-10,t),g(e,1,t),9*r,1578793,!1,.84);for(let i=0;i<n;i++){let n=(7-.57*i)*r,a=1+i*5*r;w.box(e,a+2*r,t,n*1.41,4*r,n*1.41,E),w.box(e,a+2.34*r,t,n*1.43,1.92*r,n*1.43,16226902,0,0,!0);for(let i of[-1,1])for(let o=-4;o<=4;o++){let s=o*.173*n;w.box(e+s,a+2*r,t+i*n*.72,.19*r,4*r,.19*r,O),w.box(e+i*n*.72,a+2*r,t+s,.19*r,4*r,.19*r,O)}w.box(e,a+.2,t,n*1.82,.33,n*1.82,D);for(let i=0;i<4;i++){let o=i*y*.5;for(let i=-4;i<=4;i++){let s=i*.258*n,c=i*i/16;w.box(e+l(o)*s+f(o)*.56*n,a+(4.2+c*.6)*r,t-f(o)*s+l(o)*.56*n,.274*n,.58*r,n*1.11,D,i*.067,o),w.box(e+l(o)*s+f(o)*1.091*n,a+(4.08+c*.6)*r,t-f(o)*s+l(o)*1.091*n,.271*n,.108*r,.21,k,i*.067,o,!0)}let s=e+l(o)*n+f(o)*n,c=t-f(o)*n+l(o)*n;w.orb(s,a+3.82*r,c,.36*r,16732962,!0,1,1.75),T.push([s,a+3.82*r,c,5*r,16735509])}}let i=0+n*5*r;w.rod(g(e,i,t),g(e,i+7*r,t),.43*r,k,!1,.13*r),w.orb(e,i+7*r,t,.31*r,A,!0)}j(-39,-42,5,1.16),j(35,-31,4,1.18),j(54,-65,6,1.22),j(-31,34,4,1),j(37,49,6,1.3);let M=new e(new t(1),new i({roughness:1,flatShading:!0}),4700),N=new n,P=new o,F=0;for(let e of[-1,1])for(let t=0;t<14;t++){let n=t*5-37,r=(13+8*S())*e;w.orb(r,-3,n,3.8,3089718,!1,1.54,.87);let i=3+3*S(),a=g(r,-1,n),o=g(r+e*1.8,i,n);w.rod(a,o,.54,E,!1,.3);for(let e=0;e<5;e++){let t=p*e/5,a=g(r+l(t)*5,i+2+3*S(),n+f(t)*3.6);w.rod(o,a,.27,E,!1,.12);for(let e=0;e<32;e++){let t=.43+.53*S();N.position.copy(a).add(g(S()*4-2,S()*1.7-.85,S()*4-2)),N.scale.set(t,t*.76,t),N.rotation.set(S(),S(),S()),N.updateMatrix(),M.setMatrixAt(F,N.matrix),M.setColorAt(F++,P.setHex([16489894,12602234,16765886,16606850][e%4]))}}}M.count=F,x.add(M);for(let e=0;e<100;e++){let t=e*.52-14;w.box(0,-.2,t,12.5,.4,.51,[4858920,6957607,7943478][e%3]);for(let n of[-1,1])if(w.box(5.1*n,.012,t,.04,.018,.5,15441220),e%5==0){let r=6*n;w.box(r,-.88,t,.29,4.1,.29,O),w.box(r,1.23,t,.41,.13,.41,k),w.orb(r,1.38,t,.18,A,!0),e%10==0&&(w.box(r,1.93,t,.66,1.08,.66,A,0,0,!0),w.box(r,2.52,t,.92,.16,.92,E),T.push([r,1.88,t,4.5,16739869]))}}for(let e of[-1,1]){w.box(6*e,.98,12,.19,.16,52,O),w.box(6*e,.49,12,.13,.1,52,O);for(let t=0;t<8;t++){let n=34+t*8;w.rod(g(8*e,-3,n),g(8*e,14,n),.71,O),w.box(0,11.5,n,20,.62,.81,O),w.box(0,14,n,24,.82,1.54,D),w.box(11.9*e,14.4,n,4.21,.82,1.54,D,e*.21),w.box(0,13.3,n,23,.44,1.32,O),w.box(0,12.48,n,.92,1.5,.85,k)}}w.end(),v(x,T);let I=b(x,new a(480,480),new s({uniforms:C,vertexShader:`varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`uniform float t;varying vec3 w;
 void main(){
  vec3 d=normalize(w-cameraPosition);
  float k=sin(w.z*3.+t+sin(w.x*4.))*.66+.34*sin(w.z*7.7-t*1.4+w.x);
  float chr=abs(sin(d.x*14.+k*.42));
  vec3 c=vec3(.019,.009,.054)+vec3(.13,.036,.071)*pow(1.-abs(d.y),4.);
  c+=vec3(1.,.28,.06)*pow(chr,19.)*(.21+.17*k);
  c+=vec3(.93,.63,.24)*exp(-abs(d.x+.37+k*.07)*17.)*(.44+k*.43);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`}),0,-1.62,0);I.rotation.x=-y/2;let L=new e(new c(1,9,7),new s({uniforms:C,vertexShader:`varying vec3 p;varying float seed;void main(){p=position;seed=fract(instanceMatrix[3].x*37.);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 p;varying float seed;uniform float t;
   void main(){
    float g=exp(-abs(p.y+.32)*1.9);
    vec3 c=mix(vec3(1.,.037,.005),vec3(1.,.29,.032),seed)+g*vec3(.55,.58,.21)*(.82+.18*cos(t*5.+seed*6.));
    c*=1.-.7*smoothstep(.72,.76,abs(p.y));
    c*=.81+.19*smoothstep(.03,.13,abs(sin(p.y*26.)));
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`}),990),R=Array.from({length:990},()=>[S()*p,24+S()*94,S()*75,.32+.77*S()]);L.frustumCulled=!1,x.add(L);let z=v(x,Array.from({length:2500},()=>[S()*80-40,S()*40,S()*84-41,.055+S()*.27,16762477]));return e=>{C.t.value=e,z.position.y=-3+f(e*.56)*2,z.rotation.y=e*.068;for(let t=0;t<990;t++){let[n,r,i,a]=R[t],o=(i+e*(1.18+a))%75,s=a*h(o,0,6)*(1-h(o,67,75));N.position.set(r*l(n)+2*f(e*.4+n),o-2,r*f(n)+l(e*.55+i)),N.position.y+=22*(1-h(Math.abs(N.position.x),12,19))*h(N.position.z,22,32),N.scale.set(s,s*1.42,s),N.rotation.set(.16*l(n+e),n,.12*f(i+e)),N.updateMatrix(),L.setMatrixAt(t,N.matrix)}L.instanceMatrix.needsUpdate=!0}}export{x as garden};