import type { Bocas } from "../../base/bocas"
import type { Pecas } from "../../base/pecas"
import type { Base } from "../../contexto"

export function* montaBosqueDeColunas(cenario: Base & Pecas & Bocas) {
  const { poeColuna, acasoPedras } = cenario
  for (let i = 0; i < 38; i++) {
    const lado = (i % 2 ? 1 : -1) * (8 + Math.pow(acasoPedras(), 1.5) * 38)
    poeColuna(88 + acasoPedras() * 48, lado, Math.floor(acasoPedras() * 3), 0.7 + acasoPedras() * 0.5)
  }
  for (const [d, l, tp, e] of [
    [97, 8.5, 2, 0.8],
    [103, -9.5, 2, 1],
    [114, 6.8, 2, 0.75],
    [119, -7.4, 2, 0.9],
    [129, 9, 2, 1],
  ]) {
    poeColuna(d, l, tp, e, true)
  }
  yield
}
