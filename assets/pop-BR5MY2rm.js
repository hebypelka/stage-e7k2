import{D as e,E as t,H as n,L as r,O as i,Q as a,U as o,_ as s,at as c,b as l,c as u,d,et as f,f as p,ft as m,g as h,h as g,ht as _,j as v,k as y,l as b,m as x,mt as S,o as C,ot as w,p as T,pt as E,q as D,r as O,s as ee,st as k,t as te,tt as ne,u as A,ut as j,vt as re,w as M,x as N,z as P}from"./three-CELYSnVo.js";import{_ as ie,a as ae,b as F,f as oe,g as se,l as ce,s as le,t as I,v as ue}from"./index-BV82ij3W.js";var L=Math.PI*2,R=`#211331`,z=`#fff6db`,B=`#ffcb21`,V=`#ff2868`,H=`#25f6ce`,U=`#cfff19`,W=`#8353fe`,G=(e,t,n)=>P.smoothstep(e,t,n);function de(){return{night:{value:0},time:{value:0},punch:{value:0},dive:{value:0},mist:{value:new g(`#ff9ab9`)}}}function K(e,t){let n=document.createElement(`canvas`);n.width=n.height=e,t(n.getContext(`2d`));let r=new p(n);return r.colorSpace=c,r.anisotropy=4,r}var q=`
  uniform vec3 mist;
  uniform float dive;
  vec3 air(vec3 color, float dist) {
    return mix(color, mist, clamp(smoothstep(18.,158.,dist)*.92+dive*(1.-exp(-dist*.11)),0.,1.));
  }
`;function fe(e){return new k({uniforms:e,vertexShader:`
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
      }`})}var J=class{parts=[];add(e,t,n=t){for(let[r,i]of[[`dayColor`,t],[`nightColor`,n]]){let t=new g(i),n=e.attributes.position.count,a=new A(new Float32Array(n*3),3);for(let e=0;e<n;e++)a.setXYZ(e,t.r,t.g,t.b);e.setAttribute(r,a)}this.parts.push(e)}blob(e,t,n,r=n,i=0,a=16){this.add(new j(1,a,Math.ceil(a*.68)).scale(...t).rotateZ(i).translate(...e),n,r)}ring(e,t,n,r,i=r,a=!1,o=56){this.add(new S(t,n,10,o).rotateX(a?Math.PI/2:0).translate(...e),r,i)}tube(e,t,n,r=n,i=20){this.add(new _(new T(e.map(e=>new re(...e))),i,t,8),n,r)}mesh(e){let t=O(this.parts);return this.parts.forEach(e=>e.dispose()),this.parts.length=0,new n(t,e)}};function Y(e){return K(1024,t=>{t.scale(2,2),t.translate(256,256),t.lineJoin=`round`,t.lineCap=`round`;let n=e?`#140e24`:R,r=e?U:z,i=(e,n,r,i,a,o=0)=>{t.fillStyle=a,t.beginPath(),t.ellipse(e,n,r,i,o,0,L),t.fill()},a=(e,r,i=0)=>{let a=new Path2D(e);t.fillStyle=r,t.fill(a),i&&(t.strokeStyle=n,t.lineWidth=i,t.stroke(a))};for(let r of[-1,1]){t.save(),t.scale(r,1),i(137,28,40,26,e?`#7239ed`:`#ff7935`,-.2);for(let t=0;t<3;t++)i(117+17*t,29-t*2,4,11,e?V:z,.38);e?(a(`M 28 -21 Q 41 -87 155 -101 Q 134 16 28 -21Z`,U,7),i(82,-52,10,38,n,.19),i(99,-65,7,8,z),a(`M 141 -86 L 180 -113 L 135 -49Z`,U)):(i(75,-55,48,69,n,-.17),i(59,-80,15,20,z,.14),i(92,-42,7,9,z),a(`M 40 -136 Q 98 -193 134 -108 Q 83 -150 40 -136Z`,n)),t.restore()}a(`M -132 44 Q 0 90 132 27 C 112 182 -79 213 -132 44Z`,n,8),a(`M -56 129 Q -39 97 1 112 Q 44 87 70 115 Q 7 172 -56 129Z`,V),a(`M -121 53 Q 7 95 122 39 Q 114 99 0 103 Q -97 105 -121 53Z`,r,5);for(let e=-2;e<=2;e++)a(`M `+e*33+` `+(68-e*3-e*e*3)+` l 5 0 l -3 34Z`,n);e&&(a(`M -105 71 L -61 91 L -79 132Z M 111 59 L 90 118 L 66 83Z`,z,4),a(`M -23 5 C -12 -3 13 -4 23 5 L 0 25Z`,V,3))})}function pe(e,r,i){let o=new t;e.add(o);let s=new J;s.blob([0,0,0],[13,12.4,8.5],B,`#35205c`,0,48);let c=new J;for(let e=0;e<14;e++){let t=L*e/14;c.blob([Math.sin(t)*13,Math.cos(t)*13,-1],[3.85,6.8,3.8],e%2?`#ff3e86`:`#ff74ad`,e%2?U:`#48eaba`,-t)}let l=c.mesh(r),u=new J;for(let e of[-1,1]){u.add(new h(5.6,13,16).rotateZ(-e*.41).translate(9*e,11,0),B,`#261440`),u.add(new h(3,8.1,14).rotateZ(-e*.41).translate(9.4*e,11.3,2.4),V,V);for(let t=0;t<3;t++)u.tube([[9*e,-1.7-t*.8,5],[14*e,-.6-t*1.7,6],[(19-t)*e,.3-t*2.7,5]],.22,R,U,9)}let d=u.mesh(r),f=new a(1,1,44,32),p=f.attributes.position;for(let e=0;e<p.count;e++){let t=p.getX(e)*2.65,n=p.getY(e)*2.47;p.setXYZ(e,13.09*Math.sin(t)*Math.cos(n),12.49*Math.sin(n),8.59*Math.cos(t)*Math.cos(n))}let m=new n(f,new k({uniforms:{...i,day:{value:Y(!1)},dark:{value:Y(!0)}},vertexShader:`varying vec2 v; varying float dist;
      void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.); dist=length(p.xyz); gl_Position=projectionMatrix*p;}`,fragmentShader:q+`
      varying vec2 v; varying float dist; uniform sampler2D day,dark; uniform float night;
      void main(){
        vec4 col=night<.5?texture2D(day,v):texture2D(dark,v);
        if(col.a<.5)discard;
        gl_FragColor=vec4(air(col.rgb,dist),1.);
        #include <colorspace_fragment>
      }`}));o.add(l,d,s.mesh(r),m);let g=new J;g.blob([0,0,0],[3.6,3.5,2.2],z,`#7443db`,0,24),g.blob([-2.8,-.4,1.35],[1.55,2.48,1.58],z,`#8e5aff`,.66),g.blob([-1.85,4,0],[1.6,4.2,1.65],z,`#9762ff`,.31),g.blob([1.54,4,0],[1.55,4.6,1.59],z,`#9762ff`,-.32),g.blob([2.66,1.25,1.16],[1.4,1.89,1.41],z,`#8e5aff`,-.2),g.ring([0,-3,0],2.22,.81,V,U,!0),g.blob([.1,.2,2],[1,1,.45],V,U);let _=g.mesh(r),v=_.clone();return e.add(_,v),(e,t,n,r,i)=>{if(o.visible=_.visible=v.visible=e<40.42,!o.visible)return;let a=Math.cos(L*i),s=Math.cos(Math.PI*i),c=G(e,6,16)-G(e,25,35),u=G(e,36.8,40.4)*(1-n),f=G(e,40.42,41.8);o.position.set(Math.sin(i*L/16)*c*17,13-1.42*a+5*c+3*u,-40-9*c),o.rotation.set(.16+.05*a,-.31*c*Math.sin(i*L/16),.14*s+f*L),o.scale.setScalar((.86+.045*t+.12*n)*(1-.5*u+.22*r)),l.rotation.z=i*L/56+f*Math.PI,l.scale.setScalar(1-.17*n+.04*t),d.scale.setScalar(.001+n);for(let e=0;e<2;e++){let r=e===0?1:-1,i=e===0?_:v;i.position.set(r*(19+1.1*s+3*c),7-1.96*a+.61*r*s,-24+2*a),i.rotation.set(-.19,-r*.45,r*(.42+.24*s+f*L));let o=.87+.22*t+.15*n;i.scale.set(r*o,o,o)}}}function me(){return K(1024,e=>{e.lineWidth=5;for(let t=0;t<8;t++){e.save(),e.translate(t%4*256,Math.floor(t/4)*512),e.fillStyle=`#bab4c4`,e.fillRect(0,0,256,512),e.fillStyle=`#fff9df`,e.fillRect(3,3,242,506),e.fillStyle=R,e.fillRect(0,0,255,12),e.fillRect(0,0,6,512),e.fillRect(248,0,8,512);let n=2+t%4,r=5+t%3;for(let i=0;i<r;i++){let a=208/n,o=377/r;e.fillStyle=`#a5a0b7`,e.fillRect(9,i*o+103,238,8);for(let r=0;r<n;r++){let n=r*a+28,s=i*o+119;e.fillStyle=R,e.beginPath(),e.roundRect(n,s,a-9,o-22,t%2?2:11),e.fill(),e.fillStyle=(i*17+r*37+t)%7<2?`#ffffa9`:`#706286`,e.fillRect(n+4,s+6,a-19,o-34),e.fillStyle=`#d5ccff`,e.fillRect(n+4,s+6,a-19,4)}}e.fillStyle=R,e.fillRect(16,25,224,67),e.font=`900 48px Arial`,e.textBaseline=`middle`,e.textAlign=`center`,e.fillStyle=z,e.fillText([`POP!`,`SODA`,`★ ★ ★`,`WOW`,`GONE`,`FM`,`♥ ♥ ♥`,`000`][t],128,62,204),e.restore()}})}function he(e,t){let n=new v(new b,new k({uniforms:{...t,atlas:{value:me()}},vertexShader:`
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
      }`}),520),r=[],i=[],a=127,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;for(let e=0;e<520;e++){let t=new g([z,`#ff7388`,`#ffca4f`,`#73faf1`,`#977fff`,`#ff78d3`][Math.floor(o()*6)]);n.setColorAt(e,t),r.push(...new g([U,`#983cf7`,V,`#00cee3`,`#5546cf`,`#ca4ea7`][Math.floor(o()*6)]).toArray()),i.push(e%40*L/40,Math.floor(e/40)*17,13+o()*36,Math.floor(o()*8))}n.geometry.setAttribute(`spec`,new y(new Float32Array(i),4)),n.geometry.setAttribute(`tintB`,new y(new Float32Array(r),3)),n.frustumCulled=!1,e.add(n)}function X(e,r,i){let a=new t;e.add(a);let o=[],s=[],c=[];for(let e=0;e<=360;e++){for(let t=0;t<2;t++){let n=e/360,r=n*L*1.64,i=39+(t-.5)*8+6*Math.cos(3*r);o.push(i*Math.sin(r),i*Math.cos(r),n*166-117),s.push(t,n)}let t=2*e;e>0&&c.push(t-2,t-1,t,t,t-1,t+1)}let l=new d;l.setAttribute(`position`,new M(o,3)),l.setAttribute(`uv`,new M(s,2)),l.setIndex(c);let u=new n(l,new k({uniforms:r,side:2,vertexShader:`varying vec2 v;varying float dist;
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
      }`}));return a.add(u),a.position.y=8,(e,t)=>{a.rotation.z=(i>0?0:Math.PI)+e*.114+t*L*.61,a.rotation.x=.12*Math.sin(e*.31)}}function ge(e,t){let n=new J;n.blob([-2.2,-1,0],[2.7,2.52,2.7],V,`#0ffeb6`,0,24),n.blob([2.4,-1.7,-.5],[2.7,2.5,2.7],`#fc4160`,U,0,24),n.blob([-3.3,.28,2],[.6,.33,.13],z,z,.58),n.blob([1.3,-.56,1.61],[.64,.35,.17],z,z,.6);for(let e of[-1,1])n.tube([[2.24*e,.6,0],[1.82*e,3.54,0],[0,6.6,0]],.22,R,W);n.blob([2.21,6.8,0],[2.86,1.03,1],H,`#ff38b2`,.31);let r=n.mesh(t),i=new J;i.blob([0,0,0],[2.38,2.38,2.38],z,W);for(let e=-1;e<2;e++)i.ring([0,e*1.07,0],e===0?2.16:1.88,.47,V,U,!0,20);for(let e of[-1,1])i.add(new h(1.7,2.34,7).rotateZ(e*Math.PI/2).translate(3.2*e,0,0),B,H);let a=i.mesh(t),o=new D,s=[new v(r.geometry,t,10),new v(a.geometry,t,18)];for(let t of s)t.frustumCulled=!1,t.instanceMatrix.setUsage(N),e.add(t);return(e,t,n)=>{for(let e of s)e.count=0;for(let r=0;r<28;r++){let i=o,a=r*2.39996+e*.26+n*Math.PI,c=(r*43.7+e*4.8+Math.max(0,e-40.42)*6)%147-91,l=31+4*Math.sin(r+e*.45);i.position.set(l*Math.sin(a),9+l*Math.cos(a),c),i.rotation.set(.28*Math.sin(a),Math.sin(e+r)*.75,a*.53),i.scale.setScalar((.81+.16*Math.sin(r*2)+t*.071)*G(c,-91,-83)*(1-G(c,48,56))+.001);let u=s[r%3?1:0];i.updateMatrix(),u.setMatrixAt(u.count++,i.matrix)}for(let e of s)e.instanceMatrix.needsUpdate=!0}}function _e(e,t,r){let i=new n(new j(640,32,20),new k({uniforms:r,side:1,depthWrite:!1,vertexShader:`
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
      }`}));i.renderOrder=-10,e.add(i);let a=e.children.length;he(e,r);let o=X(e,r,1),s=X(e,r,-1),c=ge(e,t),l=e.children.slice(a);return(e,t,n)=>{for(let t of l)t.visible=e<40.42;e>=40.42||(o(e,n),s(e,n),c(e,t,n))}}function Z(e){return K(1024,t=>{t.translate(512,512);let n=e?W:V,r=e?`#352052`:`#ffb1b8`,i=e?U:B,a=(e,n,r=0,i=0)=>{t.fillStyle=n,t.beginPath(),t.arc(r,i,e,0,L),t.fill()},o=(e,n,r,i)=>{t.beginPath();for(let i=0;i<e*2;i++){let a=i*Math.PI/e,o=i%2?n:r;t.lineTo(Math.cos(a)*o,Math.sin(a)*o)}t.closePath(),t.fillStyle=i,t.fill()};t.fillStyle=R,t.fillRect(-512,-512,1024,1024),a(484,i),a(479,R),a(467,n),a(421,R);for(let e=0;e<60;e++)t.rotate(L/60),a(e%5?7:13,R,0,444),a(e%5?5:10,e%5?z:i,0,444);a(410,r);for(let e=0;e<24;e++)t.rotate(L/24),t.beginPath(),t.moveTo(0,0),t.lineTo(-54,402),t.lineTo(0,408),t.fillStyle=n,t.fill();t.save(),t.rotate(-.11),o(15,324,235,R),o(15,307,224,z),o(15,289,209,i),a(168,R),a(160,n);for(let e=0;e<3;e++)t.lineJoin=`round`,t.lineWidth=28,t.textBaseline=`middle`,t.font=`italic 1000 126px Arial`,t.textAlign=`center`,t.fillStyle=e===2?z:R,t.strokeStyle=e===0?z:R,t.lineWidth=e===0?43:25,e<2&&t.strokeText(`GONE.Fludd`,0,22-7*e,689),t.fillText(`GONE.Fludd`,0,22-7*e,689);t.restore(),a(165,R,0,-290),a(151,i,0,-290),a(143,R,0,-290)})}function ve(e,t,r){let i=new J;i.add(new s(15.85,14.95,1.51,84).translate(0,-.8,0),V,W),i.ring([0,-.32,0],15.69,.32,z,U,!0,96),i.ring([0,-1.23,0],15.17,.54,R,R,!0,96),i.ring([0,-1.86,0],14.1,.42,H,V,!0,96),i.blob([0,-2.35,0],[14.5,2.1,14.5],V,W,0,32),i.add(new s(4.95,5.08,1.51,64).translate(0,.76,-9),R),i.ring([0,.27,-9],5.03,.22,B,V,!0),i.ring([0,1.23,-9],5,.22,V,H,!0),i.ring([0,1.46,-9],4.94,.13,z,U,!0);for(let e=0;e<5;e++)i.ring([0,1.49,-9],4.42-e*.38,.052,`#926387`,W,!0);i.add(new s(2.6,2.6,.062,56).translate(0,1.512,-9),B,W);for(let e of[-1,1]){i.tube([[e*13,.63,6],[e*14,1.37,.5],[e*11.9,1.63,-7],[e*8.6,1.07,-11]],.18,z,H),i.tube([[e*13,0,6],[e*14,.74,.5],[e*11.9,1,-7],[e*8.6,.44,-11]],.72,V,W);for(let t=0;t<3;t++){let n=e*(7.45+t*2.52),r=-9.93+t*3.31;i.add(new s(1.47,1.6,1.27,20).translate(n,.7,r),R),i.ring([n,1.05,r],1.46,.21,z,U,!0,26),i.blob([n,1.46,r],[1.45,.82,1.45],t%2?V:B,t%2?H:V),i.ring([n,1.91,r],1.16,.11,R,R,!0,24)}}let a=new n(new x(15.82,96),new k({uniforms:{...r,day:{value:Z(!1)},dark:{value:Z(!0)}},vertexShader:`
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
      }`}));a.rotation.x=-Math.PI*.5,a.position.y=.006;let c=i.mesh(t);e.add(c,a);let l=new n(new x(1,32),new o({color:2362675,transparent:!0,opacity:.54,depthWrite:!1}));l.scale.set(1.89,1.13,1),l.rotation.x=-Math.PI*.5,l.position.set(.13,1.558,-9),e.add(l)}function ye(t,i,a){let o=new J;o.add(new s(.025,.027,.207,8).translate(0,.04,0),R,R),o.ring([0,.084,0],.025,.004,V,U,!0,12),o.blob([0,.16,0],[.052,.056,.052],z,U);let c=o.mesh(i);c.position.set(0,.085,.025),c.rotation.set(Math.PI*.55,0,-.25);let d=new l(`#fff0df`,2.24);d.position.set(-6,13,9);let f=new l(`#9cdcff`,2.62);f.position.set(7,4,-10),t.add(d,f,new e(`#fff0f8`,`#ffa4bb`,1.45));let p=[],m=new te().loadAsync(le(`models/fludd_artist.glb`)).then(e=>{let i=C.findByName(e.animations,`FluddShow`);if(!i)throw Error(`Missing FluddShow`);for(let e of i.tracks)e.name=e.name.replace(/^([^.]+?)(?:_\d+)?\./,`$1.`);for(let t of[`fludd_void`,`fludd_zeros`]){let o=e.scene.getObjectByName(t);o.traverse(e=>{e instanceof u&&(e.name=e.name.replace(/(_\d+|\.\d+)$/,``))}),ae(o,t===`fludd_zeros`),o.traverse(e=>{if(!(e instanceof n))return;e.frustumCulled=!1;let t=e.material;t.name===`void_hair`&&t.color.set(5517883),t.name===`zeros_hair`&&t.color.set(2363940),t.name===`zeros_chrome`&&(t.metalness=.83),t.map&&(t.map.anisotropy=4),t.onBeforeCompile=e=>{e.uniforms.popNight=a.night,e.uniforms.popDive=a.dive,e.uniforms.popMist=a.mist,e.fragmentShader=`uniform float popNight,popDive; uniform vec3 popMist;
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
            `)}}),o.getObjectByName(`hand_R`)?.add(c.clone());let s=new ee(o),l=s.clipAction(i);l.setLoop(r,1),l.clampWhenFinished=!0,l.play(),p.push({model:o,mixer:s})}e.scene.position.set(0,1.554,-9),e.scene.scale.setScalar(4.8),t.add(e.scene),h(a.time.value)});function h(e){for(let t=0;t<p.length;t++){let{model:n,mixer:r}=p[t];n.visible=e>=40.42==(t===1),n.visible&&r.setTime(Math.min(70.66,Math.max(0,e)))}}return{ready:m,update:h}}function be(e,t){let n=new J;n.blob([0,0,0],[1.9,.84,.84],z),n.blob([1.34,0,0],[.96,.68,.68],V),n.ring([0,0,.79],.41,.1,R),n.blob([0,0,.8],[.37,.37,.11],H);for(let e of[-1,1])n.blob([-1.38,e*.72,0],[.49,.95,.18],V,V,.67*e);n.add(new h(.58,5,12).rotateZ(Math.PI/2).translate(-4,0,0),B),n.blob([-2,0,0],[1,.5,.5],H);let r=n.mesh(t);n.blob([0,0,0],[1,1,1],B);for(let e of[-1,1])n.blob([e*.32,0,.94],[.09,.24,.08],R),n.blob([e*.49,-.19,.86],[.15,.067,.06],V);n.ring([0,0,0],1.53,.125,H,H,!0),n.ring([0,0,0],1.8,.044,z,z,!0);let i=n.mesh(t),a=Array.from({length:16},(t,n)=>{let a=n<6?r.clone():i.clone();return e.add(a),a});return(e,t,n)=>{a.forEach((r,i)=>{let a=i%2?1:-1;if(i<6){let t=(e-10.9-i*1.35)/5.2;if(r.visible=t>=0&&t<1,!r.visible)return;r.position.set(a*(112*t-56),9+i%3*3+5*Math.sin(L*t),-21-i%3*6),r.rotation.set(0,a<0?Math.PI:0,.28*Math.cos(L*t)),r.scale.set(1+.2*n,1,1)}else{let o=(i-6)*.52,s=G(e,22+o,25+o),c=G(e,31+o*.66,33+o*.66);if(r.visible=s>0&&c<1,!r.visible)return;r.position.set(a*(7+(i-6)*2.1+3*Math.sin(e+i)),-7+s*(13+i%4*2)+30*c+Math.cos(Math.PI*t+i%2*Math.PI),-19-i%3*7),r.rotation.set(.38,.28*Math.sin(i+e),a*.39*Math.cos(Math.PI*t*.5)),r.scale.setScalar((1.55+i%3*.55)*(1+.12*n))}})}}var xe=`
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
`;function Q(e,r,i){let o=new t;e.add(o);for(let e of i)if(e instanceof n&&e.material.uniforms?.dark){let t=e.material;t.fragmentShader=t.fragmentShader.replace(`gl_FragColor=vec4(col,1.);`,`
      float h=dot(col,vec3(.45,.44,.28));
      col=mix(col,vec3(h*1.62,h*h*.34,h*h*.042+.012)+vec3(.47,.042,0.)*pow(halo*2.,16.),night);
      gl_FragColor=vec4(col,1.);`)}function c(e,t=!1){return new k({uniforms:{...r},side:2,transparent:t,depthWrite:!t,blending:t?2:1,vertexShader:`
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
      }`})}let l=new n(new a(340,340),c(`
    vec2 p=w.xz*.21;
    float g=noise(p*.43+t*.11);
    float h=noise(p+g)+.31*noise(4.*p+t*.18)+.13*noise(10.*p-t*.4);
    col=heat(.9-abs(h-.64)*3.+.15*punch);
    col=mix(col,vec3(.66,.042,.013),smoothstep(24.,117.,length(w)));
  `));l.rotation.x=-Math.PI*.5,l.position.y=-4.5,o.add(l);let u=new n(new a(62,62),c(`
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
  `));u.position.set(0,20,-68),o.add(u);let p=new s(3.2,28,26,84,20,!0),m=p.attributes.position;for(let e=0;e<m.count;e++){let t=e%85*L/84,n=Math.floor(e/85)/20,r=(.72+.28*n)*(1+.12*Math.sin(13*t)+.06*Math.sin(29*t+n*3)+.04*Math.sin(e%85*15));m.setXYZ(e,m.getX(e)*r,m.getY(e)+1.4*Math.cos(7*t)+.59*Math.sin(e%85*31),m.getZ(e)*r)}let g=c(`
    float h=v.y;
    float a=atan(w.z,w.x);
    vec2 p=vec2(v.x*67.,h*6.);
    float n=noise(p+vec2(.0,t*.84))+.39*noise(w.xz*1.2);
    float line=abs(sin(v.x*37.6991+sin(h*5.+a)*.68+n*.42));
    col=heat(max((.31+.11*h-line)*2.6+n*.25,1.-(1.-h)*12.)+.14*punch);
    col+=vec3(.21,.024,.021)*n*(.5+.45*cos(p.x*3.));
    col+=vec3(.65,.05,0.)*smoothstep(.66,1.,h);
  `),_=c(`
    vec2 p=vec2(v.x*2.-1.,v.y);
    float g=noise(vec2(p.x*4.,p.y*5.-t*3.8));
    float n=noise(vec2(p.x*8.,p.y*11.-t*6.));
    float d=1.-abs(p.x+.21*(n-.5)+.28*(g-.5))-p.y*.99;
    alpha=smoothstep(.15,.55,d+.41*g+.17*n-.33)*smoothstep(.0,.11,1.-v.y);
    col=heat((d+.4*g+.24*n-.3)*1.32);
  `,!0),y=new a(1,1).translate(0,.5,0),b=[];function x(e,t,r){let i=new n(y,_);i.position.set(e,t,r),i.rotation.y=Math.atan2(-e,-r),o.add(i),b.push(i)}for(let e=0;e<7;e++){let t=L*(e+.5)/7,r=e===0||e===6?55:65,i=new n(p,g);i.position.set(Math.sin(t)*r,6+Math.sin(e*15)*3,-Math.cos(t)*r),i.rotation.y=e,o.add(i),x(i.position.x,i.position.y+9,i.position.z)}for(let e of[-15,-9,9,15])x(e,.1,-12);let S=new h(2.4,1,5).translate(0,.5,0),C=c(`
    float f=fract(v.x*5.);
    col=heat(.05+pow(1.-v.y,3.)+pow(abs(f-.5)*2.,13.)*.8+v.y*v.y*.48);
    col+=vec3(.14,.02,.026)*fract(floor(v.x*5.)*.41);
  `),w=new v(S,C,48);w.frustumCulled=!1,o.add(w);let T=new D,E=new d;E.setAttribute(`position`,new A(new Float32Array(5400),3));let O=new f(E,new k({uniforms:{...r},transparent:!0,blending:2,depthWrite:!1,vertexShader:`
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
      void main(){gl_FragColor=vec4(1.,.51,.06,(1.-dive)*(1.-h)*(1.-smoothstep(.13,.5,length(gl_PointCoord-.5))));}`}));return O.frustumCulled=!1,o.add(O),(e,t,n,r)=>{if(o.visible=e>=40.42&&e<69.8,o.visible){E.setDrawRange(0,r?760:1800),b.forEach((t,r)=>{let i=r>=7,a=(i?G(e,54+(r-7)*.4,55+(r-7)*.4)*(1-G(e,64,66)):1)*(i?9:19)*(1+.4*n+.22*Math.sin(r+e*5));t.visible=a>.03,t.scale.set(i?5:14,a,1)});for(let r=0;r<48;r++){let i=r*L/48,a=22+4*Math.sin(r*19),o=G(e,45+3*Math.cos(i),47+3*Math.cos(i))*(1-G(e,65,68))*(9+6*Math.cos(r*13)+3*n+Math.cos(t*Math.PI+r));T.position.set(a*Math.sin(i),-5,a*Math.cos(i)),T.rotation.set(0,i,.23*Math.sin(r*12),`YXZ`),T.scale.y=Math.max(.001,o),T.updateMatrix(),w.setMatrixAt(r,T.matrix)}w.instanceMatrix.needsUpdate=!0}}}function Se(e,t){return K(512,n=>{n.translate(256,256),n.save(),n.scale(1,t?.58:1),n.lineJoin=`round`,n.beginPath();for(let e=0;e<32;e++){let t=e/32*L,r=e%2?174:232+12*Math.sin(17*e);n.lineTo(Math.cos(t)*r,Math.sin(t)*r)}n.closePath(),n.lineWidth=28,n.strokeStyle=z,n.stroke(),n.lineWidth=13,n.strokeStyle=R,n.stroke(),n.fillStyle=t?`#ff6004`:B,n.fill(),n.restore(),n.lineJoin=`round`,n.lineWidth=23,n.strokeStyle=R,n.font=`italic 1000 `+(t?141:300)+`px Arial`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=R,n.fillText(e,-5,24,440),n.strokeText(e,0,13,440),n.fillStyle=t?z:V,n.fillText(e,0,13,440)})}var $=[140.07,140.47,140.92,141.36,141.8,142.3];function Ce(e){let t=e+103.114;if(t<$[0]||t>=$[5])return null;let n=$.findIndex(e=>e>t)-1;return{digit:n+1,age:(t-$[n])/($[n+1]-$[n])}}function we(e,t){let r=[`1`,`2`,`3`,`4`,`5`,`FATHER!`].map((e,t)=>Se(e,t===5)),i=new m(new E({map:r[0],depthWrite:!1}));e.add(i);let s=new v(new a(1,.32),new o({side:2}),680),c=new D,l=[H,V,U,z,B,W].map(e=>new g(e));for(let e=0;e<s.count;e++)s.setColorAt(e,l[e%6]);s.frustumCulled=!1,s.instanceMatrix.setUsage(N),e.add(s);let u=new n(new S(1,.045,10,90),new o({color:16777215}));u.position.set(0,7,-14),e.add(u);let p=new n(new a(240,240,64,64),new k({uniforms:t,side:2,transparent:!0,opacity:.88,depthWrite:!1,vertexShader:`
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
      }`}));p.rotation.x=-Math.PI*.5,e.add(p);let h=K(64,e=>{e.strokeStyle=`white`,e.lineWidth=2,e.beginPath(),e.arc(32,32,28,0,L),e.stroke(),e.fillStyle=`white`,e.beginPath(),e.arc(20,19,6,0,L),e.fill()}),_=new Float32Array(540);for(let e=0;e<180;e++)_[e*3]=Math.sin(e*53.47)*20,_[e*3+1]=e*43.29%33,_[e*3+2]=Math.cos(e*14.319)*23;let y=new d;y.setAttribute(`position`,new A(_,3));let b=new f(y,new ne({map:h,size:1.04,transparent:!0,opacity:.6,depthWrite:!1}));return e.add(b),(e,t,n)=>{let a=e-40.42,o=Ce(e);if(i.visible=o!==null||a>=0&&a<3.62,i.visible){let e=o?o.digit-1:5,n=e===5?0:e%2?1:-1,s=o?.age??a;i.material.map=r[e],i.material.rotation=e===5?-.14:n*.21;let c=e===5?13*G(s,0,.39)*(1-G(s,2.88,3.62)):5.3+.64*Math.cos(s*L);i.scale.setScalar(c),i.position.set(n*5.7,e===5?16.1+.48*t:8,-12)}let l=e<36.81?e-4.45:-1;if(s.visible=l>=0&&l<10,s.visible){s.count=n?300:680;for(let e=0;e<s.count;e++){let t=l-e%13*.02,n=Math.max(0,t),r=e*2.39996323,i=(.8-Math.exp(-n*.7)*.8)*(12+e%32),a=t<=0?.001:(.27+.35*Math.sin(r)*Math.sin(r))*(1-G(n,7.3,9));c.position.set((e%2?4:-4)+Math.sin(r)*i,7+n*(5+e%13)-n*n*2.37,-9+Math.cos(r)*i),c.rotation.set(e+n*3.3,r+n*2.1,n*4.76+r),c.scale.setScalar(a),c.updateMatrix(),s.setMatrixAt(e,c.matrix)}s.instanceMatrix.needsUpdate=!0}u.visible=a>=0&&a<1.38,u.visible&&u.scale.setScalar(1+a*61),p.visible=e>64.3,b.visible=e>64.3,p.position.y=-9+G(e,64.3,70.5)*29,b.position.y=-32+G(e,64.3,70.5)*36}}function Te(e,t){let n=new b(1,1,1,1,5,1),r=[];for(let e=0;e<112;e++)r.push(e%16,Math.floor(e/16),e*.618033989%1);n.setAttribute(`plate`,new y(new Float32Array(r),3));let i=new v(n,new k({uniforms:t,vertexShader:`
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
  }`}),112);return i.frustumCulled=!1,e.add(i),i}function Ee(e,t){let n=ie(33),r=new v(new i(1,0),new k({uniforms:t,vertexShader:`varying vec3 n,p;varying float seed;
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
 }`}),435),a=new D,o=Array.from({length:435},(e,t)=>[t*2.39996,23+n()*46,n(),n()*4.1,n()*1.8+.28]);return r.frustumCulled=!1,e.add(r),r.instanceMatrix.setUsage(N),(e,t)=>{if(r.visible=e>51&&e<68,!r.visible)return;r.count=t?176:435;let n=e-51;for(let t=0;t<r.count;t++){let[i,s,c,l,u]=o[t],d=Math.max(0,n-l),f=d*(.098+c*.23)+i,p=-9+d*(10+8*c)-d*d*.77,m=s+d*1.31;a.position.set(ue(f)*m,p,oe(f)*m-6),a.rotation.set(i+d*c,f*1.76,d*1.36);let h=u*F(p,-8,2)*(1-F(p,53,92))*(1-F(e,63,68));a.scale.set(h,1.49*h,.78*h),a.updateMatrix(),r.setMatrixAt(t,a.matrix)}r.instanceMatrix.needsUpdate=!0}}function De(e,t){let n=se(e,new s(1,1,1,120,56,!0),new k({uniforms:t,side:2,transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}));return n.frustumCulled=!1,n}function Oe(e,t){let n=Te(e,t),r=De(e,t),i=Ee(e,t),a=new l(16727310,0);a.position.copy(ce(-4,1,-7)),e.add(a);let o=new g(4455167),s=new g(16730635);return({t:e,low:t,kick:c})=>{n.visible=e>10.9&&e<40.42,r.visible=e>51.7&&e<68.4,a.color.copy(s).lerp(o,e<40.42?1:F(e,63,67)),a.intensity=(1.95+c*.61)*(I(e,11,14,34,40)+I(e,51,55,66,69)),i(e,t)}}function ke(){let e=new w,t=de(),n=fe(t),r=_e(e,n,t),i=pe(e,n,t),a=be(e,n),o=e.children.length;ve(e,n,t);let s=Q(e,t,e.children.slice(o)),c=ye(e,n,t),l=we(e,t),u=Oe(e,t),d=new g(`#2e1d82`),f=new g(`#ff9f3a`),p=new g(`#ff9bbd`),m=new g(`#681329`),h=new g(`#064563`);function _(e){let{t:n,kick:o,beat:g,low:_}=e,v=G(n,40.42,41.73),y=Number(n>=40.42),b=n<40.42?0:Math.exp(-(n-40.42)*2.8),x=G(n,66.1,69.8);t.time.value=n,t.punch.value=o,t.night.value=y,t.dive.value=x,t.mist.value.copy(p).lerp(d,I(n,10.96,13.8,24.09,27.86)).lerp(f,I(n,24.04,27.35,34.36,37.18)).lerp(m,y).lerp(h,x),u(e),i(n,o,y,b,g),a(n,g,o),s(n,g,o,_),r(n,o,v),c.update(n),l(n,o,_)}return{scene:e,ready:c.ready,update:_,spawn(e,t){t.set(0,.01,8.35)},focus(e,t){t.set(0,6.1,-9)},ground(e,t){t.z=Math.max(-3.2,t.z);let n=Math.hypot(t.x,t.z);n>10.56&&(t.x*=10.56/n,t.z*=10.56/n),t.z<.3&&(t.x=P.clamp(t.x,-10.07,10.07)),t.y=.01},takeover(e){return e<4.4||e>=12.4&&e<17.11||e>=27.85&&e<32.7||e>=51.65&&e<56.8||e>=36.81&&e<46.7||e>65.45},director:Ae}}function Ae({t:e,aspect:t,kick:n},r){function i(e,i,a,o,s,c,l,u=0){r.position.set(e,i,a),r.lookAt(o,s,c),r.rotateZ(u),r.fov=Math.min(88,l+(t<1?17*(1-t):0)+n*.48)}if(e<6.18){let t=G(e,0,6.18);i((1-t)*-9,3.8+17*(1-t),8+12*(1-t),0,5.8,-10,62-t*12,(1-t)*.69)}else if(e<11.92){let t=G(e,6.18,11.92);i(5.2-8*t,6.81+1.6*t,.34+1.9*t,0,7.44,-9,45-t*6,-.063+t*.087)}else if(e<17.11){let t=G(e,11.92,17.11);i(-12+22*t,3.13+4.4*t,10+Math.sin(t*Math.PI)*8,0,6,-9,61+10*Math.sin(t*Math.PI),.09-.18*t)}else if(e<23.85){let t=G(e,17.11,23.85),n=t*1.72-.93;i(Math.sin(n)*19,21-13*t,Math.cos(n)*20-3,0,2.1+4*t,-4,63,-.12*Math.cos(t*Math.PI))}else if(e<28.16){let t=G(e,23.85,28.16);i(-5+9*t,3.6+2.25*t,2.2+t*4,0,6.7,-9,49+.8*t,.04)}else if(e<34.35){let t=G(e,28.16,34.35);i(11*Math.cos(t*Math.PI),10.2-6.1*t,18-2*t,0,8.2,-10,69,-.19+.41*t)}else if(e<40.42){let t=G(e,34.35,40.42);i(-3+3*t,6+t,8-5.3*t,0,7.25,-9,54-6*t,.041*(1-t))}else if(e<44.05){let t=1-Math.exp(-(e-40.42)*1.79);i(t*2,7-t*2.4,2.7+t*15,0,7.25+t*3,-10,48+20*t,.155*Math.sin(t*Math.PI))}else if(e<48.65){let t=G(e,44.05,48.65);i(3.63-7*t,2.4+2.55*t,-1.6+t*.64,0,7.95,-9,41+.67*t,-.057)}else if(e<55.52){let t=G(e,48.65,55.52),n=2.84*t-1.42;i(Math.sin(n)*18.4,12+17*Math.sin(t*Math.PI),17*Math.cos(n)+4,0,6+6*t,-4,69,.15*Math.sin(t*L))}else if(e<60.6){let t=G(e,55.52,60.6);i(-6.3+2.8*t,4+4*t,4.2-t*3,0,6.6,-9,48,.036)}else if(e<65.45){let t=G(e,60.6,65.45);i(8-14*t,5+3*t,16+t*5,0,17.6-t*7,-14,74,-.094+.19*t)}else{let t=G(e,65.45,70.66);i(-6+11*t,4-3.1*t,18-14*t,0,6.7+8*t,-9,59+12*t,.096-t*.28)}}export{ke as buildPop};