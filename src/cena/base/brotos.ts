import * as THREE from "three"
import type { Terreno } from "./terreno"
import type { Base } from "../contexto"
import { BROTOS } from "../../pintura/shaders"

type Broto = { de: number; h: number; seg: number; p: number; mola: number }

export function montaBrotos(cenario: Base & Terreno) {
  const { lixo } = cenario
  const brotoD = new Float32Array(BROTOS * BROTOS * 2).fill(1)
  const brotoT = new THREE.DataTexture(brotoD, BROTOS, BROTOS, THREE.RGFormat, THREE.FloatType)
  const brotos: Broto[] = [{ de: -1e9, h: 0, seg: 1, p: 1, mola: 0 }]
  brotoT.needsUpdate = true
  lixo.push(brotoT)
  const brotoK = (i: number) => brotoD[i * 2]
  return { brotoD, brotoT, brotos, brotoK }
}

export type Brotos = ReturnType<typeof montaBrotos>
