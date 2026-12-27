import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Agua } from "../../base/agua"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Moldes } from "../../base/moldes"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"

export function* montaVelas(
  cenario: Base & Plantio & Crescimento & Ferramentas & Arvores & Esculturas & Agua & Moldes & Letreiros,
) {
  const {
    AGUA,
    matriz,
    V3,
    punhado,
    lugarNovo,
    luzM,
    tinge,
    escuro,
    escuroL,
    guardaGeo,
    noChao,
    tingeF,
    acasoPlantas,
    tronco2,
    galho,
    copaG,
    funde,
    espelho,
    punhadoPedra,
    rocha,
    lateG,
  } = cenario
  const g = lugarNovo(330, 460)
  const Lz = punhado(luzM, null)
  const Ba = punhado(...tinge("#efe3cd", "#8d7f95"))
  const P = punhadoPedra()
  const T = punhado(escuro, escuroL)
  const C1 = punhado(tingeF("#8c86b4", "#2f2b5c"), null, true)
  espelho(g, 472, 0, 230, 134)
  const barco = funde([
    [
      lateG(
        [
          [0, 0],
          [0.3, 0],
          [0.42, 0.24],
          [0.38, 0.24],
          [0, 0.08],
        ],
        5,
      ),
    ],
  ])
  const cha = guardaGeo(new THREE.SphereGeometry(0.11, 10, 9).scale(1, 1.7, 1))
  const halo = guardaGeo(new THREE.SphereGeometry(0.2, 12, 10))

  for (let i = 0; i < 64; i++) {
    const dd = 414 + Math.pow(i / 64, 1.25) * 62 + acasoPlantas() * 2
    const l0 = (acasoPlantas() - 0.5) * (10 + (dd - 414) * 1.35)
    const l = dd > 426 && dd < 442 && Math.abs(l0) < 2.6 ? Math.sign(l0) * (2.8 + Math.abs(l0)) : l0
    const e = 1.15 + acasoPlantas() * 0.7
    const p = lugar(dd, l, AGUA + 0.03)
    const b = matriz(p.x, p.y, p.z, acasoPlantas() * 6, e)
    Ba.por(barco, b, { angulo: 40 })
    Lz.por(cha, b.clone().multiply(matriz(0, 0.4, 0)), { d: -Math.min(410, 399.5 + (dd - 414) * 0.17) })
  }

  const topo = tronco2(T, noChao(401.5, 8.6), 5.6, 0.62, -0.9)

  for (let i = 0; i < 13; i++) {
    const a = (i / 13) * Math.PI * 2
    const r0 = 2.6 + (i % 3) * 0.7
    const c = topo.clone().add(new V3(Math.cos(a) * r0, 0.5 + Math.sin(a * 2) * 0.9 + (i % 2) * 1.2, Math.sin(a) * r0 * 0.8))
    galho(T, topo.clone().add(new V3(0, -0.9, 0)), c, 0.17, 0.04)
    for (let k = 0; k < 3; k++) {
      C1.por(
        copaG[(i + k) % 4],
        matriz(
          c.x + (acasoPlantas() - 0.5) * 1.2,
          c.y + (acasoPlantas() - 0.3) * 1,
          c.z + (acasoPlantas() - 0.5),
          giro(401) + acasoPlantas() - 0.5,
          0.85 + acasoPlantas() * 0.4,
        ),
        { peso: () => 0.09 },
      )
    }
    const f = c.clone().add(new V3(0, -0.9 - (i % 3) * 0.3, 0.2))
    galho(T, c, f, 0.012, 0.012)
    Lz.por(halo, matriz(f.x, f.y - 0.14, f.z, 0, [0.8, 1, 0.8]), { d: -(400 + ((i * 5) % 13) * 0.7) })
  }

  for (const [dd, l, e] of [
    [470, -50, 9],
    [490, 46, 11],
    [500, -78, 14],
  ]) {
    const p = lugar(dd, l, -1.2)
    P.por(rocha[Math.round(e) % 3], matriz(p.x, p.y, p.z, e, [e * 1.7, e * 0.42, e]), { angulo: 48 })
  }
  for (const k of [Lz, Ba, P, T, C1]) {
    k.fecha(g)
    yield
  }
}
