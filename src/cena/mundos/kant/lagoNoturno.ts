import * as THREE from "three"
import type { Agua } from "../../base/agua"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { Noite } from "./noite"
import type { Ponte } from "./ponte"
import { faixa } from "../../../util/conta"

export function* montaLagoNoturno(
  cenario: Base & Terreno & Ponte & Noite & Plantio & Crescimento & Ferramentas & Arvores & Agua,
) {
  const {
    mundo,
    passeio,
    lixo,
    outro,
    cena,
    ambiente,
    nuvens,
    constM,
    noM,
    constG,
    noG,
    constel,
    livre,
    V3,
    matriz,
    AGUA,
    punhado,
    lugarNovo,
    escuro,
    escuroL,
    luzM,
    guardaGeo,
    noChao,
    vivos,
    acasoPlantas,
    galho,
    espelho,
  } = cenario
  const reflexo = new THREE.Group()
  const g = lugarNovo(362, 999)
  const T = punhado(escuro, escuroL)
  const Lz = punhado(luzM, null)
  espelho(g, 470, 0, 190, 130)
  const botao = guardaGeo(new THREE.OctahedronGeometry(0.12))
  const pet = guardaGeo(new THREE.ConeGeometry(0.07, 0.3, 5))

  for (let i = 0; i < 130; i++) {
    const dd = 384 + acasoPlantas() * 27
    const l = (i % 2 ? 1 : -1) * (1.7 + acasoPlantas() * acasoPlantas() * 12)
    const p = noChao(dd, l)
    if (!livre(dd, l, 0.3)) {
      continue
    }
    const a = 0.35 + acasoPlantas() * 0.75
    const topo = p.clone().add(new V3((acasoPlantas() - 0.5) * 0.3, a, 0))
    galho(T, p, topo, 0.014, 0.01)
    Lz.por(botao, matriz(topo.x, topo.y, topo.z), { d: -(dd - 12) })
    for (let k = 0; k < 5; k++) {
      Lz.por(
        pet,
        matriz(
          topo.x + Math.cos(k * 1.257) * 0.11,
          topo.y + 0.03,
          topo.z + Math.sin(k * 1.257) * 0.11,
          0,
          1,
          Math.sin(k * 1.257) * 1.1,
          -Math.cos(k * 1.257) * 1.1,
        ),
        { d: -(dd - 12) },
      )
    }
  }

  T.fecha(g)
  yield
  Lz.fecha(g)
  const lM = constM.clone()
  const pM = noM.clone()
  lM.depthTest = pM.depthTest = false
  lixo.push(lM, pM)
  const a = new THREE.LineSegments(constG, lM)
  const b = new THREE.Points(noG, pM)
  a.renderOrder = b.renderOrder = -0.4
  a.frustumCulled = b.frustumCulled = false
  reflexo.add(a, b)
  reflexo.position.copy(constel.position)
  reflexo.rotation.copy(constel.rotation)
  reflexo.scale.copy(constel.scale)
  reflexo.scale.y *= -1
  reflexo.position.y = 2 * AGUA - constel.position.y
  passeio.palco.add(reflexo)

  vivos.push(() => {
    reflexo.visible = constel.visible && passeio.metro > 400
    const k = faixa(passeio.metro, 400, 409)
    lM.opacity = constM.opacity * 0.45 * k
    pM.uniforms.uN.value = noM.uniforms.uN.value * 0.5 * k
    pM.uniforms.uP.value = noM.uniforms.uP.value
  })

  if (outro) {
    passeio.palco = cena
    passeio.lugares.length = vivos.length = 0
    if (ambiente.abismo && mundo !== "maquiavel") {
      cena.add(...nuvens)
    }
  }
}
