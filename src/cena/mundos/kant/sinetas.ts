import * as THREE from "three"
import { giro } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import { faixa, limita } from "../../../util/conta"

export function* montaSinetas(cenario: Base & Terreno & Materiais & Pecas & Plantio & Crescimento & Ferramentas & Arvores) {
  const {
    passeio,
    site,
    calmo,
    pedra,
    traco,
    poe,
    uniformes,
    extruda,
    arcoForma,
    V3,
    matriz,
    punhado,
    lugarNovo,
    escuro,
    escuroL,
    luzM,
    guardaGeo,
    tinge,
    noChao,
    vivos,
    fixa,
    caixaGeo,
    tronco2,
    acasoPlantas,
    galho,
  } = cenario
  const { som } = site
  const g = lugarNovo(300, 404)
  const T = punhado(escuro, escuroL)
  const P = punhado(pedra, traco)
  const Lz = punhado(luzM, null)
  const sinos: { o: THREE.Object3D; f: number; d: number; k: number; v: number; foi: boolean }[] = []
  const sinoG = guardaGeo(
    new THREE.LatheGeometry(
      [
        [0.4, -0.42],
        [0.36, -0.34],
        [0.25, -0.05],
        [0.2, 0.15],
        [0.12, 0.27],
        [0, 0.3],
      ].map(([x, y]) => new THREE.Vector2(x, y - 0.3)),
      18,
    ),
  )
  const [ou, ouL] = tinge("#ecc583", "#7f5a3a")

  for (const [dd, l, a] of [
    [345, -19, 8],
    [349, 14, 9.5],
    [360, -14, 10],
    [369, 21, 9],
  ]) {
    const topo = tronco2(T, noChao(dd, l), a, 0.4, (acasoPlantas() - 0.5) * 3)
    for (let i = 0; i < 9; i++) {
      const s1 = i % 2 ? 1 : -1
      const de = topo.clone().add(new V3(0, -a * 0.09 * (i % 5), 0))
      const ate = de
        .clone()
        .add(new V3(s1 * (1.6 + acasoPlantas() * 2.6), 0.7 + acasoPlantas() * 1.5, (acasoPlantas() - 0.5) * 1.6))
      const ponta = ate.clone().add(new V3(s1 * (0.5 + acasoPlantas()), 0.3 - acasoPlantas() * 0.9, 0))
      galho(T, de, ate, 0.13, 0.06)
      galho(T, ate, ponta, 0.06, 0.02)
      galho(T, de.clone().lerp(ate, 0.6), ate.clone().add(new V3(-s1 * 0.2, 1.1, 0.2)), 0.05, 0.015)
      if (i % 2 === 0 || i === 3) {
        const o = new THREE.Group()
        const e = 0.7 + acasoPlantas() * 0.6
        const q = poe(sinoG, ou, ouL, 40)
        q.scale.setScalar(e)
        q.position.y = -0.5
        o.add(q, poe(guardaGeo(new THREE.CylinderGeometry(0.012, 0.012, 0.55, 4)), ou, ouL, 80))
        o.position.copy(ponta)
        g.add(o)
        sinos.push({ o, f: acasoPlantas() * 6, d: dd, k: 0, v: 0, foi: false })
      }
    }
  }

  vivos.push((t, dt) => {
    if (g.visible) {
      sinos.forEach((q, i) => {
        const x = q.d - 5 + (i % 5) * 0.8
        if (passeio.metroGuia > x) {
          if (!q.foi && dt && passeio.metroGuia - x < 5) {
            q.v = 3.4
            if (!(i % 2)) {
              som.current?.sineta(
                i,
                limita((passeio.naTela(passeio.vetor.copy(q.o.position)).x / passeio.largura) * 2 - 1, -1, 1) * 0.7,
              )
            }
          }
          q.foi = true
        } else if (passeio.metroGuia < x - 4) {
          q.foi = false
        }
        q.v += (-q.k * 26 - q.v * 1.1) * dt
        q.k += q.v * dt
        q.o.rotation.z = 0.16 * Math.sin(t * 1.5 + q.f) - uniformes.uVento.value * 0.2 + (calmo.matches ? 0 : q.k)
      })
    }
  })

  const M = fixa(371, 14.5, -0.3, -0.45)
  const s = new THREE.Shape()
  s.moveTo(-2.6, 0)
  s.lineTo(-2.6, 3.6)
  s.lineTo(0, 6.4)
  s.lineTo(2.6, 3.6)
  s.lineTo(2.6, 0)
  s.closePath()
  const te = new THREE.Shape()
  te.moveTo(-3.1, 3.1)
  te.lineTo(0, 6.4)
  te.lineTo(3.1, 3.1)
  te.lineTo(3.1, 3.45)
  te.lineTo(0, 6.8)
  te.lineTo(-3.1, 3.45)
  te.closePath()
  P.por(guardaGeo(extruda(s, 5)), M)
  T.por(guardaGeo(extruda(te, 5.6)), M)
  P.por(guardaGeo(caixaGeo(0.7, 2.4, 0.7)), M.clone().multiply(matriz(1.4, 6, -1)))
  const luz = new THREE.Shape()
  luz.moveTo(-0.55, 0)
  luz.lineTo(-0.55, 1.5)
  luz.absarc(0, 1.5, 0.55, Math.PI, 0, true)
  luz.lineTo(0.55, 0)
  luz.closePath()
  const luzG = guardaGeo(new THREE.ShapeGeometry(luz, 10))
  const mol = extruda(arcoForma(1.6, 2.6, 1.1, 2.05, 0.14), 0.24)
  Lz.por(luzG, M.clone().multiply(matriz(0, 0.2, 2.53)), { d: 999 })
  P.por(mol, M.clone().multiply(matriz(0, 0.2, 2.6)))
  for (const [x, y] of [
    [-1.6, 2.1],
    [1.6, 2.1],
    [0, 4],
  ]) {
    Lz.por(luzG, M.clone().multiply(matriz(x, y, 2.53, 0, 0.5)), { d: 999 })
    P.por(mol, M.clone().multiply(matriz(x, y, 2.56, 0, 0.5)))
  }
  for (const k of [T, P, Lz]) {
    k.fecha(g)
    yield
  }
  const estaca = caixaGeo(0.16, 1.5, 0.12)
  const tabua = caixaGeo(2.05, 0.12, 0.06)
  const [mc, mcL] = tinge("#c8b6d6", "#4d3c6a")
  const pau: { o: THREE.Object3D; b: THREE.Vector3; ry: number; d: number; r: number[] }[] = []

  for (const s1 of [-1, 1]) {
    for (let i = 0; i < 15; i++) {
      const dd = 372 + i * 1.95
      const l = s1 * (4.6 + 0.7 * Math.sin(i * 0.5)) + (s1 > 0 && dd < 380 ? 2.4 : 0)
      const o = new THREE.Group()
      const p = noChao(dd, l, 0.65)
      o.add(poe(estaca, mc, mcL))
      for (const y of [-0.12, 0.36]) {
        const q = poe(tabua, mc, mcL)
        q.position.set(0.97, y, 0.05)
        o.add(q)
      }
      o.position.copy(p)
      o.rotation.y = giro(dd) + Math.PI / 2
      g.add(o)
      pau.push({ o, b: p, ry: o.rotation.y, d: dd, r: [acasoPlantas(), acasoPlantas(), acasoPlantas()] })
    }
  }

  vivos.push((t) => {
    if (g.visible) {
      for (const q of pau) {
        const k = faixa(passeio.metro, q.d - 16 + q.r[0] * 6, q.d + 4 + q.r[0] * 6)
        q.o.position.set(
          q.b.x + (q.r[1] - 0.5) * 5 * k,
          q.b.y + k * k * (7 + q.r[2] * 9) + Math.sin(t * 0.7 + q.r[1] * 6) * 0.2 * k,
          q.b.z,
        )
        q.o.rotation.set((q.r[0] - 0.5) * 2.4 * k, q.ry + (q.r[1] - 0.5) * 2 * k, (q.r[2] - 0.5) * 2.6 * k)
      }
    }
  })

  yield
}
