import * as THREE from "three"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { LuzDosCreditos } from "./luz"

export function* montaRedeDeLuzes(cenario: Base & Plantio & Crescimento & Ferramentas & Arvores & Letreiros & LuzDosCreditos) {
  const { passeio, matriz, punhado, lugarNovo, escuro, escuroL, luzM, guardaGeo, noChao, galho, corda, halo } = cenario
  const g = lugarNovo(100, 238)
  const clar: number[] = []
  const clarD: number[] = []
  const Es = punhado(escuro, escuroL)
  const Lz = punhado(luzM, null)
  const bola = guardaGeo(new THREE.SphereGeometry(0.24, 14, 10))
  const nos: { p: THREE.Vector3; dd: number }[] = []
  for (let i = 0; i < 9; i++) {
    for (const s of [-1, 1]) {
      const dd = 157.5 + i * 1.6 + (s > 0 ? 0.8 : 0)
      const l = s * (4.4 + (i % 3) * 1.5)
      const h = 4.6 + ((i * 2 + (s > 0 ? 1 : 0)) % 4) * 0.8
      const b = noChao(dd, l, -0.3)
      const topo = b.clone().setY(b.y + h)
      galho(Es, b, topo, 0.09, 0.05)
      nos.push({ p: topo, dd })
    }
  }
  for (const n of nos) {
    Lz.por(bola, matriz(n.p.x, n.p.y, n.p.z), { d: -(n.dd - 19) })
    clar.push(n.p.x, n.p.y, n.p.z)
    clarD.push(n.dd - 20)
  }

  nos.forEach((n, i) => {
    for (const k of [1, 2, 3]) {
      const m = nos[i + k]
      if (!m || (k === 3 && i % 2)) {
        continue
      }
      corda(Es, n.p, m.p, 0.5 + (k % 2) * 0.35, 0.016, 8)
      const q = n.p.clone().lerp(m.p, 0.5)
      q.y -= 0.5 + (k % 2) * 0.35
      Lz.por(bola, matriz(q.x, q.y - 0.1, q.z, 0, 0.5), { d: -(n.dd - 17) })
      clar.push(q.x, q.y - 0.1, q.z)
      clarD.push(n.dd - 18)
    }
  })

  Es.fecha(g)
  yield
  Lz.fecha(g)
  halo(clar, clarD, g)
  passeio.fimRede = nos[nos.length - 1].p
  yield
}
