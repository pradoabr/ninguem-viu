import { VOLTA_R, naVolta } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Ferramentas } from "../../base/ferramentas"
import type { Plantio } from "../../base/plantio"
import type { Terreno } from "../../base/terreno"
import type { Base } from "../../contexto"
import type { Padroes } from "./padroes"
import type { Volta } from "./volta"

export function* montaMiolo(cenario: Base & Terreno & Plantio & Ferramentas & Arvores & Volta & Padroes) {
  const {
    relevo,
    V3,
    matriz,
    caixaGeo,
    tronco2,
    acasoPlantas,
    copaG,
    T,
    C1,
    C3,
    C2,
    azul,
    cla,
    ocre,
    Ru,
    Es,
    Ma,
    Ve,
    Li,
    Lz,
    Pa,
    C4,
    C5,
    g,
    cor3,
  } = cenario

  {
    const c = naVolta(0, VOLTA_R, 0)
    const h0 = Math.max(0, relevo(c.x, c.z))
    const topo = tronco2(T, new V3(c.x, h0, c.z), 5, 0.75, 0.3)
    for (let i = -4; i < 0; i++) {
      for (let j = 0; j < 5; j++) {
        for (let k = -2; k < 3; k++) {
          if ((i + 0.5) ** 2 + (j - 2) ** 2 * 1.2 + k * k > 15) {
            continue
          }
          cor3[(i + j + k + 60) % 3].por(
            caixaGeo(0.8, 0.8, 0.8),
            matriz(c.x + i * 0.86 + 0.3, topo.y - 1 + j * 0.86, c.z + k * 0.86),
          )
        }
      }
    }
    for (let k = 0; k < 40; k++) {
      const a = k * 2.4
      const y = acasoPlantas() * 4
      const r0 = Math.sqrt(Math.max(0, 1 - ((y - 2) / 2.5) ** 2)) * 3.6 * (0.4 + acasoPlantas() * 0.6)
      ;[C1, C3, C2][k % 3].por(
        copaG[k % 4],
        matriz(
          c.x + 0.7 + Math.abs(Math.cos(a)) * r0,
          topo.y - 0.9 + y,
          c.z + Math.sin(a) * r0,
          acasoPlantas() * 6,
          0.7 + acasoPlantas() * 0.4,
        ),
        { peso: () => 0.08 },
      )
    }
  }

  for (const k of [azul, cla, ocre, Ru, Es, Ma, Ve, Li, Lz, Pa, T, C1, C2, C3, C4, C5]) {
    k.fecha(g)
    yield
  }
}
