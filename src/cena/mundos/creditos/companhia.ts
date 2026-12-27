import * as THREE from "three"
import { VOLTA_N, naVolta } from "../../../caminho/trilho"
import type { Agua } from "../../base/agua"
import type { Arvores } from "../../base/arvores"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Moldes } from "../../base/moldes"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { Volta } from "./volta"

export function montaCompanhia(cenario: Base & Terreno & Plantio & Ferramentas & Arvores & Agua & Moldes & Letreiros & Volta) {
  const {
    relevo,
    matriz,
    guardaGeo,
    caixaGeo,
    arvore,
    aguaM,
    rocha,
    lateS,
    g,
    cla,
    fv,
    Ma,
    Es,
    abreLivro,
    azul,
    Li,
    mantaAoVento,
    T,
    C2,
  } = cenario
  const c = naVolta(82 + VOLTA_N, 6.6, 0)
  const q = new THREE.Mesh(guardaGeo(new THREE.CircleGeometry(3.2, 44).rotateX(-Math.PI / 2)), aguaM)
  q.position.set(c.x, Math.max(0, relevo(c.x, c.z)) + 0.13, c.z)
  q.renderOrder = 0.1
  g.add(q)
  for (let k = 0; k < 26; k++) {
    const a = (k / 26) * Math.PI * 2
    cla.por(
      rocha[k % 3],
      matriz(c.x + Math.cos(a) * 3.25, Math.max(0, relevo(c.x, c.z)) + 0.05, c.z + Math.sin(a) * 3.25, k, 0.28 + (k % 3) * 0.07),
      { angulo: 60 },
    )
  }
  const b = fv(83, -4, 0, 1.35, 1.15)
  const em = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
  Ma.por(caixaGeo(2.6, 0.12, 0.8), em(0, 0.62, 0))
  for (const y of [1, 1.32]) {
    Ma.por(caixaGeo(2.6, 0.18, 0.07), em(0, y, -0.4, 0, 1, -0.12))
  }
  for (const x of [-1.1, 1.1]) {
    Es.por(caixaGeo(0.1, 0.62, 0.7), em(x, 0.31, 0))
    Es.por(caixaGeo(0.09, 0.9, 0.09), em(x, 1.02, -0.42, 0, 1, -0.12))
  }
  abreLivro(b.clone().multiply(matriz(0.04, 0.69, 0.0, 0.07, 1.42)))
  azul.por(
    lateS(
      [
        [0, 0],
        [0.09, 0],
        [0.13, 0.12],
        [0.13, 0.22],
        [0.11, 0.22],
        [0, 0.08],
      ],
      18,
    ),
    em(-0.93, 0.68, 0.12),
    { angulo: 70 },
  )
  azul.por(guardaGeo(new THREE.TorusGeometry(0.06, 0.018, 7, 16)), em(-1.08, 0.8, 0.12), { angulo: 80 })
  Li.por(caixaGeo(0.62, 0.05, 0.86), em(1.0, 0.7, 0.04))
  mantaAoVento(b.clone().multiply(matriz(1.0, 0.72, 0.45, 0, [0.69, 1, 1])))
  arvore(T, C2, 340, -14, 4, 2)
}
