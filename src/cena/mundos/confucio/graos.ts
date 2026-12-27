import * as THREE from "three"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import { faixa } from "../../../util/conta"

export function* montaGraos(cenario: Base & Plantio & Crescimento & Ferramentas & Arvores & Esculturas) {
  const { V3, matriz, livre, punhado, lugarNovo, tinge, guardaGeo, fixa, escuro, escuroL, acasoPlantas, tingeF, arvore, funde } =
    cenario
  const g = lugarNovo(66, 204)
  const Ha = punhado(...tinge("#a8a052", "#5a5a2a", true), true)
  const Mo = [punhado(...tinge("#efc255", "#a06d1c", true), true), punhado(...tinge("#f6dc92", "#b98a3a", true), true)]
  const haste = guardaGeo(new THREE.CylinderGeometry(0.01, 0.02, 1, 5).translate(0, 0.5, 0))

  const curvaE = new THREE.CatmullRomCurve3(
    [
      [0, 0.9, 0],
      [0.03, 1.02, 0],
      [0.12, 1.07, 0],
      [0.22, 1, 0],
      [0.27, 0.84, 0],
      [0.28, 0.7, 0],
    ].map(([x, y, q]) => new V3(x, y, q)),
  )
  const graoG = guardaGeo(new THREE.OctahedronGeometry(0.041).scale(1, 1.5, 1))
  const folhaH = (() => {
    const f = new THREE.Shape()
    f.moveTo(-0.025, 0)
    f.quadraticCurveTo(0.12, 0.34, 0.34, 0.36)
    f.quadraticCurveTo(0.12, 0.4, 0.025, 0)
    return guardaGeo(new THREE.ShapeGeometry(f, 6))
  })()

  const cacho = funde(
    Array.from({ length: 15 }, (_, k) => {
      const p = curvaE.getPoint(0.12 + (0.88 * k) / 14)
      const a = k * 2.4
      const r0 = 0.03 * Math.sin(Math.PI * Math.min(1, 0.2 + (0.8 * k) / 14))
      return [graoG, matriz(p.x + Math.cos(a) * r0, p.y, p.z + Math.sin(a) * r0, a, 1, 0, -0.6)] as [
        THREE.BufferGeometry,
        THREE.Matrix4,
      ]
    }),
  )
  const hasteE = funde([
    [haste, matriz(0, 0, 0, 0, [1, 0.92, 1])],
    [folhaH, matriz(0, 0.26, 0, 0.6)],
    [folhaH, matriz(0, 0.46, 0, 3.4, 0.9)],
  ])

  for (let i = 0, k = 0; k < 900 && i < 1500; i++) {
    const dd = 107 + acasoPlantas() * 84
    const s = i % 2 ? 1 : -1
    const l = s * (2.8 + Math.pow(acasoPlantas(), 1.2) * 14)
    const h = (1.05 + acasoPlantas() * 0.65) * (0.75 + 0.25 * faixa(dd, 107, 118))
    if (!livre(dd, l, 0.25)) {
      continue
    }
    const b = fixa(dd, l, -0.05, acasoPlantas() * 6)
    const w = (_x: number, y: number) => 0.2 * y * y * h
    Ha.por(hasteE, b.clone().multiply(matriz(0, 0, 0, 0, [1.3, h, 1.3])), { peso: w, angulo: 90 })
    Mo[k % 3 ? 0 : 1].por(cacho, b.clone().multiply(matriz(0, 0, 0, 0, [1.5, h, 1.5])), { peso: w, angulo: 90 })
    k++
    if (k % 140 === 139) {
      yield
    }
  }

  for (const k of [Ha, ...Mo]) {
    k.fecha(g)
    yield
  }
  const T = punhado(escuro, escuroL)
  const C1 = punhado(tingeF("#a8bd6a", "#4f6a3a"), null, true)
  for (const [dd, l] of [
    [112, -16],
    [122, 15],
    [136, -17],
    [150, 16],
    [163, -16],
    [178, 17],
    [190, -15],
  ]) {
    arvore(T, C1, dd, l, 4 + acasoPlantas() * 1.6, 2.1)
  }
  T.fecha(g)
  C1.fecha(g)
  yield
}
