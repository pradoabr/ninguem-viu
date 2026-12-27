import * as THREE from "three"
import { giro } from "../../../caminho/trilho"
import type { Bichos } from "../../base/bichos"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Materiais } from "../../base/materiais"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import { faixa } from "../../../util/conta"

export function* montaCafe(cenario: Base & Materiais & Plantio & Crescimento & Ferramentas & Esculturas & Bichos & Letreiros) {
  const {
    passeio,
    pinta,
    poe,
    matriz,
    V3,
    punhado,
    lugarNovo,
    tinge,
    escuro,
    escuroL,
    caixaGeo,
    guardaGeo,
    fixa,
    vivos,
    noChao,
    suaviza,
    loft,
    rubro,
    rubroL,
    ouro,
    ouroL,
    sopro2,
    lateG,
  } = cenario

  const g = lugarNovo(118, 236)
  const Me = punhado(...tinge("#f0e4c8", "#a3876a"))
  const Es = punhado(escuro, escuroL)
  const Ru = punhado(...tinge("#c65a4c", "#6d2432"))
  const Vd = punhado(...tinge("#6d9a7c", "#274a3c"))
  const tampo = lateG(
    [
      [0, 0.95],
      [0.72, 0.95],
      [0.74, 1],
      [0.7, 1.03],
      [0, 1.03],
    ],
    22,
  )
  const pe = lateG(
    [
      [0.42, 0],
      [0.4, 0.05],
      [0.08, 0.12],
      [0.06, 0.95],
    ],
    14,
  )
  const xic = lateG(
    [
      [0.02, 0],
      [0.1, 0.02],
      [0.13, 0.14],
      [0.11, 0.14],
      [0, 0.03],
    ],
    12,
  )

  const cad = (b: THREE.Matrix4) => {
    for (const [x, zz] of [
      [-0.24, -0.24],
      [0.24, -0.24],
      [-0.24, 0.24],
      [0.24, 0.24],
    ]) {
      Es.por(caixaGeo(0.05, 0.62, 0.05), b.clone().multiply(matriz(x, 0.3, zz)))
    }
    Ru.por(caixaGeo(0.6, 0.07, 0.6), b.clone().multiply(matriz(0, 0.62, 0)))
    Es.por(guardaGeo(new THREE.TorusGeometry(0.3, 0.03, 6, 20, Math.PI)), b.clone().multiply(matriz(0, 0.9, -0.28)))
    for (const x of [-0.3, 0.3]) {
      Es.por(caixaGeo(0.05, 0.32, 0.05), b.clone().multiply(matriz(x, 0.78, -0.28)))
    }
  }

  const gomo = guardaGeo(new THREE.ConeGeometry(1.7, 0.72, 10, 1, true))
  const cabo = guardaGeo(new THREE.CylinderGeometry(0.045, 0.045, 3.2, 8))

  ;[
    [154, -4.4],
    [159, 4.8],
    [163, -7.4],
    [167, -4.3],
    [171, 5],
    [175, 8.6],
    [178, -5.2],
    [183, 4.6],
    [187, -8.4],
    [190, 8],
  ].forEach(([dd, l], i) => {
    const b = fixa(dd, l, 0, i)
    Me.por(tampo, b, { angulo: 60 })
    Es.por(pe, b, { angulo: 60 })
    for (let k = 0; k < 2 + (i % 2); k++) {
      const a = k * 2.2 + 0.5
      cad(b.clone().multiply(matriz(Math.sin(a) * 1.15, 0, Math.cos(a) * 1.15, a + Math.PI)))
    }
    Me.por(xic, b.clone().multiply(matriz(0.25, 1.03, 0.1)))
    if (i % 2 === 0) {
      const v = { b, y: 1.03, p: 4, k: 0.022 }
      ;(i % 4 ? Vd : Ru).por(gomo, b.clone().multiply(matriz(0, 3.3, 0)), { v })
      Es.por(cabo, b.clone().multiply(matriz(0, 1.6, 0)))
    }
    if (Math.abs(l) < 5.1) {
      for (let k = 0; k < 2; k++) {
        const o = sopro2(i * 2 + k)
        const p = new V3(0.25, 1.15, 0.1).applyMatrix4(b)
        vivos.push((t) => {
          o.visible = g.visible && dd - passeio.metro > -1 && dd - passeio.metro < 26
          if (!o.visible) {
            return
          }
          const u = (t * 0.19 + k / 2 + i * 0.13) % 1
          o.position.set(p.x + 0.07 * Math.sin(u * 5 + i), p.y + u * 0.62, p.z)
          o.scale.setScalar(0.13 + u * 0.34)
          o.rotation.y = passeio.euler.y
          o.material.uniforms.uO.value = 0.85 * Math.sin(u * Math.PI)
        })
      }
    }
  })

  for (const k of [Me, Es, Ru, Vd]) {
    k.fecha(g)
    yield
  }

  const corpoG = lateG(
    suaviza(
      [
        [0.3, 0, 0],
        [0.34, 0.1, 0],
        [0.24, 0.9, 0],
        [0.29, 1.3, 0],
        [0.32, 1.52, 0],
        [0.22, 1.72, 0],
        [0.08, 1.8, 0],
        [0.08, 1.9, 0],
        [0, 1.9, 0],
      ],
      4,
    ),
    28,
  )
  const cab = guardaGeo(new THREE.SphereGeometry(0.19, 26, 20).scale(0.92, 1.15, 0.95))
  const avG = guardaGeo(new THREE.CylinderGeometry(0.3, 0.355, 1, 14, 1, true, -0.95, 1.9))
  const band = lateG(
    [
      [0, 0],
      [0.4, 0.01],
      [0.44, 0.06],
      [0.4, 0.05],
      [0, 0.03],
    ],
    22,
  )
  const braco = loft(
    [
      [0, 0, 0.075],
      [0.26, -0.24, 0.065],
      [0.56, -0.04, 0.05],
      [0.66, 0.02, 0.055],
      [0.7, 0.03, 0.01],
    ],
    8,
  )
  const manc = loft(
    [
      [0, 0, 0.075],
      [0.12, -0.34, 0.06],
      [0.06, -0.7, 0.05],
      [0.05, -0.78, 0.01],
    ],
    8,
  )
  const gravG = guardaGeo(new THREE.OctahedronGeometry(0.1).scale(1.5, 0.7, 0.5))

  const pele = tinge("#efd3b0", "#9a6650")
  const fios = pinta({ escuro: 1 })
  const copo = lateG(
    [
      [0.07, 0],
      [0.02, 0.03],
      [0.02, 0.16],
      [0.09, 0.22],
      [0.09, 0.36],
      [0.07, 0.36],
      [0, 0.23],
    ],
    10,
  )

  const garcons = [
    [157, -2.7],
    [162, 3.4],
    [169, -3],
    [174, 3.2],
    [180, -3.3],
    [186, 3],
  ].map(([dd, l], i) => {
    const o = new THREE.Group()
    const tr = new THREE.Group()
    const [b1, b2] = tinge("#fbf6e8", "#a8a596")
    const por = (
      q: THREE.BufferGeometry,
      m: THREE.ShaderMaterial,
      t: THREE.ShaderMaterial,
      x: number,
      y: number,
      zz: number,
      ang = 60,
    ) => {
      const n = poe(q, m, t, ang)
      n.position.set(x, y, zz)
      tr.add(n)
      return n
    }
    por(corpoG, escuro, escuroL, 0, 0, 0)
    por(avG, b1, b2, 0, 0.62, 0.01)
    por(cab, pele[0], pele[1], 0, 2.06, 0.02)
    por(gravG, rubro, rubroL, 0, 1.74, 0.17)
    por(guardaGeo(new THREE.SphereGeometry(0.205, 26, 14, 0, 7, 0, 1.5)), escuro, escuroL, 0, 2.12, -0.01)
    por(manc, escuro, escuroL, -0.3, 1.56, 0).rotation.y = Math.PI
    const br = new THREE.Group()
    br.position.set(0.3, 1.56, 0.02)
    br.add(poe(braco, escuro, escuroL, 60), poe(band, ouro, ouroL, 60))
    br.children[1].position.set(0.66, 0.08, 0)
    for (const [x, zz] of [
      [0.55, 0.12],
      [0.74, -0.1],
      [0.72, 0.16],
    ]) {
      const c = poe(copo, b1, b2, 60)
      c.position.set(x, 0.13, zz)
      br.add(c)
    }
    tr.add(br)
    const linhas = new THREE.Group()
    const cruz = poe(caixaGeo(1.3, 0.07, 0.07), rubro, rubroL)
    const cr2 = poe(caixaGeo(0.07, 0.07, 0.9), rubro, rubroL)
    cruz.position.y = cr2.position.y = 7
    linhas.add(cruz, cr2)
    for (const [x, y, x2] of [
      [0, 2.25, 0],
      [0.95, 1.72, 0.6],
      [-0.36, 0.9, -0.6],
    ]) {
      const a = new V3(x, y, 0.02)
      const b = new V3(x2, 7, 0)
      const n = new THREE.Mesh(guardaGeo(new THREE.CylinderGeometry(0.012, 0.012, a.distanceTo(b), 4)), fios)
      n.position.copy(a).lerp(b, 0.5)
      n.quaternion.setFromUnitVectors(new V3(0, 1, 0), b.sub(a).normalize())
      linhas.add(n)
    }
    o.add(tr, linhas)
    const b = noChao(dd, l)
    o.position.copy(b)
    o.rotation.y = giro(dd) - Math.sign(l) * 0.5
    o.scale.setScalar(1.12)
    g.add(o)
    return { o, tr, br, linhas, d: dd, f: i, ry: o.rotation.y, s: Math.sign(l) }
  })

  vivos.push((t) => {
    if (!g.visible) {
      return
    }
    for (const q of garcons) {
      const k = faixa(passeio.metro, 176 + q.f * 1.4, 186 + q.f * 1.4)
      const pas = Math.sin(t * 1.25)
      const quad = Math.sign(pas) * Math.pow(Math.abs(pas), 0.35)
      q.linhas.position.y = k * k * 16
      q.linhas.visible = k < 0.98
      const so = Math.sin(t * (0.31 + q.f * 0.05) + q.f * 2.1)
      q.o.rotation.y = q.ry + 0.5 * quad * (1 - k) + k * ((q.f % 2 ? 0.9 : -1.2) + 0.32 * so)
      q.br.rotation.z = 0.1 * quad * (1 - k) + k * (-0.35 + 0.14 * Math.sin(t * (0.5 + q.f * 0.07) + q.f))
      q.tr.rotation.x = 0.1 * (1 - k) * (1 + quad) * 0.5
      q.tr.rotation.z = 0.05 * k * (q.f % 2 ? 1 : -1)
    }
  })

  yield
}
