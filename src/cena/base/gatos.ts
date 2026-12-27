import * as THREE from "three"
import type { Esculturas } from "./esculturas"
import type { Ferramentas } from "./ferramentas"
import type { Materiais } from "./materiais"
import type { Ovelhas } from "./ovelhas"
import type { Plantio } from "./plantio"
import type { Base } from "../contexto"
import { faixa, limita } from "../../util/conta"

export function montaGatos(cenario: Base & Materiais & Plantio & Ferramentas & Esculturas & Ovelhas) {
  const { pinta, matriz, V3, guardaGeo, funde, loft, bola, rumo } = cenario

  const gatoG = () => {
    const corpo = funde([
      [
        loft(
          [
            [-0.24, 0, 0.06],
            [-0.23, 0.08, 0.27, 0.23],
            [-0.14, 0.3, 0.27, 0.21],
            [-0.01, 0.52, 0.19, 0.16],
            [0.07, 0.68, 0.125, 0.115],
            [0.09, 0.8, 0.08, 0.075],
          ],
          12,
        ),
      ],
      ...[-1, 1].flatMap(
        (s) =>
          [
            [
              loft(
                [
                  [0.1, 0.52, 0.075, 0.06],
                  [0.17, 0.26, 0.055, 0.05],
                  [0.19, 0.06, 0.05],
                  [0.25, 0.03, 0.05, 0.055],
                  [0.31, 0.03, 0.012],
                ],
                8,
              ),
              matriz(0, 0, s * 0.085),
            ],
            [bola(18, 12, (v) => v.multiply(new V3(0.22, 0.19, 0.1))), matriz(-0.14, 0.19, s * 0.17)],
            [bola(12, 8, (v) => v.multiply(new V3(0.13, 0.045, 0.055))), matriz(0.02, 0.04, s * 0.2)],
          ] as [THREE.BufferGeometry, THREE.Matrix4][],
      ),
    ])
    const cab = funde([
      [bola(26, 18, (v) => v.multiply(new V3(0.165, 0.15, 0.175)))],
      [bola(14, 10, (v) => v.multiply(new V3(0.075, 0.055, 0.08))), matriz(0.125, -0.045, 0)],
      ...[-1, 1].map(
        (s) =>
          [guardaGeo(new THREE.ConeGeometry(0.07, 0.15, 4).scale(0.55, 1, 1)), matriz(-0.01, 0.17, s * 0.1, 0, 1, s * 0.22)] as [
            THREE.BufferGeometry,
            THREE.Matrix4,
          ],
      ),
    ])
    const olhos = funde(
      [-1, 1].map(
        (s) =>
          [guardaGeo(new THREE.SphereGeometry(0.026, 10, 8).scale(0.5, 1.1, 0.8)), matriz(0.148, 0.03, s * 0.068)] as [
            THREE.BufferGeometry,
            THREE.Matrix4,
          ],
      ),
    )
    const foc = funde([[guardaGeo(new THREE.SphereGeometry(0.018, 8, 6)), matriz(0.2, -0.02, 0)]])
    return {
      corpo,
      cab,
      olhos,
      foc,
      rabo: loft(
        [
          [0, 0, 0.05],
          [-0.2, 0.0, 0.046],
          [-0.36, 0.1, 0.042],
          [-0.4, 0.3, 0.038],
          [-0.3, 0.42, 0.034],
          [-0.24, 0.42, 0.01],
        ],
        8,
      ),
    }
  }

  const criaGato = (a: string, b: string) => {
    const G1 = gatoG()
    const m = pinta({ tinta: [a, b] })
    const vista = pinta({ tinta: ["#f4e7a0", "#a8a04a"] })
    const nariz = pinta({ tinta: ["#c77a78", "#7c3f48"] })
    return (e: number) => {
      const o = new THREE.Group()
      const cab = new THREE.Group()
      const rabo = new THREE.Mesh(G1.rabo, m)
      cab.position.set(0.1, 0.92, 0)
      cab.add(new THREE.Mesh(G1.cab, m), new THREE.Mesh(G1.olhos, vista), new THREE.Mesh(G1.foc, nariz))
      rabo.position.set(-0.36, 0.06, 0)
      o.add(new THREE.Mesh(G1.corpo, m), cab, rabo)
      o.scale.setScalar(e)
      let vira = 0
      let sobe = 0
      return {
        o,
        olha(quem: THREE.Vector3, t: number, dt: number) {
          const lado = rumo(o, quem)
          const k = 1 - Math.exp(-dt * 2.6)
          const longe = Math.hypot(quem.x - o.position.x, quem.z - o.position.z)
          const atento = 1 - faixa(longe, 12, 18)
          vira += (atento * limita(lado, -1.35, 1.35) - vira) * k
          sobe += (atento * limita(Math.atan2(quem.y + 1.3 - o.position.y - 0.9 * e, longe), -0.7, 0.5) - sobe) * k
          cab.rotation.set(0, vira, sobe, "YXZ")
          rabo.rotation.set(0.5 * Math.sin(t * 0.7) * Math.max(0, Math.sin(t * 0.23)), 0.4, 0)
        },
      }
    }
  }

  return { gatoG, criaGato }
}

export type Gatos = ReturnType<typeof montaGatos>
