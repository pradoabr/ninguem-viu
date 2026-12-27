import * as THREE from "three"
import { giro } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Bichos } from "../../base/bichos"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { LuzDosCreditos } from "./luz"
import { mix } from "../../../util/conta"

export function* montaFio(
  cenario: Base &
    Terreno &
    Pecas &
    Plantio &
    Crescimento &
    Ferramentas &
    Arvores &
    Esculturas &
    Bichos &
    Letreiros &
    LuzDosCreditos,
) {
  const {
    passeio,
    calmo,
    extruda,
    matriz,
    V3,
    punhado,
    lugarNovo,
    escuro,
    escuroL,
    luzM,
    tinge,
    guardaGeo,
    noChao,
    fixa,
    caixaGeo,
    vivos,
    galho,
    tronco2,
    rubro,
    rubroL,
    passarinho,
    corda,
    junta,
    lateS,
    papel,
    halo,
  } = cenario
  const g = lugarNovo(140, 268)
  const clar: number[] = []
  const clarD: number[] = []
  const Es = punhado(escuro, escuroL)
  const Lz = punhado(luzM, null)
  const Ma = punhado(...tinge("#8d8a86", "#45464a"))
  const Pa = punhado(...papel)
  const Li = punhado(...tinge("#8f959a", "#4b5157"))
  const Ru = punhado(rubro, rubroL)
  const Lo = punhado(...tinge("#efece2", "#8f8d88"))

  const bola = guardaGeo(new THREE.SphereGeometry(0.17, 14, 10))
  const luz = (p: THREE.Vector3, dd: number, e = 1) => {
    Lz.por(bola, matriz(p.x, p.y, p.z, 0, e), { d: -dd })
    clar.push(p.x, p.y, p.z)
    clarD.push(dd - 1)
  }

  const poste = (dd: number, l: number, h: number) => {
    const b = noChao(dd, l, -0.3)
    const topo = b.clone().setY(b.y + h)
    galho(Es, b, topo, 0.085, 0.05)
    return topo
  }

  const POSTES = (
    [
      [179, -7.4, 5.4],
      [195.5, 8, 5.6],
      [213.5, -7.2, 5.4],
      [231, 7.4, 5.4],
      [246, -5.6, 5],
    ] as const
  ).map(([dd, l, h]) => ({ dd, p: poste(dd, l, h) }))
  let de = passeio.fimRede
  let d0 = 171
  for (const { dd, p } of POSTES) {
    corda(Es, de, p, 0.75, 0.018, 16)
    const l = junta(de, p, 0.75, 6)
    for (let k = 1; k < 6; k++) {
      const q = l[k].clone()
      q.y -= 0.17
      luz(q, mix(d0, dd, k / 6) - 21, 0.8)
    }
    if (dd < 240) {
      luz(p, dd - 21, 1.2)
    }
    de = p
    d0 = dd
  }

  const desce = (i: number, dd: number, l: number, y: number) => {
    const q = noChao(dd, l, y)
    corda(Es, POSTES[i].p, q.clone().setY(q.y + 0.2), 0.3, 0.014, 8)
    luz(q, POSTES[i].dd - 19, 1.25)
  }

  {
    const b = fixa(177.5, -4.7, 0, 0.5, 1.25)
    const em = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
    Ma.por(caixaGeo(2.9, 0.12, 1.35), em(0, 1.06, 0))
    for (const x of [-1.3, 1.3]) {
      for (const q of [-0.52, 0.52]) {
        Ma.por(caixaGeo(0.1, 1.06, 0.1), em(x, 0.53, q))
      }
    }
    for (let k = 0; k < 9; k++) {
      ;(k % 3 ? Pa : Lo).por(
        caixaGeo(0.74, 0.07, 0.98),
        em(-0.92 + 0.03 * Math.sin(k * 2), 1.16 + k * 0.075, 0.02, 0.1 * Math.sin(k * 3.1)),
      )
    }
    const f = (x: number, y: number, w: number, h: number, P: typeof Es, q = 0.05) =>
      P.por(caixaGeo(w, h, 0.035), em(0.52 + x, 1.98 + y, -0.02 + q, 0, 1, -0.13))
    f(0, 0, 1.34, 1.72, Pa, 0)
    Ma.por(caixaGeo(0.08, 1.2, 0.07), em(0.52, 1.6, -0.3, 0, 1, 0.24))
    ;[
      [0.62, 0],
      [0.4, 1],
      [0.18, 0],
      [-0.04, 1],
      [-0.26, 0],
      [-0.5, 0],
    ].forEach(([y, tapa], k) => {
      const w = [1, 0.62, 1.02, 0.44, 0.96, 0.6][k]
      f(-0.51 + w / 2, y, w, tapa ? 0.15 : 0.05, tapa ? Es : Li)
    })
    desce(0, 177, -5.6, 3.6)
  }

  {
    const b = fixa(195, 5.7, -0.05, -0.55, 1.2)
    const em = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
    const pr = new THREE.Shape()
    pr.moveTo(-2, 0)
    pr.lineTo(-2, 2.7)
    pr.lineTo(0, 3.9)
    pr.lineTo(2, 2.7)
    pr.lineTo(2, 0)
    pr.closePath()
    const h = new THREE.Path()
    h.moveTo(-0.75, 1.35)
    h.lineTo(-0.75, 2.6)
    h.lineTo(0.75, 2.6)
    h.lineTo(0.75, 1.35)
    h.closePath()
    pr.holes.push(h)
    Lo.por(guardaGeo(extruda(pr, 0.16)), em(0, 0, -0.95))
    Lz.por(caixaGeo(1.5, 1.25, 0.04), em(0, 1.97, -0.98), { d: -174 })
    Ma.por(caixaGeo(0.06, 1.25, 0.08), em(0, 1.97, -0.84))
    Ma.por(caixaGeo(1.5, 0.06, 0.08), em(0, 1.97, -0.84))
    Ma.por(caixaGeo(1.8, 0.1, 0.3), em(0, 1.3, -0.78))
    for (const s of [-1, 1]) {
      Ma.por(caixaGeo(2.42, 0.13, 0.42), em(s * 1.06, 3.36, -0.92, 0, 1, 0, -s * 0.54))
    }
    Ma.por(guardaGeo(new THREE.CylinderGeometry(0.86, 0.86, 0.09, 30)), em(0, 0.92, 0.55), { angulo: 60 })
    Ma.por(guardaGeo(new THREE.CylinderGeometry(0.07, 0.1, 0.9, 12)), em(0, 0.45, 0.55), { angulo: 60 })
    Ma.por(guardaGeo(new THREE.CylinderGeometry(0.42, 0.46, 0.06, 22)), em(0, 0.05, 0.55), { angulo: 60 })
    for (const s of [-1, 1]) {
      Lo.por(
        lateS(
          [
            [0, 0],
            [0.08, 0],
            [0.13, 0.09],
            [0.14, 0.2],
            [0.12, 0.2],
            [0, 0.04],
          ],
          20,
        ),
        em(s * 0.46, 0.965, 0.42),
        { angulo: 60 },
      )
    }
    Pa.por(caixaGeo(0.5, 0.02, 0.36), em(0, 0.98, 0.82, 0.3))
    for (let k = 0; k < 3; k++) {
      Li.por(caixaGeo(0.34 - k * 0.07, 0.012, 0.03), em(-0.02, 0.995, 0.74 + k * 0.08, 0.3))
    }
    clar.push(...new V3(0, 1.95, -0.6).applyMatrix4(b).toArray())
    clarD.push(173)
    desce(1, 194, 6.9, 5.1)
  }

  {
    const b = fixa(212, -4.5, 0, 0.62, 1.5)
    const em = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
    Ma.por(caixaGeo(1, 0.09, 0.95), em(0, 0.92, 0))
    for (const x of [-0.43, 0.43]) {
      Ma.por(caixaGeo(0.09, 0.92, 0.09), em(x, 0.46, 0.4))
      Ma.por(caixaGeo(0.09, 2.1, 0.09), em(x, 1.05, -0.42))
    }
    for (const y of [1.36, 1.68, 2]) {
      Ma.por(caixaGeo(0.82, 0.15, 0.06), em(0, y, -0.42))
    }
    for (const x of [-0.43, 0.43]) {
      Ma.por(caixaGeo(0.05, 0.05, 0.76), em(x, 0.38, 0))
    }
    const pano = (x: number, zz: number, alto: number) => {
      const w = guardaGeo(new THREE.PlaneGeometry(0.3, alto, 4, 14))
      const p = w.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < p.count; i++) {
        const u = (alto / 2 - p.getY(i)) / alto
        p.setZ(i, 0.022 * Math.sin(u * 7 + p.getX(i) * 6) * u)
        p.setX(i, p.getX(i) * (1 + 0.12 * u))
      }
      w.computeVertexNormals()
      const o = new THREE.Mesh(w, rubro)
      const z0 = Float32Array.from({ length: p.count }, (_, i) => p.getZ(i))
      o.applyMatrix4(em(x, 2.1 - alto / 2, zz))
      g.add(o)
      vivos.push((t) => {
        if (!g.visible || Math.abs(212 - passeio.metro) > 28) {
          return
        }
        for (let i = 0; i < p.count; i++) {
          const u = (alto / 2 - p.getY(i)) / alto
          p.setZ(
            i,
            z0[i] +
              u * u * (0.05 + 0.05 * Math.sin(t * 0.8)) * Math.sign(zz + 0.42) * (calmo.matches ? 0 : 1) +
              (calmo.matches ? 0 : 0.022 * u * Math.sin(t * 2.1 - u * 5 + p.getX(i) * 4)),
          )
        }
        p.needsUpdate = true
      })
    }
    pano(-0.16, -0.35, 1.02)
    pano(-0.16, -0.49, 0.7)
    Ru.por(caixaGeo(0.3, 0.03, 0.15), em(-0.16, 2.1, -0.42), { angulo: 80 })
    for (let k = 0; k < 6; k++) {
      Ru.por(caixaGeo(0.022, 0.13, 0.012), em(-0.31 + k * 0.06, 1.02, -0.33))
    }
    const topo = tronco2(Es, noChao(217, -9.6), 5.2, 0.26, 0.8)
    for (let k = 0; k < 8; k++) {
      const s = k % 2 ? 1 : -1
      const q = topo.clone().add(new V3(0, -0.42 * k, 0))
      const a = q.clone().add(new V3(s * (0.9 + (k % 3) * 0.45), 0.75 + (k % 4) * 0.2, 0.2 * s))
      galho(Es, q, a, 0.08, 0.035)
      galho(Es, a, a.clone().add(new V3(s * 0.55, 0.35 - (k % 3) * 0.2, 0)), 0.035, 0.01)
      galho(Es, a, a.clone().add(new V3(s * 0.12, 0.6, 0.1)), 0.03, 0.01)
    }
    passarinho(
      new V3(0.27, 2.12, -0.42).applyMatrix4(b),
      giro(212) + 0.9,
      noChao(222, -11, 7),
      () => passeio.metro > 193 && passeio.metro < 219,
      ["#d98f5c", "#6f3b2c"],
      false,
      1.15,
    )
    desce(2, 211, -5.7, 3.9)
  }

  {
    const b = fixa(230, 4.7, 0, -0.5, 1.2)
    const em = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
    const f = (x: number, y: number, w: number, h: number, P: typeof Es, q = 0.06, o = {}) =>
      P.por(caixaGeo(w, h, 0.04), em(x, 1.72 + y, q - y * 0.14, 0, 1, -0.14), o)
    f(0, 0, 2.5, 3.2, Pa, 0)
    Ma.por(caixaGeo(0.1, 2.5, 0.09), em(0, 1.15, -0.62, 0, 1, 0.3))
    Ma.por(caixaGeo(2.7, 0.1, 0.34), em(0, 0.08, 0.24))
    ;[1.2, 1.9, 1.5].forEach((w, k) => f(-1 + w / 2, 1.2 - k * 0.32, w, 0.07, Es))
    ;[1.8, 2, 1.7, 1.1].forEach((w, k) => f(-1 + w / 2, 0.16 - k * 0.32, w, 0.08, Lz, 0.06, { d: -(211 + k * 1.3) }))
    const amassa = guardaGeo(new THREE.IcosahedronGeometry(0.24, 1))
    {
      const p = amassa.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < p.count; i++) {
        const k = 1 + 0.2 * Math.sin(p.getX(i) * 31 + p.getY(i) * 23 + p.getZ(i) * 41)
        p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k)
      }
      amassa.computeVertexNormals()
    }
    ;[
      [227.4, 3.3, 1],
      [228.2, 4.1, 0.8],
      [226.4, 4.4, 1.15],
      [227.9, 6.3, 0.9],
      [232.6, 3.4, 0.85],
    ].forEach(([dd, l, e], k) => Lo.por(amassa, fixa(dd, l, 0.17 * e, k * 1.7, e), { angulo: 20 }))
    desce(3, 229.6, 6.1, 4.3)
  }

  {
    const q = POSTES[4].p
    const a = noChao(247.6, -4.5, 2.5)
    const m2 = q.clone().lerp(a, 0.45)
    m2.y += 0.25
    const c = new THREE.CatmullRomCurve3([q, m2, a.clone().add(new V3(0, 0.55, 0)), a]).getPoints(14)
    for (let k = 1; k < c.length; k++) {
      galho(Es, c[k - 1], c[k], 0.018, 0.018)
    }
    Lz.por(bola, matriz(a.x, a.y - 0.2, a.z, 0, 1.3), { d: -9999 })
  }
  for (const k of [Es, Ma, Pa, Li, Ru, Lo, Lz]) {
    k.fecha(g)
    yield
  }
  halo(clar, clarD, g)
  yield
}
