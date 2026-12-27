import * as THREE from "three"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Pecas } from "../../base/pecas"
import type { Base } from "../../contexto"
import { mix } from "../../../util/conta"

export function preparaObjetosPlatao(cenario: Base & Pecas & Ferramentas & Esculturas) {
  const { extruda, guardaGeo, caixaGeo, escuro, escuroL, tinge, loft, rubro, ouro, rubroL, ouroL, mascaraG, buracoG, liraG } =
    cenario

  const formaPlatao = (
    i: number,
    ad: (x: THREE.BufferGeometry, y?: number, m?: THREE.ShaderMaterial, t?: THREE.ShaderMaterial, ang?: number) => THREE.Mesh,
  ) => {
    if (i === 0) {
      ad(guardaGeo(new THREE.CylinderGeometry(0.62, 0.62, 0.06, 40).rotateX(Math.PI / 2)), 0)
      const cr = new THREE.Shape()
      cr.moveTo(-0.36, -0.3)
      cr.lineTo(0.36, -0.3)
      cr.quadraticCurveTo(0.41, -0.3, 0.41, -0.25)
      cr.lineTo(0.39, 0.13)
      cr.quadraticCurveTo(0, 0.17, -0.39, 0.13)
      cr.lineTo(-0.41, -0.25)
      cr.quadraticCurveTo(-0.41, -0.3, -0.36, -0.3)
      const cg = guardaGeo(extruda(cr, 0.03))
      const nt = caixaGeo(0.5, 0.34, 0.02)
      for (const s of [1, -1]) {
        ad(cg, 0, escuro, escuroL).position.z = s * 0.05
        const a = ad(nt, 0.17, escuro, escuroL)
        const b = ad(nt, 0.13, escuro, escuroL)
        a.position.set(0.08, 0.17, s * 0.045)
        a.rotation.z = -0.13
        b.position.set(-0.1, 0.13, s * 0.045)
        b.rotation.z = 0.16
        const ab = ad(
          loft(
            [
              [-0.39, 0.06, 0.012],
              [-0.2, -0.06, 0.012],
              [0, -0.1, 0.012],
              [0.2, -0.06, 0.012],
              [0.39, 0.06, 0.012],
            ],
            6,
          ),
          0,
        )
        ab.position.z = s * 0.07
        ad(guardaGeo(new THREE.SphereGeometry(0.04, 12, 8)), -0.1).position.z = s * 0.075
      }
    }
    if (i === 1) {
      for (let k = 0; k < 4; k++) {
        const e = ad(
          guardaGeo(new THREE.TorusGeometry(0.17, 0.045, 10, 26, k === 3 ? 4.6 : Math.PI * 2)),
          0.5 - k * 0.29 - (k === 3 ? 0.1 : 0),
          k === 3 ? rubro : ouro,
          k === 3 ? rubroL : ouroL,
          60,
        )
        e.rotation.y = k % 2 ? Math.PI / 2 : 0.2
        e.scale.y = 1.25
      }
    }
    if (i === 2) {
      ad(guardaGeo(new THREE.TorusGeometry(0.4, 0.075, 14, 60)), 0, ouro, ouroL, 60)
      ad(guardaGeo(new THREE.CylinderGeometry(0.17, 0.11, 0.12, 8)), 0.48)
      ad(guardaGeo(new THREE.OctahedronGeometry(0.17)), 0.6, rubro, rubroL)
    }
    if (i === 3) {
      const m = ad(mascaraG[0], 0, ouro, ouroL, 50)
      m.scale.setScalar(0.5)
      m.add(...buracoG[0].map((q) => new THREE.Mesh(q, escuro)))
    }
    if (i === 4) {
      const X = 1.12
      const Y = 2.0
      const s = 1.05
      const q = (l: number[][]) => l.map(([x, y, a, b = a]) => [(x - X) * s, (y - Y) * s, a * s, b * s])
      const [cr1, cr2] = tinge("#f4e6cd", "#a98a78")
      ad(
        loft(
          q([
            [0.62, 1.5, 0.02],
            [0.66, 1.53, 0.27, 0.15],
            [0.76, 1.68, 0.25, 0.15],
            [0.92, 1.88, 0.2, 0.12],
            [1.06, 2.1, 0.16, 0.1],
            [1.15, 2.28, 0.13, 0.095],
            [1.2, 2.36, 0.06],
          ]),
          16,
        ),
        0,
        cr1,
        cr2,
        60,
      )
      ad(
        loft(
          q([
            [1.03, 2.33, 0.05],
            [1.08, 2.31, 0.13, 0.1],
            [1.22, 2.24, 0.15, 0.115],
            [1.4, 2.11, 0.115, 0.085],
            [1.58, 1.97, 0.085, 0.066],
            [1.68, 1.9, 0.085, 0.07],
            [1.74, 1.86, 0.03],
          ]),
          14,
        ),
        0,
        cr1,
        cr2,
        60,
      )
      for (const l of [-1, 1]) {
        const o = ad(
          loft(
            q([
              [1.08, 2.38, 0.05, 0.03],
              [1.09, 2.48, 0.045, 0.025],
              [1.13, 2.58, 0.008],
            ]),
            8,
          ),
          0,
          cr1,
          cr2,
          60,
        )
        o.position.z = l * 0.06
        ad(guardaGeo(new THREE.SphereGeometry(0.026, 10, 8)), (2.25 - Y) * s, escuro, escuroL, 90).position.set(
          (1.27 - X) * s,
          (2.25 - Y) * s,
          l * 0.105,
        )
      }
      for (let k = 0; k < 7; k++) {
        const u = k / 6
        ad(
          loft(
            q([
              [mix(1.05, 0.62, u), mix(2.44, 1.82, u), 0.07, 0.03],
              [mix(0.93, 0.5, u), mix(2.34, 1.7, u), 0.05, 0.025],
              [mix(0.88, 0.44, u), mix(2.2, 1.55, u), 0.008],
            ]),
            8,
          ),
          0,
          escuro,
          escuroL,
          60,
        )
      }
      const anel = (x: number, y: number, a: number, b: number, g: number) => {
        const e = ad(guardaGeo(new THREE.TorusGeometry(1, 0.13, 8, 30).rotateY(Math.PI / 2)), 0, rubro, rubroL, 60)
        e.position.set((x - X) * s, (y - Y) * s, 0)
        e.scale.set(0.2, a * s, b * s)
        e.rotation.z = g
      }
      anel(1.5, 2.03, 0.118, 0.092, -0.66)
      anel(1.17, 2.27, 0.158, 0.122, -0.5)
      for (const l of [-1, 1]) {
        const z0 = l * 0.105
        const arg = ad(guardaGeo(new THREE.TorusGeometry(0.045, 0.014, 8, 20)), 0, ouro, ouroL, 70)
        arg.position.set((1.5 - X) * s, (1.93 - Y) * s, z0)
        ad(
          loft(
            q([
              [1.13, 2.2, 0.018, 0.01],
              [1.3, 2.05, 0.018, 0.01],
              [1.48, 1.94, 0.018, 0.01],
            ]),
            6,
          ),
          0,
          rubro,
          rubroL,
          80,
        ).position.z = z0
        ad(
          loft(
            q([
              [1.5, 1.92, 0.02, 0.012],
              [1.38, 1.74, 0.02, 0.012],
              [1.16, 1.62, 0.02, 0.012],
              [0.88, 1.62, 0.02, 0.012],
              [0.55, 1.74, 0.02, 0.012],
              [0.3, 1.94, 0.02, 0.012],
            ]),
            6,
            (u) => l * (0.1 + 0.09 * Math.sin(u * Math.PI)),
          ),
          0,
          rubro,
          rubroL,
          80,
        )
      }
    }
    if (i === 5) {
      const m = ad(liraG(true)[0], -0.55, rubro, rubroL, 50)
      m.scale.setScalar(0.52)
    }
    if (i === 6) {
      const [fo, foL] = tinge("#a9b878", "#3d5a3c")
      const fs = new THREE.Shape()
      fs.moveTo(0, 0)
      fs.quadraticCurveTo(0.14, 0.11, 0.46, 0)
      fs.quadraticCurveTo(0.14, -0.11, 0, 0)
      const fg = guardaGeo(extruda(fs, 0.012))
      ad(
        loft(
          [
            [-0.35, -0.5, 0.03],
            [-0.12, -0.2, 0.026],
            [0.06, 0.15, 0.02],
            [0.3, 0.55, 0.01],
          ],
          8,
        ),
        0,
        ouro,
        ouroL,
        60,
      )
      for (let k = 0; k < 14; k++) {
        const u = k / 13
        const f = ad(fg, mix(-0.38, 0.52, u), fo, foL)
        f.position.x = mix(-0.27, 0.28, u)
        f.rotation.set(k * 0.5, 0, 1.05 + (k % 2 ? 0.95 : -0.95) * (1 - u * 0.5))
      }
      for (const [x, y] of [
        [-0.02, -0.18],
        [0.16, 0.08],
        [0.06, 0.3],
      ]) {
        ad(guardaGeo(new THREE.SphereGeometry(0.075, 12, 10).scale(0.8, 1.15, 0.8)), y, rubro, rubroL, 90).position.x = x
      }
    }
    if (i === 7) {
      ad(guardaGeo(new THREE.IcosahedronGeometry(0.34, 3)), 0, ouro, ouroL, 80)
      const ra = guardaGeo(new THREE.ConeGeometry(0.055, 0.34, 6))
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2
        const q = ad(ra, Math.cos(a) * 0.62)
        q.position.x = -Math.sin(a) * 0.62
        q.rotation.z = a
        q.scale.y = k % 2 ? 0.7 : 1.15
      }
    }
  }

  return { formaPlatao }
}

export type FormaPlatao = ReturnType<typeof preparaObjetosPlatao>
