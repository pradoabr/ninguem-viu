import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Bocas } from "../../base/bocas"
import type { Materiais } from "../../base/materiais"
import type { Base, Entrega } from "../../contexto"
import type { Galeria } from "./galeria"

type Solta = {
  o: THREE.Object3D
  de: THREE.Vector3
  para: THREE.Vector3
  r: number[]
  g: number
  ponte?: { p: THREE.Vector3; g: number }
}

export function* montaTorreSolta(cenario: Base & Materiais & Bocas & Galeria) {
  const { passeio, poe, acasoPedras, ladoG } = cenario
  const soltas: Solta[] = []

  ;[9, 9, 7, 7, 5, 5, 3, 1].forEach((n, a) => {
    for (let i = 0; i < n; i++) {
      const g = new THREE.Group()
      g.add(poe(ladoG))
      const x = (i - (n - 1) / 2) * 3.35
      const de = lugar(264, x, a * 4.4 - 0.3)
      const q = [acasoPedras(), acasoPedras(), acasoPedras(), acasoPedras(), acasoPedras()]
      const lado = (x === 0 ? (q[0] - 0.5) * 8 : x * 1.1) + (q[1] - 0.5) * 16
      const para = lugar(
        264 + (q[2] - 0.45) * 46,
        Math.abs(lado) < 4.5 ? Math.sign(lado || 1) * (4.5 + q[0] * 5) : lado,
        1.5 + a * 2.4 + q[3] * 9,
      )
      g.position.copy(de)
      g.rotation.y = giro(264)
      passeio.palco.add(g)
      soltas.push({ o: g, de, para, r: q, g: giro(264) })
    }
  })

  yield
  return { soltas }
}

export type TorreSolta = Entrega<typeof montaTorreSolta>
