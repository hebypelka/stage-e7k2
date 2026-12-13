import{A as e,B as t,C as n,D as r,H as i,K as a,T as o,Y as s,Z as c,_ as l,d as u,it as d,mt as f}from"./three-CYMx6biW.js";import{Forge as p,pi as m,rng as h,smooth as g,tau as _}from"./convoyForge-BQv162_u.js";import{lanterns as v}from"./convoyStock-DurFztbj.js";import{distance as y}from"./convoyRoad-D7kmWq5R.js";var b=1053470,x=4276555,S=8803144,C=16717345,w=7410465,T=16767513,E=16742668,{sin:D,cos:O}=Math;function k(t,n,r){let i=[[-167,116,132],[167,116,132],[-107,143,45],[107,143,45],[-193,174,-74],[193,174,-74],[-76,168,-99],[76,168,-99],[0,216,-159]],o=new p,s=-133;o.cylinder(0,s/2,0,18,133,x,0,0,0,32,.87);for(let e=0;e<24;e++){let t=_*e/24;o.bar([15.8*D(t),0,15.8*O(t)],[18.6*D(t),s,18.6*O(t)],1.26,1.3,b),o.box(16.6*D(t),-8,16.6*O(t),1.23,13,1.12,e%3?b:w,0,0,t),o.box(17.2*D(t),-5,17.2*O(t),.63,6.65,.23,C,1.8,0,t),e%3==0&&(o.box(16.4*D(t),-36,16.4*O(t),2.5,31,1,b,0,0,t),o.box(17*D(t),-34,17*O(t),.31,26,.36,C,.84,0,t))}for(let[e,t,n,r,i]of[[-110,18.8,4,b,0],[-86,18.7,1,S,0],[-61,18.4,1.3,b,0],[-56,18.1,2.1,b,0],[-54,18,.48,C,1],[-19,18.3,3.8,b,0],[-16,18.4,.74,C,2],[-14,18.5,2,S,0],[-1,17.8,3,b,0],[1,18.1,1.25,C,2.1],[2,17.9,1,b,0],[3,14,2,x,0],[4.3,11.6,.6,C,1.3],[6,9,3,b,0],[8,6,1,S,0],[18,.42,21,b,0],[29,.6,1.6,C,2.4]])o.cylinder(0,e,0,t,n,r,i,0,0,32);let c=o.repeat(t,r,i.length,(e,t)=>{let[n,r,a]=i[t];e.position.set(n,r,a),e.scale.y=(r-(t===8?39:-52))/133});c.name=`DEMA · IX`;let u=[];for(let[e,[t,n,r]]of i.entries()){let i=n-(n-(e===8?39:-52))*5/133;u.push([t,i,r+18,51],[t,n+29*(n-(e===8?39:-52))/133,r,18])}v(t,n,u,C);let m=new d({transparent:!0,blending:2,side:2,depthWrite:!1,uniforms:n,vertexShader:`varying vec2 v;varying float fog;
   void main(){
    v=uv;vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
    fog=smoothstep(.35,11.,-p.z)*(1.-smoothstep(230.,720.,-p.z));
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`varying vec2 v;varying float fog;uniform float clk,drive;
   void main(){
     float s=pow(v.y,1.82);
     float dust=.96+.04*sin(v.y*123.+4.*clk);
     gl_FragColor=vec4(1.,.026,.018,fog*s*(.21+drive*.08)*dust);
     #include <colorspace_fragment>
   }`}),h=new e(new l(1.43,18,1,18,1,!0),m,9);h.frustumCulled=!1,t.add(h);let g=new a,y=new f(0,1,0),T=new f,E=u.filter((e,t)=>!(t%2)).map(([e,t,n])=>new f(e,t,n));return e=>{for(let[t,n]of E.entries()){let r=e*1.52+t*.85;T.set(47*D(r),-18,160+145*O(r*.73)),g.position.lerpVectors(n,T,.5),g.scale.y=T.distanceTo(n),g.quaternion.setFromUnitVectors(y,T.subVectors(n,T).normalize()),g.updateMatrix(),h.setMatrixAt(t,g.matrix)}h.instanceMatrix.needsUpdate=!0}}function A(e,t,n){let r=h(4114),i=new p;for(let e of[-1,1]){for(let t=0;t<13;t++){let n=e*(56+t*16),a=29+3*O(t*.53);i.box(n,-14,-13,15.95,84,20,x),i.box(n,a-1,-3,15.98,2.45,3,b),i.box(n,a-3,-2,15.98,.37,.62,C,1),i.box(n,6,-3,2,55,3,b),i.box(n,11,-1,1.2,33,.52,w);for(let t=0;t<6;t++)i.box(n+e*4,2+4*t,-2.91,3,.77,.46,r()>.4?C:b,.82)}i.box(e*49,24,-45,10,37,103,b),i.box(e*49,41,-45,9,4,108,x);for(let t=0;t<9;t++)i.box(e*49,18+t*2.7,6.64,6,.47,.68,C,1);i.box(e*40,1,-158,14,62,38,x);for(let t=0;t<5;t++)i.bar([e*(49+12*t),30,0],[e*76,116-t*5,-99],.8,.8,b),i.bar([e*(172+12*t),31,1],[e*167,89-t*3,132],.71,.71,b)}i.box(0,34,-158,96,10,55,b),i.box(0,41,-158,85,5,50,x),i.cylinder(0,45,-8,14,15,b,0,m/2,0,48),i.box(0,36,-11,91,9,17,x);for(let e of[12,14,16])i.hoop(0,45,1,e,e===14?.92:.43,e===14?S:C,e===14?0:1.75);i.cylinder(0,45,1,12,.54,b,0,m/2,0,48);for(let e=0;e<9;e++){let t=_*e/9;i.box(10.2*D(t),45+10.2*O(t),1.61,.91,2.2,.53,C,1.97,0,0,-t)}for(let[e,t]of[[-5,0],[1,6],[1,-6]])i.bar([e-t*.5,39.6,2],[e+t*.5,50.4,2],1.45,.64,C,2.36);for(let e=-3;e<=3;e++)i.box(e*4.4,61.7,-8,.37,11-2*Math.abs(e),.37,b);i.make(e,t),v(e,n,[[0,45,3,68],[-38,49,2,23],[38,49,2,23]],C);let a=[-1,1].map(n=>{let r=new p;r.box(11*n,5,-4,22,29,2.37,b);for(let e=0;e<7;e++)r.box(11*n,-6+4*e,-2.65,21.8,3.5,.4,x),r.box(11*n,-4.26+4*e,-2.16,21.8,.21,.6,C,.84);r.box(.61*n,5,-2,1.12,28,1.22,S),r.box(.21*n,5,-1.28,.34,28,.24,C,2);for(let e=0;e<3;e++){let t=(4+e*3.4)*n;for(let e of[-1,1])r.bar([t+3*n,5,-1],[t,5+e*6,-1],1.21,.39,C,2.37)}return r.make(e,t)});return e=>{let t=g(e,49.34,52.13);a[0].position.x=-23*t,a[1].position.x=23*t}}function j(n,r){let i=new s(1,1,44,5),a=new d({uniforms:r,side:2,vertexShader:`uniform float clk,drive; varying vec2 v;varying float shade;
   void main(){
     v=uv;
     float s=instanceMatrix[3].x>0.?1.:-1.;
     float pair=instanceMatrix[3].y>6.?1.:0.;
     float lengthen=smoothstep(60.96+pair*.33,63.4+pair*.4,clk);
     float a=clk*9.-uv.x*13.+s*1.7+pair*3.1;
     float angle=.45*sin(a*1.4)+.43*sin(uv.x*5.-clk*4.)+.39;
     float width=(uv.y-.5)*(.57+.36*pair)*(1.-.24*uv.x);
     float travel=uv.x*lengthen;
     vec3 p=vec3(s*travel*(2.+.97*sin(a))+width*sin(angle),
       travel*(sin(a*.88)*.74+cos(a*1.72)*.51+1.6)+width*cos(angle),
       travel*(10.+3.*pair+drive*.54+.24*sin(a)-abs(uv.y-.5)*1.12));
     gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
     shade=.91+.16*sin(a)+.11*sin(angle*1.11);
   }`,fragmentShader:`varying vec2 v;varying float shade;
   void main(){
     float hem=1.-.31*smoothstep(.43,.48,abs(v.y-.5));
     float weave=.95+.05*cos(310.*v.y);
     gl_FragColor=vec4(vec3(1.13,.77,.007)*shade*hem*weave,1.);
     #include <colorspace_fragment>
   }`}),o=new e(i,a,4),c=new t;for(let e=0;e<4;e++){let t=e%2,n=e>1?1:-1;o.setMatrixAt(e,c.makeTranslation(n*(8.1+t*1.2),5.4+t*2.12,-13.21-t*2.77))}return o.frustumCulled=!1,n.add(o),e=>{o.visible=e>60.96}}function M(t,l,f){let m=new o;t.add(m);let g=h(98),_=new p,C=[],w=[];for(let e of[-1,1])for(let t=0;t<26;t++){let n=(e<0?-42:24)+e*(3+2.7*D(t*.88)),r=-t*47+(e===1?10:-12),i=4+3*D(t*.83)+g()*3;C.push([n,i,r]),w.push([n,i+2,r,19],[n,i+2,r,7])}_.cylinder(0,-29,0,4.2,58,b,0,0,0,9,.53),_.cylinder(0,-4,0,2.4,1.2,S),_.cylinder(0,-3,0,2.48,.61,T,1.4),_.cylinder(0,-.7,0,2.72,1.41,x),_.cylinder(0,.39,0,2.72,.8,S,0,0,0,16,1.2),_.cylinder(0,.83,0,2.76,.29,E,1.38);for(let e of[-2,2])_.cylinder(e,5.7,0,.13,11.4,b),_.cylinder(e,11.2,0,.22,.52,T,2);_.box(0,11,0,5,.21,.23,S);let k=(e,t)=>e.position.set(...C[t]);_.repeat(m,l,C.length,k),v(m,f,w,E);let A=new e(new s(1,1,6,26),new d({uniforms:f,side:2,vertexShader:`varying vec2 v;varying float fog;uniform float clk;
   void main(){
     v=uv;float t=1.-v.y;
     float a=clk*4.34+instanceMatrix[3].z*.18-t*13.;
     vec3 q=vec3(position.x*4.+t*(.33*sin(a)+.21*cos(a*1.41)),11.-t*(6.+.71*cos(a)),t*(2.2+sin(a)+.53*cos(a*.74-v.x)));
     vec4 mv=modelViewMatrix*instanceMatrix*vec4(q,1.);
     fog=smoothstep(121.,493.,-mv.z);
     gl_Position=projectionMatrix*mv;
   }`,fragmentShader:`varying vec2 v;varying float fog;
   void main(){
    vec2 p=v-.5;
    float slash=1.-smoothstep(.082,.089,abs(abs(p.x)-abs(p.y)*.87));
    vec3 surface=mix(vec3(.021,.029,.012),vec3(1.,.75,.003),slash);
    surface*=.89+.15*sin(v.x*8.+v.y*9.);
    gl_FragColor=vec4(mix(surface,vec3(.6,.224,.124),fog),1.);
    #include <colorspace_fragment>
   }`}),C.length),j=new a;C.forEach((e,t)=>{k(j,t),j.updateMatrix(),A.setMatrixAt(t,j.matrix)}),m.add(A);let M=new e(new r(1,0),new i({color:16760360}),C.length*7);M.frustumCulled=!1,m.add(M);let N=new u,P=[];for(let e=0;e<860;e++)P.push(g(),g(),g());N.setAttribute(`position`,new n(P,3));let F=new c(N,new d({uniforms:f,transparent:!0,blending:2,depthWrite:!1,vertexShader:`uniform float clk;varying float fade;
   void main(){
    float speed=19.+position.y*32.;
    vec3 p=vec3((position.x-.5)*53.,position.y*21.-2.,mod(220.*position.z+clk*speed,220.)-185.);
    p.y+=1.3*sin(p.x*3.+clk*6.);p.x+=1.3*sin(p.y+clk*3.);
    vec4 mv=modelViewMatrix*vec4(p,1.);
    fade=smoothstep(60.5,62.,clk)*(1.-smoothstep(90.,93.,clk))*smoothstep(2.,11.,-mv.z)*(1.-smoothstep(92.,180.,-mv.z));
    gl_PointSize=clamp(68./max(1.,-mv.z),1.,12.);
    gl_Position=projectionMatrix*mv;
   }`,fragmentShader:`varying float fade;
   void main(){
    gl_FragColor=vec4(1.,.63,.02,fade*(1.-smoothstep(.05,.5,length(gl_PointCoord-.5))));
    #include <colorspace_fragment>
   }`}));return F.frustumCulled=!1,t.add(F),e=>{if(m.position.z=y(e-62.2),m.visible=e>54&&e<98,F.visible=e>60.5&&e<93,m.visible){for(let t=0;t<M.count;t++){let[n,r,i]=C[Math.floor(t/7)],a=t*2.39,o=(e*1.9+t*.344)%1;j.position.set(n+D(a)*1.71*(1-o),r+1+2.76*o,i+O(a)*1.6+o*1.31),j.scale.set(.73*(1-o),1.64*(1-o),.79*(1-o)),j.rotation.set(.35,D(a+e),.2*D(a)),j.updateMatrix(),M.setMatrixAt(t,j.matrix)}M.instanceMatrix.needsUpdate=!0}}}function N(e,t,n){let r=new o;e.add(r);let i=k(r,t,n),a=A(r,n,t),s=M(e,n,t),c=j(e,t);return e=>{r.position.z=y(e-53.34),r.visible=e>27&&e<72,r.visible&&(i(e),a(e)),s(e),c(e)}}export{N as dema};