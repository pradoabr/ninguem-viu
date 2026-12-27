import * as THREE from "three"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Moldes } from "../../base/moldes"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import { faixa, mix } from "../../../util/conta"

export function* montaIdolos(cenario: Base & Plantio & Crescimento & Ferramentas & Arvores & Esculturas & Moldes & Letreiros) {
  const {
    passeio,
    matriz,
    V3,
    reserva,
    punhado,
    lugarNovo,
    guardaGeo,
    fixa,
    tinge,
    escuro,
    vivos,
    acasoPlantas,
    mascaraG,
    buracoG,
    punhadoPedra,
    lateG,
  } = cenario
  const g = lugarNovo(78, 178)
  const P = punhadoPedra()
  const ped = lateG(
    [
      [1.5, 0],
      [1.5, 0.4],
      [1.2, 0.6],
      [1.05, 1.9],
      [1.3, 2.1],
      [1.3, 2.4],
      [0, 2.4],
    ],
    28,
  )
  const ombro = guardaGeo(
    lateG(
      [
        [1.25, 0],
        [1.2, 0.3],
        [0.85, 0.62],
        [0.42, 0.8],
        [0.4, 1.3],
        [0, 1.3],
      ],
      26,
    ).scale(1, 1, 0.7),
  )
  const cra = guardaGeo(new THREE.SphereGeometry(1, 34, 26).scale(0.94, 1.27, 0.95))
  const rasg = guardaGeo(new THREE.IcosahedronGeometry(0.9, 0))
  const louro = guardaGeo(new THREE.SphereGeometry(0.16, 8, 6).scale(0.55, 1.5, 0.35))
  const quedas: { o: THREE.Group; d: number; s: number; y: number }[] = []

  ;[
    [112, -5.6, 1.15, 0],
    [119, 6.2, 1.35, 1],
    [127, -7.6, 1.6, 1],
    [134, 6.4, 1.3, 0],
    [142, -6.4, 1.2, 1],
    [150, 9.5, 1.7, 0],
  ].forEach(([dd, l, e, tr], i) => {
    const s = Math.sign(l)
    const M = fixa(dd, l, -0.15, -s * 0.5, e)
    const [m1, m2] = tinge("#e6dccb", "#7d5f64")
    P.por(ped, M, { angulo: 40 })
    P.por(ombro, M.clone().multiply(matriz(0, 2.4, 0)), { angulo: 60 })
    const o = new THREE.Group()
    const q = punhado(m1, m2)
    const dentro = punhado(escuro, null)
    q.por(cra, matriz(0, 0, -0.42), { angulo: 90 })
    q.por(mascaraG[tr], matriz(0, 0, 0.02, 0, [0.96, 0.98, 1]), { angulo: 50 })
    dentro.por(buracoG[tr][0], matriz(0, 0, 0.03, 0, [0.96, 0.98, 1]))
    for (let k = 0; k < 13; k++) {
      const a = mix(0.25, Math.PI - 0.25, k / 12)
      q.por(louro, matriz(Math.cos(a) * 1, Math.sin(a) * 0.95 + 0.42, -0.1, 0, 1, 0, a - 0.6), { angulo: 90 })
    }
    dentro.por(guardaGeo(new THREE.CircleGeometry(0.36, 18)), matriz(0, -1.12, -0.42, 0, 1, Math.PI / 2))
    q.fecha(o)
    dentro.fecha(o)
    const h = new THREE.Group()
    h.applyMatrix4(M.clone().multiply(matriz(0, 4.75, 0)))
    h.add(o)
    g.add(h)
    quedas.push({ o, d: dd, s: i % 2 ? 1 : -1, y: h.position.y })
    {
      const c = new V3((i % 2 ? 1 : -1) * 2.2, 0, 1.1).applyMatrix4(M)
      reserva(c.x, c.z, 1.35 * e)
    }
    for (let k = 0; k < 7; k++) {
      P.por(
        rasg,
        M.clone().multiply(
          matriz(
            (acasoPlantas() - 0.5) * 5,
            0.1,
            1.5 + acasoPlantas() * 1.4,
            acasoPlantas() * 6,
            0.12 + acasoPlantas() * 0.3,
            acasoPlantas() * 3,
          ),
        ),
        { angulo: 20 },
      )
    }
  })

  P.fecha(g)

  vivos.push(() => {
    for (const q of quedas) {
      const k = faixa(passeio.metro, q.d - 15, q.d - 5)
      const c = k * k
      q.o.rotation.set(0.25 * c, 0.5 * c * q.s, -q.s * 1.75 * c)
      q.o.position.set(q.s * 2.2 * c, -3.5 * c * c - 0.05 * Math.sin(Math.min(1, k * 4) * 9) * (1 - k), 1.1 * c)
    }
  })

  yield
  passeio.soltaRebanho()
  yield
}
