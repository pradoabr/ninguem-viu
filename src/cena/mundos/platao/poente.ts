import { lugar } from "../../../caminho/trilho"
import type { Agua } from "../../base/agua"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Moldes } from "../../base/moldes"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"

export function* montaPoente(cenario: Base & Pecas & Plantio & Crescimento & Ferramentas & Agua & Moldes) {
  const { colunas, matriz, punhado, lugarNovo, escuro, escuroL, noChao, espelho, punhadoPedra, ciprA, cipreste, rocha } = cenario
  const g = lugarNovo(330, 460)
  const P = punhadoPedra()
  const T = punhado(escuro, escuroL)
  const C1 = punhado(ciprA, null, true)
  espelho(g, 472, 0, 230, 134)
  for (const [dd, l, tp, e, inc] of [
    [392, -9, 2, 0.55, 0],
    [394, 10, 2, 0.6, 0.04],
    [401, -12, 2, 0.7, -0.05],
    [404, 13, 2, 0.42, 0.1],
  ]) {
    const p = noChao(dd, l, -0.6)
    P.por(colunas[tp], matriz(p.x, p.y, p.z, 0, e, 0, inc))
  }
  for (const [dd, l, h] of [
    [387, 8, 8],
    [390, -14, 11],
    [399, 16, 10],
  ]) {
    cipreste(T, C1, dd, l, h)
  }
  for (const [dd, l, e] of [
    [470, -46, 9],
    [492, -64, 14],
    [480, 58, 11],
    [505, 74, 15],
  ]) {
    const p = lugar(dd, l, -1.2)
    P.por(rocha[Math.round(e) % 3], matriz(p.x, p.y, p.z, e, [e * 1.7, e * 0.42, e]), { angulo: 48 })
  }
  P.fecha(g)
  yield
  T.fecha(g)
  yield
  C1.fecha(g)
}
