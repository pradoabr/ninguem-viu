import { VOLTA_D, VOLTA_N, VOLTA_R, giro } from "../../../caminho/trilho"
import type { Arvores } from "../../base/arvores"
import type { Ferramentas } from "../../base/ferramentas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { Padroes } from "./padroes"
import type { Volta } from "./volta"

export function montaArcoDosDois(cenario: Base & Plantio & Ferramentas & Arvores & Volta & Padroes) {
  const { matriz, V3, caixaGeo, galho, copaG, fv, T, C1, C2, C3, cor3 } = cenario
  const M = fv(53, 0, 0)
  const em = (...a: Parameters<typeof matriz>) => M.clone().multiply(matriz(...a))
  const R0 = 3.1
  const topo = 2.3
  for (let k = 0; k < 5; k++) {
    cor3[k % 3].por(caixaGeo(0.72, 0.72, 0.72), em(-R0, 0.36 + k * 0.56, 0))
  }
  for (let k = 0; k < 8; k++) {
    const a = Math.PI - ((k + 0.5) / 8) * (Math.PI / 2)
    cor3[(k + 2) % 3].por(
      caixaGeo(0.7, 0.62, 0.72),
      em(Math.cos(a) * R0, topo + 0.3 + Math.sin(a) * 2.7, 0, 0, 1, 0, a - Math.PI / 2),
    )
  }
  const pts = [
    new V3(R0, -0.2, 0),
    new V3(R0 + 0.15, 1.2, 0.1),
    new V3(R0 - 0.1, topo + 0.4, 0),
    new V3(2.55, 4, 0.05),
    new V3(1.5, 4.9, 0),
    new V3(0.05, 5.2, 0),
  ].map((p) => p.applyMatrix4(M))
  for (let k = 1; k < pts.length; k++) {
    galho(T, pts[k - 1], pts[k], 0.2 - k * 0.024, 0.176 - k * 0.024)
  }
  for (let k = 0; k < 17; k++) {
    const u = k / 16
    const i = Math.min(4, Math.floor(u * 5))
    const c = pts[i].clone().lerp(pts[i + 1], u * 5 - i)
    const e = 0.34 + (k % 3) * 0.13
    ;[C1, C2, C3][k % 3].por(
      copaG[k % 4],
      matriz(
        c.x + Math.sin(k * 2) * 0.22,
        c.y + Math.cos(k * 3) * 0.2 + 0.1,
        c.z + Math.cos(k) * 0.3,
        giro(VOLTA_D) - (53 + VOLTA_N) / VOLTA_R + Math.sin(k) * 0.6,
        e,
      ),
      { peso: () => 0.06 },
    )
  }
}
