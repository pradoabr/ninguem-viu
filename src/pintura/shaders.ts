export const NOME = ["uA", "uB", "uM", "uL", "uClaro", "uSombra", "uTraco"]

export const COMUM = `
uniform sampler2D uRuido;
  uniform vec2 uTela, uOlhar;
  uniform vec3 uA,uB,uM,uL,uClaro,uSombra,uTraco;
  uniform vec3 uDisco;
  uniform float uD, uH;
  uniform sampler2D uRastro;
  uniform vec3 uPapel;
  vec4 rd(vec2 p) {
    return texture2D(uRuido,p);
  }
  float grao() {
    return rd(gl_FragCoord.xy*.0043).a-.5;
  }
  float tinta() {
    vec3 pin=texture2D(uRastro,gl_FragCoord.xy/uTela).rgb;
    float r=pin.r*(1.-pin.b);
    if(r<.012) return 0.;
    vec2 q=gl_FragCoord.xy/uH;
    return smoothstep(.03,.62,r+((rd(q*.9).x-.5)*.95+(rd(q*2.6).y-.5)*.30)*smoothstep(0.,.3,r));
  }
  vec3 vira(vec3 c) {
    float k=tinta(), g=texture2D(uRastro,gl_FragCoord.xy/uTela).g;
    if(k>.004) {
      vec3 w=vec3(.3,.55,.15);
      float l=dot(c,w), m=dot(uB,w);
      vec2 q=gl_FragCoord.xy/uH;
      vec4 ag=rd(q*.8), gr=rd(q*3.1);
      vec3 pig=mix(uM,uClaro,.18);
      pig=max(vec3(0.),mix(vec3(dot(pig,w)),pig,1.12));
      pig=mix(pig,vec3(.36,.58,.78),.75*(1.-smoothstep(.10,.24,max(pig.r,max(pig.g,pig.b))-min(pig.r,min(pig.g,pig.b)))));
      vec3 n=mix(mix(c,mix(uL,vec3(1.),.3),.5),mix(c,c*pig*1.2,.62)+.02,smoothstep(m*.35,m*.8,l));
      n=mix(n,mix(c,mix(uL,uM,.25),.5),smoothstep(.58,.40,m));
      float poca=.5+.75*smoothstep(.35,.68,ag.x)+.3*(gr.y-.5);
      float borda=smoothstep(.02,.3,k)*(1.-smoothstep(.45,.95,k));
      c=mix(c,n,clamp(k*poca*.62,0.,.7));
      c=mix(c,mix(pig*.72,uL,1.-smoothstep(m*.35,m*.7,l)),borda*.07);
    }
    if(g>.004) {
      float n=rd(gl_FragCoord.xy/uH*.8).x-.5;
      g=smoothstep(0.,.86,g+n*1.5*g*(1.-g));
    }
    return mix(c,uPapel,g*.74);
  }
  float nuvem(vec2 p, vec2 c, float r, float s) {
    vec4 a=rd(p*.13+s), b=rd(p*.42+s*1.7), k=rd(p*1.6+s*.6);
    vec2 q=p-c;
    float d=min(min(length(q),length(q-r*vec2(.86,-.24))+r*.3),min(length(q-r*vec2(-.8,-.34))+r*.36,length(q-r*vec2(.2,.56))+r*.44));
    d+=(a.x-.5)*r*1.25+(b.y-.5)*r*1.05+(k.z-.5)*r*.34;
    float t=(r-d)/r;
    float seco=smoothstep(.40,.62,b.z*.6+a.y*.4);
    return smoothstep(0.,.025+.6*seco,t)*(.5+.5*smoothstep(0.,.9,t))*(.66+.62*b.x)+.16*smoothstep(0.,.03,t)*(1.-smoothstep(.03,.14,t))*(1.-seco);
  }
  vec3 ceuBase(vec2 fc) {
    vec2 p=(fc-.5*uTela)/uH+uOlhar;
    vec3 c=mix(uB,uA,smoothstep(-.12,.62,p.y+(rd(p*.22).y-.5)*.22));
    c=mix(c,uM,.8*clamp(nuvem(p,vec2(-.42+sin(uD*.021)*.3,.24),.36,.13),0.,1.)*smoothstep(-.06,.1,p.y));
    c=mix(c,uL,.62*clamp(nuvem(p,vec2(.34+cos(uD*.017)*.32,.33),.33,.57),0.,1.)*smoothstep(-.08,.12,p.y));
    return c;
  }
  vec3 ceu(vec2 fc) {
    vec3 c=ceuBase(fc);
    vec2 p=(fc-.5*uTela)/uH+uOlhar;
    float e=length((fc-uDisco.xy)/uH)-uDisco.z;
    float w=1.2/uH;
    c=mix(c,mix(uL,vec3(1.),.45),(1.-smoothstep(-w,w,e))*step(.002,uDisco.z)*(.86+.28*(rd(p*.7).x-.5)));
    float k=tinta();
    if(k>.004&&uDisco.z>.02) {
      vec2 o=(fc-uDisco.xy)/uH/uDisco.z;
      float r=length(o), a=atan(o.y,o.x);
      float iris=smoothstep(.62,.59,r);
      float raio=.5+.5*sin(a*46.+sin(a*7.)*3.);
      float x=abs(o.x), p1=.95-.38*o.x*o.x*.72;
      float palpebra=smoothstep(.05,.02,abs(abs(o.y)-max(0.,p1)*.98))*step(x,1.86);
      float olho=max(palpebra,max(iris*(1.-smoothstep(.0,.9,raio)*.65)*smoothstep(.27,.30,r),smoothstep(.045,.02,abs(r-.62))));
      olho=max(olho,smoothstep(.27,.25,r));
      c=mix(c,mix(uSombra,uTraco,.5),olho*k);
    }
    c+=uL*.11*exp(-max(e,0.)*7.)*step(.002,uDisco.z);
    return c;
  }
`

