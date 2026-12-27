import * as THREE from "three"
import { faixa, limita } from "../util/conta"

export const CHAO = 410
export const FIM = 440
export const trilhoX = (d: number) => faixa(d, 52, 110) * (11 * Math.sin((d - 52) * 0.021) + 4 * Math.sin(d * 0.047))

export function trilho(d: number) {
  const dx = (trilhoX(d + 0.5) - trilhoX(d - 0.5)) / 1
  const n = Math.hypot(dx, 1)
  return { x: trilhoX(d), z: -d, tx: dx / n, tz: -1 / n }
}

export function lugar(d: number, lado: number, y: number, v = new THREE.Vector3()) {
  const t = trilho(d)
  return v.set(t.x - t.tz * lado, y, t.z + t.tx * lado)
}

export const giro = (d: number) => {
  const t = trilho(d)
  return Math.atan2(-t.tx, -t.tz)
}
export const raia = (d: number) => 3 * faixa(d, 370, 378) * (1 - faixa(d, 387, 399))
export const VOLTA_D = 350
export const VOLTA_N = 34
export const VOLTA_G = Math.PI * 44 + VOLTA_N
export const VOLTA_R = VOLTA_G / (Math.PI * 2)

export const naVolta = (v: number, lado: number, y: number, p = new THREE.Vector3()) => {
  const t = trilho(VOLTA_D)
  const a = v / VOLTA_R
  const r = VOLTA_R - lado
  const c = Math.cos(a) * r
  const s = Math.sin(a) * r
  return p.set(t.x - t.tz * (VOLTA_R - c) + t.tx * s, y, t.z + t.tx * (VOLTA_R - c) + t.tz * s)
}

export const PENSA_D = 321
export const PENSA_R = 18
export const PENSA_X = 88
export const PENSA_G = Math.PI * 2 * PENSA_R + PENSA_X * 2

export const eixoP = (v: number) => {
  const R = PENSA_R
  const X = PENSA_X
  const q = (Math.PI / 2) * R
  v = limita(v, 0, PENSA_G)
  if (v < q) {
    const a = v / R
    return { f: R * Math.sin(a), r: R * Math.cos(a) - R, t: a }
  }
  if (v < q + X) {
    return { f: R, r: -R - (v - q), t: Math.PI / 2 }
  }
  if (v < q * 3 + X) {
    const a = (v - q - X) / R
    return { f: R * Math.cos(a), r: -R - X - R * Math.sin(a), t: Math.PI / 2 + a }
  }
  if (v < q * 3 + X * 2) {
    return { f: -R, r: -R - X + (v - q * 3 - X), t: Math.PI * 1.5 }
  }
  const a = (v - q * 3 - X * 2) / R
  return { f: -R * Math.cos(a), r: -R + R * Math.sin(a), t: Math.PI * 1.5 + a }
}

export const nosPensa = (v: number, lado: number, y: number, p = new THREE.Vector3()) => {
  const t = trilho(PENSA_D)
  const e = eixoP(v)
  const f = e.f + lado * Math.sin(e.t)
  const r = e.r + lado * Math.cos(e.t)
  return p.set(t.x + t.tx * f - t.tz * r, y, t.z + t.tz * f + t.tx * r)
}

export const longeP = (x: number, z: number) => {
  const t = trilho(PENSA_D)
  const dx = x - t.x
  const dz = z - t.z
  const f = dx * t.tx + dz * t.tz
  const r = -dx * t.tz + dz * t.tx
  const u = limita(-r, PENSA_R, PENSA_R + PENSA_X)
  return Math.abs(Math.hypot(f, -r - u) - PENSA_R)
}

export const PASSO_TELA = 2790 / 440
