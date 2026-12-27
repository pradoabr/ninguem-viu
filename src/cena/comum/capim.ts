import * as THREE from "three"
import { giro } from "../../caminho/trilho"
import type { Arvores } from "../base/arvores"
import type { Crescimento } from "../base/crescimento"
import type { Ferramentas } from "../base/ferramentas"
import type { Materiais } from "../base/materiais"
import type { Plantio } from "../base/plantio"
import type { Terreno } from "../base/terreno"
import type { Base } from "../contexto"
import { mix } from "../../util/conta"

export function* montaCapim(cenario: Base & Terreno & Materiais & Plantio & Crescimento & Ferramentas & Arvores) {
  const { passeio, ambiente, pinta, livre, matriz, punhado, guardaGeo, tinge, lugarNovo, noChao, acasoPlantas } = cenario
  passeio.anota = false

  const lam = (() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(
        [
          -0.012, 0, 0, 0.012, 0, 0, 0.034, 0.55, 0, -0.012, 0, 0, 0.034, 0.55, 0, 0.014, 0.55, 0, 0.014, 0.55, 0, 0.034, 0.55, 0,
          0.1, 1, 0,
        ],
        3,
      ),
    )
    g.setAttribute("normal", new THREE.Float32BufferAttribute(new Array(9).fill([0, 0.4, 0.9]).flat(), 3))
    return guardaGeo(g)
  })()

  const [cm] = tinge("#d9705f", "#8a2a40", true)
  const meio = pinta({ escuro: 0.45, mole: true })

  for (const [de, ate, n, rubro2] of ambiente.capim) {
    const g = lugarNovo(de - 45, ate + 4)
    const V = punhado(meio, null, true)
    const R1 = punhado(cm, null, true)
    for (let i = 0; i < n; i++) {
      const dd = mix(de, ate, acasoPlantas())
      const l = (i % 2 ? 1 : -1) * (2.9 + acasoPlantas() * acasoPlantas() * 13)
      const p = noChao(dd, l)
      if (p.y < -0.1 || !livre(dd, l, 0.1)) {
        continue
      }
      const a = 0.42 + acasoPlantas() * 0.5
      for (let k = 0; k < 8; k++) {
        ;(rubro2 && i % 4 === 0 ? R1 : V).por(
          lam,
          matriz(
            p.x + (acasoPlantas() - 0.5) * 0.5,
            p.y - 0.16,
            p.z + (acasoPlantas() - 0.5) * 0.4,
            giro(dd) + (acasoPlantas() - 0.5),
            [acasoPlantas() > 0.5 ? 1.3 : -1.3, a * (0.6 + acasoPlantas() * 0.6), 1],
          ),
          { peso: (_x, y) => y * y * a * 0.5 },
        )
      }
    }
    V.fecha(g)
    yield
    R1.fecha(g)
  }

  yield
}
