import * as THREE from "three"
import { giro } from "../../../caminho/trilho"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Terreno } from "../../base/terreno"
import type { Base, Entrega } from "../../contexto"
import { COMUM } from "../../../pintura/shaders"

export function* montaLuzDosCreditos(cenario: Base & Terreno & Materiais & Ferramentas) {
  const { passeio, lixo, pinta, uniformes, tinge, noChao } = cenario

  const luzB2 = pinta({ tinta: ["#fff3d6", "#f7d08c"] })
  const papel = tinge("#efece2", "#a7a69f")
  const noSitio = (o: THREE.Object3D, dd: number, l: number, y: number, ry = 0) => {
    const p = noChao(dd, l, y)
    o.position.copy(p)
    o.rotation.y = giro(dd) + ry
    return o
  }

  yield
  passeio.fimRede = new THREE.Vector3()

  const halo = (clar: number[], clarD: number[], g: THREE.Group) => {
    const cg = new THREE.BufferGeometry()
    cg.setAttribute("position", new THREE.Float32BufferAttribute(clar, 3))
    cg.setAttribute("aD", new THREE.Float32BufferAttribute(clarD, 1))
    const cm = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: uniformes,
      vertexShader: `
attribute float aD;
  uniform float uD,uH;
  varying float vK,vS,vD;
  void main() {
    vS=aD;
    vK=smoothstep(aD-2.,aD+7.,uD);
    vec4 v=modelViewMatrix*vec4(position,1.);
    vD=-v.z;
    gl_PointSize=min(uH*.42,uH*(.35+1.75*vK)/max(vD,1.));
    gl_Position=projectionMatrix*v;
  }
`,
      fragmentShader: `
${COMUM} varying float vK,vS,vD;
  void main() {
    vec2 p=gl_PointCoord-.5;
    float e=length(p)*2.+(rd(gl_PointCoord*.16+vS*.13).x-.5)*.55;
    float a=(.50*smoothstep(1.,.05,e)+.28*smoothstep(.42,.0,e))*vK*smoothstep(1.5,5.,vD);
    if(a<.004) discard;
    gl_FragColor=vec4(vira(mix(vec3(1.,.78,.44),vec3(1.,.95,.80),smoothstep(.7,.0,e))),a);
  }
`,
    })
    const halos = new THREE.Points(cg, cm)
    halos.frustumCulled = false
    halos.renderOrder = 3
    g.add(halos)
    lixo.push(cg, cm)
  }

  return { luzB2, papel, noSitio, halo }
}

export type LuzDosCreditos = Entrega<typeof montaLuzDosCreditos>
