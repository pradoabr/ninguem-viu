import type { Crescimento } from "./base/crescimento"
import * as THREE from "three"
import type { Inst } from "./motor"

export type Peso = (x: number, y: number, z: number) => number
export type Peca3 = { x0: number; x1: number; y0: number; y1: number; z0: number; z1: number; n: number; h: number }
export type Lugar = {
  g: THREE.Group
  de: number
  ate: number
  pecas: Peca3[]
  meus: Set<number>
  pronto: boolean
  livre: boolean
  cedo: number
}
export type Teclado = {
  passo: (
    dt: number,
    sg: number,
    dg: number,
    lat: number,
    veloz: number,
  ) => null | { q: number; l: number; y: number; ar: number }
  topo: (d: number, l: number, peso?: number) => number | null
  notas: [number, number][]
}
export type Tinta2 = readonly [THREE.ShaderMaterial, THREE.ShaderMaterial]
export type Molde = (
  x: THREE.BufferGeometry,
  y?: number,
  m?: THREE.ShaderMaterial,
  t?: THREE.ShaderMaterial,
  ang?: number,
) => THREE.Mesh

export type Passa = {
  T: THREE.Matrix4
  Ti: THREE.Matrix4
  M: Inst | null
  t: number
  B: THREE.Vector3
  n: THREE.Vector3
  p0: THREE.Vector3
  o0: THREE.Vector3
  a0: THREE.Vector3
  rumo0: number
  z0: number
  oA: THREE.Vector3
  aA: THREE.Vector3
  chaoB: number
  gira: number
  cam?: THREE.CatmullRomCurve3
  ela?: THREE.CatmullRomCurve3
  us: number
  uc: number
  o1: THREE.Vector3
  a1: THREE.Vector3
  z1: number
  olhar: number
  som: number
}

export type Punhado = ReturnType<Crescimento["punhado"]>
