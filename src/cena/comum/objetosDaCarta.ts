import * as THREE from "three"
import type { Esculturas } from "../base/esculturas"
import type { Ferramentas } from "../base/ferramentas"
import type { Letreiros } from "../base/letreiros"
import type { Pecas } from "../base/pecas"
import type { Plantio } from "../base/plantio"
import type { Base } from "../contexto"
import type { Molde } from "../tipos"

export function preparaObjetosDaCarta(cenario: Base & Pecas & Plantio & Ferramentas & Esculturas & Letreiros) {
  const { extruda, V3, tinge, guardaGeo, escuro, escuroL, caixaGeo, rubro, rubroL, loft, ouro, ouroL, envelopeEm, lateS, lateG } =
    cenario

  const formaCarta = (q: string, ad: Molde) => {
    const [pa, paL] = tinge("#f8f0de", "#b7a893")
    const [ve, veL] = tinge("#8fae72", "#36543c")
    const folhaD = (w: number, h: number, curva: number) => {
      const g = guardaGeo(new THREE.PlaneGeometry(w, h, 6, 14))
      const p = g.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < p.count; i++) {
        const v = p.getY(i) / h
        p.setZ(i, curva * (v * v * 2.2 - 0.2) + 0.04 * Math.sin(p.getX(i) * 4))
      }
      g.computeVertexNormals()
      return g
    }
    const linhas = (n: number, w: number, y0: number, passo: number, zz: (y: number) => number) => {
      for (let k = 0; k < n; k++) {
        const y = y0 - k * passo
        const l = w * [1, 0.86, 0.95, 0.55, 0.9, 0.4][k % 6]
        for (const s of [1, -1]) {
          ad(guardaGeo(new THREE.CapsuleGeometry(0.011, l, 3, 6).rotateZ(Math.PI / 2)), y, escuro, escuroL, 90).position.set(
            (l - w) / 2,
            y,
            zz(y) + s * 0.016,
          )
        }
      }
    }
    if (q === "folha") {
      const z1 = (y: number) => 0.16 * ((y / 1.1) ** 2 * 2.2 - 0.2)
      ad(folhaD(0.82, 1.1, 0.16), 0, pa, paL, 60)
      linhas(4, 0.56, 0.32, 0.15, z1)
      const l = ad(guardaGeo(new THREE.CylinderGeometry(0.035, 0.035, 0.62, 6)), 0, rubro, rubroL)
      l.position.set(0.36, -0.2, 0.14)
      l.rotation.z = -0.5
      const b = ad(guardaGeo(new THREE.ConeGeometry(0.035, 0.11, 6).rotateX(Math.PI)), 0, escuro, escuroL)
      b.position.set(0.185, -0.52, 0.14)
      b.rotation.z = -0.5
    }
    if (q === "maca") {
      ad(
        lateS(
          [
            [0, -0.36],
            [0.1, -0.42],
            [0.27, -0.36],
            [0.42, -0.08],
            [0.43, 0.14],
            [0.3, 0.34],
            [0.13, 0.35],
            [0, 0.25],
          ],
          30,
        ),
        0,
        rubro,
        rubroL,
        80,
      )
      ad(
        loft(
          [
            [0, 0.24, 0.022],
            [0.02, 0.38, 0.02],
            [0.09, 0.56, 0.026],
          ],
          8,
        ),
        0,
        escuro,
        escuroL,
        80,
      )
      const s = new THREE.Shape()
      s.moveTo(0, 0)
      s.quadraticCurveTo(0.2, 0.2, 0.46, 0.05)
      s.quadraticCurveTo(0.22, -0.1, 0, 0)
      const f = ad(guardaGeo(extruda(s, 0.014)), 0.44, ve, veL)
      f.position.x = 0.04
      f.rotation.set(0.3, 0.2, 0.25)
    }
    if (q === "pena") {
      ad(
        loft(
          [
            [-0.42, -0.66, 0.012],
            [-0.3, -0.45, 0.024],
            [-0.05, 0, 0.022],
            [0.12, 0.42, 0.015],
            [0.2, 0.74, 0.006],
          ],
          8,
        ),
        0,
        ouro,
        ouroL,
        80,
      )
      const s = new THREE.Shape()
      s.moveTo(-0.17, -0.2)
      s.bezierCurveTo(-0.32, 0.14, -0.12, 0.6, 0.2, 0.78)
      s.bezierCurveTo(0.34, 0.42, 0.24, 0.02, -0.17, -0.2)
      ad(guardaGeo(extruda(s, 0.012)), 0, rubro, rubroL)
      for (const [x, y, a] of [
        [-0.13, 0.12, 0.7],
        [-0.03, 0.34, 0.7],
        [0.15, 0.16, -0.5],
        [0.2, 0.4, -0.5],
      ]) {
        const c = ad(caixaGeo(0.012, 0.16, 0.03), y, rubro, rubroL)
        c.position.x = x
        c.rotation.z = a
      }
      ad(guardaGeo(new THREE.ConeGeometry(0.03, 0.16, 6).rotateX(Math.PI)), 0, escuro, escuroL).position.set(-0.445, -0.72, 0)
    }
    if (q === "papiro") {
      ad(folhaD(0.78, 0.9, 0.1), 0, ...tinge("#ecd6a8", "#a67c4a"), 60)
      linhas(4, 0.52, 0.24, 0.15, (y) => 0.1 * ((y / 0.9) ** 2 * 2.2 - 0.2))
      for (const s of [-1, 1]) {
        ad(
          guardaGeo(new THREE.CylinderGeometry(0.09, 0.09, 0.84, 18).rotateZ(Math.PI / 2)),
          s * 0.48,
          ...tinge("#ecd6a8", "#a67c4a"),
          60,
        )
        for (const x of [-1, 1]) {
          ad(guardaGeo(new THREE.SphereGeometry(0.06, 12, 9)), 0, rubro, rubroL, 90).position.set(x * 0.49, s * 0.48, 0)
        }
      }
    }
    if (q === "gaveta") {
      for (const [w, h, p, x, y, zz] of [
        [1, 0.06, 0.7, 0, -0.26, 0],
        [0.06, 0.4, 0.7, -0.47, -0.09, 0],
        [0.06, 0.4, 0.7, 0.47, -0.09, 0],
        [1, 0.4, 0.06, 0, -0.09, -0.32],
      ]) {
        ad(caixaGeo(w, h, p), y).position.set(x, y, zz)
      }
      ad(caixaGeo(1.14, 0.56, 0.08), -0.05, rubro, rubroL).position.z = 0.38
      ad(guardaGeo(new THREE.SphereGeometry(0.06, 14, 10)), -0.05, ouro, ouroL, 90).position.z = 0.47
      for (const [x, zz, a, e] of [
        [-0.2, 0.12, 0.16, 1],
        [0.16, -0.04, -0.1, 1.1],
        [-0.05, -0.18, 0.05, 1.05],
      ]) {
        const c = envelopeEm(ad, pa, paL, 0.56 * e, 0.38 * e)
        for (const o of c) {
          o.position.applyAxisAngle(new V3(0, 0, 1), a).add(new V3(x, 0.2, zz))
          o.rotation.z += a
        }
      }
    }
    if (q === "mel") {
      ad(
        lateS(
          [
            [0, -0.48],
            [0.32, -0.47],
            [0.4, -0.3],
            [0.4, 0.12],
            [0.3, 0.28],
            [0.3, 0.34],
            [0, 0.34],
          ],
          28,
        ),
        0,
        ouro,
        ouroL,
        75,
      )
      ad(
        lateG(
          [
            [0.4, 0.28],
            [0.35, 0.36],
            [0.31, 0.42],
            [0, 0.45],
          ],
          26,
        ),
        0,
        rubro,
        rubroL,
        80,
      )
      ad(guardaGeo(new THREE.TorusGeometry(0.315, 0.022, 7, 30).rotateX(Math.PI / 2)), 0.35, ...tinge("#f8f0de", "#b7a893"), 80)
      ad(guardaGeo(new THREE.CylinderGeometry(0.412, 0.412, 0.24, 20, 1, true, -0.62, 1.24)), -0.12, pa, paL)
      const ab = (x: number, y: number, zz: number, e: number, a: number) => {
        const g = new THREE.Group()
        for (const [k, r1, m, l] of [
          [-0.07, 0.05, escuro, escuroL],
          [0, 0.065, ouro, ouroL],
          [0.07, 0.055, escuro, escuroL],
          [0.13, 0.032, ouro, ouroL],
        ] as const) {
          const b = ad(guardaGeo(new THREE.SphereGeometry(r1, 12, 9)), 0, m, l, 90)
          g.add(b)
          b.position.set(k, 0, 0)
        }
        for (const s of [-1, 1]) {
          const w = ad(guardaGeo(new THREE.SphereGeometry(0.1, 12, 8).scale(0.6, 0.08, 1)), 0, pa, paL, 90)
          g.add(w)
          w.position.set(0, 0.07, s * 0.08)
          w.rotation.x = -s * 0.5
        }
        g.position.set(x, y, zz)
        g.scale.setScalar(e)
        g.rotation.y = a
        return g
      }
      const casa3 = ad(caixaGeo(0.001, 0.001, 0.001), 0, pa, paL)
      casa3.add(ab(0.4, 0.62, 0.1, 1.1, 0.5), ab(-0.46, 0.5, 0.16, 0.85, 2.4))
    }
  }

  return { formaCarta }
}

export type FormaCarta = ReturnType<typeof preparaObjetosDaCarta>
