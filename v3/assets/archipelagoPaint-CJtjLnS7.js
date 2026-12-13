import{V as e,h as t,it as n,ot as r}from"./three-CNVq4W5j.js";var i=`
  uniform float dusk,cave,exitSky,tm,pulse,travel;
  uniform vec3 veil;
  float hash(vec2 p){
    vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float noise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
      mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
  }
`,a=`
  varying vec3 direction;
  ${i}
  void main() {
    vec3 d=normalize(direction);
    float h=d.y;
    float height=smoothstep(-.1,.78,h);
    vec3 zenith=mix(vec3(.019,.22,.47),vec3(.013,.009,.094),dusk);
    vec3 c=mix(veil,zenith,pow(height,.59));
    vec3 sun=normalize(vec3(-.6,.34+.21*dusk,-1.));
    float l=distance(sun,d);
    vec3 light=mix(vec3(1.,.51,.19),vec3(.76,.19,.42),dusk);
    c+=light*(.34*exp(-l*3.)+.66*exp(-l*10.));
    vec2 coord=d.xz/(abs(h)+.075);
    vec2 land=coord;land.y-=travel*.005;
    vec2 p=floor(land*94.)/94.;
    float cloud=noise(p*vec2(.88,1.88))*.63+.26*noise(p*4.)+.11*noise(p*9.);
    float edge=floor(cloud*11.)/11.;
    vec3 billow=mix(vec3(1.,.82,.74),vec3(.2,.098,.25),dusk);
    billow*=.43+edge;
    billow+=light*.44*exp(-l*3.);
    c=mix(c,billow,smoothstep(.45,.71,edge)*smoothstep(.01,.17,h)*.79);
    float moonDist=length(floor((sun-d)*179.)/179.);
    c=mix(c,mix(vec3(2.,1.37,.68),vec3(1.7,.67,.34),dusk),
      1.-smoothstep(.142,.146,moonDist));
    // The sea of terraced clouds retains the reflection of the sun below the rider.
    if(h<0.){
      float glow=max(0.,1.-abs(dot(vec2(d.x,d.z),normalize(vec2(1.,-.6))))*2.);
      vec3 sea=mix(vec3(.026,.29,.42),vec3(.041,.032,.145),dusk);
      sea=mix(sea,billow*.81,smoothstep(.3,.73,edge));
      sea+=light*pow(glow,6.)*step(.4,hash(floor(land*vec2(11.,52.))))*.49;
      c=mix(c,sea,smoothstep(0.,.26,-h));
    }
    vec2 uv=vec2(atan(d.x,-d.z),asin(clamp(h,-1.,1.)));
    vec2 stars=uv*155.;
    vec2 dotUV=abs(fract(stars)-.5);
    float star=step(.987,hash(floor(stars)))*(1.-smoothstep(.03,.46,length(dotUV)));
    float band=abs(d.y-.33*d.x+.12*sin(6.*d.z+.2*tm));
    vec3 space=vec3(.005,.008,.035)+vec3(.061,.098,.34)*pow(1.-abs(h),6.);
    space+=mix(vec3(.04,.38,.37),vec3(.31,.04,.47),d.x*.5+.5)*
      exp(-band*6.)*(.31+.64*noise(uv*5.+.035*tm)+.3*noise(uv*27.));
    c=mix(c,vec3(.048,.014,.112)+.055*cloud,cave);
    c=mix(c,space,exitSky);
    c+=star*(.19+dusk+exitSky)*(.9+.28*sin(tm*3.+uv.x*120.));
    if(tm>100.){
      // The sky folds into an illuminated paper chrysanthemum during the roll.
      float turn=smoothstep(97.6,102.8,tm),flight=smoothstep(100.38,105.596,tm);
      vec3 axis=normalize(vec3(0.,-6.96+8.*turn+68.*flight,-27.36-13.8*turn));
      vec2 xy=vec2(d.x,dot(d,vec3(0.,-axis.z,axis.y)));
      float r=length(xy),angle=atan(xy.y,xy.x);
      float bloom=smoothstep(100.,103.4,tm)*smoothstep(.0,.85,dot(axis,d));
      float seed=hash(vec2(floor(angle*158.),0.));
      float sweep=fract((r+.38*seed)-tm*(.23+.053*seed));
      vec3 ink=mix(vec3(.94,.14,.34),vec3(.98,.65,.14),.5+.5*cos(angle*8.-tm*2.));
      c+=ink*bloom*(.18+.82*pow(seed,4.))*pow(1.-sweep,10.)*smoothstep(.02,.2,r);
      for(int i=0;i<5;i++){
        float f=float(i),ph=fract((tm-100.)*.33+.2*f);
        float petal=pow(abs(sin(angle*6.+f*.58+tm*.63)),1.44);
        float curve=abs(r-(.035+.98*ph*ph)*(.48+.52*petal));
        c+=ink*bloom*(.07*exp(-curve*24.)+.7*exp(-curve*275.))*(1.-ph);
      }
      c+=bloom*vec3(1.,.51,.17)*exp(-r*22.)*2.;
    }
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
  }`,o=`
  attribute vec2 typeSeed;
  varying vec3 col,local,N,scale,world;
  varying float kind,dist;
  ${i}
  void main(){
    vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
    vec3 size=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
    scale=size;
    local=position;
    kind=typeSeed.x;
    float seed=typeSeed.y;
    N=mat3(modelMatrix)*(mat3(instanceMatrix)*(normal/size));
    col=instanceColor;
    if(abs(kind-4.)<.25) {
      // Articulated fins and whiskers.
      float k=max(abs(p.x)-6.,0.);
      p.y+=k*(.29*sin(2.4*tm-k*.105-seed)+.08);
    }
    if(abs(kind-5.)<.25){
      float k=max(p.z-8.,0.);
      p.x+=k*.28*sin(tm*1.72-k*.121);
      p.y+=k*.15*cos(tm*2.35-k*.109);
    }
    if(abs(kind-6.)<.25){
      p.x+=sin(tm*2.05+p.z*.72+seed)*.35;
      p.y+=sin(tm*1.07+p.x*.18+p.z*.07)*.56;
    }
    if(abs(kind-7.)<.25){
      p.x+=2.*sin(.49*tm+seed);
      p.y+=2.*cos(.71*tm+seed*3.);
    }
    world=(modelMatrix*vec4(p,1.)).xyz;
    vec4 view=viewMatrix*vec4(world,1.);
    dist=length(view.xyz);
    gl_Position=projectionMatrix*view;
  }
`,s=`
  varying vec3 col,local,N,scale,world;
  varying float kind,dist;
  ${i}
  void main(){
    vec3 normal=normalize(N);
    float top=normal.y*.5+.5;
    float key=max(0.,dot(normal,normalize(vec3(-.63,.69,.38))));
    float rim=max(0.,dot(normal,normalize(vec3(.4,.26,-.8))));
    vec3 ambient=mix(vec3(.26,.17,.27),vec3(.68,.65,.79),top);
    vec3 direct=vec3(1.18,.88,.57);
    vec3 bounce=vec3(.27,.58,.7);
    ambient=mix(ambient,vec3(.12,.105,.27)+vec3(.14,.17,.32)*top,dusk);
    direct=mix(direct,vec3(.9,.38,.23),dusk);
    bounce=mix(bounce,vec3(.68,.13,.61),dusk);
    vec3 c=col*(ambient+key*direct+rim*bounce);
    // Axis aligned texels on each individual block. This locks detail to the object during flight.
    vec3 cell=floor((local+.5)*scale*3.2);
    float grain=hash(cell.xz+cell.y*vec2(.71,7.19));
    float close=1.-smoothstep(27.,94.,dist);
    vec3 e=(.5-abs(local))*scale;
    float bevel=max(min(e.x,e.y),max(min(e.y,e.z),min(e.x,e.z)));
    c*=.93+close*(.16*(grain-.5)+.22*(1.-smoothstep(0.,.046,bevel)));
    c+=col*.052;
    if(abs(kind-1.)<.25||abs(kind-7.)<.25)c=col*(1.71+pulse*.44);
    if(abs(kind-2.)<.25){
      vec2 w=vec2(dot(local.xz,scale.xz),local.y*scale.y);
      float streak=hash(floor(vec2(w.x*2.,(w.y+tm*23.)*.32)));
      float v=.23+.57*streak*streak+.2*sin(w.y*1.3+tm*16.);
      c=mix(vec3(.016,.44,.68),vec3(.65,1.,1.),v);
      c*=1.-dusk*.25;
      c+=vec3(.3,.76,.76)*(1.-smoothstep(.0,.13,.5-abs(local.y)));
    }
    if(abs(kind-3.)<.25){
      c+=col*(.54+.34*sin(world.y*.23+tm*2.));
    }
    float haze=1.-exp(-pow(dist*(.0065+.003*cave),1.71));
    vec3 mist=veil*(.76+.22*smoothstep(-45.,48.,world.y));
    c=mix(c,mist,haze);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
  }`;function c(){let c={tm:{value:0},pulse:{value:0},dusk:{value:0},cave:{value:0},exitSky:{value:0},travel:{value:0},veil:{value:new t}},l=new n({uniforms:c,vertexShader:o,fragmentShader:s}),u=new e(new r(480,40,22),new n({side:1,depthWrite:!1,uniforms:c,vertexShader:`varying vec3 direction;void main(){direction=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=p.xyww;}`,fragmentShader:a}));return u.renderOrder=10,u.frustumCulled=!1,{ink:l,sky:u,glow:new n({uniforms:c,blending:2,transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 shade; attribute float radius;
      varying vec3 c; varying vec2 offset;
      ${i}
      void main(){ vec4 p=modelViewMatrix*vec4(position,1.);
        float d=length(p.xyz);
        p.xy+=uv*radius;
        offset=uv;
        gl_Position=projectionMatrix*p;
        c=shade*(.55+.19*pulse)*exp(-d*.009)*smoothstep(.45,4.,d);
      }`,fragmentShader:`varying vec3 c;varying vec2 offset;
      void main(){
        float q=clamp(1.-length(offset),0.,1.);
        gl_FragColor=vec4(c*q*q*q,1.);
      }`}),u:c}}export{c as paints};