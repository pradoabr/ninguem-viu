import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Agua } from "../../base/agua"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Moldes } from "../../base/moldes"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import { faixa } from "../../../util/conta"

export function montaPapelEmBranco(cenario: Base & Terreno & Materiais & Plantio & Ferramentas & Esculturas & Agua & Moldes) {
  const {
    passeio,
    lixo,
    pinta,
    poe,
    matriz,
    lugarNovo,
    tinge,
    caixaGeo,
    guardaGeo,
    noChao,
    vivos,
    escuro,
    escuroL,
    funde,
    loft,
    ouro,
    ouroL,
    espelho,
    punhadoPedra,
    rocha,
  } = cenario
  const g = lugarNovo(330, 460)
  espelho(g, 472, 0, 230, 134)

  const risco = pinta({ tinta: ["#5b7f6a", "#2b4438"] }, true)
  const solido = tinge("#d8655c", "#7f2436")
  const so = (q: THREE.BufferGeometry, ang = 24) => {
    const l = new THREE.LineSegments(new THREE.EdgesGeometry(q, ang), risco)
    lixo.push(l.geometry)
    return l
  }

  const casaG = funde([
    [caixaGeo(3, 2.6, 2.6), matriz(0, 1.3, 0)],
    [guardaGeo(new THREE.CylinderGeometry(0.01, 2.3, 1.7, 4).rotateY(Math.PI / 4)), matriz(0, 3.45, 0)],
    [caixaGeo(0.8, 1.5, 0.05), matriz(0, 0.75, 1.33)],
    [caixaGeo(0.4, 1, 0.4), matriz(0.8, 3.6, 0)],
  ])
  const arvG = funde([
    [guardaGeo(new THREE.CylinderGeometry(0.14, 0.2, 2, 6)), matriz(0, 1, 0)],
    [guardaGeo(new THREE.IcosahedronGeometry(1.3, 1)), matriz(0, 2.9, 0)],
  ])
  const barG = funde([
    [
      loft(
        [
          [-1.7, 0.75, 0.05],
          [-1.3, 0.35, 0.34, 0.42],
          [0, 0.2, 0.42, 0.6],
          [1.3, 0.38, 0.3, 0.36],
          [1.9, 0.95, 0.04],
        ],
        10,
      ),
    ],
    [guardaGeo(new THREE.CylinderGeometry(0.04, 0.04, 3, 5)), matriz(0, 1.9, 0)],
  ])

  const des = (
    [
      [391, -7, casaG, 1.1, 24],
      [393, 7.5, arvG, 1.2, 12],
      [397, -11, arvG, 1.4, 12],
      [400, 9.5, casaG, 1.3, 24],
      [402, -7.4, arvG, 1, 12],
      [421, -9, barG, 1.6, 30],
      [432, 13, barG, 1.9, 30],
    ] as const
  ).map(([dd, l, q, e, a]) => {
    const o = new THREE.Group()
    const li = so(q, a)
    const n = li.geometry.attributes.position.count
    const p = dd > 410 ? lugar(dd, l, -0.35) : noChao(dd, l, -0.05)
    o.add(li)
    o.position.copy(p)
    o.rotation.y = giro(dd) - Math.sign(l) * 0.5
    o.scale.setScalar(e)
    g.add(o)
    return { li, n, d: dd }
  })

  vivos.push(() => {
    for (const q of des) {
      q.li.geometry.setDrawRange(
        0,
        Math.floor((faixa(passeio.metroGuia, Math.min(q.d, 412) - 12, Math.min(q.d, 412) + 3) * q.n) / 2) * 2,
      )
    }
  })

  const lp = new THREE.Group()
  const cor6 = guardaGeo(new THREE.CylinderGeometry(0.42, 0.42, 6.4, 6))
  const c = poe(cor6, ...solido)
  c.position.y = 5.1
  const po = poe(guardaGeo(new THREE.CylinderGeometry(0.42, 0.1, 1.5, 6)), ...tinge("#ecd2a6", "#a9764c"))
  po.position.y = 1.15
  const gr = poe(guardaGeo(new THREE.ConeGeometry(0.1, 0.42, 6).rotateX(Math.PI)), escuro, escuroL)
  gr.position.y = 0.2
  const vi = poe(guardaGeo(new THREE.CylinderGeometry(0.45, 0.45, 0.5, 12)), ouro, ouroL, 60)
  vi.position.y = 8.5
  const bo = poe(guardaGeo(new THREE.CylinderGeometry(0.4, 0.42, 0.6, 12)), ...tinge("#f0b3a6", "#a5525a"), 60)
  bo.position.y = 9
  lp.add(c, po, gr, vi, bo)
  lp.position.copy(noChao(398, 5.4))
  lp.rotation.set(0.1, 0, -0.32)
  g.add(lp)
  const P = punhadoPedra()
  for (const [dd, l, e] of [
    [470, -50, 9],
    [490, 46, 11],
    [500, -78, 14],
  ]) {
    const p = lugar(dd, l, -1.2)
    P.por(rocha[Math.round(e) % 3], matriz(p.x, p.y, p.z, e, [e * 1.7, e * 0.42, e]), { angulo: 48 })
  }
  P.fecha(g)
}
