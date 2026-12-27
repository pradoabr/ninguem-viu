import * as THREE from "three"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { Molde } from "../../tipos"
import { limita } from "../../../util/conta"

export function preparaObjetosMaquiavel(cenario: Base & Pecas & Plantio & Ferramentas & Esculturas & Letreiros) {
  const { extruda, V3, tinge, guardaGeo, caixaGeo, escuro, escuroL, rubro, rubroL, loft, ouro, ouroL, lateS } = cenario

  const formaMaquiavel = (i: number, ad: Molde) => {
    const mad = tinge("#9a6a48", "#462a22")
    const bege = tinge("#fbf0d6", "#b59a6e")
    const azul2 = tinge("#4f7fa8", "#1f3f66")
    if (i === 0) {
      ad(
        lateS(
          [
            [0, 0.46],
            [0.13, 0.45],
            [0.3, 0.36],
            [0.26, 0.1],
            [0.3, -0.3],
            [0.44, -0.68],
            [0.42, -0.7],
            [0, -0.55],
          ],
          34,
        ),
        0,
        rubro,
        rubroL,
        70,
      )
      for (const s of [-1, 1]) {
        const m = ad(
          loft(
            [
              [0, 0, 0.1],
              [0.12, -0.24, 0.12],
              [0.18, -0.54, 0.15],
              [0.19, -0.6, 0.02],
            ],
            12,
          ),
          0.32,
          rubro,
          rubroL,
          80,
        )
        m.position.x = s * 0.24
        m.rotation.y = s > 0 ? 0 : Math.PI
        const p = ad(guardaGeo(new THREE.TorusGeometry(0.135, 0.03, 8, 22).rotateX(Math.PI / 2)), -0.24, ouro, ouroL, 90)
        p.position.x = s * 0.42
      }
      ad(guardaGeo(new THREE.TorusGeometry(0.13, 0.045, 9, 26).rotateX(Math.PI / 2)), 0.45, ouro, ouroL, 90)
      ad(caixaGeo(0.05, 0.92, 0.02), -0.08, ouro, ouroL).position.z = 0.31
      ad(
        lateS(
          [
            [0, 0.12],
            [0.2, 0.11],
            [0.25, 0.02],
            [0.2, -0.03],
            [0, -0.02],
          ],
          26,
        ),
        0.68,
        escuro,
        escuroL,
        80,
      )
    }
    if (i === 1) {
      ad(caixaGeo(0.98, 1.1, 0.05), -0.06, ...azul2)
      for (const [x, y, w, h] of [
        [0, 0.46, 0.98, 0.08],
        [0, -0.58, 0.98, 0.08],
        [-0.45, -0.06, 0.08, 1.1],
        [0.45, -0.06, 0.08, 1.1],
      ]) {
        ad(caixaGeo(w, h, 0.062), y, ouro, ouroL).position.x = x
      }
      ad(guardaGeo(new THREE.CylinderGeometry(0.04, 0.04, 1.24, 12).rotateZ(Math.PI / 2)), 0.55, ...mad, 60)
      for (const x of [-0.62, 0.62]) {
        ad(guardaGeo(new THREE.SphereGeometry(0.065, 12, 9)), 0.55, ouro, ouroL, 90).position.x = x
      }
      const f = new THREE.Shape()
      f.moveTo(0, 0.36)
      f.quadraticCurveTo(0.13, 0.16, 0.05, 0)
      f.quadraticCurveTo(0.19, 0.22, 0.29, 0.1)
      f.quadraticCurveTo(0.25, -0.05, 0.08, -0.08)
      f.quadraticCurveTo(0.05, -0.26, 0, -0.34)
      f.quadraticCurveTo(-0.05, -0.26, -0.08, -0.08)
      f.quadraticCurveTo(-0.25, -0.05, -0.29, 0.1)
      f.quadraticCurveTo(-0.19, 0.22, -0.05, 0)
      f.quadraticCurveTo(-0.13, 0.16, 0, 0.36)
      ad(guardaGeo(extruda(f, 0.03)), -0.06, rubro, rubroL).position.z = 0.04
      const cs = [[rubro, rubroL], [ouro, ouroL], bege] as const
      for (let k = 0; k < 15; k++) {
        const c = new THREE.CatmullRomCurve3(
          [
            [0, 0, 0],
            [0.03, -0.06, -0.08],
            [0.05 - (k % 3) * 0.05, -0.2, -0.1],
            [0.02, -0.3 - (k % 4) * 0.04, -0.06],
          ].map(([x, y, q]) => new V3(x, y, q)),
        )
        const q = ad(guardaGeo(new THREE.TubeGeometry(c, 10, 0.011, 5)), 0, ...cs[k % 3], 90)
        q.position.set(-0.34 + ((k * 0.37) % 0.7), 0.3 - ((k * 0.23) % 0.62), -0.03)
      }
      for (let k = 0; k < 13; k++) {
        ad(guardaGeo(new THREE.CylinderGeometry(0.013, 0.02, 0.15, 5)), -0.68, ouro, ouroL, 90).position.x = (k - 6) * 0.076
      }
    }
    if (i === 2) {
      const pe2 = tinge("#e08142", "#7a3218")
      const cl2 = tinge("#fbf0de", "#bda48a")
      const p = (
        q: THREE.BufferGeometry,
        x: number,
        y: number,
        zz: number,
        c: readonly [THREE.ShaderMaterial, THREE.ShaderMaterial],
        a = 85,
      ) => {
        const o = ad(q, y, c[0], c[1], a)
        o.position.set(x, y, zz)
        return o
      }
      p(
        lateS(
          [
            [0, -0.62],
            [0.27, -0.6],
            [0.33, -0.42],
            [0.25, -0.1],
            [0.15, 0.16],
            [0, 0.22],
          ],
          28,
        ),
        0,
        0,
        0,
        pe2,
      )
      p(guardaGeo(new THREE.SphereGeometry(0.15, 18, 14).scale(0.9, 1.75, 0.6)), 0, -0.2, 0.17, cl2)
      p(guardaGeo(new THREE.SphereGeometry(0.22, 24, 18).scale(1.12, 0.92, 1)), 0, 0.3, 0.05, pe2)
      p(guardaGeo(new THREE.ConeGeometry(0.115, 0.32, 18).rotateX(Math.PI / 2)), 0, 0.25, 0.31, pe2)
      p(guardaGeo(new THREE.SphereGeometry(0.1, 14, 10).scale(1.3, 0.55, 1.1)), 0, 0.2, 0.2, cl2)
      p(guardaGeo(new THREE.SphereGeometry(0.034, 10, 8)), 0, 0.265, 0.475, [escuro, escuroL])
      for (const s of [-1, 1]) {
        const o = p(guardaGeo(new THREE.ConeGeometry(0.1, 0.27, 14).scale(1, 1, 0.55)), s * 0.145, 0.54, 0, pe2)
        o.rotation.z = -s * 0.2
        const d1 = p(guardaGeo(new THREE.ConeGeometry(0.055, 0.16, 12).scale(1, 1, 0.4)), s * 0.145, 0.52, 0.045, [
          escuro,
          escuroL,
        ])
        d1.rotation.z = -s * 0.2
        p(guardaGeo(new THREE.SphereGeometry(0.024, 10, 8).scale(1, 1.25, 0.7)), s * 0.09, 0.345, 0.236, [escuro, escuroL])
        p(guardaGeo(new THREE.CapsuleGeometry(0.05, 0.3, 5, 12)), s * 0.09, -0.42, 0.21, pe2)
        p(guardaGeo(new THREE.SphereGeometry(0.066, 12, 9).scale(1, 0.6, 1.35)), s * 0.09, -0.6, 0.25, [escuro, escuroL])
      }
      const rb = new THREE.CatmullRomCurve3(
        [
          [-0.1, -0.52, -0.24],
          [0.3, -0.54, -0.2],
          [0.44, -0.52, 0.08],
          [0.32, -0.5, 0.32],
        ].map(([x, y, q]) => new V3(x, y, q)),
      )
      for (let k = 0; k < 11; k++) {
        const u = k / 10
        const q = rb.getPoint(u)
        p(
          guardaGeo(new THREE.SphereGeometry(0.075 + 0.07 * Math.sin(Math.PI * limita(0.12 + u * 0.86)), 14, 11)),
          q.x,
          q.y,
          q.z,
          k > 8 ? cl2 : pe2,
          90,
        )
      }
    }
    if (i === 3) {
      for (const x of [-0.3, 0.3]) {
        const q = ad(guardaGeo(new THREE.CylinderGeometry(0.028, 0.034, 1.4, 8)), -0.02, ...mad, 60)
        q.position.x = x
        q.rotation.z = -Math.sign(x) * 0.16
      }
      const tr = ad(guardaGeo(new THREE.CylinderGeometry(0.028, 0.034, 1.36, 8)), -0.04, ...mad, 60)
      tr.position.z = -0.26
      tr.rotation.x = 0.34
      ad(caixaGeo(1, 0.055, 0.13), -0.3, ...mad).position.z = 0.05
      ad(caixaGeo(1.02, 0.78, 0.05), 0.12, ...bege).position.z = 0.04
      const mo = (p: number[][], c: readonly [THREE.ShaderMaterial, THREE.ShaderMaterial], zz: number) => {
        const f = new THREE.Shape()
        p.forEach(([x, y], k) => (k ? f.lineTo(x, y) : f.moveTo(x, y)))
        f.closePath()
        ad(guardaGeo(extruda(f, 0.012)), 0.12, ...c).position.z = zz
      }
      mo(
        [
          [-0.46, -0.32],
          [-0.2, 0.12],
          [-0.06, 0.02],
          [0.14, 0.24],
          [0.46, -0.32],
        ],
        tinge("#6f9a8a", "#2f5a55"),
        0.072,
      )
      mo(
        [
          [-0.46, -0.34],
          [-0.46, -0.14],
          [-0.1, -0.2],
          [0.46, -0.1],
          [0.46, -0.34],
        ],
        tinge("#d8b45e", "#8a6428"),
        0.082,
      )
      const so = ad(guardaGeo(new THREE.CylinderGeometry(0.08, 0.08, 0.015, 22).rotateX(Math.PI / 2)), 0.36, rubro, rubroL, 60)
      so.position.set(-0.28, 0.36, 0.074)
      for (const [x, h] of [
        [0.09, 0.15],
        [0.17, 0.2],
      ]) {
        const q = ad(caixaGeo(0.05, h, 0.015), 0, rubro, rubroL)
        q.position.set(x, 0.32 + h / 2, 0.076)
      }
    }
    if (i === 4) {
      ad(guardaGeo(new THREE.TorusGeometry(0.39, 0.06, 12, 44).scale(0.86, 1.08, 1)), 0.22, ouro, ouroL, 80)
      ad(
        guardaGeo(new THREE.CylinderGeometry(0.39, 0.39, 0.05, 40).rotateX(Math.PI / 2).scale(0.86, 1.08, 1)),
        0.22,
        ...tinge("#d5e6ec", "#7f9fb0"),
        60,
      )
      ad(
        lateS(
          [
            [0, 0],
            [0.06, 0],
            [0.045, -0.1],
            [0.075, -0.2],
            [0.045, -0.34],
            [0.07, -0.46],
            [0.09, -0.52],
            [0, -0.58],
          ],
          20,
        ),
        -0.2,
        ouro,
        ouroL,
        70,
      )
      for (const [r1, y, x] of [
        [0.7, 0.36, -0.1],
        [0.7, 0.24, 0.06],
      ]) {
        const q = ad(caixaGeo(0.035, 0.3, 0.012), y, ...tinge("#ffffff", "#c9dde4"))
        q.position.set(x, y, 0.03)
        q.rotation.z = -r1
      }
      for (const a of [0, 0.5, -0.5]) {
        const q = ad(guardaGeo(new THREE.SphereGeometry(0.055, 12, 9)), 0, rubro, rubroL, 90)
        q.position.set(Math.sin(a) * 0.36, 0.22 + Math.cos(a) * 0.46, 0.03)
      }
    }
    if (i === 5) {
      for (const x of [-0.46, 0.46]) {
        ad(caixaGeo(0.14, 1.3, 0.16), -0.02, ...tinge("#a9b0a6", "#4d5653")).position.x = x
      }
      ad(caixaGeo(1.16, 0.13, 0.2), 0.62, ...mad)
      for (let k = 0; k < 4; k++) {
        ad(caixaGeo(0.76, 0.14, 0.08), -0.28 + k * 0.152, ...mad)
      }
      for (const x of [-0.24, 0.24]) {
        ad(caixaGeo(0.07, 0.66, 0.03), -0.05, escuro, escuroL).position.set(x, -0.05, 0.055)
      }
      ad(guardaGeo(new THREE.CylinderGeometry(0.025, 0.025, 0.5, 8)), 0.42, escuro, escuroL, 60)
      const r1 = ad(guardaGeo(new THREE.TorusGeometry(0.19, 0.03, 9, 30)), 0.62, ouro, ouroL, 80)
      r1.position.z = 0.15
      for (let k = 0; k < 3; k++) {
        const q = ad(caixaGeo(0.4, 0.034, 0.03), 0.62, ouro, ouroL)
        q.position.z = 0.15
        q.rotation.z = (k * Math.PI) / 3
      }
      const w = ad(caixaGeo(0.78, 0.2, 0.24), -0.55, ...tinge("#6fb0c4", "#2a5f7a"))
      w.position.z = 0.04
    }
    if (i === 6) {
      const ei = (r0: number, h: number) => guardaGeo(new THREE.CylinderGeometry(r0, r0, h, 40).rotateX(Math.PI / 2))
      ad(ei(0.62, 0.14), 0.04, ...tinge("#e6c67f", "#94692c"), 50)
      for (const [r0, w, m, l] of [
        [0.53, 0.075, ...bege],
        [0.39, 0.085, rubro, rubroL],
        [0.25, 0.095, ...bege],
        [0.12, 0.105, ouro, ouroL],
      ] as [number, number, THREE.ShaderMaterial, THREE.ShaderMaterial][]) {
        ad(ei(r0, 0.02), 0.04, m, l, 60).position.z = w
      }
      const fl = new THREE.Group()
      const c = ad(guardaGeo(new THREE.CylinderGeometry(0.018, 0.018, 0.8, 8).rotateX(Math.PI / 2)), 0, ...mad, 60)
      const pai = c.parent!
      c.position.z = 0.4
      fl.add(c)
      for (let k = 0; k < 3; k++) {
        const q = ad(caixaGeo(0.012, 0.1, 0.22), 0, rubro, rubroL)
        const a = (k * Math.PI * 2) / 3
        q.position.set(-Math.sin(a) * 0.055, Math.cos(a) * 0.055, 0.68)
        q.rotation.z = a
        fl.add(q)
      }
      fl.position.set(0.03, 0.06, 0.1)
      fl.rotation.set(-0.42, 0.35, 0)
      pai.add(fl)
    }
    if (i === 7) {
      ad(
        lateS(
          [
            [0, -0.52],
            [0.4, -0.52],
            [0.44, -0.44],
            [0.4, -0.42],
            [0.12, -0.46],
            [0.09, -0.36],
            [0.15, -0.3],
            [0.13, -0.24],
            [0, -0.24],
          ],
          34,
        ),
        0,
        ouro,
        ouroL,
        70,
      )
      ad(guardaGeo(new THREE.TorusGeometry(0.12, 0.028, 8, 22)), -0.42, ouro, ouroL, 80).position.x = 0.5
      ad(guardaGeo(new THREE.CylinderGeometry(0.095, 0.1, 0.62, 22)), 0.06, ...bege, 60)
      for (const [a, h] of [
        [0.4, 0.16],
        [2.2, 0.24],
        [4.1, 0.12],
      ]) {
        const q = ad(guardaGeo(new THREE.CapsuleGeometry(0.026, h, 4, 8)), 0, ...bege, 90)
        q.position.set(Math.cos(a) * 0.1, 0.34 - h / 2, Math.sin(a) * 0.1)
      }
      ad(guardaGeo(new THREE.CylinderGeometry(0.01, 0.01, 0.09, 6)), 0.41, escuro, escuroL, 90)
      ad(
        lateS(
          [
            [0, 0],
            [0.07, 0.07],
            [0.08, 0.15],
            [0.03, 0.3],
            [0, 0.36],
          ],
          20,
        ),
        0.42,
        ...tinge("#fff0c0", "#f0a848"),
        90,
      )
    }
  }

  return { formaMaquiavel }
}

export type FormaMaquiavel = ReturnType<typeof preparaObjetosMaquiavel>
