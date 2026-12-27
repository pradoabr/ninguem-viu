import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Bichos } from "../../base/bichos"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { LuzDosCreditos } from "./luz"
import { ASSENTO } from "../../../figuras/menina"

export function* montaCais(
  cenario: Base & Terreno & Plantio & Crescimento & Ferramentas & Esculturas & Bichos & Letreiros & LuzDosCreditos,
) {
  const {
    passeio,
    calmo,
    matriz,
    DECK,
    CAIS,
    V3,
    AGUA,
    punhado,
    lugarNovo,
    tinge,
    caixaGeo,
    guardaGeo,
    vivos,
    loft,
    asaG,
    roda2,
    corda,
    luzB2,
  } = cenario
  const g = lugarNovo(362, 460)
  const Td = punhado(...tinge("#c08f66", "#5a3a34"))
  const Pt = punhado(...tinge("#8a6048", "#36232a"))
  const Lz = punhado(luzB2, null)
  const Co = punhado(...tinge("#e6d3ae", "#8f7560"))
  const em = (dd: number, l: number, y: number, ry = 0) => {
    const p = lugar(dd, l, 0)
    return matriz(p.x, y, p.z, giro(dd) + ry)
  }
  const topo = DECK - 0.05
  for (let dd = CAIS.de, k = 0; dd < CAIS.fim; dd += 0.5, k++) {
    Td.por(
      caixaGeo((dd < CAIS.largo ? 2.7 : 4.3) + 0.1 * Math.sin(k * 2.4), 0.1, 0.45),
      em(dd, 0.04 * Math.sin(k * 1.7), topo + 0.008 * Math.sin(k * 3.1), 0.012 * Math.sin(k * 5)),
      { angulo: 60 },
    )
  }
  for (let dd = CAIS.de + 0.4; dd < CAIS.fim - 0.3; dd += 0.98) {
    for (const s of [-1, 1]) {
      Pt.por(caixaGeo(0.13, 0.17, 1.02), em(dd, s * (dd < CAIS.largo ? 1.12 : 1.9), topo - 0.13), { angulo: 60 })
    }
  }
  const estaca = guardaGeo(new THREE.CylinderGeometry(0.085, 0.1, 1.95, 12))
  const chapeu = guardaGeo(new THREE.SphereGeometry(0.115, 14, 9).scale(1, 0.6, 1))
  const haste = guardaGeo(new THREE.CylinderGeometry(0.03, 0.045, 1, 8))
  const fila = [402, 405, 408, 411]
    .map((x) => [x, 1.42])
    .concat([
      [CAIS.largo + 0.1, 2.2],
      [CAIS.fim - 0.35, 2.2],
    ])

  for (const s of [-1, 1]) {
    fila.forEach(([dd, l], i) => {
      Pt.por(estaca, em(dd, s * l, -0.26), { angulo: 60 })
      Pt.por(chapeu, em(dd, s * l, 0.72), { angulo: 90 })
      if (i && i < 5) {
        const a = lugar(fila[i - 1][0], s * fila[i - 1][1], 0.58)
        const b = lugar(dd, s * l, 0.58)
        a.y = b.y = 0.58
        corda(Co, a, b, 0.2, 0.022, 9)
      }
      if (i === 5) {
        Pt.por(haste, em(dd, s * l, 1.2), { angulo: 60 })
        Lz.por(guardaGeo(new THREE.SphereGeometry(0.17, 16, 12)), em(dd, s * l, 1.82), { angulo: 90 })
        Pt.por(chapeu, em(dd, s * l, 1.99), { angulo: 90 })
      }
    })
  }

  const alto = DECK + ASSENTO * 1.64
  for (const q of [-0.115, 0.115]) {
    Td.por(caixaGeo(2.2, 0.07, 0.215), em(CAIS.banco + q, 0, alto - 0.035), { angulo: 60 })
  }
  for (const s of [-1, 1]) {
    Pt.por(caixaGeo(0.1, alto - DECK - 0.06, 0.36), em(CAIS.banco, s * 0.84, (alto + DECK) / 2 - 0.03), { angulo: 60 })
  }
  Pt.por(caixaGeo(1.6, 0.07, 0.07), em(CAIS.banco, 0, DECK + 0.13), { angulo: 60 })
  for (const k of [Td, Pt, Lz, Co]) {
    k.fecha(g)
  }

  {
    const [m] = tinge("#e9a05e", "#8d4a35")
    const cauda = asaG([
      [-0.12, 0.1],
      [-0.2, 0.13],
      [-0.14, 0],
    ])
    const pe2 = new THREE.Group()
    const cp = new THREE.Mesh(
      loft(
        [
          [-0.3, 0, 0.012, 0.03],
          [-0.2, 0, 0.03, 0.045],
          [0, 0, 0.055, 0.09],
          [0.14, 0, 0.05, 0.075],
          [0.24, 0, 0.012],
        ],
        10,
      ),
      m,
    )
    for (const s of [-1, 1]) {
      const q = new THREE.Mesh(cauda, m)
      q.position.x = -0.26
      q.rotation.x = s * (Math.PI / 2)
      pe2.add(q)
    }
    pe2.add(cp)
    pe2.scale.setScalar(1.25)
    pe2.visible = false
    pe2.rotation.order = "YXZ"
    passeio.palco.add(pe2)
    const r1 = roda2("#f4f8f4")
    const r2 = roda2("#f4f8f4")
    const A1 = new V3()
    const B1 = new V3()
    const CANTOS = [
      [4.6, -3.4],
      [6.5, 3.1],
      [5.2, -1.9],
      [8, 4.4],
    ]
    r1.o.scale.setScalar(0.8)
    r2.o.scale.setScalar(1.15)
    vivos.push((t, dt) => {
      const ve = passeio.metro > 404 && dt && !calmo.matches
      const c = t / 8.5
      const k = Math.floor(c) % 4
      const u = (c % 1) * 8.5
      const w = u / 0.95
      if (!ve) {
        return void (pe2.visible = r1.o.visible = r2.o.visible = false)
      }
      lugar(CAIS.fim + CANTOS[k][0], CANTOS[k][1], AGUA, A1)
      lugar(CAIS.fim + CANTOS[k][0] + 0.5, CANTOS[k][1] + (k % 2 ? -1.5 : 1.5), AGUA, B1)
      pe2.visible = w < 1
      pe2.position.lerpVectors(A1, B1, w)
      pe2.position.y = AGUA - 0.18 + 4 * 0.95 * w * (1 - w)
      pe2.rotation.y = Math.atan2(-(B1.z - A1.z), B1.x - A1.x)
      pe2.rotation.z = 1.05 * (1 - 2 * w)
      r1.o.position.copy(A1).setY(AGUA + 0.03)
      r2.o.position.copy(B1).setY(AGUA + 0.035)
      r1.k(u / 2.6)
      r2.k((u - 0.9) / 3.4)
    })
  }

  yield
}
