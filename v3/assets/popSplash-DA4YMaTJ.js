import{A as e,H as t,K as n,Q as r,V as i,Y as a,Z as o,b as s,d as c,dt as l,h as u,it as d,lt as f,u as p,ut as m}from"./three-CYMx6biW.js";import{TAU as h,acid as g,aqua as _,ink as v,milk as y,paint as b,red as x,smooth as S,violet as C,yellow as w}from"./popArt-DGarRwiE.js";function T(e,t){return b(512,n=>{n.translate(256,256),n.save(),n.scale(1,t?.58:1),n.lineJoin=`round`,n.beginPath();for(let e=0;e<32;e++){let t=e/32*h,r=e%2?174:232+12*Math.sin(17*e);n.lineTo(Math.cos(t)*r,Math.sin(t)*r)}n.closePath(),n.lineWidth=28,n.strokeStyle=y,n.stroke(),n.lineWidth=13,n.strokeStyle=v,n.stroke(),n.fillStyle=t?g:w,n.fill(),n.restore(),n.lineJoin=`round`,n.lineWidth=23,n.strokeStyle=v,n.font=`italic 1000 `+(t?141:300)+`px Arial`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=v,n.fillText(e,-5,24,440),n.strokeText(e,0,13,440),n.fillStyle=t?y:x,n.fillText(e,0,13,440)})}function E(v,E){let D=[`5`,`4`,`3`,`2`,`1`,`FATHER!`].map((e,t)=>T(e,t===5)),O=new f(new m({map:D[0],depthWrite:!1}));v.add(O);let k=new e(new a(1,.32),new t({side:2}),680),A=new n,j=[_,x,g,y,w,C].map(e=>new u(e));for(let e=0;e<k.count;e++)k.setColorAt(e,j[e%6]);k.frustumCulled=!1,k.instanceMatrix.setUsage(s),v.add(k);let M=new i(new l(1,.045,10,90),new t({color:16777215}));M.position.set(0,7,-14),v.add(M);let N=new i(new a(240,240,64,64),new d({uniforms:E,side:2,transparent:!0,opacity:.88,depthWrite:!1,vertexShader:`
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
      }`}));N.rotation.x=-Math.PI*.5,v.add(N);let P=b(64,e=>{e.strokeStyle=`white`,e.lineWidth=2,e.beginPath(),e.arc(32,32,28,0,h),e.stroke(),e.fillStyle=`white`,e.beginPath(),e.arc(20,19,6,0,h),e.fill()}),F=new Float32Array(540);for(let e=0;e<180;e++)F[e*3]=Math.sin(e*53.47)*20,F[e*3+1]=e*43.29%33,F[e*3+2]=Math.cos(e*14.319)*23;let I=new c;I.setAttribute(`position`,new p(F,3));let L=new o(I,new r({map:P,size:1.04,transparent:!0,opacity:.6,depthWrite:!1}));return v.add(L),(e,t,n)=>{let r=e-40.42,i=Math.floor((e-36.81)/.722);if(O.visible=i>=0&&r<3.62,O.visible){let n=r>=0?5:Math.min(i,4),a=n===5?0:n%2?1:-1,o=n===5?r:(e-36.81)/.722-n;O.material.map=D[n],O.material.rotation=n===5?-.14:a*.21;let s=n===5?13*S(o,0,.39)*(1-S(o,2.88,3.62)):5.3+.64*Math.cos(o*h);O.scale.setScalar(s),O.position.set(a*5.7,n===5?16.1+.48*t:8,-12)}let a=e<36.81?e-4.45:r;if(k.visible=a>=0&&a<10,k.visible){k.count=n?300:680;for(let e=0;e<k.count;e++){let t=a-e%13*.02,n=Math.max(0,t),r=e*2.39996323,i=(.8-Math.exp(-n*.7)*.8)*(12+e%32),o=t<=0?.001:(.27+.35*Math.sin(r)*Math.sin(r))*(1-S(n,7.3,9));A.position.set((e%2?4:-4)+Math.sin(r)*i,7+n*(5+e%13)-n*n*2.37,-9+Math.cos(r)*i),A.rotation.set(e+n*3.3,r+n*2.1,n*4.76+r),A.scale.setScalar(o),A.updateMatrix(),k.setMatrixAt(e,A.matrix)}k.instanceMatrix.needsUpdate=!0}M.visible=r>=0&&r<1.38,M.visible&&M.scale.setScalar(1+r*61),N.visible=L.visible=e>64.3,N.position.y=-7+S(e,64.3,70.5)*26,L.position.y=-32+S(e,64.3,70.5)*36}}export{E as printSplash};