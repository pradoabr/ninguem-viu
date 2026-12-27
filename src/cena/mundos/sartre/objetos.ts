import * as THREE from "three"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Pecas } from "../../base/pecas"
import type { Base } from "../../contexto"
import type { Molde } from "../../tipos"

export function preparaObjetosSartre(cenario: Base & Pecas & Ferramentas & Esculturas & Letreiros) {
  const { extruda, tinge, guardaGeo, escuro, escuroL, caixaGeo, rubro, rubroL, ouro, ouroL, lateG } = cenario

  const formaSartre = (i: number, ad: Molde) => {
    const claro = () => tinge("#f6efd9", "#a8ab90")
    if (i === 0) {
      const [a, b] = claro()
      const s = new THREE.Shape()
      s.moveTo(-0.5, -0.17)
      s.lineTo(0.32, -0.17)
      s.lineTo(0.56, 0)
      s.lineTo(0.32, 0.17)
      s.lineTo(-0.5, 0.17)
      s.closePath()
      const q = guardaGeo(extruda(s, 0.07))
      ad(guardaGeo(new THREE.CylinderGeometry(0.045, 0.045, 1.5, 8)), -0.12, escuro, escuroL, 60)
      ad(q, 0.36, a, b).position.z = 0.07
      const w = ad(q, -0.05, a, b)
      w.position.z = 0.07
      w.rotation.y = Math.PI
      w.position.z = -0.07
    }
    if (i === 1) {
      const s = new THREE.Shape()
      s.moveTo(-0.1, -0.1)
      s.lineTo(-0.13, 0.55)
      s.quadraticCurveTo(-0.08, 0.82, 0.03, 0.92)
      s.quadraticCurveTo(0.14, 0.7, 0.13, 0.4)
      s.lineTo(0.1, -0.1)
      s.closePath()
      const [a, b] = tinge("#d5dbd2", "#5e7072")
      ad(guardaGeo(extruda(s, 0.05)), 0, a, b)
      ad(caixaGeo(0.24, 0.62, 0.16), -0.4, rubro, rubroL)
      ad(caixaGeo(0.28, 0.07, 0.2), -0.12)
      ad(caixaGeo(0.28, 0.07, 0.2), -0.68)
    }
    if (i === 2) {
      ad(
        lateG(
          [
            [0, 0],
            [0.56, 0.01],
            [0.62, 0.08],
            [0.56, 0.07],
            [0, 0.04],
          ],
          30,
        ),
        -0.3,
        ouro,
        ouroL,
        60,
      )
      const [a, b] = claro()
      for (const [x, zz, e] of [
        [-0.2, 0.08, 1],
        [0.2, -0.05, 1.15],
      ]) {
        const q = ad(
          lateG(
            [
              [0.09, 0],
              [0.025, 0.03],
              [0.025, 0.2],
              [0.13, 0.3],
              [0.12, 0.52],
              [0.1, 0.52],
              [0, 0.32],
            ],
            16,
          ),
          -0.24,
          a,
          b,
          60,
        )
        q.position.set(x, -0.24, zz)
        q.scale.setScalar(e)
      }
      ad(
        lateG(
          [
            [0, 0],
            [0.13, 0],
            [0.14, 0.36],
            [0.05, 0.5],
            [0.05, 0.68],
            [0, 0.68],
          ],
          16,
        ),
        -0.24,
        rubro,
        rubroL,
        60,
      ).position.set(0.02, -0.24, -0.26)
    }
    if (i === 3) {
      const s = new THREE.Shape()
      s.absellipse(0, 0, 0.42, 0.62, 0, Math.PI * 2)
      const h = new THREE.Path()
      h.absarc(0, 0.14, 0.15, -0.95, Math.PI + 0.95, false)
      h.lineTo(-0.14, -0.34)
      h.lineTo(0.14, -0.34)
      h.closePath()
      s.holes.push(h)
      ad(guardaGeo(extruda(s, 0.12)), 0)
      for (const y of [0.48, -0.48]) {
        for (const zz of [0.07, -0.07]) {
          ad(guardaGeo(new THREE.SphereGeometry(0.045, 8, 6)), y, rubro, rubroL, 90).position.z = zz
        }
      }
    }
    if (i === 4) {
      ad(guardaGeo(new THREE.CylinderGeometry(0.52, 0.52, 0.14, 34).rotateX(Math.PI / 2)), 0, ouro, ouroL, 60)
      const [a, b] = claro()
      for (const s of [1, -1]) {
        ad(guardaGeo(new THREE.CylinderGeometry(0.44, 0.44, 0.02, 34).rotateX(Math.PI / 2)), 0, a, b, 60).position.z = s * 0.075
        for (const [r1, m, l] of [
          [0.7, rubro, rubroL],
          [0.7 + Math.PI, escuro, escuroL],
        ] as const) {
          const q = ad(guardaGeo(new THREE.ConeGeometry(0.07, 0.36, 4)), 0, m, l)
          q.rotation.z = r1
          q.position.set(-Math.sin(r1) * 0.18, Math.cos(r1) * 0.18, s * 0.1)
          q.scale.z = 0.3
        }
      }
      ad(guardaGeo(new THREE.TorusGeometry(0.1, 0.028, 8, 20)), 0.62, ouro, ouroL, 70)
    }
    if (i === 5) {
      ad(guardaGeo(new THREE.SphereGeometry(0.42, 24, 18).scale(1, 1.18, 1)), 0.22, rubro, rubroL, 90)
      ad(guardaGeo(new THREE.ConeGeometry(0.07, 0.1, 8)), -0.31, rubro, rubroL, 60)
      ad(guardaGeo(new THREE.CylinderGeometry(0.01, 0.01, 0.95, 5)), -0.8, escuro, escuroL, 90)
    }
    if (i === 6) {
      ad(guardaGeo(new THREE.TorusGeometry(0.42, 0.06, 10, 44).scale(0.86, 1.15, 1)), 0.16, ouro, ouroL, 70)
      const [a, b] = tinge("#e3f0ea", "#7fa7a4")
      ad(guardaGeo(new THREE.CylinderGeometry(0.4, 0.4, 0.03, 40).rotateX(Math.PI / 2).scale(0.86, 1.15, 1)), 0.16, a, b, 60)
      ad(guardaGeo(new THREE.CylinderGeometry(0.05, 0.075, 0.5, 10)), -0.56, ouro, ouroL, 60)
      for (const s of [1, -1]) {
        for (const [x, y] of [
          [-0.1, 0.22],
          [0.08, 0.1],
        ]) {
          const q = ad(caixaGeo(0.03, 0.36, 0.01), y, ...claro())
          q.position.set(x, y, s * 0.025)
          q.rotation.z = -0.6
        }
      }
    }
    if (i === 7) {
      ad(guardaGeo(new THREE.CylinderGeometry(0.12, 0.12, 0.95, 6)), 0.12, rubro, rubroL)
      const w = tinge("#ecd2a6", "#a9764c")
      ad(guardaGeo(new THREE.CylinderGeometry(0.12, 0.03, 0.26, 6)), -0.485, w[0], w[1])
      ad(guardaGeo(new THREE.ConeGeometry(0.03, 0.09, 6).rotateX(Math.PI)), -0.655, escuro, escuroL)
      ad(guardaGeo(new THREE.CylinderGeometry(0.13, 0.13, 0.1, 12)), 0.64, ouro, ouroL, 60)
      ad(guardaGeo(new THREE.CylinderGeometry(0.115, 0.12, 0.13, 12)), 0.75, ...tinge("#f0b3a6", "#a5525a"), 60)
    }
  }

  return { formaSartre }
}

export type FormaSartre = ReturnType<typeof preparaObjetosSartre>
