import{R as e,T as t,V as n,Y as r,dt as i,f as a,ft as o,g as s,h as c,it as l,nt as u,ot as d,p as f,r as p,u as m,ut as h}from"./three-CNVq4W5j.js";var g=Math.PI*2,_=`#211331`,v=`#fff6db`,y=`#ffcb21`,b=`#ff2868`,x=`#25f6ce`,S=`#cfff19`,C=`#8353fe`,w=(t,n,r)=>e.smoothstep(t,n,r);function T(){return{night:{value:0},time:{value:0},punch:{value:0},dive:{value:0},mist:{value:new c(`#ff9ab9`)}}}function E(e,t){let n=document.createElement(`canvas`);n.width=n.height=e,t(n.getContext(`2d`));let r=new a(n);return r.colorSpace=u,r.anisotropy=4,r}var D=`
  uniform vec3 mist;
  uniform float dive;
  vec3 air(vec3 color, float dist) {
    return mix(color, mist, clamp(smoothstep(18.,158.,dist)*.92+dive*(1.-exp(-dist*.11)),0.,1.));
  }
`;function O(e){return new l({uniforms:e,vertexShader:`
      attribute vec3 dayColor, nightColor;
      varying vec3 base, n, eye;
      uniform float night;
      void main(){
        vec4 wp=modelMatrix*vec4(position,1.);
        base=mix(dayColor,nightColor,night);
        n=vec3(vec4(normalMatrix*normal,0.)*viewMatrix);
        eye=cameraPosition-wp.xyz;
        gl_Position=projectionMatrix*viewMatrix*wp;
      }`,fragmentShader:D+`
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
      }`})}var k=class{parts=[];add(e,t,n=t){for(let[r,i]of[[`dayColor`,t],[`nightColor`,n]]){let t=new c(i),n=e.attributes.position.count,a=new m(new Float32Array(n*3),3);for(let e=0;e<n;e++)a.setXYZ(e,t.r,t.g,t.b);e.setAttribute(r,a)}this.parts.push(e)}blob(e,t,n,r=n,i=0,a=16){this.add(new d(1,a,Math.ceil(a*.68)).scale(...t).rotateZ(i).translate(...e),n,r)}ring(e,t,n,r,i=r,a=!1,o=56){this.add(new h(t,n,10,o).rotateX(a?Math.PI/2:0).translate(...e),r,i)}tube(e,t,n,r=n,a=20){this.add(new i(new f(e.map(e=>new o(...e))),a,t,8),n,r)}mesh(e){let t=p(this.parts);return this.parts.forEach(e=>e.dispose()),this.parts.length=0,new n(t,e)}};function A(e){return E(1024,t=>{t.scale(2,2),t.translate(256,256),t.lineJoin=`round`,t.lineCap=`round`;let n=e?`#140e24`:_,r=e?S:v,i=(e,n,r,i,a,o=0)=>{t.fillStyle=a,t.beginPath(),t.ellipse(e,n,r,i,o,0,g),t.fill()},a=(e,r,i=0)=>{let a=new Path2D(e);t.fillStyle=r,t.fill(a),i&&(t.strokeStyle=n,t.lineWidth=i,t.stroke(a))};for(let r of[-1,1]){t.save(),t.scale(r,1),i(137,28,40,26,e?`#7239ed`:`#ff7935`,-.2);for(let t=0;t<3;t++)i(117+17*t,29-t*2,4,11,e?b:v,.38);e?(a(`M 28 -21 Q 41 -87 155 -101 Q 134 16 28 -21Z`,S,7),i(82,-52,10,38,n,.19),i(99,-65,7,8,v),a(`M 141 -86 L 180 -113 L 135 -49Z`,S)):(i(75,-55,48,69,n,-.17),i(59,-80,15,20,v,.14),i(92,-42,7,9,v),a(`M 40 -136 Q 98 -193 134 -108 Q 83 -150 40 -136Z`,n)),t.restore()}a(`M -132 44 Q 0 90 132 27 C 112 182 -79 213 -132 44Z`,n,8),a(`M -56 129 Q -39 97 1 112 Q 44 87 70 115 Q 7 172 -56 129Z`,b),a(`M -121 53 Q 7 95 122 39 Q 114 99 0 103 Q -97 105 -121 53Z`,r,5);for(let e=-2;e<=2;e++)a(`M `+e*33+` `+(68-e*3-e*e*3)+` l 5 0 l -3 34Z`,n);e&&(a(`M -105 71 L -61 91 L -79 132Z M 111 59 L 90 118 L 66 83Z`,v,4),a(`M -23 5 C -12 -3 13 -4 23 5 L 0 25Z`,b,3))})}function j(e,i,a){let o=new t;e.add(o);let c=new k;c.blob([0,0,0],[13,12.4,8.5],y,`#35205c`,0,48);let u=new k;for(let e=0;e<14;e++){let t=g*e/14;u.blob([Math.sin(t)*13,Math.cos(t)*13,-1],[3.85,6.8,3.8],e%2?`#ff3e86`:`#ff74ad`,e%2?S:`#48eaba`,-t)}let d=u.mesh(i),f=new k;for(let e of[-1,1]){f.add(new s(5.6,13,16).rotateZ(-e*.41).translate(9*e,11,0),y,`#261440`),f.add(new s(3,8.1,14).rotateZ(-e*.41).translate(9.4*e,11.3,2.4),b,b);for(let t=0;t<3;t++)f.tube([[9*e,-1.7-t*.8,5],[14*e,-.6-t*1.7,6],[(19-t)*e,.3-t*2.7,5]],.22,_,S,9)}let p=f.mesh(i),m=new r(1,1,44,32),h=m.attributes.position;for(let e=0;e<h.count;e++){let t=h.getX(e)*2.65,n=h.getY(e)*2.47;h.setXYZ(e,13.09*Math.sin(t)*Math.cos(n),12.49*Math.sin(n),8.59*Math.cos(t)*Math.cos(n))}let x=new n(m,new l({uniforms:{...a,day:{value:A(!1)},dark:{value:A(!0)}},vertexShader:`varying vec2 v; varying float dist;
      void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.); dist=length(p.xyz); gl_Position=projectionMatrix*p;}`,fragmentShader:D+`
      varying vec2 v; varying float dist; uniform sampler2D day,dark; uniform float night;
      void main(){
        vec4 col=night<.5?texture2D(day,v):texture2D(dark,v);
        if(col.a<.5)discard;
        gl_FragColor=vec4(air(col.rgb,dist),1.);
        #include <colorspace_fragment>
      }`}));o.add(d,p,c.mesh(i),x);let C=new k;C.blob([0,0,0],[3.6,3.5,2.2],v,`#7443db`,0,24),C.blob([-2.8,-.4,1.35],[1.55,2.48,1.58],v,`#8e5aff`,.66),C.blob([-1.85,4,0],[1.6,4.2,1.65],v,`#9762ff`,.31),C.blob([1.54,4,0],[1.55,4.6,1.59],v,`#9762ff`,-.32),C.blob([2.66,1.25,1.16],[1.4,1.89,1.41],v,`#8e5aff`,-.2),C.ring([0,-3,0],2.22,.81,b,S,!0),C.blob([.1,.2,2],[1,1,.45],b,S);let T=C.mesh(i),E=T.clone();return e.add(T,E),(e,t,n,r)=>{let i=w(e,6,16)-w(e,25,35),a=w(e,36.8,40.4)*(1-n),s=w(e,40.42,41.8);o.position.set(Math.sin(e*.43)*i*17,13+Math.sin(e*1.22)*1.3+5*i+3*a,-40-9*i),o.rotation.set(.16+.05*Math.sin(e*.9),-.31*i*Math.sin(e*.43),.12*Math.sin(e*.84)+s*g),o.scale.setScalar((.86+.045*t+.12*n)*(1-.5*a+.22*r)),d.rotation.z=e*.13+s*Math.PI,d.scale.setScalar(1-.17*n+.04*t),p.scale.setScalar(.001+n);for(let r=0;r<2;r++){let a=r===0?1:-1,o=r===0?T:E;o.position.set(a*(19+.9*Math.cos(e*1.4)+3*i),6+2*Math.sin(e*1.8+a)+1.2*t,-24+4*Math.sin(e*.97+a)),o.rotation.set(-.19,-a*.45,a*(.42+.21*Math.sin(e*1.61)+s*g));let c=.87+.22*t+.15*n;o.scale.set(a*c,c,c)}}}export{k as Sculpture,g as TAU,S as acid,x as aqua,D as atmospheric,_ as ink,j as lucky,T as makeUniforms,v as milk,E as paint,b as red,w as smooth,O as vinyl,C as violet,y as yellow};