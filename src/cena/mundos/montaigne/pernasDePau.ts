import * as THREE from "three"
import { giro } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gente } from "../../base/gente"
import type { Letreiros } from "../../base/letreiros"
import type { Materiais } from "../../base/materiais"
import type { Moldes } from "../../base/moldes"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { FerramentasMontaigne } from "./ferramentas"
import { faixa } from "../../../util/conta"

export function* montaPernasDePau(
  cenario: Base &
    Materiais &
    Plantio &
    Crescimento &
    Ferramentas &
    Arvores &
    Esculturas &
    Moldes &
    Letreiros &
    Gente &
    FerramentasMontaigne,
) {
  const {
    passeio,
    poe,
    matriz,
    punhado,
    lugarNovo,
    escuro,
    escuroL,
    guardaGeo,
    tinge,
    noChao,
    vivos,
    galho,
    ouro,
    ouroL,
    rubro,
    rubroL,
    ciprA,
    cipreste,
    lateG,
    junta,
    criaGente,
    tons6,
  } = cenario
  const g = lugarNovo(70, 184)
  const Es = punhado(escuro, escuroL)
  const T = punhado(escuro, escuroL)
  const C1 = punhado(ciprA, null, true)
  const chapeus = [
    lateG(
      [
        [0.42, 0],
        [0.42, 0.03],
        [0.17, 0.05],
        [0.15, 0.36],
        [0, 0.38],
      ],
      20,
    ),
    lateG(
      [
        [0.2, 0],
        [0.24, 0.06],
        [0.19, 0.08],
        [0.21, 0.2],
        [0, 0.2],
      ],
      5,
    ),
    guardaGeo(new THREE.ConeGeometry(0.17, 0.55, 16).translate(0, 0.27, 0)),
  ]

  const altos = [
    [111, -3.8, 6.2],
    [114.5, 4.2, 8.4],
    [119, -5.8, 9.5],
    [122, 3.7, 5.4],
    [127, -4, 7.6],
    [130.5, 5.6, 9.8],
    [135, -3.8, 6],
    [138, 4.1, 8],
    [142.5, -5.4, 7],
  ].map(([dd, l, h], i) => {
    const o = new THREE.Group()
    const alto = new THREE.Group()
    const Q = punhado(...tinge(...tons6[i % 6]))
    const gt = criaGente()
    const H = punhado(ouro, ouroL)
    gt.por(Q, matriz(i * 0.001, 0, 0, 0, 1.15), i)
    H.por(chapeus[i % 3], matriz(0, 2.02, 0, 0, 1.15), { angulo: 60, v: { b: matriz(i * 0.001, 0, 0, 0, 1.15), y: 1.44, p: 1 } })
    Q.fecha(alto)
    gt.pele.fecha(alto)
    gt.fio.fecha(alto)
    H.fecha(alto)
    const paus = [-1, 1].map((s) => {
      const q = poe(guardaGeo(new THREE.CylinderGeometry(0.05, 0.06, 1, 7).translate(0, 0.5, 0)), rubro, rubroL, 80)
      q.position.set(s * 0.24, 0, 0)
      q.rotation.z = -s * 0.012
      o.add(q)
      return q
    })
    o.add(alto)
    const b = noChao(dd, l)
    o.position.copy(b)
    o.rotation.y = giro(dd) - Math.sign(l) * 0.55
    o.userData.quem = "alto"
    g.add(o)
    return { o, alto, paus, h, d: dd, f: i }
  })

  yield

  vivos.push((t) => {
    if (!g.visible) {
      return
    }
    for (const q of altos) {
      const k = faixa(passeio.metroGuia, q.d - 15, q.d - 4)
      const h = q.h * (1 - k) + 0.02
      q.alto.position.y = h
      for (const p of q.paus) {
        p.scale.y = Math.max(0.02, h + 0.9 * (1 - k))
      }
      q.o.rotation.z = 0.035 * (1 - k) * Math.sin(t * 0.8 + q.f * 1.7)
    }
  })

  const post = guardaGeo(new THREE.CylinderGeometry(0.09, 0.12, 7, 9))
  const band = guardaGeo(new THREE.ConeGeometry(0.24, 0.5, 3).rotateX(Math.PI).scale(1, 1, 0.12))
  const cs = tons6.slice(0, 4).map(([a, b]) => punhado(...tinge(a, b)))

  const pts = [
    [109, -8.2],
    [116, 8.4],
    [124, -8.6],
    [133, 8.8],
    [140, -8.4],
    [148, 8.2],
  ].map(([dd, l]) => {
    const p = noChao(dd, l, 3.4)
    Es.por(post, matriz(p.x, p.y, p.z))
    return p.clone().setY(p.y + 3.4)
  })

  for (let i = 2; i < pts.length; i++) {
    const l = junta(pts[i - 2], pts[i], 1.3, 14)
    for (let k = 1; k < l.length; k++) {
      galho(Es, l[k - 1], l[k], 0.016, 0.016)
      if (k < l.length - 1) {
        cs[(k + i) % 4].por(band, matriz(l[k].x, l[k].y - 0.28, l[k].z, giro(128)))
      }
    }
  }
  for (const [dd, l, a] of [
    [108, -13, 8],
    [118, 14, 9.5],
    [127, -15, 7.6],
    [137, 15, 10],
    [146, -13, 8.6],
  ]) {
    cipreste(T, C1, dd, l, a)
  }
  Es.fecha(g)
  T.fecha(g)
  C1.fecha(g)
  yield
  cs.forEach((k) => k.fecha(g))
  yield
}
