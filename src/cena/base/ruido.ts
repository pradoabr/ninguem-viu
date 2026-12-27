import * as THREE from "three"
import type { Terreno } from "./terreno"
import type { Base, Entrega } from "../contexto"
import { sorteio, suave } from "../../util/conta"

export function* montaRuido(cenario: Base & Terreno) {
  const { base } = cenario
  const NR = 512

  if (!base.ruido) {
    const dados = new Uint8Array(NR * NR * 4)
    for (let canal = 0; canal < 4; canal++) {
      const soma = new Float32Array(NR * NR)
      let amp = 1
      for (const n of canal < 3 ? [4, 8, 16, 32, 64, 128] : [128, 256]) {
        const r = sorteio(canal * 97 + n * 13 + 1)
        const g = Float32Array.from({ length: n * n }, r)
        const X0 = new Int32Array(NR)
        const X1 = new Int32Array(NR)
        const TX = new Float64Array(NR)
        for (let x = 0; x < NR; x++) {
          const fx = (x / NR) * n
          const x0 = fx | 0
          const q = fx - x0
          X0[x] = x0
          X1[x] = (x0 + 1) % n
          TX[x] = q * q * (3 - 2 * q)
        }
        for (let y = 0; y < NR; y++) {
          const fy = (y / NR) * n
          const ty = suave(fy % 1)
          const l0 = (fy | 0) * n
          const l1 = (((fy | 0) + 1) % n) * n
          for (let x = 0; x < NR; x++) {
            const x0 = X0[x]
            const x1 = X1[x]
            const tx = TX[x]
            const c = g[l0 + x0]
            const e = g[l1 + x0]
            const u = c + (g[l0 + x1] - c) * tx
            const v = e + (g[l1 + x1] - e) * tx
            soma[y * NR + x] += amp * (u + (v - u) * ty)
          }
        }
        amp *= 0.52
        yield
      }
      let a = Infinity
      let b = -Infinity
      for (let i = 0; i < soma.length; i++) {
        const v = soma[i]
        if (v < a) {
          a = v
        }
        if (v > b) {
          b = v
        }
      }
      for (let i = 0; i < soma.length; i++) {
        dados[i * 4 + canal] = ((soma[i] - a) / (b - a)) * 255
      }
    }
    const q = (base.ruido = new THREE.DataTexture(dados, NR, NR))
    q.wrapS = q.wrapT = THREE.RepeatWrapping
    q.magFilter = THREE.LinearFilter
    q.minFilter = THREE.LinearMipmapLinearFilter
    q.generateMipmaps = true
    q.needsUpdate = true
    yield
  }

  const ruido = base.ruido
  return { ruido }
}

export type Ruido = Entrega<typeof montaRuido>
