import{A as e,C as t,O as n,T as r,V as i,d as a,g as o,h as s,it as c,l,ot as u}from"./three-CNVq4W5j.js";import{Sculpture as d,TAU as f,acid as p,aqua as m,atmospheric as h,ink as g,milk as _,paint as v,red as y,smooth as b,violet as x,yellow as S}from"./popArt-JOV1EbD_.js";function C(){return v(1024,e=>{e.lineWidth=5;for(let t=0;t<8;t++){e.save(),e.translate(t%4*256,Math.floor(t/4)*512),e.fillStyle=`#bab4c4`,e.fillRect(0,0,256,512),e.fillStyle=`#fff9df`,e.fillRect(3,3,242,506),e.fillStyle=g,e.fillRect(0,0,255,12),e.fillRect(0,0,6,512),e.fillRect(248,0,8,512);let n=2+t%4,r=5+t%3;for(let i=0;i<r;i++){let a=208/n,o=377/r;e.fillStyle=`#a5a0b7`,e.fillRect(9,i*o+103,238,8);for(let r=0;r<n;r++){let n=r*a+28,s=i*o+119;e.fillStyle=g,e.beginPath(),e.roundRect(n,s,a-9,o-22,t%2?2:11),e.fill(),e.fillStyle=(i*17+r*37+t)%7<2?`#ffffa9`:`#706286`,e.fillRect(n+4,s+6,a-19,o-34),e.fillStyle=`#d5ccff`,e.fillRect(n+4,s+6,a-19,4)}}e.fillStyle=g,e.fillRect(16,25,224,67),e.font=`900 48px Arial`,e.textBaseline=`middle`,e.textAlign=`center`,e.fillStyle=_,e.fillText([`POP!`,`SODA`,`★ ★ ★`,`WOW`,`GONE`,`FM`,`♥ ♥ ♥`,`000`][t],128,62,204),e.restore()}})}function w(t,r){let i=new e(new l,new c({uniforms:{...r,atlas:{value:C()}},vertexShader:`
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
        vec3 p=vec3(position.x*11.,-r,position.z*14.5+z);
        p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;
        p.y+=10.;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        dist=length(mv.xyz);
        vec2 shift=vec2(mod(spec.w,4.),floor(spec.w*.25));
        tex=(shift+.004+uv*.992)*vec2(.25,.5);
        base=mix(instanceColor,tintB,night)*(.72+.3*normal.z+.3*normal.y-.17*normal.x);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:h+`
      varying vec3 base;
      varying vec2 tex;
      varying float dist;
      uniform sampler2D atlas;
      void main(){
        vec3 dye=texture2D(atlas,tex).rgb;
        vec3 lit=mix(dye*base,dye,.46*(1.-dye.b));
        gl_FragColor=vec4(air(lit,dist),1.);
        #include <colorspace_fragment>
      }`}),520),a=[],o=[],u=127,d=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296;for(let e=0;e<520;e++){let t=new s([_,`#ff7388`,`#ffca4f`,`#73faf1`,`#977fff`,`#ff78d3`][Math.floor(d()*6)]);i.setColorAt(e,t),a.push(...new s([p,`#983cf7`,y,`#00cee3`,`#5546cf`,`#ca4ea7`][Math.floor(d()*6)]).toArray()),o.push(e%40*f/40,Math.floor(e/40)*17,13+d()*36,Math.floor(d()*8))}i.geometry.setAttribute(`spec`,new n(new Float32Array(o),4)),i.geometry.setAttribute(`tintB`,new n(new Float32Array(a),3)),i.frustumCulled=!1,t.add(i)}function T(e,n,o){let s=new r;e.add(s);let l=[],u=[],d=[];for(let e=0;e<=360;e++){for(let t=0;t<2;t++){let n=e/360,r=n*f*1.64,i=39+(t-.5)*8+6*Math.cos(3*r);l.push(i*Math.sin(r),i*Math.cos(r),n*166-117),u.push(t,n)}let t=2*e;e>0&&d.push(t-2,t-1,t,t,t-1,t+1)}let p=new a;p.setAttribute(`position`,new t(l,3)),p.setAttribute(`uv`,new t(u,2)),p.setIndex(d);let m=new i(p,new c({uniforms:n,side:2,vertexShader:`varying vec2 v;varying float dist;
      void main(){
        v=uv;vec4 p=modelViewMatrix*vec4(position,1.); dist=length(p.xyz);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:h+`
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
      }`}));return s.add(m),s.position.y=8,(e,t)=>{s.rotation.z=(o>0?0:Math.PI)+e*.114+t*f*.61,s.rotation.x=.12*Math.sin(e*.31)}}function E(e,t){let n=new d;n.blob([-2.2,-1,0],[2.7,2.52,2.7],y,`#0ffeb6`,0,24),n.blob([2.4,-1.7,-.5],[2.7,2.5,2.7],`#fc4160`,p,0,24),n.blob([-3.3,.28,2],[.6,.33,.13],_,_,.58),n.blob([1.3,-.56,1.61],[.64,.35,.17],_,_,.6);for(let e of[-1,1])n.tube([[2.24*e,.6,0],[1.82*e,3.54,0],[0,6.6,0]],.22,g,x);n.blob([2.21,6.8,0],[2.86,1.03,1],m,`#ff38b2`,.31);let r=n.mesh(t),i=new d;i.blob([0,0,0],[2.38,2.38,2.38],_,x);for(let e=-1;e<2;e++)i.ring([0,e*1.07,0],e===0?2.16:1.88,.47,y,p,!0,20);for(let e of[-1,1])i.add(new o(1.7,2.34,7).rotateZ(e*Math.PI/2).translate(3.2*e,0,0),S,m);let a=i.mesh(t),s=Array.from({length:28},(t,n)=>{let i=(n%3?a:r).clone();return e.add(i),i});return(e,t,n)=>{for(let r=0;r<s.length;r++){let i=s[r],a=r*2.39996+e*.26+n*Math.PI,o=(r*43.7+e*4.8+Math.max(0,e-40.42)*6)%147-91,c=31+4*Math.sin(r+e*.45);i.position.set(c*Math.sin(a),9+c*Math.cos(a),o),i.rotation.set(.28*Math.sin(a),Math.sin(e+r)*.75,a*.53),i.scale.setScalar((.81+.16*Math.sin(r*2)+t*.071)*b(o,-91,-83)*(1-b(o,48,56))+.001)}}}function D(e,t,n){let r=new i(new u(640,32,20),new c({uniforms:n,side:1,depthWrite:!1,vertexShader:`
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
        gl_FragColor=vec4(mix(color,mist,dive),1.);
        #include <colorspace_fragment>
      }`}));r.renderOrder=-10,e.add(r),w(e,n);let a=T(e,n,1),o=T(e,n,-1),s=E(e,t);return(e,t,n)=>{a(e,n),o(e,n),s(e,t,n)}}export{D as printCity};