export const VIDA_V = `
  #ifdef GENTE
  attribute vec4 aG,aV;
  uniform vec4 uPe;
  vec3 vive(vec3 w) {
    if(aV.w==0.) return w;
    vec3 pv=(modelMatrix*vec4(aG.xyz,1.)).xyz, fr=normalize(mat3(modelMatrix)*vec3(sin(aV.x),0.,cos(aV.x)));
    float f=aG.w*6.283,t=uTempo,k=abs(aV.w);
    if(aV.z>2.5) {
      float a=k*(.6*sin(t*.7+f*1.3)+.4*sin(t*.43+f*2.7)+uVento*.5);
      vec3 h=w-pv;
      w=pv+vec3(h.x*cos(a)-h.y*sin(a),h.x*sin(a)+h.y*cos(a),h.z);
      if(aV.z<3.5) w.y+=k*1.2*sin(t*.55+f);
      return w;
    }
    vec3 h=w-pv;
    if(aV.z>.5&&aV.z<1.5) {
      vec2 r=uPe.xy-pv.xz;
      float g=atan(r.x,r.y)-atan(fr.x,fr.z);
      g=atan(sin(g),cos(g));
      float perto=step(0.,aV.w)*(1.-smoothstep(8.,14.,length(r)))*(1.-smoothstep(1.8,2.5,abs(g)));
      float o=k*(.30*sin(t*.23+f)*(.5+.5*sin(t*.11+f*3.))+.12*sin(t*.47+f*2.));
      float a=mix(o,clamp(g,-1.1,1.1),perto*.92), c=cos(a), s=sin(a);
      h.y+=dot(h,fr)*k*.10*sin(t*.31+f*2.);
      h.xz=vec2(h.x*c+h.z*s,-h.x*s+h.z*c);
      w=pv+h;
    }
    if(aV.z>1.5) {
      float m=k*(.6*sin(t*.62+f*1.7)+.4*sin(t*.37+f*2.9));
      w+=fr*max(0.,-h.y)*m*.07;
      w.y+=max(0.,dot(h,fr))*m*.10;
    }
    float y=aV.y, s1=.6*sin(t*.55+f*2.)+.4*sin(t*.31+f*3.);
    w+=(vec3(fr.z,0.,-fr.x)*s1*.020+fr*sin(t*.43+f)*.012)*y;
    float b=max(0.,.55-y);
    w.x+=b*(uVento*.12+.03*sin(t*1.1+f*2.+w.z*3.));
    return w;
  }
#endif
`

