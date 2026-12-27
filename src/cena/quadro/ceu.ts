import { PENSA_D, PENSA_G } from "../../caminho/trilho"
import type { Materiais } from "../base/materiais"
import type { Terreno } from "../base/terreno"
import type { Base } from "../contexto"
import { NOME } from "../../pintura/shaders"
import { faixa, limita, mix, suave } from "../../util/conta"

export function preparaPintaLugar(cenario: Base & Terreno & Materiais) {
  const { mundo, passeio, calmo, ambiente, paleta, uniformes, corP, noiteN } = cenario

  const pintaLugar = ({ t }: { t: number }) => {
    let i = 0
    while (i < paleta.length - 2 && passeio.metro > paleta[i + 1].d) {
      i++
    }
    const k = suave((passeio.metro - paleta[i].d) / (paleta[i + 1].d - paleta[i].d))
    NOME.forEach((n, j) => uniformes[n].value.copy(paleta[i].c[j]).lerp(paleta[i + 1].c[j], k))
    if (passeio.volteiaP && passeio.posB > PENSA_D && passeio.posB < PENSA_D + PENSA_G) {
      const vp = passeio.posB - PENSA_D
      const w = faixa(vp, 8, 22) * (1 - faixa(vp, 224, 250))
      const a = limita((vp - 14) / 25, 0, 7)
      const i0 = Math.floor(a)
      const k0 = faixa(a - i0, 0.8, 1.02)
      NOME.forEach((n, j) => uniformes[n].value.lerp(passeio.v3cor.copy(corP[i0][j]).lerp(corP[Math.min(7, i0 + 1)][j], k0), w))
    }
    if ((mundo === "nietzsche" || mundo === "creditos") && passeio.sobeCeu > 0) {
      NOME.forEach((n, j) => uniformes[n].value.lerp(noiteN[j], 0.92 * suave(passeio.sobeCeu)))
    }
    uniformes.uD.value = passeio.metro
    uniformes.uTempo.value = calmo.matches ? 1 : t
    const noite = ambiente.noite(passeio.metro)
    uniformes.uPerto.value = ambiente.perto(passeio.metro)
    if (passeio.volteiaP && passeio.posB > PENSA_D) {
      const vp = passeio.posB - PENSA_D
      uniformes.uPerto.value = mix(uniformes.uPerto.value, 50, faixa(vp, 8, 30) * (1 - faixa(vp, PENSA_G - 20, PENSA_G + 4)))
    }
    return { noite }
  }

  return { pintaLugar }
}

export type PintaLugar = ReturnType<typeof preparaPintaLugar>
