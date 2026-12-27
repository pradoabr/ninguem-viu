import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gente } from "../../base/gente"
import type { Maos } from "../../base/maos"
import type { Materiais } from "../../base/materiais"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { FerramentasSchopenhauer } from "./ferramentas"
import { faixa, suave } from "../../../util/conta"

export function* montaPonteDeMaos(
  cenario: Base & Materiais & Plantio & Crescimento & Ferramentas & Esculturas & Gente & Maos & FerramentasSchopenhauer,
) {
  const { passeio, poe, matriz, punhado, lugarNovo, tinge, vivos, luzM, fixa, guardaGeo, loft, criaGente, maoG, tons7 } = cenario
  const g = lugarNovo(236, 352)
  const mao = maoG()
  const braco3 = loft(
    [
      [-1.3, -0.36, 0.33, 0.5],
      [-2.1, -0.75, 0.42, 0.5],
      [-2.9, -2, 0.52, 0.55],
      [-3.3, -4.5, 0.62],
      [-3.6, -9, 0.75],
      [-3.8, -20, 0.9],
    ],
    16,
  )
  const punho = loft(
    [
      [-3.25, -4.2, 0.72],
      [-3.36, -5.2, 0.86],
      [-3.55, -9, 0.98],
      [-3.8, -21, 1.25],
    ],
    16,
  )
  const peles: [string, string][] = [
    ["#eac5a2", "#96604f"],
    ["#a9714f", "#54302a"],
    ["#d9a479", "#824c3c"],
    ["#7d5140", "#3a2023"],
  ]
  const mangas = [0, 1, 2, 3, 4].map((k) => tinge(...tons7[k]))

  const ponte = Array.from({ length: 16 }, (_, i) => {
    const dd = 280.6 + i * 3.02
    const s = i % 2 ? 1 : -1
    const o = new THREE.Group()
    const [a, b] = tinge(...peles[(i * 3) % 4])
    o.add(poe(mao, a, b, 70), poe(braco3, a, b, 80), poe(punho, ...mangas[i % 5], 80))
    const p = lugar(dd, 0, 0)
    o.position.copy(p)
    o.rotation.y = giro(dd) + (s > 0 ? Math.PI : 0) + 0.1 * Math.sin(i * 2.3)
    o.scale.setScalar(1.42)
    g.add(o)
    return { o, d: dd, p, f: i }
  })

  vivos.push((t) => {
    if (!g.visible) {
      return
    }
    for (const q of ponte) {
      const k = suave(faixa(passeio.metroGuia, q.d - 17, q.d - 7))
      q.o.position.y =
        -0.02 - (1 - k) * 17 + 0.05 * (1 - faixa(Math.abs(passeio.metroGuia - q.d), 1.5, 5)) * -1 + 0.03 * Math.sin(t * 0.6 + q.f)
      q.o.visible = k > 0.001
    }
  })

  yield
  const Q = punhado(...tinge("#c98a86", "#6d3244"))
  const gt = criaGente()
  const Lz = punhado(luzM, null)
  const b = fixa(329.5, 3, 0, -0.5)
  gt.por(Q, b, 1, 1)
  Lz.por(guardaGeo(new THREE.SphereGeometry(0.16, 14, 10)), b.clone().multiply(matriz(0, 1.24, 0.52)), {
    d: 9999,
    v: { b, y: 1.27, p: 2 },
  })
  for (const k of [Q, gt.pele, gt.fio, Lz]) {
    k.fecha(g)
  }
  yield
}