export const BROTOS = 64
export const NASCE_V = `
attribute vec2 aN;
  uniform highp sampler2D uBroto;
  varying float vK;
  float nasce() {
    int i=int(aN.x+.5);
    return texelFetch(uBroto,ivec2(i%${BROTOS},i/${BROTOS}),0).r;
  }
`

export const PINTURA_V = `
  #ifdef FOLHA
  attribute vec2 aU;
  varying vec2 vU;
#endif
  varying vec3 vN;
  varying vec3 vW;
  varying float vD;
  varying vec3 vP;
#ifdef MOLE
  attribute float aB;
#endif
#if defined(MOLE)||defined(GENTE)
  uniform float uTempo,uVento;
#endif
#if defined(MOLE)&&!defined(GENTE)
  uniform vec4 uPe;
#endif
  ${VIDA_V} ${NASCE_V} void main() {
#ifdef FOLHA
    vU=aU;
#endif
    vP=position;
    vN=normalize(mat3(modelMatrix)*normal);
    vec4 w=modelMatrix*vec4(position,1.);
#ifdef MOLE
    float so=sin(uTempo*1.5+w.x*.5+w.z*.35)*.55+sin(uTempo*2.9+w.x*1.1-w.z*.7)*.2;
    w.x+=aB*(so*.6+uVento*.75);
    w.y-=aB*abs(uVento)*.16;
    w.z+=aB*so*.25;
    vec2 pe=w.xz-uPe.xy;
    float ab=aB*2.6*exp(-dot(pe,pe)*.13)*(1.-smoothstep(1.1,2.,w.y-uPe.z));
    w.xz+=normalize(pe+vec2(.001,0.))*ab;
    w.y-=ab*.35;
#endif
    vW=w.xyz;
#ifdef GENTE
    w.xyz=vive(w.xyz);
#endif
    vK=nasce();
    w.y-=(1.-vK)*aN.y;
    vec4 v=viewMatrix*w;
    vD=-v.z;
    gl_Position=projectionMatrix*v;
  }
`

