import{a as e,d as t,g as n,h as r,i,l as a,m as o,p as s,s as c,u as l,v as u,y as d}from"./index-Be2_tXmq.js";import{A as f,B as p,C as m,D as h,E as g,F as _,H as ee,K as v,O as y,P as te,Q as b,R as x,T as S,V as C,W as ne,X as re,_ as ie,at as w,ct as ae,d as T,et as E,f as oe,ft as se,g as ce,h as le,ht as D,i as ue,it as de,k as fe,l as pe,rt as me,s as he,t as ge,tt as _e,v as ve,x as ye,y as be,z as xe}from"./three-BLIZdSwk.js";function Se(e){let i=r(2121),p=new v,m=new f(new ce(1,1,5),new ne({roughness:.71,side:2}),336);m.frustumCulled=!1,e.add(m);let h=Array.from({length:56},(e,t)=>{for(let e=0;e<6;e++)m.setColorAt(t*6+e,new le(e===5?16760360:e===4?4333344:2103587));return[i()*11,3+i()*10,i()*39,i()*7,.54+.66*i()]});function g(e,t,n,r,i,a,o,s){p.position.set(t,n,r),p.scale.set(i,a,o),p.rotation.set(0,0,s),p.updateMatrix(),m.setMatrixAt(e,p.matrix)}let _=document.createElement(`canvas`);_.width=256,_.height=336;let y=_.getContext(`2d`);y.fillStyle=`#ffecc2`,y.fillRect(0,0,256,336),y.fillStyle=`#2c180e`,y.font=`bold 39px Georgia`,y.fillText(`CLANCY`,23,68);for(let e=0;e<13;e++)y.fillRect(26,86+14*e,132+i()*78,4);y.fillStyle=`#c02714`,y.beginPath(),y.arc(168,256,48,0,d),y.fill(),y.fillStyle=`#ffcb0b`,y.fillRect(149,231,9,50),y.translate(180,254),y.rotate(.31),y.fillRect(0,-25,9,50);let te=new oe(_);te.colorSpace=me;let b=new f(new re(1,1.31),new ee({map:te,side:2}),242);b.frustumCulled=!1,e.add(b);let x=Array.from({length:242},()=>[i()*10,i()*d,i()*10,i()*3,.33+i()*.94]),C=new S;e.add(C);let ie=[],T=a(C),E=new w({vertexShader:`varying vec2 v;varying vec3 nn;void main(){v=uv;nn=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;varying vec3 nn;
 void main(){
  float seam=abs(fract(v.x*18.)-.5), stripe=step(.49,fract(v.x*9.));
  vec3 c=mix(vec3(.18,.024,.005),vec3(.98,.52,.021),stripe);
  if(abs(v.y-.51)<.087)c=vec3(.034,.012,.008);
  if(abs(abs(v.y-.51)-.09)<.009)c=vec3(1.,.89,.51);
  c*=.81+max(dot(nn,normalize(vec3(.3,-.6,.6))),0.)*.63;
  c+=vec3(1.,.38,.014)*pow(max(0.,1.-v.y),3.)*3.1;
  gl_FragColor=vec4(c*(1.-.6*smoothstep(.43,.48,seam)),1.);
  #include <colorspace_fragment>
 }`}),se=new ae(1,54,24),D=se.attributes.position;for(let e=0;e<D.count;e++){let t=.94+D.getY(e)*.27;D.setXYZ(e,D.getX(e)*t,D.getY(e)*1.23,D.getZ(e)*t)}for(let e=0;e<19;e++){let t=(e%2==0?1:-1)*(e?39+i()*84:29),n=e?23+i()*45:23,r=e?65-i()*194:0,a=e?4+i()*10:10;o(C,se,E,t,n,r).scale.setScalar(a),T.box(t,n-1.72*a,r,.61*a,.31*a,.55*a,6960924),T.box(t,n-1.57*a,r,.65*a,.037*a,.61*a,16766515,0,0,!0);for(let e of[-1,1])for(let i of[-1,1])T.rod(c(t+e*a*.23,n-1.59*a,r+i*a*.23),c(t+e*a*.39,n-a*.87,r+i*a*.39),.014*a,3744277);ie.push([t,n-1.37*a,r,a*2.7,16746278]),T.orb(t,n-1.43*a,r,a*.103,16764268,!0,1,1.49),e===0&&s(C,`BANDITOS`,16,3.8,t,n,r+a*.96,`#ffec82`,`#211612`)}return T.end(),t(C,ie),e=>{if(m.visible=e>1&&e<15||e>41&&e<52,m.visible){let t=e<15?e-4:e-42;h.forEach(([e,r,i,a,o],s)=>{let c=t-e*.56,u=n(c*.42+a*.21)*9+i-30,d=6+r+3*n(c*.9+a)+.095*(c-2)**2,f=-58+14*c,p=.54*n(c*7+a)+.16;for(let e=0;e<2;e++){let t=e===0?1:-1;g(s*6+2*e,u+t*o*l(p),d+o*n(p),f,.23*o,2.38*o,.52*o,t*(p-1.571)),g(s*6+2*e+1,u+t*o*(2*l(p)+.77*l(p-.32)),d+o*(2*n(p)+.77*n(p-.32)),f-.31*o,.15*o,1.83*o,.5*o,t*(p-1.89))}g(s*6+4,u,d,f,.32*o,.88*o,1.07*o,0),g(s*6+5,u,d,f+.84*o,.134*o,.29*o,.42*o,0)}),m.instanceMatrix.needsUpdate=!0}b.visible=e>21&&e<38,b.visible&&(x.forEach(([t,r,i,a,o],s)=>{let c=e-t-22.7,d=r+.79*c,f=-54+11*c,m=8+i+2*n(c);p.position.set(m*l(d),9+.62*m*n(d)+u(f,-12,3)*5,f),p.rotation.set(.83*n(a+2*c),2*n(c*1.52+a),d*1.38),p.scale.setScalar(o),p.updateMatrix(),b.setMatrixAt(s,p.matrix)}),b.instanceMatrix.needsUpdate=!0),C.visible=e>=61&&e<96,C.position.set(1.7*n(e),-38+38*u(e,61,73)+2.4*n(.68*e),12*(e-81.84))}}var O=Math.PI,k=O*2,A=x.smoothstep;x.lerp;function Ce(e){return()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296}var we=new pe,Te=new ae(1,16,10),Ee=new Map,De=new Map;function Oe(e,t){let n=Ee.get(e);return n||(n=t(),Ee.set(e,n)),n}var j=class{p=[];n=[];c=[];i=[];m=new p;a=new xe;q=new E;v=new D;w=new D;e=new ye;add(e,t,n,r,i,a,o,s,c,l){let u=l instanceof E?l:this.q.setFromEuler(this.e.set(...l));this.m.compose(this.v.set(t,n,r),u,this.w.set(i,a,o)),this.a.getNormalMatrix(this.m);let d=e.attributes.position,f=e.attributes.normal,p=De.get(s);p||(p=new le(s),De.set(s,p));let m=this.p.length/3;for(let e=0;e<d.count;e++){let t=this.v.fromBufferAttribute(d,e).applyMatrix4(this.m);this.p.push(t.x,t.y,t.z),t.fromBufferAttribute(f,e).applyNormalMatrix(this.a),this.n.push(t.x,t.y,t.z),this.c.push(p.r,p.g,p.b,c)}let h=e.index;if(h)for(let e=0;e<h.count;e++)this.i.push(m+h.getX(e));else for(let e=0;e<d.count;e++)this.i.push(m+e)}box(e,t,n,r,i,a,o,s=0,c=0,l=0,u=0){this.add(we,e,t,n,r,i,a,o,s,[c,l,u])}ball(e,t,n,r,i,a,o,s=0,c=0,l=0,u=0){this.add(Te,e,t,n,r,i,a,o,s,[c,l,u])}cylinder(e,t,n,r,i,a,o=0,s=0,c=0,l=16,u=1){let d=Oe(`c`+l+`:`+u,()=>new ie(u,1,1,l));this.add(d,e,t,n,r,i,r,a,o,[s,0,c])}hoop(e,t,n,r,i,a,o=0,s=0,c=0,l=40){let u=Oe(`t`+l+`:`+Math.round(i/r*1e4),()=>new se(1,i/r,6,l));this.add(u,e,t,n,r,r,r,a,o,[s,c,0])}bar(e,t,n,r,i,a=0){let o=this.v.set(...t).sub(this.w.set(...e)),s=o.length();this.q.setFromUnitVectors(this.w.set(0,1,0),o.normalize()),this.add(we,(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2,n,s,r,i,a,this.q)}geometry(){let e=new T;return e.setAttribute(`position`,new m(this.p,3)),e.setAttribute(`normal`,new m(this.n,3)),e.setAttribute(`tint`,new m(this.c,4)),e.setIndex(this.i),e.computeBoundingSphere(),this.p=[],this.n=[],this.i=[],this.c=[],e}make(e,t){let n=new C(this.geometry(),t);return e.add(n),n}repeat(e,t,n,r){let i=new f(this.geometry(),t,n),a=new v;for(let e=0;e<n;e++)a.position.setScalar(0),a.scale.setScalar(1),a.rotation.set(0,0,0),r(a,e),a.updateMatrix(),i.setMatrixAt(e,a.matrix);return e.add(i),i}};function ke(){let e=new Uint8Array(65536),t=Ce(21991);for(let n=0;n<e.length;n++)e[n]=t()*256;let n=new ve(e,128,128);return n.wrapS=n.wrapT=_e,n.generateMipmaps=!0,n.magFilter=te,n.minFilter=_,n.needsUpdate=!0,n}function Ae(){return{clk:{value:0},drive:{value:0},speed:{value:0},red:{value:0},night:{value:0},flare:{value:0},pink:{value:0},gust:{value:0},siege:{value:0},sun:{value:new D(.325,.167,-1).normalize()},grain:{value:ke()}}}var je=`
  uniform float clk,drive,speed,red,night,flare,pink,gust,siege;
  uniform vec3 sun;
  uniform sampler2D grain;
  float noise2(vec2 uv) {return texture2D(grain,uv/128.).r;}
  vec3 horizon(vec3 d){
    float facing=pow(max(0.,dot(d,sun)),6.);
    vec3 clear=mix(vec3(.69,.304,.122),vec3(1.33,.68,.208),facing);
    clear=mix(clear,vec3(.21,.125,.25)+vec3(.67,.16,.064)*facing,night);
    clear=mix(clear,vec3(.13,.027,.063)+vec3(.39,.035,.017)*facing,siege);
    clear=mix(clear,vec3(.45,.009,.006),red);
    return mix(clear,vec3(.68,.092,.73),pink);
  }
  vec3 atmosphere(vec3 c,vec3 world){
    vec3 delta=world-cameraPosition;
    float dist=length(delta);
    vec3 d=delta/max(.001,dist);
    float haze=1.-exp(-dist*(.0038+red*.011-.00115*siege)*(.26+.74*smoothstep(13.,145.,dist)));
    float a=pow(max(0.,dot(d,sun)),35.);
    c=mix(c,horizon(d),haze);
    c+=vec3(1.,.51,.18)*a*(.085+.43*haze)*(1.-red)*(1.-.91*siege);
    c+=vec3(.25,.03,.35)*pink*smoothstep(2.,40.,dist);
    return c;
  }
`,Me=`
  #include <colorspace_fragment>
`;function Ne(e,t=!1){return new w({uniforms:e,vertexShader:je+`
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
    }`,fragmentShader:je+`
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
      if(vTint.a>0.) {
        vec3 emitter=mix(vTint.rgb,vec3(1.,.019,.005),red*.86);
        c=mix(c,emitter*(.75+drive*.5+vTint.a*.66),min(1.,vTint.a));
      }
      gl_FragColor=vec4(atmosphere(c,vWorld),1.);
      `+Me+`
    }`})}function Pe(e,t,n){let r=new C(new ae(1020,40,22),new w({uniforms:t,side:1,depthWrite:!1,vertexShader:`varying vec3 dir;
      void main(){
        dir=position;
        gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
      }`,fragmentShader:je+`
      varying vec3 dir;
      float fbm(vec2 p){
        mat2 m=mat2(1.71,-1.21,1.21,1.71);
        return .51*noise2(p)+.268*noise2(m*p)+.14*noise2(m*m*p)+.081*noise2(m*m*m*p);
      }
      void main(){
        vec3 d=normalize(dir);
        float h=max(.0,d.y), a=max(0.,dot(d,sun));
        vec3 top=mix(vec3(.021,.12,.205),vec3(.008,.015,.065),night);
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
        col=mix(col,vec3(.12,.001,.006),red*.85);
        gl_FragColor=vec4(col,1.);
        `+Me+`
      }`}));r.renderOrder=-30,r.frustumCulled=!1,e.add(r);let i=new C(new re(1780,1780,128,128).rotateX(-O/2),new w({uniforms:t,side:2,vertexShader:je+`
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
        vec4 world=modelMatrix*vec4(wp,1.);
        wp=world.xyz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:je+`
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
        gl_FragColor=vec4(atmosphere(col,wp),1.);
        `+Me+`
      }`}));i.frustumCulled=!1,e.add(i);let a=Ce(4764),o=new j,s=[[0,21],[14,15],[16,12],[26,12],[28,10],[48,9],[50,10],[53,9.3],[55,7.2]],c=[6761249,5382953,10109991,5712170,4727082,9584672,10902069,5318694],l=Array.from({length:10},()=>.68+a()*.45);for(let e=1;e<s.length;e++){let[t,n]=s[e-1],[r,i]=s[e],a=new ie(i,n,r-t,10),u=a.attributes.position;for(let e=0;e<u.count;e++){let t=Math.round(Math.atan2(u.getX(e),u.getZ(e))/k*10+10)%10;u.setX(e,u.getX(e)*l[t]),u.setZ(e,u.getZ(e)*l[t]*.7)}a.computeVertexNormals(),o.add(a,0,(r+t)/2,0,1,1,1,c[e-1],0,[0,0,0]),a.dispose()}let u=o.repeat(e,n,105,(e,t)=>{let n=(t%2==0?-1:1)*(128+a()*276);e.position.set(n,-54,a()*1080-540);let r=.45+a()*1.42;e.scale.set(r*(1.15+a()*.38),r*(.65+a()*.75),r*1.4),e.rotation.y=.48+a()*.5}),d=u.clone();e.add(d);let f=new v,m=new j;m.cylinder(0,-24,0,5,50,5776938,0,0,0,8,.35),m.cylinder(0,1,0,2.4,1.6,3545635),m.box(0,3.8,0,.33,5,.32,2300196),m.box(0,6.35,0,.35,.68,.35,16730631,1.75);let h=m.repeat(e,n,36,(e,t)=>{e.position.set(t%2?-84:77,-6+a()*7,(t-18)*30),e.rotation.y=a()*6.2}),g=new p,_=new p,ee=Array.from({length:36},(e,t)=>(h.getMatrixAt(t,g),g.clone()));return h.frustumCulled=!1,(e,t)=>{let n=e%1080;u.position.z=n,d.position.z=n-1080,u.visible=d.visible=h.visible=i.visible=t<.87,i.position.y=u.position.y=d.position.y=-t*154;for(let n=0;n<36;n++)_.copy(ee[n]),f.position.setFromMatrixPosition(_),f.position.z=x.euclideanModulo(f.position.z+e+540,1080)-540,f.position.y-=t*154,_.setPosition(f.position),h.setMatrixAt(n,_);h.instanceMatrix.needsUpdate=!0}}var M=2110276,N=5793141,P=12412464,Fe=1185829,F=9194278,I=16755744,Ie=15078425,Le=42,L=e=>e*Le;function Re(e,t){let n=new j;for(let e of[0,-21]){n.box(e,-8.7,0,14.4,1.32,48,M);for(let t of[-1,1]){n.box(e+t*4.6,-7.56,0,.53,.98,48,N),n.box(e+t*4.6,-7.12,0,.79,.24,48,P),n.box(e+t*7,-10.51,0,.64,3.98,48,Fe),n.box(e+t*7.34,-10.48,0,.25,.52,48,F);for(let r=0;r<4;r++)n.bar([e+t*7.64,r%2?-8.56:-12.25,-24+r*12],[e+t*7.64,r%2?-12.25:-8.56,-12+r*12],.41,.63,N)}for(let t=0;t<16;t++)n.box(e,-7.89,-22.5+3*t,13.43,.34,1.2,F)}for(let e of[-17,17]){n.box(-10.5,-13.7,e,40,2.4,3.8,M);for(let t of[-1,1])n.box(-10.5+t*12.7,-32.5,e,4.7,38,5.2,M),n.bar([-10.5+t*12.7,-29,e],[-10.5+t*18.4,-12.4,e],1.53,3.18,F),n.bar([-10.5+t*12.7,-29,e],[-10.5-t*3,-12.4,e],1.91,2.3,N),n.box(-10.5+t*12.7,-21,e,5.05,.64,5.56,P),n.box(-10.5+t*12.7,-20.4,e,4.8,.26,5.3,I,1.26)}let r=n.repeat(e,t,24,()=>{});r.frustumCulled=!1;let i=new v;return e=>{let t=L(e),n=Math.floor(t/48);for(let a=0;a<r.count;a++){let o=n-a+11,s=t-48*o,c=A(e-94.5+(48*o-L(94.5)-90)/128,0,3.1),l=A(e,95.3,101.96),u=o%2==0?1:-1;i.position.set(c*u*62,-c*139+l*168,s),i.rotation.set(-c*(1+.3*u),c*u*.62,u*c*1.72),i.updateMatrix(),r.setMatrixAt(a,i.matrix)}r.instanceMatrix.needsUpdate=!0,r.visible=e<99.22}}function ze(e,t){let n=new j;for(let e of[-1,1]){let t=-10.5+23.4*e;for(let r of[-2.4,2.4])n.bar([t,-47,r],[t,-8,r],4.7,4.5,M),n.bar([t,-8,r],[t,54,r],2.08,1.74,M),n.box(t-e*1.1,18,r,.29,53,.34,P),n.box(t-e*1.25,18,r,.11,53,.17,I,1.16);for(let e=0;e<8;e++){let r=e*7-7;n.bar([t,r,-2.36],[t,r+7,2.36],.68,.78,F),n.bar([t,r,2.36],[t,r+7,-2.36],.68,.78,N)}n.box(t,54,0,3.8,1,7.86,P),n.box(t,55.4,0,1.6,1.6,1.6,Ie,1.79),n.bar([t,16,0],[t-e*12,32,0],1.2,1.6,F),n.bar([t,46,0],[-10.5,34,0],.72,1.34,N);let r=e=>[t,8+44*(e*2-1)**2,e*132];for(let e=0;e<12;e++){let i=r(e/12),a=r((e+1)/12);n.bar(i,a,.52,.52,M),n.bar(i,[t,-8,i[2]],.14,.11,F),n.box(t,0,i[2],.42,2.6,.33,I,1)}n.box(t,-7.2,66,2.3,1.1,132,N)}for(let e of[31.5,35])n.box(-10.5,e,0,47,1.25,2.3,M);n.box(-10.5,30.74,0,45,.24,2.45,I,.76);for(let e=0;e<12;e++)n.bar([-33.5+e*3.86,31.5,0],[-29.64+e*3.86,35,0],.34,.83,P);let r=n.repeat(e,t,4,(e,t)=>e.position.z=-132*t),i=r.clone();return e.add(i),e=>{r.position.z=L(e-27),r.visible=e>12&&e<49,i.position.z=L(e-82.1),i.visible=e>66&&e<99;let t=A(e,94.2,99);i.rotation.z=.87*t,i.rotation.x=.58*t,i.position.y=-64-85*t}}function Be(e,t){let n=new j,r=L(7.43),i=r/22,a=(e,t,n=0)=>[t*Math.sin(e*O/12),t*Math.cos(e*O/12),n];for(let e=-8;e<8;e++)n.bar(a(e,21),a(e+1,21),1.95,i+.13,e%2?M:Fe),n.bar(a(e,19.65),a(e+1,19.65),1,.86,P),n.bar(a(e,19.02),a(e+1,19.02),.37,.46,Ie,2.61),e%2==0&&(n.bar(a(e,18.75,-i*.5),a(e,18.75,i*.5),.69,.67,M),n.bar(a(e,18.37,-i*.5),a(e,18.37,i*.5),.31,.31,Ie,1.95));n.box(0,-9,0,39,1,i+.2,Fe);for(let e of[-1,1]){n.box(e*16.5,.4,0,3.1,4.45,i-.66,Fe),n.box(e*14.77,.4,0,.61,.41,i,Ie,2.62);for(let t=0;t<4;t++)n.box(e*14.9,5.94,-4+t*2,.24,3.9,.37,I,1.11,-.61)}let o=new S;n.repeat(o,t,22,(e,t)=>e.position.z=-(t+.5)*i);for(let e=0;e<4;e++){let t=21+e*3.2;for(let r=-8;r<8;r++)n.bar(a(r,t,e*.92),a(r+1,t,e*.92),3.7,3.7,e%2?F:M),n.bar(a(r,t,e*.92+2),a(r+1,t,e*.92+2),.37,.71,e%2?I:Ie,1.5)}for(let e of[-1,1]){n.box(e*39,-5,-r*.5,19,48,r,M),n.box(e*37,16,0,13,44,13,Fe);for(let t=0;t<5;t++)n.box(e*(31+t*2.7),19,6.6,.46,27+t,1,Ie,1.32);n.box(e*39,42,1,2.9,14,3.6,F),n.box(e*39,50,1,1.7,2,1.84,Ie,2.11)}return n.make(o,t),e.add(o),e=>{o.visible=e>38&&e<77,o.position.z=L(e-53.34)}}function Ve(e,t){let n=new C(new re(184,184),new w({uniforms:t,transparent:!0,depthWrite:!1,side:2,vertexShader:`varying vec2 v;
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
      }`}));n.renderOrder=1,e.add(n);let r=new j,i=Ce(5932);return r.box(0,0,0,1.8,1.3,6.7,N),r.box(.98,0,0,.26,.61,6.83,P),r.box(1.13,0,0,.14,.13,6.79,I,1.3),{portal:n,chunks:Array.from({length:94},()=>({z:-26-i()*152,x:(i()>.5?1:-1)*(10+i()*43),y:i()*32-24,r:i(),scale:.37+i()*1.34})),debris:r}}function He(e,t,n){let r=Re(e,n),i=ze(e,n),a=Be(e,n),{portal:o,chunks:s,debris:c}=Ve(e,t),l=c.repeat(e,n,s.length,()=>{}),u=new v;return l.frustumCulled=!1,e=>{r(e),i(e),a(e),o.visible=e>=91;let t=A(e,91,99.9);o.scale.setScalar(.06+t*.97),o.position.set(0,6-19*A(e,92,98)+13*A(e,99,102.9),-271+173*t+69*A(e,99,103.114)),l.visible=e>=94,l.visible&&(s.forEach((t,n)=>{let r=Math.max(0,e-94-1.6*t.r);u.position.set(t.x*(1+r*.031),t.y-19+r*(6+9*t.r)-r*r*.61,t.z+r*(14+21*t.r)),u.rotation.set(r*t.r,r*.47+t.x,t.r+r*1.67),u.scale.setScalar(t.scale*A(r,0,.29)),u.updateMatrix(),l.setMatrixAt(n,u.matrix)}),l.instanceMatrix.needsUpdate=!0)}}var Ue=[0,0,0],We=[{start:20.8,end:24.7,steps:4,to:[-1.7,.5,-.25]},{start:37.2,end:42,steps:6,to:[1.65,.55,.2]},{start:49.5,end:53.34,steps:6,to:[.25,0,-2.42]},{start:59.6,end:62.85,steps:6,to:[.25,3.7,.09]},{start:65.8,end:68.5,steps:4,to:[.25,.35,-.1]},{start:79.6,end:82.75,steps:4,to:[-1,1,.14]},{start:91,end:94.2,steps:4,to:[0,.3,.02]}],Ge=class{root=new D;yaw=0;pelvisY=0;pelvisX=0;moving=!1;walkWeight=0;walkPhase=0;feet=[{position:new D,yaw:0},{position:new D,yaw:0}];sample(e,t,n){let r=Ue;for(let i of We){if(e<i.start)break;if(e>=i.end){r=i.to;continue}let a=(e-i.start)/(i.end-i.start);this.yaw=x.lerp(r[2],i.to[2],x.smoothstep(a,0,1));let o=x.smoothstep(a,0,1);this.root.set(x.lerp(r[0],i.to[0],o),0,x.lerp(r[1],i.to[1],o)),this.moving=!0;let s=a*i.steps,c=Math.floor(s),l=s-c,u=c%2,d=x.smoothstep(a,0,.18)*(1-x.smoothstep(a,.82,1));this.walkWeight=d*.78,this.walkPhase=x.euclideanModulo(s,2)/2,this.pelvisY=(-.018+Math.sin(t*Math.PI)*.008)*(1-d)-d*(.047-.012*Math.sin(Math.PI*l)),this.pelvisX=Math.sin(t*Math.PI*.5)*.022*(1-d)+Math.sin(s*Math.PI)*.022*d;for(let e=0;e<2;e++){let t=e===u,a=t?c<2?0:c:c===0?0:c+1,o=x.smoothstep(a/i.steps,0,1),s=x.smoothstep(Math.min(c+2,i.steps)/i.steps,0,1),d=t?x.lerp(o,s,x.smoothstep(l,0,1)):o,f=t?Math.sin(Math.PI*l)**2*.095:0;this.foot(e,r,i.to,d,n,f)}return}this.moving=!1,this.walkWeight=0,this.root.set(r[0],0,r[1]),this.yaw=r[2],this.pelvisY=-.018+Math.sin(t*Math.PI)*.008,this.pelvisX=Math.sin(t*Math.PI*.5)*.022;for(let e=0;e<2;e++)this.foot(e,r,r,0,n,0)}foot(e,t,n,r,i,a){let o=x.lerp(t[2],n[2],r),s=(e===0?.126:-.126)*i,c=-.008*i,l=x.lerp(t[0],n[0],r)+Math.cos(o)*s+Math.sin(o)*c,u=x.lerp(t[1],n[1],r)-Math.sin(o)*s+Math.cos(o)*c,d=(l-this.root.x)/i,f=(u-this.root.z)/i;this.feet[e].position.set(Math.cos(this.yaw)*d-Math.sin(this.yaw)*f,.134+a,Math.sin(this.yaw)*d+Math.cos(this.yaw)*f),this.feet[e].yaw=o-this.yaw}},Ke=new D(0,1,0),qe=class e{model;pelvis;legs;modelRotation=new E;parentRotation=new E;rotation=new E;hip=new D;direction=new D;kneeDirection=new D;delta=new D;restPelvis;static find(t){let n=e=>t.getObjectByName(e)??t.getObjectByName(e.replace(`.`,``)),r=n(`pelvis`),i=t.getWorldQuaternion(new E).invert(),a=e=>i.clone().multiply(e.getWorldQuaternion(new E)),o=e=>t.worldToLocal(e.getWorldPosition(new D)),s=[`L`,`R`].map(e=>{let t=n(`thigh.`+e),r=n(`shin.`+e),i=n(`foot.`+e);if(!t||!r||!i)return null;let s=o(r).sub(o(t)),c=o(i).sub(o(r));return{thigh:t,shin:r,foot:i,thighLength:s.length(),shinLength:c.length(),thighAxis:s.normalize(),shinAxis:c.normalize(),thighRest:a(t),shinRest:a(r),footRest:a(i)}});return!r||!s[0]||!s[1]?null:new e(t,r,[s[0],s[1]])}constructor(e,t,n){this.model=e,this.pelvis=t,this.legs=n,this.restPelvis=t.position.clone()}pose(e){this.model.getWorldQuaternion(this.modelRotation),this.pelvis.parent.getWorldQuaternion(this.parentRotation).invert(),this.delta.set(e.pelvisX,e.pelvisY,0).applyQuaternion(this.modelRotation).applyQuaternion(this.parentRotation),this.pelvis.position.copy(this.restPelvis).add(this.delta);for(let t=0;t<this.legs.length;t++){let n=this.legs[t],r=e.feet[t];this.model.worldToLocal(n.thigh.getWorldPosition(this.hip)),this.direction.subVectors(r.position,this.hip);let i=n.thighLength+n.shinLength-1e-4,a=x.clamp(this.direction.length(),.04,i);this.direction.normalize();let o=(n.thighLength**2+a**2-n.shinLength**2)/(2*a),s=Math.sqrt(Math.max(0,n.thighLength**2-o**2));this.kneeDirection.set(t===0?.13:-.13,0,1),this.kneeDirection.addScaledVector(this.direction,-this.kneeDirection.dot(this.direction)).normalize(),this.kneeDirection.multiplyScalar(s).addScaledVector(this.direction,o),this.rotation.setFromUnitVectors(n.thighAxis,this.delta.copy(this.kneeDirection).normalize()).multiply(n.thighRest),this.orient(n.thigh),this.delta.copy(this.direction).multiplyScalar(a).sub(this.kneeDirection).normalize(),this.rotation.setFromUnitVectors(n.shinAxis,this.delta).multiply(n.shinRest),this.orient(n.shin),this.rotation.setFromAxisAngle(Ke,r.yaw).multiply(n.footRest),this.orient(n.foot)}}orient(e){e.parent.getWorldQuaternion(this.parentRotation).invert(),e.quaternion.copy(this.parentRotation).multiply(this.modelRotation).multiply(this.rotation)}},Je={tyler:[`Tyler_Sing`,`Tyler_Moody`,`Tyler_Hype`,`Tyler_Walk`,`Tyler_Build`],josh:[`Josh_Drum`,`Josh_Slam`,`Josh_Fill`]},Ye=class e{role;mixer;actions=new Map;blocking=new Ge;feet;static attach(t,n,r){let i=!1;n.scene.traverse(e=>{e.isSkinnedMesh&&(i=!0)});let a=Je[r].map(e=>n.animations.find(t=>t.name===e));if(!i||!a.every(e=>e&&e.duration>0))return null;let o=new e(n.scene,r,a);for(let e of t.children)e.visible=!1;return t.add(n.scene),o.update(0,-1,-1),o}constructor(e,t,n){this.role=t,this.mixer=new he(e),this.feet=t===`tyler`?qe.find(e):null,this.blocking.sample(-1,0,1);for(let e of n){let t=this.mixer.clipAction(e).play();t.paused=!0,this.actions.set(e.name,t)}}sample(e,t,n){let r=this.actions.get(e);r.time=r.getClip().duration*t,r.setEffectiveWeight(n)}update(e,t,n){let r=x.euclideanModulo(e,2)/2,i=x.smoothstep;if(this.role===`josh`){let a=.45,o=16/26,s=n<a?x.clamp(n/a,0,1)*o:o+x.clamp((n-a)/.22000000000000003,0,1)*.3846153846153846,c=i(n,0,.1)*(1-i(n,.53,.67)),l=i(t,82.4,83.44)*(i(x.euclideanModulo(e,8),5.75,6.35)*(1-i(x.euclideanModulo(e,8),7.5,8)))*(1-c);this.sample(`Josh_Drum`,r,1-c-l),this.sample(`Josh_Fill`,r,l),this.sample(`Josh_Slam`,s,c)}else{let e=i(t,79.6,80.4)*(1-i(t,83.2,83.7)),n=this.blocking.walkWeight*(1-e),a=1-e-n,o=a*Math.max(i(t,53.2,53.65)*(1-i(t,60.57,60.97)),i(t,68.3,68.65)*(1-i(t,79.6,80.05))),s=(a-o)*Math.max(i(t,60.57,60.97)*(1-i(t,68.3,68.5)),i(t,83.2,83.7));this.sample(`Tyler_Moody`,r,o),this.sample(`Tyler_Hype`,r,s),this.sample(`Tyler_Build`,r,e),this.sample(`Tyler_Walk`,this.blocking.walkPhase,n),this.sample(`Tyler_Sing`,r,Math.max(0,a-o-s))}this.mixer.update(0),this.feet?.pose(this.blocking)}},R=2108472,z=5466483,B=13469757,V=857379,H=8934450,U=16756761,Xe=5825261,Ze=9907481,W=15121527;function Qe(e,t,n,r){let i=new fe().copy(new re);i.setAttribute(`lamp`,new y(new Float32Array(n.flat()),4)),i.instanceCount=n.length;let a=new C(i,new w({uniforms:{...t,dye:{value:new le(r)}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
      }`}));return a.frustumCulled=!1,e.add(a),a}function $e(e,t){e.box(0,-5.27,t,10.8,1.66,6.8,V);for(let n of[-1,1]){e.box(n*5.63,-5.38,t,.74,.72,6.76,R);for(let r of[-1,1]){let i=t+r*1.95;e.cylinder(n*4.6,-5.67,i,1.33,1.46,R,0,0,O/2,12),e.cylinder(n*5.91,-5.5,i,.78,.62,H,0,0,O/2,12),e.cylinder(n*6.28,-5.5,i,.46,.17,V,0,0,O/2,8),e.cylinder(n*6.42,-5.5,i,.21,.17,B,0,0,O/2,8)}}}function et(e){let t=new j;t.box(0,-4,0,13.2,1.36,29.8,V),t.box(0,-2.16,0,13.5,3.8,29.3,R),t.box(0,.17,0,12.55,1.22,29.4,z),t.box(0,.88,0,10.7,.45,29.4,R);for(let e of[-1,1]){$e(t,e*9.78),t.box(e*6.77,-2.85,0,.2,.3,29.5,B),t.box(e*6.85,-3.22,0,.18,.082,29.5,U,1),t.box(e*6.34,.33,0,.57,.86,29.4,H,0,0,0,e*.74),t.box(0,-2,e*14.77,9.21,4.91,.37,V),t.box(0,-3,e*15.3,3.6,.81,2.1,z);for(let n=0;n<11;n++){let r=2.49*(n-5);t.box(e*6.77,-1.34,r,.15,1.96,2.23,V),t.box(e*6.87,-1.34,r,.08,1.42,1.93,n%4==0?H:W,n%4==0?.08:.82),t.box(e*6.95,-1.33,r,.08,1.53,.1,R)}}for(let e of[-8,0,8]){t.box(0,1.35,e,7,.6,5.1,z);for(let n=-3;n<=3;n++)t.box(0,1.64,e+.54*n,6.8,.14,.27,V)}return new C(t.geometry(),e)}function tt(e,t,n){let r=new S,i=new j,a=n?Ze:R;i.box(0,-3.83,0,14.4,1.26,36.8,V),i.box(0,-2.91,0,14.14,.79,35.6,a);for(let e of[-12,0,12])$e(i,e);i.cylinder(0,.58,-2,4.38,26.8,a,0,O/2,0,28);for(let e=-3;e<=3;e++){let t=3.78*e-2;i.cylinder(0,.58,t,4.53,.52,V,0,O/2,0,28),i.cylinder(0,.58,t,4.59,.17,B,0,O/2,0,28)}i.cylinder(0,.58,-15.99,3.14,1.85,H,0,O/2,0,28,1.42),i.cylinder(0,.58,-16.91,2.88,.18,V,0,O/2,0,28),i.hoop(0,.58,-17.05,2.53,.115,U,1.35),i.cylinder(0,.58,-17.15,1.33,.58,B,0,O/2),i.cylinder(0,.58,-17.5,1.12,.19,16773048,2,O/2),i.box(0,-2.83,-18,14.6,.4,1.72,H);for(let e=-9;e<=9;e++)i.bar([e*.74,-2.7,-18.48],[e*.69,-6.5,-22+Math.abs(e)*.27],.38,.46,e%2?z:B);i.box(0,.29,13.23,11.44,6.84,7.56,a),i.box(0,3.68,13.23,12.53,.38,8.35,B),i.box(0,4.08,13.23,11.4,.56,7.94,R),i.box(0,.3,17.1,4.81,5.48,.67,V);for(let e=-4;e<=4;e++)i.box(0,.43+e*.49,17.47,3.82,.22,.11,U,.76);for(let e of[-1,1]){i.box(e*4.03,1.55,17.1,2.55,2.04,.21,V),i.box(e*4.03,1.55,17.26,2.32,1.78,.13,U,.7);for(let t=0;t<5;t++)i.box(e*4.03,.86+t*.36,17.36,2.3,.089,.12,R);i.box(e*5.75,1.55,13.34,.2,1.84,5.76,W,.64);for(let t=0;t<5;t++)i.box(e*5.88,1.56,11.1+t*1.05,.17,1.97,.18,H);i.box(e*7.04,-3.25,0,.41,.13,35.3,U,1.5),i.box(e*7.13,-2.76,0,.27,.39,35.3,B);for(let t=0;t<3;t++)i.cylinder(e*(5.2+t*.68),-1.6+t*.53,-2,.42,26.41,t===1?H:z,0,O/2,0,10),i.cylinder(e*(5.2+t*.68),-1.6+t*.53,-15.35,.37,.31,U,1.2,O/2,0,10);for(let t of[-10.7,-3.5,4.2])i.box(e*5.24,-.4,t,3.1,3.66,.47,a),i.box(e*6.85,-.44,t,.18,3.66,.52,B),i.box(e*6.99,-.4,t,.18,1.82,.28,Xe,1.23);i.cylinder(e*3.23,3.66,-7,1.15,4.36,V,0,0,0,16,.85),i.cylinder(e*3.23,5.84,-7,1.18,1.38,H,0,0,0,16,1.38),i.cylinder(e*3.23,6.61,-7,1.71,.32,R),i.cylinder(e*3.23,6.8,-7,1.46,.06,U,1.78);for(let t=0;t<6;t++)i.box(e*2.15,4.36,t*1.18,1.5,.37,.82,B,0,0,0,-e*.55)}return i.make(r,e),Qe(r,t,[[0,.54,-17.95,19],[3.23,7,-7,7],[-3.23,7,-7,7],[0,.27,17.65,7]],16751143),r}function nt(e,t,n){let r=new j,i=[];r.box(0,-2.46,0,14.65,4.76,31.72,R),r.box(0,-.52,0,16,.78,31.88,V),r.box(0,-.07,0,15.95,.11,31.91,V);for(let e=-4;e<=4;e++)for(let t=-2;t<=2;t++){let n=t*2.76,i=e*3.54;r.box(n,-.069,i,2.724,.138,3.5,(e+t)%2?3228756:2767174);for(let e of[-1,1])for(let t of[-1,1])r.box(n+e*1.26,.005,i+t*1.62,.061,.018,.061,z)}for(let e of[-1,1]){$e(r,e*10.95),r.box(0,-3,e*16.36,3.83,1.46,2.57,z),r.box(e*7.45,-.032,0,1.05,.1,31.9,H),r.box(e*7.42,.022,0,.93,.05,31.9,R),r.box(e*6.93,.031,0,.088,.04,31.9,U,.87),r.box(e*6.64,.015,0,.075,.025,31.9,B),r.box(e*7.91,-.76,0,.21,.29,31.9,U,.79),r.box(e*7.42,-3.27,0,.14,.29,31.9,H);for(let t=0;t<13;t++){let n=(t-6)*2.56;r.box(e*7.67,.43,n,.15,1.22,.19,R),r.box(e*7.67,.91,n,.23,.21,.27,B),r.box(e*7.4,-2.01,n,.44,2.48,.33,z),r.box(e*7.35,-1.96,n+1.24,.14,1.23,1.9,V),r.box(e*7.5,-1.91,n+1.24,.13,.83,1.63,t%4?W:H,t%4?.68:.17),t%2==0&&(r.box(e*7.7,1.18,n,.14,.37,.14,U,1.62),i.push([e*7.7,1.25,n,2.56])),t%2==1&&(r.box(e*5.99,.013,n,.66,.028,.25,W,0,0,.52*e),r.box(e*5.99,.013,n+.45,.66,.028,.25,W,0,0,.52*e))}for(let t of[.46,.91])r.box(e*7.67,t,0,.096,.092,30.94,t>.7?B:z);for(let t=0;t<2;t++){let n=-10.64-t*2.77;r.box(e*6.57,1.01,n,1.52,2.02,2.46,R),r.box(e*6.59,2.09,n,1.75,.28,2.71,H),r.bar([e*6.42,2,n],[e*(8.1+t*1.2),5.4+t*2.12,n-2.8],1.04,1.13,V),r.bar([e*6.42,2,n+.62],[e*(8.1+t*1.2),5.4+t*2.12,n-2.18],.65,.18,B),r.bar([e*6.42,2,n+.76],[e*(8.1+t*1.2),5.4+t*2.12,n-2.04],.235,.11,U,1.7),i.push([e*(8.1+t*1.2),5.4+t*2.12,n-2.04,4.24])}for(let t of[.6,1.54])r.cylinder(e*6.55,t,-9.38,.45,.18,V,0,O/2),r.hoop(e*6.55,t,-9.26,.39,.039,H,0,0,0,18);for(let t of[-14.45,14.45])r.box(e*4.2,.18,t,4.93,.36,.83,z),r.box(e*4.2,.32,t+.41,4.74,.073,.06,U,1);for(let t=0;t<5;t++)r.box(e*4.91,.015,5.4+t*.71,.79,.023,.24,B,0,0,e*.62);r.box(e*4.91,.015,10.18,.79,.032,2.5,H)}r.cylinder(0,.012,4.6,3.96,.013,R,0,0,0,64);for(let e of[2.78,3.04,3.58,3.84])r.hoop(0,.018,4.6,e,.022,e===3.58?U:B,e===3.58?.88:0,O/2,0,80);for(let e=0;e<48;e++){let t=e/48*k;r.box(Math.sin(t)*3.29,.032,4.6+Math.cos(t)*3.29,.061,.017,e%3?.18:.38,B,0,0,t)}for(let e of[-1.46,-.91,.92,1.47])r.box(e,.029,4.6,.26,.018,2.6,U,.47,0,e>0?-.39:0);r.box(0,.029,4.6,.85,.017,.26,U,.43),r.cylinder(2.44,.24,-8,2.8,.48,V,0,0,0,44),r.cylinder(2.44,.495,-8,2.66,.058,R,0,0,0,44),r.hoop(2.44,.31,-8,2.79,.037,U,1.4,O/2),r.make(e,t),Qe(e,n,i,16751638)}function rt(e,t,n){let r=new j,i=(e,t,n,i,a,o=0)=>{r.cylinder(e,t,n,i,a,Ze,0,o);for(let s of[-1,1]){let c=s*a*.5;r.cylinder(e,t+c*Math.cos(o),n+c*Math.sin(o),i+.004,.014,z,0,o),r.cylinder(e,t+(c+s*.01)*Math.cos(o),n+(c+s*.01)*Math.sin(o),i*.92,.012,o>1?V:W,0,o)}};i(0,.3,.55,.3,.32,O/2),r.hoop(0,.3,.73,.302,.011,U,.78),r.hoop(0,.3,.74,.208,.009,W,.64);for(let e of[-.114,-.069,.069,.114])r.box(e,.3,.741,.017,.19,.011,W,.52,0,0,e>0?-.41:0);r.box(0,.3,.741,.065,.017,.011,W,.5),i(.32,.6,.38,.17,.12,.25),i(-.14,.82,.52,.13,.13,.5),i(.16,.82,.52,.14,.13,.5),i(-.42,.42,.3,.19,.3);for(let[e,t,n,i]of[[-.55,1.18,.42,.26],[.6,1.1,.3,.26],[.42,.78,.1,.18]]){r.cylinder(e,t*.5,n,.014,t,z),r.cylinder(e,t,n,i,.038,B,0,0,0,18,.17),r.cylinder(e,t+.04,n,.028,.063,V);for(let t=0;t<3;t++)r.bar([e,.32,n],[e+.19*Math.sin(t/3*k),0,n+.19*Math.cos(t/3*k)],.012,.013,z)}let a=r.make(e,t);a.position.set(2.44,.525,-8),a.scale.setScalar(n)}function it(e){let t=new C(new re(1,1).rotateX(-O/2),new w({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v;
      void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;
      void main(){gl_FragColor=vec4(.008,.003,.006,.79*(1.-smoothstep(.0,.49,length(v))));}`}));return e.add(t),t}function at(t,n,r){let a=new g(16769472,8414080,1.65),o=new be(16771265,2.38),s=new be(16748070,4.46);o.position.set(-6,7,10),s.position.set(5,3,-8),t.add(a,o,s);let c=new ge().setMeshoptDecoder(ue),l=new S,u=new S;t.add(l,u),l.scale.setScalar(2.47),u.scale.setScalar(2.19),l.position.set(-1.61,.02,-5.45),u.position.set(2.44,.53,-8),rt(t,r,u.scale.x);let d=it(t),f=it(t),p=it(t);d.scale.set(3.79,1,1.99),f.scale.set(5.2,1,4.33),p.scale.set(1.7,1,9.25),p.rotation.y=-.32,f.position.set(2.44,.548,-7.77);let m=[],h=Promise.all([`tyler`,`josh`].map(async(t,n)=>{let r=await c.loadAsync(e+`models/encore-`+t+`.glb`);i(r.scene,n===1);let a=Ye.attach(n===0?l:u,r,t);if(!a)throw Error(`Missing Encore clips for `+t);m[n]=a})),_=new le(16721937),ee=new le(16738280);return{ready:h,tyler:l,josh:u,update:(e,t)=>{let r=m[0];r&&(r.blocking.sample(e,t,l.scale.x),l.position.set(-1.61+r.blocking.root.x,.02,-5.45+r.blocking.root.z),l.rotation.y=r.blocking.yaw,r.update(t,e,-1));let i=e-(e>=82.99?82.99:60.32);m[1]?.update(t,e,i>=0&&i<.7?i:-1),d.position.set(l.position.x,.052,l.position.z),p.position.set(l.position.x-1,.048,l.position.z+3.26);let c=n.red.value,u=n.pink.value;o.color.setHex(16772046).lerp(_,.57*c).lerp(ee,.7*u),a.color.setHex(16769472).lerp(_,.6*c),s.color.setHex(16752686).lerp(_,c).lerp(ee,u),s.intensity=4.46+n.drive.value*2.7,o.intensity=2.53+n.drive.value*.56}}}function ot(e,t){let n=new T,r=Ce(8763);n.setAttribute(`position`,new m(Array.from({length:5400},()=>r()),3));let i=new b(n,new w({uniforms:t,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
      }`}));return i.frustumCulled=!1,e.add(i),i}function st(e,t,n){nt(e,n,t);let r=ot(e,t),i=tt(n,t,!1);i.position.z=-35,e.add(i);let a=et(n),o=Array.from({length:5},(t,n)=>{let r=a.clone();return r.position.z=31.5+n*30.7,e.add(r),r}),s=new S;s.add(tt(n,t,!0));for(let e=0;e<7;e++){let t=a.clone();t.position.z=33.5+e*30.7,s.add(t)}return e.add(s),(e,t)=>{r.geometry.setDrawRange(0,t?840:1800);let n=e>34&&e<73,a=n?(e-44.3)*83:e<34?(21.5-e)*22:(84-e)*47;s.rotation.y=n?O:0,s.position.set(-21,0,a),s.visible=a>-470&&a<470&&e<93;let c=A(e,95.3,100.95);i.rotation.x=-c*1.14,i.rotation.z=c*.38,i.position.set(6*c,-c*51,-35-22*c),o.forEach((t,n)=>{let r=A(e,96.35+n*.21,101.2);t.rotation.x=r*(.43+.06*n),t.rotation.z=-r*(.36+.2*n),t.position.set(-r*(3+n*8),r*(15+10*n),31.5+n*30.7+r*62)})}}var ct=3163217,G=1187885,lt=4678503,ut=1916237,dt=15049546,K=12085555,ft=16751114,pt=16771996,mt=4587498;function q(e,t,n,r,i,a=0){let o=[],s=[];for(let e=0;e<=t;e++)for(let i=0;i<=n;i++){o.push(...r(e/t,i/n));let a=e*(n+1)+i;e<t&&i<n&&s.push(a,a+1,a+n+2,a,a+n+2,a+n+1)}let c=new T;c.setAttribute(`position`,new m(o,3)),c.setIndex(s),c.computeVertexNormals(),e.add(c,0,0,0,1,1,1,i,a,[0,0,0]),c.dispose()}function ht(e){let t=new j,n=Ne(e,!0);n.side=2,n.fragmentShader=n.fragmentShader.replace(`normalize(vN), eye`,`normalize(vN)*(gl_FrontFacing?1.:-1.), eye`);let r=[[31,1.3,1.15,-.3],[29,5.9,2.52,.07],[25,8.52,4.27,.61],[20,10.43,6.17,.82],[14,11.31,7.44,.68],[8,11.5,8.19,.47],[1,11.14,8.6,.38],[-6,10.26,8.11,.47],[-12,9.21,6.93,.36],[-18,7.7,5.84,.29],[-24,5.93,4.49,.21],[-30,4.33,3.54,.18],[-36,2.79,2.48,.21],[-42,2.15,1.71,.16],[-47,1.95,1.48,.07],[-52,.41,.32,0]];function i(e,t,n,i=1){let a=r[e],o=r[e+1],s=x.lerp(a[0],o[0],t),c=x.lerp(a[1],o[1],t),l=x.lerp(a[2],o[2],t),u=x.lerp(a[3],o[3],t);return[i*c*Math.cos(n),u+i*l*Math.sin(n),s]}for(let e=0;e<r.length-1;e++){q(t,2,24,(t,n)=>i(e,t,k*n),e%2?ut:G);for(let n=0;n<4;n++){let r=[ct,ut,lt,G][(n+e%2)%4];q(t,3,7,(t,r)=>i(e,t*.89+.04,O*.5*(n+.023+.956*r),1.035+.026*Math.sin(t*O)),r)}if(q(t,1,28,(t,n)=>i(e,t*.078,n*k,1.044),e%3==0?dt:K),e>2&&q(t,1,24,(t,n)=>i(e,.89+t*.036,n*k,1.052),e%2?ft:mt,.93),e>2&&e<11){let[n,,i,a]=r[e];t.bar([0,i+a,n],[0,i+a+.47+(e-3)*.51,n-4.1],.79,.74,K),t.bar([0,i+a+.4,n],[0,i+a+.87+(e-3)*.51,n-4.1],.23,.29,ft,.78)}}t.ball(0,-2.61,18.3,9.64,4.04,12.87,G),t.ball(0,-3.65,18.61,9.58,3.67,12.19,ct),t.ball(0,-1.23,21.64,9.7,1.85,10.34,K),t.ball(0,-1.02,22.64,9.6,1.4,9.46,G),t.ball(0,-.17,25.15,8.41,1.22,7.27,K),t.ball(0,.27,25.51,8.35,1.28,7.06,ut);for(let e=-16;e<=16;e++){let n=e/16*1.41,r=Math.sin(n)*9.87,i=19.98+Math.cos(n)*11.74;t.bar([r,-1.65,i],[r*.93,-4.47,i-.93],.31,.41,e%4==0?dt:gt(e)),t.bar([r*.998,-1.57,i+.19],[r*.958,-3.18,i-.27],.134,.14,ft,1.55)}for(let e of[-1,1]){t.ball(e*9.63,1.12,19.5,2.66,3.62,4.81,G),t.ball(e*10.82,1.34,19.6,1.96,2.99,3.19,K),t.cylinder(e*12.23,1.34,19.6,2.58,1.25,G,0,0,O/2,24),t.cylinder(e*12.91,1.34,19.6,2.17,.33,ft,1.8,0,O/2,24),t.cylinder(e*13.19,1.34,19.6,1.37,.38,G,0,0,O/2,24),t.hoop(e*13.38,1.34,19.6,.88,.13,mt,1.85,0,O/2,24),t.ball(e*13.38,1.34,19.6,.45,.67,.67,pt,2.7);for(let n=0;n<12;n++){let r=n/12*k;t.box(e*12.94,1.34+2.42*Math.cos(r),19.6+2.42*Math.sin(r),.31,.59,.22,dt,0,r)}for(let n=0;n<6;n++){let r=13-n*1.63;t.bar([e*11.05,4.69,r],[e*11.86,-1.5,r-2.3],.65,.91,K),t.bar([e*11.41,4.08,r],[e*12.2,-1.16,r-1.91],.32,.37,mt,1.38)}for(let n=0;n<4;n++){let r=n/3;q(t,16,1,(t,n)=>[e*(6.52+9.3*Math.sin(O*t)+r*3.86+t*5.9),-2.57-(4+r*5)*Math.sin(t*O*.82)+n*(.58-.36*t),27-49*t],n%2?ft:K,n%2?1.2:0)}function n(t,n,r=0){return[e*(7.56+37*t),-2.9-5.91*Math.sin(O*t)+t*5+Math.sin(O*n)*(1-t)*2.65+r,9.91-34.7*t*t-4*t-(19.4-18.7*t)*n]}for(let e=0;e<8;e++)q(t,4,7,(t,r)=>n((e+t)/8,r),e%2?ut:ct),q(t,1,7,(t,r)=>n((e+t*.11)/8,r,.18),e%2?dt:K);q(t,22,1,(e,t)=>n(e,.016+t*.061,.16),dt),q(t,22,1,(e,t)=>n(e,.119+t*.032,.16),mt,1.64),q(t,22,1,(e,t)=>n(e,.85+t*.05,.16),ft,1.3);let r=(t,n,r=0)=>[e*(1+18.6*t),.35+6*t*t+n*2.7+r,-42.1-9.83*t-(1.26+11*(1-t))*n-7.33*Math.sin(O*t)*n];q(t,12,5,(e,t)=>r(e,t),ut),q(t,12,1,(e,t)=>r(e,.075*t,.06),dt),q(t,12,1,(e,t)=>r(e,.88+.05*t,.1),ft,1.71),t.cylinder(e*5.31,-5.75,-.86,2.07,15.2,G,0,O/2);for(let n=-2;n<=2;n++)t.cylinder(e*5.31,-5.75,-1+n*2.62,2.21,.53,K,0,O/2);t.cylinder(e*5.31,-5.75,-8.6,1.67,.43,mt,2.43,O/2)}let a=new S,o=t.make(a,n);return o.frustumCulled=!1,Qe(a,e,[[13.83,1.43,19.61,15],[-13.83,1.43,19.61,15]],5636078),Qe(a,e,[[0,-2,32,14],[7.3,-2,28,12],[-7.3,-2,28,12]],16748563),a}function gt(e){return e%2==0?7360568:5583649}function _t(e,t){let n=ht(t),r=n.clone(),i=n.clone();e.add(n,r,i);let a=[[0,109,45,-178,-.74,.01,-.19],[7,79,31,-87,-.59,.08,-.28],[12,47,24,-48,-.32,.03,-.21],[16,28,27,-29,-.57,.14,.12],[19,-6,32,4,-.79,.07,.29],[23,-64,51,78,-.91,-.22,.47],[31,-160,45,165,-.69,-.21,.31],[38,-169,32,195,-.44,-.21,.26],[46,-163,29,148,-1.58,-.16,-.05],[54,-115,34,41,-2.97,-.11,-.18],[60,-74,18,-16,-3.28,-.16,-.21],[65,-57,20,-68,-3.53,-.01,-.36],[69,-49,39,-118,-3.98,.16,-.51],[73,4,48,-137,-4.95,.36,-.43],[77,51,35,-89,-5.98,.34,-.14],[81,39,23,-49,-6.49,.11,.14],[85,-5,37,11,-7.21,-.51,.64],[90,-113,75,54,-8.12,-.36,.1],[101,-285,68,31,-8.5,-.05,0]],o=[[0,-198,77,-351,.51,.04,-.23],[22,-166,17,-267,.46,.15,-.31],[28,-106,13,-157,.53,-.11,-.47],[34,-79,1,-89,.48,-.23,-.52],[39,-61,18,-49,.32,-.4,-.4],[43,-58,33,-7,-.02,-.25,-.27],[47,-56,31,52,-.17,.06,-.2],[51,-88,15,134,-.46,.21,.23],[58,-151,37,173,-.85,.03,.24],[66,-134,71,148,-2.69,-.16,.22],[73,-75,34,26,-3.26,.39,-.07],[78,-51,21,-24,-3.49,.21,-.13],[83,-46,25,-81,-3.74,-.08,-.43],[89,3,30,-136,-4.69,-.14,-.38],[95,130,38,-139,-4.43,-.19,-.61],[101,250,101,-159,-3.55,-.25,-.31]];function s(e,t,n){let r=0;for(;r<t.length-2&&n>t[r+1][0];)r++;let i=t[Math.max(0,r-1)],a=t[r],o=t[r+1],s=t[Math.min(t.length-1,r+2)],c=x.clamp((n-a[0])/(o[0]-a[0]),0,1);function l(e){return a[e]+.5*c*(o[e]-i[e]+c*(2*i[e]-5*a[e]+4*o[e]-s[e]+c*(-i[e]+3*a[e]-3*o[e]+s[e])))}e.position.set(l(1),l(2)+Math.sin(n*.72)*1.46,l(3)),e.rotation.set(l(5),l(4),l(6),`YXZ`)}return r.scale.setScalar(1.34),i.scale.setScalar(.52),(e,t)=>{s(n,a,e),s(r,o,e),s(i,o,e-1.14),i.position.x-=42,i.position.y+=24,i.position.z-=32,n.position.y+=13*A(e,8,15)*(1-A(e,19,24));let c=A(e,39,50)*(1-A(e,59,64));n.position.y+=c*206+23*A(e,56,60)*(1-A(e,67,71)),n.position.y+=32*A(e,73,79)*(1-A(e,87,92));let l=A(e,42,51)*(1-A(e,60,69));r.position.y+=l*248+21*A(e,29,36)*(1-A(e,45,48)),r.position.x-=49*A(e,26,34)*(1-A(e,43,50)),r.position.y+=56*A(e,68,76)*(1-A(e,92,98)),i.position.y+=l*248+43*A(e,70,78),n.visible=(e<32||e>49)&&e<94,r.visible=e<95,i.visible=!t&&e<91,n.scale.setScalar(1+.22*A(e,50,68))}}var J=1053470,Y=4276555,X=8803144,Z=16717345,vt=7410465,yt=16767513,bt=16742668,{sin:Q,cos:$}=Math;function xt(e,t,n){let r=[[-167,116,132],[167,116,132],[-107,143,45],[107,143,45],[-193,174,-74],[193,174,-74],[-76,168,-99],[76,168,-99],[0,216,-159]],i=new j,a=-133;i.cylinder(0,a/2,0,18,133,Y,0,0,0,32,.87);for(let e=0;e<24;e++){let t=k*e/24;i.bar([15.8*Q(t),0,15.8*$(t)],[18.6*Q(t),a,18.6*$(t)],1.26,1.3,J),i.box(16.6*Q(t),-8,16.6*$(t),1.23,13,1.12,e%3?J:vt,0,0,t),i.box(17.2*Q(t),-5,17.2*$(t),.63,6.65,.23,Z,1.8,0,t),e%3==0&&(i.box(16.4*Q(t),-36,16.4*$(t),2.5,31,1,J,0,0,t),i.box(17*Q(t),-34,17*$(t),.31,26,.36,Z,.84,0,t))}for(let[e,t,n,r,a]of[[-110,18.8,4,J,0],[-86,18.7,1,X,0],[-61,18.4,1.3,J,0],[-56,18.1,2.1,J,0],[-54,18,.48,Z,1],[-19,18.3,3.8,J,0],[-16,18.4,.74,Z,2],[-14,18.5,2,X,0],[-1,17.8,3,J,0],[1,18.1,1.25,Z,2.1],[2,17.9,1,J,0],[3,14,2,Y,0],[4.3,11.6,.6,Z,1.3],[6,9,3,J,0],[8,6,1,X,0],[18,.42,21,J,0],[29,.6,1.6,Z,2.4]])i.cylinder(0,e,0,t,n,r,a,0,0,32);let o=i.repeat(e,n,r.length,(e,t)=>{let[n,i,a]=r[t];e.position.set(n,i,a),e.scale.y=(i-(t===8?39:-52))/133});o.name=`DEMA · IX`;let s=[];for(let[e,[t,n,i]]of r.entries()){let r=n-(n-(e===8?39:-52))*5/133;s.push([t,r,i+18,51],[t,n+29*(n-(e===8?39:-52))/133,i,18])}Qe(e,t,s,Z);let c=new w({transparent:!0,blending:2,side:2,depthWrite:!1,uniforms:t,vertexShader:`varying vec2 v;varying float fog;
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
   }`}),l=new f(new ie(1.43,18,1,18,1,!0),c,9);l.frustumCulled=!1,e.add(l);let u=new v,d=new D(0,1,0),p=new D,m=s.filter((e,t)=>!(t%2)).map(([e,t,n])=>new D(e,t,n));return e=>{for(let[t,n]of m.entries()){let r=e*1.52+t*.85;p.set(47*Q(r),-18,160+145*$(r*.73)),u.position.lerpVectors(n,p,.5),u.scale.y=p.distanceTo(n),u.quaternion.setFromUnitVectors(d,p.subVectors(n,p).normalize()),u.updateMatrix(),l.setMatrixAt(t,u.matrix)}l.instanceMatrix.needsUpdate=!0}}function St(e,t,n){let r=Ce(4114),i=new j;for(let e of[-1,1]){for(let t=0;t<13;t++){let n=e*(56+t*16),a=29+3*$(t*.53);i.box(n,-14,-13,15.95,84,20,Y),i.box(n,a-1,-3,15.98,2.45,3,J),i.box(n,a-3,-2,15.98,.37,.62,Z,1),i.box(n,6,-3,2,55,3,J),i.box(n,11,-1,1.2,33,.52,vt);for(let t=0;t<6;t++)i.box(n+e*4,2+4*t,-2.91,3,.77,.46,r()>.4?Z:J,.82)}i.box(e*49,24,-45,10,37,103,J),i.box(e*49,41,-45,9,4,108,Y);for(let t=0;t<9;t++)i.box(e*49,18+t*2.7,6.64,6,.47,.68,Z,1);i.box(e*40,1,-158,14,62,38,Y);for(let t=0;t<5;t++)i.bar([e*(49+12*t),30,0],[e*76,116-t*5,-99],.8,.8,J),i.bar([e*(172+12*t),31,1],[e*167,89-t*3,132],.71,.71,J)}i.box(0,34,-158,96,10,55,J),i.box(0,41,-158,85,5,50,Y),i.cylinder(0,45,-8,14,15,J,0,O/2,0,48),i.box(0,36,-11,91,9,17,Y);for(let e of[12,14,16])i.hoop(0,45,1,e,e===14?.92:.43,e===14?X:Z,e===14?0:1.75);i.cylinder(0,45,1,12,.54,J,0,O/2,0,48);for(let e=0;e<9;e++){let t=k*e/9;i.box(10.2*Q(t),45+10.2*$(t),1.61,.91,2.2,.53,Z,1.97,0,0,-t)}for(let[e,t]of[[-5,0],[1,6],[1,-6]])i.bar([e-t*.5,39.6,2],[e+t*.5,50.4,2],1.45,.64,Z,2.36);for(let e=-3;e<=3;e++)i.box(e*4.4,61.7,-8,.37,11-2*Math.abs(e),.37,J);i.make(e,t),Qe(e,n,[[0,45,3,68],[-38,49,2,23],[38,49,2,23]],Z);let a=[-1,1].map(n=>{let r=new j;r.box(11*n,5,-4,22,29,2.37,J);for(let e=0;e<7;e++)r.box(11*n,-6+4*e,-2.65,21.8,3.5,.4,Y),r.box(11*n,-4.26+4*e,-2.16,21.8,.21,.6,Z,.84);r.box(.61*n,5,-2,1.12,28,1.22,X),r.box(.21*n,5,-1.28,.34,28,.24,Z,2);for(let e=0;e<3;e++){let t=(4+e*3.4)*n;for(let e of[-1,1])r.bar([t+3*n,5,-1],[t,5+e*6,-1],1.21,.39,Z,2.37)}return r.make(e,t)});return e=>{let t=A(e,49.34,52.13);a[0].position.x=-23*t,a[1].position.x=23*t}}function Ct(e,t){let n=new re(1,1,44,5),r=new w({uniforms:t,side:2,vertexShader:`uniform float clk,drive; varying vec2 v;varying float shade;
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
   }`}),i=new f(n,r,4),a=new p;for(let e=0;e<4;e++){let t=e%2,n=e>1?1:-1;i.setMatrixAt(e,a.makeTranslation(n*(8.1+t*1.2),5.4+t*2.12,-13.21-t*2.77))}return i.frustumCulled=!1,e.add(i),e=>{i.visible=e>60.96}}function wt(e,t,n){let r=new S;e.add(r);let i=Ce(98),a=new j,o=[],s=[];for(let e of[-1,1])for(let t=0;t<26;t++){let n=(e<0?-42:24)+e*(3+2.7*Q(t*.88)),r=-t*47+(e===1?10:-12),a=4+3*Q(t*.83)+i()*3;o.push([n,a,r]),s.push([n,a+2,r,19],[n,a+2,r,7])}a.cylinder(0,-29,0,4.2,58,J,0,0,0,9,.53),a.cylinder(0,-4,0,2.4,1.2,X),a.cylinder(0,-3,0,2.48,.61,yt,1.4),a.cylinder(0,-.7,0,2.72,1.41,Y),a.cylinder(0,.39,0,2.72,.8,X,0,0,0,16,1.2),a.cylinder(0,.83,0,2.76,.29,bt,1.38);for(let e of[-2,2])a.cylinder(e,5.7,0,.13,11.4,J),a.cylinder(e,11.2,0,.22,.52,yt,2);a.box(0,11,0,5,.21,.23,X);let c=(e,t)=>e.position.set(...o[t]);a.repeat(r,t,o.length,c),Qe(r,n,s,bt);let l=new f(new re(1,1,6,26),new w({uniforms:n,side:2,vertexShader:`varying vec2 v;varying float fog;uniform float clk;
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
   }`}),o.length),u=new v;o.forEach((e,t)=>{c(u,t),u.updateMatrix(),l.setMatrixAt(t,u.matrix)}),r.add(l);let d=new f(new h(1,0),new ee({color:16760360}),o.length*7);d.frustumCulled=!1,r.add(d);let p=new T,g=[];for(let e=0;e<860;e++)g.push(i(),i(),i());p.setAttribute(`position`,new m(g,3));let _=new b(p,new w({uniforms:n,transparent:!0,blending:2,depthWrite:!1,vertexShader:`uniform float clk;varying float fade;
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
   }`}));return _.frustumCulled=!1,e.add(_),e=>{if(r.position.z=L(e-62.2),r.visible=e>54&&e<98,_.visible=e>60.5&&e<93,r.visible){for(let t=0;t<d.count;t++){let[n,r,i]=o[Math.floor(t/7)],a=t*2.39,s=(e*1.9+t*.344)%1;u.position.set(n+Q(a)*1.71*(1-s),r+1+2.76*s,i+$(a)*1.6+s*1.31),u.scale.set(.73*(1-s),1.64*(1-s),.79*(1-s)),u.rotation.set(.35,Q(a+e),.2*Q(a)),u.updateMatrix(),d.setMatrixAt(t,u.matrix)}d.instanceMatrix.needsUpdate=!0}}}function Tt(e,t,n){let r=new S;e.add(r);let i=xt(r,t,n),a=St(r,n,t),o=wt(e,n,t),s=Ct(e,t);return e=>{r.position.z=L(e-53.34),r.visible=e>27&&e<72,r.visible&&(i(e),a(e)),o(e),s(e)}}function Et(){let e=new de,t=Ae(),n=Ne(t),r=Pe(e,t,n),i=He(e,t,n),a=Se(e),o=Tt(e,t,n),s=_t(e,t),c=st(e,t,n),l=at(e,t,n),{sin:u,cos:d}=Math,f=new D,{clamp:p}=x;return{scene:e,ready:l.ready,spawn:(e,t)=>t.set(-.6,.06,8.6),ground(e,t){t.x=p(t.x,-5.32,5.32),t.z=p(t.z,-2.62,13.55),t.y=.055},focus(e,t){t.copy(l.tyler.position).multiplyScalar(.52),t.y=3.45,t.z=-6.5},takeover:e=>e<5.4||e>=12.5&&e<18.5||e>=26&&e<31.6||e>=38.36&&e<44.6||e>=49.34&&e<53.38||e>=60.46&&e<66.4||e>=76.5&&e<83.44||e>94.65,update(e){let n=e.t;t.clk.value=n,t.drive.value=.72*e.kick+.28*e.bass,t.red.value=A(n,51.25,53.42)*(1-A(n,60.35,61.59)),t.night.value=A(n,24,51)*.52+A(n,61,92)*.48+.38*A(n,35,43)*(1-A(n,58,62)),t.siege.value=A(n,35,44)*(1-A(n,52,55)),t.gust.value=.25+A(n,30,44)*.35+A(n,86,98)*.38,t.speed.value=L(n),t.pink.value=A(n,93,102),t.flare.value=.26*e.kick+.5*A(n,59,61)*(1-A(n,61,63)),t.sun.value.set(.31-.0044*n,.165-.00135*n,-1).normalize(),r(L(n),A(n,95,101)),i(n),o(n),a(n),s(n,e.low),c(n,e.low),l.update(n,e.beat)},director(e,t){let n=e.t;f.copy(l.tyler.position),f.y=3.02;let r=(e,n,r,i,a,o,s=55,c=0)=>{t.position.set(e,n,r),t.lookAt(i,a,o),t.rotateZ(c),t.fov=s};if(n<7.2){let e=A(n,0,7.2);r(23-17*e,11-7*e,30-19*e,1,2,-13,62-10*e,-.05*(1-e))}else if(n<12.5)r(-5.3+(n-7.2)*.74,2.1,f.z+8,f.x,2.74,f.z,47);else if(n<20){let e=A(n,12.5,20);r(-9+8*e,3.8,14+4*e,14-19*e,12+12*e,-27+24*e,68,.08*e)}else if(n<26){let e=A(n,20,26);r(-13,6.8+6*e,24-13*e,-8,1,-17,64,-.085)}else if(n<32.3)r(7+4*u(n*.4),5.5,-1,2.4,2.92,-8,47);else if(n<38.36){let e=A(n,32,38.36);r(2-8*e,3.7-e*2.2,f.z+10-2*e,f.x,2.72,f.z,45)}else if(n<44.6){let e=A(n,38.36,44.6);r(12-4*e,4.2+18*e,19+13*e,-13+13*e,13+16*e,-38-36*e,69,.063-.116*e)}else if(n<49.34){let e=A(n,44.6,49.34);r(-6+8*e,1.35,11-7*e,0,3.8,-7,60)}else if(n<53.38){let e=A(n,49.34,53.38);r(6-6*e,14-6*e,17-10*e,0,28-23*e,-89+35*e,64+12*e,.08*(1-e))}else if(n<57){let e=A(n,52.65,57);r(5-10*e,4-e,9,0,2.72,-9,71,-.09+.18*e)}else if(n<60.46)r(5.65,2.9+u(n*1.6),-.5,2.45,3.04,-8,46);else if(n<70.25){let e=A(n,60.46,70.25);r(4+10*e,4+12*e,10+12*e,-17+5*e,9+8*e,-36,65,-.08*e)}else if(n<76.5)r(-5.6+1.1*(n-70.25),1.68,f.z+7.82,f.x,2.88,f.z,47);else if(n<83.44){let e=A(n,76.5,83.44);r(-11+9*e,8-5*e,21-5*e,11-2*e,12+8*e,-39+24*e,65,-.12*e)}else if(n<89){let e=A(n,83.44,89);r(9-4*e,5.3+8*e,-2,-1,3,-5,59,-.13+.18*e)}else if(n<94.65)r(-6+(n-89)*1.5,2.1,8,f.x*.5,2.45,-7,50);else{let e=A(n,94.65,102.7);r(18*(1-e),9+12*u(e*3.14),32-26*e,0,2-8*e,-13-58*e,65+12*e,e*e*1.3)}}}}export{Et as buildConvoy};