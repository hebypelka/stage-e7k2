import{_ as e,b as t,d as n,f as r,g as i,h as a,l as o,n as s,o as c,p as l,s as u,t as d,v as f}from"./index-BbySycgq.js";import{A as p,B as m,D as h,E as g,F as _,G as v,H as y,I as ee,O as te,Q as b,S as ne,U as re,V as ie,_ as ae,b as oe,d as se,et as ce,g as le,h as ue,i as de,j as fe,k as pe,l as me,mt as he,nt as ge,ot as _e,q as x,rt as ve,s as ye,st as S,t as be,ut as xe,v as Se,vt as C,w,z as T}from"./three-CELYSnVo.js";function Ce(s){let c=e(2121),u=new x,d=new fe(new le(1,1,5),new v({roughness:.71,side:2}),336);d.frustumCulled=!1,s.add(d);let p=Array.from({length:56},(e,t)=>{for(let e=0;e<6;e++)d.setColorAt(t*6+e,new ue(e===5?16760360:e===4?4333344:2103587));return[c()*11,3+c()*10,c()*39,c()*7,.54+.66*c()]});function m(e,t,n,r,i,a,o,s){u.position.set(t,n,r),u.scale.set(i,a,o),u.rotation.set(0,0,s),u.updateMatrix(),d.setMatrixAt(e,u.matrix)}let h=new g;s.add(h);let _=[],y=n(h),ee=new S({vertexShader:`varying vec2 v;varying vec3 nn;void main(){v=uv;nn=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;varying vec3 nn;
 void main(){
  float seam=abs(fract(v.x*18.)-.5), stripe=step(.49,fract(v.x*9.));
  vec3 c=mix(vec3(.18,.024,.005),vec3(.98,.52,.021),stripe);
  if(abs(v.y-.51)<.087)c=vec3(.034,.012,.008);
  if(abs(abs(v.y-.51)-.09)<.009)c=vec3(1.,.89,.51);
  c*=.81+max(dot(nn,normalize(vec3(.3,-.6,.6))),0.)*.63;
  c+=vec3(1.,.38,.014)*pow(max(0.,1.-v.y),3.)*3.1;
  gl_FragColor=vec4(c*(1.-.6*smoothstep(.43,.48,seam)),1.);
  #include <colorspace_fragment>
 }`}),te=new xe(1,54,24),b=te.attributes.position;for(let e=0;e<b.count;e++){let t=.94+b.getY(e)*.27;b.setXYZ(e,b.getX(e)*t,b.getY(e)*1.23,b.getZ(e)*t)}for(let e=0;e<19;e++){let t=(e%2==0?1:-1)*(e?39+c()*84:29),n=e?23+c()*45:23,r=e?65-c()*194:0,s=e?4+c()*10:10;i(h,te,ee,t,n,r).scale.setScalar(s),y.box(t,n-1.72*s,r,.61*s,.31*s,.55*s,6960924),y.box(t,n-1.57*s,r,.65*s,.037*s,.61*s,16766515,0,0,!0);for(let e of[-1,1])for(let i of[-1,1])y.rod(o(t+e*s*.23,n-1.59*s,r+i*s*.23),o(t+e*s*.39,n-s*.87,r+i*s*.39),.014*s,3744277);_.push([t,n-1.37*s,r,s*2.7,16746278]),y.orb(t,n-1.43*s,r,s*.103,16764268,!0,1,1.49),e===0&&a(h,`BANDITOS`,16,3.8,t,n,r+s*.96,`#ffec82`,`#211612`)}return y.end(),l(h,_),e=>{if(d.visible=e>1&&e<15||e>41&&e<52,d.visible){let t=e<15?e-4:e-42;p.forEach(([e,n,i,a,o],s)=>{let c=t-e*.56,l=f(c*.42+a*.21)*9+i-30,u=6+n+3*f(c*.9+a)+.095*(c-2)**2,d=-58+14*c,p=.54*f(c*7+a)+.16;for(let e=0;e<2;e++){let t=e===0?1:-1;m(s*6+2*e,l+t*o*r(p),u+o*f(p),d,.23*o,2.38*o,.52*o,t*(p-1.571)),m(s*6+2*e+1,l+t*o*(2*r(p)+.77*r(p-.32)),u+o*(2*f(p)+.77*f(p-.32)),d-.31*o,.15*o,1.83*o,.5*o,t*(p-1.89))}m(s*6+4,l,u,d,.32*o,.88*o,1.07*o,0),m(s*6+5,l,u,d+.84*o,.134*o,.29*o,.42*o,0)}),d.instanceMatrix.needsUpdate=!0}h.visible=e>=61&&e<96,h.position.set(1.7*f(e),-38+38*t(e,61,73)+2.4*f(.68*e),12*(e-81.84))}}var E=`uniform float clk,speed,rift,squall,dawn,lightning;
uniform sampler2D grain;
float clouds(vec2 p){
 vec2 a=p;
 vec3 q=texture2D(grain,a).rgb;
 return .47*q.r+.28*texture2D(grain,a*2.013).g+.16*texture2D(grain,a*4.11).b+.09*texture2D(grain,a*8.15).r;
}`;function we(t,n){let r=e(9915),i=[],a=new ae(.74,1,1,7,10);for(let e=0;e<216;e++)i.push(e%2?-1:1,Math.floor(e/2)*.61803399%1,r(),r());a.setAttribute(`faultSeed`,new pe(new Float32Array(i),4));let o=new fe(a,new S({uniforms:n,vertexShader:E+`
 attribute vec4 faultSeed;
 varying vec3 world;
 varying float shade,id,belt;
 void main(){
   float side=faultSeed.x,k=faultSeed.z;
   float z=mod(faultSeed.y*770.+speed+470.,770.)-470.;
   float high=(position.y+.5);
   float lift=smoothstep(18.9,22.64,clk-clamp(z*.009,-.94,1.3)-k*.81)*(1.-smoothstep(31.3,37.,clk-k));
   float r=3.+9.*faultSeed.w;
   float h=high*(53.+111.*k)*lift;
   float bow=pow(high,3.)*smoothstep(.76,.98,k)*lift;
   float flank=35.+r+pow(1.-k,2.)*93.-bow*59.+(1.-lift)*53.;
   vec3 p=vec3(position.x*r+side*flank,-57.+h+position.x*2.7*high,z+position.z*r*1.12);
   p.x+=side*(sin(z*.038+high*2.)*3.+position.y*r*.49);
   world=p; shade=.29+.68*max(0.,dot(normal,normalize(vec3(-.39,.76,.53))))+.31*high;
   id=k;belt=high*8.;
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,fragmentShader:E+`
 varying vec3 world;
 varying float shade,id,belt;
 void main(){
   vec2 p=vec2(world.x*.67+world.z-speed,world.y);
   float sediment=texture2D(grain,p*vec2(.004,.06)).r;
   float stain=texture2D(grain,p*.0016).b;
   float chips=texture2D(grain,p*.102).g;
   float h=belt+.025*sin(p.x*3.)+.35*stain;
   float edge=abs(fract(h)-.5);
   float fissure=1.-smoothstep(.006,.026+fwidth(h)*.44,edge);
   float vein=exp(-edge*16.);
   vec3 rock=mix(vec3(.016,.006,.029),vec3(.183,.055,.034),stain);
   rock*=shade*(.31+sediment*.81+chips*.37);
   rock+=vec3(.13,.31,.38)*pow(clamp(1.-abs(world.y-17.)/92.,0.,1.),2.)*.13;
   float hot=smoothstep(.15,.83,stain+.19*sin(clk*1.7+id*22.));
   vec3 c=rock+mix(vec3(.012,.8,1.),vec3(1.,.28,.038),step(.72,id))*hot*(.46*vein+1.32*fissure);
   c+=vec3(.18,.5,1.)*lightning*shade*shade;
   c=mix(c,vec3(.097,.066,.136),smoothstep(76.,485.,distance(cameraPosition,world)));
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
 }`}),216);return o.frustumCulled=!1,t.add(o),o}function Te(e,t){let n=i(e,new b(1080,1100,114,105).rotateX(-Math.PI/2),new S({uniforms:t,transparent:!0,side:2,depthWrite:!1,vertexShader:E+`
  varying vec2 xz;varying vec3 wp;varying float fluff;
  void main(){
   xz=position.xz-vec2(clk*1.41,speed*.87);
   float q=clouds(xz*.00034);
   float k=smoothstep(8.9,14.4,clk)*(1.-smoothstep(18.,21.65,clk))+smoothstep(59.,63.71,clk)*(1.-smoothstep(93.,97.,clk));
   float hills=smoothstep(16.,87.,abs(position.x));
   fluff=q;
   wp=vec3(position.x,-52.+k*(20.+(13.+42.*hills)*q)-rift*23.,position.z);
   gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,fragmentShader:E+`
  varying vec2 xz;varying vec3 wp;varying float fluff;
  void main(){
   vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));
   float q=clouds(xz*.0023+fluff*.1);
   float sun=fluff*.58+max(0.,dot(n,normalize(vec3(-.31,-.23,-1.))))*.21+.21*q;
   float heat=dawn*(.33+.67*smoothstep(.0,.85,sun));
   vec3 a=mix(vec3(.24,.102,.136),vec3(1.,.66,.35),smoothstep(.13,.69,sun));
   a=mix(a,vec3(.32,.147,.10)+vec3(.74,.49,.21)*q,heat*.78);
   a=mix(a,mix(vec3(.018,.012,.069),vec3(.125,.33,.52),sun)+vec3(.19,.41,.62)*lightning,squall);
   float d=distance(wp,cameraPosition);
   float k=smoothstep(9.,14.,clk)*(1.-smoothstep(18.1,21.,clk))+smoothstep(60.,63.,clk)*(1.-smoothstep(92.,96.,clk));
   float alpha=smoothstep(.18,.56,q*.7+fluff*.44)*(1.-smoothstep(130.,535.,d))*k;
   gl_FragColor=vec4(a,alpha*.97);
   #include <colorspace_fragment>
  }`}));return n.renderOrder=-2,n.frustumCulled=!1,n}function Ee(t,n){let r=e(278),a=[],s=[],c=[];function l(e,t,n,i,u,d){let p=e;for(let m=1;m<=n;m++){let h=m/n,g=e.clone().lerp(t,h);g.x+=f(h*Math.PI)*(r()-.5)*(d?3:6),g.y+=f(h*Math.PI)*(r()-.5)*(d?2.8:5),g.z+=(r()-.5)*8;let _=o(g.y-p.y,p.x-g.x,.01).normalize().multiplyScalar(i*(1-.52*h)),v=a.length/3;for(let e of[p,g])for(let t of[-1,1])a.push(e.x+t*_.x,e.y+t*_.y,e.z),s.push(t,u,h,d?.49:1);c.push(v,v+2,v+1,v+1,v+2,v+3),!d&&m%4==0&&l(g,g.clone().add(o((r()-.5)*51,-13-19*r(),(r()-.5)*33)),10,i*.36,u,!0),p=g}}for(let e=0;e<13;e++){let t=e%2?1:-1,n=-26-r()*175,i=(24+r()*61)*t;l(o(i*1.15,105,n-14),o(i*.88,-13,n+9),38,2.1,e,!1),e%2&&l(o(i,37,n),o(-i*.81,41,n+20),46,2.35,e,!1)}let u=new se;u.setAttribute(`position`,new w(a,3)),u.setAttribute(`bolt`,new w(s,4)),u.setIndex(c);let d=i(t,u,new S({uniforms:n,transparent:!0,side:2,depthWrite:!1,blending:2,vertexShader:E+`attribute vec4 bolt;varying vec4 v;
 void main(){
   vec3 p=position;p.z+=18.*sin(.46*clk+bolt.y);
   p.x+=6.*sin(clk*.16+bolt.y);
   v=bolt;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,fragmentShader:E+`varying vec4 v;
 void main(){
   float dist=abs(v.x);
   float intensity=smoothstep(.57,.98,sin(v.y*2.39+clk*.79));
   float energy=(.064+.96*lightning)*intensity*v.w*(squall+rift);
   float a=1.-smoothstep(.025,.073+fwidth(v.x)*.5,dist);
   gl_FragColor=vec4(mix(vec3(.12,.42,1.),vec3(.83,.99,1.),a),energy*(1.9*a+.53*exp(-dist*4.1)));
   #include <colorspace_fragment>
 }`}));return d.frustumCulled=!1,d}function De(t,n){let r=new p;r.setIndex([0,2,1,1,2,3]),r.setAttribute(`position`,new w([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3));let a=e(847),o=[];for(let e=0;e<3e3;e++)o.push(a(),a(),a());r.setAttribute(`seed`,new pe(new Float32Array(o),3));let s=i(t,r,new S({uniforms:n,side:2,transparent:!0,depthWrite:!1,blending:2,vertexShader:E+`attribute vec3 seed;varying float opacity;
 void main(){
   vec3 p=vec3(mod(seed.x*146.+clk*9.,146.)-73.,mod(seed.y*91.-clk*44.,91.)-15.,mod(seed.z*153.+speed,153.)-98.);
   p+=vec3(position.x*.053-position.y*.36,position.y*1.66,-position.y*1.59);
   vec4 eye=modelViewMatrix*vec4(p,1.);
   opacity=squall*.32*smoothstep(4.,14.,-eye.z)*(1.-smoothstep(37.,107.,-eye.z))*(.33+seed.y);
   gl_Position=projectionMatrix*eye;
 }`,fragmentShader:`varying float opacity;void main(){gl_FragColor=vec4(.54,.77,1.,opacity);}`}));return s.frustumCulled=!1,s}function Oe(e,t){let n=we(e,t),r=Te(e,t),i=Ee(e,t),a=De(e,t),o=[21.22,26.24,30.77,34.21,77.04,79.7,82.99,86.67,90.13,93.64];return({t:e,low:c,still:l})=>{let u=t.rift.value=d(e,19.2,22.45,32.4,37.4),f=t.squall.value=d(e,74.9,78.25,92.45,97.1);t.dawn.value=d(e,60.18,62.93,71.69,77.71);let p=0;if(!l)for(let t of o)p+=s(e,t,3.98);t.lightning.value=Math.min(1,p)*(u+f),n.visible=e>18.91&&e<38.7,n.count=c?150:216,r.visible=e>9&&e<21.2||e>59.9&&e<96.2,i.visible=u+f>.08&&!l,a.visible=f>.02&&!l,a.geometry.instanceCount=c?850:2450}}var D=Math.PI,O=D*2,k=T.smoothstep;T.lerp;function ke(e){return()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296}var Ae=new me,je=new xe(1,16,10),Me=new Map,Ne=new Map;function Pe(e,t){let n=Me.get(e);return n||(n=t(),Me.set(e,n)),n}var A=class{p=[];n=[];c=[];i=[];m=new ie;a=new m;q=new ge;v=new C;w=new C;e=new ne;add(e,t,n,r,i,a,o,s,c,l){let u=l instanceof ge?l:this.q.setFromEuler(this.e.set(...l));this.m.compose(this.v.set(t,n,r),u,this.w.set(i,a,o)),this.a.getNormalMatrix(this.m);let d=e.attributes.position,f=e.attributes.normal,p=Ne.get(s);p||(p=new ue(s),Ne.set(s,p));let m=this.p.length/3;for(let e=0;e<d.count;e++){let t=this.v.fromBufferAttribute(d,e).applyMatrix4(this.m);this.p.push(t.x,t.y,t.z),t.fromBufferAttribute(f,e).applyNormalMatrix(this.a),this.n.push(t.x,t.y,t.z),this.c.push(p.r,p.g,p.b,c)}let h=e.index;if(h)for(let e=0;e<h.count;e++)this.i.push(m+h.getX(e));else for(let e=0;e<d.count;e++)this.i.push(m+e)}box(e,t,n,r,i,a,o,s=0,c=0,l=0,u=0){this.add(Ae,e,t,n,r,i,a,o,s,[c,l,u])}ball(e,t,n,r,i,a,o,s=0,c=0,l=0,u=0){this.add(je,e,t,n,r,i,a,o,s,[c,l,u])}cylinder(e,t,n,r,i,a,o=0,s=0,c=0,l=16,u=1){let d=Pe(`c`+l+`:`+u,()=>new ae(u,1,1,l));this.add(d,e,t,n,r,i,r,a,o,[s,0,c])}hoop(e,t,n,r,i,a,o=0,s=0,c=0,l=40){let u=Pe(`t`+l+`:`+Math.round(i/r*1e4),()=>new he(1,i/r,6,l));this.add(u,e,t,n,r,r,r,a,o,[s,c,0])}bar(e,t,n,r,i,a=0){let o=this.v.set(...t).sub(this.w.set(...e)),s=o.length();this.q.setFromUnitVectors(this.w.set(0,1,0),o.normalize()),this.add(Ae,(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2,n,s,r,i,a,this.q)}geometry(){let e=new se;return e.setAttribute(`position`,new w(this.p,3)),e.setAttribute(`normal`,new w(this.n,3)),e.setAttribute(`tint`,new w(this.c,4)),e.setIndex(this.i),e.computeBoundingSphere(),this.p=[],this.n=[],this.i=[],this.c=[],e}make(e,t){let n=new y(this.geometry(),t);return e.add(n),n}repeat(e,t,n,r){let i=new fe(this.geometry(),t,n),a=new x;for(let e=0;e<n;e++)a.position.setScalar(0),a.scale.setScalar(1),a.rotation.set(0,0,0),r(a,e),a.updateMatrix(),i.setMatrixAt(e,a.matrix);return e.add(i),i}};function Fe(){let e=new Uint8Array(65536),t=ke(21991);for(let n=0;n<e.length;n++)e[n]=t()*256;let n=new Se(e,128,128);return n.wrapS=n.wrapT=ve,n.generateMipmaps=!0,n.magFilter=_,n.minFilter=ee,n.needsUpdate=!0,n}function Ie(){return{clk:{value:0},drive:{value:0},speed:{value:0},red:{value:0},night:{value:0},flare:{value:0},pink:{value:0},gust:{value:0},siege:{value:0},rift:{value:0},squall:{value:0},lightning:{value:0},dawn:{value:0},sun:{value:new C(.325,.167,-1).normalize()},grain:{value:Fe()}}}var Le=`
  uniform float clk,drive,speed,red,night,flare,pink,gust,siege;
  uniform float rift,squall,lightning,dawn;
  uniform vec3 sun;
  uniform sampler2D grain;
  float noise2(vec2 uv) {return texture2D(grain,uv/128.).r;}
  vec3 horizon(vec3 d){
    float facing=pow(max(0.,dot(d,sun)),6.);
    vec3 clear=mix(vec3(.69,.304,.122),vec3(1.33,.68,.208),facing);
    clear=mix(clear,vec3(.21,.125,.25)+vec3(.67,.16,.064)*facing,night);
    clear=mix(clear,vec3(.13,.027,.063)+vec3(.39,.035,.017)*facing,siege);
    clear=mix(clear,vec3(.45,.009,.006),red);
    clear=mix(clear,vec3(.064,.061,.163)+vec3(.073,.159,.216)*facing,rift);
    clear=mix(clear,vec3(.42,.169,.113)+vec3(.57,.20,.03)*facing,dawn);
    clear=mix(clear,vec3(.023,.026,.097)+vec3(.054,.138,.26)*(facing+lightning),squall);
    return mix(clear,vec3(.68,.092,.73),pink);
  }
  vec3 atmosphere(vec3 c,vec3 world){
    vec3 delta=world-cameraPosition;
    float dist=length(delta);
    vec3 d=delta/max(.001,dist);
    float haze=1.-exp(-dist*(.0038+red*.011-.00115*siege)*(.26+.74*smoothstep(13.,145.,dist)));
    float a=pow(max(0.,dot(d,sun)),35.);
    c=mix(c,horizon(d),haze);
    c+=vec3(1.,.51,.18)*a*(.085+.43*haze)*(1.-red)*(1.-.91*siege)*(1.-rift-squall);
    c+=vec3(.25,.03,.35)*pink*smoothstep(2.,40.,dist);
    return c;
  }
`,Re=`
  #include <colorspace_fragment>
`;function ze(e,t=!1){return new S({uniforms:e,vertexShader:Le+`
    varying vec3 vWorld,vN,vLocal;
    varying vec4 vTint;
    attribute vec4 tint;
    void main() {
      vec3 p=position;
      vec3 n=normal;
      vTint=tint;
      vLocal=p;
      `+(t?`
        float tail=(1.-smoothstep(-52.,8.,p.z));
        float phase=clk*1.28+p.z*.083;
        float fin=max(0.,abs(p.x)-7.);
        p.y+=tail*tail*sin(phase)*10.+fin*.46*sin(phase*.92);
        p.x+=tail*cos(phase*.82)*3.;
        n.x-=sign(position.x)*n.y*.46*sin(phase*.92)*smoothstep(0.,6.,fin);
        n.z-=n.y*tail*tail*.82*cos(phase);
      `:``)+`
      #ifdef USE_INSTANCING
        p=(instanceMatrix*vec4(p,1.)).xyz;
        n=mat3(instanceMatrix)*n;
      #endif
      vec4 world=modelMatrix*vec4(p,1.);
      vWorld=world.xyz;
      vN=normalize(mat3(modelMatrix)*n);
      gl_Position=projectionMatrix*viewMatrix*world;
    }`,fragmentShader:Le+`
    varying vec3 vWorld,vN,vLocal;
    varying vec4 vTint;
    void main(){
      vec3 n=normalize(vN), eye=normalize(cameraPosition-vWorld);
      vec2 uv=vec2(vLocal.x+.45*vLocal.y,vLocal.z+vLocal.y*.93);
      vec3 grit=texture2D(grain,uv*.237).rgb;
      float pattern=noise2(uv*1.25);
      n=normalize(n+(grit-.5)*.084);
      float sky=.52+.48*n.y;
      float ndl=max(0.,dot(n,sun));
      float fres=pow(max(0.,1.-max(0.,dot(eye,n))),3.);
      vec3 r=reflect(-eye,n);
      float shine=pow(max(0.,dot(r,sun)),28.);
      float rust=smoothstep(.71,.96,pattern+grit.r*.1);
      vec3 base=mix(vTint.rgb,vec3(.26,.066,.012),rust*.32)
                *(.69+grit.g*.28+pattern*.32);
      vec3 direct=mix(vec3(2.4,1.22,.47),vec3(.96,.41,.42),night);
      vec3 ambient=mix(vec3(.25,.095,.044),vec3(.38,.57,.78),sky);
      vec3 c=base*(direct*ndl+ambient*(1.-night*.5));
      float sheen=pow(max(0.,dot(r,sun)),5.);
      c+=vec3(1.,.57,.22)*(shine*(.5+pattern*1.3)+sheen*.105);
      c+=fres*mix(vec3(.12,.046,.023),vec3(.18,.31,.39),sky)*(.6+pattern);
      vec3 tunnel=base*(.25+vec3(1.2,.061,.018)*sky)+vec3(.45,.012,.003)*fres;
      c=mix(c,tunnel,red);
      c+=vec3(.48,.04,.62)*pink*(.17+.56*fres);
      c+=vec3(1.,.47,.12)*drive*.07*max(n.y,0.);
      float rain=rift+squall;
      c*=mix(vec3(1.),vec3(.34,.52,.86),rain);
      c+=vec3(.019,.37,.79)*(fres*.21+max(n.y,.0)*.043)*rain;
      c+=vec3(.18,.48,.94)*lightning*(.11+.45*fres+.16*sky);
      c+=vec3(.42,.198,.021)*dawn*(fres+.39*sky);
      if(vTint.a>0.) {
        vec3 emitter=mix(vTint.rgb,vec3(1.,.019,.005),red*.86);
        c=mix(c,emitter*(.75+drive*.5+vTint.a*.66),min(1.,vTint.a));
      }
      gl_FragColor=vec4(atmosphere(c,vWorld),1.);
      `+Re+`
    }`})}function Be(e,t,n){let r=new y(new xe(1020,40,22),new S({uniforms:t,side:1,depthWrite:!1,vertexShader:`varying vec3 dir;
      void main(){
        dir=position;
        gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
      }`,fragmentShader:Le+`
      varying vec3 dir;
      float fbm(vec2 p){
        mat2 m=mat2(1.71,-1.21,1.21,1.71);
        return .51*noise2(p)+.268*noise2(m*p)+.14*noise2(m*m*p)+.081*noise2(m*m*m*p);
      }
      void main(){
        vec3 d=normalize(dir);
        float h=max(.0,d.y), a=max(0.,dot(d,sun));
        vec3 top=mix(vec3(.013,.079,.217),vec3(.008,.015,.065),night);
        top=mix(top,vec3(.15,.024,.288),pink);
        vec3 col=mix(horizon(d),top,1.-exp(-h*4.45));
        vec2 p=d.xz/(h+.125)*vec2(2.42,5.6)+vec2(.042*clk,-.022*clk);
        float cloud=fbm(p);
        float shape=smoothstep(.34,.76,cloud)*smoothstep(0.,.105,h);
        vec3 lit=mix(vec3(.95,.49,.25),vec3(.29,.094,.185),night);
        vec3 dark=mix(vec3(.098,.064,.089),vec3(.04,.023,.081),night);
        col=mix(col,mix(lit,dark,smoothstep(.38,.72,cloud)),shape*.89);
        float solar=length(d-sun);
        float corona=exp(-solar*6.8)+.39*exp(-abs(solar-.13)*31.);
        col+=vec3(1.,.51,.22)*corona*(1.12-.63*shape);
        vec3 disk=mix(vec3(2.7,1.74,.68),vec3(1.,.35,.105),night);
        float veil=smoothstep(.47,.67,cloud)*.69;
        col=mix(col,disk*(1.-veil),1.-smoothstep(.102,.104,solar));
        float eclipse=1.-smoothstep(.095,.098,solar);
        col=mix(col,vec3(.017,.004,.021),eclipse*siege);
        col+=vec3(1.,.041,.008)*exp(-abs(solar-.103)*64.)*siege;
        float crown=abs(dot(d,normalize(vec3(.32,.68,.66)))+.193);
        col+=vec3(.53,.32,.16)*(.31*exp(-crown*147.)+.41*exp(-abs(crown-.016)*473.))*
          smoothstep(.16,.55,h);
        vec2 q=d.xz*430./(.7+h);
        float stars=step(.994,noise2(floor(q)+.5))*(1.-smoothstep(.025,.35,length(fract(q)-.5)));
        col+=stars*smoothstep(.12,.42,h)*(.33+night);
        col=mix(col,horizon(d),1.-smoothstep(-.055,.024,d.y));
        float az=atan(d.x,-d.z);
        float fan=noise2(vec2(az*39.,1.+.32*clk))*.6+.4*noise2(vec2(az*125.,.74*clk));
        col+=vec3(.51,.28,.09)*fan*max(.0,a-.46)*(.38+dawn)*smoothstep(.0,.32,h)*(1.-siege);
        vec3 amber=mix(vec3(.57,.18,.067),vec3(.023,.096,.231),smoothstep(.04,.54,h));
        amber+=vec3(.96,.61,.18)*(.39*fan*pow(a,4.)+1.11*pow(a,38.)+.08*cloud);
        amber*=1.-.44*shape;
        col=mix(col,amber,.83*dawn);
        vec3 thunder=mix(vec3(.016,.006,.048),vec3(.025,.123,.27),shape);
        thunder+=vec3(.11,.34,.69)*pow(1.-cloud,4.)+vec3(.021,.13,.31)*lightning*(shape+.28);
        thunder+=vec3(.12,.18,.4)*exp(-abs(d.y)*10.);
        col=mix(col,thunder,squall+rift*.92);
        col=mix(col,vec3(.12,.001,.006),red*.85);
        gl_FragColor=vec4(col,1.);
        `+Re+`
      }`}));r.renderOrder=-30,r.frustumCulled=!1,e.add(r);let i=new y(new b(1780,1780,128,128).rotateX(-D/2),new S({uniforms:t,side:2,vertexShader:Le+`
      varying vec3 wp;
      varying vec2 uv0;
      float dune(vec2 p){
        float v=sin(p.x*.054+p.y*.033+sin(p.y*.067)*1.6)+.42*cos(p.y*.071-p.x*.045);
        float m=smoothstep(12.,102.,abs(p.x));
        return -39.+(2.+5.*m)*v+(noise2(p*.019)-.5)*(12.+16.*m);
      }
      void main(){
        uv0=position.xz-vec2(0.,speed);
        wp=vec3(position.x,dune(uv0),position.z);
        wp.y-=87.*rift*(1.-smoothstep(20.,63.,abs(wp.x+7.)));
        vec4 world=modelMatrix*vec4(wp,1.);
        wp=world.xyz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:Le+`
      varying vec3 wp;
      varying vec2 uv0;
      void main(){
        vec2 p=uv0;
        float grit=noise2(p*4.);
        float rough=noise2(p*.53);
        float bend=sin(.22*p.x+.17*p.y);
        float ripples=sin(p.x*3.2+p.y*1.12+3.*bend+rough*3.);
        vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));
        if (n.y<0.) n=-n;
        n=normalize(n+vec3(.09,.0,.06)*(ripples+grit-.5));
        float slope=1.-smoothstep(-.23,.52,dot(n,sun));
        float streaks=noise2(p*vec2(.39,.022));
        vec3 lit=vec3(.98,.424,.146);
        vec3 sh=vec3(.195,.058,.043);
        vec3 col=mix(lit,sh,slope)*(.73+.15*grit+.18*rough+.11*streaks);
        col*=mix(vec3(1.),vec3(.36,.34,.69),night);
        float shX=abs(wp.x+31.);
        float shade=(1.-smoothstep(15.,25.,shX))*(.48+.38*step(.16,fract((p.y-76.)*.05)));
        col*=1.-shade*.61;
        float seam=abs(wp.x+7.+9.*sin(p.y*.039)+4.*sin(p.y*.11));
        vec3 chasm=vec3(.023,.013,.046)+vec3(.017,.43,.92)*exp(-seam*.059)*(1.+ripples*.18+grit*.6);
        col=mix(col,chasm,rift);
        col*=mix(vec3(1.),vec3(.16,.27,.54),squall);
        gl_FragColor=vec4(atmosphere(col,wp),1.);
        `+Re+`
      }`}));i.frustumCulled=!1,e.add(i);let a=ke(4764),o=new A,s=[[0,21],[14,15],[16,12],[26,12],[28,10],[48,9],[50,10],[53,9.3],[55,7.2]],c=[6761249,5382953,10109991,5712170,4727082,9584672,10902069,5318694],l=Array.from({length:10},()=>.68+a()*.45);for(let e=1;e<s.length;e++){let[t,n]=s[e-1],[r,i]=s[e],a=new ae(i,n,r-t,10),u=a.attributes.position;for(let e=0;e<u.count;e++){let t=Math.round(Math.atan2(u.getX(e),u.getZ(e))/O*10+10)%10;u.setX(e,u.getX(e)*l[t]),u.setZ(e,u.getZ(e)*l[t]*.7)}a.computeVertexNormals(),o.add(a,0,(r+t)/2,0,1,1,1,c[e-1],0,[0,0,0]),a.dispose()}let u=o.repeat(e,n,105,(e,t)=>{let n=(t%2==0?-1:1)*(128+a()*276);e.position.set(n,-54,a()*1080-540);let r=.45+a()*1.42;e.scale.set(r*(1.15+a()*.38),r*(.65+a()*.75),r*1.4),e.rotation.y=.48+a()*.5}),d=u.clone();e.add(d);let f=new x,p=new A;p.cylinder(0,-24,0,5,50,5776938,0,0,0,8,.35),p.cylinder(0,1,0,2.4,1.6,3545635),p.box(0,3.8,0,.33,5,.32,2300196),p.box(0,6.35,0,.35,.68,.35,16730631,1.75);let m=p.repeat(e,n,36,(e,t)=>{e.position.set(t%2?-84:77,-6+a()*7,(t-18)*30),e.rotation.y=a()*6.2}),h=new ie,g=new ie,_=Array.from({length:36},(e,t)=>(m.getMatrixAt(t,h),h.clone()));return m.frustumCulled=!1,(e,t)=>{let n=e%1080;u.position.z=n,d.position.z=n-1080,u.visible=d.visible=m.visible=i.visible=t<.87,i.position.y=u.position.y=d.position.y=-t*154;for(let n=0;n<36;n++)g.copy(_[n]),f.position.setFromMatrixPosition(g),f.position.z=T.euclideanModulo(f.position.z+e+540,1080)-540,f.position.y-=t*154,g.setPosition(f.position),m.setMatrixAt(n,g);m.instanceMatrix.needsUpdate=!0}}var j=2110276,M=5793141,N=12412464,Ve=1185829,P=9194278,F=16755744,I=15078425,He=42,L=e=>e*He;function Ue(e,t){let n=new A;for(let e of[0,-21]){n.box(e,-8.7,0,14.4,1.32,48,j);for(let t of[-1,1]){n.box(e+t*4.6,-7.56,0,.53,.98,48,M),n.box(e+t*4.6,-7.12,0,.79,.24,48,N),n.box(e+t*7,-10.51,0,.64,3.98,48,Ve),n.box(e+t*7.34,-10.48,0,.25,.52,48,P);for(let r=0;r<4;r++)n.bar([e+t*7.64,r%2?-8.56:-12.25,-24+r*12],[e+t*7.64,r%2?-12.25:-8.56,-12+r*12],.41,.63,M)}for(let t=0;t<16;t++)n.box(e,-7.89,-22.5+3*t,13.43,.34,1.2,P)}for(let e of[-17,17]){n.box(-10.5,-13.7,e,40,2.4,3.8,j);for(let t of[-1,1])n.box(-10.5+t*12.7,-32.5,e,4.7,38,5.2,j),n.bar([-10.5+t*12.7,-29,e],[-10.5+t*18.4,-12.4,e],1.53,3.18,P),n.bar([-10.5+t*12.7,-29,e],[-10.5-t*3,-12.4,e],1.91,2.3,M),n.box(-10.5+t*12.7,-21,e,5.05,.64,5.56,N),n.box(-10.5+t*12.7,-20.4,e,4.8,.26,5.3,F,1.26)}let r=n.repeat(e,t,24,()=>{});r.frustumCulled=!1;let i=new x;return e=>{let t=L(e),n=Math.floor(t/48);for(let a=0;a<r.count;a++){let o=n-a+11,s=t-48*o,c=k(e-94.5+(48*o-L(94.5)-90)/128,0,3.1),l=k(e,95.3,101.96),u=o%2==0?1:-1;i.position.set(c*u*62,-c*139+l*168,s),i.rotation.set(-c*(1+.3*u),c*u*.62,u*c*1.72),i.updateMatrix(),r.setMatrixAt(a,i.matrix)}r.instanceMatrix.needsUpdate=!0,r.visible=e<99.22}}function We(e,t){let n=new A;for(let e of[-1,1]){let t=-10.5+23.4*e;for(let r of[-2.4,2.4])n.bar([t,-47,r],[t,-8,r],4.7,4.5,j),n.bar([t,-8,r],[t,54,r],2.08,1.74,j),n.box(t-e*1.1,18,r,.29,53,.34,N),n.box(t-e*1.25,18,r,.11,53,.17,F,1.16);for(let e=0;e<8;e++){let r=e*7-7;n.bar([t,r,-2.36],[t,r+7,2.36],.68,.78,P),n.bar([t,r,2.36],[t,r+7,-2.36],.68,.78,M)}n.box(t,54,0,3.8,1,7.86,N),n.box(t,55.4,0,1.6,1.6,1.6,I,1.79),n.bar([t,16,0],[t-e*12,32,0],1.2,1.6,P),n.bar([t,46,0],[-10.5,34,0],.72,1.34,M);let r=e=>[t,8+44*(e*2-1)**2,e*132];for(let e=0;e<12;e++){let i=r(e/12),a=r((e+1)/12);n.bar(i,a,.52,.52,j),n.bar(i,[t,-8,i[2]],.14,.11,P),n.box(t,0,i[2],.42,2.6,.33,F,1)}n.box(t,-7.2,66,2.3,1.1,132,M)}for(let e of[31.5,35])n.box(-10.5,e,0,47,1.25,2.3,j);n.box(-10.5,30.74,0,45,.24,2.45,F,.76);for(let e=0;e<12;e++)n.bar([-33.5+e*3.86,31.5,0],[-29.64+e*3.86,35,0],.34,.83,N);let r=n.repeat(e,t,4,(e,t)=>e.position.z=-132*t),i=r.clone();return e.add(i),e=>{r.position.z=L(e-27),r.visible=e>12&&e<49,i.position.z=L(e-82.1),i.visible=e>66&&e<99;let t=k(e,94.2,99);i.rotation.z=.87*t,i.rotation.x=.58*t,i.position.y=-64-85*t}}function Ge(e,t){let n=new A,r=L(7.43),i=r/22,a=(e,t,n=0)=>[t*Math.sin(e*D/12),t*Math.cos(e*D/12),n];for(let e=-8;e<8;e++)n.bar(a(e,21),a(e+1,21),1.95,i+.13,e%2?j:Ve),n.bar(a(e,19.65),a(e+1,19.65),1,.86,N),n.bar(a(e,19.02),a(e+1,19.02),.37,.46,I,2.61),e%2==0&&(n.bar(a(e,18.75,-i*.5),a(e,18.75,i*.5),.69,.67,j),n.bar(a(e,18.37,-i*.5),a(e,18.37,i*.5),.31,.31,I,1.95));n.box(0,-9,0,39,1,i+.2,Ve);for(let e of[-1,1]){n.box(e*16.5,.4,0,3.1,4.45,i-.66,Ve),n.box(e*14.77,.4,0,.61,.41,i,I,2.62);for(let t=0;t<4;t++)n.box(e*14.9,5.94,-4+t*2,.24,3.9,.37,F,1.11,-.61)}let o=new g;n.repeat(o,t,22,(e,t)=>e.position.z=-(t+.5)*i);for(let e=0;e<4;e++){let t=21+e*3.2;for(let r=-8;r<8;r++)n.bar(a(r,t,e*.92),a(r+1,t,e*.92),3.7,3.7,e%2?P:j),n.bar(a(r,t,e*.92+2),a(r+1,t,e*.92+2),.37,.71,e%2?F:I,1.5)}for(let e of[-1,1]){n.box(e*39,-5,-r*.5,19,48,r,j),n.box(e*37,16,0,13,44,13,Ve);for(let t=0;t<5;t++)n.box(e*(31+t*2.7),19,6.6,.46,27+t,1,I,1.32);n.box(e*39,42,1,2.9,14,3.6,P),n.box(e*39,50,1,1.7,2,1.84,I,2.11)}return n.make(o,t),e.add(o),e=>{o.visible=e>38&&e<77,o.position.z=L(e-53.34)}}function Ke(e,t){let n=new y(new b(184,184),new S({uniforms:t,transparent:!0,depthWrite:!1,side:2,vertexShader:`varying vec2 v;
      void main(){
        v=uv-.5;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D grain;
      uniform float clk,pink,drive;
      varying vec2 v;
      void main(){
        float r=max(.00001,length(v)*2.);
        float a=atan(v.y+.00001,v.x);
        float phase=a-8.*log(r+.09)+clk*2.7;
        vec2 p=vec2(cos(phase),sin(phase))*(.08+r*.27);
        float noise=texture2D(grain,p).r*.52+texture2D(grain,p*.25).g*.46;
        float core=exp(-r*4.2);
        float rim=exp(-abs(r-.55)*26.);
        float lines=pow(.5+.5*cos(r*143.-clk*38.+noise*2.),9.);
        float whirl=pow(.5+.5*sin(phase*7.+noise*4.),3.);
        vec3 c=mix(vec3(.073,.004,.161),vec3(.69,.052,.56),whirl*.73+noise*.56);
        c+=vec3(.41,.38,1.)*(lines*.37+whirl*.49);
        c+=vec3(1.,.51,.79)*(rim*1.73+core*3.2)*(.72+drive*.31);
        c=mix(c,vec3(1.,.37,.87),smoothstep(102.58,103.11,clk));
        gl_FragColor=vec4(c,1.-smoothstep(.59,.91,r));
        #include <colorspace_fragment>
      }`}));n.renderOrder=1,e.add(n);let r=new A,i=ke(5932);return r.box(0,0,0,1.8,1.3,6.7,M),r.box(.98,0,0,.26,.61,6.83,N),r.box(1.13,0,0,.14,.13,6.79,F,1.3),{portal:n,chunks:Array.from({length:94},()=>({z:-26-i()*152,x:(i()>.5?1:-1)*(10+i()*43),y:i()*32-24,r:i(),scale:.37+i()*1.34})),debris:r}}function qe(e,t,n){let r=Ue(e,n),i=We(e,n),a=Ge(e,n),{portal:o,chunks:s,debris:c}=Ke(e,t),l=c.repeat(e,n,s.length,()=>{}),u=new x;return l.frustumCulled=!1,e=>{r(e),i(e),a(e),o.visible=e>=91;let t=k(e,91,99.9);o.scale.setScalar(.06+t*.97),o.position.set(0,6-19*k(e,92,98)+13*k(e,99,102.9),-271+173*t+69*k(e,99,103.114)),l.visible=e>=94,l.visible&&(s.forEach((t,n)=>{let r=Math.max(0,e-94-1.6*t.r);u.position.set(t.x*(1+r*.031),t.y-19+r*(6+9*t.r)-r*r*.61,t.z+r*(14+21*t.r)),u.rotation.set(r*t.r,r*.47+t.x,t.r+r*1.67),u.scale.setScalar(t.scale*k(r,0,.29)),u.updateMatrix(),l.setMatrixAt(n,u.matrix)}),l.instanceMatrix.needsUpdate=!0)}}var Je=[0,0,0],Ye=[{start:20.8,end:24.7,steps:4,to:[-1.7,.5,-.25]},{start:37.2,end:42,steps:6,to:[1.65,.55,.2]},{start:49.5,end:53.34,steps:6,to:[.25,0,-2.42]},{start:59.6,end:62.85,steps:6,to:[.25,3.7,.09]},{start:65.8,end:68.5,steps:4,to:[.25,.35,-.1]},{start:79.6,end:82.75,steps:4,to:[-1,1,.14]},{start:91,end:94.2,steps:4,to:[0,.3,.02]}],Xe=class{root=new C;yaw=0;pelvisY=0;pelvisX=0;moving=!1;walkWeight=0;walkPhase=0;feet=[{position:new C,yaw:0},{position:new C,yaw:0}];sample(e,t,n){let r=Je;for(let i of Ye){if(e<i.start)break;if(e>=i.end){r=i.to;continue}let a=(e-i.start)/(i.end-i.start);this.yaw=T.lerp(r[2],i.to[2],T.smoothstep(a,0,1));let o=T.smoothstep(a,0,1);this.root.set(T.lerp(r[0],i.to[0],o),0,T.lerp(r[1],i.to[1],o)),this.moving=!0;let s=a*i.steps,c=Math.floor(s),l=s-c,u=c%2,d=T.smoothstep(a,0,.18)*(1-T.smoothstep(a,.82,1));this.walkWeight=d*.78,this.walkPhase=T.euclideanModulo(s,2)/2,this.pelvisY=(-.018+Math.sin(t*Math.PI)*.008)*(1-d)-d*(.047-.012*Math.sin(Math.PI*l)),this.pelvisX=Math.sin(t*Math.PI*.5)*.022*(1-d)+Math.sin(s*Math.PI)*.022*d;for(let e=0;e<2;e++){let t=e===u,a=t?c<2?0:c:c===0?0:c+1,o=T.smoothstep(a/i.steps,0,1),s=T.smoothstep(Math.min(c+2,i.steps)/i.steps,0,1),d=t?T.lerp(o,s,T.smoothstep(l,0,1)):o,f=t?Math.sin(Math.PI*l)**2*.095:0;this.foot(e,r,i.to,d,n,f)}return}this.moving=!1,this.walkWeight=0,this.root.set(r[0],0,r[1]),this.yaw=r[2],this.pelvisY=-.018+Math.sin(t*Math.PI)*.008,this.pelvisX=Math.sin(t*Math.PI*.5)*.022;for(let e=0;e<2;e++)this.foot(e,r,r,0,n,0)}foot(e,t,n,r,i,a){let o=T.lerp(t[2],n[2],r),s=(e===0?.126:-.126)*i,c=-.008*i,l=T.lerp(t[0],n[0],r)+Math.cos(o)*s+Math.sin(o)*c,u=T.lerp(t[1],n[1],r)-Math.sin(o)*s+Math.cos(o)*c,d=(l-this.root.x)/i,f=(u-this.root.z)/i;this.feet[e].position.set(Math.cos(this.yaw)*d-Math.sin(this.yaw)*f,.134+a,Math.sin(this.yaw)*d+Math.cos(this.yaw)*f),this.feet[e].yaw=o-this.yaw}},Ze=new C(0,1,0),Qe=class e{model;pelvis;legs;modelRotation=new ge;parentRotation=new ge;rotation=new ge;hip=new C;direction=new C;kneeDirection=new C;delta=new C;restPelvis;static find(t){let n=e=>t.getObjectByName(e)??t.getObjectByName(e.replace(`.`,``)),r=n(`pelvis`),i=t.getWorldQuaternion(new ge).invert(),a=e=>i.clone().multiply(e.getWorldQuaternion(new ge)),o=e=>t.worldToLocal(e.getWorldPosition(new C)),s=[`L`,`R`].map(e=>{let t=n(`thigh.`+e),r=n(`shin.`+e),i=n(`foot.`+e);if(!t||!r||!i)return null;let s=o(r).sub(o(t)),c=o(i).sub(o(r));return{thigh:t,shin:r,foot:i,thighLength:s.length(),shinLength:c.length(),thighAxis:s.normalize(),shinAxis:c.normalize(),thighRest:a(t),shinRest:a(r),footRest:a(i)}});return!r||!s[0]||!s[1]?null:new e(t,r,[s[0],s[1]])}constructor(e,t,n){this.model=e,this.pelvis=t,this.legs=n,this.restPelvis=t.position.clone()}pose(e){this.model.getWorldQuaternion(this.modelRotation),this.pelvis.parent.getWorldQuaternion(this.parentRotation).invert(),this.delta.set(e.pelvisX,e.pelvisY,0).applyQuaternion(this.modelRotation).applyQuaternion(this.parentRotation),this.pelvis.position.copy(this.restPelvis).add(this.delta);for(let t=0;t<this.legs.length;t++){let n=this.legs[t],r=e.feet[t];this.model.worldToLocal(n.thigh.getWorldPosition(this.hip)),this.direction.subVectors(r.position,this.hip);let i=n.thighLength+n.shinLength-1e-4,a=T.clamp(this.direction.length(),.04,i);this.direction.normalize();let o=(n.thighLength**2+a**2-n.shinLength**2)/(2*a),s=Math.sqrt(Math.max(0,n.thighLength**2-o**2));this.kneeDirection.set(t===0?.13:-.13,0,1),this.kneeDirection.addScaledVector(this.direction,-this.kneeDirection.dot(this.direction)).normalize(),this.kneeDirection.multiplyScalar(s).addScaledVector(this.direction,o),this.rotation.setFromUnitVectors(n.thighAxis,this.delta.copy(this.kneeDirection).normalize()).multiply(n.thighRest),this.orient(n.thigh),this.delta.copy(this.direction).multiplyScalar(a).sub(this.kneeDirection).normalize(),this.rotation.setFromUnitVectors(n.shinAxis,this.delta).multiply(n.shinRest),this.orient(n.shin),this.rotation.setFromAxisAngle(Ze,r.yaw).multiply(n.footRest),this.orient(n.foot)}}orient(e){e.parent.getWorldQuaternion(this.parentRotation).invert(),e.quaternion.copy(this.parentRotation).multiply(this.modelRotation).multiply(this.rotation)}},$e={tyler:[`Tyler_Sing`,`Tyler_Moody`,`Tyler_Hype`,`Tyler_Walk`,`Tyler_Build`],josh:[`Josh_Drum`,`Josh_Slam`,`Josh_Fill`]},et=class e{role;mixer;actions=new Map;blocking=new Xe;feet;static attach(t,n,r){let i=!1;n.scene.traverse(e=>{e.isSkinnedMesh&&(i=!0)});let a=$e[r].map(e=>n.animations.find(t=>t.name===e));if(!i||!a.every(e=>e&&e.duration>0))return null;let o=new e(n.scene,r,a);for(let e of t.children)e.visible=!1;return t.add(n.scene),o.update(0,-1,-1),o}constructor(e,t,n){this.role=t,this.mixer=new ye(e),this.feet=t===`tyler`?Qe.find(e):null,this.blocking.sample(-1,0,1);for(let e of n){let t=this.mixer.clipAction(e).play();t.paused=!0,this.actions.set(e.name,t)}}sample(e,t,n){let r=this.actions.get(e);r.time=r.getClip().duration*t,r.setEffectiveWeight(n)}update(e,t,n){let r=T.euclideanModulo(e,2)/2,i=T.smoothstep;if(this.role===`josh`){let a=.45,o=16/26,s=n<a?T.clamp(n/a,0,1)*o:o+T.clamp((n-a)/.22000000000000003,0,1)*.3846153846153846,c=i(n,0,.1)*(1-i(n,.53,.67)),l=i(t,82.4,83.44)*(i(T.euclideanModulo(e,8),5.75,6.35)*(1-i(T.euclideanModulo(e,8),7.5,8)))*(1-c);this.sample(`Josh_Drum`,r,1-c-l),this.sample(`Josh_Fill`,r,l),this.sample(`Josh_Slam`,s,c)}else{let e=i(t,79.6,80.4)*(1-i(t,83.2,83.7)),n=this.blocking.walkWeight*(1-e),a=1-e-n,o=a*Math.max(i(t,53.2,53.65)*(1-i(t,60.57,60.97)),i(t,68.3,68.65)*(1-i(t,79.6,80.05))),s=(a-o)*Math.max(i(t,60.57,60.97)*(1-i(t,68.3,68.5)),i(t,83.2,83.7));this.sample(`Tyler_Moody`,r,o),this.sample(`Tyler_Hype`,r,s),this.sample(`Tyler_Build`,r,e),this.sample(`Tyler_Walk`,this.blocking.walkPhase,n),this.sample(`Tyler_Sing`,r,Math.max(0,a-o-s))}this.mixer.update(0),this.feet?.pose(this.blocking)}},R=2108472,z=5466483,B=13469757,V=857379,H=8934450,U=16756761,tt=5825261,nt=9907481,W=15121527;function rt(e,t,n,r){let i=new p().copy(new b);i.setAttribute(`lamp`,new pe(new Float32Array(n.flat()),4)),i.instanceCount=n.length;let a=new y(i,new S({uniforms:{...t,dye:{value:new ue(r)}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
    varying vec2 v;
    attribute vec4 lamp;
    varying float fade;
    void main(){
      v=uv-.5;
      vec4 mv=modelViewMatrix*vec4(lamp.xyz,1.);
      fade=smoothstep(.35,2.1,-mv.z)*(1.-smoothstep(80.,275.,-mv.z));
      mv.xy+=position.xy*lamp.w;
      mv.z+=min(.32,lamp.w*.07);
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
      uniform vec3 dye;
      uniform float red,drive;
      varying vec2 v; varying float fade;
      void main(){
        float r=length(v);
        float a=exp(-r*r*22.)*.28+exp(-r*r*135.)*.58+exp(-r*39.);
        a+=.16*exp(-abs(v.y)*190.-abs(v.x)*6.);
        gl_FragColor=vec4(mix(dye,vec3(1.,.026,.007),red),fade*a*(.66+.44*drive));
        #include <colorspace_fragment>
      }`}));return a.frustumCulled=!1,e.add(a),a}function it(e,t){e.box(0,-5.27,t,10.8,1.66,6.8,V);for(let n of[-1,1]){e.box(n*5.63,-5.38,t,.74,.72,6.76,R);for(let r of[-1,1]){let i=t+r*1.95;e.cylinder(n*4.6,-5.67,i,1.33,1.46,R,0,0,D/2,12),e.cylinder(n*5.91,-5.5,i,.78,.62,H,0,0,D/2,12),e.cylinder(n*6.28,-5.5,i,.46,.17,V,0,0,D/2,8),e.cylinder(n*6.42,-5.5,i,.21,.17,B,0,0,D/2,8)}}}function at(e){let t=new A;t.box(0,-4,0,13.2,1.36,29.8,V),t.box(0,-2.16,0,13.5,3.8,29.3,R),t.box(0,.17,0,12.55,1.22,29.4,z),t.box(0,.88,0,10.7,.45,29.4,R);for(let e of[-1,1]){it(t,e*9.78),t.box(e*6.77,-2.85,0,.2,.3,29.5,B),t.box(e*6.85,-3.22,0,.18,.082,29.5,U,1),t.box(e*6.34,.33,0,.57,.86,29.4,H,0,0,0,e*.74),t.box(0,-2,e*14.77,9.21,4.91,.37,V),t.box(0,-3,e*15.3,3.6,.81,2.1,z);for(let n=0;n<11;n++){let r=2.49*(n-5);t.box(e*6.77,-1.34,r,.15,1.96,2.23,V),t.box(e*6.87,-1.34,r,.08,1.42,1.93,n%4==0?H:W,n%4==0?.08:.82),t.box(e*6.95,-1.33,r,.08,1.53,.1,R)}}for(let e of[-8,0,8]){t.box(0,1.35,e,7,.6,5.1,z);for(let n=-3;n<=3;n++)t.box(0,1.64,e+.54*n,6.8,.14,.27,V)}return new y(t.geometry(),e)}function ot(e,t,n){let r=new g,i=new A,a=n?nt:R;i.box(0,-3.83,0,14.4,1.26,36.8,V),i.box(0,-2.91,0,14.14,.79,35.6,a);for(let e of[-12,0,12])it(i,e);i.cylinder(0,.58,-2,4.38,26.8,a,0,D/2,0,28);for(let e=-3;e<=3;e++){let t=3.78*e-2;i.cylinder(0,.58,t,4.53,.52,V,0,D/2,0,28),i.cylinder(0,.58,t,4.59,.17,B,0,D/2,0,28)}i.cylinder(0,.58,-15.99,3.14,1.85,H,0,D/2,0,28,1.42),i.cylinder(0,.58,-16.91,2.88,.18,V,0,D/2,0,28),i.hoop(0,.58,-17.05,2.53,.115,U,1.35),i.cylinder(0,.58,-17.15,1.33,.58,B,0,D/2),i.cylinder(0,.58,-17.5,1.12,.19,16773048,2,D/2),i.box(0,-2.83,-18,14.6,.4,1.72,H);for(let e=-9;e<=9;e++)i.bar([e*.74,-2.7,-18.48],[e*.69,-6.5,-22+Math.abs(e)*.27],.38,.46,e%2?z:B);i.box(0,.29,13.23,11.44,6.84,7.56,a),i.box(0,3.68,13.23,12.53,.38,8.35,B),i.box(0,4.08,13.23,11.4,.56,7.94,R),i.box(0,.3,17.1,4.81,5.48,.67,V);for(let e=-4;e<=4;e++)i.box(0,.43+e*.49,17.47,3.82,.22,.11,U,.76);for(let e of[-1,1]){i.box(e*4.03,1.55,17.1,2.55,2.04,.21,V),i.box(e*4.03,1.55,17.26,2.32,1.78,.13,U,.7);for(let t=0;t<5;t++)i.box(e*4.03,.86+t*.36,17.36,2.3,.089,.12,R);i.box(e*5.75,1.55,13.34,.2,1.84,5.76,W,.64);for(let t=0;t<5;t++)i.box(e*5.88,1.56,11.1+t*1.05,.17,1.97,.18,H);i.box(e*7.04,-3.25,0,.41,.13,35.3,U,1.5),i.box(e*7.13,-2.76,0,.27,.39,35.3,B);for(let t=0;t<3;t++)i.cylinder(e*(5.2+t*.68),-1.6+t*.53,-2,.42,26.41,t===1?H:z,0,D/2,0,10),i.cylinder(e*(5.2+t*.68),-1.6+t*.53,-15.35,.37,.31,U,1.2,D/2,0,10);for(let t of[-10.7,-3.5,4.2])i.box(e*5.24,-.4,t,3.1,3.66,.47,a),i.box(e*6.85,-.44,t,.18,3.66,.52,B),i.box(e*6.99,-.4,t,.18,1.82,.28,tt,1.23);i.cylinder(e*3.23,3.66,-7,1.15,4.36,V,0,0,0,16,.85),i.cylinder(e*3.23,5.84,-7,1.18,1.38,H,0,0,0,16,1.38),i.cylinder(e*3.23,6.61,-7,1.71,.32,R),i.cylinder(e*3.23,6.8,-7,1.46,.06,U,1.78);for(let t=0;t<6;t++)i.box(e*2.15,4.36,t*1.18,1.5,.37,.82,B,0,0,0,-e*.55)}return i.make(r,e),rt(r,t,[[0,.54,-17.95,19],[3.23,7,-7,7],[-3.23,7,-7,7],[0,.27,17.65,7]],16751143),r}function st(e,t,n){let r=new A,i=[];r.box(0,-2.46,0,14.65,4.76,31.72,R),r.box(0,-.52,0,16,.78,31.88,V),r.box(0,-.07,0,15.95,.11,31.91,V);for(let e=-4;e<=4;e++)for(let t=-2;t<=2;t++){let n=t*2.76,i=e*3.54;r.box(n,-.069,i,2.724,.138,3.5,(e+t)%2?3228756:2767174);for(let e of[-1,1])for(let t of[-1,1])r.box(n+e*1.26,.005,i+t*1.62,.061,.018,.061,z)}for(let e of[-1,1]){it(r,e*10.95),r.box(0,-3,e*16.36,3.83,1.46,2.57,z),r.box(e*7.45,-.032,0,1.05,.1,31.9,H),r.box(e*7.42,.022,0,.93,.05,31.9,R),r.box(e*6.93,.031,0,.088,.04,31.9,U,.87),r.box(e*6.64,.015,0,.075,.025,31.9,B),r.box(e*7.91,-.76,0,.21,.29,31.9,U,.79),r.box(e*7.42,-3.27,0,.14,.29,31.9,H);for(let t=0;t<13;t++){let n=(t-6)*2.56;r.box(e*7.67,.43,n,.15,1.22,.19,R),r.box(e*7.67,.91,n,.23,.21,.27,B),r.box(e*7.4,-2.01,n,.44,2.48,.33,z),r.box(e*7.35,-1.96,n+1.24,.14,1.23,1.9,V),r.box(e*7.5,-1.91,n+1.24,.13,.83,1.63,t%4?W:H,t%4?.68:.17),t%2==0&&(r.box(e*7.7,1.18,n,.14,.37,.14,U,1.62),i.push([e*7.7,1.25,n,2.56])),t%2==1&&(r.box(e*5.99,.013,n,.66,.028,.25,W,0,0,.52*e),r.box(e*5.99,.013,n+.45,.66,.028,.25,W,0,0,.52*e))}for(let t of[.46,.91])r.box(e*7.67,t,0,.096,.092,30.94,t>.7?B:z);for(let t=0;t<2;t++){let n=-10.64-t*2.77;r.box(e*6.57,1.01,n,1.52,2.02,2.46,R),r.box(e*6.59,2.09,n,1.75,.28,2.71,H),r.bar([e*6.42,2,n],[e*(8.1+t*1.2),5.4+t*2.12,n-2.8],1.04,1.13,V),r.bar([e*6.42,2,n+.62],[e*(8.1+t*1.2),5.4+t*2.12,n-2.18],.65,.18,B),r.bar([e*6.42,2,n+.76],[e*(8.1+t*1.2),5.4+t*2.12,n-2.04],.235,.11,U,1.7),i.push([e*(8.1+t*1.2),5.4+t*2.12,n-2.04,4.24])}for(let t of[.6,1.54])r.cylinder(e*6.55,t,-9.38,.45,.18,V,0,D/2),r.hoop(e*6.55,t,-9.26,.39,.039,H,0,0,0,18);for(let t of[-14.45,14.45])r.box(e*4.2,.18,t,4.93,.36,.83,z),r.box(e*4.2,.32,t+.41,4.74,.073,.06,U,1);for(let t=0;t<5;t++)r.box(e*4.91,.015,5.4+t*.71,.79,.023,.24,B,0,0,e*.62);r.box(e*4.91,.015,10.18,.79,.032,2.5,H)}r.cylinder(0,.012,4.6,3.96,.013,R,0,0,0,64);for(let e of[2.78,3.04,3.58,3.84])r.hoop(0,.018,4.6,e,.022,e===3.58?U:B,e===3.58?.88:0,D/2,0,80);for(let e=0;e<48;e++){let t=e/48*O;r.box(Math.sin(t)*3.29,.032,4.6+Math.cos(t)*3.29,.061,.017,e%3?.18:.38,B,0,0,t)}for(let e of[-1.46,-.91,.92,1.47])r.box(e,.029,4.6,.26,.018,2.6,U,.47,0,e>0?-.39:0);r.box(0,.029,4.6,.85,.017,.26,U,.43),r.cylinder(2.44,.24,-8,2.8,.48,V,0,0,0,44),r.cylinder(2.44,.495,-8,2.66,.058,R,0,0,0,44),r.hoop(2.44,.31,-8,2.79,.037,U,1.4,D/2),r.make(e,t),rt(e,n,i,16751638)}function ct(e,t,n){let r=new A,i=(e,t,n,i,a,o=0)=>{r.cylinder(e,t,n,i,a,nt,0,o);for(let s of[-1,1]){let c=s*a*.5;r.cylinder(e,t+c*Math.cos(o),n+c*Math.sin(o),i+.004,.014,z,0,o),r.cylinder(e,t+(c+s*.01)*Math.cos(o),n+(c+s*.01)*Math.sin(o),i*.92,.012,o>1?V:W,0,o)}};i(0,.3,.55,.3,.32,D/2),r.hoop(0,.3,.73,.302,.011,U,.78),r.hoop(0,.3,.74,.208,.009,W,.64);for(let e of[-.114,-.069,.069,.114])r.box(e,.3,.741,.017,.19,.011,W,.52,0,0,e>0?-.41:0);r.box(0,.3,.741,.065,.017,.011,W,.5),i(.32,.6,.38,.17,.12,.25),i(-.14,.82,.52,.13,.13,.5),i(.16,.82,.52,.14,.13,.5),i(-.42,.42,.3,.19,.3);for(let[e,t,n,i]of[[-.55,1.18,.42,.26],[.6,1.1,.3,.26],[.42,.78,.1,.18]]){r.cylinder(e,t*.5,n,.014,t,z),r.cylinder(e,t,n,i,.038,B,0,0,0,18,.17),r.cylinder(e,t+.04,n,.028,.063,V);for(let t=0;t<3;t++)r.bar([e,.32,n],[e+.19*Math.sin(t/3*O),0,n+.19*Math.cos(t/3*O)],.012,.013,z)}let a=r.make(e,t);a.position.set(2.44,.525,-8),a.scale.setScalar(n)}function lt(e){let t=new y(new b(1,1).rotateX(-D/2),new S({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v;
      void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;
      void main(){gl_FragColor=vec4(.008,.003,.006,.79*(1.-smoothstep(.0,.49,length(v))));}`}));return e.add(t),t}function ut(e,t,n){let r=new h(16769472,8414080,1.65),i=new oe(16771265,2.38),a=new oe(16748070,4.46);i.position.set(-6,7,10),a.position.set(5,3,-8),e.add(r,i,a);let o=new be().setMeshoptDecoder(de),s=new g,l=new g;e.add(s,l),s.scale.setScalar(2.47),l.scale.setScalar(2.19),s.position.set(-1.61,.02,-5.45),l.position.set(2.44,.53,-8),ct(e,n,l.scale.x);let d=lt(e),f=lt(e),p=lt(e);d.scale.set(3.79,1,1.99),f.scale.set(5.2,1,4.33),p.scale.set(1.7,1,9.25),p.rotation.y=-.32,f.position.set(2.44,.548,-7.77);let m=[],_=Promise.all([`tyler`,`josh`].map(async(e,t)=>{let n=await o.loadAsync(u(`models/encore-`+e+`.glb`));c(n.scene,t===1);let r=et.attach(t===0?s:l,n,e);if(!r)throw Error(`Missing Encore clips for `+e);m[t]=r})),v=new ue(16721937),y=new ue(16738280);return{ready:_,tyler:s,josh:l,update:(e,n)=>{let o=m[0];o&&(o.blocking.sample(e,n,s.scale.x),s.position.set(-1.61+o.blocking.root.x,.02,-5.45+o.blocking.root.z),s.rotation.y=o.blocking.yaw,o.update(n,e,-1));let c=e-(e>=82.99?82.99:60.32);m[1]?.update(n,e,c>=0&&c<.7?c:-1),d.position.set(s.position.x,.052,s.position.z),p.position.set(s.position.x-1,.048,s.position.z+3.26);let l=t.red.value,u=t.pink.value;i.color.setHex(16772046).lerp(v,.57*l).lerp(y,.7*u),r.color.setHex(16769472).lerp(v,.6*l),a.color.setHex(16752686).lerp(v,l).lerp(y,u),a.color.lerp(dt,t.rift.value+t.squall.value),i.color.lerp(dt,.49*(t.rift.value+t.squall.value)),a.intensity=4.46+t.drive.value*2.7+3.1*t.lightning.value,i.intensity=2.53+t.drive.value*.56}}}var dt=new ue(5685247);function ft(e,t){let n=new se,r=ke(8763);n.setAttribute(`position`,new w(Array.from({length:5400},()=>r()),3));let i=new ce(n,new S({uniforms:t,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      uniform float clk,speed,drive,red,gust,pink;
      varying vec3 dye; varying float opacity;
      void main(){
        float s=position.x>.5 ? 1.:-1.;
        float f=position.z;
        float z=fract(position.y+speed*(.004+f*.0015));
        vec3 p=vec3(s*(8.6+abs(position.x-.5)*95.),f*26.-11.,z*165.-92.);
        dye=mix(mix(vec3(1.,.51,.082),vec3(1.,.03,.005),red),vec3(.73,.14,1.),pink);
        opacity=sin(z*3.14159)*(.37+drive*.29+gust*.45);
        float size=69.;
        if(position.z<.24){
          float t=fract(position.y+clk*.43);
          p=vec3(s*(3.23+t*t*16.+sin(position.x*281.)*t*5.),7.+14.*t+sin(60.*f)*t*5.,-42.+t*91.);
          size=110.+t*(140.+f*900.);
          opacity=(1.-t)*(.61+drive*.47);
        }
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(size/max(.5,-mv.z),1.,21.);
        opacity*=smoothstep(.42,6.,-mv.z);
      }`,fragmentShader:`varying vec3 dye;varying float opacity;
      void main(){
        vec2 p=gl_PointCoord-.5;
        gl_FragColor=vec4(dye,opacity*exp(-dot(p,p)*17.));
        #include <colorspace_fragment>
      }`}));return i.frustumCulled=!1,e.add(i),i}function pt(e,t,n){st(e,n,t);let r=ft(e,t),i=ot(n,t,!1);i.position.z=-35,e.add(i);let a=at(n),o=Array.from({length:5},(t,n)=>{let r=a.clone();return r.position.z=31.5+n*30.7,e.add(r),r}),s=new g;s.add(ot(n,t,!0));for(let e=0;e<7;e++){let t=a.clone();t.position.z=33.5+e*30.7,s.add(t)}return e.add(s),(e,t)=>{r.geometry.setDrawRange(0,t?840:1800);let n=e>34&&e<73,a=n?(e-44.3)*83:e<34?(21.5-e)*22:(84-e)*47;s.rotation.y=n?D:0,s.position.set(-21,0,a),s.visible=a>-470&&a<470&&e<93;let c=k(e,95.3,100.95);i.rotation.x=-c*1.14,i.rotation.z=c*.38,i.position.set(6*c,-c*51,-35-22*c),o.forEach((t,n)=>{let r=k(e,96.35+n*.21,101.2);t.rotation.x=r*(.43+.06*n),t.rotation.z=-r*(.36+.2*n),t.position.set(-r*(3+n*8),r*(15+10*n),31.5+n*30.7+r*62)})}}var mt=3163217,G=1187885,ht=4678503,gt=1916237,_t=15049546,K=12085555,vt=16751114,yt=16771996,bt=4587498;function q(e,t,n,r,i,a=0){let o=[],s=[];for(let e=0;e<=t;e++)for(let i=0;i<=n;i++){o.push(...r(e/t,i/n));let a=e*(n+1)+i;e<t&&i<n&&s.push(a,a+1,a+n+2,a,a+n+2,a+n+1)}let c=new se;c.setAttribute(`position`,new w(o,3)),c.setIndex(s),c.computeVertexNormals(),e.add(c,0,0,0,1,1,1,i,a,[0,0,0]),c.dispose()}function xt(e){let t=new A,n=ze(e,!0);n.side=2,n.fragmentShader=n.fragmentShader.replace(`normalize(vN), eye`,`normalize(vN)*(gl_FrontFacing?1.:-1.), eye`);let r=[[31,1.3,1.15,-.3],[29,5.9,2.52,.07],[25,8.52,4.27,.61],[20,10.43,6.17,.82],[14,11.31,7.44,.68],[8,11.5,8.19,.47],[1,11.14,8.6,.38],[-6,10.26,8.11,.47],[-12,9.21,6.93,.36],[-18,7.7,5.84,.29],[-24,5.93,4.49,.21],[-30,4.33,3.54,.18],[-36,2.79,2.48,.21],[-42,2.15,1.71,.16],[-47,1.95,1.48,.07],[-52,.41,.32,0]];function i(e,t,n,i=1){let a=r[e],o=r[e+1],s=T.lerp(a[0],o[0],t),c=T.lerp(a[1],o[1],t),l=T.lerp(a[2],o[2],t),u=T.lerp(a[3],o[3],t);return[i*c*Math.cos(n),u+i*l*Math.sin(n),s]}for(let e=0;e<r.length-1;e++){q(t,2,24,(t,n)=>i(e,t,O*n),e%2?gt:G);for(let n=0;n<4;n++){let r=[mt,gt,ht,G][(n+e%2)%4];q(t,3,7,(t,r)=>i(e,t*.89+.04,D*.5*(n+.023+.956*r),1.035+.026*Math.sin(t*D)),r)}if(q(t,1,28,(t,n)=>i(e,t*.078,n*O,1.044),e%3==0?_t:K),e>2&&q(t,1,24,(t,n)=>i(e,.89+t*.036,n*O,1.052),e%2?vt:bt,.93),e>2&&e<11){let[n,,i,a]=r[e];t.bar([0,i+a,n],[0,i+a+.47+(e-3)*.51,n-4.1],.79,.74,K),t.bar([0,i+a+.4,n],[0,i+a+.87+(e-3)*.51,n-4.1],.23,.29,vt,.78)}}t.ball(0,-2.61,18.3,9.64,4.04,12.87,G),t.ball(0,-3.65,18.61,9.58,3.67,12.19,mt),t.ball(0,-1.23,21.64,9.7,1.85,10.34,K),t.ball(0,-1.02,22.64,9.6,1.4,9.46,G),t.ball(0,-.17,25.15,8.41,1.22,7.27,K),t.ball(0,.27,25.51,8.35,1.28,7.06,gt);for(let e=-16;e<=16;e++){let n=e/16*1.41,r=Math.sin(n)*9.87,i=19.98+Math.cos(n)*11.74;t.bar([r,-1.65,i],[r*.93,-4.47,i-.93],.31,.41,e%4==0?_t:St(e)),t.bar([r*.998,-1.57,i+.19],[r*.958,-3.18,i-.27],.134,.14,vt,1.55)}for(let e of[-1,1]){t.ball(e*9.63,1.12,19.5,2.66,3.62,4.81,G),t.ball(e*10.82,1.34,19.6,1.96,2.99,3.19,K),t.cylinder(e*12.23,1.34,19.6,2.58,1.25,G,0,0,D/2,24),t.cylinder(e*12.91,1.34,19.6,2.17,.33,vt,1.8,0,D/2,24),t.cylinder(e*13.19,1.34,19.6,1.37,.38,G,0,0,D/2,24),t.hoop(e*13.38,1.34,19.6,.88,.13,bt,1.85,0,D/2,24),t.ball(e*13.38,1.34,19.6,.45,.67,.67,yt,2.7);for(let n=0;n<12;n++){let r=n/12*O;t.box(e*12.94,1.34+2.42*Math.cos(r),19.6+2.42*Math.sin(r),.31,.59,.22,_t,0,r)}for(let n=0;n<6;n++){let r=13-n*1.63;t.bar([e*11.05,4.69,r],[e*11.86,-1.5,r-2.3],.65,.91,K),t.bar([e*11.41,4.08,r],[e*12.2,-1.16,r-1.91],.32,.37,bt,1.38)}for(let n=0;n<4;n++){let r=n/3;q(t,16,1,(t,n)=>[e*(6.52+9.3*Math.sin(D*t)+r*3.86+t*5.9),-2.57-(4+r*5)*Math.sin(t*D*.82)+n*(.58-.36*t),27-49*t],n%2?vt:K,n%2?1.2:0)}function n(t,n,r=0){return[e*(7.56+37*t),-2.9-5.91*Math.sin(D*t)+t*5+Math.sin(D*n)*(1-t)*2.65+r,9.91-34.7*t*t-4*t-(19.4-18.7*t)*n]}for(let e=0;e<8;e++)q(t,4,7,(t,r)=>n((e+t)/8,r),e%2?gt:mt),q(t,1,7,(t,r)=>n((e+t*.11)/8,r,.18),e%2?_t:K);q(t,22,1,(e,t)=>n(e,.016+t*.061,.16),_t),q(t,22,1,(e,t)=>n(e,.119+t*.032,.16),bt,1.64),q(t,22,1,(e,t)=>n(e,.85+t*.05,.16),vt,1.3);let r=(t,n,r=0)=>[e*(1+18.6*t),.35+6*t*t+n*2.7+r,-42.1-9.83*t-(1.26+11*(1-t))*n-7.33*Math.sin(D*t)*n];q(t,12,5,(e,t)=>r(e,t),gt),q(t,12,1,(e,t)=>r(e,.075*t,.06),_t),q(t,12,1,(e,t)=>r(e,.88+.05*t,.1),vt,1.71),t.cylinder(e*5.31,-5.75,-.86,2.07,15.2,G,0,D/2);for(let n=-2;n<=2;n++)t.cylinder(e*5.31,-5.75,-1+n*2.62,2.21,.53,K,0,D/2);t.cylinder(e*5.31,-5.75,-8.6,1.67,.43,bt,2.43,D/2)}let a=new g,o=t.make(a,n);return o.frustumCulled=!1,rt(a,e,[[13.83,1.43,19.61,15],[-13.83,1.43,19.61,15]],5636078),rt(a,e,[[0,-2,32,14],[7.3,-2,28,12],[-7.3,-2,28,12]],16748563),a}function St(e){return e%2==0?7360568:5583649}function Ct(e,t){let n=xt(t),r=n.clone(),i=n.clone();e.add(n,r,i);let a=[[0,109,45,-178,-.74,.01,-.19],[7,79,31,-87,-.59,.08,-.28],[12,47,24,-48,-.32,.03,-.21],[16,28,27,-29,-.57,.14,.12],[19,-6,32,4,-.79,.07,.29],[23,-64,51,78,-.91,-.22,.47],[31,-160,45,165,-.69,-.21,.31],[38,-169,32,195,-.44,-.21,.26],[46,-163,29,148,-1.58,-.16,-.05],[54,-115,34,41,-2.97,-.11,-.18],[60,-74,18,-16,-3.28,-.16,-.21],[65,-57,20,-68,-3.53,-.01,-.36],[69,-49,39,-118,-3.98,.16,-.51],[73,4,48,-137,-4.95,.36,-.43],[77,51,35,-89,-5.98,.34,-.14],[81,39,23,-49,-6.49,.11,.14],[85,-5,37,11,-7.21,-.51,.64],[90,-113,75,54,-8.12,-.36,.1],[101,-285,68,31,-8.5,-.05,0]],o=[[0,-198,77,-351,.51,.04,-.23],[22,-166,17,-267,.46,.15,-.31],[28,-106,13,-157,.53,-.11,-.47],[34,-79,1,-89,.48,-.23,-.52],[39,-61,18,-49,.32,-.4,-.4],[43,-58,33,-7,-.02,-.25,-.27],[47,-56,31,52,-.17,.06,-.2],[51,-88,15,134,-.46,.21,.23],[58,-151,37,173,-.85,.03,.24],[66,-134,71,148,-2.69,-.16,.22],[73,-75,34,26,-3.26,.39,-.07],[78,-51,21,-24,-3.49,.21,-.13],[83,-46,25,-81,-3.74,-.08,-.43],[89,3,30,-136,-4.69,-.14,-.38],[95,130,38,-139,-4.43,-.19,-.61],[101,250,101,-159,-3.55,-.25,-.31]];function s(e,t,n){let r=0;for(;r<t.length-2&&n>t[r+1][0];)r++;let i=t[Math.max(0,r-1)],a=t[r],o=t[r+1],s=t[Math.min(t.length-1,r+2)],c=T.clamp((n-a[0])/(o[0]-a[0]),0,1);function l(e){return a[e]+.5*c*(o[e]-i[e]+c*(2*i[e]-5*a[e]+4*o[e]-s[e]+c*(-i[e]+3*a[e]-3*o[e]+s[e])))}e.position.set(l(1),l(2)+Math.sin(n*.72)*1.46,l(3)),e.rotation.set(l(5),l(4),l(6),`YXZ`)}return r.scale.setScalar(1.34),i.scale.setScalar(.52),(e,t)=>{s(n,a,e),s(r,o,e),s(i,o,e-1.14),i.position.x-=42,i.position.y+=24,i.position.z-=32,n.position.y+=13*k(e,8,15)*(1-k(e,19,24));let c=k(e,39,50)*(1-k(e,59,64));n.position.y+=c*206+23*k(e,56,60)*(1-k(e,67,71)),n.position.y+=32*k(e,73,79)*(1-k(e,87,92));let l=k(e,42,51)*(1-k(e,60,69));r.position.y+=l*248+21*k(e,29,36)*(1-k(e,45,48)),r.position.x-=49*k(e,26,34)*(1-k(e,43,50)),r.position.y+=56*k(e,68,76)*(1-k(e,92,98)),i.position.y+=l*248+43*k(e,70,78),n.visible=(e<32||e>49)&&e<94,r.visible=e<95,i.visible=!t&&e<91,n.scale.setScalar(1+.22*k(e,50,68))}}var J=1053470,Y=4276555,X=8803144,Z=16717345,wt=7410465,Tt=16767513,Et=16742668,{sin:Q,cos:$}=Math;function Dt(e,t,n){let r=[[-167,116,132],[167,116,132],[-107,143,45],[107,143,45],[-193,174,-74],[193,174,-74],[-76,168,-99],[76,168,-99],[0,216,-159]],i=new A,a=-133;i.cylinder(0,a/2,0,18,133,Y,0,0,0,32,.87);for(let e=0;e<24;e++){let t=O*e/24;i.bar([15.8*Q(t),0,15.8*$(t)],[18.6*Q(t),a,18.6*$(t)],1.26,1.3,J),i.box(16.6*Q(t),-8,16.6*$(t),1.23,13,1.12,e%3?J:wt,0,0,t),i.box(17.2*Q(t),-5,17.2*$(t),.63,6.65,.23,Z,1.8,0,t),e%3==0&&(i.box(16.4*Q(t),-36,16.4*$(t),2.5,31,1,J,0,0,t),i.box(17*Q(t),-34,17*$(t),.31,26,.36,Z,.84,0,t))}for(let[e,t,n,r,a]of[[-110,18.8,4,J,0],[-86,18.7,1,X,0],[-61,18.4,1.3,J,0],[-56,18.1,2.1,J,0],[-54,18,.48,Z,1],[-19,18.3,3.8,J,0],[-16,18.4,.74,Z,2],[-14,18.5,2,X,0],[-1,17.8,3,J,0],[1,18.1,1.25,Z,2.1],[2,17.9,1,J,0],[3,14,2,Y,0],[4.3,11.6,.6,Z,1.3],[6,9,3,J,0],[8,6,1,X,0],[18,.42,21,J,0],[29,.6,1.6,Z,2.4]])i.cylinder(0,e,0,t,n,r,a,0,0,32);let o=i.repeat(e,n,r.length,(e,t)=>{let[n,i,a]=r[t];e.position.set(n,i,a),e.scale.y=(i-(t===8?39:-52))/133});o.name=`DEMA · IX`;let s=[];for(let[e,[t,n,i]]of r.entries()){let r=n-(n-(e===8?39:-52))*5/133;s.push([t,r,i+18,51],[t,n+29*(n-(e===8?39:-52))/133,i,18])}rt(e,t,s,Z);let c=new S({transparent:!0,blending:2,side:2,depthWrite:!1,uniforms:t,vertexShader:`varying vec2 v;varying float fog;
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
   }`}),l=new fe(new ae(1.43,18,1,18,1,!0),c,9);l.frustumCulled=!1,e.add(l);let u=new x,d=new C(0,1,0),f=new C,p=s.filter((e,t)=>!(t%2)).map(([e,t,n])=>new C(e,t,n));return e=>{for(let[t,n]of p.entries()){let r=e*1.52+t*.85;f.set(47*Q(r),-18,160+145*$(r*.73)),u.position.lerpVectors(n,f,.5),u.scale.y=f.distanceTo(n),u.quaternion.setFromUnitVectors(d,f.subVectors(n,f).normalize()),u.updateMatrix(),l.setMatrixAt(t,u.matrix)}l.instanceMatrix.needsUpdate=!0}}function Ot(e,t,n){let r=ke(4114),i=new A;for(let e of[-1,1]){for(let t=0;t<13;t++){let n=e*(56+t*16),a=29+3*$(t*.53);i.box(n,-14,-13,15.95,84,20,Y),i.box(n,a-1,-3,15.98,2.45,3,J),i.box(n,a-3,-2,15.98,.37,.62,Z,1),i.box(n,6,-3,2,55,3,J),i.box(n,11,-1,1.2,33,.52,wt);for(let t=0;t<6;t++)i.box(n+e*4,2+4*t,-2.91,3,.77,.46,r()>.4?Z:J,.82)}i.box(e*49,24,-45,10,37,103,J),i.box(e*49,41,-45,9,4,108,Y);for(let t=0;t<9;t++)i.box(e*49,18+t*2.7,6.64,6,.47,.68,Z,1);i.box(e*40,1,-158,14,62,38,Y);for(let t=0;t<5;t++)i.bar([e*(49+12*t),30,0],[e*76,116-t*5,-99],.8,.8,J),i.bar([e*(172+12*t),31,1],[e*167,89-t*3,132],.71,.71,J)}i.box(0,34,-158,96,10,55,J),i.box(0,41,-158,85,5,50,Y),i.cylinder(0,45,-8,14,15,J,0,D/2,0,48),i.box(0,36,-11,91,9,17,Y);for(let e of[12,14,16])i.hoop(0,45,1,e,e===14?.92:.43,e===14?X:Z,e===14?0:1.75);i.cylinder(0,45,1,12,.54,J,0,D/2,0,48);for(let e=0;e<9;e++){let t=O*e/9;i.box(10.2*Q(t),45+10.2*$(t),1.61,.91,2.2,.53,Z,1.97,0,0,-t)}for(let[e,t]of[[-5,0],[1,6],[1,-6]])i.bar([e-t*.5,39.6,2],[e+t*.5,50.4,2],1.45,.64,Z,2.36);for(let e=-3;e<=3;e++)i.box(e*4.4,61.7,-8,.37,11-2*Math.abs(e),.37,J);i.make(e,t),rt(e,n,[[0,45,3,68],[-38,49,2,23],[38,49,2,23]],Z);let a=[-1,1].map(n=>{let r=new A;r.box(11*n,5,-4,22,29,2.37,J);for(let e=0;e<7;e++)r.box(11*n,-6+4*e,-2.65,21.8,3.5,.4,Y),r.box(11*n,-4.26+4*e,-2.16,21.8,.21,.6,Z,.84);r.box(.61*n,5,-2,1.12,28,1.22,X),r.box(.21*n,5,-1.28,.34,28,.24,Z,2);for(let e=0;e<3;e++){let t=(4+e*3.4)*n;for(let e of[-1,1])r.bar([t+3*n,5,-1],[t,5+e*6,-1],1.21,.39,Z,2.37)}return r.make(e,t)});return e=>{let t=k(e,49.34,52.13);a[0].position.x=-23*t,a[1].position.x=23*t}}function kt(e,t){let n=new b(1,1,44,5),r=new S({uniforms:t,side:2,vertexShader:`uniform float clk,drive; varying vec2 v;varying float shade;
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
   }`}),i=new fe(n,r,4),a=new ie;for(let e=0;e<4;e++){let t=e%2,n=e>1?1:-1;i.setMatrixAt(e,a.makeTranslation(n*(8.1+t*1.2),5.4+t*2.12,-13.21-t*2.77))}return i.frustumCulled=!1,e.add(i),e=>{i.visible=e>60.96}}function At(e,t,n){let r=new g;e.add(r);let i=ke(98),a=new A,o=[],s=[];for(let e of[-1,1])for(let t=0;t<26;t++){let n=(e<0?-42:24)+e*(3+2.7*Q(t*.88)),r=-t*47+(e===1?10:-12),a=4+3*Q(t*.83)+i()*3;o.push([n,a,r]),s.push([n,a+2,r,19],[n,a+2,r,7])}a.cylinder(0,-29,0,4.2,58,J,0,0,0,9,.53),a.cylinder(0,-4,0,2.4,1.2,X),a.cylinder(0,-3,0,2.48,.61,Tt,1.4),a.cylinder(0,-.7,0,2.72,1.41,Y),a.cylinder(0,.39,0,2.72,.8,X,0,0,0,16,1.2),a.cylinder(0,.83,0,2.76,.29,Et,1.38);for(let e of[-2,2])a.cylinder(e,5.7,0,.13,11.4,J),a.cylinder(e,11.2,0,.22,.52,Tt,2);a.box(0,11,0,5,.21,.23,X);let c=(e,t)=>e.position.set(...o[t]);a.repeat(r,t,o.length,c),rt(r,n,s,Et);let l=new fe(new b(1,1,6,26),new S({uniforms:n,side:2,vertexShader:`varying vec2 v;varying float fog;uniform float clk;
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
   }`}),o.length),u=new x;o.forEach((e,t)=>{c(u,t),u.updateMatrix(),l.setMatrixAt(t,u.matrix)}),r.add(l);let d=new fe(new te(1,0),new re({color:16760360}),o.length*7);d.frustumCulled=!1,r.add(d);let f=new se,p=[];for(let e=0;e<860;e++)p.push(i(),i(),i());f.setAttribute(`position`,new w(p,3));let m=new ce(f,new S({uniforms:n,transparent:!0,blending:2,depthWrite:!1,vertexShader:`uniform float clk;varying float fade;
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
   }`}));return m.frustumCulled=!1,e.add(m),e=>{if(r.position.z=L(e-62.2),r.visible=e>54&&e<98,m.visible=e>60.5&&e<93,r.visible){for(let t=0;t<d.count;t++){let[n,r,i]=o[Math.floor(t/7)],a=t*2.39,s=(e*1.9+t*.344)%1;u.position.set(n+Q(a)*1.71*(1-s),r+1+2.76*s,i+$(a)*1.6+s*1.31),u.scale.set(.73*(1-s),1.64*(1-s),.79*(1-s)),u.rotation.set(.35,Q(a+e),.2*Q(a)),u.updateMatrix(),d.setMatrixAt(t,u.matrix)}d.instanceMatrix.needsUpdate=!0}}}function jt(e,t,n){let r=new g;e.add(r);let i=Dt(r,t,n),a=Ot(r,n,t),o=At(e,n,t),s=kt(e,t);return e=>{r.position.z=L(e-53.34),r.visible=e>27&&e<72,r.visible&&(i(e),a(e)),o(e),s(e)}}function Mt(){let e=new _e,t=Ie(),n=ze(t),r=Be(e,t,n),i=qe(e,t,n),a=Ce(e),o=Oe(e,t),s=jt(e,t,n),c=Ct(e,t),l=pt(e,t,n),u=ut(e,t,n),{sin:d,cos:f}=Math,p=new C,{clamp:m}=T;return{scene:e,ready:u.ready,spawn:(e,t)=>t.set(-.6,.06,8.6),ground(e,t){t.x=m(t.x,-5.32,5.32),t.z=m(t.z,-2.62,13.55),t.y=.055},focus(e,t){t.copy(u.tyler.position).multiplyScalar(.52),t.y=3.45,t.z=-6.5},takeover:e=>e<5.4||e>=12.5&&e<18.5||e>=20.6&&e<26.9||e>=38.36&&e<44.6||e>=49.34&&e<53.38||e>=60.46&&e<66.4||e>=76.5&&e<83.44||e>94.65,update(e){let n=e.t;t.clk.value=n,t.drive.value=.72*e.kick+.28*e.bass,o(e),t.red.value=k(n,51.25,53.42)*(1-k(n,60.35,61.59)),t.night.value=k(n,24,51)*.52+k(n,61,92)*.48+.38*k(n,35,43)*(1-k(n,58,62)),t.siege.value=k(n,35,44)*(1-k(n,52,55)),t.gust.value=.25+k(n,30,44)*.35+k(n,86,98)*.38,t.speed.value=L(n),t.pink.value=k(n,93,102),t.flare.value=.26*e.kick+.5*k(n,59,61)*(1-k(n,61,63)),t.sun.value.set(.31-.0044*n,.165-.00135*n,-1).normalize(),r(L(n),k(n,95,101)),i(n),s(n),a(n),c(n,e.low),l(n,e.low),u.update(n,e.beat)},director(e,t){let n=e.t;p.copy(u.tyler.position),p.y=3.02;let r=(e,n,r,i,a,o,s=55,c=0)=>{t.position.set(e,n,r),t.lookAt(i,a,o),t.rotateZ(c),t.fov=s};if(n<7.2){let e=k(n,0,7.2);r(23-17*e,11-7*e,30-19*e,1,2,-13,62-10*e,-.05*(1-e))}else if(n<12.5)r(-5.3+(n-7.2)*.74,2.1,p.z+8,p.x,2.74,p.z,47);else if(n<20){let e=k(n,12.5,20);r(-9+8*e,3.8,14+4*e,14-19*e,12+12*e,-27+24*e,68,.08*e)}else if(n<26){let e=k(n,20,26);r(10+4*e,7.8+19*e,26-4*e,-3,3+6*e,-23-e*39,68+7*e,.048-.19*e)}else if(n<32.3){let e=k(n,26,32.3);r(3.55-6*e,1.61+1.74*e,7-5*e,1.8-2*e,10-7*e,-14+5*e,68-19*e,-.078+.14*e)}else if(n<38.36){let e=k(n,32,38.36);r(2-8*e,3.7-e*2.2,p.z+10-2*e,p.x,2.72,p.z,45)}else if(n<44.6){let e=k(n,38.36,44.6);r(12-4*e,4.2+18*e,19+13*e,-13+13*e,13+16*e,-38-36*e,69,.063-.116*e)}else if(n<49.34){let e=k(n,44.6,49.34);r(-6+8*e,1.35,11-7*e,0,3.8,-7,60)}else if(n<53.38){let e=k(n,49.34,53.38);r(6-6*e,14-6*e,17-10*e,0,28-23*e,-89+35*e,64+12*e,.08*(1-e))}else if(n<57){let e=k(n,52.65,57);r(5-10*e,4-e,9,0,2.72,-9,71,-.09+.18*e)}else if(n<60.46)r(5.65,2.9+d(n*1.6),-.5,2.45,3.04,-8,46);else if(n<70.25){let e=k(n,60.46,70.25);r(4+10*e,4+12*e,10+12*e,-17+5*e,9+8*e,-36,65,-.08*e)}else if(n<76.5)r(-5.6+1.1*(n-70.25),1.68,p.z+7.82,p.x,2.88,p.z,47);else if(n<83.44){let e=k(n,76.5,83.44);r(-11+9*e,8-5*e,21-5*e,11-2*e,12+8*e,-39+24*e,65,-.12*e)}else if(n<89){let e=k(n,83.44,89);r(10-8*e,4.7+12*e,18+6*e,-1,7+7*e,-32,69,-.13+.18*e)}else if(n<94.65)r(-6+(n-89)*1.5,2.1,8,p.x*.5,2.45,-7,50);else{let e=k(n,94.65,102.7);r(18*(1-e),9+12*d(e*3.14),32-26*e,0,2-8*e,-13-58*e,65+12*e,e*e*1.3)}}}}export{Mt as buildConvoy};