import * as THREE from "three"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { Molde } from "../../tipos"
import { limita } from "../../../util/conta"

export function preparaObjetosConfucio(cenario: Base & Pecas & Plantio & Ferramentas & Esculturas & Letreiros) {
  const { extruda, V3, tinge, guardaGeo, caixaGeo, rubro, rubroL, ouro, ouroL, loft, lateS } = cenario

  const formaConfucio = (i: number, ad: Molde) => {
    const jadeF = tinge("#8fcbb2", "#2f6d5e")
    const palhaF = tinge("#dcc48a", "#8a6a3a")
    const alvo2 = tinge("#fbf6ea", "#b7ada6")
    const bronze = tinge("#8fa08a", "#3f5348")
    if (i === 0) {
      ad(
        lateS(
          [
            [0, -0.6],
            [0.3, -0.6],
            [0.5, -0.3],
            [0.47, 0],
            [0.28, 0.22],
            [0.24, 0.32],
            [0, 0.32],
          ],
          32,
        ),
        0,
        ...tinge("#a5613f", "#4d2620"),
        70,
      )
      ad(
        lateS(
          [
            [0, 0.5],
            [0.2, 0.48],
            [0.3, 0.36],
            [0.35, 0.16],
            [0.31, 0.15],
            [0.26, 0.3],
            [0, 0.4],
          ],
          30,
        ),
        0,
        rubro,
        rubroL,
        70,
      )
      ad(guardaGeo(new THREE.TorusGeometry(0.285, 0.026, 8, 28).rotateX(Math.PI / 2)), 0.27, ouro, ouroL, 80)
      const h = ad(guardaGeo(new THREE.CylinderGeometry(0.022, 0.022, 0.95, 8)), 0, ouro, ouroL, 80)
      h.position.set(0.62, -0.1, 0.12)
      h.rotation.z = 0.2
      const c = ad(
        lateS(
          [
            [0, -0.1],
            [0.12, -0.08],
            [0.16, 0.05],
            [0.13, 0.05],
            [0, -0.05],
          ],
          18,
        ),
        0,
        ouro,
        ouroL,
        70,
      )
      c.position.set(0.72, -0.58, 0.12)
    }
    if (i === 1) {
      const cv2 = new THREE.CatmullRomCurve3(
        [
          [-0.3, -0.85],
          [-0.24, -0.2],
          [-0.12, 0.38],
          [0.12, 0.62],
          [0.38, 0.46],
          [0.48, 0.08],
          [0.48, -0.3],
        ].map(([x, y]) => new V3(x, y, 0)),
      )
      ad(guardaGeo(new THREE.TubeGeometry(cv2, 40, 0.022, 7)), 0, ...tinge("#a8a052", "#5a5a2a"), 90)
      const gr = guardaGeo(new THREE.SphereGeometry(0.075, 10, 8).scale(0.8, 1.25, 0.8))
      for (let k = 0; k < 40; k++) {
        const u = 0.5 + (0.5 * k) / 39
        const p = cv2.getPoint(u)
        const a = k * 2.4
        const r0 = 0.1 * Math.sin(Math.PI * limita(0.14 + (0.86 * k) / 39))
        const q = ad(gr, 0, ouro, ouroL, 90)
        q.position.set(p.x + Math.cos(a) * r0, p.y, p.z + Math.sin(a) * r0)
      }
      for (const [y, r1] of [
        [-0.45, 0.9],
        [-0.15, -0.95],
      ]) {
        const f = new THREE.Shape()
        f.moveTo(0, 0)
        f.quadraticCurveTo(0.09, 0.3, 0, 0.75)
        f.quadraticCurveTo(-0.09, 0.3, 0, 0)
        const q = ad(guardaGeo(extruda(f, 0.012)), 0, ...tinge("#a8a052", "#5a5a2a"))
        q.position.set(-0.26, y, 0)
        q.rotation.z = r1
      }
    }
    if (i === 2) {
      ad(
        guardaGeo(new THREE.CylinderGeometry(0.035, 0.035, 1.15, 10).rotateZ(Math.PI / 2)),
        0.68,
        ...tinge("#9db46a", "#4a6236"),
        60,
      )
      const q = guardaGeo(new THREE.BoxGeometry(0.72, 1.2, 0.02, 1, 14, 1))
      const a = q.attributes.position as THREE.BufferAttribute
      for (let k = 0; k < a.count; k++) {
        const y = a.getY(k)
        a.setZ(k, a.getZ(k) + 0.07 * Math.sin((y + 0.6) * 5.2))
      }
      q.computeVertexNormals()
      ad(q, 0.08, ...alvo2, 60)
      ad(guardaGeo(new THREE.CylinderGeometry(0.1, 0.1, 0.78, 16).rotateZ(Math.PI / 2)), -0.54, ...alvo2, 60)
      for (const x of [-0.52, 0.52]) {
        ad(guardaGeo(new THREE.SphereGeometry(0.06, 12, 9)), 0.68, rubro, rubroL, 90).position.x = x
      }
    }
    if (i === 3) {
      const f = new THREE.Shape()
      f.moveTo(-0.82, -0.36)
      f.lineTo(-0.06, 0.24)
      f.quadraticCurveTo(0, 0.28, 0.06, 0.24)
      f.lineTo(0.64, -0.24)
      f.lineTo(0.44, -0.54)
      f.quadraticCurveTo(0, -0.16, -0.62, -0.66)
      f.closePath()
      const h = new THREE.Path()
      h.absarc(0, 0.04, 0.06, 0, Math.PI * 2, true)
      f.holes.push(h)
      ad(guardaGeo(extruda(f, 0.14)), 0, ...jadeF, 40)
      ad(guardaGeo(new THREE.TorusGeometry(0.23, 0.022, 8, 26).scale(0.55, 1.35, 1)), 0.33, rubro, rubroL, 90)
      ad(guardaGeo(new THREE.CylinderGeometry(0.04, 0.04, 1.1, 10).rotateZ(Math.PI / 2)), 0.68, ouro, ouroL, 60)
    }
    if (i === 4) {
      ad(
        lateS(
          [
            [0, -0.16],
            [0.2, -0.14],
            [0.31, 0.06],
            [0.3, 0.3],
            [0.36, 0.5],
            [0.33, 0.5],
            [0.26, 0.3],
            [0.25, 0.08],
            [0, -0.04],
          ],
          34,
        ),
        0,
        ...bronze,
        70,
      )
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * Math.PI * 2 + 0.5
        const q = ad(
          loft(
            [
              [0, 0, 0.055],
              [0.05, -0.28, 0.045],
              [0.13, -0.58, 0.03],
              [0.15, -0.62, 0.008],
            ],
            8,
          ),
          -0.08,
          ...bronze,
          80,
        )
        q.position.set(Math.cos(a) * 0.15, -0.08, -Math.sin(a) * 0.15)
        q.rotation.y = a
      }
      for (const y of [0.02, 0.2]) {
        ad(guardaGeo(new THREE.TorusGeometry(0.312, 0.018, 7, 34).rotateX(Math.PI / 2)), y, ouro, ouroL, 90)
      }
      for (const s of [-1, 1]) {
        ad(guardaGeo(new THREE.CylinderGeometry(0.022, 0.022, 0.24, 8)), 0, ...bronze, 80).position.set(0.12, 0.6, s * 0.28)
        ad(guardaGeo(new THREE.SphereGeometry(0.052, 10, 8)), 0, ouro, ouroL, 90).position.set(0.12, 0.74, s * 0.28)
      }
      const al = ad(guardaGeo(new THREE.TorusGeometry(0.15, 0.03, 8, 20, Math.PI * 1.1)), 0, ...bronze, 80)
      al.position.set(-0.32, 0.14, 0)
      al.rotation.z = Math.PI / 2
    }
    if (i === 5) {
      const t = guardaGeo(new THREE.CylinderGeometry(0.095, 0.095, 1.35, 12).rotateX(Math.PI / 2))
      const [a, b] = tinge("#c99a63", "#5f382a")
      for (let k = 0; k < 6; k++) {
        const q = ad(t, 0, a, b, 60)
        q.position.set((k - 2.5) * 0.19, -0.1, 0.05 * Math.sin(k * 2.7))
        for (const z1 of [-0.42, 0.42]) {
          ad(guardaGeo(new THREE.TorusGeometry(0.11, 0.02, 6, 14)), 0, ouro, ouroL, 90).position.set((k - 2.5) * 0.19, -0.1, z1)
        }
      }
    }
    if (i === 6) {
      ad(
        lateS(
          [
            [0, 0.42],
            [0.1, 0.42],
            [0.3, 0.32],
            [0.36, 0.06],
            [0.4, -0.3],
            [0.52, -0.5],
            [0.5, -0.53],
            [0.42, -0.51],
            [0, -0.3],
          ],
          36,
        ),
        0,
        ouro,
        ouroL,
        65,
      )
      ad(guardaGeo(new THREE.TorusGeometry(0.1, 0.035, 8, 20)), 0.5, ouro, ouroL, 80)
      ad(guardaGeo(new THREE.SphereGeometry(0.1, 12, 10)), -0.52, rubro, rubroL, 90)
      ad(guardaGeo(new THREE.TorusGeometry(0.385, 0.022, 7, 36).rotateX(Math.PI / 2)), -0.16, rubro, rubroL, 90)
    }
    if (i === 7) {
      const o1 = ad(caixaGeo(1.14, 1, 0.045), -0.18, ...palhaF)
      for (const x of [-0.53, 0.53]) {
        ad(caixaGeo(0.13, 1.02, 0.06), -0.18, rubro, rubroL).position.x = x
      }
      for (let k = 0; k < 11; k++) {
        ad(caixaGeo(0.92, 0.026, 0.02), -0.6 + k * 0.085, ...tinge("#b99a5c", "#6b4f2a")).position.z = 0.026
      }
      o1.position.z = 0
      const eixoX = (r0: number, w: number) => guardaGeo(new THREE.CylinderGeometry(r0, r0, w, 26).rotateZ(Math.PI / 2))
      for (const [r0, w, m] of [
        [0.19, 1.12, palhaF],
        [0.13, 1.17, tinge("#b99a5c", "#6b4f2a")],
        [0.06, 1.21, palhaF],
      ] as [number, number, typeof palhaF][]) {
        ad(eixoX(r0, w), 0.42, ...m, 60).position.z = 0.12
      }
      for (const x of [-0.53, 0.53]) {
        const q = ad(eixoX(0.196, 0.13), 0.42, rubro, rubroL, 60)
        q.position.x = x * 0.97
        q.position.z = 0.12
      }
      for (const x of [-0.2, 0.2]) {
        const q = ad(guardaGeo(new THREE.TorusGeometry(0.198, 0.014, 7, 26).rotateY(Math.PI / 2)), 0.42, rubro, rubroL, 90)
        q.position.x = x
        q.position.z = 0.12
      }
    }
  }

  return { formaConfucio }
}

export type FormaConfucio = ReturnType<typeof preparaObjetosConfucio>
