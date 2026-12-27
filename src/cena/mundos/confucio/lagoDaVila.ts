import * as THREE from "three"
import { giro, lugar } from "../../../caminho/trilho"
import type { Agua } from "../../base/agua"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Moldes } from "../../base/moldes"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { FerramentasConfucio } from "./ferramentas"
import { mix } from "../../../util/conta"

export function* montaLagoDaVila(
  cenario: Base & Plantio & Crescimento & Ferramentas & Arvores & Esculturas & Agua & Moldes & FerramentasConfucio,
) {
  const {
    matriz,
    AGUA,
    punhado,
    lugarNovo,
    luzM,
    tinge,
    guardaGeo,
    caixaGeo,
    acasoPlantas,
    funde,
    espelho,
    punhadoPedra,
    rocha,
    tetoC,
  } = cenario
  const g = lugarNovo(330, 460)
  const Lz = punhado(luzM, null)
  const Es = punhado(...tinge("#3f4a6d", "#141b35"))
  const Pl = punhado(...tinge("#55597c", "#1c2140"))
  const P = punhadoPedra()
  espelho(g, 472, 0, 230, 134)
  const c1 = guardaGeo(new THREE.BoxGeometry(2.3, 1.3, 1.9).translate(0, 0.65, 0))
  const t1 = funde([[tetoC(2.3, 1.9, 1, 0.34), matriz(0, 1.3, 0)]])
  const jn = caixaGeo(0.34, 0.42, 0.08)
  const rf = guardaGeo(new THREE.PlaneGeometry(0.34, 2.6).rotateX(-Math.PI / 2))

  for (let i = 0; i < 26; i++) {
    const u = i / 25
    const l = mix(-46, 46, u) + (acasoPlantas() - 0.5) * 2
    const dd = 452 + 10 * Math.pow(Math.abs(u - 0.5) * 2, 2) * -1 + acasoPlantas() * 5 + 6
    const e = 1.6 + acasoPlantas() * 1.1
    const p = lugar(dd, l, 0.1 + acasoPlantas() * 0.5)
    const b = matriz(p.x, p.y, p.z, giro(410) + (acasoPlantas() - 0.5) * 0.4, e)
    if (Math.abs(l) < 2.2) {
      continue
    }
    Es.por(c1, b, { angulo: 60 })
    Pl.por(t1, b, { angulo: 60 })

    const lz = i % 2 ? -(394 + ((i * 7) % 15)) : 397 + ((i * 5) % 12)
    for (const x of i % 3 ? [0] : [-0.42, 0.42]) {
      Lz.por(jn, b.clone().multiply(matriz(x, 0.72, 0.98)), { d: lz })
    }
    const q = lugar(dd - 5.5, l, AGUA + 0.04)
    Lz.por(rf, matriz(q.x, q.y, q.z, giro(410), [e, 1, e]), { d: lz })
  }

  for (const [dd, l, e] of [
    [470, -44, 9],
    [476, -14, 7],
    [478, 20, 8],
    [470, 48, 10],
  ]) {
    const p = lugar(dd, l, -1.6)
    P.por(rocha[Math.round(e) % 3], matriz(p.x, p.y, p.z, e, [e * 2.6, e * 0.34, e]), { angulo: 48 })
  }
  for (const k of [Lz, Es, Pl, P]) {
    k.fecha(g)
    yield
  }
}
