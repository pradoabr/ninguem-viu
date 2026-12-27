import * as THREE from "three"
import type { Punhado } from "../../tipos"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { LuzDosCreditos } from "./luz"

export function* montaTreino(cenario: Base & Plantio & Crescimento & Ferramentas & Esculturas & LuzDosCreditos) {
  const { matriz, punhado, lugarNovo, escuro, escuroL, tinge, guardaGeo, caixaGeo, fixa, rubro, rubroL, ouro, ouroL, papel } =
    cenario
  const g = lugarNovo(224, 306)
  const Ma = punhado(escuro, escuroL)
  const Pa = punhado(...papel)
  const Li = punhado(...tinge("#8f959a", "#4b5157"))
  const Co = [punhado(...tinge("#6d9fc2", "#173f67")), punhado(rubro, rubroL), punhado(ouro, ouroL)]
  const perna = guardaGeo(new THREE.CylinderGeometry(0.05, 0.06, 1, 7))
  const tela2 = caixaGeo(3.2, 2.3, 0.1)

  ;[
    [254, 3.9],
    [258, -4.6],
    [262.5, 4.2],
    [267, -4.4],
    [271.5, 4.1],
    [276, -5.2],
  ].forEach(([dd, l], i) => {
    const B = fixa(dd, l, -0.05, -Math.sign(l) * 0.36, 1.15)
    const em = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))
    const bl = (P: Punhado, x: number, y: number, w: number, h: number, q = 0.07) =>
      P.por(caixaGeo(w, h, 0.04), em(x, 2.35 + y, q, 0, 1, -0.08))
    for (const s of [-1, 1]) {
      Ma.por(perna, em(s * 0.95, 1.75, -0.12, 0, [1, 3.7, 1], -0.08, -s * 0.14))
    }
    Ma.por(perna, em(0, 1.6, -0.75, 0, [1, 3.5, 1], 0.3))
    Ma.por(caixaGeo(2.7, 0.09, 0.26), em(0, 1.14, 0.06))
    Pa.por(tela2, em(0, 2.35, 0, 0, 1, -0.08))
    if (i > 0) {
      bl(Li, 0, 0.92, 2.8, 0.07)
    }
    if (i > 0 && i < 4) {
      bl(Li, -0.7, 0.3, 1.3, 0.1)
      bl(Li, -0.8, 0.06, 1.1, 0.06)
    }
    if (i > 1 && i < 4) {
      bl(Li, 0.8, 0.12, 1.1, 0.9)
      for (const x of [-1, 0, 1]) {
        bl(Li, x, -0.72, 0.8, 0.44)
      }
    }
    if (i === 3) {
      bl(Co[1], 0.8, 0.12, 0.8, 0.6, 0.1)
    }
    if (i > 3) {
      bl(Co[0], 0, -0.62, 2.8, 0.62)
      Co[2].por(guardaGeo(new THREE.CylinderGeometry(0.42, 0.42, 0.05, 26).rotateX(Math.PI / 2)), em(0.6, 2.7, 0.07, 0, 1, -0.08))
      Co[1].por(guardaGeo(new THREE.ConeGeometry(0.17, 0.62, 12)), em(-0.5, 2.02, 0.16))
    }
  })

  for (const k of [Ma, Pa, Li, ...Co]) {
    k.fecha(g)
    yield
  }
  yield
}
