import * as THREE from "three"
import { lugar } from "../../caminho/trilho"
import type { Ferramentas } from "./ferramentas"
import type { Materiais } from "./materiais"
import type { Plantio } from "./plantio"
import type { Terreno } from "./terreno"
import type { Base } from "../contexto"
import { COMUM } from "../../pintura/shaders"

export function montaAgua(cenario: Base & Terreno & Materiais & Plantio & Ferramentas) {
  const { lixo, uniformes, AGUA, guardaGeo } = cenario

  const aguaM = new THREE.ShaderMaterial({
    uniforms: uniformes,
    vertexShader: `
varying vec3 vW;
  varying float vD;
  void main() {
    vec4 w=modelMatrix*vec4(position,1.);
    vW=w.xyz;
    vec4 v=viewMatrix*w;
    vD=-v.z;
    gl_Position=projectionMatrix*v;
  }
`,
    fragmentShader: `
${COMUM} uniform float uTempo,uHoriz,uPerto;
  uniform vec4 uPe;
  varying vec3 vW;
  varying float vD;
  void main() {
    vec2 fc=gl_FragCoord.xy;
    float on=rd(vec2(vW.x*.018,vW.z*.10)+uTempo*.004).x-.5, fino=rd(vec2(vW.x*.06-uTempo*.006,vW.z*.34)).y-.5;
    vec2 dp=vW.xz-uPe.xy;
    float dist=length(dp), an=sin(dist*5.-uTempo*3.2)*exp(-dist*.42)*uPe.w;
    vec2 h=vec2(fc.x+(fino*.03+an*.02)*uH,2.*uHoriz-fc.y+(on*.10+fino*.035+an*.03)*uH);
    vec3 c=mix(ceuBase(h),uM,.20+.12*on);
    float e=length((h-uDisco.xy)/uH*vec2(1.,.55))-uDisco.z;
    c=mix(c,mix(uL,vec3(1.),.4),(1.-smoothstep(-.7,.22,e/max(uDisco.z,.002)))*step(.002,uDisco.z)*.8*mix(.3,1.,smoothstep(-.10,.14,fino+on*.6))*smoothstep(.62,.30,(uHoriz-fc.y)/uH));
    float ca=1.-smoothstep(12.,60.,vD);
    c=mix(c,uL,.24*smoothstep(.06,.24,fino*(.5+ca*.5)+on*.35));
    c=mix(c,uSombra,.16*smoothstep(.04,.24,-fino*(.5+ca*.5)-on*.3));
    c+=uL*.30*smoothstep(.35,.9,an);
    float n=smoothstep(372.,398.,uD);
    if(n>0.) {
      vec2 g=vec2(fc.x-.5*uTela.x+on*.012*uH,uHoriz-fc.y+on*.02*uH)/uH*vec2(30.,24.);
      vec2 id=floor(g);
      float s=fract(sin(dot(id,vec2(12.9898,78.233)))*43758.5453);
      vec2 o=fract(g)-.5-(vec2(fract(s*7.1),fract(s*13.7))-.5)*.6;
      c+=vec3(.9,.93,.95)*step(.80,s)*smoothstep(.055+.03*fract(s*17.),.01,length(o*vec2(1.25,1.)))*n*(.25+.6*fract(s*31.));
    }
    c=mix(c,ceuBase(fc),pow(smoothstep(24.,uPerto*1.5,vD),1.2));
    gl_FragColor=vec4(vira(c)*(1.+grao()*.05),1.);
  }
`,
  })

  lixo.push(aguaM)

  const espelho = (g: THREE.Group, d: number, l: number, larg: number, fundo: number) => {
    const q = new THREE.Mesh(guardaGeo(new THREE.PlaneGeometry(larg, fundo).rotateX(-Math.PI / 2)), aguaM)
    lugar(d, l, AGUA, q.position)
    q.renderOrder = -0.5
    g.add(q)
  }

  return { aguaM, espelho }
}

export type Agua = ReturnType<typeof montaAgua>
