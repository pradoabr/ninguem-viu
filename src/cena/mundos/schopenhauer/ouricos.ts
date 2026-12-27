import * as THREE from "three"
import type { Arvores } from "../../base/arvores"
import type { Bichos } from "../../base/bichos"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Moldes } from "../../base/moldes"
import type { Plantio } from "../../base/plantio"
import type { Tempo } from "../../base/tempo"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { FerramentasSchopenhauer } from "./ferramentas"
import { faixa, limita, mix } from "../../../util/conta"

export function* montaOuricos(
  cenario: Base & Terreno & Plantio & Crescimento & Ferramentas & Arvores & Bichos & Moldes & Tempo & FerramentasSchopenhauer,
) {
  const {
    passeio,
    relevo,
    matriz,
    reserva,
    V3,
    punhado,
    lugarNovo,
    tinge,
    escuro,
    escuroL,
    guardaGeo,
    fixa,
    noChao,
    vivos,
    acasoPlantas,
    sopro2,
    rocha,
    cai,
    criaOurico,
  } = cenario

  const g = lugarNovo(66, 190)
  const Ne = punhado(...tinge("#f7f9fb", "#9fb1cb"))
  const Pi = punhado(...tinge("#5f8290", "#223c50"))
  const Es = punhado(escuro, escuroL)
  const copaP = [
    guardaGeo(new THREE.ConeGeometry(1.5, 1.7, 14, 1, true)),
    guardaGeo(new THREE.ConeGeometry(1.2, 1.5, 14, 1, true)),
    guardaGeo(new THREE.ConeGeometry(0.85, 1.3, 14, 1, true)),
  ]
  const neveP = [1.38, 1.1, 0.78].map((r0, i) =>
    guardaGeo(new THREE.ConeGeometry(r0 * 0.74, [1.7, 1.5, 1.3][i] * 0.74, 14, 1, true)),
  )

  for (const [dd, l, e] of [
    [108, -7.5, 1.2],
    [111, 7.2, 1],
    [115.5, -11, 1.6],
    [120, 8.6, 1.5],
    [125, -8.8, 1.1],
    [128, 12, 1.8],
    [133, -12, 1.7],
    [137, 9, 1.2],
    [142, -10, 1.4],
    [146, 7.6, 1.1],
    [149, -7.6, 1.3],
    [118, 14, 1.7],
    [139, -15, 1.9],
  ]) {
    const b = fixa(dd, l, -0.15, acasoPlantas() * 6, e)
    Es.por(guardaGeo(new THREE.CylinderGeometry(0.16, 0.22, 1.2, 9)), b.clone().multiply(matriz(0, 0.5, 0)), { angulo: 60 })
    for (let k = 0; k < 3; k++) {
      const m = b.clone().multiply(matriz(0, 1.7 + k * 1.02, 0, k))
      Pi.por(copaP[k], m, { angulo: 40 })
      Ne.por(neveP[k], m.clone().multiply(matriz(0, [0.27, 0.24, 0.2][k], 0)), { angulo: 60 })
    }
  }

  for (let i = 0; i < 26; i++) {
    const s = i % 2 ? 1 : -1
    const e = 0.7 + acasoPlantas() * 1.7
    const dd = 106 + i * 1.65
    const l = s * (6.4 + acasoPlantas() * 9)
    const ry = acasoPlantas() * 6
    if (
      [
        [119, -5.4],
        [129.5, 5.6],
        [140.5, -5.5],
      ].some(([a, b]) => Math.hypot(dd - a, l - b) < 3.3 + e * 1.7)
    ) {
      continue
    }
    Ne.por(rocha[i % 3], fixa(dd, l, -0.35 * e, ry, [e * 1.5, e * 0.42, e * 1.2]), { angulo: 90 })
  }
  Ne.fecha(g)
  Pi.fecha(g)
  Es.fecha(g)
  yield

  const rodas = [
    [119, -5.4, 6],
    [129.5, 5.6, 7],
    [140.5, -5.5, 6],
  ].flatMap(([dd, l, n], r) => {
    const c = noChao(dd, l)
    reserva(c.x, c.z, 3.7)
    return Array.from({ length: n }, (_, i) => {
      const q = criaOurico(1.25 + 0.25 * Math.sin(i * 3.1 + r))
      g.add(q.o)
      return { ...q, c, d: dd, a: (i / n) * Math.PI * 2 + r, f: i * 0.13, ant: NaN, ritmo: 0, fase: i }
    })
  })

  vivos.push((t, dt) => {
    if (!g.visible) {
      return
    }
    for (const q of rodas) {
      const u = passeio.metroGuia - q.d - q.f * 3
      const r0 = mix(mix(mix(2.75, 0.92, faixa(u, -15, -9.5)), 2.1, faixa(u, -9, -7)), 1.42, faixa(u, -6.4, -3))
      const v1 = Number.isNaN(q.ant) ? 0 : Math.abs(r0 - q.ant) / Math.max(dt, 0.004)
      q.fase += Number.isNaN(q.ant) ? 0 : Math.abs(r0 - q.ant) * 0.8
      q.ant = r0
      q.ritmo += (limita(v1 * 1.4) - q.ritmo) * (1 - Math.exp(-dt * 6))
      const x = q.c.x + Math.cos(q.a) * r0
      const zz = q.c.z + Math.sin(q.a) * r0
      q.o.position.set(x, relevo(x, zz), zz)
      q.o.rotation.y = Math.PI - q.a + 0.12 * Math.sin(t * 0.3 + q.f * 40)
      q.anda(q.fase, q.ritmo)
    }
  })

  rodas.forEach((q, i) => {
    if (i % 2) {
      return
    }
    const o = sopro2(i)
    const nariz = new V3()
    vivos.push((t) => {
      const u = ((t * 0.31 + i * 0.37) % 1) * 1.7
      o.visible = g.visible && u < 1 && q.d - passeio.metro > -2 && q.d - passeio.metro < 24
      if (!o.visible) {
        return
      }
      q.o.updateMatrixWorld(true)
      q.o.localToWorld(nariz.set(0.64 + u * 0.36, 0.2 + u * u * 0.24, 0))
      o.position.copy(nariz)
      o.scale.setScalar(0.12 + 0.34 * u)
      o.rotation.y = passeio.euler.y
      o.material.uniforms.uO.value = 0.95 * Math.sin(Math.sqrt(u) * Math.PI)
    })
  })

  const neve = cai(g, true, 520)
  vivos.push((t) => {
    if (g.visible) {
      neve(t, faixa(passeio.metro, 94, 108) * (1 - faixa(passeio.metro, 144, 156)))
    }
  })
  yield
}
