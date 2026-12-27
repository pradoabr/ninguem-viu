import * as THREE from "three"
import { lugar } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Materiais } from "../../base/materiais"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import { faixa } from "../../../util/conta"

export function* montaLampioes(cenario: Base & Materiais & Plantio & Crescimento & Ferramentas & Arvores) {
  const { passeio, poe, V3, matriz, punhado, lugarNovo, tinge, luzM, guardaGeo, vivos, galho } = cenario
  const g = lugarNovo(150, 262)
  const O = punhado(...tinge("#e9c680", "#7a5a34"))
  const Lz = punhado(luzM, null)
  const globo = guardaGeo(new THREE.SphereGeometry(0.26, 14, 10))
  const aro = guardaGeo(new THREE.TorusGeometry(0.34, 0.03, 6, 22).rotateX(Math.PI / 2))
  const tampa = guardaGeo(new THREE.ConeGeometry(0.22, 0.24, 10))
  const peca = new THREE.Group()
  g.add(peca)
  for (let i = 0; i < 8; i++) {
    for (const s1 of [-1, 1]) {
      const dd = 195.6 + i * 5.2
      const p = lugar(dd, s1 * 2.5, 0)
      const y = 5.3
      galho(O, new V3(p.x, y + 0.3, p.z), new V3(p.x, y + 4.4, p.z), 0.018, 0.018)
      Lz.por(globo, matriz(p.x, y, p.z), { d: -(dd - 17) })
      O.por(aro, matriz(p.x, y, p.z), { angulo: 70 })
      O.por(tampa, matriz(p.x, y + 0.34, p.z))
    }
  }
  O.fecha(peca)
  Lz.fecha(peca)
  const [ou, ouL] = tinge("#f0cd86", "#8d5f2c")
  const astro = new THREE.Group()
  const aneis: THREE.Object3D[] = []
  for (const [R1, e] of [
    [4.6, 0.13],
    [3.7, 0.09],
    [2.8, 0.07],
    [1.9, 0.06],
  ]) {
    const a = new THREE.Group()
    a.add(poe(guardaGeo(new THREE.TorusGeometry(R1, e, 8, 84)), ou, ouL, 70))
    const c = poe(guardaGeo(new THREE.SphereGeometry(0.16 + R1 * 0.045, 14, 10)), ou, ouL, 70)
    c.position.x = R1
    a.add(c)
    astro.add(a)
    aneis.push(a)
  }
  astro.add(poe(guardaGeo(new THREE.IcosahedronGeometry(0.7, 1)), ou, ouL, 10))
  lugar(246, 0, 15.5, astro.position)
  g.add(astro)

  vivos.push((t) => {
    if (!g.visible) {
      return
    }
    peca.visible = passeio.metro > 172
    aneis.forEach((a, i) => a.rotation.set(0.5 + i * 0.5 + t * 0.06 * (i % 2 ? 1 : -1), t * 0.09 * (i + 1) * 0.6, i * 0.4))
    astro.visible = passeio.metro > 184 && passeio.metro < 258
    astro.position.y = 15.5 + faixa(passeio.metro, 236, 258) * 22
  })

  yield
}
