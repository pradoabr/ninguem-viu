import * as THREE from "three"
import type { Materiais } from "../../base/materiais"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { Totens } from "./totens"
import { PORTAIS } from "../../../pensadores/portais"
import { COMUM } from "../../../pintura/shaders"
import { faixa, suave } from "../../../util/conta"

export function montaBolha(cenario: Base & Terreno & Materiais & Totens) {
  const { passeio, lixo, calmo, uniformes, totens } = cenario

  const anelG = new THREE.PlaneGeometry(2.2, 2.2)
  const anelM = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    side: THREE.DoubleSide,
    uniforms: { ...uniformes, uCor: { value: new THREE.Color() }, uA1: { value: 0 } },
    vertexShader: `
varying vec2 vP;
  void main() {
    vP=position.xy;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,
    fragmentShader: `
${COMUM} uniform vec3 uCor;
  uniform float uA1,uTempo;
  varying vec2 vP;
  float brilho(float r,float a,float em,float larg,float raio) {
    float q=abs(atan(sin(a-em),cos(a-em)));
    return smoothstep(larg,larg*.15,q)*exp(-pow((r-raio)/.021,2.));
  }
  void main() {
    float r=length(vP), a=atan(vP.y,vP.x), w=fwidth(r);
    if(r>1.01) discard;
    vec2 q=vP/max(r,.01);
    float n=rd(q*.11+vec2(uTempo*.004,.3)).x, pele=pow(clamp(r,0.,1.),7.), corpo=1.-smoothstep(1.-w*1.6,1.,r);
    vec3 filme=.5+.5*cos(6.2832*(vec3(0.,.33,.67)+n*1.5+r*1.1+a*.16));
    filme=mix(vec3(.97,.98,1.),vec3(.62,.60,.80)+.34*(filme-.5),.72);
    float luz=brilho(r,a,2.25,.62,.90)+.55*brilho(r,a,-.80,.34,.92);
    float f=(.03*(1.-pele)+.34*pele*(.55+.75*n))*corpo;
    vec3 c=mix(filme,vec3(1.),clamp(luz*1.2,0.,1.));
    f=max(f,luz*.8*corpo);
    f*=uA1;
    if(f<.004) discard;
    gl_FragColor=vec4(vira(c),f);
  }
`,
  })

  const anel = new THREE.Mesh(anelG, anelM)
  anel.renderOrder = 2
  anel.visible = false
  passeio.palco.add(anel)
  lixo.push(anelG, anelM)
  let anelJ = -1
  let anelT = 0
  const HALO = [
    [10.6, 12.6],
    [5.4, 9],
    [7.9, 9.6],
    [7, 9.4],
    [7.4, 9.6],
    [6.2, 8.6],
    [5, 8.4],
    [8.4, 11],
  ]

  const cerca = (j: number, dt: number, mm: number) => {
    if (anelJ !== j) {
      anelT -= dt * 3.6
      if (anelT <= 0) {
        anelT = 0
        anelJ = j
        const g = totens[j]?.g ?? passeio.kantG!
        const e = g.scale.x
        const [y, ra] = HALO[j]
        anel.position.set(g.position.x, g.position.y + y * e, g.position.z)
        anel.rotation.y = g.rotation.y
        anel.userData.e = ra * e
        anelM.uniforms.uCor.value.set(PORTAIS[j].cor[1])
      }
    } else {
      anelT = Math.min(1, anelT + dt * 1.1)
    }
    const surge = suave(anelT)
    anel.scale.setScalar(anel.userData.e * (calmo.matches ? 1 : 0.9 + 0.1 * surge))
    anelM.uniforms.uA1.value = surge * (1 - faixa(mm, 9, 26))
    anel.visible = anelT > 0.01 && mm < 26
  }

  return { HALO, cerca }
}

export type Bolha = ReturnType<typeof montaBolha>
