import * as THREE from "three"
import type { Punhado } from "../../tipos"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base, Entrega } from "../../contexto"
import { limita, mix } from "../../../util/conta"

export function* montaFerramentasConfucio(cenario: Base & Terreno & Plantio & Crescimento & Ferramentas & Arvores & Esculturas) {
  const { lixo, V3, M4, matriz, tinge, guardaGeo, fixa, acasoPlantas, funde } = cenario
  const tons8: [string, string][] = [
    ["#c9825a", "#6b3528"],
    ["#e0a54a", "#85511f"],
    ["#5fae9f", "#1f5550"],
    ["#d98a9d", "#74304a"],
    ["#e6d2a8", "#8d6d4d"],
    ["#6c7fae", "#2c3560"],
  ]
  const cal: [string, string][] = [
    ["#efe3cb", "#9b8264"],
    ["#e6cfae", "#8d6a48"],
    ["#dcc9bd", "#85675f"],
    ["#e9d6a6", "#957443"],
  ]
  const laca = tinge("#a8453a", "#4c1a1f")
  const telha = tinge("#6d8790", "#2b3d49")
  const bambu = tinge("#9db46a", "#4a6236")

  const tetoC = (L0: number, P0: number, h: number, vira = 0.55) => {
    const rL = L0 * 0.3
    const eL = L0 / 2 + 0.75
    const eP = P0 / 2 + 0.95
    const y = (u: number, w: number) => h * Math.pow(1 - w, 1.55) + vira * Math.pow(Math.abs(u), 7) * w * w * w
    const l: [THREE.BufferGeometry, THREE.Matrix4?][] = []
    const pts: number[] = []
    const ix: number[] = []
    const nu = 18
    const nw = 9
    for (const [lado2, s] of [
      [0, 1],
      [0, -1],
      [1, 1],
      [1, -1],
    ]) {
      const b0 = pts.length / 3
      for (let i = 0; i <= nu; i++) {
        for (let j = 0; j <= nw; j++) {
          const u = (i / nu) * 2 - 1
          const w = j / nw
          if (lado2) {
            pts.push(s * mix(rL, eL, w), y(u, w), -s * u * w * eP)
          } else {
            pts.push(s * u * mix(rL, eL, w), y(u, w), s * w * eP)
          }
          if (i < nu && j < nw) {
            const q = b0 + i * (nw + 1) + j
            ix.push(q, q + 1, q + nw + 1, q + 1, q + nw + 2, q + nw + 1)
          }
        }
      }
    }
    const c = new THREE.BufferGeometry()
    c.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3))
    c.setIndex(ix)
    c.computeVertexNormals()
    lixo.push(c)
    l.push([c])

    for (const s of [-1, 1]) {
      for (let x = -eL + 0.35; x < eL - 0.2; x += 0.52) {
        const w0 = limita((Math.abs(x) - rL) / (eL - rL))
        const pt = (w: number) => {
          const u = x / mix(rL, eL, w)
          return new V3(x, y(limita(u, -1, 1), w) + 0.035, s * w * eP)
        }
        for (let k = 0; k < 4; k++) {
          const a = pt(mix(w0, 1, k / 4))
          const b = pt(mix(w0, 1, (k + 1) / 4))
          const v1 = b.clone().sub(a)
          if (v1.length() < 0.05) {
            continue
          }
          l.push([
            guardaGeo(new THREE.CylinderGeometry(0.055, 0.055, v1.length(), 5, 1, true)),
            new M4().compose(
              a.add(b).multiplyScalar(0.5),
              new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), v1.normalize()),
              new V3(1, 1, 1),
            ),
          ])
        }
      }
    }
    const cume = new THREE.CatmullRomCurve3(
      [
        [-rL - 0.42, h + 0.52],
        [-rL - 0.2, h + 0.2],
        [0, h + 0.08],
        [rL + 0.2, h + 0.2],
        [rL + 0.42, h + 0.52],
      ].map(([x, yy]) => new V3(x, yy, 0)),
    )
    l.push([guardaGeo(new THREE.TubeGeometry(cume, 18, 0.13, 7))])
    return funde(l)
  }

  const varaB = (() => {
    const l: [THREE.BufferGeometry, THREE.Matrix4?][] = []
    for (let k = 0; k < 7; k++) {
      const x = 0.012 * k * k
      const x1 = 0.012 * (k + 1) * (k + 1)
      const v1 = new V3(x1 - x, 1, 0)
      l.push(
        [
          guardaGeo(new THREE.CylinderGeometry(0.075 - k * 0.006, 0.08 - k * 0.006, v1.length() * 0.985, 6, 1, true)),
          new M4().compose(
            new V3((x + x1) / 2, k + 0.5, 0),
            new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), v1.normalize()),
            new V3(1, 1, 1),
          ),
        ],
        [guardaGeo(new THREE.TorusGeometry(0.083 - k * 0.006, 0.016, 4, 7).rotateX(Math.PI / 2)), matriz(x1, k + 1, 0)],
      )
    }
    return funde(l)
  })()

  const folhaB = (() => {
    const f = new THREE.Shape()
    f.moveTo(0, 0)
    f.quadraticCurveTo(0.1, 0.26, 0, 0.95)
    f.quadraticCurveTo(-0.1, 0.26, 0, 0)
    const q = guardaGeo(new THREE.ShapeGeometry(f, 3))
    return funde(
      [
        [0, 0.9, 1],
        [0.5, 1.2, 0.86],
        [-0.6, 1.1, 0.92],
        [1.2, 1.9, 0.75],
        [-1.3, 1.8, 0.8],
      ].map(([x, r1, e], k) => [q, matriz(0, 0, 0, k * 1.3, e, 0, r1 + x * 0.2)] as [THREE.BufferGeometry, THREE.Matrix4]),
    )
  })()

  const bambuzal = (V: Punhado, Fo: Punhado, dd: number, l: number, n: number) => {
    for (let k = 0; k < n; k++) {
      const x = dd + (acasoPlantas() - 0.5) * 4.2
      const l1 = l + (acasoPlantas() - 0.5) * 3.4
      const e = 0.85 + acasoPlantas() * 0.55
      const b = fixa(x, l1, -0.2, acasoPlantas() * 6, [1, e, 1])
      V.por(varaB, b, { angulo: 60, peso: (_x: number, y: number) => 0.006 * y * y })
      for (let q = 0; q < 8; q++) {
        const y = 3 + q * 0.58
        const r0 = 0.2 + acasoPlantas() * 0.3
        const a = q * 2.4 + k
        Fo.por(
          folhaB,
          b.clone().multiply(matriz(0.012 * y * y + Math.cos(a) * r0, y, Math.sin(a) * r0, -a, [1.15, 1.15 / e, 1.15], 0, -0.25)),
          { peso: () => 0.006 * y * y + 0.03, angulo: 90 },
        )
      }
    }
  }

  yield
  return { tons8, cal, laca, telha, bambu, tetoC, bambuzal }
}

export type FerramentasConfucio = Entrega<typeof montaFerramentasConfucio>
