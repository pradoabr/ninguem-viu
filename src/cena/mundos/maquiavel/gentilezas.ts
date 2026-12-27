import { giro, lugar } from "../../../caminho/trilho"
import type { Bichos } from "../../base/bichos"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gentilezas } from "../../base/gentilezas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"

export function* montaGentilezasMaquiavel(cenario: Base & Plantio & Ferramentas & Bichos & Gentilezas) {
  const { passeio, V3, fixa, noChao, passarinho, pombos, gatinho, vagalumes } = cenario
  pombos(
    [
      [72.4, -2.9],
      [73.6, -3.8],
      [74, -2.4],
      [75.2, -3.3],
      [93, 2.8],
      [94.4, 3.5],
    ],
    4,
  )
  yield
  {
    const p = lugar(304.6, 2.6, 1.02)
    gatinho(p, giro(304.6) + 0.9, 304.6, "#e2964f", "#8f4a26", 0.72)
  }
  {
    const B = fixa(122, -5.8, 0, 0.5)
    const p = new V3(0.5, 3.1, 0.2).applyMatrix4(B)
    passarinho(
      p,
      giro(122) - 1.4,
      noChao(142, -3, 9.5),
      () => passeio.metro > 84 && passeio.metroGuia < 112.6,
      ["#d9573f", "#7c2230", "#f3d9a4"],
      false,
      1.5,
    )
  }
  vagalumes(376, 402, 14, 3, 7.5, 358)
}
