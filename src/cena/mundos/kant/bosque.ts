import * as THREE from "three"
import { lugar } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"

export function* montaBosque(cenario: Base & Pecas & Plantio & Crescimento & Ferramentas & Arvores & Esculturas) {
  const {
    tronco,
    troncoL,
    V3,
    matriz,
    punhado,
    lugarNovo,
    tinge,
    guardaGeo,
    tingeF,
    arvore,
    galho,
    acasoPlantas,
    papelC,
    papelCL,
    rubro,
    rubroL,
    env,
  } = cenario
  const g = lugarNovo(54, 158)
  const T = punhado(tronco, troncoL)
  const C1 = punhado(tingeF("#e88a78", "#9c3048"), null, true)
  const C2 = punhado(tingeF("#d2606a", "#651832"), null, true)
  const O = punhado(...tinge("#f6cf83", "#a8651f"))
  ;[
    [96, -13, 9, 3.4],
    [101, 14, 11, 3.8],
    [109, -17, 12, 4.2],
    [116, 13, 9, 3.2],
    [122, -13, 10, 3.6],
    [128, 18, 12, 4.4],
    [134, -19, 11, 4],
    [139, 14, 8, 3],
  ].forEach(([dd, l, a, w], i) => arvore(T, i % 2 ? C1 : C2, dd, l, a, w))
  const grade = guardaGeo(new THREE.TorusGeometry(0.62, 0.025, 5, 26).rotateX(Math.PI / 2))
  const vareta = guardaGeo(new THREE.CylinderGeometry(0.016, 0.016, 1.3, 5))
  const cupula = guardaGeo(new THREE.SphereGeometry(0.62, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2))
  const Ca = punhado(papelC, papelCL)
  const Se = punhado(rubro, rubroL)

  for (const [dd, l, y] of [
    [99, -7, 5.4],
    [106, 7.4, 6.4],
    [113, -8, 7.4],
    [121, 8, 6],
  ]) {
    const p = lugar(dd, l, 0)
    p.y = y
    galho(O, p.clone().add(new V3(0, 1.2, 0)), p.clone().add(new V3(0, 22, 0)), 0.02, 0.02)
    for (const h of [0, 0.65]) {
      O.por(grade, matriz(p.x, p.y + h - 0.65, p.z), { angulo: 70 })
    }
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2
      O.por(vareta, matriz(p.x + Math.cos(a) * 0.62, p.y, p.z + Math.sin(a) * 0.62), { angulo: 80 })
    }
    O.por(cupula, matriz(p.x, p.y + 0.62, p.z, 0, [1, 0.9, 1]), { angulo: 20 })
    for (let i = 0; i < 6; i++) {
      const w = 0.52
      const dy = i < 4 ? -0.6 + i * 0.045 : -0.28
      env(
        Ca,
        i < 3 ? null : Se,
        matriz(
          p.x + (acasoPlantas() - 0.5) * (i < 4 ? 0.22 : 0.1) + (i > 3 ? (i - 4.5) * 0.3 : 0),
          p.y + dy,
          p.z + (acasoPlantas() - 0.5) * 0.2,
          i < 4 ? acasoPlantas() * 3 : (i - 4.5) * 0.9,
          w,
          i < 4 ? -Math.PI / 2 : -0.22,
        ),
      )
    }
  }

  for (const k of [T, C1, C2, O, Ca, Se]) {
    k.fecha(g)
    yield
  }
  yield
}
