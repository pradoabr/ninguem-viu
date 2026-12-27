import { giro, lugar } from "../../../caminho/trilho"
import type { Materiais } from "../../base/materiais"
import type { Pecas } from "../../base/pecas"
import type { Placas } from "../../base/placas"
import type { Base } from "../../contexto"
import { perfil } from "../../../figuras/perfil"

export function* montaPortaSozinha(cenario: Base & Materiais & Pecas & Placas) {
  const { passeio, poe, extruda, arcoForma, poeHaste, placa, viradas } = cenario
  const portaG = extruda(arcoForma(7, 14, 3.6, 10.5, 0.1), 1.6)
  const portao = poe(portaG)
  lugar(356.6, 0, -0.3, portao.position)
  portao.rotation.y = giro(356.6)
  passeio.palco.add(portao)
  const vulto = placa(perfil("#120d24", null, false), 3.4)
  lugar(372, 11, -0.1, vulto.position)
  passeio.palco.add(vulto)
  viradas.push(vulto)
  for (const [d, l, i, e] of [
    [340, 9, 0.2, 1],
    [346, -11, -0.16, 1.2],
    [354, 14, -0.1, 0.9],
    [358, -8, 0.22, 0.8],
    [372, -17, 0.1, 1.2],
    [378, 11, -0.22, 1],
  ]) {
    poeHaste(d, l, i, e)
  }
  yield
}
