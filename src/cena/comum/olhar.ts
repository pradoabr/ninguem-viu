import * as THREE from "three"
import type { Chao } from "../base/chao"
import type { Materiais } from "../base/materiais"
import type { Terreno } from "../base/terreno"
import type { Base, Entrega } from "../contexto"
import { COMUM } from "../../pintura/shaders"

export function* montaOlhar(cenario: Base & Terreno & Materiais & Chao) {
  const { cena, lixo, uniformes, fundoG } = cenario

  const olhoM = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    uniforms: { ...uniformes, uR: { value: 3 }, uRf: { value: 0.13 }, uFim: { value: 0 }, uEsc: { value: 1 } },
    vertexShader: `
void main() {
    gl_Position=vec4(position.xy,0.,1.);
  }
`,
    fragmentShader: `
${COMUM} uniform float uR,uRf,uFim,uEsc;
  vec3 roda(float a) {
    float x=fract(a/6.2832+.13)*8.;
    vec3 b=vec3(.31,.69,.64),k=vec3(.29,.52,.69),h=vec3(.52,.42,.70),n=vec3(.76,.37,.40),q=vec3(.88,.46,.29),m=vec3(.80,.52,.34),p=vec3(.86,.68,.36),s=vec3(.50,.62,.46);
    float f=smoothstep(.25,.75,fract(x));
    return x<1.?mix(k,h,f):x<2.?mix(h,n,f):x<3.?mix(n,q,f):x<4.?mix(q,m,f):x<5.?mix(m,p,f):x<6.?mix(p,s,f):x<7.?mix(s,b,f):mix(b,k,f);
  }
  void main() {
    vec2 p=((gl_FragCoord.xy-.5*uTela)/uH-vec2(0.,.07))/uEsc;
    vec2 q=p/uR;
    float z=max(uR/uRf,1.);
    vec2 g=p/z;
    float r=length(q), a=atan(q.y,q.x), n=(rd(q*.10+.2).x-.5)*1.3+(rd(q*.34).y-.5)*.5, h=rd(vec2(a*.55,r*.05)).y;
    if(r<.985+n*.045) {
      float b=smoothstep(.62,1.,r);
      vec2 l=q-vec2(-.42,.46);
      float luz=.82*(1.-smoothstep(.075,.10,length(l*vec2(1.,1.2))+n*.05));
      gl_FragColor=vec4(mix(vec3(.03,.08,.15),vec3(1.),luz),max(b*.75,luz*.9)*smoothstep(2.6,.6,uR));
      return;
    }
    float raio=rd(vec2(a*1.9,.31)).x*.55+rd(vec2(a*6.5,r*.03+.7)).y*.45;
    float v=(raio*1.15+.20*(r-1.6)+n*.35)*4.2, fv=fract(v), tom=(floor(v)+smoothstep(.30,.70,fv))/4.2;
    vec3 pura=roda(a+n*.8+h*.4), iris=mix(pura*.50,mix(pura,vec3(1.,.98,.92),.42),smoothstep(.22,.92,tom));
    iris*=1.-.16*smoothstep(.16,.0,abs(fv-.36));
    iris*=.88+.26*rd(q*.23).z;
    iris*=mix(.56,1.,smoothstep(1.,1.22+n*.2,r));
    iris*=1.-.42*smoothstep(2.05,2.30,r+n*.2);
    vec3 papel=vec3(.955,.925,.865), c=mix(papel*vec3(.95,.96,.99),iris,1.-smoothstep(2.29,2.34,r+n*.13));
    vec2 w=g+(rd(g*.42+.3).xy-.5)*.030+(rd(g*1.9).yz-.5)*.008;
    float ab=.335*pow(max(0.,1.-pow(abs(w.x)/.78,2.)),.72), cima=ab*1.02-w.y, baixo=w.y+ab*.80;
    float so=smoothstep(.115+.05*(rd(w*.8).x-.5),.085,cima)*step(0.,cima);
    c=mix(c,c*vec3(.70,.76,.86),so*.75);
    c=mix(c,c*vec3(.93,.86,.84),.28*smoothstep(.50,.66,rd(w*.5+.6).x)*step(2.3,r));
    float dentro=min(cima,baixo);
    vec4 m=rd(w*.55+.1), k=rd(w*1.7);
    vec3 pele=mix(papel,roda(atan(w.y,w.x)+.6),.30*smoothstep(.42,.70,m.x+.25*(k.y-.5))*smoothstep(1.15,.35,length(w*vec2(.8,1.3))));
    c=mix(pele,c,smoothstep(-.002,.002,dentro)*step(abs(w.x),.779));
    float larg=.017*(1.05-abs(w.x)*1.05)+.007*(k.x-.5)+.003;
    float traco=(1.-smoothstep(larg,larg+.004,abs(cima)))*(1.-smoothstep(.775,.782,abs(w.x)));
    traco=max(traco,.6*(1.-smoothstep(.0015,.005,abs(baixo)))*(1.-smoothstep(.70,.778,abs(w.x))));
    float dobra=.335*pow(max(0.,1.-pow(abs(w.x+.02)/.86,2.)),.72)*1.0+.085;
    traco=max(traco,.42*(1.-smoothstep(.001,.005,abs(w.y-dobra)+.003*k.z))*(1.-smoothstep(.45,.70,abs(w.x))));
    c=mix(c,vec3(.09,.15,.23),traco);
    c*=1.+grao()*.06;
    gl_FragColor=vec4(c,smoothstep(.004,.05,uFim));
  }
`,
  })

  const olhao = new THREE.Mesh(fundoG, olhoM)
  olhao.frustumCulled = false
  olhao.renderOrder = 60
  cena.add(olhao)
  lixo.push(olhoM)
  yield
  return { olhoM, olhao }
}

export type Olhar = Entrega<typeof montaOlhar>
