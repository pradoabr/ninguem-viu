import * as THREE from "three"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Materiais } from "../../base/materiais"
import type { Moldes } from "../../base/moldes"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"

export function* montaEscrita(
  cenario: Base & Materiais & Pecas & Plantio & Crescimento & Ferramentas & Arvores & Esculturas & Moldes & Letreiros,
) {
  const {
    pinta,
    extruda,
    matriz,
    V3,
    punhado,
    lugarNovo,
    tinge,
    escuro,
    escuroL,
    guardaGeo,
    fixa,
    caixaGeo,
    galho,
    rubro,
    rubroL,
    punhadoPedra,
    lateS,
    escrito,
  } = cenario
  const g = lugarNovo(262, 372)
  const P = punhadoPedra()
  const Pa = punhado(...tinge("#ecd6a8", "#a67c4a"))
  const Es = punhado(escuro, escuroL)
  const Ma = punhado(...tinge("#a8774a", "#54301f"))
  const Ru = punhado(rubro, rubroL)
  const Pp = punhado(pinta({ tinta: ["#f1deb4", "#ae8450"], mole: true }), null, true)
  const col = lateS(
    [
      [0.5, 0],
      [0.52, 0.16],
      [0.4, 0.3],
      [0.38, 1],
      [0.33, 4.3],
      [0.3, 4.5],
      [0.46, 4.78],
      [0.5, 4.86],
      [0, 4.86],
    ],
    22,
  )
  const rolo = guardaGeo(new THREE.CylinderGeometry(0.085, 0.085, 0.86, 12).rotateX(Math.PI / 2))
  const miolo = guardaGeo(new THREE.CylinderGeometry(0.03, 0.03, 0.98, 8).rotateX(Math.PI / 2))
  const D1 = [335.8, 338.8, 341.8, 344.8, 347.8]

  for (const s of [-1, 1]) {
    for (const dd of D1) {
      const b = fixa(dd, s * 3.7, -0.1)
      P.por(col, b, { angulo: 60 })
      P.por(caixaGeo(1.16, 0.22, 1.16), b.clone().multiply(matriz(0, 5, 0)))
    }
    P.por(caixaGeo(1.1, 0.62, 13.4), fixa(341.8, s * 3.7, 5.3))
    P.por(caixaGeo(1.5, 0.2, 13.8), fixa(341.8, s * 3.7, 5.72))
    P.por(caixaGeo(1.5, 0.18, 13.6), fixa(341.8, s * 3.8, -0.02))

    D1.slice(0, -1).forEach((dd, k) => {
      const m = dd + 1.5
      if ((k + (s > 0 ? 1 : 0)) % 2 === 0) {
        const b = fixa(m, s * 4.15, 0.05, (-s * Math.PI) / 2)
        const em = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
        for (let y = 0; y < 5; y++) {
          Ma.por(caixaGeo(2, 0.07, 0.8), em(0, 0.2 + y * 0.66, 0))
          if (y < 4) {
            for (let i = 0; i < 9; i++) {
              if ((i * 5 + y * 3 + k) % 8 === 0) {
                continue
              }
              Pa.por(rolo, em(-0.84 + i * 0.21, 0.33 + y * 0.66, 0.02), { angulo: 60 })
              if (i % 3 === 0) {
                Ru.por(miolo, em(-0.84 + i * 0.21, 0.33 + y * 0.66, 0.02), { angulo: 60 })
              }
              if (i % 2 && i < 8) {
                Pa.por(rolo, em(-0.74 + i * 0.21, 0.5 + y * 0.66, 0.02), { angulo: 60 })
              }
            }
          }
        }
        for (const x of [-1.02, 1.02]) {
          Ma.por(caixaGeo(0.08, 2.9, 0.84), em(x, 1.5, 0))
        }
      } else {
        const b = fixa(m, s * 3.75, 0, (-s * Math.PI) / 2)
        const em = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
        const fo = guardaGeo(new THREE.PlaneGeometry(1.25, 2.7, 4, 12).translate(0, -1.35, 0))
        Pp.por(fo, em(0, 4.5, 0), { peso: (_x, y) => 0.08 * y * y })
        for (const y of [4.5, 1.8]) {
          Ma.por(guardaGeo(new THREE.CylinderGeometry(0.06, 0.06, 1.5, 10).rotateZ(Math.PI / 2)), em(0, y, 0), { angulo: 60 })
        }
        galho(Es, new V3(-0.6, 4.5, 0).applyMatrix4(b), new V3(-0.6, 5.2, 0).applyMatrix4(b), 0.015, 0.015)
        galho(Es, new V3(0.6, 4.5, 0).applyMatrix4(b), new V3(0.6, 5.2, 0).applyMatrix4(b), 0.015, 0.015)
        for (let i = 0; i < 8; i++) {
          for (const q of [-1, 1]) {
            Es.por(
              caixaGeo([0.8, 0.9, 0.72, 0.88, 0.4, 0.84, 0.9, 0.55][i], 0.045, 0.012),
              em(-0.06, 4.15 - i * 0.27, q * 0.03 + 0.005),
            )
          }
        }
      }
    })
  }

  for (const dd of [335.4, 348.2]) {
    const s = new THREE.Shape()
    s.moveTo(-4.7, 0)
    s.lineTo(0, 2)
    s.lineTo(4.7, 0)
    s.closePath()
    const h = new THREE.Path()
    h.moveTo(-3.5, 0.26)
    h.lineTo(3.5, 0.26)
    h.lineTo(0, 1.66)
    h.closePath()
    s.holes.push(h)
    const M = fixa(dd, 0, 5.8)
    P.por(guardaGeo(extruda(s, 0.7)), M)
    P.por(caixaGeo(9.4, 0.46, 0.8), M.clone().multiply(matriz(0, -0.2, 0)))
  }
  {
    const f = escrito("lembrar ou parecer que sabe", 0.44, "#5a3a22", 1400)
    f.applyMatrix4(fixa(335.4, 0, 5.62).multiply(matriz(0, 0, 0.42)))
    g.add(f)
  }
  for (const k of [P, Pa, Es, Ma, Ru, Pp]) {
    k.fecha(g)
    yield
  }
  yield
}
