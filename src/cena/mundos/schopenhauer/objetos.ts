import * as THREE from "three"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Maos } from "../../base/maos"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { Molde } from "../../tipos"

export function preparaObjetosSchopenhauer(cenario: Base & Pecas & Plantio & Ferramentas & Esculturas & Letreiros & Maos) {
  const { extruda, V3, guardaGeo, tinge, escuro, escuroL, caixaGeo, ouro, ouroL, rubro, rubroL, loft, lateS, ouricoG, maoG } =
    cenario

  const formaSchopenhauer = (i: number, ad: Molde) => {
    if (i === 0) {
      ad(guardaGeo(new THREE.CylinderGeometry(0.48, 0.48, 0.12, 40).rotateX(Math.PI / 2)), 0, ouro, ouroL, 60)
      for (const s of [-1, 1]) {
        ad(guardaGeo(new THREE.TorusGeometry(0.39, 0.022, 7, 40)), 0, ouro, ouroL, 80).position.z = s * 0.065
        ad(guardaGeo(new THREE.OctahedronGeometry(0.2).scale(1, 1.35, 0.25)), 0, rubro, rubroL).position.z = s * 0.06
      }
    }
    if (i === 1) {
      const O2 = ouricoG()
      const [a, b] = tinge("#8b7467", "#3d2c33")
      const [c, e] = tinge("#d9b999", "#7c5548")
      for (const [q, m, l] of [
        [O2.corpo, a, b],
        [O2.esp, ouro, ouroL],
        [O2.cara, c, e],
        [O2.olhos, escuro, escuroL],
      ] as const) {
        const o = ad(q, 0, m, l, 85)
        o.scale.setScalar(1.5)
        o.position.set(0, -0.42, 0)
      }
      for (const x of [0.2, -0.2]) {
        for (const zz of [0.13, -0.13]) {
          const o = ad(O2.pe, 0, escuro, escuroL, 85)
          o.scale.setScalar(1.5)
          o.position.set(x * 1.5, -0.24, zz * 1.5)
        }
      }
    }
    if (i === 2) {
      const s = new THREE.Shape()
      s.moveTo(-0.44, 0.29)
      s.lineTo(0, -0.06)
      s.lineTo(0.44, 0.29)
      s.closePath()
      const aba = guardaGeo(extruda(s, 0.015))
      const carta = caixaGeo(0.92, 0.6, 0.05)
      for (const [x, y, zz, r1, m, l] of [
        [-0.14, 0.2, -0.1, 0.22, ...tinge("#a9b6c6", "#5a6a80")],
        [0.12, -0.14, 0.1, -0.14, ...tinge("#f4e8cf", "#a98f70")],
      ] as [number, number, number, number, THREE.ShaderMaterial, THREE.ShaderMaterial][]) {
        const gr = new THREE.Group()
        const q = ad(carta, 0, m, l)
        const a = ad(aba, 0, m, l)
        const se = ad(guardaGeo(new THREE.CylinderGeometry(0.075, 0.075, 0.03, 16).rotateX(Math.PI / 2)), 0, rubro, rubroL, 60)
        a.position.z = 0.035
        se.position.set(0, -0.04, 0.05)
        const pai = q.parent!
        gr.add(q, a, se)
        gr.position.set(x, y, zz)
        gr.rotation.z = r1
        pai.add(gr)
      }
    }
    if (i === 3) {
      for (const [x, h, m, l] of [
        [-0.46, 0.72, escuro, escuroL],
        [0, 0.95, rubro, rubroL],
        [0.46, 1.18, ouro, ouroL],
      ] as const) {
        const n = 5
        const c = new THREE.CatmullRomCurve3(
          Array.from({ length: 61 }, (_, k) => {
            const u = k / 60
            const a = u * n * Math.PI * 2
            return new V3(Math.cos(a) * 0.16, u * h, Math.sin(a) * 0.16)
          }),
        )
        const q = ad(guardaGeo(new THREE.TubeGeometry(c, 110, 0.032, 7)), -0.55, m, l, 85)
        q.position.set(x, -0.55, 0)
        ad(guardaGeo(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 20)), 0, m, l, 60).position.set(x, -0.55 + h, 0)
      }
      ad(caixaGeo(1.45, 0.08, 0.46), -0.6, ...tinge("#a5805f", "#523425"))
    }
    if (i === 4) {
      ad(
        lateS(
          [
            [0, -0.46],
            [0.3, -0.45],
            [0.48, -0.18],
            [0.38, 0.14],
            [0.17, 0.32],
            [0.3, 0.5],
            [0.26, 0.5],
            [0, 0.34],
          ],
          28,
        ),
        0,
        rubro,
        rubroL,
        75,
      )
      ad(guardaGeo(new THREE.TorusGeometry(0.18, 0.035, 8, 26).rotateX(Math.PI / 2)), 0.32, ouro, ouroL, 80)
      for (const [x, y, zz, r1] of [
        [0.5, -0.4, 0.2, 0.3],
        [0.62, -0.42, -0.06, 0],
        [-0.5, -0.42, 0.24, 0],
        [0.42, -0.32, 0.3, 1.2],
      ]) {
        const q = ad(guardaGeo(new THREE.CylinderGeometry(0.13, 0.13, 0.04, 18)), y, ouro, ouroL, 60)
        q.position.set(x, y, zz)
        q.rotation.x = r1
      }
    }
    if (i === 5) {
      const [a, b] = tinge("#eac5a2", "#96604f")
      const q = ad(maoG(), 0, a, b, 75)
      q.scale.setScalar(0.33)
      q.rotation.set(0.25, 0, 0.2)
      q.position.set(-0.1, 0, 0)
      const p = ad(guardaGeo(new THREE.CylinderGeometry(0.19, 0.24, 0.42, 18).rotateZ(Math.PI / 2 + 0.2)), 0, rubro, rubroL, 60)
      p.position.set(-0.78, -0.26, 0)
      const l = ad(guardaGeo(new THREE.OctahedronGeometry(0.13).scale(0.8, 1.3, 0.8)), 0.24, ouro, ouroL)
      l.position.x = 0.12
    }
    if (i === 6) {
      const s = new THREE.Shape()
      s.moveTo(0, 0)
      s.bezierCurveTo(-0.1, 0.14, -0.3, 0.22, -0.24, 0.42)
      s.bezierCurveTo(-0.2, 0.54, -0.06, 0.52, 0, 0.43)
      s.bezierCurveTo(0.06, 0.52, 0.2, 0.54, 0.24, 0.42)
      s.bezierCurveTo(0.3, 0.22, 0.1, 0.14, 0, 0)
      const q = guardaGeo(extruda(s, 0.07))
      for (let k = 0; k < 4; k++) {
        const o = ad(q, 0.18)
        o.rotation.z = (k / 4) * Math.PI * 2 + Math.PI / 4
        o.scale.setScalar(1.12)
      }
      const h = ad(
        loft(
          [
            [0, 0, 0.035],
            [0.03, -0.35, 0.03],
            [0.14, -0.8, 0.035],
            [0.15, -0.84, 0.01],
          ],
          8,
        ),
        0.18,
        ...tinge("#7f9a5c", "#38502f"),
        85,
      )
      h.position.z = -0.02
    }
    if (i === 7) {
      ad(
        lateS(
          [
            [0, -0.4],
            [0.3, -0.4],
            [0.32, -0.32],
            [0.1, -0.24],
            [0.1, -0.12],
            [0.44, 0.02],
            [0.46, 0.14],
            [0.3, 0.22],
            [0, 0.22],
          ],
          28,
        ),
        0,
        ouro,
        ouroL,
        70,
      )
      ad(guardaGeo(new THREE.TorusGeometry(0.14, 0.03, 8, 20)), 0.08, ouro, ouroL, 80).position.x = -0.55
      const [a, b] = tinge("#fff0c0", "#f0a848")
      const f = ad(guardaGeo(new THREE.SphereGeometry(0.12, 14, 12).scale(0.8, 1.7, 0.8)), 0.44, a, b, 90)
      f.position.x = 0.06
    }
  }

  return { formaSchopenhauer }
}

export type FormaSchopenhauer = ReturnType<typeof preparaObjetosSchopenhauer>
