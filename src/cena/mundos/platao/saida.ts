import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Moldes } from "../../base/moldes"
import type { Base } from "../../contexto"

export function* montaSaida(cenario: Base & Crescimento & Ferramentas & Arvores & Moldes) {
  const { punhado, lugarNovo, escuro, escuroL, fixa, acasoPlantas, punhadoPedra, ciprA, ciprB, rocha, cipreste } = cenario
  const g = lugarNovo(70, 196)
  const P = punhadoPedra()
  const T = punhado(escuro, escuroL)
  const C1 = punhado(ciprA, null, true)
  const C2 = punhado(ciprB, null, true)
  for (let i = 0; i < 34; i++) {
    const s = i % 2 ? 1 : -1
    const dd = 107 + i * 1.5
    const e = 0.7 + acasoPlantas() * 2.4 * (i < 12 ? 1.5 : 0.7)
    P.por(
      rocha[i % 3],
      fixa(dd, s * (5.4 + e * 1.1 + acasoPlantas() * 9), -0.2, acasoPlantas() * 6, [e, e * (0.7 + acasoPlantas() * 0.8), e]),
      { angulo: 48 },
    )
  }
  for (const [dd, l, h] of [
    [114, -6.4, 7],
    [117, 8.4, 9],
    [121, -9.6, 11],
    [126, 6.8, 8],
    [130, -7, 9.5],
    [133, 12, 12],
    [137, -12, 12],
    [141, 8, 8.5],
    [146, -16, 11],
    [151, 14, 10],
    [157, 18, 12],
    [168, 15, 9],
    [186, -13, 10],
    [189, 11, 11],
  ]) {
    cipreste(T, l > 0 === h > 9 ? C1 : C2, dd, l, h)
  }
  P.fecha(g)
  yield
  T.fecha(g)
  yield
  C1.fecha(g)
  yield
  C2.fecha(g)
  yield
}
