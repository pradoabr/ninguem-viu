import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Agua } from "../../base/agua"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gente } from "../../base/gente"
import type { Moldes } from "../../base/moldes"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"

export function montaTorreNoLago(cenario: Base & Plantio & Crescimento & Ferramentas & Arvores & Agua & Moldes & Gente) {
  const {
    matriz,
    V3,
    punhado,
    lugarNovo,
    tinge,
    escuro,
    escuroL,
    luzM,
    guardaGeo,
    tronco2,
    copaG,
    espelho,
    punhadoPedra,
    ciprA,
    rocha,
    torreM,
  } = cenario
  const g = lugarNovo(326, 460)
  const P = punhadoPedra()
  const T = punhado(...tinge("#b9604e", "#5c2731"))
  const Es = punhado(escuro, escuroL)
  const Lz = punhado(luzM, null)
  const C1 = punhado(ciprA, null, true)
  const Tr = punhado(escuro, escuroL)
  espelho(g, 472, 0, 230, 134)
  const p = lugar(446, 15, -1)
  const B = matriz(p.x, -0.9, p.z, giro(446) - 0.3, 1.35)
  torreM(P, T, Es, B)
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * Math.PI * 2
    P.por(rocha[i % 3], matriz(p.x + Math.cos(a) * 6.4, -1, p.z + Math.sin(a) * 6.4, i * 2, 1.4 + (i % 3) * 0.5), { angulo: 48 })
  }
  Lz.por(guardaGeo(new THREE.PlaneGeometry(0.8, 1.35)), B.clone().multiply(matriz(0, 8.3, 3.72)), { d: -407 })
  for (const [a, y] of [
    [0.95, 8.4],
    [-0.95, 8.4],
  ]) {
    Lz.por(
      guardaGeo(new THREE.PlaneGeometry(0.46, 0.96)),
      B.clone()
        .multiply(matriz(0, y, 0, a))
        .multiply(matriz(0, 0, 3.72)),
      { d: -409.5 },
    )
  }
  for (const [dx, dz, a] of [
    [-6.5, 1, 7],
    [7, 2.5, 8.5],
    [5, -5, 9],
  ]) {
    const q = new V3(p.x + dx, -0.5, p.z + dz)
    const c = tronco2(Tr, q, a * 0.3, 0.16, 0.2)
    for (let k = 0; k < 5; k++) {
      C1.por(copaG[k % 4], matriz(c.x, q.y + a * (0.24 + k * 0.15), c.z + k * 0.05, giro(446), [0.62 - k * 0.09, 0.8, 1]), {
        peso: () => 0.06,
      })
    }
  }
  for (const [dd, l, e] of [
    [470, -50, 9],
    [490, 52, 11],
    [500, -78, 14],
  ]) {
    const q = lugar(dd, l, -1.2)
    P.por(rocha[Math.round(e) % 3], matriz(q.x, q.y, q.z, e, [e * 1.7, e * 0.42, e]), { angulo: 48 })
  }
  for (const k of [P, T, Es, Lz, Tr, C1]) {
    k.fecha(g)
  }
}
