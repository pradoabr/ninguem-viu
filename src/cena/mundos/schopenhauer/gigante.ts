import * as THREE from "three"
import { giro } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Materiais } from "../../base/materiais"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { FerramentasSchopenhauer } from "./ferramentas"
import { limita } from "../../../util/conta"

export function* montaGigante(
  cenario: Base & Materiais & Plantio & Crescimento & Ferramentas & Arvores & Esculturas & Letreiros & FerramentasSchopenhauer,
) {
  const {
    passeio,
    poe,
    matriz,
    M4,
    V3,
    punhado,
    lugarNovo,
    tinge,
    escuro,
    escuroL,
    fixa,
    guardaGeo,
    caixaGeo,
    vivos,
    voltaCurta,
    acasoPlantas,
    tronco2,
    tingeF,
    copaG,
    ouro,
    ouroL,
    loft,
    bola,
    lateS,
    corda,
    escrito,
    tons7,
  } = cenario

  const g = lugarNovo(30, 124)
  const [c1, c2] = tinge("#6f6489", "#2c2445")
  const Co = punhado(c1, c2)
  const Pe = punhado(...tinge("#a593a8", "#4c3a58"))
  const Bo = punhado(escuro, escuroL)
  const Cs = tons7.map(([a, b]) => punhado(...tinge(a, b)))
  const Cr = punhado(escuro, escuroL)
  const Ou = punhado(ouro, ouroL)
  const Et = punhado(...tinge("#f3e8d2", "#a9927a"))
  const B = fixa(103, 0, -0.1)
  const c = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))

  const perna2 = lateS(
    [
      [1.28, 0],
      [1.3, 0.4],
      [1.12, 2.4],
      [1.3, 5],
      [1.75, 8.6],
      [1.6, 9.4],
      [0, 9.4],
    ],
    24,
  )
  const bota = loft(
    [
      [-1.2, 0.7, 0.2],
      [-0.9, 0.75, 0.75, 1.1],
      [0.4, 0.75, 0.78, 1.2],
      [1.6, 0.6, 0.62, 1.15],
      [2.3, 0.5, 0.45, 0.8],
      [2.5, 0.45, 0.05],
    ],
    14,
  )
  for (const s of [-1, 1]) {
    Co.por(perna2, c(s * 4.15, 0.6, 0), { angulo: 70 })
    Bo.por(bota, c(s * 4.15, -0.05, 0.3, -Math.PI / 2 + s * 0.12), { angulo: 70 })
    Bo.por(guardaGeo(new THREE.CylinderGeometry(1.34, 1.26, 1.7, 22)), c(s * 4.15, 1.5, 0), { angulo: 60 })
  }
  Co.por(
    guardaGeo(
      lateS(
        [
          [5.9, 7.4],
          [6.1, 7.7],
          [5.1, 9.6],
          [4.4, 13],
          [4.8, 16],
          [4.1, 18.2],
          [1.6, 19.3],
          [0, 19.4],
        ],
        34,
      )
        .clone()
        .scale(1, 1, 0.66),
    ),
    c(0, 0, 0),
    { angulo: 70 },
  )
  for (const s of [-1, 1]) {
    Co.por(
      loft(
        [
          [0, 0, 1.45],
          [2.3, -2.6, 1.35],
          [2.6, -5, 1.2],
          [1.4, -6.8, 1.08],
          [0.9, -7.2, 0.2],
        ],
        16,
        (k) => 4.6 * k * k,
      ),
      c(s * 3.5, 16.9, 0.4, s > 0 ? 0 : Math.PI).multiply(s > 0 ? new M4() : new M4().makeScale(1, 1, -1)),
      { angulo: 80 },
    )
  }
  yield
  const monte: [THREE.BufferGeometry, number][] = [
    [caixaGeo(1.5, 1.2, 1.2), 0],
    [guardaGeo(new THREE.CylinderGeometry(0.8, 0.8, 0.35, 22).rotateX(1.3)), 1],
    [guardaGeo(new THREE.ConeGeometry(0.9, 1.6, 4)), 2],
    [guardaGeo(new THREE.SphereGeometry(0.75, 18, 14)), 3],
    [caixaGeo(0.5, 1.9, 0.5), 4],
    [guardaGeo(new THREE.TorusGeometry(0.7, 0.2, 9, 24)), 1],
  ]
  for (let i = 0; i < 40; i++) {
    const a = i * 2.4
    const r0 = Math.sqrt(i / 40) * 3.4
    const [q, k] = monte[i % 6]
    ;(k === 1 ? Ou : Cs[(k + i) % 6]).por(
      q,
      c(
        Math.cos(a) * r0,
        11.2 + (1 - r0 / 3.4) * 2.4 + (i % 3) * 0.3,
        4.1 + Math.sin(a) * 1.5,
        acasoPlantas() * 6,
        0.9 + acasoPlantas() * 0.45,
        acasoPlantas() - 0.5,
        acasoPlantas() - 0.5,
      ),
      { angulo: 40 },
    )
  }
  const etq = caixaGeo(0.72, 0.36, 0.03)

  ;[
    [64, 4.6, 0],
    [68, -4.4, 1],
    [73, 5.6, 2],
    [77.5, -5.2, 3],
    [82, 4.5, 4],
    [86, -4.3, 0],
    [90, 6, 1],
    [93.5, -5.6, 2],
  ].forEach(([dd, l, k], i) => {
    const b = fixa(dd, l, 0, (acasoPlantas() - 0.5) * 0.9)
    const m = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
    const Q = Cs[(i * 5 + 2) % 6]
    let alto = 1.6
    if (k === 0) {
      for (const x of [-0.42, 0.42]) {
        for (const zz of [-0.4, 0.4]) {
          Q.por(caixaGeo(0.09, zz < 0 ? 2.1 : 1, 0.09), m(x, zz < 0 ? 1.05 : 0.5, zz))
        }
      }
      Q.por(caixaGeo(1, 0.1, 0.95), m(0, 1, 0))
      for (const y of [1.45, 1.75, 2.02]) {
        Q.por(caixaGeo(0.9, 0.14, 0.06), m(0, y, -0.4))
      }
      alto = 1.9
    }
    if (k === 1) {
      Q.por(caixaGeo(2.2, 1.9, 1.9), m(0, 0.95, 0))
      Bo.por(guardaGeo(new THREE.CylinderGeometry(0.02, 1.75, 1.3, 4).rotateY(Math.PI / 4)), m(0, 2.55, 0))
      Bo.por(caixaGeo(0.5, 1, 0.05), m(0, 0.5, 0.96))
      for (const x of [-0.72, 0.72]) {
        Et.por(caixaGeo(0.36, 0.42, 0.05), m(x, 1.15, 0.96))
      }
      alto = 2.6
    }
    if (k === 2) {
      Q.por(caixaGeo(1.1, 3, 0.8), m(0, 1.5, 0))
      Et.por(guardaGeo(new THREE.CylinderGeometry(0.38, 0.38, 0.06, 24).rotateX(Math.PI / 2)), m(0, 2.45, 0.42), { angulo: 60 })
      Bo.por(caixaGeo(0.04, 0.28, 0.03), m(0, 2.55, 0.47))
      Bo.por(caixaGeo(0.2, 0.04, 0.03), m(0.08, 2.44, 0.47))
      Ou.por(guardaGeo(new THREE.SphereGeometry(0.15, 12, 9)), m(0, 1.1, 0.42), { angulo: 90 })
      alto = 2.8
    }
    if (k === 3) {
      Q.por(guardaGeo(new THREE.CylinderGeometry(0.62, 0.45, 0.8, 18)), m(0, 0.4, 0))
      const t = tronco2(Bo, new V3(0, 0.7, 0).applyMatrix4(b), 1.7, 0.09, 0.3)
      const C1 = punhado(tingeF("#a9b38c", "#4a5f4c"), null, true)
      for (let q = 0; q < 5; q++) {
        C1.por(
          copaG[q % 4],
          matriz(t.x + Math.cos(q * 1.3) * 0.4, t.y + Math.sin(q * 1.3) * 0.3, t.z + (q - 2) * 0.12, giro(dd), 0.55),
          { peso: () => 0.1 },
        )
      }
      C1.fecha(g)
      alto = 2
    }
    if (k === 4) {
      Ou.por(caixaGeo(1.5, 0.9, 1), m(0, 0.5, 0))
      Bo.por(caixaGeo(1.6, 0.12, 1.1), m(0, 1, 0))
      for (const x of [-0.5, 0.5]) {
        Bo.por(caixaGeo(0.1, 1.05, 1.08), m(x, 0.5, 0))
      }
      alto = 1.1
    }
    const topo = new V3(0, alto, 0).applyMatrix4(b)
    const mao = new V3(Math.sign(l) * 5.2, 12.2, 3.6).applyMatrix4(B)
    corda(Cr, topo, mao, 2.2, 0.035, 12)
    const e = m(0.2, alto - 0.35, 1.02, 0.1)
    Et.por(etq, e)
    const f = escrito("meu", 0.3, "#5b2430", 300)
    f.applyMatrix4(e.clone().multiply(matriz(0, -0.15, 0.03)))
    g.add(f)
  })

  for (let i = 0; i < 46; i++) {
    const s = i % 2 ? 1 : -1
    Ou.por(
      guardaGeo(new THREE.CylinderGeometry(0.17, 0.17, 0.045, 14)),
      fixa(74 + i * 0.6, s * (2.9 + acasoPlantas() * 4), 0.03, acasoPlantas() * 6),
      { angulo: 60 },
    )
  }
  for (const k of [Co, Pe, Bo, Cr, Ou, Et, ...Cs]) {
    k.fecha(g)
    yield
  }

  const cab = new THREE.Group()
  const [p1, p2] = tinge("#ab9aae", "#4c3a58")
  const por2 = (q: THREE.BufferGeometry, m: THREE.ShaderMaterial, l: THREE.ShaderMaterial, x: number, y: number, zz: number) => {
    const n = poe(q, m, l, 80)
    n.position.set(x, y, zz)
    cab.add(n)
    return n
  }

  por2(
    bola(34, 26, (v) => v.multiply(new V3(1.75, 2.1 + 0.2 * v.y, 1.8))),
    p1,
    p2,
    0,
    0,
    0,
  )
  por2(
    loft(
      [
        [0, 0.5, 0.12],
        [0, 0.1, 0.24],
        [0, -0.35, 0.4],
        [0, -0.55, 0.3],
        [0, -0.68, 0.05],
      ],
      12,
    ),
    p1,
    p2,
    0,
    0.1,
    1.78,
  )
  for (const s of [-1, 1]) {
    por2(guardaGeo(new THREE.SphereGeometry(0.2, 14, 10)), escuro, escuroL, s * 0.68, 0.42, 1.55)
    por2(guardaGeo(new THREE.SphereGeometry(0.44, 14, 10).scale(0.5, 1, 0.8)), p1, p2, s * 1.76, 0.05, 0)
    const so = por2(caixaGeo(0.75, 0.17, 0.2), escuro, escuroL, s * 0.7, 0.86, 1.56)
    so.rotation.z = s * 0.22
  }
  por2(
    lateS(
      [
        [2.7, 0],
        [2.75, 0.12],
        [1.7, 0.3],
        [1.62, 1.9],
        [1.4, 2.15],
        [0, 2.2],
      ],
      30,
    ),
    escuro,
    escuroL,
    0,
    1.12,
    -0.1,
  ).rotation.x = -0.1
  por2(caixaGeo(1, 0.1, 0.12), escuro, escuroL, 0, -1.12, 1.6)
  const p = new V3(0, 20.4, 1.2).applyMatrix4(B)
  cab.position.copy(p)
  cab.rotation.order = "YXZ"
  g.add(cab)
  let gy = giro(103)
  let gx = 0.2

  vivos.push((_t, dt) => {
    if (!g.visible) {
      return
    }
    const dx = passeio.andante.position.x - p.x
    const dz = passeio.andante.position.z - p.z
    const k = 1 - Math.exp(-dt * 0.9)
    const longe = Math.hypot(dx, dz)
    const quer = giro(103) + limita(voltaCurta(Math.atan2(dx, dz) - giro(103)), -0.7, 0.7)
    gy += voltaCurta(quer - gy) * k
    gx += (limita(Math.atan2(p.y - 1, longe + 3), 0.1, 1) - gx) * k
    cab.rotation.set(gx, gy, 0)
  })

  yield
}
