import * as THREE from "three"
import type { Mundo, Trilhas } from "../pensadores/tipos"

export const TRAJETO = 48
export type Mov = {
  passo: number
  anda: number
  plana: number
  rumo: number
  inclina: number
  t: number
  dt: number
  wx: number
  wz: number
  forca: number
  aceno?: number
  curva?: number
  senta?: number
  olha?: number
}
export type Ext = {
  mv?: THREE.Vector2
  tinta?: [string, string]
  o: THREE.Vector3
  a: THREE.Vector3
  z: number
  g: THREE.Vector3
  rumo: number
  m: number
  j?: number
  mov?: Mov
  dono: boolean
  olhar: number
}
export type Estado = {
  m: number
  vel: number
  passo: number
  ritmo: number
  corre: number
  olhaPara: number
  sentido: number
  parado: number
  mx: number
  my: number
  tx: number
  ty: number
  lava?: number
  auto?: "voa" | "anda"
  portal?: boolean
}

export type Inst = {
  ativa: () => void
  para: () => void
  morre: () => void
  medir: () => void
  entrada: () => { o: THREE.Vector3; a: THREE.Vector3; g: THREE.Vector3; solo: number; z: number; giro: number; d: number }
  piso: (x: number, z: number) => number
  espia: (x: Ext, t: number, dt: number, p: THREE.Vector3, n: THREE.Vector3, area: number[]) => void
  tinta: () => [string, string]
  conduz?: (t: number, dt: number, e: Estado, j: number, M: Inst) => void
}

export type Motor = {
  R: THREE.WebGLRenderer
  ruido?: THREE.DataTexture
  folhas?: THREE.Texture
  rt?: THREE.WebGLRenderTarget
  folha?: THREE.WebGLRenderTarget
  janela?: THREE.WebGLRenderTarget
  fundo?: boolean
  espera?: boolean
  adianta?: boolean
  indo?: boolean
  rastro: { x: number; y: number; t: number; g: number }[]
  prontos: Map<Mundo, Inst>
  obras: Map<Mundo, Generator<void, Inst>>
  ativo: Mundo
  vai?: Mundo
  passagem: null | Estado
  escolha: number
  trilhas: Trilhas
  tamanhos: WeakMap<HTMLElement, number[]>
  cores: Record<string, string>
}
