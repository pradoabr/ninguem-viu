import * as THREE from "three"
import type { Materiais } from "./materiais"
import type { Terreno } from "./terreno"
import type { Base, Entrega } from "../contexto"
import { COMUM } from "../../pintura/shaders"

export function* montaChao(cenario: Base & Terreno & Materiais) {
  const { relevo, lixo, cena, pinta, uniformes } = cenario

  {
    const g = new THREE.PlaneGeometry(260, 620, 170, 420)
    g.rotateX(-Math.PI / 2)
    g.translate(0, 0, -240)
    const p = g.attributes.position as THREE.BufferAttribute
    yield
    for (let i = 0; i < p.count; i++) {
      if (i % 9000 === 8999) {
        yield
      }
      p.setY(i, relevo(p.getX(i), p.getZ(i)))
    }
    yield
    g.computeVertexNormals()
    yield
    const m = new THREE.Mesh(g, pinta({ chao: true }))
    m.renderOrder = -1
    lixo.push(g)
    cena.add(m)
  }

  yield
  const fundoG = new THREE.PlaneGeometry(2, 2)
  const fundoM = new THREE.ShaderMaterial({
    uniforms: uniformes,
    depthWrite: false,
    depthTest: false,
    vertexShader: `
void main() {
    gl_Position=vec4(position.xy,1.,1.);
  }
`,
    fragmentShader: `
${COMUM} void main() {
    vec3 c=ceu(gl_FragCoord.xy);
    gl_FragColor=vec4(vira(c)*(1.+grao()*.05),1.);
  }
`,
  })
  const fundo = new THREE.Mesh(fundoG, fundoM)
  fundo.frustumCulled = false
  fundo.renderOrder = -10
  cena.add(fundo)
  lixo.push(fundoG, fundoM)
  return { fundoG }
}

export type Chao = Entrega<typeof montaChao>
