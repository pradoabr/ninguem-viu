import * as THREE from "three"
import { lugar } from "../../../caminho/trilho"
import type { Agua } from "../../base/agua"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Moldes } from "../../base/moldes"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { Totens } from "../kant/totens"
import { faixa } from "../../../util/conta"

export function montaEstrela(cenario: Base & Materiais & Totens & Plantio & Ferramentas & Agua & Moldes) {
  const { passeio, poe, emPe0, matriz, lugarNovo, guardaGeo, tinge, vivos, espelho, punhadoPedra, rocha } = cenario
  const g = lugarNovo(336, 460)
  espelho(g, 472, 0, 230, 134)
  const es = new THREE.Group()
  const nuc = guardaGeo(new THREE.OctahedronGeometry(0.5))
  const [e1, e2] = tinge("#fff3c9", "#f0b04e")
  for (let k = 0; k < 4; k++) {
    const q = poe(nuc, e1, e2, 90)
    q.rotation.z = (k * Math.PI) / 4
    q.scale.set(k % 2 ? 0.2 : 0.3, k % 2 ? 1.5 : 2.7, 0.3)
    es.add(q)
  }
  g.add(es)

  const rasto = Array.from({ length: 54 }, (_, i) => {
    const q = new THREE.Mesh(guardaGeo(new THREE.OctahedronGeometry(0.17 * (1 - i / 60))), e1)
    g.add(q)
    return q
  })
  const pos = (u: number, v3: THREE.Vector3) => {
    lugar(
      438 + 5 * Math.cos(u * 0.62),
      (emPe0 ? 4.2 : 10) * Math.sin(u * 0.55),
      9.5 + 3.4 * Math.sin(u * 1.1 + 0.6) + (emPe0 ? 1.5 : 0),
      v3,
    )
    return v3
  }

  vivos.push((t) => {
    if (!g.visible) {
      return
    }
    const k = faixa(passeio.metro, 384, 404)
    const u = t * 0.9 + 1.2
    const some = 1 - faixa(passeio.sobeCeu, 0, 0.3)
    es.visible = k * some > 0.01
    pos(u, es.position)
    es.rotation.set(0, 0.5 * Math.sin(u), u * 0.7)
    es.scale.setScalar(0.9 * k * some + 0.001)
    rasto.forEach((q, i) => {
      pos(u - 0.07 * (i + 1), q.position)
      q.visible = k > 0.3 && i < 54 * some
      q.rotation.z = i
    })
  })

  const P = punhadoPedra()
  for (const [dd, l, e] of [
    [470, -50, 10],
    [494, -30, 8],
    [486, 52, 13],
    [500, 76, 16],
  ]) {
    const p = lugar(dd, l, -1.2)
    P.por(rocha[Math.round(e) % 3], matriz(p.x, p.y, p.z, e, [e * 1.7, e * 0.5, e]), { angulo: 48 })
  }
  P.fecha(g)
}
