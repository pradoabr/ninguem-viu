import * as THREE from "three"
import type { Ferramentas } from "../../base/ferramentas"
import type { Maos } from "../../base/maos"
import type { Materiais } from "../../base/materiais"
import type { Ovelhas } from "../../base/ovelhas"
import type { Base, Entrega } from "../../contexto"

export function* montaFerramentasSchopenhauer(cenario: Base & Materiais & Ferramentas & Ovelhas & Maos) {
  const { pinta, escuro, sombraOv, sombraOvM, ouricoG } = cenario
  const tons7: [string, string][] = [
    ["#8d7bb0", "#3f3064"],
    ["#6f93a8", "#2c475f"],
    ["#c98a86", "#6d3244"],
    ["#d9b071", "#7a4d30"],
    ["#7fa58c", "#30524a"],
    ["#a9a3b8", "#4c4763"],
  ]
  const O1 = ouricoG()
  const oM = pinta({ tinta: ["#8b7467", "#3d2c33"] })
  const oE = pinta({ tinta: ["#e9dcc4", "#5a4148"] })
  const oC = pinta({ tinta: ["#d9b999", "#7c5548"] })

  const criaOurico = (e: number) => {
    const o = new THREE.Group()
    const c = new THREE.Group()
    c.add(new THREE.Mesh(O1.corpo, oM), new THREE.Mesh(O1.esp, oE), new THREE.Mesh(O1.cara, oC), new THREE.Mesh(O1.olhos, escuro))
    const pes = [
      [0.2, 0.13],
      [0.2, -0.13],
      [-0.2, 0.14],
      [-0.2, -0.14],
    ].map(([x, zz]) => {
      const q = new THREE.Mesh(O1.pe, escuro)
      q.position.set(x, 0.12, zz)
      o.add(q)
      return q
    })
    const s = new THREE.Mesh(sombraOv, sombraOvM)
    s.scale.set(0.5, 1, 0.36)
    s.position.y = 0.03
    o.add(c, s)
    o.scale.setScalar(e)
    o.userData.quem = "ouriço"
    return {
      o,
      anda(fase: number, k: number) {
        pes.forEach((q, i) => (q.rotation.z = 0.5 * k * Math.sin(fase * 9 + [0, Math.PI, Math.PI, 0][i])))
        c.position.y = 0.012 * k * Math.abs(Math.sin(fase * 9))
        c.rotation.z = 0.03 * k * Math.sin(fase * 9)
      },
    }
  }

  yield
  return { tons7, criaOurico }
}

export type FerramentasSchopenhauer = Entrega<typeof montaFerramentasSchopenhauer>
