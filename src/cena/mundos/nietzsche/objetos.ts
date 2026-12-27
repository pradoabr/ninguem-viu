import * as THREE from "three"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Pecas } from "../../base/pecas"
import type { Base } from "../../contexto"
import type { Molde } from "../../tipos"

export function preparaObjetosNietzsche(cenario: Base & Pecas & Ferramentas & Esculturas & Letreiros) {
  const { extruda, guardaGeo, caixaGeo, escuro, escuroL, tinge, rubro, rubroL, ouro, ouroL, lateG, escrito } = cenario

  const formaNietzsche = (i: number, ad: Molde) => {
    if (i === 0) {
      const s = new THREE.Shape()
      s.moveTo(-0.36, -0.55)
      s.lineTo(-0.36, 0.2)
      s.absarc(0, 0.2, 0.36, Math.PI, 0, true)
      s.lineTo(0.36, -0.55)
      s.closePath()
      ad(guardaGeo(extruda(s, 0.16)), 0)
      for (const z0 of [0.1, -0.1]) {
        for (let k = 0; k < 4; k++) {
          ad(caixaGeo(k === 3 ? 0.26 : 0.46, 0.035, 0.02), 0.2 - k * 0.16, escuro, escuroL).position.z = z0
        }
      }
    }
    if (i === 1) {
      const c = ad(caixaGeo(0.62, 0.32, 0.32), 0.42, rubro, rubroL)
      c.position.x = 0
      for (const s of [-1, 1]) {
        ad(guardaGeo(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 16).rotateZ(Math.PI / 2)), 0.42, rubro, rubroL, 40).position.x =
          s * 0.34
      }
      ad(guardaGeo(new THREE.CylinderGeometry(0.045, 0.06, 1.15, 10)), -0.2)
    }
    if (i === 2) {
      ad(
        lateG(
          [
            [0, -0.5],
            [0.42, -0.46],
            [0.55, -0.12],
            [0.44, 0.24],
            [0.17, 0.4],
            [0.28, 0.55],
            [0, 0.56],
          ],
          20,
        ),
        0,
        rubro,
        rubroL,
        60,
      )
      ad(guardaGeo(new THREE.TorusGeometry(0.19, 0.04, 8, 22).rotateX(Math.PI / 2)), 0.4, ouro, ouroL, 70)
      for (const [x, y] of [
        [-0.2, -0.1],
        [0.16, -0.24],
      ]) {
        ad(caixaGeo(0.2, 0.2, 0.05), y).position.set(x, y, 0.5)
      }
    }
    if (i === 3) {
      const s = new THREE.Shape()
      s.moveTo(-0.5, 0.52)
      s.quadraticCurveTo(0, 0.64, 0.5, 0.52)
      s.lineTo(0.52, 0)
      s.absarc(0, 0, 0.52, 0, Math.PI, true)
      s.closePath()
      const base = ad(guardaGeo(extruda(s, 0.12)), 0)
      for (const z0 of [0.07, -0.07]) {
        for (const r1 of [0.45, 0.36]) {
          const a = ad(guardaGeo(new THREE.TorusGeometry(r1, 0.014, 6, 30, Math.PI).rotateZ(Math.PI)), -0.02, rubro, rubroL)
          a.position.z = z0
        }
      }
      for (const v of [0, 1]) {
        for (const [w, y] of [
          ["tu", 0.27],
          ["deves", 0.03],
        ] as const) {
          const f = escrito(w, 0.3, "#4a1420")
          f.position.set(0, y, v ? -0.085 : 0.085)
          f.rotation.y = v * Math.PI
          base.add(f)
        }
      }
    }
    if (i === 4) {
      ad(
        lateG(
          [
            [0, -0.62],
            [0.04, -0.56],
            [0.1, -0.36],
            [0.44, 0],
            [0.5, 0.18],
            [0.4, 0.34],
            [0.1, 0.42],
            [0.06, 0.46],
            [0.055, 0.68],
            [0, 0.69],
          ],
          26,
        ),
        0,
        rubro,
        rubroL,
        60,
      )
      for (const [y, r1] of [
        [0.06, 0.475],
        [0.24, 0.475],
      ]) {
        ad(guardaGeo(new THREE.TorusGeometry(r1, 0.035, 8, 34).rotateX(Math.PI / 2)), y, ouro, ouroL, 70)
      }
    }
    if (i === 5) {
      const [v1, v2] = tinge("#a9c48f", "#3f6650")
      ad(
        lateG(
          [
            [0, -0.5],
            [0.34, -0.48],
            [0.4, -0.3],
            [0.36, 0.02],
            [0.14, 0.22],
            [0.12, 0.42],
            [0.17, 0.46],
            [0, 0.47],
          ],
          22,
        ),
        0,
        v1,
        v2,
        60,
      )
      ad(guardaGeo(new THREE.CylinderGeometry(0.1, 0.085, 0.2, 12)), 0.54, rubro, rubroL, 50)
      for (const z0 of [0.38, -0.38]) {
        ad(caixaGeo(0.3, 0.26, 0.03), -0.2).position.z = z0
      }
    }
    if (i === 6) {
      const v = lateG(
        [
          [0.04, 0],
          [0.1, 0.08],
          [0.34, 0.34],
          [0.36, 0.52],
        ],
        20,
      )
      const [v1, v2] = tinge("#d9cfe6", "#6d5c92")
      for (const s of [-1, 1]) {
        ad(v, 0, v1, v2, 60).scale.y = s
        ad(guardaGeo(new THREE.CylinderGeometry(0.46, 0.46, 0.09, 20)), s * 0.57, rubro, rubroL, 60)
      }
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * Math.PI * 2
        const q = ad(guardaGeo(new THREE.CylinderGeometry(0.03, 0.03, 1.1, 6)), 0, rubro, rubroL, 60)
        q.position.set(Math.cos(a) * 0.41, 0, Math.sin(a) * 0.41)
      }
      ad(guardaGeo(new THREE.ConeGeometry(0.32, 0.28, 18)), -0.38, ouro, ouroL, 60)
    }
    if (i === 7) {
      for (let k = 0; k < 4; k++) {
        const q = ad(guardaGeo(new THREE.OctahedronGeometry(0.4)), 0, ouro, ouroL)
        q.rotation.z = (k * Math.PI) / 4
        q.scale.set(k % 2 ? 0.26 : 0.36, k % 2 ? 1.05 : 1.85, 0.36)
      }
    }
  }

  return { formaNietzsche }
}

export type FormaNietzsche = ReturnType<typeof preparaObjetosNietzsche>
