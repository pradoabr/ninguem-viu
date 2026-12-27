import * as THREE from "three"
import type { Punhado } from "../tipos"
import { giro } from "../../caminho/trilho"
import type { Arvores } from "./arvores"
import type { Crescimento } from "./crescimento"
import type { Ferramentas } from "./ferramentas"
import type { Materiais } from "./materiais"
import type { Plantio } from "./plantio"
import type { Base, Entrega } from "../contexto"

export function* montaMoldes(cenario: Base & Materiais & Plantio & Crescimento & Ferramentas & Arvores) {
  const { pedra, traco, pinta, matriz, V3, punhado, noChao, guardaGeo, tingeF, tronco2, copaG, acasoPlantas } = cenario
  const punhadoPedra = () => punhado(pedra, traco)
  const tingeB = (a: string, b: string) => [pinta({ tinta: [a, b], bicho: true }), pinta({ tinta: [a, b] }, true)] as const
  const ciprA = tingeF("#7f9a6c", "#22423a")
  const ciprB = tingeF("#a3a868", "#4d5a34")

  const cipreste = (T: Punhado, C: Punhado, d: number, l: number, alto: number) => {
    const p = noChao(d, l)
    const ry = giro(d)
    tronco2(T, p, alto * 0.5, 0.13, 0)
    for (let i = 0; i < 8; i++) {
      const k = i / 7
      const e = alto * 0.17 * (0.25 + Math.sin(Math.pow(1 - k, 0.72) * Math.PI * 0.86))
      C.por(
        copaG[i % 4],
        matriz(
          p.x + (acasoPlantas() - 0.5) * 0.12,
          p.y + alto * (0.16 + 0.8 * k),
          p.z + (i % 3) * 0.12,
          ry + (acasoPlantas() - 0.5) * 0.4,
          [e * (i % 2 ? 0.62 : -0.62), e * 1.25, e],
        ),
        { peso: (_x, y) => k * 0.12 + 0.03 * y },
      )
    }
  }

  const rocha = [2, 7, 12].map((s) => {
    const q = new THREE.IcosahedronGeometry(1, 8)
    const a = q.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < a.count; i++) {
      const X = a.getX(i)
      const Y = a.getY(i)
      const Z = a.getZ(i)
      const k = 1 + 0.24 * Math.sin(X * 3.4 + s) * Math.cos(Y * 2.9 + Z * 2.3 + s * 2) + 0.1 * Math.sin(Y * 8 + s)
      a.setXYZ(i, X * k * 1.2, Math.max(-0.4, Y * k), Z * k)
    }
    const n = q.attributes.normal
    const w = new V3()
    for (let i = 0; i < a.count; i++) {
      w.fromBufferAttribute(a, i)
      w.y *= 1.4
      w.normalize()
      n.setXYZ(i, w.x, w.y, w.z)
    }
    return guardaGeo(q)
  })

  yield
  return { punhadoPedra, tingeB, ciprA, ciprB, cipreste, rocha }
}

export type Moldes = Entrega<typeof montaMoldes>
