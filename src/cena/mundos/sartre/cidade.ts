import * as THREE from "three"
import type { Arvores } from "../../base/arvores"
import type { Crescimento } from "../../base/crescimento"
import type { Ferramentas } from "../../base/ferramentas"
import type { Moldes } from "../../base/moldes"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"

export function* montaCidade(cenario: Base & Pecas & Plantio & Crescimento & Ferramentas & Arvores & Moldes) {
  const {
    extruda,
    matriz,
    punhado,
    lugarNovo,
    escuro,
    escuroL,
    luzM,
    tinge,
    guardaGeo,
    caixaGeo,
    fixa,
    acasoPlantas,
    punhadoPedra,
  } = cenario
  yield
  const g = lugarNovo(40, 128)
  const P = punhadoPedra()
  const E = punhado(escuro, escuroL)
  const Lz = punhado(luzM, null)
  const Az = punhado(...tinge("#6f8f8c", "#27423f"))
  const Br = punhado(...tinge("#f1ead2", "#a9ad92"))

  const vao = (() => {
    const s = new THREE.Shape()
    s.moveTo(-0.36, 0)
    s.lineTo(-0.36, 1.35)
    s.quadraticCurveTo(0, 1.6, 0.36, 1.35)
    s.lineTo(0.36, 0)
    s.closePath()
    return guardaGeo(new THREE.ShapeGeometry(s, 8))
  })()
  const mold = caixaGeo(1.02, 0.1, 0.22)
  const grade = caixaGeo(1.1, 0.5, 0.05)
  const chami = caixaGeo(0.9, 1.3, 0.5)

  for (const lado of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const dd = 60 + i * 6.3 + (lado > 0 ? 1.8 : 0)
      const larg = 5.4
      const prof = 6
      const andares = 3 + ((i * 3 + (lado > 0 ? 1 : 0)) % 3)
      const alto = 3.4 + andares * 2.35
      const B = fixa(dd, lado * (10.6 + acasoPlantas() * 0.6), 0)
      B.elements[13] = -0.3
      const em = (...a: Parameters<typeof matriz>) => B.clone().multiply(matriz(...a))
      P.por(caixaGeo(prof, alto, larg), em(0, alto / 2, 0))
      P.por(caixaGeo(prof + 0.3, 0.22, larg + 0.3), em(0, alto, 0))
      const tq = guardaGeo(new THREE.CylinderGeometry(0.62, 0.74, 1, 4, 1).rotateY(Math.PI / 4))
      Az.por(tq, em(0, alto + 1.25, 0, 0, [prof, 2.4, larg]))
      E.por(chami, em(lado * 1.4, alto + 2.6, -1.2))
      E.por(caixaGeo(prof + 0.05, 0.14, larg + 0.05), em(0, 3.2, 0))
      const frente = em(0, 0, larg / 2 + 0.02)
      const rua = em((-lado * prof) / 2 - lado * 0.02, 0, 0, (-lado * Math.PI) / 2)
      for (const [F, n, w] of [
        [frente, 4, 1.4],
        [rua, 3, 1.6],
      ] as const) {
        for (let a = 0; a <= andares; a++) {
          for (let k = 0; k < n; k++) {
            const x = (k - (n - 1) / 2) * w
            const y = a === andares ? alto + 0.5 : 3.7 + a * 2.35
            const M = F.clone().multiply(matriz(x, y, a === andares ? -0.35 : 0))
            if (a < andares) {
              P.por(mold, M.clone().multiply(matriz(0, -0.05, 0.06)))
            }
            Lz.por(vao, M, {
              d: (i * 7 + a * 5 + k * 3 + (lado > 0 ? 2 : 0)) % 9 === 0 ? Math.max(1, dd - 14 - acasoPlantas() * 8) : -9999,
            })
            if (a === 1) {
              E.por(grade, M.clone().multiply(matriz(0, 0.2, 0.14)))
            }
          }
        }
      }
      if (i % 2) {
        const t2 = caixaGeo(larg * 0.8, 0.06, 1.2)
        Az.por(t2, rua.clone().multiply(matriz(0, 2.7, 0.6, 0, 1, 0.35)))
      }
    }
  }

  const seta = (() => {
    const s = new THREE.Shape()
    s.moveTo(0, -0.2)
    s.lineTo(1.35, -0.2)
    s.lineTo(1.65, 0)
    s.lineTo(1.35, 0.2)
    s.lineTo(0, 0.2)
    s.closePath()
    return guardaGeo(extruda(s, 0.07))
  })()
  const vara = guardaGeo(new THREE.CylinderGeometry(0.06, 0.08, 1, 8))
  const bola = guardaGeo(new THREE.SphereGeometry(0.24, 14, 10))
  const chap = guardaGeo(new THREE.ConeGeometry(0.3, 0.24, 8))

  ;[
    [69, -3.9],
    [79.5, 4.4],
    [87, -4.3],
    [95.5, 4],
    [102, -4.2],
  ].forEach(([dd, l], i) => {
    const h = 3.6 + (i % 3) * 0.5
    const b = fixa(dd, l, -0.1)
    E.por(vara, b.clone().multiply(matriz(0, h / 2, 0, 0, [1, h, 1])))
    E.por(chap, b.clone().multiply(matriz(0, h + 0.1, 0, 0, 0.6)))
    for (let k = 0; k < 4 + (i % 2); k++) {
      const s = (k + i) % 2 ? 1 : -1
      Br.por(
        seta,
        b
          .clone()
          .multiply(
            matriz(
              0,
              h - 0.4 - k * 0.48,
              0.08,
              s > 0 ? -0.25 + k * 0.17 : Math.PI + 0.3 - k * 0.2,
              1,
              0,
              (acasoPlantas() - 0.5) * 0.1,
            ),
          ),
        { v: { b, y: h - 0.4 - k * 0.48, p: 4, k: 0.05, f: (k * 0.37 + i * 0.21) % 1 } },
      )
    }
  })

  for (const [dd, l] of [
    [64, 3.7],
    [74, -3.8],
    [84, 3.9],
    [92, -3.9],
  ]) {
    const b = fixa(dd, l, -0.1)
    E.por(vara, b.clone().multiply(matriz(0, 2, 0, 0, [1.1, 4, 1.1])))
    Lz.por(bola, b.clone().multiply(matriz(0, 4.15, 0)), { d: 9999 })
    E.por(chap, b.clone().multiply(matriz(0, 4.45, 0)))
  }
  for (const k of [P, E, Lz, Az, Br]) {
    k.fecha(g)
    yield
  }
  yield
}
