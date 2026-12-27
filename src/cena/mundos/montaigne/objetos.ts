import * as THREE from "three"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gatos } from "../../base/gatos"
import type { Letreiros } from "../../base/letreiros"
import type { Pecas } from "../../base/pecas"
import type { Tempo } from "../../base/tempo"
import type { Base } from "../../contexto"
import type { Molde } from "../../tipos"

export function preparaObjetosMontaigne(cenario: Base & Pecas & Ferramentas & Esculturas & Letreiros & Gatos & Tempo) {
  const { extruda, escuro, escuroL, caixaGeo, guardaGeo, tinge, ouro, ouroL, rubro, rubroL, loft, lateS, gatoG, formaVento } =
    cenario

  const formaMontaigne = (i: number, ad: Molde) => {
    if (i === 0) {
      const G1 = gatoG()
      for (const [q, m, l] of [
        [G1.corpo, ouro, ouroL],
        [G1.cab, ouro, ouroL],
        [G1.olhos, escuro, escuroL],
        [G1.rabo, ouro, ouroL],
      ] as const) {
        const o = ad(q, 0, m, l, 80)
        const c = q === G1.corpo || q === G1.rabo
        o.position.set(c ? (q === G1.rabo ? -0.36 : 0) : 0.1, c ? (q === G1.rabo ? -0.4 : -0.46) : 0.46, 0)
      }
    }
    if (i === 1) {
      ad(caixaGeo(0.62, 0.1, 0.56), 0, rubro, rubroL)
      ad(caixaGeo(0.62, 0.95, 0.1), 0.5, rubro, rubroL).position.z = -0.24
      for (const x of [-0.27, 0.27]) {
        for (const zz of [-0.23, 0.23]) {
          ad(guardaGeo(new THREE.CylinderGeometry(0.03, 0.03, 0.62, 7)), -0.33, ouro, ouroL, 80).position.set(x, -0.33, zz)
        }
        ad(caixaGeo(0.08, 0.07, 0.5), 0.24).position.x = x * 1.12
        ad(guardaGeo(new THREE.SphereGeometry(0.07, 12, 9)), 1.04, ouro, ouroL, 90).position.set(x, 1.04, -0.24)
      }
      ad(guardaGeo(new THREE.ConeGeometry(0.1, 0.22, 12)), 1.08, ouro, ouroL, 60).position.z = -0.24
    }
    if (i === 2) {
      for (const x of [-0.42, 0, 0.42]) {
        ad(caixaGeo(0.07, 1.05, 0.1), 0).position.x = x
      }
      for (const y of [-0.5, 0.02, 0.5]) {
        ad(caixaGeo(0.9, 0.07, 0.1), y)
      }
      for (const s of [-1, 1]) {
        const q = ad(caixaGeo(0.42, 1, 0.04), 0, rubro, rubroL)
        q.position.set(s * 0.63, 0, 0.16)
        q.rotation.y = s * 0.7
      }
    }
    if (i === 3) {
      ad(
        lateS(
          [
            [0, -0.5],
            [0.22, -0.5],
            [0.42, -0.2],
            [0.4, 0.12],
            [0.2, 0.34],
            [0.22, 0.42],
            [0, 0.42],
          ],
          26,
        ),
        0,
        rubro,
        rubroL,
        70,
      )
      ad(guardaGeo(new THREE.CylinderGeometry(0.25, 0.23, 0.1, 22)), 0.46, ouro, ouroL, 60)
      for (const s of [-1, 1]) {
        ad(guardaGeo(new THREE.TorusGeometry(0.15, 0.03, 8, 20)), 0.18, ouro, ouroL, 80).position.x = s * 0.42
      }
      ad(guardaGeo(new THREE.CylinderGeometry(0.13, 0.13, 0.05, 18).rotateX(Math.PI / 2)), -0.1, ouro, ouroL, 60).position.z =
        0.41
    }
    if (i === 4) {
      const q = ad(
        lateS(
          [
            [0.05, -0.75],
            [0.05, -0.1],
            [0.08, 0.2],
            [0.18, 0.45],
            [0.42, 0.66],
            [0.4, 0.66],
            [0.15, 0.44],
          ],
          28,
        ),
        0,
        ouro,
        ouroL,
        70,
      )
      q.rotation.z = -0.95
      const t = ad(guardaGeo(new THREE.TorusGeometry(0.17, 0.035, 8, 26).scale(0.7, 1.5, 1)), 0, ouro, ouroL, 80)
      t.rotation.z = -0.95
      t.position.set(-0.16, -0.18, 0)
      const f = ad(caixaGeo(0.42, 0.5, 0.02), -0.34, rubro, rubroL)
      f.position.x = 0.02
    }
    if (i === 5) {
      ad(guardaGeo(new THREE.CylinderGeometry(0.03, 0.04, 1.2, 8)), -0.35, escuro, escuroL, 80)
      const s = new THREE.Shape()
      s.moveTo(-0.6, -0.03)
      s.lineTo(0.45, -0.03)
      s.lineTo(0.45, -0.14)
      s.lineTo(0.72, 0)
      s.lineTo(0.45, 0.14)
      s.lineTo(0.45, 0.03)
      s.lineTo(-0.6, 0.03)
      s.closePath()
      ad(guardaGeo(extruda(s, 0.05)), 0.05)
      const q = ad(formaVento(0), 0.1, rubro, rubroL)
      q.scale.setScalar(0.62)
    }
    if (i === 6) {
      ad(
        lateS(
          [
            [0, -0.1],
            [0.62, -0.12],
            [0.68, -0.06],
            [0.6, -0.05],
            [0.3, -0.03],
            [0.29, 0.16],
            [0.24, 0.32],
            [0, 0.34],
          ],
          30,
        ),
        0,
        rubro,
        rubroL,
        70,
      )
      ad(guardaGeo(new THREE.CylinderGeometry(0.302, 0.305, 0.09, 26, 1, true)), 0.03, ouro, ouroL, 80)
      const p = ad(
        loft(
          [
            [0.2, 0, 0.03],
            [0.36, 0.26, 0.09, 0.03],
            [0.28, 0.54, 0.1, 0.03],
            [0.06, 0.66, 0.05, 0.02],
            [-0.06, 0.62, 0.01],
          ],
          8,
        ),
        0.02,
        ...tinge("#f4ead2", "#a8a08a"),
        80,
      )
      p.position.z = 0.16
    }
    if (i === 7) {
      ad(guardaGeo(new THREE.TorusGeometry(0.24, 0.055, 10, 34)), 0.46, ouro, ouroL, 80)
      ad(guardaGeo(new THREE.CylinderGeometry(0.05, 0.05, 0.95, 12)), -0.24, ouro, ouroL, 80)
      ad(guardaGeo(new THREE.SphereGeometry(0.085, 14, 10)), 0.2, ouro, ouroL, 90)
      for (const [y, w] of [
        [-0.62, 0.3],
        [-0.44, 0.22],
      ]) {
        ad(caixaGeo(w, 0.1, 0.07), y).position.x = w / 2
      }
    }
  }

  return { formaMontaigne }
}

export type FormaMontaigne = ReturnType<typeof preparaObjetosMontaigne>
