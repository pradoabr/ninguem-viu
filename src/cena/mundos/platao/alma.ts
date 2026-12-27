import * as THREE from "three"
import { giro } from "../../../caminho/trilho"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { Totens } from "../kant/totens"
import { COMUM } from "../../../pintura/shaders"
import { faixa } from "../../../util/conta"

export function* montaAlma(cenario: Base & Terreno & Materiais & Totens & Plantio & Crescimento & Ferramentas & Esculturas) {
  const {
    passeio,
    lixo,
    calmo,
    poe,
    uniformes,
    emPe0,
    matriz,
    punhado,
    lugarNovo,
    noChao,
    guardaGeo,
    vivos,
    liraG,
    ouro,
    ouroL,
  } = cenario
  const g = lugarNovo(270, 350)
  const L1 = liraG(false)
  const o = new THREE.Group()
  const b = noChao(331, 0, -0.3)
  o.add(...L1.map((q) => poe(q, ouro, ouroL, 50)))
  o.position.copy(b)
  o.rotation.y = giro(331)
  o.scale.setScalar(emPe0 ? 4.8 : 5.6)
  g.add(o)

  const corM = new THREE.ShaderMaterial({
    uniforms: { ...uniformes, uT: { value: 0 }, uV: { value: new Array(6).fill(0) } },
    vertexShader: `
attribute float aD;
  uniform float uT;
  uniform float uV[6];
  varying float vD;
  void main() {
    int k=int(aD+.5);
    float a=0.;
    for(int i=0;i<6;i++) if(i==k) a=uV[i];
    float e=(aD-2.5)*.145;
    vec3 p=position;
    float s=clamp(-(viewMatrix*modelMatrix*vec4(e,p.y,0.,1.)).z/9.,.1,1.);
    p.x=e+(p.x-e)*s;
    p.z*=s;
    vec4 w=modelMatrix*vec4(p,1.);
    w.x+=a*sin((position.y-.05)/1.97*3.1416)*sin(uT*46.+aD)*.13;
    vec4 v=viewMatrix*w;
    vD=-v.z;
    gl_Position=projectionMatrix*v;
  }
`,
    fragmentShader: `
${COMUM} varying float vD;
  void main() {
    gl_FragColor=vec4(vira(mix(uTraco,uSombra,.25)),1.);
  }
`,
  })

  const co = punhado(corM, null)
  const fioC = guardaGeo(new THREE.CylinderGeometry(0.0045, 0.0045, 1.97, 5, 16))
  for (let k = 0; k < 6; k++) {
    co.por(fioC, matriz((k - 2.5) * 0.145, 1.035, 0), { d: k })
  }
  co.fecha(o)
  lixo.push(corM)

  vivos.push((t) => {
    corM.uniforms.uT.value = t
    for (let k = 0; k < 6; k++) {
      const u = passeio.metroGuia - 329.4 - k * 0.55
      corM.uniforms.uV.value[k] = calmo.matches ? 0 : faixa(u, 0, 0.25) * (1 - faixa(u, 1, 9))
    }
  })

  yield
}
