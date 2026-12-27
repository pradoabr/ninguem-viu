import * as THREE from "three"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { FerramentasConfucio } from "./ferramentas"
import { faixa, mix, suave } from "../../../util/conta"

export function* montaLuto(cenario: Base & Materiais & Plantio & Crescimento & Ferramentas & Arvores & FerramentasConfucio) {
  const { passeio, poe, matriz, V3, reserva, punhado, lugarNovo, tinge, fixa, guardaGeo, vivos, galho, bambu, laca } = cenario
  const g = lugarNovo(108, 212)
  const V = punhado(...bambu)
  const Cr = punhado(...laca)
  const branco2 = tinge("#fbf6ea", "#b7ada6")[0]
  branco2.side = THREE.DoubleSide

  const NX = 3
  const NY = 16
  const LARG = 1.15
  const panos = (
    [
      [151, -4.6, 5.6],
      [157, 5, 6.4],
      [163.5, -5.4, 6.8],
      [169.5, 4.7, 5.8],
      [175.5, -4.7, 6.4],
      [182, 5.2, 6.8],
      [188, -5.2, 5.6],
    ] as const
  ).map(([dd, l, alto], i) => {
    const s = Math.sign(l)
    const B = fixa(dd, l, 0, s * 0.25)
    const c = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))
    const topo = new V3(0, alto + 0.4, 0).applyMatrix4(B)
    galho(V, new V3(0, -0.3, 0).applyMatrix4(B), topo, 0.1, 0.075)
    reserva(topo.x, topo.z, 0.6)
    for (let k = 1; k < alto; k++) {
      V.por(guardaGeo(new THREE.TorusGeometry(0.1, 0.02, 6, 14).rotateX(Math.PI / 2)), c(0, k, 0), { angulo: 90 })
    }
    V.por(guardaGeo(new THREE.CylinderGeometry(0.05, 0.05, 1.75, 9).rotateZ(Math.PI / 2)), c(-s * 0.72, alto, 0), { angulo: 60 })
    galho(V, new V3(0, alto - 0.75, 0).applyMatrix4(B), new V3(-s * 0.7, alto - 0.02, 0).applyMatrix4(B), 0.03, 0.03)
    Cr.por(guardaGeo(new THREE.SphereGeometry(0.12, 12, 9)), c(0, alto + 0.42, 0), { angulo: 90 })
    const geo = guardaGeo(new THREE.PlaneGeometry(LARG, 1, NX, NY))
    const m = new THREE.Mesh(geo, branco2)
    const rolo = poe(
      guardaGeo(new THREE.CylinderGeometry(1, 1, LARG + 0.1, 14).rotateZ(Math.PI / 2)),
      ...tinge("#fbf6ea", "#b7ada6"),
      60,
    )
    const o = new THREE.Group()
    o.applyMatrix4(c(-s * 0.84, alto - 0.05, 0))
    o.add(m, rolo)
    m.frustumCulled = false
    g.add(o)
    return { geo, rolo, d: dd, alto: alto - 1, i, u: -1 }
  })

  vivos.push((t) => {
    if (!g.visible) {
      return
    }
    for (const q of panos) {
      const u = suave(faixa(passeio.metroGuia, q.d - 16, q.d - 7))
      const a = q.geo.attributes.position as THREE.BufferAttribute
      if (Math.abs(passeio.metroGuia - q.d) > 46 && q.u === u) {
        continue
      }
      q.u = u
      const h = 0.25 + (q.alto - 0.25) * u
      const onda = (w: number) => 0.34 * w * w * Math.sin(t * 0.9 + q.i * 1.7 - w * 2.4) * (0.35 + 0.65 * u)
      for (let j = 0; j <= NY; j++) {
        for (let k = 0; k <= NX; k++) {
          const w = j / NY
          const n = j * (NX + 1) + k
          const x = (k / NX - 0.5) * LARG
          a.setXYZ(n, x + 0.05 * w * Math.sin(t * 0.7 + q.i), -h * w, onda(w) + 0.05 * w * Math.sin(x * 5 + t + w * 5))
        }
      }
      a.needsUpdate = true
      q.geo.computeVertexNormals()
      q.rolo.position.set(0.05 * Math.sin(t * 0.7 + q.i), -h, onda(1))
      const r0 = mix(0.27, 0.06, u)
      q.rolo.scale.set(1, r0, r0)
    }
  })

  for (const k of [V, Cr]) {
    k.fecha(g)
    yield
  }
  yield
}
