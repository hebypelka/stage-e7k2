import{$ as e,A as t,C as n,D as r,E as i,H as a,I as o,K as s,O as c,R as l,T as u,V as d,Z as f,_ as p,at as m,b as h,c as g,d as _,dt as v,et as y,f as b,ft as x,g as S,h as C,ht as w,it as T,l as E,lt as D,m as O,mt as k,o as ee,ot as A,p as te,r as j,s as ne,t as re,u as M,vt as ie,x as N}from"./three-DimOj4x0.js";import{_ as ae,a as P,b as F,f as oe,g as se,l as ce,s as le,t as I,v as ue}from"./index-DHiu7A_L.js";var L=Math.PI*2,R=`#211331`,z=`#fff6db`,B=`#ffcb21`,V=`#ff2868`,H=`#25f6ce`,U=`#cfff19`,W=`#8353fe`,G=(e,t,n)=>l.smoothstep(e,t,n);function de(){return{night:{value:0},time:{value:0},punch:{value:0},dive:{value:0},mist:{value:new C(`#ff9ab9`)}}}function K(e,t){let n=document.createElement(`canvas`);n.width=n.height=e,t(n.getContext(`2d`));let r=new b(n);return r.colorSpace=T,r.anisotropy=4,r}var q=`
  uniform vec3 mist;
  uniform float dive;
  vec3 air(vec3 color, float dist) {
    return mix(color, mist, clamp(smoothstep(18.,158.,dist)*.92+dive*(1.-exp(-dist*.11)),0.,1.));
  }
`;function fe(e){return new A({uniforms:e,vertexShader:`
      attribute vec3 dayColor, nightColor;
      varying vec3 base, n, eye;
      uniform float night;
      void main(){
        vec4 local=vec4(position,1.);
        vec3 N=normal;
        #ifdef USE_INSTANCING
          local=instanceMatrix*local;
          N=normalize(mat3(instanceMatrix)*normal);
        #endif
        vec4 wp=modelMatrix*local;
        float heat=dot(nightColor,vec3(.39,.5,.11));
        base=mix(dayColor,vec3(heat*2.9,heat*heat*.72,heat*.06),night);
        n=vec3(vec4(normalMatrix*N,0.)*viewMatrix);
        eye=cameraPosition-wp.xyz;
        gl_Position=projectionMatrix*viewMatrix*wp;
      }`,fragmentShader:q+`
      varying vec3 base, n, eye;
      void main(){
        vec3 N=normalize(n), V=normalize(eye);
        vec3 sun=normalize(vec3(-.47,.76,.56));
        float a=dot(N,sun), rim=max(0.,dot(N,V));
        float lambert=.32+.3*smoothstep(-.31,-.27,a)+.23*smoothstep(.03,.07,a)+.27*max(a,0.);
        vec3 color=base*lambert+vec3(.035,.001,.064)*(1.-max(a,0.));
        float hl=max(0.,dot(reflect(-V,N),sun));
        color+=vec3(.67,.89,1.)*pow(hl,38.)*.36+vec3(.56)*smoothstep(.984,.987,hl);
        color+=vec3(.75,.35,.81)*smoothstep(.13,.74,-N.x)*pow(1.-rim,2.);
        color=mix(vec3(.012,.006,.035),color,smoothstep(.115,.145,rim));
        gl_FragColor=vec4(air(color,length(eye)),1.);
        #include <colorspace_fragment>
      }`})}var J=class{parts=[];add(e,t,n=t){for(let[r,i]of[[`dayColor`,t],[`nightColor`,n]]){let t=new C(i),n=e.attributes.position.count,a=new M(new Float32Array(n*3),3);for(let e=0;e<n;e++)a.setXYZ(e,t.r,t.g,t.b);e.setAttribute(r,a)}this.parts.push(e)}blob(e,t,n,r=n,i=0,a=16){this.add(new D(1,a,Math.ceil(a*.68)).scale(...t).rotateZ(i).translate(...e),n,r)}ring(e,t,n,r,i=r,a=!1,o=56){this.add(new k(t,n,10,o).rotateX(a?Math.PI/2:0).translate(...e),r,i)}tube(e,t,n,r=n,i=20){this.add(new w(new te(e.map(e=>new ie(...e))),i,t,8),n,r)}mesh(e){let t=j(this.parts);return this.parts.forEach(e=>e.dispose()),this.parts.length=0,new d(t,e)}};function Y(e){return K(1024,t=>{t.scale(2,2),t.translate(256,256),t.lineJoin=`round`,t.lineCap=`round`;let n=e?`#140e24`:R,r=e?U:z,i=(e,n,r,i,a,o=0)=>{t.fillStyle=a,t.beginPath(),t.ellipse(e,n,r,i,o,0,L),t.fill()},a=(e,r,i=0)=>{let a=new Path2D(e);t.fillStyle=r,t.fill(a),i&&(t.strokeStyle=n,t.lineWidth=i,t.stroke(a))};for(let r of[-1,1]){t.save(),t.scale(r,1),i(137,28,40,26,e?`#7239ed`:`#ff7935`,-.2);for(let t=0;t<3;t++)i(117+17*t,29-t*2,4,11,e?V:z,.38);e?(a(`M 28 -21 Q 41 -87 155 -101 Q 134 16 28 -21Z`,U,7),i(82,-52,10,38,n,.19),i(99,-65,7,8,z),a(`M 141 -86 L 180 -113 L 135 -49Z`,U)):(i(75,-55,48,69,n,-.17),i(59,-80,15,20,z,.14),i(92,-42,7,9,z),a(`M 40 -136 Q 98 -193 134 -108 Q 83 -150 40 -136Z`,n)),t.restore()}a(`M -132 44 Q 0 90 132 27 C 112 182 -79 213 -132 44Z`,n,8),a(`M -56 129 Q -39 97 1 112 Q 44 87 70 115 Q 7 172 -56 129Z`,V),a(`M -121 53 Q 7 95 122 39 Q 114 99 0 103 Q -97 105 -121 53Z`,r,5);for(let e=-2;e<=2;e++)a(`M `+e*33+` `+(68-e*3-e*e*3)+` l 5 0 l -3 34Z`,n);e&&(a(`M -105 71 L -61 91 L -79 132Z M 111 59 L 90 118 L 66 83Z`,z,4),a(`M -23 5 C -12 -3 13 -4 23 5 L 0 25Z`,V,3))})}function pe(e,t,n){let r=new u;e.add(r);let i=new J;i.blob([0,0,0],[13,12.4,8.5],B,`#35205c`,0,48);let a=new J;for(let e=0;e<14;e++){let t=L*e/14;a.blob([Math.sin(t)*13,Math.cos(t)*13,-1],[3.85,6.8,3.8],e%2?`#ff3e86`:`#ff74ad`,e%2?U:`#48eaba`,-t)}let o=a.mesh(t),s=new J;for(let e of[-1,1]){s.add(new S(5.6,13,16).rotateZ(-e*.41).translate(9*e,11,0),B,`#261440`),s.add(new S(3,8.1,14).rotateZ(-e*.41).translate(9.4*e,11.3,2.4),V,V);for(let t=0;t<3;t++)s.tube([[9*e,-1.7-t*.8,5],[14*e,-.6-t*1.7,6],[(19-t)*e,.3-t*2.7,5]],.22,R,U,9)}let c=s.mesh(t),l=new f(1,1,44,32),p=l.attributes.position;for(let e=0;e<p.count;e++){let t=p.getX(e)*2.65,n=p.getY(e)*2.47;p.setXYZ(e,13.09*Math.sin(t)*Math.cos(n),12.49*Math.sin(n),8.59*Math.cos(t)*Math.cos(n))}let m=new d(l,new A({uniforms:{...n,day:{value:Y(!1)},dark:{value:Y(!0)}},vertexShader:`varying vec2 v; varying float dist;
      void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.); dist=length(p.xyz); gl_Position=projectionMatrix*p;}`,fragmentShader:q+`
      varying vec2 v; varying float dist; uniform sampler2D day,dark; uniform float night;
      void main(){
        vec4 col=night<.5?texture2D(day,v):texture2D(dark,v);
        if(col.a<.5)discard;
        gl_FragColor=vec4(air(col.rgb,dist),1.);
        #include <colorspace_fragment>
      }`}));r.add(o,c,i.mesh(t),m);let h=new J;h.blob([0,0,0],[3.6,3.5,2.2],z,`#7443db`,0,24),h.blob([-2.8,-.4,1.35],[1.55,2.48,1.58],z,`#8e5aff`,.66),h.blob([-1.85,4,0],[1.6,4.2,1.65],z,`#9762ff`,.31),h.blob([1.54,4,0],[1.55,4.6,1.59],z,`#9762ff`,-.32),h.blob([2.66,1.25,1.16],[1.4,1.89,1.41],z,`#8e5aff`,-.2),h.ring([0,-3,0],2.22,.81,V,U,!0),h.blob([.1,.2,2],[1,1,.45],V,U);let g=h.mesh(t),_=g.clone();return e.add(g,_),(e,t,n,i,a)=>{if(r.visible=g.visible=_.visible=e<40.42,!r.visible)return;let s=Math.cos(L*a),l=Math.cos(Math.PI*a),u=G(e,6,16)-G(e,25,35),d=G(e,36.8,40.4)*(1-n),f=G(e,40.42,41.8);r.position.set(Math.sin(a*L/16)*u*17,13-1.42*s+5*u+3*d,-40-9*u),r.rotation.set(.16+.05*s,-.31*u*Math.sin(a*L/16),.14*l+f*L),r.scale.setScalar((.86+.045*t+.12*n)*(1-.5*d+.22*i)),o.rotation.z=a*L/56+f*Math.PI,o.scale.setScalar(1-.17*n+.04*t),c.scale.setScalar(.001+n);for(let e=0;e<2;e++){let r=e===0?1:-1,i=e===0?g:_;i.position.set(r*(19+1.1*l+3*u),7-1.96*s+.61*r*l,-24+2*s),i.rotation.set(-.19,-r*.45,r*(.42+.24*l+f*L));let a=.87+.22*t+.15*n;i.scale.set(r*a,a,a)}}}function me(){return K(1024,e=>{e.lineWidth=5;for(let t=0;t<8;t++){e.save(),e.translate(t%4*256,Math.floor(t/4)*512),e.fillStyle=`#bab4c4`,e.fillRect(0,0,256,512),e.fillStyle=`#fff9df`,e.fillRect(3,3,242,506),e.fillStyle=R,e.fillRect(0,0,255,12),e.fillRect(0,0,6,512),e.fillRect(248,0,8,512);let n=2+t%4,r=5+t%3;for(let i=0;i<r;i++){let a=208/n,o=377/r;e.fillStyle=`#a5a0b7`,e.fillRect(9,i*o+103,238,8);for(let r=0;r<n;r++){let n=r*a+28,s=i*o+119;e.fillStyle=R,e.beginPath(),e.roundRect(n,s,a-9,o-22,t%2?2:11),e.fill(),e.fillStyle=(i*17+r*37+t)%7<2?`#ffffa9`:`#706286`,e.fillRect(n+4,s+6,a-19,o-34),e.fillStyle=`#d5ccff`,e.fillRect(n+4,s+6,a-19,4)}}e.fillStyle=R,e.fillRect(16,25,224,67),e.font=`900 48px Arial`,e.textBaseline=`middle`,e.textAlign=`center`,e.fillStyle=z,e.fillText([`POP!`,`SODA`,`★ ★ ★`,`WOW`,`GONE`,`FM`,`♥ ♥ ♥`,`000`][t],128,62,204),e.restore()}})}function he(e,n){let r=new t(new E,new A({uniforms:{...n,atlas:{value:me()}},vertexShader:`
      attribute vec3 tintB;
      attribute vec4 spec;
      uniform float time,night,punch;
      varying vec3 base;
      varying float dist;
      varying vec2 tex;
      void main(){
        float rush=night*.42;
        float z=mod(spec.y+time*5.+max(0.,time-40.42)*11.,221.)-147.;
        float rushAngle=sin(time*.24)*.17+night*1.22;
        float a=spec.x+z*(.003+rush*.016)+rushAngle+time*.046;
        float h=spec.z*(1.+punch*.05+night*.14)*(1.-smoothstep(100.,147.,-z)*.62);
        float r=95.-(position.y+.5)*h;
        float walls=smoothstep(10.96,14.28,time);
        float fold=smoothstep(24.67,28.96,time);
        float pull=smoothstep(34.15,39.77,time);
        float corner=1./max(abs(cos(a)),abs(sin(a)));
        r*=mix(1.,.84*corner,walls*(1.-fold));
        r+=fold*12.*sin(a*8.+time*1.72-z*.072)+pull*35.;
        a+=walls*.52*sin(z*.037+time*.65)+fold*.23*cos(z*.051-time*.87);
        vec3 p=vec3(position.x*11.,-r,position.z*14.5+z);
        p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;
        p.y+=10.;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        dist=length(mv.xyz);
        vec2 shift=vec2(mod(spec.w,4.),floor(spec.w*.25));
        tex=(shift+.004+uv*.992)*vec2(.25,.5);
        base=mix(instanceColor,tintB,night)*(.72+.3*normal.z+.3*normal.y-.17*normal.x);
        base=mix(base,vec3(.041,.086,.36)+tintB*.57,walls*(1.-fold));
        base=mix(base,mix(vec3(.065,.04,.16),vec3(.98,.35,.01),step(.5,fract(spec.x*3.1831))),fold*.75);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:q+`
      varying vec3 base;
      varying vec2 tex;
      varying float dist;
      uniform sampler2D atlas;
      void main(){
        vec3 dye=texture2D(atlas,tex).rgb;
        vec3 lit=mix(dye*base,dye,.46*(1.-dye.b));
        gl_FragColor=vec4(air(lit,dist),1.);
        #include <colorspace_fragment>
      }`}),520),i=[],a=[],o=127,s=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296;for(let e=0;e<520;e++){let t=new C([z,`#ff7388`,`#ffca4f`,`#73faf1`,`#977fff`,`#ff78d3`][Math.floor(s()*6)]);r.setColorAt(e,t),i.push(...new C([U,`#983cf7`,V,`#00cee3`,`#5546cf`,`#ca4ea7`][Math.floor(s()*6)]).toArray()),a.push(e%40*L/40,Math.floor(e/40)*17,13+s()*36,Math.floor(s()*8))}r.geometry.setAttribute(`spec`,new c(new Float32Array(a),4)),r.geometry.setAttribute(`tintB`,new c(new Float32Array(i),3)),r.frustumCulled=!1,e.add(r)}function X(e,t,r){let i=new u;e.add(i);let a=[],o=[],s=[];for(let e=0;e<=360;e++){for(let t=0;t<2;t++){let n=e/360,r=n*L*1.64,i=39+(t-.5)*8+6*Math.cos(3*r);a.push(i*Math.sin(r),i*Math.cos(r),n*166-117),o.push(t,n)}let t=2*e;e>0&&s.push(t-2,t-1,t,t,t-1,t+1)}let c=new _;c.setAttribute(`position`,new n(a,3)),c.setAttribute(`uv`,new n(o,2)),c.setIndex(s);let l=new d(c,new A({uniforms:t,side:2,vertexShader:`varying vec2 v;varying float dist;
      void main(){
        v=uv;vec4 p=modelViewMatrix*vec4(position,1.); dist=length(p.xyz);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:q+`
      uniform float time,night;
      varying vec2 v;varying float dist;
      void main(){
        float lane=abs(v.x-.5);
        float dash=step(.49,fract(v.y*60.-time*2.7));
        vec3 a=mix(vec3(.99,.039,.18),vec3(.21,.02,.54),night);
        vec3 b=mix(vec3(1.,.88,.52),vec3(.73,1.,.04),night);
        vec3 c=mix(a,b,max(step(.42,lane),step(lane,.032)*dash));
        c*=1.-.91*step(.48,lane);
        gl_FragColor=vec4(air(c,dist),1.);
        #include <colorspace_fragment>
      }`}));return i.add(l),i.position.y=8,(e,t)=>{i.rotation.z=(r>0?0:Math.PI)+e*.114+t*L*.61,i.rotation.x=.12*Math.sin(e*.31)}}function ge(e,n){let r=new J;r.blob([-2.2,-1,0],[2.7,2.52,2.7],V,`#0ffeb6`,0,24),r.blob([2.4,-1.7,-.5],[2.7,2.5,2.7],`#fc4160`,U,0,24),r.blob([-3.3,.28,2],[.6,.33,.13],z,z,.58),r.blob([1.3,-.56,1.61],[.64,.35,.17],z,z,.6);for(let e of[-1,1])r.tube([[2.24*e,.6,0],[1.82*e,3.54,0],[0,6.6,0]],.22,R,W);r.blob([2.21,6.8,0],[2.86,1.03,1],H,`#ff38b2`,.31);let i=r.mesh(n),a=new J;a.blob([0,0,0],[2.38,2.38,2.38],z,W);for(let e=-1;e<2;e++)a.ring([0,e*1.07,0],e===0?2.16:1.88,.47,V,U,!0,20);for(let e of[-1,1])a.add(new S(1.7,2.34,7).rotateZ(e*Math.PI/2).translate(3.2*e,0,0),B,H);let o=a.mesh(n),c=new s,l=[new t(i.geometry,n,10),new t(o.geometry,n,18)];for(let t of l)t.frustumCulled=!1,t.instanceMatrix.setUsage(N),e.add(t);return(e,t,n)=>{for(let e of l)e.count=0;for(let r=0;r<28;r++){let i=c,a=r*2.39996+e*.26+n*Math.PI,o=(r*43.7+e*4.8+Math.max(0,e-40.42)*6)%147-91,s=31+4*Math.sin(r+e*.45);i.position.set(s*Math.sin(a),9+s*Math.cos(a),o),i.rotation.set(.28*Math.sin(a),Math.sin(e+r)*.75,a*.53),i.scale.setScalar((.81+.16*Math.sin(r*2)+t*.071)*G(o,-91,-83)*(1-G(o,48,56))+.001);let u=l[r%3?1:0];i.updateMatrix(),u.setMatrixAt(u.count++,i.matrix)}for(let e of l)e.instanceMatrix.needsUpdate=!0}}function _e(e,t,n){let r=new d(new D(640,32,20),new A({uniforms:n,side:1,depthWrite:!1,vertexShader:`
      varying vec3 skyPos;
      void main(){
        skyPos=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 skyPos; uniform float time, night, dive; uniform vec3 mist;
      void main(){
        vec3 d=normalize(skyPos);
        vec2 p=d.xy-vec2(0.,.21);
        float a=atan(p.y,p.x);
        float r=length(p);
        float ray=step(0.,sin(21.*a+3.*r-time*.66));
        vec3 sun=mix(vec3(1.,.64,.19),vec3(.41,.022,.67),night);
        vec3 ground=mix(vec3(.98,.17,.46),vec3(.05,.0,.19),night);
        vec3 color=mix(sun,ground,smoothstep(.15,.83,r))*(.8+.2*ray);
        float dots=step(length(fract(p*91.)-.5),.26);
        color+=dots*.105*smoothstep(.35,.91,r);
        float blue=smoothstep(10.96,13.8,time)*(1.-smoothstep(24.09,27.86,time));
        float star=smoothstep(24.09,27.86,time)*(1.-smoothstep(34.25,37.4,time));
        float groove=1.-smoothstep(.013,.027,abs(fract(r*13.-time*.7)-.5));
        color=mix(color,mix(vec3(.009,.028,.29),vec3(.054,.52,.79),ray*.73)+groove*vec3(.81,.021,.38),blue);
        float blade=step(.02,sin(a*12.+r*7.-time*2.7));
        color=mix(color,mix(vec3(.14,.009,.075),vec3(1.,.51,.014),blade)+dots*.16,star);
        if(night>.0){
          float s=sin(a*15.+time)+sin(a*25.-time*.7);
          vec3 ash=mix(vec3(.86,.063,.004),vec3(.018,.001,.012),smoothstep(.0,.68,abs(d.y)+s*.062));
          ash+=vec3(.53,.04,.003)*pow(max(0.,sin(a*18.+time*.5)*.5+.5),9.)*.23;
          color=mix(color,ash,night);
        }
        gl_FragColor=vec4(mix(color,mist,dive),1.);
        #include <colorspace_fragment>
      }`}));r.renderOrder=-10,e.add(r);let i=e.children.length;he(e,n);let a=X(e,n,1),o=X(e,n,-1),s=ge(e,t),c=e.children.slice(i);return(e,t,n)=>{for(let t of c)t.visible=e<40.42;e>=40.42||(a(e,n),o(e,n),s(e,t,n))}}function Z(e){return K(1024,t=>{t.translate(512,512);let n=e?W:V,r=e?`#352052`:`#ffb1b8`,i=e?U:B,a=(e,n,r=0,i=0)=>{t.fillStyle=n,t.beginPath(),t.arc(r,i,e,0,L),t.fill()},o=(e,n,r,i)=>{t.beginPath();for(let i=0;i<e*2;i++){let a=i*Math.PI/e,o=i%2?n:r;t.lineTo(Math.cos(a)*o,Math.sin(a)*o)}t.closePath(),t.fillStyle=i,t.fill()};t.fillStyle=R,t.fillRect(-512,-512,1024,1024),a(484,i),a(479,R),a(467,n),a(421,R);for(let e=0;e<60;e++)t.rotate(L/60),a(e%5?7:13,R,0,444),a(e%5?5:10,e%5?z:i,0,444);a(410,r);for(let e=0;e<24;e++)t.rotate(L/24),t.beginPath(),t.moveTo(0,0),t.lineTo(-54,402),t.lineTo(0,408),t.fillStyle=n,t.fill();t.save(),t.rotate(-.11),o(15,324,235,R),o(15,307,224,z),o(15,289,209,i),a(168,R),a(160,n);for(let e=0;e<3;e++)t.lineJoin=`round`,t.lineWidth=28,t.textBaseline=`middle`,t.font=`italic 1000 126px Arial`,t.textAlign=`center`,t.fillStyle=e===2?z:R,t.strokeStyle=e===0?z:R,t.lineWidth=e===0?43:25,e<2&&t.strokeText(`GONE.Fludd`,0,22-7*e,689),t.fillText(`GONE.Fludd`,0,22-7*e,689);t.restore(),a(165,R,0,-290),a(151,i,0,-290),a(143,R,0,-290)})}function ve(e,t,n){let r=new J;r.add(new p(15.85,14.95,1.51,84).translate(0,-.8,0),V,W),r.ring([0,-.32,0],15.69,.32,z,U,!0,96),r.ring([0,-1.23,0],15.17,.54,R,R,!0,96),r.ring([0,-1.86,0],14.1,.42,H,V,!0,96),r.blob([0,-2.35,0],[14.5,2.1,14.5],V,W,0,32),r.add(new p(4.95,5.08,1.51,64).translate(0,.76,-9),R),r.ring([0,.27,-9],5.03,.22,B,V,!0),r.ring([0,1.23,-9],5,.22,V,H,!0),r.ring([0,1.46,-9],4.94,.13,z,U,!0);for(let e=0;e<5;e++)r.ring([0,1.49,-9],4.42-e*.38,.052,`#926387`,W,!0);r.add(new p(2.6,2.6,.062,56).translate(0,1.512,-9),B,W);for(let e of[-1,1]){r.tube([[e*13,.63,6],[e*14,1.37,.5],[e*11.9,1.63,-7],[e*8.6,1.07,-11]],.18,z,H),r.tube([[e*13,0,6],[e*14,.74,.5],[e*11.9,1,-7],[e*8.6,.44,-11]],.72,V,W);for(let t=0;t<3;t++){let n=e*(7.45+t*2.52),i=-9.93+t*3.31;r.add(new p(1.47,1.6,1.27,20).translate(n,.7,i),R),r.ring([n,1.05,i],1.46,.21,z,U,!0,26),r.blob([n,1.46,i],[1.45,.82,1.45],t%2?V:B,t%2?H:V),r.ring([n,1.91,i],1.16,.11,R,R,!0,24)}}let i=new d(new O(15.82,96),new A({uniforms:{...n,day:{value:Z(!1)},dark:{value:Z(!0)}},vertexShader:`
      varying vec2 v;
      void main(){
        v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D day, dark;
      varying vec2 v;
      uniform float time,night,punch;
      void main(){
        vec3 col=mix(texture2D(day,v).rgb,texture2D(dark,v).rgb,night);
        float halo=length(v-.5);
        float shine=pow(max(0.,cos(halo*30.-time*2.)),12.);
        col+=vec3(.11,.14,.12)*shine*(.5+punch*.5);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`}));i.rotation.x=-Math.PI*.5,i.position.y=.006;let o=r.mesh(t);e.add(o,i);let s=new d(new O(1,32),new a({color:2362675,transparent:!0,opacity:.54,depthWrite:!1}));s.scale.set(1.89,1.13,1),s.rotation.x=-Math.PI*.5,s.position.set(.13,1.558,-9),e.add(s)}function ye(e,t,n){let r=new J;r.add(new p(.025,.027,.207,8).translate(0,.04,0),R,R),r.ring([0,.084,0],.025,.004,V,U,!0,12),r.blob([0,.16,0],[.052,.056,.052],z,U);let a=r.mesh(t);a.position.set(0,.085,.025),a.rotation.set(Math.PI*.55,0,-.25);let s=new h(`#fff0df`,2.24);s.position.set(-6,13,9);let c=new h(`#9cdcff`,2.62);c.position.set(7,4,-10),e.add(s,c,new i(`#fff0f8`,`#ffa4bb`,1.45));let l=[],u=new re().loadAsync(le(`models/fludd_artist.glb`)).then(t=>{let r=ee.findByName(t.animations,`FluddShow`);if(!r)throw Error(`Missing FluddShow`);for(let e of r.tracks)e.name=e.name.replace(/^([^.]+?)(?:_\d+)?\./,`$1.`);for(let e of[`fludd_void`,`fludd_zeros`]){let i=t.scene.getObjectByName(e);i.traverse(e=>{e instanceof g&&(e.name=e.name.replace(/(_\d+|\.\d+)$/,``))}),P(i,e===`fludd_zeros`),i.traverse(e=>{if(!(e instanceof d))return;e.frustumCulled=!1;let t=e.material;t.name===`void_hair`&&t.color.set(5517883),t.name===`zeros_hair`&&t.color.set(2363940),t.name===`zeros_chrome`&&(t.metalness=.83),t.map&&(t.map.anisotropy=4),t.onBeforeCompile=e=>{e.uniforms.popNight=n.night,e.uniforms.popDive=n.dive,e.uniforms.popMist=n.mist,e.fragmentShader=`uniform float popNight,popDive; uniform vec3 popMist;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
              vec3 R=reflect(-normalize(vViewPosition),normal);
              float sky=smoothstep(-.28,.6,R.y);
              vec3 mirror=mix(vec3(.033,.008,.087),vec3(.29,.64,1.),sky);
              mirror+=vec3(1.,.76,.49)*smoothstep(.85,.96,cos(R.y*11.+R.x*3.));
              mirror+=vec3(.52,.12,.87)*smoothstep(.63,.91,-R.x);
              mirror=mix(mirror,mirror.bgr*vec3(1.25,.48,.35)+vec3(1.,.22,.04)*pow(max(0.,-R.y),2.),popNight);
              mirror*=mix(.48,1.,smoothstep(-.12,-.07,R.y));
              outgoingLight+=mirror*metalnessFactor*diffuseColor.rgb;
              outgoingLight*=mix(.23,1.,smoothstep(.03,.18,dot(normal,normalize(vViewPosition))));
              float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
              outgoingLight+=edge*mix(vec3(.13,.41,.8),vec3(1.,.14,.015),popNight)*.52;
              outgoingLight=mix(outgoingLight,popMist,popDive*.95);
              #include <opaque_fragment>
            `)}}),i.getObjectByName(`hand_R`)?.add(a.clone());let s=new ne(i),c=s.clipAction(r);c.setLoop(o,1),c.clampWhenFinished=!0,c.play(),l.push({model:i,mixer:s})}t.scene.position.set(0,1.554,-9),t.scene.scale.setScalar(4.8),e.add(t.scene),f(n.time.value)});function f(e){for(let t=0;t<l.length;t++){let{model:n,mixer:r}=l[t];n.visible=e>=40.42==(t===1),n.visible&&r.setTime(Math.min(70.66,Math.max(0,e)))}}return{ready:u,update:f}}function be(e,t){let n=new J;n.blob([0,0,0],[1.9,.84,.84],z),n.blob([1.34,0,0],[.96,.68,.68],V),n.ring([0,0,.79],.41,.1,R),n.blob([0,0,.8],[.37,.37,.11],H);for(let e of[-1,1])n.blob([-1.38,e*.72,0],[.49,.95,.18],V,V,.67*e);n.add(new S(.58,5,12).rotateZ(Math.PI/2).translate(-4,0,0),B),n.blob([-2,0,0],[1,.5,.5],H);let r=n.mesh(t);n.blob([0,0,0],[1,1,1],B);for(let e of[-1,1])n.blob([e*.32,0,.94],[.09,.24,.08],R),n.blob([e*.49,-.19,.86],[.15,.067,.06],V);n.ring([0,0,0],1.53,.125,H,H,!0),n.ring([0,0,0],1.8,.044,z,z,!0);let i=n.mesh(t),a=Array.from({length:16},(t,n)=>{let a=n<6?r.clone():i.clone();return e.add(a),a});return(e,t,n)=>{a.forEach((r,i)=>{let a=i%2?1:-1;if(i<6){let t=(e-10.9-i*1.35)/5.2;if(r.visible=t>=0&&t<1,!r.visible)return;r.position.set(a*(112*t-56),9+i%3*3+5*Math.sin(L*t),-21-i%3*6),r.rotation.set(0,a<0?Math.PI:0,.28*Math.cos(L*t)),r.scale.set(1+.2*n,1,1)}else{let o=(i-6)*.52,s=G(e,22+o,25+o),c=G(e,31+o*.66,33+o*.66);if(r.visible=s>0&&c<1,!r.visible)return;r.position.set(a*(7+(i-6)*2.1+3*Math.sin(e+i)),-7+s*(13+i%4*2)+30*c+Math.cos(Math.PI*t+i%2*Math.PI),-19-i%3*7),r.rotation.set(.38,.28*Math.sin(i+e),a*.39*Math.cos(Math.PI*t*.5)),r.scale.setScalar((1.55+i%3*.55)*(1+.12*n))}})}}var xe=`
  uniform float time,punch,dive;
  uniform vec3 mist;
  varying vec2 v;
  varying vec3 w;
  float hash(vec2 p){
    vec3 a=fract(vec3(p.xyx)*.1031);
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float noise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  vec3 heat(float x){
    return vec3(.024,.004,.013)+vec3(1.48,.073,.004)*smoothstep(.03,.58,x)
      +vec3(.69,.78,.12)*smoothstep(.48,1.,x);
  }
  void main(){
    float t=time-40.42;
    vec3 col;
    float alpha=1.;
`;function Q(n,r,i){let a=new u;n.add(a);for(let e of i)if(e instanceof d&&e.material.uniforms?.dark){let t=e.material;t.fragmentShader=t.fragmentShader.replace(`gl_FragColor=vec4(col,1.);`,`
      float h=dot(col,vec3(.45,.44,.28));
      col=mix(col,vec3(h*1.62,h*h*.34,h*h*.042+.012)+vec3(.47,.042,0.)*pow(halo*2.,16.),night);
      gl_FragColor=vec4(col,1.);`)}function o(e,t=!1){return new A({uniforms:{...r},side:2,transparent:t,depthWrite:!t,blending:t?2:1,vertexShader:`
        varying vec2 v;
        varying vec3 w;
        void main(){
          v=uv;
          vec4 localPoint=vec4(position,1.);
          #ifdef USE_INSTANCING
            localPoint=instanceMatrix*localPoint;
          #endif
          w=(modelMatrix*localPoint).xyz;
          gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
        }`,fragmentShader:xe+e+`
        gl_FragColor=vec4(mix(col,mist,dive),alpha*(1.-dive));
        #include <colorspace_fragment>
      }`})}let c=new d(new f(340,340),o(`
    vec2 p=w.xz*.21;
    float g=noise(p*.43+t*.11);
    float h=noise(p+g)+.31*noise(4.*p+t*.18)+.13*noise(10.*p-t*.4);
    col=heat(.9-abs(h-.64)*3.+.15*punch);
    col=mix(col,vec3(.66,.042,.013),smoothstep(24.,117.,length(w)));
  `));c.rotation.x=-Math.PI*.5,c.position.y=-4.5,a.add(c);let l=new d(new f(62,62),o(`
    vec2 p=(v-.5)*2.;
    float r=length(p);
    if(r>.93)discard;
    float n=noise(p*7.-t*.78)*.11+noise(p*26.-t)*.035;
    float d=r-.53-.03*punch;
    col=heat(1.2-abs(d)*6.+n*1.8);
    alpha=clamp(1.2-max(0.,d)*4.+n*3.,0.,1.);
    col*=.6+.4*smoothstep(-.16,0.,d);
    col+=vec3(.77,.03,.0)*smoothstep(.3,.55,r)*(1.-smoothstep(.55,.89,r));
    col=mix(col,vec3(.53,.052,.009),smoothstep(.73,.93,r));
  `));l.position.set(0,20,-68),a.add(l);let m=new p(3.2,28,26,84,20,!0),h=m.attributes.position;for(let e=0;e<h.count;e++){let t=e%85*L/84,n=Math.floor(e/85)/20,r=(.72+.28*n)*(1+.12*Math.sin(13*t)+.06*Math.sin(29*t+n*3)+.04*Math.sin(e%85*15));h.setXYZ(e,h.getX(e)*r,h.getY(e)+1.4*Math.cos(7*t)+.59*Math.sin(e%85*31),h.getZ(e)*r)}let g=o(`
    float h=v.y;
    float a=atan(w.z,w.x);
    vec2 p=vec2(v.x*67.,h*6.);
    float n=noise(p+vec2(.0,t*.84))+.39*noise(w.xz*1.2);
    float line=abs(sin(v.x*37.6991+sin(h*5.+a)*.68+n*.42));
    col=heat(max((.31+.11*h-line)*2.6+n*.25,1.-(1.-h)*12.)+.14*punch);
    col+=vec3(.21,.024,.021)*n*(.5+.45*cos(p.x*3.));
    col+=vec3(.65,.05,0.)*smoothstep(.66,1.,h);
  `),v=o(`
    vec2 p=vec2(v.x*2.-1.,v.y);
    float g=noise(vec2(p.x*4.,p.y*5.-t*3.8));
    float n=noise(vec2(p.x*8.,p.y*11.-t*6.));
    float d=1.-abs(p.x+.21*(n-.5)+.28*(g-.5))-p.y*.99;
    alpha=smoothstep(.15,.55,d+.41*g+.17*n-.33)*smoothstep(.0,.11,1.-v.y);
    col=heat((d+.4*g+.24*n-.3)*1.32);
  `,!0),y=new f(1,1).translate(0,.5,0),b=[];function x(e,t,n){let r=new d(y,v);r.position.set(e,t,n),r.rotation.y=Math.atan2(-e,-n),a.add(r),b.push(r)}for(let e=0;e<7;e++){let t=L*(e+.5)/7,n=e===0||e===6?55:65,r=new d(m,g);r.position.set(Math.sin(t)*n,6+Math.sin(e*15)*3,-Math.cos(t)*n),r.rotation.y=e,a.add(r),x(r.position.x,r.position.y+9,r.position.z)}for(let e of[-15,-9,9,15])x(e,.1,-12);let C=new S(2.4,1,5).translate(0,.5,0),w=o(`
    float f=fract(v.x*5.);
    col=heat(.05+pow(1.-v.y,3.)+pow(abs(f-.5)*2.,13.)*.8+v.y*v.y*.48);
    col+=vec3(.14,.02,.026)*fract(floor(v.x*5.)*.41);
  `),T=new t(C,w,48);T.frustumCulled=!1,a.add(T);let E=new s,D=new _;D.setAttribute(`position`,new M(new Float32Array(5400),3));let O=new e(D,new A({uniforms:{...r},transparent:!0,blending:2,depthWrite:!1,vertexShader:`
      uniform float time;
      varying float h;
      void main(){
        float i=float(gl_VertexID);
        float a=i*2.39996;
        float r=16.+fract(i*.618)*42.;
        h=fract(time*(.09+.18*fract(i*.31))+i*.734);
        vec3 p=vec3(r*cos(a)+h*8.,h*45.-5.,r*sin(a));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((45.+130.*fract(i*.29))/max(.1,-mv.z),1.,12.);
      }`,fragmentShader:`
      uniform float dive;
      varying float h;
      void main(){gl_FragColor=vec4(1.,.51,.06,(1.-dive)*(1.-h)*(1.-smoothstep(.13,.5,length(gl_PointCoord-.5))));}`}));return O.frustumCulled=!1,a.add(O),(e,t,n,r)=>{if(a.visible=e>=40.42&&e<69.8,a.visible){D.setDrawRange(0,r?760:1800),b.forEach((t,r)=>{let i=r>=7,a=(i?G(e,54+(r-7)*.4,55+(r-7)*.4)*(1-G(e,64,66)):1)*(i?9:19)*(1+.4*n+.22*Math.sin(r+e*5));t.visible=a>.03,t.scale.set(i?5:14,a,1)});for(let r=0;r<48;r++){let i=r*L/48,a=22+4*Math.sin(r*19),o=G(e,45+3*Math.cos(i),47+3*Math.cos(i))*(1-G(e,65,68))*(9+6*Math.cos(r*13)+3*n+Math.cos(t*Math.PI+r));E.position.set(a*Math.sin(i),-5,a*Math.cos(i)),E.rotation.set(0,i,.23*Math.sin(r*12),`YXZ`),E.scale.y=Math.max(.001,o),E.updateMatrix(),T.setMatrixAt(r,E.matrix)}T.instanceMatrix.needsUpdate=!0}}}function Se(e,t){return K(512,n=>{n.translate(256,256),n.save(),n.scale(1,t?.58:1),n.lineJoin=`round`,n.beginPath();for(let e=0;e<32;e++){let t=e/32*L,r=e%2?174:232+12*Math.sin(17*e);n.lineTo(Math.cos(t)*r,Math.sin(t)*r)}n.closePath(),n.lineWidth=28,n.strokeStyle=z,n.stroke(),n.lineWidth=13,n.strokeStyle=R,n.stroke(),n.fillStyle=t?`#ff6004`:B,n.fill(),n.restore(),n.lineJoin=`round`,n.lineWidth=23,n.strokeStyle=R,n.font=`italic 1000 `+(t?141:300)+`px Arial`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=R,n.fillText(e,-5,24,440),n.strokeText(e,0,13,440),n.fillStyle=t?z:V,n.fillText(e,0,13,440)})}var $=[140.07,140.47,140.92,141.36,141.8,142.3];function Ce(e){let t=e+103.114;if(t<$[0]||t>=$[5])return null;let n=$.findIndex(e=>e>t)-1;return{digit:n+1,age:(t-$[n])/($[n+1]-$[n])}}function we(n,r){let i=[`1`,`2`,`3`,`4`,`5`,`FATHER!`].map((e,t)=>Se(e,t===5)),o=new v(new x({map:i[0],depthWrite:!1}));n.add(o);let c=new t(new f(1,.32),new a({side:2}),680),l=new s,u=[H,V,U,z,B,W].map(e=>new C(e));for(let e=0;e<c.count;e++)c.setColorAt(e,u[e%6]);c.frustumCulled=!1,c.instanceMatrix.setUsage(N),n.add(c);let p=new d(new k(1,.045,10,90),new a({color:16777215}));p.position.set(0,7,-14),n.add(p);let m=new d(new f(240,240,64,64),new A({uniforms:r,side:2,transparent:!0,opacity:.88,depthWrite:!1,vertexShader:`
      uniform float time;
      varying vec3 p;
      void main(){
        p=position;
        p.z+=.51*sin(p.x*.58+time*2.)+.69*sin(p.y*.35+p.x*.18-time*2.7);
        p.z+=.21*cos(p.y*1.1-time);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec3 p;
      uniform float time;
      void main(){
        vec2 q=p.xy*.27;
        float foam=sin(q.x+time)+sin(q.y*.86-time*1.32)+sin(q.y+q.x*.82+time);
        vec3 col=mix(vec3(.002,.063,.17),vec3(.04,.77,.84),smoothstep(-1.3,1.3,p.z));
        col+=smoothstep(.76,.94,sin(foam*5.))*.19;
        gl_FragColor=vec4(col,.77);
        #include <colorspace_fragment>
      }`}));m.rotation.x=-Math.PI*.5,n.add(m);let h=K(64,e=>{e.strokeStyle=`white`,e.lineWidth=2,e.beginPath(),e.arc(32,32,28,0,L),e.stroke(),e.fillStyle=`white`,e.beginPath(),e.arc(20,19,6,0,L),e.fill()}),g=new Float32Array(540);for(let e=0;e<180;e++)g[e*3]=Math.sin(e*53.47)*20,g[e*3+1]=e*43.29%33,g[e*3+2]=Math.cos(e*14.319)*23;let b=new _;b.setAttribute(`position`,new M(g,3));let S=new e(b,new y({map:h,size:1.04,transparent:!0,opacity:.6,depthWrite:!1}));return n.add(S),(e,t,n)=>{let r=e-40.42,a=Ce(e);if(o.visible=a!==null||r>=0&&r<3.62,o.visible){let e=a?a.digit-1:5,n=e===5?0:e%2?1:-1,s=a?.age??r;o.material.map=i[e],o.material.rotation=e===5?-.14:n*.21;let c=e===5?13*G(s,0,.39)*(1-G(s,2.88,3.62)):5.3+.64*Math.cos(s*L);o.scale.setScalar(c),o.position.set(n*5.7,e===5?16.1+.48*t:8,-12)}let s=e<36.81?e-4.45:-1;if(c.visible=s>=0&&s<10,c.visible){c.count=n?300:680;for(let e=0;e<c.count;e++){let t=s-e%13*.02,n=Math.max(0,t),r=e*2.39996323,i=(.8-Math.exp(-n*.7)*.8)*(12+e%32),a=t<=0?.001:(.27+.35*Math.sin(r)*Math.sin(r))*(1-G(n,7.3,9));l.position.set((e%2?4:-4)+Math.sin(r)*i,7+n*(5+e%13)-n*n*2.37,-9+Math.cos(r)*i),l.rotation.set(e+n*3.3,r+n*2.1,n*4.76+r),l.scale.setScalar(a),l.updateMatrix(),c.setMatrixAt(e,l.matrix)}c.instanceMatrix.needsUpdate=!0}p.visible=r>=0&&r<1.38,p.visible&&p.scale.setScalar(1+r*61),m.visible=e>64.3,S.visible=e>64.3,m.position.y=-9+G(e,64.3,70.5)*29,S.position.y=-32+G(e,64.3,70.5)*36}}function Te(e,n){let r=new E(1,1,1,1,5,1),i=[];for(let e=0;e<112;e++)i.push(e%16,Math.floor(e/16),e*.618033989%1);r.setAttribute(`plate`,new c(new Float32Array(i),3));let a=new t(r,new A({uniforms:n,vertexShader:`
  uniform float time,punch;
  attribute vec3 plate; varying vec2 v;varying float num,depth,fold,lamp;
  void main(){
    float row=plate.y;
    float stage=smoothstep(23.4,28.6,time);
    float fear=smoothstep(34.15,38.17,time);
    float open=smoothstep(10.9+.3*row,13.4+.3*row,time);
    float side=mod(row,2.)*2.-1.;
    float phase=plate.x*.3926991;
    float a=phase+row*.21+side*(time*.14+.51*stage+fear*2.);
    float sweep=sin(phase*4.+time*1.72+row)*.42;
    float flip=(stage*3.14159+fear*2.7)*side+.22*sweep;
    float radius=38.+row*1.32+8.*sweep+103.*(1.-open)-stage*4.9+21.*fear;
    float wide=radius*.398;
    float extent=(1.+.13*punch)*(10.+stage*(6.+2.*sweep));
    vec3 p=vec3(position.x*wide,position.y*extent,position.z*.49);
    p.xz=mat2(cos(flip),sin(flip),-sin(flip),cos(flip))*p.xz;
    p.y+=radius;
    p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;
    p.z+=14.-row*12.7-18.*stage+8.*fear;
    p.y+=8.;
    v=uv;num=plate.x+2.*row;depth=row;
    lamp=normal.z*cos(flip)+normal.x*sin(flip);
    fold=stage;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`,fragmentShader:`
  uniform float time,punch;
  varying vec2 v;varying float num,depth,fold,lamp;
  void main(){
    vec2 p=v-.5;
    float e=max(abs(p.x),abs(p.y));
    float chevron=step(.51,fract((p.y+abs(p.x)*.55)*4.-time*1.2));
    float dots=1.-smoothstep(.19,.29,length(fract(v*vec2(19.,11.))-.5));
    float slot=mod(num,4.);
    vec3 ink=vec3(.008,.002,.033),milk=vec3(.99,.88,.57);
    vec3 c=slot<.5?vec3(.04,.79,.78):slot<1.5?vec3(.26,.021,.64):slot<2.5?vec3(.98,.017,.19):vec3(1.,.51,.013);
    c=mix(c,c.zxy,.49*fold);
    float star=smoothstep(.22,.235,length(p)+.056*sin(atan(p.y,p.x)*8.));
    float checker=step(.5,fract((floor(6.*v.x)+floor(6.*v.y))*.5));
    float alt=mix(chevron,checker,fold);
    c=mix(c,milk,(.29+.12*punch)*alt);
    c=mix(milk,c,star);
    c=mix(c,ink,.43*dots*star);
    c=mix(c,milk,step(.449,e));
    c=mix(c,ink,step(.478,e));
    c*=.53+.47*abs(lamp);
    c=mix(c,vec3(.048,.018,.12),.068*depth);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
  }`}),112);return a.frustumCulled=!1,e.add(a),a}function Ee(e,n){let i=ae(33),a=new t(new r(1,0),new A({uniforms:n,vertexShader:`varying vec3 n,p;varying float seed;
 void main(){
  n=normalize(mat3(instanceMatrix)*normal);p=position;
  seed=instanceMatrix[3].x;
  gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
 }`,fragmentShader:`varying vec3 n,p;varying float seed;uniform float time,punch;
 void main(){
   float hot=pow(max(0.,-n.y*.71+.31),2.);
   float streak=abs(sin(dot(p,vec3(7.,2.,-3.))+sin(p.y*8.)+seed));
   float vein=1.-smoothstep(.03,.13,streak);
   vec3 c=vec3(.017,.002,.021)+vec3(.31,.039,.006)*hot;
   c+=vec3(1.,.19,.01)*(vein*.71+hot*.43+punch*.09);
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
 }`}),435),o=new s,c=Array.from({length:435},(e,t)=>[t*2.39996,23+i()*46,i(),i()*4.1,i()*1.8+.28]);return a.frustumCulled=!1,e.add(a),a.instanceMatrix.setUsage(N),(e,t)=>{if(a.visible=e>51&&e<68,!a.visible)return;a.count=t?176:435;let n=e-51;for(let t=0;t<a.count;t++){let[r,i,s,l,u]=c[t],d=Math.max(0,n-l),f=d*(.098+s*.23)+r,p=-9+d*(10+8*s)-d*d*.77,m=i+d*1.31;o.position.set(ue(f)*m,p,oe(f)*m-6),o.rotation.set(r+d*s,f*1.76,d*1.36);let h=u*F(p,-8,2)*(1-F(p,53,92))*(1-F(e,63,68));o.scale.set(h,1.49*h,.78*h),o.updateMatrix(),a.setMatrixAt(t,o.matrix)}a.instanceMatrix.needsUpdate=!0}}function De(e,t){let n=se(e,new p(1,1,1,120,56,!0),new A({uniforms:t,side:2,transparent:!0,depthWrite:!1,vertexShader:`
   uniform float time,punch;varying vec2 v;varying float k,h;
   void main(){
    v=uv;
    k=smoothstep(51.7,55.25,time)*(1.-smoothstep(63.,68.4,time));
    float a=v.x*6.2831853;
    float y=v.y;h=smoothstep(.0,.29,y);
    float cap=sin(a*7.+time*.5)*.11+.13*sin(3.*a+time);
    float r=39.+sin(3.*a-.89*time)*4.7+sin(11.*a+time)*2.-y*y*24.+3.*sin(y*6.);
    a+=sin(time*.61)*.27+k*y*1.6;
    vec3 p=vec3(r*cos(a),-6.+k*y*(55.+18.*cap+3.*punch),r*sin(a)-6.);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,fragmentShader:`
   varying vec2 v;varying float k,h;uniform float time,punch;
   float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
   float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);}
   void main(){
    float drift=time*.8;
    vec2 q=vec2(v.x*76.,v.y*6.-drift);
    float r=noise(q+noise(q*.56)*2.1)*.58+noise(q*vec2(2.4,1.6))*.3+.12*noise(q*4.);
    float stream=sin(v.x*75.398+v.y*1.1+sin(q.y)*.45);
    float temp=r+.24*stream-.32*v.y+.058*punch;
    vec3 c=mix(vec3(.055,.002,.034),vec3(.93,.034,.002),smoothstep(.23,.57,temp));
    c+=vec3(1.,.57,.026)*smoothstep(.54,.91,temp);
    c+=vec3(.36,.42,.19)*smoothstep(.73,.88,temp);
    float foam=smoothstep(63.,66.87,time+v.y*1.12);
    c=mix(c,vec3(.015,.47,.74)+vec3(.19,.52,.49)*smoothstep(.29,.64,r),foam);
    gl_FragColor=vec4(c,k*smoothstep(.13,.5,temp)*(1.-smoothstep(.77,1.,v.y))*(.8+.14*h));
    #include <colorspace_fragment>
   }`}));return n.frustumCulled=!1,n}function Oe(e,t){let n=Te(e,t),r=De(e,t),i=Ee(e,t),a=new h(16727310,0);a.position.copy(ce(-4,1,-7)),e.add(a);let o=new C(4455167),s=new C(16730635);return({t:e,low:t,kick:c})=>{n.visible=e>10.9&&e<40.42,r.visible=e>51.7&&e<68.4,a.color.copy(s).lerp(o,e<40.42?1:F(e,63,67)),a.intensity=(1.95+c*.61)*(I(e,11,14,34,40)+I(e,51,55,66,69)),i(e,t)}}function ke(){let e=new m,t=de(),n=fe(t),r=_e(e,n,t),i=pe(e,n,t),a=be(e,n),o=e.children.length;ve(e,n,t);let s=Q(e,t,e.children.slice(o)),c=ye(e,n,t),u=we(e,t),d=Oe(e,t),f=new C(`#2e1d82`),p=new C(`#ff9f3a`),h=new C(`#ff9bbd`),g=new C(`#681329`),_=new C(`#064563`);function v(e){let{t:n,kick:o,beat:l,low:m}=e,v=G(n,40.42,41.73),y=Number(n>=40.42),b=n<40.42?0:Math.exp(-(n-40.42)*2.8),x=G(n,66.1,69.8);t.time.value=n,t.punch.value=o,t.night.value=y,t.dive.value=x,t.mist.value.copy(h).lerp(f,I(n,10.96,13.8,24.09,27.86)).lerp(p,I(n,24.04,27.35,34.36,37.18)).lerp(g,y).lerp(_,x),d(e),i(n,o,y,b,l),a(n,l,o),s(n,l,o,m),r(n,o,v),c.update(n),u(n,o,m)}return{scene:e,ready:c.ready,update:v,spawn(e,t){t.set(0,.01,8.35)},focus(e,t){t.set(0,6.1,-9)},ground(e,t){t.z=Math.max(-3.2,t.z);let n=Math.hypot(t.x,t.z);n>10.56&&(t.x*=10.56/n,t.z*=10.56/n),t.z<.3&&(t.x=l.clamp(t.x,-10.07,10.07)),t.y=.01},takeover(e){return e<4.4||e>=12.4&&e<17.11||e>=27.85&&e<32.7||e>=51.65&&e<56.8||e>=36.81&&e<46.7||e>65.45},director:Ae}}function Ae({t:e,aspect:t,kick:n},r){function i(e,i,a,o,s,c,l,u=0){r.position.set(e,i,a),r.lookAt(o,s,c),r.rotateZ(u),r.fov=Math.min(88,l+(t<1?17*(1-t):0)+n*.48)}if(e<6.18){let t=G(e,0,6.18);i((1-t)*-9,3.8+17*(1-t),8+12*(1-t),0,5.8,-10,62-t*12,(1-t)*.69)}else if(e<11.92){let t=G(e,6.18,11.92);i(5.2-8*t,6.81+1.6*t,.34+1.9*t,0,7.44,-9,45-t*6,-.063+t*.087)}else if(e<17.11){let t=G(e,11.92,17.11);i(-12+22*t,3.13+4.4*t,10+Math.sin(t*Math.PI)*8,0,6,-9,61+10*Math.sin(t*Math.PI),.09-.18*t)}else if(e<23.85){let t=G(e,17.11,23.85),n=t*1.72-.93;i(Math.sin(n)*19,21-13*t,Math.cos(n)*20-3,0,2.1+4*t,-4,63,-.12*Math.cos(t*Math.PI))}else if(e<28.16){let t=G(e,23.85,28.16);i(-5+9*t,3.6+2.25*t,2.2+t*4,0,6.7,-9,49+.8*t,.04)}else if(e<34.35){let t=G(e,28.16,34.35);i(11*Math.cos(t*Math.PI),10.2-6.1*t,18-2*t,0,8.2,-10,69,-.19+.41*t)}else if(e<40.42){let t=G(e,34.35,40.42);i(-3+3*t,6+t,8-5.3*t,0,7.25,-9,54-6*t,.041*(1-t))}else if(e<44.05){let t=1-Math.exp(-(e-40.42)*1.79);i(t*2,7-t*2.4,2.7+t*15,0,7.25+t*3,-10,48+20*t,.155*Math.sin(t*Math.PI))}else if(e<48.65){let t=G(e,44.05,48.65);i(3.63-7*t,2.4+2.55*t,-1.6+t*.64,0,7.95,-9,41+.67*t,-.057)}else if(e<55.52){let t=G(e,48.65,55.52),n=2.84*t-1.42;i(Math.sin(n)*18.4,12+17*Math.sin(t*Math.PI),17*Math.cos(n)+4,0,6+6*t,-4,69,.15*Math.sin(t*L))}else if(e<60.6){let t=G(e,55.52,60.6);i(-6.3+2.8*t,4+4*t,4.2-t*3,0,6.6,-9,48,.036)}else if(e<65.45){let t=G(e,60.6,65.45);i(8-14*t,5+3*t,16+t*5,0,17.6-t*7,-14,74,-.094+.19*t)}else{let t=G(e,65.45,70.66);i(-6+11*t,4-3.1*t,18-14*t,0,6.7+8*t,-9,59+12*t,.096-t*.28)}}export{ke as buildPop};