import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Agua } from "../../base/agua"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { LuzDosCreditos } from "./luz"

export function montaBarquinhos(cenario: Base & Materiais & Plantio & Ferramentas & Agua & LuzDosCreditos) {
  const { poe, AGUA, lugarNovo, guardaGeo, tinge, vivos, espelho, luzB2 } = cenario
  const g = lugarNovo(364, 460)
  espelho(g, 472, 0, 230, 134)

  const casco = (() => {
    const q = new THREE.BufferGeometry()
    const a = [-1.5, 0.75, 0]
    const b = [1.5, 0.75, 0]
    const c = [-0.7, 0, 0]
    const e = [0.7, 0, 0]
    const f = [0, 0.5, 0.5]
    const h = [0, 0.5, -0.5]
    const m = [0, 1.35, 0]
    const u = [-0.62, 0.5, 0]
    const w = [0.62, 0.5, 0]
    q.setAttribute(
      "position",
      new THREE.Float32BufferAttribute([a, c, f, c, e, f, e, b, f, a, h, c, c, h, e, e, h, b, u, w, m].flat(), 3),
    )
    q.computeVertexNormals()
    return guardaGeo(q)
  })()

  const barcos = (
    [
      ["#8dbbdc", "#2c5f8c", -9, 424],
      ["#ffd98a", "#b87a22", 6, 427],
      ["#e58a92", "#8a2c44", -6.4, 433],
      ["#a9cba0", "#4c7a5c", 10, 436],
    ] as const
  ).map(([a, b, l, dd], i) => {
    const o = new THREE.Group()
    const [m, n] = tinge(a, b)
    const lu = new THREE.Mesh(guardaGeo(new THREE.SphereGeometry(0.17, 12, 9)), luzB2)
    o.add(poe(casco, m, n, 20), lu)
    lu.position.y = 0.72
    o.scale.setScalar(1.5)
    g.add(o)
    return { o, l, dd, i }
  })

  vivos.push((t) => {
    if (!g.visible) {
      return
    }
    for (const q of barcos) {
      lugar(q.dd + 0.8 * Math.sin(t * 0.12 + q.i), q.l + 0.9 * Math.sin(t * 0.16 + q.i * 2), AGUA - 0.12, q.o.position)
      q.o.rotation.set(0, giro(q.dd) + 0.4 * Math.sin(t * 0.1 + q.i), 0.035 * Math.sin(t * 0.7 + q.i))
    }
  })
}
