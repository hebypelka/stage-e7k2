import{$ as e,A as t,B as n,C as r,F as i,K as a,P as o,R as s,V as c,Y as l,_ as u,d,dt as f,et as p,h as m,it as h,l as g,mt as _,st as v,v as y,x as b,z as x}from"./three-CYMx6biW.js";var S=Math.PI,C=S*2,w=s.smoothstep,T=s.lerp;function E(e){return()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296}var D=new g,O=new v(1,16,10),k=new Map,A=new Map;function j(e,t){let n=k.get(e);return n||(n=t(),k.set(e,n)),n}var M=class{p=[];n=[];c=[];i=[];m=new n;a=new x;q=new e;v=new _;w=new _;e=new b;add(t,n,r,i,a,o,s,c,l,u){let d=u instanceof e?u:this.q.setFromEuler(this.e.set(...u));this.m.compose(this.v.set(n,r,i),d,this.w.set(a,o,s)),this.a.getNormalMatrix(this.m);let f=t.attributes.position,p=t.attributes.normal,h=A.get(c);h||(h=new m(c),A.set(c,h));let g=this.p.length/3;for(let e=0;e<f.count;e++){let t=this.v.fromBufferAttribute(f,e).applyMatrix4(this.m);this.p.push(t.x,t.y,t.z),t.fromBufferAttribute(p,e).applyNormalMatrix(this.a),this.n.push(t.x,t.y,t.z),this.c.push(h.r,h.g,h.b,l)}let _=t.index;if(_)for(let e=0;e<_.count;e++)this.i.push(g+_.getX(e));else for(let e=0;e<f.count;e++)this.i.push(g+e)}box(e,t,n,r,i,a,o,s=0,c=0,l=0,u=0){this.add(D,e,t,n,r,i,a,o,s,[c,l,u])}ball(e,t,n,r,i,a,o,s=0,c=0,l=0,u=0){this.add(O,e,t,n,r,i,a,o,s,[c,l,u])}cylinder(e,t,n,r,i,a,o=0,s=0,c=0,l=16,d=1){let f=j(`c`+l+`:`+d,()=>new u(d,1,1,l));this.add(f,e,t,n,r,i,r,a,o,[s,0,c])}hoop(e,t,n,r,i,a,o=0,s=0,c=0,l=40){let u=j(`t`+l+`:`+Math.round(i/r*1e4),()=>new f(1,i/r,6,l));this.add(u,e,t,n,r,r,r,a,o,[s,c,0])}bar(e,t,n,r,i,a=0){let o=this.v.set(...t).sub(this.w.set(...e)),s=o.length();this.q.setFromUnitVectors(this.w.set(0,1,0),o.normalize()),this.add(D,(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2,n,s,r,i,a,this.q)}geometry(){let e=new d;return e.setAttribute(`position`,new r(this.p,3)),e.setAttribute(`normal`,new r(this.n,3)),e.setAttribute(`tint`,new r(this.c,4)),e.setIndex(this.i),e.computeBoundingSphere(),this.p=[],this.n=[],this.i=[],this.c=[],e}make(e,t){let n=new c(this.geometry(),t);return e.add(n),n}repeat(e,n,r,i){let o=new t(this.geometry(),n,r),s=new a;for(let e=0;e<r;e++)s.position.setScalar(0),s.scale.setScalar(1),s.rotation.set(0,0,0),i(s,e),s.updateMatrix(),o.setMatrixAt(e,s.matrix);return e.add(o),o}};function N(){let e=new Uint8Array(65536),t=E(21991);for(let n=0;n<e.length;n++)e[n]=t()*256;let n=new y(e,128,128);return n.wrapS=n.wrapT=p,n.generateMipmaps=!0,n.magFilter=o,n.minFilter=i,n.needsUpdate=!0,n}function P(){return{clk:{value:0},drive:{value:0},speed:{value:0},red:{value:0},night:{value:0},flare:{value:0},pink:{value:0},gust:{value:0},siege:{value:0},sun:{value:new _(.325,.167,-1).normalize()},grain:{value:N()}}}var F=`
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
`,I=`
  #include <colorspace_fragment>
`;function L(e,t=!1){return new h({uniforms:e,vertexShader:F+`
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
    }`,fragmentShader:F+`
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
      `+I+`
    }`})}function R(e,t,r){let i=new c(new v(1020,40,22),new h({uniforms:t,side:1,depthWrite:!1,vertexShader:`varying vec3 dir;
      void main(){
        dir=position;
        gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
      }`,fragmentShader:F+`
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
        `+I+`
      }`}));i.renderOrder=-30,i.frustumCulled=!1,e.add(i);let o=new c(new l(1780,1780,128,128).rotateX(-S/2),new h({uniforms:t,side:2,vertexShader:F+`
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
      }`,fragmentShader:F+`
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
        `+I+`
      }`}));o.frustumCulled=!1,e.add(o);let d=E(4764),f=new M,p=[[0,21],[14,15],[16,12],[26,12],[28,10],[48,9],[50,10],[53,9.3],[55,7.2]],m=[6761249,5382953,10109991,5712170,4727082,9584672,10902069,5318694],g=Array.from({length:10},()=>.68+d()*.45);for(let e=1;e<p.length;e++){let[t,n]=p[e-1],[r,i]=p[e],a=new u(i,n,r-t,10),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=Math.round(Math.atan2(o.getX(e),o.getZ(e))/C*10+10)%10;o.setX(e,o.getX(e)*g[t]),o.setZ(e,o.getZ(e)*g[t]*.7)}a.computeVertexNormals(),f.add(a,0,(r+t)/2,0,1,1,1,m[e-1],0,[0,0,0]),a.dispose()}let _=f.repeat(e,r,105,(e,t)=>{let n=(t%2==0?-1:1)*(128+d()*276);e.position.set(n,-54,d()*1080-540);let r=.45+d()*1.42;e.scale.set(r*(1.15+d()*.38),r*(.65+d()*.75),r*1.4),e.rotation.y=.48+d()*.5}),y=_.clone();e.add(y);let b=new a,x=new M;x.cylinder(0,-24,0,5,50,5776938,0,0,0,8,.35),x.cylinder(0,1,0,2.4,1.6,3545635),x.box(0,3.8,0,.33,5,.32,2300196),x.box(0,6.35,0,.35,.68,.35,16730631,1.75);let w=x.repeat(e,r,36,(e,t)=>{e.position.set(t%2?-84:77,-6+d()*7,(t-18)*30),e.rotation.y=d()*6.2}),T=new n,D=new n,O=Array.from({length:36},(e,t)=>(w.getMatrixAt(t,T),T.clone()));return w.frustumCulled=!1,(e,t)=>{let n=e%1080;_.position.z=n,y.position.z=n-1080,_.visible=y.visible=w.visible=o.visible=t<.87,o.position.y=_.position.y=y.position.y=-t*154;for(let n=0;n<36;n++)D.copy(O[n]),b.position.setFromMatrixPosition(D),b.position.z=s.euclideanModulo(b.position.z+e+540,1080)-540,b.position.y-=t*154,D.setPosition(b.position),w.setMatrixAt(n,D);w.instanceMatrix.needsUpdate=!0}}export{M as Forge,R as desert,L as hull,P as lights,T as mix,S as pi,E as rng,w as smooth,C as tau};