import * as THREE from "three"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Moldes } from "../../base/moldes"
import type { Ovelhas } from "../../base/ovelhas"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"

export function* montaLapides(
  cenario: Base & Pecas & Plantio & Crescimento & Ferramentas & Arvores & Moldes & Ovelhas & Letreiros,
) {
  const {
    passeio,
    extruda,
    matriz,
    V3,
    punhado,
    lugarNovo,
    escuro,
    escuroL,
    guardaGeo,
    caixaGeo,
    fixa,
    noChao,
    acasoPlantas,
    tronco2,
    galho,
    punhadoPedra,
    rebanho,
    escrito,
  } = cenario
  yield
  passeio.soltaRebanho = (): unknown => 0
  const g = lugarNovo(40, 128)
  const P = punhadoPedra()
  const T = punhado(escuro, escuroL)
  const ls = new THREE.Shape()
  ls.moveTo(-0.95, 0)
  ls.lineTo(-0.95, 2.5)
  ls.absarc(0, 2.5, 0.95, Math.PI, 0, true)
  ls.lineTo(0.95, 0)
  ls.closePath()
  const laje = guardaGeo(extruda(ls, 0.34))
  const base = caixaGeo(2.4, 0.36, 0.8)
  const ordens = [
    "não copie",
    "obedeça",
    "seja bom",
    "não minta",
    "tenha culpa",
    "agradeça",
    "não pergunte",
    "faça igual",
    "abaixe a cabeça",
    "seja original",
  ]

  ordens.forEach((texto, i) => {
    const s = i % 2 ? 1 : -1
    const dd = 64 + i * 4.3
    const l = s * (4.6 + (i % 3) * 1.1)
    const e = 1 + (i % 4) * 0.28
    const M = fixa(dd, l, -0.12, -s * 0.42, e).multiply(matriz(0, 0, 0, 0, 1, 0, (acasoPlantas() - 0.5) * 0.14))
    P.por(laje, M.clone().multiply(matriz(0, 0.25, 0)))
    P.por(base, M.clone().multiply(matriz(0, 0.18, 0)))
    const f = escrito(texto, 0.36)
    f.applyMatrix4(M.clone().multiply(matriz(0, 1.75, 0.2)))
    g.add(f)
  })

  for (let i = 0; i < 26; i++) {
    const s = i % 2 ? 1 : -1
    const e = 0.7 + acasoPlantas() * 1.5
    P.por(
      laje,
      fixa(60 + i * 1.9, s * (11 + acasoPlantas() * 24), -0.3, (acasoPlantas() - 0.5) * 0.8, e).multiply(
        matriz(0, 0, 0, 0, 1, 0, (acasoPlantas() - 0.5) * 0.3),
      ),
    )
  }

  for (const [dd, l, h] of [
    [70, -15, 6],
    [88, 16, 7],
    [99, -13, 6.4],
  ]) {
    const topo = tronco2(T, noChao(dd, l), h, 0.3, (acasoPlantas() - 0.5) * 3)
    for (let k = 0; k < 7; k++) {
      const s = k % 2 ? 1 : -1
      const de = topo.clone().add(new V3(0, -h * 0.08 * k, 0))
      const a = de.clone().add(new V3(s * (1 + acasoPlantas() * 1.6), 0.7 + acasoPlantas(), acasoPlantas() - 0.5))
      galho(T, de, a, 0.09, 0.04)
      galho(T, a, a.clone().add(new V3(s * (0.5 + acasoPlantas() * 0.6), 0.5 - acasoPlantas() * 0.4, 0)), 0.04, 0.012)
    }
  }

  P.fecha(g)
  yield
  T.fecha(g)
  passeio.soltaRebanho = () =>
    rebanho(
      g,
      [
        [61, 4.4, 0.95],
        [66, -3.3, 0.92],
        [70.5, 7.6, 1.05],
        [75, 3.4, 0.88],
        [79, -7.8, 1],
        [84, 4, 1],
        [88.5, -3.6, 0.9, 1],
        [93, 8.4, 0.95],
        [96, -8.6, 1.06],
        [101, 3.7, 0.92],
        [105.5, -3.5, 0.98],
        [115, 4.2, 0.9],
        [123, -3.6, 1],
        [131, 3.4, 0.94],
      ].map(([dd, l, e, n]) => ({ dd, l, e, negra: !!n })),
    )
  yield
}
