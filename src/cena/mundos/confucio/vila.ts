import * as THREE from "three"
import { giro } from "../../../caminho/trilho"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gente } from "../../base/gente"
import type { Letreiros } from "../../base/letreiros"
import type { Materiais } from "../../base/materiais"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { FerramentasConfucio } from "./ferramentas"
import { faixa, suave } from "../../../util/conta"

export function* montaVila(
  cenario: Base & Materiais & Plantio & Crescimento & Ferramentas & Esculturas & Letreiros & Gente & FerramentasConfucio,
) {
  const {
    passeio,
    poe,
    matriz,
    V3,
    punhado,
    lugarNovo,
    tinge,
    luzM,
    guardaGeo,
    caixaGeo,
    fixa,
    vivos,
    funde,
    lateS,
    criaGente,
    cal,
    telha,
    laca,
    tons8,
    tetoC,
    bambuzal,
  } = cenario
  const g = lugarNovo(24, 120)
  const Pa = cal.map(([a, b]) => punhado(...tinge(a, b)))
  const Te = punhado(...telha)
  const Ma = punhado(...laca)
  const Pe = punhado(...tinge("#b9b1a6", "#5f5a5c"))
  const Lz = punhado(luzM, null)
  const Po = tons8.slice(0, 5).map(([a, b]) => punhado(...tinge(a, b)))
  const Vb = punhado(...tinge("#9db46a", "#4a6236", true), true)
  const Fb = punhado(...tinge("#a9c274", "#4d6a39", true), true)

  const teto1 = tetoC(5.4, 4.2, 1.9)
  const marcoP = [
    [-0.86, 1.2, 0.2, 2.5],
    [0.86, 1.2, 0.2, 2.5],
    [0, 2.52, 1.92, 0.22],
  ]
  const luzP = guardaGeo(new THREE.PlaneGeometry(1.5, 2.35).translate(0, 1.18, 0))
  const folhaP = funde([
    [caixaGeo(1.5, 2.34, 0.08), matriz(0, 1.18, 0)],
    ...[-0.36, 0.36].flatMap((x) =>
      [0.62, 1.72].map((y) => [caixaGeo(0.5, 0.8, 0.05), matriz(x, y, 0.05)] as [THREE.BufferGeometry, THREE.Matrix4]),
    ),
  ])

  const potinho = lateS(
    [
      [0, 0],
      [0.09, 0.01],
      [0.15, 0.1],
      [0.13, 0.19],
      [0.075, 0.23],
      [0.09, 0.27],
      [0, 0.27],
    ],
    20,
  )
  const pote = lateS(
    [
      [0, 0],
      [0.26, 0.02],
      [0.42, 0.3],
      [0.38, 0.56],
      [0.2, 0.7],
      [0.24, 0.8],
      [0.2, 0.82],
      [0, 0.6],
    ],
    22,
  )
  const pano = lateS(
    [
      [0, 0.94],
      [0.16, 0.92],
      [0.26, 0.82],
      [0.3, 0.7],
      [0.27, 0.7],
      [0, 0.86],
    ],
    18,
  )
  const portas: { o: THREE.Group; q: THREE.Group; d: number; s: number; de: THREE.Vector3; ate: THREE.Vector3 }[] = []
  const casas = [
    [57, -7.8],
    [63.5, 7.9],
    [71, -8],
    [78, 7.8],
    [85.5, -7.8],
    [92, 8],
    [99.5, -7.9],
    [106, 7.8],
  ]

  for (let i = 0; i < casas.length; i++) {
    const [dd, l] = casas[i]
    const s = Math.sign(l)
    const B = fixa(dd, l, 0, (-s * Math.PI) / 2 + s * 0.42)
    const c = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))
    const P = Pa[(i * 3 + (i >> 2)) % 4]
    const zf = 2.1
    Pe.por(caixaGeo(6.1, 0.5, 5), c(0, 0, 0))
    P.por(caixaGeo(5.2, 3, 4.1), c(0, 1.6, 0))
    Te.por(teto1, c(0, 3.02, 0), { angulo: 50 })
    Ma.por(caixaGeo(5.7, 0.2, 4.6), c(0, 3, 0))
    for (const x of [-2.55, 2.55]) {
      for (const q of [-2, 2.12]) {
        Ma.por(guardaGeo(new THREE.CylinderGeometry(0.14, 0.15, 3, 12)), c(x, 1.5, q), { angulo: 60 })
      }
    }
    for (const [x, y, w, h] of marcoP) {
      Ma.por(caixaGeo(w, h, 0.26), c(x, y, zf))
    }
    Lz.por(luzP, c(0, 0.02, zf + 0.03), { d: 9999 })
    Pe.por(caixaGeo(2.4, 0.18, 1), c(0, 0.06, zf + 0.8))

    for (const x of [-1.75, 1.75]) {
      Lz.por(caixaGeo(0.92, 1, 0.04), c(x, 1.75, zf - 0.02), { d: i % 4 === 1 ? dd + 9 : -(dd - 12) })
      for (const y of [1.22, 2.28]) {
        Ma.por(caixaGeo(1.06, 0.1, 0.12), c(x, y, zf))
      }
      for (const q of [-0.5, -0.17, 0.17, 0.5]) {
        Ma.por(caixaGeo(q * q > 0.1 ? 0.1 : 0.05, 1.1, 0.1), c(x + q, 1.75, zf))
      }
      for (const y of [1.55, 1.95]) {
        Ma.por(caixaGeo(0.95, 0.045, 0.08), c(x, y, zf))
      }
    }

    const o = new THREE.Group()
    const f = poe(folhaP, ...tinge(...tons8[(i * 5 + 2) % 6]))
    f.position.x = 0.76
    o.add(f)
    o.position.setFromMatrixPosition(c(-0.76, 0.02, zf + 0.2))
    o.rotation.y = giro(dd) - (s * Math.PI) / 2 + s * 0.42
    g.add(o)

    const q = new THREE.Group()
    const gt = criaGente()
    const R1 = punhado(...tinge(...tons8[(i * 5 + 4) % 6]))
    const Vi = punhado(...tinge("#7a4a35", "#321b1c"))
    gt.por(R1, matriz(0, 0, 0, 0, 1.12), i, 1)
    Vi.por(potinho, matriz(0, 1.34, 0.56), { angulo: 60 })
    for (const x of [R1, gt.pele, gt.fio, Vi]) {
      x.fecha(q)
    }
    q.rotation.y = o.rotation.y
    g.add(q)
    portas.push({
      o,
      q,
      d: dd,
      s,
      de: new V3().setFromMatrixPosition(c(0, 0.12, zf - 0.7)),
      ate: new V3().setFromMatrixPosition(c(0.15, 0.14, zf + 0.85)),
    })

    for (const [x, zz, e] of [
      [2.0, 0.75, 1.05],
      [2.75, 0.55, 0.8],
    ]) {
      Po[(i + (x > 2.5 ? 1 : 0)) % 5].por(pote, c(x * (i % 2 ? -1 : 1), 0.02, zf + zz, 0, e), { angulo: 60 })
      Ma.por(pano, c(x * (i % 2 ? -1 : 1), 0.02, zf + zz, 0, e), { angulo: 60 })
    }
    if (i % 2) {
      yield
    }
  }

  vivos.push(() => {
    if (!g.visible) {
      return
    }
    for (const p of portas) {
      const k = suave(faixa(passeio.metroGuia, p.d - 15, p.d - 8))
      const a = suave(faixa(passeio.metroGuia, p.d - 11.5, p.d - 4.5))
      p.o.rotation.y = giro(p.d) - (p.s * Math.PI) / 2 + p.s * 0.42 - 1.9 * k
      p.q.position.lerpVectors(p.de, p.ate, a)
    }
  })

  for (const [dd, l, n] of [
    [49.5, -9.5, 7],
    [50.5, 9.5, 7],
    [64, -12.5, 8],
    [70.5, 12.5, 8],
    [78.5, -12.8, 8],
    [85, 12.6, 8],
    [92.5, -12.6, 8],
    [99, 12.8, 8],
    [107, -12.5, 7],
    [113, 12.5, 7],
  ]) {
    bambuzal(Vb, Fb, dd, l, n)
    yield
  }
  for (const [dd, l, e] of [
    [60.2, -4.7, 1],
    [61, -5.2, 0.7],
    [67, 5, 1.1],
    [81.5, 4.7, 0.9],
    [82.3, 5.3, 1.2],
    [89.2, -4.7, 1],
    [96, 5, 0.8],
    [103.2, -4.7, 1.1],
  ]) {
    Po[Math.round(dd) % 5].por(pote, fixa(dd, l, 0, 0, e), { angulo: 60 })
  }
  for (const k of [...Pa, ...Po, Te, Ma, Pe, Lz, Vb, Fb]) {
    k.fecha(g)
    yield
  }
  yield
}
