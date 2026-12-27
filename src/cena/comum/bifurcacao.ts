import * as THREE from "three"
import { raia } from "../../caminho/trilho"
import type { Crescimento } from "../base/crescimento"
import type { Esculturas } from "../base/esculturas"
import type { Ferramentas } from "../base/ferramentas"
import type { Pecas } from "../base/pecas"
import type { Plantio } from "../base/plantio"
import type { Base } from "../contexto"

export function* montaBifurcacao(cenario: Base & Pecas & Plantio & Crescimento & Ferramentas & Esculturas) {
  const {
    mundo,
    extruda,
    arcoForma,
    matriz,
    punhado,
    lugarNovo,
    escuro,
    escuroL,
    luzM,
    guardaGeo,
    fixa,
    papelC,
    papelCL,
    rubro,
    rubroL,
    env,
  } = cenario

  if (mundo !== "creditos") {
    const g = lugarNovo(318, 412)
    const P = punhado(papelC, papelCL)
    const Se = punhado(rubro, rubroL)
    const Es = punhado(escuro, escuroL)
    const Lz = punhado(luzM, null)
    const arco = guardaGeo(extruda(arcoForma(2.5, 3.7, 1.7, 3.05, 0.1), 0.5))
    const haste = guardaGeo(new THREE.CylinderGeometry(0.03, 0.045, 1.25, 7))
    const corpoL = guardaGeo(new THREE.CylinderGeometry(0.13, 0.16, 0.36, 8))
    const tampa = guardaGeo(new THREE.ConeGeometry(0.22, 0.16, 8))
    const laje = [0.52, 0.62, 0.46].map((r0, i) => guardaGeo(new THREE.CylinderGeometry(r0, r0 * 1.04, 0.12, 7 + i)))
    for (const s of [-1, 1]) {
      const M = fixa(377.5, s * 3, -0.12)
      P.por(arco, M)
      env(P, Se, M.clone().multiply(matriz(0, 3.34, 0.3, 0, 0.62)))
      for (const [dd, dl] of [
        [373.6, 1.7],
        [381, 1.2],
        [386, 1.2],
        [391, 1.3],
      ]) {
        const b = fixa(dd, s * (raia(dd) + dl), -0.05, s * 0.4)
        Es.por(haste, b.clone().multiply(matriz(0, 0.62, 0)), { angulo: 60 })
        Lz.por(corpoL, b.clone().multiply(matriz(0, 1.4, 0)), { d: -(dd - 10) })
        Es.por(tampa, b.clone().multiply(matriz(0, 1.65, 0)), { angulo: 50 })
      }
      for (let k = 0; k < 15; k++) {
        const dd = 370.6 + k * 1.95
        if (Math.abs(dd - 377.5) < 0.6) {
          continue
        }
        P.por(laje[k % 3], fixa(dd, s * (raia(dd) + 0.16 * Math.sin(k * 2.1)), -0.035, k * 1.3, [1, 1, 0.8]), { angulo: 50 })
      }
    }
    for (const k of [P, Se, Es, Lz]) {
      k.fecha(g)
    }
  }

  yield
}
