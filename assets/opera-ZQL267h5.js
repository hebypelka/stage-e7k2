import{D as e,E as t,G as n,Q as r,U as i,_ as a,at as o,b as s,d as c,et as l,f as u,h as d,j as f,k as p,m,mt as h,ot as g,q as _,st as v,ut as y,w as b,z as x}from"./three-CELYSnVo.js";import{_ as S,b as C,c as w,d as T,f as E,g as D,l as O,m as k,p as A,t as j,v as M,x as N,y as P}from"./index-BV82ij3W.js";function F(e){let r=S(249),a=new t;e.add(a);let o=12224598,s=9173228,l=T(a),u=[];for(let e=0;e<3;e++){let t=3+2*e,r=e*2,i=e*16+20;D(a,new h(t,.102,7,72),new n({color:o,metalness:.6,roughness:.31}),0,r,0).rotation.x=1.571;for(let e=0;e<i;e++){let n=N*e/i,a=t*E(n),c=t*M(n),d=1.3+.64*M(n*8);l.rod(O(a,r,c),O(a,r-d,c),.023,o),l.orb(a,r-d,c,.187,s,!0,1,1.98),l.rod(O(a,r,c),O(a,r+.67,c),.068,16106897),l.orb(a,r+.83,c,.131,16766854,!0,1,2.1),u.push([a,r+.8,c,4.4,16749367],[a,r-d,c,2.1,s]),e%4==0&&l.rod(O(a,r,c),O(0,11,0),.043,o)}}l.rod(O(0,-2,0),O(0,52,0),.127,o),l.orb(0,-1.7,0,1.13,16770723,!0,1,1.54),l.end(),A(a,u);let p=new c;p.setAttribute(`position`,new b([1,0,0,0,.36,.07,-.74,0,0,1,0,0,-.74,0,0,0,-.36,.07,-.58,0,0,-1,.31,0,-1,-.31,0],3)),p.computeVertexNormals();let m=new f(p,new i({side:2}),832);m.frustumCulled=!1,e.add(m);let g=new _,v=Array.from({length:m.count},(e,t)=>(m.setColorAt(t,new d([16768628,12359,12648191,16758102,16425021][t%5])),[r(),r()*2-1,r()*2-1,.27+r()*.62,r()*N])),y=Array.from({length:11},(t,n)=>{let r=D(e,new h(1,.006+n*48e-5,5,120),new i({color:10485750,transparent:!0,opacity:.43,blending:2,depthWrite:!1}));return r.rotation.x=1.571,r});return(e,t)=>{a.position.set(1,40-29*C(e,.8,6.5)+38*C(e,9,18),-34),a.visible=e<37,a.rotation.set(.08*E(.8*e),e*.24,.13*M(.68*e));let n=C(e,27,46);if(m.visible=e>11.8,m.count=t?476:832,m.visible){for(let t=0;t<m.count;t++){let[r,i,a,o,s]=v[t],c=12*r+.68*e+.12*i,l=13+i*2+2*M(3*c+r*4),u=C(e-5*r,11.8,18);g.position.set(l*E(c)+84*(1-u),5+17*r+a*1.7+2.6*M(c*2)+n*(15+22*r),-24+M(c)*l-4*n),g.rotation.set(0,-c-1.571+.31*M(11*e+s),.27*E(c*2)+.18*n),g.scale.setScalar(o*u*(.69+.31*M(e*4+s))),g.updateMatrix(),m.setMatrixAt(t,g.matrix)}m.instanceMatrix.needsUpdate=!0}for(let[t,n]of y.entries()){let r=C(e-t*.69,36,43),i=e*.48+t;n.visible=r>.01,n.scale.setScalar(r*(16.4+3.1*M(i))),n.position.set(M(i)*2,13+t*6.2+M(i)*1.6,-25+E(i)*2),n.rotation.z=.24*E(i),n.rotation.y=.17*M(i)}}}var I=`
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float n(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);}
float fb(vec2 p){return n(p)*.52+.28*n(p*2.13)+.14*n(p*4.29)+.06*n(p*8.46);}
`;function L(e,t){let n=new r(1,1,16,30),i=[];for(let e=0;e<48;e++)i.push(e%16,Math.floor(e/16));n.setAttribute(`tile`,new p(new Float32Array(i),2));let a=new f(n,new v({uniforms:t,side:2,vertexShader:`
  uniform float t;attribute vec2 tile;varying vec2 v;varying float id,flame,layer;
  void main(){
   v=uv;layer=tile.y;id=tile.x;
   float t0=t-layer*.87-.3*cos(id*2.4);
   float swing=smoothstep(12.4,19.4,t0);
   float lift=smoothstep(25.1,38.,t0);
   float spin=smoothstep(36.,43.,t);
   float side=layer==1.?-1.:1.;
   float a=tile.x*.392699+.19635*layer+side*(t*.026+.86*swing+.73*lift+spin*2.);
   float open=1.28*swing-.94*lift+.06*cos(.91*t+id);
   float z=uv.y;float thickness=sin(z*3.141592);
   float w=pow(max(0.,thickness),.76)*(.87+z*.51);
   float L=11.6+layer*4.7;
   float off=L*z;
   float x=(v.x-.5)*w*(3.46+layer*2.21);
   float y=1.72+layer*2.1+off*cos(open)+swing*4.3+lift*(13.+9.*layer)+spin*57.;
   float d=off*sin(open)+w*(1.-4.*(v.x-.5)*(v.x-.5))*2.41;
   vec3 p=vec3(x*cos(a)+y*sin(a),y*cos(a)-x*sin(a),d);
   p.z+=-62.81-layer*.4+6.*swing+lift*31.;
   p.y+=18.+lift*9.;
   flame=swing*(1.-.56*lift);
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,fragmentShader:`
  varying vec2 v;varying float id,flame,layer;uniform float t;
  void main(){
    float x=abs(v.x-.5);
    float phase=v.y*6.-x*1.77;
    float rib=min(x,abs(fract(phase)-.5)*.51);
    float bezel=1.-smoothstep(.006,.013,min(rib,.5-x));
    float bubbles=length(vec2((x-.22)*1.6,(fract(v.y*6.)-.5)));
    float core=1.-smoothstep(.09,.18,bubbles);
    float q=.5+.5*cos(24.*v.y-x*8.+id*1.571-t*.61);
    vec3 glass=mix(vec3(.006,.051,.23),vec3(.009,.7,.81),q);
    glass=mix(glass,mix(vec3(.41,.038,.57),vec3(1.,.51,.12),q),flame*.78);
    glass+=vec3(.28,.94,1.)*core+.25*pow(1.-2.*x,4.);
    glass*=.27+.29*flame+.105*layer;
    glass=mix(glass,vec3(1.,.56,.14)*(.53+.33*flame),bezel);
    gl_FragColor=vec4(glass,1.);
    #include <colorspace_fragment>
  }`}),48);a.frustumCulled=!1,e.add(a);let o=D(e,new y(1,42,22),new v({uniforms:t,vertexShader:`varying vec3 w,N;void main(){w=(modelMatrix*vec4(position,1.)).xyz;N=normal;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`uniform float t;varying vec3 w,N;${I}
 void main(){
   vec3 eye=normalize(cameraPosition-w);
   float f=1.-abs(dot(normalize(N),eye));
   float m=fb(N.xy*3.+vec2(t*.06,-t*.04)+N.z);
   vec3 c=mix(vec3(.01,.114,.35),vec3(.98,.72,.44),smoothstep(.13,.74,m+N.y*.29));
   c+=vec3(.16,.68,1.)*pow(f,1.5)+vec3(1.,.91,.73)*pow(max(0.,dot(eye,reflect(normalize(vec3(.4,-.78,-1.)),normalize(N)))),69.);
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
 }`}),0,18,-57);return e=>{let t=C(e,13.4,21);o.position.set(0,18+C(e,26,38)*57,-57+t*12),o.scale.setScalar(1.7+t*(4.1+.4*M(e*1.66))),a.visible=e<43,o.visible=e<38}}function R(e,t){let n=new r(1,1,1,10),i=S(361),a=[];for(let e=0;e<1440;e++){let t=e%54,n=t%2?-1:1;a.push(n*(10.3+4.4*E(t*8.01)),33-92*(t*.618%1),i(),i())}n.setAttribute(`fan`,new p(new Float32Array(a),4));let o=new f(n,new v({uniforms:t,side:2,vertexShader:`uniform float t;attribute vec4 fan;varying float h,k;
 void main(){
   float a=fan.z*6.283185;
   k=fan.w;h=uv.y;
   float life=smoothstep(12.4,17.,t-fan.w*2.);
   float s=sin(a)*2.1;
   float spread=h*h*(1.72+fan.w*1.71);
   float blade=(.077+.31*pow(max(0.,sin(3.14159*h)),.65))*(1.-smoothstep(.87,1.,h));
   float x=fan.x+sign(fan.x)*4.68+spread*cos(a)+position.x*blade;
   float z=fan.y+spread*sin(a)+position.x*.1;
   float y=-5.4+h*(4.7+fan.w*3.7+life*2.7);
   x+=h*h*(1.61*sin(t*.71+z*.073+h*2.)+.43*sin(t+fan.z*21.));
   z+=h*h*.75*cos(t+fan.x);
   gl_Position=projectionMatrix*viewMatrix*vec4(x,y,z,1.);
 }`,fragmentShader:`uniform float t;varying float h,k;
 void main(){
    float s=smoothstep(13.,19.,t)*(1.-smoothstep(33.,42.,t));
    vec3 b=mix(vec3(.006,.071,.091),vec3(.019,.37,.45),h*h);
    b=mix(b,vec3(.36,.044,.39),s*.9);
    vec3 c=mix(vec3(.087,.91,.89),vec3(1.,.57,.14),k);
    gl_FragColor=vec4(mix(b,c,smoothstep(.76,.99,h))*.71,1.);
    #include <colorspace_fragment>
 }`}),1440);return o.frustumCulled=!1,e.add(o),o}function z(e,t){let n=D(e,new a(1,1,1,125,48,!0),new v({uniforms:t,side:2,transparent:!0,depthWrite:!1,vertexShader:`
   varying vec2 v;varying float a;uniform float t;
   void main(){
    v=uv;
    a=smoothstep(37.,45.1,t);
    float r=70.-a*24.-v.y*17.+4.*cos(v.x*25.1327+v.y*12.+t);
    float angle=v.x*6.2831853+v.y*2.+t*.22;
    float y=-21.+v.y*(124.+5.*cos(angle*3.));
    vec3 P=vec3(r*cos(angle),y,r*sin(angle)-17.);
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
   }`,fragmentShader:`uniform float t;varying vec2 v;varying float a;
  ${I}
  void main(){
    vec2 p=vec2(v.x*17.+v.y*4.-t*.32,v.y*26.-t*1.36);
    float n1=fb(p*vec2(.4,.13));
    float k=fb(p+vec2(n1*4.,n1*8.));
    float band=fract(v.y*9.+v.x*3.-t*.62+k*.28);
    float rim=exp(-abs(band-.53)*24.);
    float crest=smoothstep(.46,.79,k);
    vec3 water=mix(vec3(.007,.086,.22),vec3(.021,.53,.78),n1);
    water+=vec3(.49,1.,.97)*(crest*.89+rim*.91);
    gl_FragColor=vec4(water,a*(.19+.44*k+.23*rim+.27*crest));
    #include <colorspace_fragment>
  }`}));n.frustumCulled=!1;let r=S(449),i=new c,o=[];for(let e=0;e<1490;e++)o.push(r(),r(),r());i.setAttribute(`position`,new b(o,3));let s=new l(i,new v({uniforms:t,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
 uniform float t; varying float alpha;
 void main(){
   float a=position.x*6.2831853+.21*t;
   float ascent=smoothstep(35.,49.,t);
   float h=mod(position.y*94.+t*3.+ascent*53.,94.)-11.;
   float r=8.+position.z*19.+1.41*sin(a+t+.2*h);
   vec3 p=vec3(r*cos(a),h,r*sin(a)-11.);
   vec4 eye=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*eye;
   gl_PointSize=clamp((44.+171.*position.z*position.z)/max(1.,-eye.z),1.,35.);
   alpha=smoothstep(2.,11.,-eye.z)*(1.-smoothstep(42.,67.,-eye.z))*(.29+.44*ascent);
 }`,fragmentShader:`varying float alpha;
 void main(){
    vec2 p=gl_PointCoord-.5;
    float h=length(p);
    float rim=(1.-smoothstep(.38,.49,h))*smoothstep(.14,.43,h);
    float dotLight=1.-smoothstep(.05,.134,length(p+vec2(.191,.18)));
    gl_FragColor=vec4(.48,.93,1.,alpha*(.53*rim+dotLight));
    #include <colorspace_fragment>
 }`}));return s.frustumCulled=!1,e.add(s),({t:e,low:t})=>{n.visible=e>37,i.setDrawRange(0,t?650:1490)}}function B(t,n,r){let i=L(t,n),a=R(t,n),o=z(t,n),c=new d(472905),l=new d(1773127),u=new d(1275018),f=new s(16749892,0);f.position.copy(O(-9,21,-40)),t.add(f);let p=t.children.find(t=>t instanceof e),m=new d(9240569),h=new d(13536511),g=t.fog;return e=>{let t=e.t,n=C(t,37,48),s=j(t,12.41,18.55,28,37);i(t),o(e),a.count=e.low?685:1440,g.color.copy(c).lerp(l,s).lerp(u,n),g.density=.012+.004*s+.003*n,p.color.copy(m).lerp(h,s),f.intensity=s*3.76;for(let e=0;e<2;e++){let i=r[e],a=e?1:-1,o=C(t,26.61+e*.72,36.78);i.rotation.z=-a*o*1.21,i.rotation.y=a*o*.16,i.position.set(a*(o*23+n*22),35*o-51*n,9*o)}}}function V(e,n,i){let a=S(12),o=14392666;for(let e of[-1,1]){let t=i[+(e>0)],n=T(t),r=[];for(let t=0;t<34;t++){let r=(6+t*.74)*e,i=-54+7*M(t*.14),a=-11+3.1*E(t*.21)+t*.68+6*M(w*t/11)**2;n.rod(O(r,-25,i),O(r,a,i),.34,10119495);for(let e of[a,a-1,a-4.3])n.rod(O(r,e,i),O(r,e-.14,i),.385,o);n.box(r,a-.36,i+.34,.32,.5,.035,1578276),n.box(r,a-4.64,i+.34,.35,.08,.04,16755813,0,0,!0)}for(let t=0;t<14;t++){let i=39-9*t,s=t===6||t===8?11:35;for(let t=0;t<3;t++){let r=t*12;if(r>=s)break;n.box(e*24,r+3.6,i,.46,7,2.38,2703436),n.box(e*23.69,r+3.6,i,.12,7,.124,o);for(let t=0;t<8;t++){let a=w*.5*t/8,s=a+w/16;n.rod(O(23.7*e,r+6.18+4.4*M(a),i-4.5+4.5*E(a)),O(23.7*e,r+6.18+4.4*M(s),i-4.5+4.5*E(s)),.085,o)}}if(s===35)for(let t=0;t<9;t++){let r=t*.13,a=r+.13;n.rod(O(e*(5+20*E(r)),29+21*M(r),i),O(e*(5+20*E(a)),29+21*M(a),i),.76,3159612)}for(let t=0;t<13;t++){let t=e*(9.6+a()*12),o=a()*4-2,s=i-4+a()*9,c=O(t,-8,s);for(let e=0;e<3;e++){let i=O(t+1.6*a(),o+a()*3,s+1.6*a());n.rod(c,i,.29,[811102,2711903,1070948][e],!1,.052),a()<.24&&(n.orb(i.x,i.y,i.z,.078,5307869,!0),r.push([i.x,i.y,i.z,1.52,2162660]))}}}n.end(),A(t,r)}D(e,new m(23.75,144),new v({uniforms:n,transparent:!0,side:2,depthWrite:!1,vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform float t,rise;
 void main(){
   float a=atan(p.y,p.x),r=length(p);
   float star=abs(sin(a*6.));
   float r1=r+.13*sin(t*.71+p.y);
   float flower=abs(r1-5.8-4.5*star);
   float lead=min(min(flower,abs(r-10.9)),abs(sin(a*12.)*r));
   float veins=sin(5.*p.x+sin(2.4*p.y))*sin(3.*p.y+sin(3.*p.x));
   vec3 col=mix(vec3(.002,.063,.17),vec3(.11,.97,1.),exp(-flower*.71));
   col+=vec3(.92,.48,.12)*(.24+.78*rise)*smoothstep(.76,.97,sin(a*18.+.22))*step(11.9,r);
   col+=vec3(.9,.53,.2)*exp(-r*.37)*(1.+rise*4.);
   col*=.84+.16*veins;
   col=mix(vec3(.023,.037,.036),col,smoothstep(.04,.18,lead));
   gl_FragColor=vec4(col,.85);
   #include <colorspace_fragment>
 }`}),0,18,-64.7);let s=new t;e.add(s);let c=new v({transparent:!0,depthWrite:!1,uniforms:n,side:2,blending:2,vertexShader:`varying vec2 v;varying float r;uniform float t;
 void main(){
  v=uv;float a=uv.x*6.283185;float ph=t*2.7+instanceMatrix[3].x*2.;
  float s=sin(ph);float y=uv.y;float tail=max(0.,.66-y);
  r=(y>.66?pow(max(0.,1.-pow((y-.66)/.34,2.)),.62)*(.92-.18*s):.69+.14*sin(y*13.+ph+4.*a));
  vec3 p=vec3(r*cos(a),y>.66?3.1*(y-.66)-.21*s:-tail*6.6,r*sin(a));
  p.x+=tail*sin(6.*y+ph*.6);p.z+=tail*cos(6.*y+ph*.55);
  gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
 }`,fragmentShader:`varying vec2 v;varying float r;uniform float t;
 void main(){
   float f=pow(.5+.5*cos(v.x*75.398),4.);
   float alpha=v.y<.66?f*v.y*.78:.13+.47*pow(f,4.)+exp(-abs(v.y-.66)*76.)*.78;
   vec3 c=mix(vec3(.2,.84,1.),vec3(1.,.51,.22),smoothstep(.7,.95,v.y));
   gl_FragColor=vec4(c,alpha);
   #include <colorspace_fragment>
 }`}),l=new f(new r(1,1,64,23),c,29);s.add(l),l.frustumCulled=!1;let u=new _,d=Array.from({length:29},(e,t)=>[(t%2?1:-1)*(10+a()*10),a()*45,a()*49-42,.6+a()*1.23]);return e=>{d.forEach(([t,n,r,i],a)=>{let o=(n+e*(.81+.47*i))%47;u.position.set(t+2*M(e*.53+a),o-6+.33*M(e*2.7+t*2),r+2*E(e*.33+n)),u.rotation.set(.18*M(e+a),a,.18*E(e*.64+a)),u.scale.setScalar(i*Math.min(1,o*.3,(47-o)*.27)),u.updateMatrix(),l.setMatrixAt(a,u.matrix)}),l.instanceMatrix.needsUpdate=!0}}function H(){let e=document.createElement(`canvas`);e.width=224,e.height=320;let t=e.getContext(`2d`),n=S();t.fillStyle=`#ffedcd`,t.fillRect(0,0,224,320),t.fillStyle=`#543f2f`,t.font=`italic 20px Georgia`,t.textAlign=`center`,t.fillText(`Nocturne`,112,32);for(let e=0;e<7;e++){let r=53+e*36;for(let e=0;e<5;e++)t.fillRect(18,r+4*e,188,1);for(let e=0;e<14;e++){let i=24+e*13,a=r+3+Math.floor(n()*9)*2;t.beginPath(),t.ellipse(i,a,3,2,-.55,0,N),t.fill(),t.fillRect(i+2,a-12,1,12)}}let r=new u(e);return r.colorSpace=o,r}function U(){let e=new g,a=S(315),o={t:{value:0},rise:{value:0}},s=F(e);k(e,472905,.012,9240569,476772,10024703,[-25,60,-34],4),P(e,`vec2 p=d.xz/max(.01,d.y+.085);
 float vol=fb(p*2.+t*.026);
 float sea=pow(max(0.,1.-abs(vol-.46)*4.),6.);
 float rays=fb(vec2(atan(d.z,d.x)*21.,d.y*.21+t*.12));
 c=mix(vec3(.001,.018,.036),vec3(.08,.51,.62),smoothstep(-.36,.91,d.y));
 c+=vec3(.13,.48,.54)*sea*max(0.,d.y)+.38*rays*c;
 c+=vec3(.41,.83,.88)*pow(max(0.,dot(d,normalize(vec3(.22,.74,-.45)))),12.);
 float violet=smoothstep(12.41,18.55,t)*(1.-smoothstep(28.,37.,t));
 vec3 dusk=vec3(.009,.002,.042)+vec3(.29,.048,.53)*vol*(.26+.84*rays)+vec3(.61,.22,.53)*sea;
 c=mix(c,dusk,violet);
 float outflow=smoothstep(40.,51.,t);
 float ring=length(d.xz+.09);
 c+=vec3(.41,1.,.86)*outflow*exp(-abs(ring-.4+.094*vol)*17.)*max(d.y,.0);
 c*=1.-.44*outflow*smoothstep(.57,1.,d.y);`,o);let c=[new t,new t];e.add(...c);let l=V(e,o,c),u=B(e,o,c),d=10131845,p=3162700,m=14129235,y=T(e),b=[];for(let e of[-1,1]){let t=c[+(e>0)],n=T(t),r=[];for(let t=0;t<14;t++){let i=e*25,o=39-9*t,s=t===6||t===8?11:35;n.rod(O(i,-13,o),O(i,s,o),1.25,d,!1,.96);for(let e=0;e<12;e++){let t=e*N/12;n.rod(O(i+E(t)*1.13,-13,o+M(t)*1.13),O(i+E(t)*.94,s,o+M(t)*.94),.185,8681317)}for(let a of[0,11,23,35])if(!(s<a)){if(n.box(i,a,o,4.5,.83,4.5,p),n.rod(O(i,a-.8,o),O(i,a,o),1.31,m,!1,2.1),n.box(i+e*4,a,o,9,.55,9,d),n.box(i+e*4,a+.68,o+4,8.4,.15,.13,m),t<13){let e=e=>O(i,a+5.4+4.5*M(e),o-4.5+4.5*E(e));for(let t=0;t<12;t++)n.rod(e(t*w/12),e((t+1)*w/12),.44,d)}n.orb(i-e*2.7,a+1,o,.31,16759664,!0),r.push([i-e*2.7,a+1,o,6,16756818])}for(let t=0;t<11;t++){let t=a(),r=.4+a()*1.7;n.box(i-e*t*9,-3+t*4,o+a()*7,r,r,r,p,a()*3,a()*3)}}n.end(),A(t,r)}for(let t of[12,13,16,19,21,24])D(e,new h(t,t===24?.61:.24,8,90),new n({color:m,metalness:.4}),0,18,-64);for(let e=0;e<36;e++){let t=e*N/36;y.rod(O(13*E(t),18+13*M(t),-64),O(24*E(t),18+24*M(t),-64),.33,p),y.orb(16*E(t),18+16*M(t),-63.7,.3,16764548,!0),b.push([16*E(t),18+16*M(t),-63.7,4,16761456])}y.box(0,-.8,12,16,1.56,48,p);for(let e=-4;e<=4;e++)for(let t=-7;t<=15;t++){let n=e*2,r=t*2;y.box(n,-.29,r,1.965,.55,1.965,(e+t)%2?7701380:1913918)}for(let e of[-7,7]){y.box(e,.01,8,.13,.06,47,m);for(let t=0;t<12;t++)y.rod(O(e,0,29-t*4),O(e,1,29-t*4),.072,m),y.orb(e,1,29-t*4,.14,16766610,!0),b.push([e,1,29-t*4,2.3,16761447])}let j=new t;e.add(j),j.position.set(-4,1,-17);let I=T(j);I.box(0,0,0,4,.78,3,1051927);for(let e of[.36,-.31])I.box(0,e,0,4.04,.054,3.04,m);I.box(0,.15,1.8,4,.13,.74,2299170);for(let e of[-1.94,1.94])I.box(e,.249,1.8,.12,.33,.72,1183256);I.rod(O(1.86,.34,.92),O(1.86,2.31,.92),.031,m);for(let e=0;e<42;e++){let t=e*.085-1.742;I.rod(O(t,.41,1.48),O(t,.41,-1.44+e*.025),.012,16499805)}for(let e of[-.22,0,.22])I.rod(O(e*.3,-.24,0),O(e,-1.8,.72),.04,m);I.box(0,1.48,-.3,4,.12,3,857376,.44);for(let e=0;e<42;e++)I.box(e*.09-1.845,.28,1.8,.087,.08,.56,16773844),e%7!=2&&e%7!=6&&I.box(e*.09-1.8,.36,1.67,.065,.09,.38,1248278);for(let e of[-1,1])for(let t of[-1,1])I.rod(O(e*1.72,-2,t),O(e*1.72,0,t),.087,m);I.end(),j.scale.setScalar(1.65);let L=new f(new r(.61,.86),new i({map:H(),side:2}),116);e.add(L);let R=new _;y.end(),A(e,b);let z=new t;e.add(z);let U=new v({uniforms:o,side:2,vertexShader:`uniform float t;varying vec2 v;varying vec3 w;
 void main(){
  v=uv*2.-1.;float x=v.x,a=abs(x),z=v.y;
  vec3 p=vec3(x*17.,1.5*exp(-abs(x)*6.)-a*1.+sin(t*1.4-a*3.)*pow(a,1.9)*5.,z*6.2*pow(max(0.,1.-a),.76)+3.6*a);
  p.z+=smoothstep(.72,1.,z)*exp(-a*22.)*15.;
  p.z-=smoothstep(.66,1.,-z)*exp(-abs(a-.115)*46.)*3.;
  w=(modelMatrix*vec4(p,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`varying vec2 v;varying vec3 w;uniform float t;
 void main(){float a=abs(v.x);
 vec3 nn=normalize(cross(dFdx(w),dFdy(w)));
 float rim=max(.0,1.-abs(dot(nn,normalize(cameraPosition-w))));
 float l=fract(a*24.+v.y*2.+.55*sin(v.y*6.+a*4.)-t*.31);
 float spots=smoothstep(.86,1.,sin(a*147.)*cos(v.y*43.));
 vec3 c=mix(vec3(.004,.033,.076),vec3(.063,.41,.58),exp(-a*4.)+.18*sin(v.y*4.));
 c+=vec3(.14,.86,.96)*(spots*.85+pow(rim,3.)*.63+.41*pow(l,14.));
 float vein=.5+.5*cos(107.*a+v.y*5.+sin(27.*a-t)*1.8);
 float wave=smoothstep(13.,20.,t)*(1.-smoothstep(29.,36.,t));
 c=mix(c,c.zxy,.35*wave);
 c+=vec3(.97,.71,.29)*(smoothstep(.95,.99,abs(v.y))+.8*smoothstep(.94,.99,a)+.23*pow(vein,14.)*pow(a,1.3));
 c+=vec3(.5,.91,1.)*pow(.5+.5*cos(a*28.+v.y*2.-t*1.7),15.)*.33;
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}),W=new r(1,1,98,42),G=new r(1,1,52,22),K=Array.from({length:9},(e,t)=>{let n=D(z,t?G:W,U);return n.scale.setScalar(t===0?1.12:.17+.13*a()),n.frustumCulled=!1,n}),q=A(e,Array.from({length:3500},()=>[(a()-.5)*68,a()*49-8,a()*88-56,a()*.23+.023,a()>.3?8712959:16760163])),J=new v({uniforms:o,transparent:!0,side:2,depthWrite:!1,blending:2,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform float t;
 void main(){float a=sin(v.x*3.14159)*v.y*(.53+.24*sin(v.x*53.+t)+.19*sin(v.x*29.-t*.8));
 gl_FragColor=vec4(.22,.78,.92,.19*a);}`}),Y=new f(new r(1,1),J,13),X=new _;for(let e=0;e<13;e++)X.scale.set(6+a()*8,66,1),X.position.set(12-a()*26,16,-61+e*5),X.rotation.z=-.23-.13*a(),X.updateMatrix(),Y.setMatrixAt(e,X.matrix);e.add(Y);let Z=D(e,new r(18,44),new v({uniforms:o,transparent:!0,blending:2,depthWrite:!1,vertexShader:`varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float t;varying vec2 v;void main(){vec2 a=v*.93;float k=t*.52;
 for(int i=0;i<4;i++){a+=.57*sin(a.yx*1.3+k+float(i));a=mat2(.84,-.61,.61,.84)*a;}
 float f=pow(max(.0,1.-abs(sin(a.x)+cos(a.y))),7.);gl_FragColor=vec4(.44,1.,.92,.34*f);}`}),0,.015,8);return Z.rotation.x=-w/2,{scene:e,spawn:(e,t)=>t.set(0,0,16),ground:(e,t)=>t.set(x.clamp(t.x,-6.34,6.34),0,x.clamp(t.z,-12,29)),focus:(e,t)=>t.set(0,10+5*M(e*.22)+C(e,39,49)*64,-22),ride(e,t){if(e<42)return!1;let n=C(e,42,53.58);return t.set(M(n*w)*5,57*n*n,10-40*n),!0},takeover:e=>e>=8&&e<13||e>15&&e<20.8||e>=27&&e<35||e>43,update(e){let t=o.t.value=e.t;o.rise.value=C(t,22,32),l(t),s(t,e.low),u(e);for(let[e,n]of K.entries()){let r=e===0?0:N*e/8;n.position.set(e===0?M((t-21)*.112)*2.5:15.5*E(r+t*.17),e===0?18+M(t*.37)*2:13+5*M(r+t*.14),e===0?-49+1.63*t:-32+14*M(r+t*.17)),n.rotation.set(.08*M(r+t*.42),w+.38*E(r+t*.12),.21*M(t*.56+e))}j.position.y=3+M(t*.69)+C(t,31,43)*5,j.rotation.set(.15*M(t*.74),-.91+t*.088,.15*E(.63*t)),q.position.y=M(t*.17)*5,L.count=e.low?35:62;for(let e=0;e<L.count;e++){let n=(e*.618+t*.035)%1,r=9*n+e*128;R.scale.setScalar(.81*C(n,0,.09)*(1-C(n,.88,1))*(1-.83*C(t,14,18))),R.position.set(j.position.x+(1+13*n)*E(r),j.position.y+2.65+18*n,-16+(2+11*n)*M(r)),R.rotation.set(r,t+e,r*.3),R.updateMatrix(),L.setMatrixAt(e,R.matrix)}L.instanceMatrix.needsUpdate=!0},director(e,t){let n=e.t;if(n<8)t.position.set(6-n*.62,1.8+n*.26,25-3*n),t.lookAt(-3,6,-18);else if(n<15)t.position.set(-9.1+(n-8)*1.58,6.8+1.5*E(n*.6),-6.64),t.lookAt(-4,3.8,-17);else if(n<21){let e=C(n,15,21);t.position.set(9-12*e,8+8*e,10-12*e),t.lookAt(0,17,-56),t.rotateZ(.09-.13*e)}else if(n<27){let e=C(n,21,27);t.position.set(-11+15*e,9+4*e,-3-7*e),t.lookAt(6-8*e,13+7*e,-24),t.rotateZ(.24-.5*e)}else if(n<35){let e=C(n,27,35);t.position.set(-12+7*e,7+2*e,4+e*21),t.lookAt(3,16+3*e,-9),t.rotateZ(.09-.21*e)}else if(n<45){let e=C(n,35,45);t.position.set(5.1-9.4*e,3+6*e,30-16*e),t.lookAt(3,13+17*e,-9-11*e)}else{let e=C(n,45,53.6);t.position.set(6*E(e*6),8+43*e,15-44*e),t.lookAt(0,22+56*e,-20-16*e),t.rotateZ(.42*M(e*w))}t.fov=n>=8&&n<15?53:n>=15&&n<21?56:n>=27&&n<45?73:64}}}export{U as buildOpera};