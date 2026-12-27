import { lugar } from "../../caminho/trilho"
import type { Ferramentas } from "../base/ferramentas"
import type { Materiais } from "../base/materiais"
import type { Plantio } from "../base/plantio"
import type { Terreno } from "../base/terreno"
import type { Base } from "../contexto"
import type { Caminhada } from "../passeio/caminhada"
import { faixa, mix, suave } from "../../util/conta"

export function preparaPoeSol(cenario: Base & Terreno & Materiais & Plantio & Ferramentas & Caminhada) {
  const { passeio, ambiente, outro, cv, uniformes, emCreditos, voltaCurta, vive, vetor2, olho, alvoV } = cenario

  const poeSol = ({ dc, sc, t, dt }: { dc: number; sc: number; t: number; dt: number }) => {
    const rd = ambiente.disco
    let raio = 0
    for (let j = 1; j < rd.length; j++) {
      if (passeio.metro >= rd[j - 1][0]) {
        raio = mix(rd[j - 1][1], rd[j][1], suave((passeio.metro - rd[j - 1][0]) / (rd[j][0] - rd[j - 1][0])))
      }
    }
    if (emCreditos) {
      raio *= 1 - 0.5 * passeio.recua
    }
    if (outro) {
      raio *= 1 - suave(passeio.sobeCeu)
    }
    lugar(dc + 60, 0, 0, passeio.vetor)
    if (passeio.noArco(sc)) {
      lugar(dc, 0, 0, vetor2)
    } else {
      vetor2.copy(olho)
    }
    const noFim = emCreditos ? suave(faixa(passeio.metro, 392, 408)) : 0
    let dir = Math.atan2(passeio.vetor.x - vetor2.x, -(passeio.vetor.z - vetor2.z)) + (passeio.emPe ? 0.05 : 0.1) * (1 - noFim)
    if (noFim) {
      dir += voltaCurta(Math.atan2(alvoV.x - olho.x, -(alvoV.z - olho.z)) - dir) * noFim
    }
    passeio.vetor.set(olho.x + Math.sin(dir) * 300, olho.y + ambiente.alto(passeio.metro), olho.z - Math.cos(dir) * 300)
    const dq = passeio.naTela(passeio.vetor)
    const pr = cv.width / passeio.largura
    uniformes.uDisco.value.set(dq.x * pr, cv.height - dq.y * pr, dq.prof > 0 ? raio : 0)
    passeio.vetor.set(olho.x - Math.sin(passeio.euler.y) * 900, olho.y, olho.z - Math.cos(passeio.euler.y) * 900)
    uniformes.uHoriz.value = cv.height - passeio.naTela(passeio.vetor).y * pr
    vive(t, dt)
  }

  return { poeSol }
}

export type PoeSol = ReturnType<typeof preparaPoeSol>
