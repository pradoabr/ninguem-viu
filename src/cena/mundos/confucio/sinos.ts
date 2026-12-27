import * as THREE from "three"
import { CHAO, giro, lugar } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Materiais } from "../../base/materiais"
import type { Moldes } from "../../base/moldes"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { FerramentasConfucio } from "./ferramentas"
import { limita } from "../../../util/conta"

export function* montaSinos(
  cenario: Base &
    Terreno &
    Materiais &
    Pecas &
    Plantio &
    Crescimento &
    Ferramentas &
    Arvores &
    Moldes &
    Letreiros &
    FerramentasConfucio,
) {
  const {
    passeio,
    site,
    relevo,
    poe,
    extruda,
    matriz,
    reserva,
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
    noChao,
    tingeF,
    tronco2,
    galho,
    copaG,
    acasoPlantas,
    arvore,
    punhadoPedra,
    lateS,
    telha,
    tetoC,
    laca,
  } = cenario
  const { som } = site
  const g = lugarNovo(304, 440)
  const Ma = punhado(...tinge("#9a5a42", "#43242a"))
  const Br = punhado(...tinge("#c99a4a", "#6b4322"))
  const Es = punhado(escuro, escuroL)
  const P = punhadoPedra()
  const Te = punhado(...telha)
  const teto2 = tetoC(2.7, 2.2, 1, 0.34)
  const sinoG = lateS(
    [
      [0, 1.5],
      [0.2, 1.48],
      [0.5, 1.3],
      [0.6, 0.9],
      [0.64, 0.35],
      [0.8, 0.04],
      [0.78, 0],
      [0.66, 0.02],
      [0.52, 0.4],
      [0, 1.2],
    ],
    34,
  )
  const badalos: { o: THREE.Group; d: number; k: number; v: number; foi: number }[] = []

  ;[
    [338, 5.6, 0.7],
    [345.5, -6, 0.95],
    [358, 6.6, 1.25],
  ].forEach(([dd, l, e], i) => {
    const B = fixa(dd, l, 0, -Math.sign(l) * 0.7, e)
    const c = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))
    for (const x of [-1.3, 1.3]) {
      for (const q of [-1.05, 1.05]) {
        Ma.por(guardaGeo(new THREE.CylinderGeometry(0.1, 0.12, 3.5, 12)), c(x, 1.7, q), { angulo: 60 })
        P.por(guardaGeo(new THREE.CylinderGeometry(0.2, 0.24, 0.3, 14)), c(x, 0.08, q), { angulo: 60 })
      }
    }
    for (const q of [-1.05, 1.05]) {
      Ma.por(caixaGeo(2.9, 0.16, 0.14), c(0, 3.32, q))
    }
    for (const x of [-1.3, 0, 1.3]) {
      Ma.por(caixaGeo(0.14, 0.16, 2.4), c(x, 3.34, 0))
    }
    Te.por(teto2, c(0, 3.46, 0), { angulo: 50 })
    const o = new THREE.Group()
    const q = poe(sinoG, ...tinge("#d9ab58", "#74491f"), 60)
    const h = poe(guardaGeo(new THREE.TorusGeometry(0.13, 0.04, 7, 16)), escuro, escuroL, 90)
    q.position.y = -1.75
    h.position.y = -0.18
    o.add(q, h)
    o.position.setFromMatrixPosition(c(0, 3.12, 0))
    o.rotation.y = giro(dd) - Math.sign(l) * 0.7
    o.scale.setScalar(e)
    g.add(o)
    badalos.push({ o, d: dd, k: 0, v: 0, foi: i })
  })

  vivos.push((_t, dt) => {
    if (!g.visible) {
      return
    }
    for (const b of badalos) {
      const passou = passeio.metroGuia > b.d - 5
      if (passou && b.foi >= 0 && dt && passeio.metro < CHAO) {
        b.v = 1.5
        som.current?.badala(
          b.foi,
          limita((passeio.naTela(passeio.vetor.copy(b.o.position)).x / passeio.largura) * 2 - 1, -1, 1) * 0.6,
        )
        b.foi = -1 - b.foi
      } else if (!passou && b.foi < 0 && passeio.metroGuia < b.d - 9) {
        b.foi = -1 - b.foi
      }
      b.v += (-b.k * 9 - b.v * 0.55) * dt
      b.k += b.v * dt
      b.o.rotation.x = b.k * 0.32
    }
  })

  yield
  const FD = 394
  const FL = -11.5
  const base = noChao(FD, FL)
  const T = punhado(...tinge("#8f6a58", "#3c2630"))
  const cs = [
    ["#f4d25e", "#a8791f"],
    ["#e8bb3f", "#93631a"],
    ["#f7e08d", "#b98e33"],
  ].map(([a, b]) => punhado(...tinge(a, b, true), true))
  const Cf = punhado(tingeF("#eec552", "#99701f"), null, true)
  const topo = tronco2(T, base, 6, 1.15, 0.5)
  reserva(base.x, base.z, 2.2)
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + 0.3
    galho(
      T,
      new V3(base.x + Math.cos(a) * 2.2, base.y - 0.25, base.z + Math.sin(a) * 2.2),
      new V3(base.x + Math.cos(a) * 0.6, base.y + 1.5, base.z + Math.sin(a) * 0.6),
      0.34,
      0.4,
    )
  }

  const fg = (() => {
    const f = new THREE.Shape()
    f.moveTo(-0.03, -0.5)
    f.lineTo(-0.02, 0)
    f.bezierCurveTo(-0.16, 0.24, -0.5, 0.38, -0.66, 0.42)
    f.bezierCurveTo(-0.56, 0.74, -0.24, 0.86, -0.05, 0.8)
    f.lineTo(0, 0.56)
    f.lineTo(0.05, 0.8)
    f.bezierCurveTo(0.24, 0.86, 0.56, 0.74, 0.66, 0.42)
    f.bezierCurveTo(0.5, 0.38, 0.16, 0.24, 0.02, 0)
    f.lineTo(0.03, -0.5)
    f.closePath()
    const q = new THREE.ShapeGeometry(f, 7)
    const a = q.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < a.count; i++) {
      a.setZ(i, 0.22 * Math.abs(a.getX(i)) - 0.05 * a.getY(i) * a.getY(i))
    }
    q.computeVertexNormals()
    return guardaGeo(q)
  })()

  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2
    const r0 = 3.4 + (i % 3) * 1.1
    const c = topo.clone().add(new V3(Math.cos(a) * r0, 0.7 + (i % 2) * 1.5, Math.sin(a) * r0 * 0.85))
    {
      const o1 = topo.clone().add(new V3(0, -1.6 + (i % 3) * 0.4, 0))
      galho(T, o1, o1.clone().lerp(c, 0.74), 0.34, 0.05)
    }
    for (let k = 0; k < 3; k++) {
      Cf.por(
        copaG[(i + k) % 4],
        matriz(
          c.x + (acasoPlantas() - 0.5) * 2.4,
          c.y + 0.4 + acasoPlantas() * 1.2,
          c.z + (acasoPlantas() - 0.5) * 1.6,
          giro(FD) + acasoPlantas() - 0.5,
          1.25 + acasoPlantas() * 0.5,
        ),
        { peso: () => 0.07 },
      )
    }
    for (let k = 0; k < 34; k++) {
      const u = acasoPlantas() * 6.3
      const w = Math.sqrt(acasoPlantas()) * 2.3
      cs[(k + i) % 3].por(
        fg,
        matriz(
          c.x + Math.cos(u) * w,
          c.y + 0.1 + (acasoPlantas() - 0.35) * 2,
          c.z + Math.sin(u) * w,
          giro(FD) + (acasoPlantas() - 0.5) * 2,
          0.42 + acasoPlantas() * 0.3,
          -0.2 - acasoPlantas() * 0.5,
          (acasoPlantas() - 0.5) * 0.9,
        ),
        { peso: () => 0.1, angulo: 90 },
      )
    }
    if (i % 3 === 2) {
      yield
    }
  }

  {
    const q0 = fixa(FD - 1.2, FL + 4.6, 0, Math.PI / 2 - 0.35)
    const c = (...a: Parameters<typeof matriz>) => q0.clone().multiply(matriz(...a))
    const Et = punhado(...tinge("#dcc48a", "#8a6a3a"))
    const Bo2 = punhado(...laca)
    const Ci = punhado(...tinge("#8a4a34", "#3a1c1c"))
    const Fi = punhado(...tinge("#f6ecd2", "#a9946c"))
    P.por(caixaGeo(5.6, 0.36, 3.4), c(0, 0.1, 0))
    P.por(caixaGeo(2, 0.2, 0.8), c(0, 0.02, 2.05))
    for (const x of [-1.35, 1.35]) {
      Et.por(caixaGeo(1.7, 0.07, 2.2), c(x, 0.32, 0))
      for (const w of [-0.8, 0.8]) {
        Bo2.por(caixaGeo(0.13, 0.085, 2.24), c(x + w, 0.32, 0))
      }
      for (let k = -4; k <= 4; k++) {
        Et.por(caixaGeo(1.46, 0.016, 0.03), c(x, 0.362, k * 0.24))
      }
    }
    const fc = new THREE.Shape()
    fc.moveTo(-1.05, -0.2)
    fc.lineTo(0.6, -0.17)
    fc.quadraticCurveTo(0.7, -0.1, 0.8, -0.16)
    fc.lineTo(1.05, -0.14)
    fc.lineTo(1.05, 0.14)
    fc.lineTo(0.8, 0.16)
    fc.quadraticCurveTo(0.7, 0.1, 0.6, 0.17)
    fc.lineTo(-1.05, 0.2)
    fc.closePath()
    const M0 = c(1.35, 0.62, 0, Math.PI / 2 + 0.06)
    Ci.por(guardaGeo(extruda(fc, 0.09).rotateX(-Math.PI / 2)), M0)
    for (const x of [-0.75, 0.75]) {
      Ci.por(caixaGeo(0.1, 0.24, 0.3), M0.clone().multiply(matriz(x, -0.16, 0)))
    }
    for (let k = 0; k < 7; k++) {
      Fi.por(caixaGeo(1.9, 0.008, 0.008), M0.clone().multiply(matriz(0, 0.07, -0.105 + k * 0.035)), { angulo: 90 })
    }
    for (const x of [-0.92, 0.94]) {
      Bo2.por(caixaGeo(0.05, 0.05, 0.3), M0.clone().multiply(matriz(x, 0.055, 0)))
    }
    for (const k of [Et, Bo2, Ci, Fi]) {
      k.fecha(g)
    }
  }

  for (let i = 0; i < 60; i++) {
    const u = acasoPlantas() * 6.3
    const w = 1.8 + acasoPlantas() * 5
    const p = lugar(FD + Math.cos(u) * w, FL + 1.5 + Math.sin(u) * w, 0)
    if (Math.hypot(Math.cos(u) * w + 1.2, 1.5 + Math.sin(u) * w - 4.4) < 1.7) {
      continue
    }
    cs[i % 3].por(fg, matriz(p.x, relevo(p.x, p.z) + 0.05, p.z, u * 3, 0.4 + acasoPlantas() * 0.2, -Math.PI / 2 + 0.12, 0), {
      angulo: 90,
    })
  }

  const caem = Array.from({ length: 16 }, (_, i) => {
    const q = poe(
      fg,
      ...tinge(
        ...(
          [
            ["#f4d25e", "#a8791f"],
            ["#e8bb3f", "#93631a"],
          ] as [string, string][]
        )[i % 2],
      ),
      90,
    )
    q.scale.setScalar(0.4 + (i % 4) * 0.06)
    g.add(q)
    const p = lugar(FD - 5 + ((i * 3.7) % 11), FL + ((i * 5.3) % 15) - 4, 0)
    return { q, x: p.x, z: p.z, y: relevo(p.x, p.z), f: i * 0.618 }
  })

  vivos.push((t) => {
    if (!g.visible) {
      return
    }
    for (const c of caem) {
      const u = (t * 0.035 + c.f) % 1
      c.q.position.set(c.x + 0.9 * Math.sin(u * 9 + c.f * 7), c.y + 0.06 + 7.4 * (1 - u), c.z + 0.6 * Math.cos(u * 7 + c.f * 5))
      c.q.rotation.set(-0.9 + 0.7 * Math.sin(u * 11 + c.f), u * 7 + c.f * 6, 0.8 * Math.cos(u * 9))
      c.q.scale.setScalar((0.4 + 0.05 * Math.sin(c.f * 9)) * Math.min(1, u * 14, (1 - u) * 14))
    }
  })

  for (const k of [Ma, Br, Es, P, T, Te, Cf, ...cs]) {
    k.fecha(g)
    yield
  }
  const T2 = punhado(escuro, escuroL)
  const C2 = punhado(tingeF("#c2b562", "#6d6a34"), null, true)
  for (const [dd, l] of [
    [333, -13],
    [342, 14],
    [352, -15],
    [366, 15],
    [378, 13],
    [376, -18],
  ]) {
    arvore(T2, C2, dd, l, 4 + acasoPlantas() * 1.6, 2.1)
  }
  T2.fecha(g)
  C2.fecha(g)
  yield
}