export const PINTURA_F = `
${COMUM} varying vec3 vN;
  varying vec3 vW;
  varying float vD;
  varying vec3 vP;
  varying float vK;
  uniform vec3 uT1,uT2;
  uniform float uTinta,uAlfa,uChao,uPerto,uEsc;
#ifdef FOLHA
  uniform sampler2D uFolha;
  varying vec2 vU;
#endif
  void main() {
#ifdef FOLHA
    vec4 fo=texture2D(uFolha,vU);
    if(fo.a<.3) discard;
#endif
    vec3 n=normalize(vN);
    if(!gl_FrontFacing) n=-n;
    float l=dot(n,normalize(vec3(-.55,.5,.5)))*.5+.5;
    vec3 claro=mix(uClaro,uT1,uTinta), fundo=mix(uSombra,uT2,uTinta);
    claro=mix(claro,mix(uSombra,uClaro,.20),uEsc);
    fundo=mix(fundo,uTraco,uEsc*.9);
#ifdef BICHO
    vec2 q=vec2(vP.x+vP.z*.45,vP.y+vP.z*.6)*2.1;
#else
    vec2 q=abs(n.y)>.6?vW.xz:vec2(vW.x+vW.z*.83,vW.y);
#endif
    vec4 m=rd(q*.024), k=rd(q*.10+.3), h=rd(q*.42);
    vec3 c;
    if(uChao<.5) {
      float z=(.30+.42*smoothstep(.36,.66,l)+.44*(m.x-.5)+.26*(k.y-.5)+.13*(h.x-.5))*3.4, fz=fract(z);
      float t=(floor(z)+smoothstep(.36,.64,fz))/3.4;
      t+=uTinta*(l-.56)*.62;
      c=mix(fundo,claro,clamp(.30+t*.74,0.,1.));
      c*=1.-.10*smoothstep(.10,0.,abs(fz-.40))*(1.-smoothstep(14.,50.,vD));
      c=mix(c,mix(uB,uClaro,.35),(.5-.5*uEsc)*(1.-smoothstep(0.,6.,vW.y+(k.x-.5)*4.)));
    } else {
      float s=-vW.z*.085+(rd(vW.xz*.011).x-.5)*3.4+(rd(vW.xz*.05).y-.5)*.5+(h.z-.5)*.05+.2*exp(-.12*dot(vW.xz-vec2(-1.,-356.),vW.xz-vec2(-1.,-356.))), w=fwidth(s), fr=fract(s);
      float corta=smoothstep(1.-clamp(w*1.5,.004,.5),1.,fr), forca=1./(1.+w*6.);
      float t=.80-.62*fr*fr*(1.-corta)*forca-.16*(1.-forca);
      t-=.16*smoothstep(.5,.8,k.x)*fr*forca;
      t+=.22*(m.y-.5)+.08*(k.x-.5)+max(-.12,1.2*(n.y-.95));
      float risco=smoothstep(.55,.75,rd(vec2(vW.x*.55+vW.z*.12,vW.z*.045)).x)*smoothstep(.55,1.,fr)*(1.-smoothstep(6.,26.,vD));
      t-=.2*risco;
      c=mix(fundo,claro,clamp(t,0.,1.));
      c=mix(c,mix(uSombra,uTraco,.3),.34*(1.-smoothstep(3.,20.,vD+(m.x-.5)*14.)));
    }
#ifdef FOLHA
    float tf=clamp(fo.r*.62+.78*(rd(q*.09).x-.5)+.34*(k.y-.5)+.20,0.,1.);
    c=mix(fundo,claro,smoothstep(0.,.86,tf));
    c=mix(c,mix(claro,uL,.6),(.2+.35*uTinta)*smoothstep(.60,.95,tf));
    c=mix(c,mix(uM,claro,.4),.30*smoothstep(.54,.70,rd(q*.07+.4).y));
#endif
    vec3 vale=mix(ceuBase(gl_FragCoord.xy),mix(uM,uClaro,.35),.75*smoothstep(-6.,-30.,vW.y));
    c=mix(c,vale,.96*(1.-smoothstep(uChao>.5?-4.5:-20.,uChao>.5?.3:-3.,vW.y+(m.x-.5)*(uChao>.5?.8:5.))));
    if(uChao>.5) c=mix(c,vale,.97*(1.-smoothstep(.5,.93,n.y)));
    float f=smoothstep(10.,uPerto,vD+(rd(q*.03+.6).z-.5)*18.);
    f=pow(f,.8);
    f=max(f,.8*(1.-smoothstep(.1,1.,vK)));
    c=mix(c,ceuBase(gl_FragCoord.xy),f);
    c*=1.+grao()*.09;
    float ag=(rd(q*.017+.7).x*.72+rd(q*.06+.2).y*.28)*smoothstep(-5.,-1.,vW.y), sec=smoothstep(.53,.545+.03*k.x,ag);
    c=mix(c,mix(c,uL,.42),sec*(1.-f)*(1.-.7*uEsc)*(1.-uTinta)*smoothstep(.72,.53,ag));
    c=mix(c,mix(uM,uSombra,.25),.26*smoothstep(.505,.53,ag)*(1.-sec)*(1.-f)*(1.-uTinta)*(1.-uEsc));
    float a=uAlfa*smoothstep(.25,2.2,vD);
#ifdef FOLHA
    a*=smoothstep(.3,.62,fo.a);
#endif
    gl_FragColor=vec4(vira(c),a);
  }
`

export const LINHA_F = `
${COMUM} varying vec3 vN;
  varying vec3 vW;
  varying float vD;
  varying vec3 vP;
  varying float vK;
  uniform vec3 uT1,uT2;
  uniform float uTinta,uAlfa,uPerto;
  void main() {
    float a=(.62-.4*rd(vW.xy*.12+vW.z*.05).x)*(1.-smoothstep(12.,uPerto*.62,vD))*uAlfa*smoothstep(.6,3.,vD)*smoothstep(-20.,-3.,vW.y)*smoothstep(.2,1.,vK);
    gl_FragColor=vec4(vira(mix(uTraco,uT2*.5,uTinta)),a);
  }
`
