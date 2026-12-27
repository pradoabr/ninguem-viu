import * as THREE from "three"
import type { Ferramentas } from "../../base/ferramentas"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { Volta } from "./volta"

export function montaPadroes(cenario: Base & Pecas & Plantio & Ferramentas & Volta) {
  const { extruda, matriz, caixaGeo, fixa, guardaGeo, azul, cla, ocre, fv, CAIXA, Es, Ru } = cenario
  const cubo = caixaGeo(0.86, 0.86, 0.86)
  const cor3 = [azul, cla, ocre]
  for (let i = 0; i < 6; i++) {
    for (let j = 0; j < 4; j++) {
      const n = 1 + ((i + j) % 4)
      for (let k = 0; k < n; k++) {
        cor3[(i + j + k) % 3].por(cubo, fv(9 + i * 1.12, 4.2 + j * 1.02, 0.43 + k * 0.88))
      }
    }
  }
  for (let i = 0; i < 5; i++) {
    for (let k = 0; k <= i; k++) {
      cor3[((i + k) * 2) % 3].por(cubo, fixa(CAIXA.d + i * 1.1, CAIXA.l + i * 0.46, 0.43 + k * 0.88))
    }
  }

  {
    const b = fv(25, -4.7, 0, 0.5)
    const em = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
    for (const s of [-1, 1]) {
      Es.por(guardaGeo(new THREE.CylinderGeometry(0.07, 0.03, 4.2, 9)), em(s * 0.72, 2.05, 0, 0, 1, 0, s * 0.35), { angulo: 60 })
    }
    Ru.por(guardaGeo(new THREE.SphereGeometry(0.24, 16, 12)), em(0, 4.1, 0), { angulo: 90 })
    Es.por(guardaGeo(new THREE.TorusGeometry(1.45, 0.035, 6, 44).rotateX(Math.PI / 2)), em(-1.45, 0.05, 0), { angulo: 80 })
    const q = new THREE.Shape()
    q.moveTo(0, 0)
    q.lineTo(3, 0)
    q.lineTo(0, 3)
    q.closePath()
    const h = new THREE.Path()
    h.moveTo(0.5, 0.5)
    h.lineTo(0.5, 1.8)
    h.lineTo(1.8, 0.5)
    h.closePath()
    q.holes.push(h)
    ocre.por(guardaGeo(extruda(q, 0.12)), fv(19.5, 5.2, 0, -1.1))
  }

  return { cor3 }
}

export type Padroes = ReturnType<typeof montaPadroes>
