import * as THREE from "three"
import type { Punhado } from "../tipos"
import type { Crescimento } from "./crescimento"
import type { Esculturas } from "./esculturas"
import type { Ferramentas } from "./ferramentas"
import type { Letreiros } from "./letreiros"
import type { Plantio } from "./plantio"
import type { Base } from "../contexto"

export function montaGente(cenario: Base & Plantio & Crescimento & Ferramentas & Esculturas & Letreiros) {
  const { matriz, punhado, guardaGeo, tinge, escuro, escuroL, caixaGeo, loft, lateS } = cenario

  const criaGente = () => {
    const corpo = [
      lateS(
        [
          [0.34, 0],
          [0.36, 0.08],
          [0.22, 0.85],
          [0.3, 1.2],
          [0.27, 1.36],
          [0.08, 1.46],
          [0, 1.47],
        ],
        22,
      ),
      lateS(
        [
          [0.46, 0],
          [0.48, 0.08],
          [0.2, 0.92],
          [0.25, 1.18],
          [0.22, 1.32],
          [0.07, 1.42],
          [0, 1.43],
        ],
        22,
      ),
    ]
    const cab = guardaGeo(new THREE.SphereGeometry(0.165, 18, 14).scale(0.92, 1.15, 0.95))
    const cabelo = guardaGeo(new THREE.SphereGeometry(0.19, 20, 12, 0, 7, 0, 1.75))
    const coque = guardaGeo(new THREE.SphereGeometry(0.1, 8, 6))
    const olhoG = guardaGeo(new THREE.SphereGeometry(0.015, 8, 6).scale(1, 1.25, 0.6))
    const narizG = guardaGeo(new THREE.SphereGeometry(0.024, 8, 6).scale(0.8, 1.2, 1))
    const braco = [
      loft(
        [
          [0, 0, 0.065],
          [0.08, -0.34, 0.055],
          [0.05, -0.66, 0.045],
          [0.05, -0.74, 0.01],
        ],
        7,
      ),
      loft(
        [
          [0, 0, 0.065],
          [0.18, -0.26, 0.055],
          [0.42, -0.14, 0.045],
          [0.5, -0.1, 0.01],
        ],
        7,
      ),
    ]
    const pele = punhado(...tinge("#e4bf9a", "#8a5846"))
    const fio = punhado(escuro, escuroL)
    return {
      pele,
      fio,
      por(Q: Punhado, b: THREE.Matrix4, i: number, pose = 0, k = 1) {
        const f = i % 2 ? -0.04 : 0
        const corpoV = { b, p: 0, k }
        const cabV = { b, y: 1.44, p: 1, k }
        const maoV = { b, y: 1.27, p: 2, k }
        Q.por(corpo[i % 2], b, { angulo: 60, v: corpoV })
        pele.por(cab, b.clone().multiply(matriz(0, 1.6 + f, 0.02)), { angulo: 90, v: cabV })
        fio.por(cabelo, b.clone().multiply(matriz(0, 1.63 + f, -0.03, 0, 1, -0.24)), { angulo: 90, v: cabV })
        for (const q of [-1, 1]) {
          fio.por(olhoG, b.clone().multiply(matriz(q * 0.056, 1.595 + f, 0.168)), { angulo: 90, v: cabV })
        }
        pele.por(narizG, b.clone().multiply(matriz(0, 1.56 + f, 0.176)), { angulo: 90, v: cabV })
        if (i % 4 === 1) {
          fio.por(coque, b.clone().multiply(matriz(0, 1.76, -0.14)), { angulo: 90, v: cabV })
        }
        for (const q of [-1, 1]) {
          Q.por(
            braco[pose],
            b.clone().multiply(matriz(q * 0.25, 1.27, 0.02, pose ? -Math.PI / 2 + q * 0.4 : q > 0 ? 0 : Math.PI)),
            { angulo: 70, v: maoV },
          )
        }
      },
    }
  }

  const torreM = (P: Punhado, T: Punhado, Es: Punhado, b: THREE.Matrix4) => {
    const c = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
    P.por(guardaGeo(new THREE.CylinderGeometry(3.5, 3.8, 11, 26)), c(0, 5.5, 0))
    P.por(guardaGeo(new THREE.CylinderGeometry(3.85, 3.6, 0.7, 26)), c(0, 11, 0))
    T.por(guardaGeo(new THREE.ConeGeometry(4.4, 4.6, 26)), c(0, 13.6, 0))
    P.por(guardaGeo(new THREE.CylinderGeometry(1.35, 1.5, 9, 16)), c(3.6, 4.5, -1.4))
    T.por(guardaGeo(new THREE.ConeGeometry(1.8, 2.6, 16)), c(3.6, 10.3, -1.4))
    for (const [a, y] of [
      [0.95, 8.4],
      [-0.95, 8.4],
      [1.2, 4.6],
      [-0.7, 4.9],
    ]) {
      const m = c(0, y, 0, a).multiply(matriz(0, 0, 3.62))
      Es.por(caixaGeo(0.62, 1.15, 0.14), m)
      P.por(caixaGeo(0.9, 0.16, 0.34), m.clone().multiply(matriz(0, -0.66, 0.05)))
    }
  }

  return { criaGente, torreM }
}

export type Gente = ReturnType<typeof montaGente>
