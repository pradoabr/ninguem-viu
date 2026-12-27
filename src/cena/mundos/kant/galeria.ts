import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Materiais } from "../../base/materiais"
import type { Pecas } from "../../base/pecas"
import type { Placas } from "../../base/placas"
import type { Base, Entrega } from "../../contexto"
import { perfil } from "../../../figuras/perfil"

export function* montaGaleria(cenario: Base & Materiais & Pecas & Placas) {
  const { passeio, poe, extruda, arcoForma, placa } = cenario
  const galG = extruda(arcoForma(9, 11, 6.2, 9.4, 0.08), 1.6)
  const ladoG = extruda(arcoForma(3.1, 4.4, 2, 3.5), 1)
  const todos = perfil("#12304f", "#dd9c2b")
  const galeria: { o: THREE.Object3D; d: number; y: number }[] = []

  for (let i = 0; i < 9; i++) {
    const d = 193 + i * 5.2
    const a = poe(galG)
    lugar(d, 0, -0.3, a.position)
    a.rotation.y = giro(d)
    passeio.palco.add(a)
    galeria.push({ o: a, d, y: -0.3 })
    for (const s of [-1, 1]) {
      for (let n = 0; n < 3; n++) {
        const g = new THREE.Group()
        g.add(poe(ladoG))
        const f = placa(todos, 2.3)
        f.position.set(0, 0.02, 0)
        g.add(f)
        lugar(d + 2.6, s * (5.1 + n * 1.5), n * 4.4 - 0.3, g.position)
        g.rotation.y = giro(d + 2.6) + (s * -Math.PI) / 2 + (s > 0 ? Math.PI : 0) * 1
        if (s < 0) {
          f.scale.x = -1
        }
        passeio.palco.add(g)
        galeria.push({ o: g, d: d + 2.6, y: n * 4.4 - 0.3 })
      }
    }
  }

  yield
  return { galG, ladoG, galeria }
}

export type Galeria = Entrega<typeof montaGaleria>
