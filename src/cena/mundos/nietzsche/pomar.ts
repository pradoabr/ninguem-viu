import * as THREE from "three"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import { faixa, mix } from "../../../util/conta"

export function* montaPomar(cenario: Base & Terreno & Plantio & Crescimento & Ferramentas & Arvores & Esculturas & Letreiros) {
  const {
    passeio,
    calmo,
    relevo,
    matriz,
    V3,
    punhado,
    lugarNovo,
    tinge,
    noChao,
    fixa,
    vivos,
    tingeF,
    arvore,
    galho,
    rubro,
    rubroL,
    lateS,
    lateG,
  } = cenario

  const g = lugarNovo(140, 236)
  const T = punhado(...tinge("#8a4a38", "#3a1820"))
  const C1 = punhado(tingeF("#b9a95c", "#6b4a2c"), null, true)
  const C2 = punhado(tingeF("#a3a35e", "#5c4430"), null, true)
  const Ma = punhado(rubro, rubroL)
  const Ce = punhado(...tinge("#d9a566", "#7a4530"))
  const maca = lateS(
    [
      [0, -0.3],
      [0.09, -0.34],
      [0.23, -0.3],
      [0.35, -0.06],
      [0.35, 0.12],
      [0.25, 0.28],
      [0.11, 0.29],
      [0, 0.2],
    ],
    14,
  )
  const cesto = lateG(
    [
      [0, 0],
      [0.34, 0],
      [0.46, 0.5],
      [0.42, 0.5],
      [0, 0.34],
    ],
    16,
  )

  ;[
    [179.5, -7.4, 3.6, 2.1],
    [184.5, -11.5, 4.2, 2.4],
    [190.5, -7.8, 3.8, 2.2],
    [195.5, -12.5, 4.4, 2.5],
    [180, 11.5, 4, 2.3],
    [185.5, 15.5, 4.6, 2.6],
    [194.5, 12, 3.9, 2.2],
  ].forEach(([dd, l, a, w], i) => {
    arvore(T, i % 2 ? C1 : C2, dd, l, a, w)
    const p = noChao(dd, l)
    for (let k = 0; k < 11; k++) {
      const u = k * 2.4 + i
      const r0 = w * (0.45 + (k % 4) * 0.2)
      Ma.por(
        maca,
        matriz(
          p.x + Math.cos(u) * r0,
          p.y + a + w * (0.05 + 0.45 * Math.abs(Math.sin(u * 1.7))) - 0.3,
          p.z + Math.sin(u) * r0 * 0.8 + 0.4,
          u,
          0.42,
        ),
        { angulo: 90 },
      )
    }
    for (let k = 0; k < 4; k++) {
      const u = k * 1.9 + i * 2
      Ma.por(maca, fixa(dd + Math.sin(u) * 1.5, l + Math.cos(u) * 1.6, 0.12, u, 0.42), { angulo: 90 })
    }
  })

  for (const [dd, l] of [
    [183, -5],
    [192.6, -5.4],
    [183.5, 9.4],
  ]) {
    const b = fixa(dd, l, 0)
    Ce.por(cesto, b, { angulo: 60 })
    for (let k = 0; k < 7; k++) {
      Ma.por(
        maca,
        b.clone().multiply(matriz(Math.cos(k * 0.9) * (k ? 0.2 : 0), k ? 0.5 : 0.62, Math.sin(k * 0.9) * (k ? 0.2 : 0), k, 0.4)),
        { angulo: 90 },
      )
    }
  }

  {
    const a = noChao(188.8, -6.2)
    const topo = noChao(190.3, -7.5, 3.5)
    const d0 = new V3(0.24, 0, 0.12)
    for (const q of [-1, 1]) {
      galho(Ce, a.clone().addScaledVector(d0, q), topo.clone().addScaledVector(d0, q * 0.7), 0.045, 0.04)
    }
    for (let k = 1; k < 9; k++) {
      const c = a.clone().lerp(topo, k / 9)
      const e = mix(1, 0.7, k / 9)
      galho(Ce, c.clone().addScaledVector(d0, -e), c.clone().addScaledVector(d0, e), 0.03, 0.03)
    }
  }

  for (const k of [T, C1, C2, Ma, Ce]) {
    k.fecha(g)
    yield
  }

  {
    const m1 = new THREE.Mesh(maca, rubro)
    const a = noChao(179.2, -6.1)
    const b = noChao(178.6, -3.5)
    const alto = 3.3
    const giraE = new V3(b.x - a.x, 0, b.z - a.z).normalize()
    const eixo = new V3(giraE.z, 0, -giraE.x)
    m1.scale.setScalar(0.46)
    passeio.palco.add(m1)
    let q = 0
    vivos.push((t, dt) => {
      m1.visible = passeio.metro > 150 && passeio.metro < 206
      if (!m1.visible) {
        return void (q = 0)
      }
      if (passeio.metro < 160) {
        q = 0
      } else if (passeio.metro > 168.5) {
        q = calmo.matches ? 9 : q + dt
      }
      const T1 = 0.7
      const c = q - T1
      const G1 = 0.82
      const x = c - G1
      let y = alto
      let anda1 = 0
      if (c > 0 && c < G1) {
        y = mix(alto, 0, (c / G1) ** 2)
      } else if (x >= 0) {
        y = x < 0.5 ? 1.7 * x * (0.5 - x) * 2.4 : x < 0.78 ? 1.7 * (x - 0.5) * (0.78 - x) * 2 : 0
        anda1 = 1 - Math.exp(-x * 1.25)
      }
      m1.position.lerpVectors(a, b, anda1)
      m1.position.y = (anda1 ? relevo(m1.position.x, m1.position.z) : a.y) + 0.15 + y
      m1.quaternion.setFromAxisAngle(eixo, c < 0 ? 0.12 * Math.sin(t * 9) * faixa(q, 0.1, 0.5) : (anda1 * a.distanceTo(b)) / 0.15)
    })
  }
}
