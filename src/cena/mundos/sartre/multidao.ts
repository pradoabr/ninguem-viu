import * as THREE from "three"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import { faixa } from "../../../util/conta"

export function* montaMultidao(cenario: Base & Plantio & Crescimento & Ferramentas & Arvores & Esculturas & Letreiros) {
  const {
    matriz,
    punhado,
    lugarNovo,
    luzM,
    escuro,
    escuroL,
    tinge,
    guardaGeo,
    caixaGeo,
    fixa,
    acasoPlantas,
    tingeF,
    arvore,
    loft,
    lateS,
  } = cenario
  const g = lugarNovo(300, 418)
  const Lz = punhado(luzM, null)
  const Es = punhado(escuro, escuroL)
  const pele = punhado(...tinge("#e9c8a4", "#8f5e4c"))
  const cs = [
    ["#7f9f8c", "#2f4f46"],
    ["#c8a06c", "#6a452f"],
    ["#a86a62", "#54262f"],
    ["#6b8f9c", "#274654"],
    ["#e2d7b8", "#8f8a70"],
  ].map(([a, b]) => punhado(...tinge(a, b)))

  const corpoS = [
    lateS(
      [
        [0.34, 0],
        [0.36, 0.08],
        [0.22, 0.85],
        [0.3, 1.2],
        [0.27, 1.36],
        [0.08, 1.46],
        [0, 1.47],
      ],
      24,
    ),
    lateS(
      [
        [0.46, 0],
        [0.48, 0.08],
        [0.2, 0.92],
        [0.25, 1.18],
        [0.22, 1.32],
        [0.07, 1.42],
        [0, 1.43],
      ],
      24,
    ),
  ]
  const cab = guardaGeo(new THREE.SphereGeometry(0.165, 20, 16).scale(0.92, 1.15, 0.95))
  const cabelo = guardaGeo(new THREE.SphereGeometry(0.19, 22, 14, 0, 7, 0, 1.75))
  const coque = guardaGeo(new THREE.SphereGeometry(0.1, 8, 6))
  const braco = loft(
    [
      [0, 0, 0.065],
      [0.18, -0.26, 0.055],
      [0.4, -0.16, 0.045],
      [0.46, -0.14, 0.01],
    ],
    7,
  )
  const olhoS = guardaGeo(new THREE.SphereGeometry(0.016, 6, 5).scale(1, 1.25, 0.6))
  const narizS = guardaGeo(new THREE.SphereGeometry(0.024, 6, 5).scale(0.8, 1.2, 1))
  const la = guardaGeo(new THREE.SphereGeometry(0.13, 12, 9))
  const cx1 = caixaGeo(0.24, 0.05, 0.24)

  yield

  for (let i = 0; i < 74; i++) {
    if (i % 12 === 11) {
      yield
    }
    const s = i % 2 ? 1 : -1
    const dd = 338 + (i / 74) * 48 + acasoPlantas() * 0.8
    const l = s * (3.1 + (i % 6) * 1.5 + acasoPlantas() * 0.8)
    const e = i % 9 === 4 ? 0.66 : 0.9 + acasoPlantas() * 0.22
    const b = fixa(dd, l + s * 2.7 * faixa(dd, 363, 371), 0, -s * (0.9 + acasoPlantas() * 0.5), e)
    const Q = cs[(i * 7) % 5]
    const cV = { b, y: 1.44, p: 1 }
    const mV = { b, y: 1.26, p: 2 }
    Q.por(corpoS[i % 2], b, { angulo: 60, v: { b, p: 0 } })
    pele.por(cab, b.clone().multiply(matriz(0, 1.6 - (i % 2) * 0.04, 0.02)), { angulo: 90, v: cV })
    pele.por(narizS, b.clone().multiply(matriz(0, 1.56 - (i % 2) * 0.04, 0.178)), { angulo: 90, v: cV })
    for (const q of [-1, 1]) {
      Es.por(olhoS, b.clone().multiply(matriz(q * 0.056, 1.6 - (i % 2) * 0.04, 0.17)), { angulo: 90, v: cV })
    }
    Es.por(cabelo, b.clone().multiply(matriz(0, 1.63 - (i % 2) * 0.04, -0.03, 0, 1, -0.35)), { angulo: 90, v: cV })
    if (i % 4 === 1) {
      Es.por(coque, b.clone().multiply(matriz(0, 1.76, -0.14)), { angulo: 90, v: cV })
    }
    for (const q of [-1, 1]) {
      Q.por(braco, b.clone().multiply(matriz(q * 0.24, 1.26, 0.02, -Math.PI / 2 + q * 0.42)), { angulo: 60, v: mV })
    }
    Lz.por(la, b.clone().multiply(matriz(0, 1.12, 0.52)), { d: -(dd - 27 + Math.abs(l) * 0.9), v: mV })
    Es.por(cx1, b.clone().multiply(matriz(0, 1.27, 0.52)), { v: mV })
    Es.por(cx1, b.clone().multiply(matriz(0, 0.97, 0.52)), { v: mV })
  }

  for (const k of [Lz, Es, pele, ...cs]) {
    k.fecha(g)
    yield
  }
  const T = punhado(escuro, escuroL)
  const C1 = punhado(tingeF("#a9c08c", "#46684f"), null, true)
  for (const [dd, l] of [
    [336, -14],
    [343, 15],
    [352, -17],
    [361, 16],
    [370, -15],
    [379, 17],
  ]) {
    arvore(T, C1, dd, l, 4 + acasoPlantas() * 1.5, 1.9)
  }
  T.fecha(g)
  C1.fecha(g)
  yield
}
