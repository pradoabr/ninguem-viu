import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Materiais } from "../../base/materiais"
import type { Pecas } from "../../base/pecas"
import type { Placas } from "../../base/placas"
import type { Terreno } from "../../base/terreno"
import type { Base, Entrega } from "../../contexto"
import type { Totens } from "./totens"
import { perfil } from "../../../figuras/perfil"

export function* montaPedestais(cenario: Base & Terreno & Materiais & Pecas & Totens & Placas) {
  const { passeio, relevo, pinta, poe, extruda, arcoForma, poeColuna, emPe0, placa } = cenario
  const quem = [perfil("#1b3a42", "#d99a35"), perfil("#1b3a42", "#7b86b5"), perfil("#1b3a42", "#c9473d")]
  const trio: { g: THREE.Group; m: THREE.ShaderMaterial[] }[] = []
  const pedG = new THREE.LatheGeometry(
    [
      [1.5, 0],
      [1.5, 0.4],
      [1, 0.8],
      [0.72, 2],
      [0.62, 6],
      [0.95, 6.3],
      [1.25, 6.5],
      [1.25, 6.8],
      [0, 6.8],
    ].map(([x, y]) => new THREE.Vector2(x, y)),
    26,
  )
  const nichoG = extruda(arcoForma(3.2, 4.6, 2.1, 3.6), 1.3)

  ;[
    [164, -6.6],
    [169, 7],
    [181, 0.001],
  ].forEach(([d, l], i) => {
    const g = new THREE.Group()
    const m = pinta({ alfa: true })
    const t = pinta({}, true)
    const a = poe(pedG, m, t)
    const b = poe(nichoG, m, t)
    b.position.y = 6.8
    const f = placa(quem[i], 2.5)
    f.position.y = 6.82
    g.add(a, b, f)
    const p = lugar(d, l * (emPe0 ? 0.55 : 1), 0)
    g.position.set(p.x, relevo(p.x, p.z) - 0.3 + (i === 2 ? 3.4 : 0), p.z)
    g.rotation.y = giro(d) + (i === 2 ? 0 : l > 0 ? -0.35 : 0.35)
    if (i === 2) {
      a.scale.y = 0.55
      a.position.y = 3.06
      const base = poe(extruda(arcoForma(6, 6.6, 4, 5.4), 2.4), m, t)
      base.position.y = -3.4
      g.add(base)
    }
    passeio.palco.add(g)
    trio.push({ g, m: [m, t, f.material as THREE.ShaderMaterial] })
  })

  for (const [d, l, t, e] of [
    [146, -22, 1, 0.8],
    [150, 26, 0, 0.8],
    [172, -28, 0, 1],
    [176, 24, 1, 0.9],
    [184, -17, 2, 1],
    [160, 46, 1, 1.1],
  ]) {
    poeColuna(d, l, t, e)
  }
  yield
  return { trio, nichoG }
}

export type Pedestais = Entrega<typeof montaPedestais>
