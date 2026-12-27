import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Moldes } from "../../base/moldes"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import { faixa, limita } from "../../../util/conta"

export function* montaEscolhas(
  cenario: Base & Terreno & Materiais & Pecas & Plantio & Crescimento & Ferramentas & Arvores & Moldes,
) {
  const {
    passeio,
    calmo,
    poe,
    extruda,
    arcoForma,
    matriz,
    V3,
    punhado,
    lugarNovo,
    caixaGeo,
    tinge,
    guardaGeo,
    escuro,
    escuroL,
    vivos,
    acasoPlantas,
    tronco2,
    tingeF,
    copaG,
    galho,
    punhadoPedra,
  } = cenario
  const g = lugarNovo(236, 350)
  const P = punhadoPedra()
  const laje = [caixaGeo(1.7, 0.2, 0.86), caixaGeo(1.9, 0.2, 0.86), caixaGeo(1.6, 0.2, 0.8)]
  for (let dd = 279.6, i = 0; dd < 327; dd += 1, i++) {
    const p = lugar(dd, 0, 0)
    P.por(laje[i % 3], matriz(p.x, p.y, p.z, giro(dd) + (acasoPlantas() - 0.5) * 0.06))
  }
  P.fecha(g)
  yield

  const ramos2: {
    o: THREE.Group
    deg: THREE.Group
    fim: THREE.Group
    d: number
    s: number
    sobe: boolean
    cs: THREE.Vector3[]
    u: number
    feito: number
    orig: Float32Array[] | null
  }[] = []
  const [bb, bL] = tinge("#f4eeda", "#9fa88e")
  const balG = guardaGeo(new THREE.SphereGeometry(0.7, 20, 16).scale(1, 1.18, 1))
  const cores = [tinge("#d8655c", "#7f2436"), tinge("#e7bd68", "#97612f"), tinge("#6fa6a4", "#2a5460")]

  ;[
    [282, 1, 1],
    [287, -1, 1.1],
    [292.5, 1, 0.9],
    [298, -1, 1.2],
    [304, 1, 1.1],
    [309.5, -1, 0.9],
    [315, 1, 1],
  ].forEach(([dd, s, e], i) => {
    const o = new THREE.Group()
    const q = punhado(bb, bL)
    const base = lugar(dd, 0, 0)
    const T = punhado(escuro, escuroL)
    const deg = new THREE.Group()
    const fimO = new THREE.Group()
    const cs: THREE.Vector3[] = []
    let fim = new V3()
    for (let k = 1; k < 17; k++) {
      const l = s * (1.1 + k * 0.92 * e)
      const p = lugar(dd + k * 0.55 - 0.02 * k * k * e, l, 0.1 * Math.sin(k * 0.5) + k * 0.05).sub(base)
      q.por(laje[k % 3], matriz(p.x, p.y, p.z, giro(dd) - s * (1.05 + k * 0.03), [0.62, 1, 1]))
      fim = p
      cs.push(p.clone())
    }
    const [c1, c2] = cores[i % 3]
    if (i % 3 === 0) {
      const pg = punhado(c1, c2)
      pg.por(guardaGeo(extruda(arcoForma(2, 3.2, 1.2, 2.6, 0.14), 0.4)), matriz(fim.x, fim.y + 0.1, fim.z, giro(dd) - s * 0.6))
      pg.fecha(fimO)
    }
    if (i % 3 === 1) {
      const topo = tronco2(T, fim.clone(), 2.4, 0.2, s * 0.8)
      const cp = punhado(tingeF("#a9c08c", "#46684f"), null, true)
      for (let k = 0; k < 5; k++) {
        cp.por(
          copaG[k % 4],
          matriz(topo.x + Math.cos(k * 1.3) * 0.7, topo.y + Math.sin(k * 1.3) * 0.4, topo.z + k * 0.15, 0, 0.9),
          { peso: () => 0.12 },
        )
      }
      cp.fecha(fimO)
    }
    if (i % 3 === 2) {
      const pg = punhado(c1, c2)
      for (let k = 0; k < 3; k++) {
        const y = fim.y + 3.4 + k * 0.8
        const x = fim.x + (k - 1) * 0.9
        pg.por(balG, matriz(x, y, fim.z, 0, 0.75), { angulo: 90 })
        galho(T, new V3(fim.x, fim.y, fim.z), new V3(x, y - 0.6, fim.z), 0.012, 0.012)
      }
      pg.fecha(fimO)
    }
    q.fecha(deg)
    T.fecha(fimO)
    o.add(deg, fimO)
    o.position.copy(base)
    g.add(o)
    ramos2.push({ o, deg, fim: fimO, d: dd, s, sobe: i % 3 === 2, cs, u: 0, feito: -1, orig: null })
  })

  const ESPACO = 0.24
  const QUEDA = 2.3
  const TOTAL = 16 * ESPACO + QUEDA + 0.3
  const giraD = new THREE.Quaternion()
  const eixoD = new V3()
  const pD = new V3()

  const cai2 = (q: (typeof ramos2)[number]) => {
    const ms = q.deg.children as THREE.Mesh[]
    const at = ms.map((m) => m.geometry.attributes.position as THREE.BufferAttribute | undefined)
    if (at.some((a) => !a)) {
      return
    }
    if (!q.orig) {
      q.orig = at.map((a) => (a!.array as Float32Array).slice())
      ms.forEach((m) => (m.frustumCulled = false))
    }
    q.cs.forEach((c, k) => {
      const w0 = (q.u - k * ESPACO) / QUEDA
      const wa = (q.feito - k * ESPACO) / QUEDA
      if (q.feito >= 0 && (w0 <= 0 ? wa <= 0 : w0 >= 1 && wa >= 1)) {
        return
      }
      const w = limita(w0)
      const solta1 = limita(w / 0.1)
      const y = -0.05 * solta1 - 62 * Math.max(0, w - 0.07) ** 2
      const e = 1 - faixa(w, 0.82, 1)
      const g1 = 1.5 * Math.max(0, w - 0.05)
      giraD.setFromAxisAngle(
        eixoD.set(Math.sin(k * 2.3), 0.25, Math.cos(k * 2.3)).normalize(),
        g1 + 0.05 * solta1 * Math.sin(w * 60) * (1 - faixa(w, 0.06, 0.12)),
      )
      at.forEach((a, m) => {
        const o0 = q.orig![m]
        const P = a!.array as Float32Array
        const n = o0.length / 16
        for (let j = k * n; j < (k + 1) * n; j += 3) {
          pD.set(o0[j] - c.x, o0[j + 1] - c.y, o0[j + 2] - c.z)
            .applyQuaternion(giraD)
            .multiplyScalar(e)
          P[j] = pD.x + c.x + q.s * 1.4 * w * w
          P[j + 1] = pD.y + c.y + y
          P[j + 2] = pD.z + c.z
        }
      })
    })
    at.forEach((a) => (a!.needsUpdate = true))
    q.feito = q.u
  }

  vivos.push((t, dt) => {
    if (!g.visible) {
      return
    }
    ramos2.forEach((q, i) => {
      const longe = passeio.metroGuia - q.d
      if (calmo.matches || longe > 24) {
        q.u = longe > 4 ? TOTAL : 0
      } else if (longe > 1.5) {
        q.u = Math.min(TOTAL, q.u + dt)
      } else if (longe < -0.5) {
        q.u = longe < -16 ? 0 : Math.max(0, q.u - dt * 1.7)
      }
      if (q.u !== q.feito) {
        cai2(q)
      }
      const b = lugar(q.d, 0, 0, passeio.vetor)
      q.o.position.set(b.x, b.y + 0.12 * Math.sin(t * 0.6 + i), b.z)
      q.o.visible = q.u < TOTAL
      const w = limita((q.u - 16 * ESPACO) / QUEDA)
      const c = q.cs[15]
      q.fim.visible = w < 1
      if (q.sobe) {
        q.fim.position.set(q.s * 2.4 * w * w, 24 * w * w, 0)
        q.fim.scale.setScalar(1)
      } else {
        const g1 = -q.s * 0.7 * w
        q.fim.rotation.z = g1
        q.fim.position.set(
          c.x - (c.x * Math.cos(g1) - c.y * Math.sin(g1)) + q.s * 1.2 * w,
          c.y - (c.x * Math.sin(g1) + c.y * Math.cos(g1)) - 62 * w * w,
          0,
        )
      }
    })
  })

  yield

  const sol = Array.from({ length: 16 }, (_, i) => {
    const o = poe(balG, ...cores[i % 3], 90)
    o.add(new THREE.Mesh(guardaGeo(new THREE.CylinderGeometry(0.012, 0.012, 1.8, 4).translate(0, -1.7, 0)), escuro))
    g.add(o)
    return {
      o,
      d: 288 + acasoPlantas() * 44,
      l: (i % 2 ? 1 : -1) * (6 + acasoPlantas() * 20),
      y: acasoPlantas() * 26,
      e: 0.8 + acasoPlantas() * 0.8,
      f: acasoPlantas() * 6,
    }
  })

  vivos.push((t) => {
    if (!g.visible) {
      return
    }
    for (const q of sol) {
      const y = ((q.y + t * 0.5 + faixa(passeio.metro, 282, 326) * 8) % 27) - 7
      lugar(q.d, q.l + 0.7 * Math.sin(t * 0.35 + q.f), y, q.o.position)
      q.o.scale.setScalar(Math.max(0.001, q.e * faixa(y, -7, -4) * (1 - faixa(y, 15, 20)) * faixa(passeio.metro, 262, 280)))
    }
  })

  yield
}
