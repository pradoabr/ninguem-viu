import * as THREE from "three"
import type { Materiais } from "./materiais"
import type { Base, Entrega } from "../contexto"

type Perna = { o: THREE.Group; j: THREE.Group; tras: boolean; f: number; a: number; b: number }

export function* montaQuatroPatas(cenario: Base & Materiais) {
  const { poe } = cenario

  const poePernas = (
    o: THREE.Object3D,
    cima: THREE.BufferGeometry[],
    baixo: THREE.BufferGeometry[],
    m: THREE.ShaderMaterial,
    l: THREE.ShaderMaterial,
    x: [number, number],
    y: number,
    zz: number,
    joelho: number,
    folga: [number, number][],
    ang = 60,
  ): Perna[] =>
    [
      [0, 1, 0.25],
      [0, -1, 0.75],
      [1, 1, 0],
      [1, -1, 0.5],
    ].map(([k, s, f]) => {
      const q = new THREE.Group()
      const j = new THREE.Group()
      q.position.set(x[k], y, s * zz)
      j.position.y = -joelho
      q.add(poe(cima[k], m, l, ang), j)
      j.add(poe(baixo[k], m, l, ang))
      o.add(q)
      return { o: q, j, tras: k === 1, f, a: folga[k][0], b: folga[k][1] }
    })

  const andaPernas = (l: Perna[], fase: number, anda: number, abre2: number, dobra: number) => {
    for (const q of l) {
      const u = (((fase + q.f) % 1) + 1) % 1
      const ar = u > 0.64
      const w = ar ? (u - 0.64) / 0.36 : u / 0.64
      const k = ar ? -Math.cos(w * Math.PI) : 1 - 2 * w
      q.o.rotation.z = q.a + abre2 * k * anda + (ar ? 0.1 * Math.sin(w * Math.PI) * anda : 0)
      q.j.rotation.z = q.b - (ar ? dobra * Math.sin(w * Math.PI) * anda : 0)
    }
  }

  yield
  return { poePernas, andaPernas }
}

export type QuatroPatas = Entrega<typeof montaQuatroPatas>
