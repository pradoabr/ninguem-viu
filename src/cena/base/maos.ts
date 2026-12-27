import * as THREE from "three"
import type { Esculturas } from "./esculturas"
import type { Ferramentas } from "./ferramentas"
import type { Plantio } from "./plantio"
import type { Base } from "../contexto"

export function montaMaos(cenario: Base & Plantio & Ferramentas & Esculturas) {
  const { V3, M4, matriz, guardaGeo, funde, bola, loft } = cenario

  const ouricoG = () => {
    const espinho = guardaGeo(new THREE.ConeGeometry(0.014, 0.3, 4).translate(0, 0.15, 0))
    const l: [THREE.BufferGeometry, THREE.Matrix4][] = []
    const cima = new V3(0, 1, 0)
    for (let i = 0; i < 190; i++) {
      const y = 1 - ((i + 0.5) / 190) * 1.12
      const a = i * 2.39996
      const r0 = Math.sqrt(Math.max(0, 1 - y * y))
      const n = new V3(Math.cos(a) * r0, y, Math.sin(a) * r0)
      if (n.x > 0.72 && n.y < 0.62) {
        continue
      }
      const p = new V3(n.x * 0.36 - 0.03, n.y * 0.25 + 0.27, n.z * 0.27)
      const dir = n
        .clone()
        .add(new V3(-0.62, 0.12, 0))
        .normalize()
      l.push([
        espinho,
        new M4().compose(p, new THREE.Quaternion().setFromUnitVectors(cima, dir), new V3(1, 0.8 + 0.35 * Math.sin(i * 7.1), 1)),
      ])
    }
    const corpo = funde([[bola(26, 18, (v) => v.multiply(new V3(0.38, 0.25, 0.28))), matriz(-0.02, 0.27, 0)]])
    const cara = funde([
      [
        loft(
          [
            [0.2, 0.27, 0.02],
            [0.24, 0.26, 0.17, 0.18],
            [0.36, 0.23, 0.13, 0.13],
            [0.5, 0.18, 0.065, 0.06],
            [0.58, 0.17, 0.035],
            [0.6, 0.17, 0.01],
          ],
          12,
        ),
      ],
      ...[-1, 1].map(
        (s) =>
          [bola(10, 8, (v) => v.multiply(new V3(0.03, 0.055, 0.05))), matriz(0.26, 0.4, s * 0.12)] as [
            THREE.BufferGeometry,
            THREE.Matrix4,
          ],
      ),
    ])
    const olhos = funde([
      [guardaGeo(new THREE.SphereGeometry(0.032, 10, 8)), matriz(0.605, 0.175, 0)],
      ...[-1, 1].map(
        (s) =>
          [guardaGeo(new THREE.SphereGeometry(0.021, 10, 8)), matriz(0.42, 0.275, s * 0.085)] as [
            THREE.BufferGeometry,
            THREE.Matrix4,
          ],
      ),
    ])
    return {
      corpo,
      cara,
      olhos,
      esp: funde(l),
      pe: loft(
        [
          [0, 0.05, 0.045],
          [0, -0.06, 0.038],
          [0.02, -0.12, 0.04],
          [0.06, -0.125, 0.03],
          [0.09, -0.125, 0.008],
        ],
        8,
      ),
    }
  }

  const maoG = () =>
    funde([
      [
        loft(
          [
            [-1.75, -0.4, 0.1],
            [-1.5, -0.38, 0.33, 0.46],
            [-1, -0.32, 0.31, 0.62],
            [-0.2, -0.3, 0.3, 0.98],
            [0.6, -0.27, 0.27, 1.08],
            [1.15, -0.25, 0.2, 0.98],
            [1.34, -0.24, 0.06, 0.85],
          ],
          18,
        ),
      ],
      ...[
        [-0.76, 1.25, -0.1],
        [-0.27, 1.5, -0.03],
        [0.24, 1.42, 0.04],
        [0.72, 1.08, 0.12],
      ].map(
        ([zz, c, a]) =>
          [
            loft(
              [
                [-0.25, -0.02, 0.2, 0.22],
                [0.3 * c, 0.02, 0.2, 0.215],
                [0.62 * c, 0.05, 0.185, 0.2],
                [0.9 * c, 0.13, 0.15, 0.165],
                [c, 0.19, 0.03],
              ],
              10,
            ),
            matriz(1.12, -0.24, zz, -a),
          ] as [THREE.BufferGeometry, THREE.Matrix4],
      ),
      [
        loft(
          [
            [-0.3, -0.04, 0.24, 0.27],
            [0.4, 0.02, 0.22, 0.24],
            [0.85, 0.12, 0.18, 0.2],
            [1.12, 0.22, 0.03],
          ],
          10,
        ),
        matriz(-0.42, -0.28, 0.86, -0.72),
      ],
    ])

  return { ouricoG, maoG }
}

export type Maos = ReturnType<typeof montaMaos>
