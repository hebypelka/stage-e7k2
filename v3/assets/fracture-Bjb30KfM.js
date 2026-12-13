import{V as e,Y as t,ht as n,it as r,pt as i,q as a,rt as o}from"./three-CYMx6biW.js";import{m as s}from"./craft-aruXjDVc.js";var c=[16.9,35.9,54.9,72.9,91.9];function l(e){return c.reduce((t,n)=>t+Number(e>=n),0)}function u(u,d){let f=[new n(1,1),new n(1,1)],p={a:{value:f[0].texture},b:{value:f[1].texture},left:{value:0},right:{value:0},phase:{value:0},tm:{value:0},ratio:{value:1},px:{value:new i},kick:{value:0}},m=new o,h=new a(-1,1,1,-1,0,1);return m.add(new e(new t(2,2),new r({uniforms:p,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 v;uniform sampler2D a,b;
  uniform float left,right,phase,tm,ratio,kick;uniform vec2 px;
  float hash(float x){return fract(sin(x*13.171)*4617.336);}
  float jag(float x,float n){
    float k=x*n;
    return mix(hash(mod(floor(k),n)),hash(mod(floor(k)+1.,n)),fract(k))-.5;
  }
  vec3 grade(sampler2D pic,float kind,vec2 uv){
    vec2 p=uv-.5;
    float rr=dot(p,p);
    float lens=kind==1.?(.19+.12*kick):kind==3.?.52+.17*sin(tm*3.):kind==4.?.14:0.;
    uv=.5+p*(1.-lens*(.5-rr));
    vec3 c=texture2D(pic,uv).rgb;
    if(kind==1.){
      // Poster ink, edge key and rotated screen dots in physical pixels.
      vec3 x=texture2D(pic,uv+vec2(px.x*1.6,0.)).rgb;
      vec3 y=texture2D(pic,uv+vec2(0.,px.y*1.6)).rgb;
      float edge=smoothstep(.16,.52,length(c-x)+length(c-y));
      vec2 paper=mat2(.866,-.5,.5,.866)*gl_FragCoord.xy/5.;
      float dotmask=1.-smoothstep(.19,.34,length(fract(paper)-.5));
      c=pow(floor(sqrt(max(c,vec3(0.)))*8.+.45)/8.,vec3(2.));
      c*=1.-dotmask*.35*(1.-min(1.,dot(c,vec3(.3,.56,.14))));
      c=mix(c,vec3(.009,.002,.023),.88*edge);
    }else if(kind==2.){
      c=c*vec3(.71,.95,1.14);
      c=(c/(c+.84))*1.56;
    }else if(kind==3.){
      c.r=texture2D(pic,uv+p*.012).r;
      c.b=texture2D(pic,uv-p*.013).b;
      c*=1.+.21*sin(gl_FragCoord.y*2.7+tm*3.);
    }else if(kind==4.){
      float g=dot(c,vec3(.26,.65,.09));
      vec3 sepia=mix(vec3(.016,.004,.02),vec3(1.,.6,.18),g);
      c=mix(c,sepia,.32+.61*smoothstep(80.,82.,tm)*(1.-smoothstep(85.,87.,tm)));
      c+=.022*(hash(floor(uv.x*780.)+floor(uv.y*591.)*79.+floor(tm*19.))-.5);
    }
    return max(vec3(0.),c*(1.-rr*.48));
  }
  void main(){
    vec2 asp=vec2(ratio,1.),q=(v-.5)*asp;
    vec3 c;
    if(left==right)c=grade(a,left,v);
    else{
      float r=length(q),s=atan(q.y,q.x)/6.283185+.5;
      float k=phase;
      float twist=s+.04*tm+.11*k;
      float crack=jag(twist,11.)*.62+.21*jag(twist,29.)+.071*jag(twist,91.);
      float rad=mix(-.11,1.05*length(asp),k*k);
      float d=(r-rad-crack*max(.0,rad)*.69);
      float halo=exp(-abs(d)*13.);
      float shine=sin(k*3.14159);
      vec2 bend=vec2(-q.y,q.x)*.18/asp*halo;
      float shard=floor(twist*68.);
      float sparks=hash(shard);
      float ray=abs(fract(twist*68.)-.5);
      float glass=step(.73,sparks)*step(ray,.32)*smoothstep(.02,.05,d)*(1.-smoothstep(.07,.33*sparks,d));
      vec2 shift=glass*.032*vec2(sparks,-sparks);
      vec3 outside=grade(a,left,clamp(v+bend+shift,0.,1.));
      vec3 inside=grade(b,right,clamp(v-bend+shift,0.,1.));
      c=mix(inside,outside,smoothstep(-.003,.003,d));
      vec3 tint=mix(vec3(.23,.044,1.),vec3(1.,.036,.47),.52+.46*sin(twist*26.+tm*4.));
      float radial=pow(hash(floor(s*627.)),11.)*exp(-abs(d)*6.);
      c+=shine*(tint*(halo*1.68+glass*.48+radial)+vec3(1.,.67,1.)*exp(-abs(d)*125.)*2.4);
    }
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
  }`}))),Object.assign((e,t,n)=>{let{t:r,low:i}=e,a=l(r),o=c.findIndex(e=>Math.abs(e-r)<1.44);if(o<0&&(a===0||a===5)){n.render(u,t);return}let g=n.domElement.width,_=n.domElement.height,v=Math.min(1,Math.sqrt((i?63e4:17e5)/(g*_))),y=(e,r)=>{let i=f[e];i.setSize(Math.max(1,Math.round(g*v)),Math.max(1,Math.round(_*v))),d(r),n.setRenderTarget(i),n.render(u,t)},b=o<0?a:o,x=o<0?a:o+1;try{y(0,b),o>=0&&y(1,x)}finally{d(a),n.setRenderTarget(null)}p.left.value=b,p.right.value=x,p.kick.value=e.kick,p.ratio.value=g/_,p.tm.value=r,p.px.value.set(1/f[0].width,1/f[0].height),p.phase.value=o<0?0:s(r,c[o]-1.44,c[o]+1.44),n.render(m,h)},{warm:e=>e.compileAsync(m,h)})}export{c as breaks,l as era,u as fracture};