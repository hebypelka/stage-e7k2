import{A as e,K as t,T as n,Y as r,f as i,it as a,m as o,nt as s}from"./three-CNVq4W5j.js";import{PI as c,V as l,batch as u,cos as d,glow as f,mesh as p,random as m,sin as h,tau as g}from"./craft-CkVAEC1b.js";function _(i,s){let g=m(12),_=u(i),v=[],y=14392666;for(let e of[-1,1]){for(let t=0;t<34;t++){let n=(6+t*.74)*e,r=-54+7*h(t*.14),i=-11+3.1*d(t*.21)+t*.68+6*h(c*t/11)**2;_.rod(l(n,-25,r),l(n,i,r),.34,10119495);for(let e of[i,i-1,i-4.3])_.rod(l(n,e,r),l(n,e-.14,r),.385,y);_.box(n,i-.36,r+.34,.32,.5,.035,1578276),_.box(n,i-4.64,r+.34,.35,.08,.04,16755813,0,0,!0)}for(let t=0;t<14;t++){let n=39-9*t,r=t===6||t===8?11:35;for(let t=0;t<3;t++){let i=t*12;if(i>=r)break;_.box(e*24,i+3.6,n,.46,7,2.38,2703436),_.box(e*23.69,i+3.6,n,.12,7,.124,y);for(let t=0;t<8;t++){let r=c*.5*t/8,a=r+c/16;_.rod(l(23.7*e,i+6.18+4.4*h(r),n-4.5+4.5*d(r)),l(23.7*e,i+6.18+4.4*h(a),n-4.5+4.5*d(a)),.085,y)}}if(r===35)for(let t=0;t<9;t++){let r=t*.13,i=r+.13;_.rod(l(e*(5+20*d(r)),29+21*h(r),n),l(e*(5+20*d(i)),29+21*h(i),n),.76,3159612)}for(let t=0;t<13;t++){let t=e*(9.6+g()*12),r=g()*4-2,i=n-4+g()*9,a=l(t,-8,i);for(let e=0;e<3;e++){let n=l(t+1.6*g(),r+g()*3,i+1.6*g());_.rod(a,n,.29,[811102,2711903,1070948][e],!1,.052),g()<.24&&(_.orb(n.x,n.y,n.z,.078,5307869,!0),v.push([n.x,n.y,n.z,1.52,2162660]))}}}}_.end(),f(i,v),p(i,new o(23.75,144),new a({uniforms:s,transparent:!0,side:2,depthWrite:!1,vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform float t,rise;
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
 }`}),0,18,-64.7);let b=new n;i.add(b);let x=new a({transparent:!0,depthWrite:!1,uniforms:s,side:2,blending:2,vertexShader:`varying vec2 v;varying float r;uniform float t;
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
 }`}),S=new e(new r(1,1,64,23),x,29);b.add(S),S.frustumCulled=!1;let C=new t,w=Array.from({length:29},(e,t)=>[(t%2?1:-1)*(10+g()*10),g()*45,g()*49-42,.6+g()*1.23]);return e=>{w.forEach(([t,n,r,i],a)=>{let o=(n+e*(.81+.47*i))%47;C.position.set(t+2*h(e*.53+a),o-6+.33*h(e*2.7+t*2),r+2*d(e*.33+n)),C.rotation.set(.18*h(e+a),a,.18*d(e*.64+a)),C.scale.setScalar(i*Math.min(1,o*.3,(47-o)*.27)),C.updateMatrix(),S.setMatrixAt(a,C.matrix)}),S.instanceMatrix.needsUpdate=!0}}function v(){let e=document.createElement(`canvas`);e.width=224,e.height=320;let t=e.getContext(`2d`),n=m();t.fillStyle=`#ffedcd`,t.fillRect(0,0,224,320),t.fillStyle=`#543f2f`,t.font=`italic 20px Georgia`,t.textAlign=`center`,t.fillText(`Nocturne`,112,32);for(let e=0;e<7;e++){let r=53+e*36;for(let e=0;e<5;e++)t.fillRect(18,r+4*e,188,1);for(let e=0;e<14;e++){let i=24+e*13,a=r+3+Math.floor(n()*9)*2;t.beginPath(),t.ellipse(i,a,3,2,-.55,0,g),t.fill(),t.fillRect(i+2,a-12,1,12)}}let r=new i(e);return r.colorSpace=s,r}export{_ as cathedral,v as score};