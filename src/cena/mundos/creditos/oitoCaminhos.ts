import * as THREE from "three"
import type { Crescimento } from "../../base/crescimento"
import type { Esculturas } from "../../base/esculturas"
import type { Ferramentas } from "../../base/ferramentas"
import type { Gente } from "../../base/gente"
import type { Letreiros } from "../../base/letreiros"
import type { Moldes } from "../../base/moldes"
import type { Pecas } from "../../base/pecas"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { LuzDosCreditos } from "./luz"

export function montaOitoCaminhos(
  cenario: Base & Pecas & Plantio & Crescimento & Ferramentas & Esculturas & Moldes & Letreiros & Gente & LuzDosCreditos,
) {
  const {
    extruda,
    arcoForma,
    matriz,
    punhado,
    lugarNovo,
    guardaGeo,
    fixa,
    tinge,
    escuro,
    escuroL,
    caixaGeo,
    ouro,
    ouroL,
    liraG,
    punhadoPedra,
    lateG,
    lateS,
    torreM,
    papel,
    luzB2,
  } = cenario
  const g = lugarNovo(286, 400)
  const base = guardaGeo(new THREE.CylinderGeometry(1.7, 1.9, 0.5, 30))
  const P = punhadoPedra()
  const D6 = [
    [314.4, -6],
    [312.8, -11.8],
    [318.9, -6.4],
    [318.2, -12],
    [323.2, -6.4],
    [323.8, -12],
    [327.6, -6],
    [329.2, -11.8],
  ]
  const em = (k: number, y: number, ry = 0.3, e = 1) => fixa(D6[k][0], D6[k][1], y, ry, e)
  for (const k of D6.keys()) {
    P.por(base, em(k, 0.1, 0), { angulo: 50 })
  }
  const K = punhado(...tinge("#6d9fc2", "#173f67"))
  K.por(guardaGeo(extruda(arcoForma(2.5, 3.4, 1.4, 2.6), 0.9)), em(0, 0.35))
  K.por(guardaGeo(extruda(arcoForma(1.6, 1.5, 0.8, 1.1), 0.7)), em(0, 3.75))
  K.fecha(g)
  const Li = punhado(ouro, ouroL)
  Li.por(liraG(true)[0], em(1, 0.4, 0.3, 1.75), { angulo: 50 })
  Li.fecha(g)
  const Am = punhado(...tinge("#c9697a", "#6a1f35"))
  const Vi = punhado(...papel)

  {
    const M = em(2, 2.3, 0.3, 0.72)
    const vid = lateG(
      [
        [0.12, 0],
        [0.3, 0.3],
        [1, 1.1],
        [1.15, 1.9],
        [1, 2.5],
      ],
      24,
    )
    for (const s of [-1, 1]) {
      Vi.por(vid, M.clone().multiply(matriz(0, 0, 0, 0, [1, s, 1])), { angulo: 60 })
      Am.por(guardaGeo(new THREE.CylinderGeometry(1.45, 1.45, 0.24, 24)), M.clone().multiply(matriz(0, s * 2.6, 0)), {
        angulo: 60,
      })
    }
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2 + 0.4
      Am.por(
        guardaGeo(new THREE.CylinderGeometry(0.08, 0.08, 5.2, 7)),
        M.clone().multiply(matriz(Math.cos(a) * 1.3, 0, Math.sin(a) * 1.3)),
        { angulo: 60 },
      )
    }
  }

  Am.fecha(g)
  Vi.fecha(g)

  const Sa = punhado(...tinge("#8fae86", "#34523f"))
  const seta = (() => {
    const s = new THREE.Shape()
    s.moveTo(0, -0.24)
    s.lineTo(1.5, -0.24)
    s.lineTo(1.85, 0)
    s.lineTo(1.5, 0.24)
    s.lineTo(0, 0.24)
    s.closePath()
    return guardaGeo(extruda(s, 0.09))
  })()

  {
    const M = em(3, 0.3, 0.3)
    Sa.por(guardaGeo(new THREE.CylinderGeometry(0.09, 0.11, 4.4, 9)), M.clone().multiply(matriz(0, 2.2, 0)), { angulo: 60 })
    for (let k = 0; k < 4; k++) {
      Sa.por(seta, M.clone().multiply(matriz(0, 3.9 - k * 0.62, 0.1, k % 2 ? Math.PI + 0.25 : -0.2, 1)))
    }
  }
  Sa.fecha(g)
  const Mt = punhado(...tinge("#e9d3ae", "#8f6b4c"))
  const Mc = punhado(...tinge("#b9604e", "#5c2731"))
  const Me = punhado(escuro, escuroL)
  torreM(Mt, Mc, Me, em(4, 0.35, 0.3, 0.27))
  for (const q of [Mt, Mc, Me]) {
    q.fecha(g)
  }
  const Hx = punhado(...tinge("#9484c4", "#3b2f66"))
  const Hl = punhado(luzB2, null)

  {
    const M = em(5, 0.35, 0.3, 2.5)
    Hx.por(
      lateS(
        [
          [0, 0],
          [0.34, 0],
          [0.36, 0.09],
          [0.11, 0.17],
          [0.11, 0.34],
          [0.44, 0.48],
          [0.47, 0.6],
          [0.3, 0.68],
          [0, 0.68],
        ],
        28,
      ),
      M,
      { angulo: 70 },
    )
    Hx.por(guardaGeo(new THREE.TorusGeometry(0.14, 0.03, 8, 20)), M.clone().multiply(matriz(-0.55, 0.52, 0)), { angulo: 80 })
    Hl.por(guardaGeo(new THREE.SphereGeometry(0.13, 14, 12).scale(0.8, 1.8, 0.8)), M.clone().multiply(matriz(0.05, 0.93, 0)), {
      angulo: 90,
    })
  }

  Hx.fecha(g)
  Hl.fecha(g)
  P.fecha(g)

  {
    const M = em(6, 0.35, 0.3, 1)
    const c = (...a: Parameters<typeof matriz>) => M.clone().multiply(matriz(...a))
    const Ro = punhado(...tinge("#4fb0a2", "#155450"))
    const Pa = punhado(...tinge("#e6cf96", "#8f7040"))
    const Co = punhado(...tinge("#c9574a", "#6d2024"))
    const Ri = punhado(escuro, escuroL)
    for (const x of [-1.25, 1.25]) {
      Ro.por(guardaGeo(new THREE.CylinderGeometry(0.36, 0.36, 3.5, 24)), c(x, 1.75, 0), { angulo: 60 })
      Pa.por(guardaGeo(new THREE.CylinderGeometry(0.22, 0.22, 3.72, 18)), c(x, 1.75, 0), { angulo: 60 })
      for (const y of [0.85, 2.65]) {
        Co.por(guardaGeo(new THREE.TorusGeometry(0.37, 0.035, 7, 26).rotateX(Math.PI / 2)), c(x, y, 0), { angulo: 90 })
      }
    }
    for (let k = 0; k < 7; k++) {
      Pa.por(caixaGeo(0.255, 3.36, 0.07), c((k - 3) * 0.27, 1.75, 0.04 * (k % 2)))
      for (let w = 0; w < 7; w++) {
        if ((w * 5 + k * 3) % 4) {
          Ri.por(caixaGeo(0.12, 0.03, 0.02), c((k - 3) * 0.27, 1.05 + w * 0.24, 0.04 * (k % 2) + 0.045))
        }
      }
    }
    for (const y of [0.85, 2.65]) {
      Co.por(caixaGeo(1.9, 0.05, 0.16), c(0, y, 0.02))
    }
    for (const q of [Ro, Pa, Co, Ri]) {
      q.fecha(g)
    }
  }

  {
    const M = em(7, 0.35, 0.3, 1)
    const c = (...a: Parameters<typeof matriz>) => M.clone().multiply(matriz(...a))
    const Pq = punhado(...tinge("#e27f52", "#7f2f1f"))
    const Jq = punhado(luzB2, null)
    Pq.por(guardaGeo(extruda(arcoForma(2.5, 2.1, 0.95, 1.5, 0.05), 1.2)), c(0, 0, 0))
    Pq.por(caixaGeo(2.8, 0.34, 1.5), c(0, 2.2, 0))
    for (let k = 0; k < 6; k++) {
      for (const s of [-1, 1]) {
        Pq.por(caixaGeo(0.27, 0.34, 0.14), c((k - 2.5) * 0.49, 2.53, s * 0.67))
      }
    }
    Pq.por(caixaGeo(0.72, 1.7, 0.7), c(0.42, 3.1, 0))
    Pq.por(caixaGeo(0.98, 0.26, 0.96), c(0.42, 4.05, 0))
    for (const x of [-0.36, 0, 0.36]) {
      for (const s of [-0.4, 0.4]) {
        Pq.por(caixaGeo(0.17, 0.24, 0.14), c(0.42 + x, 4.28, s))
      }
    }
    Pq.por(guardaGeo(new THREE.ConeGeometry(0.42, 0.6, 4).rotateY(Math.PI / 4)), c(0.42, 4.5, 0))
    for (const x of [-0.85, 0.85]) {
      Jq.por(caixaGeo(0.22, 0.4, 0.05), c(x, 1.45, 0.61))
    }
    Pq.fecha(g)
    Jq.fecha(g)
  }
}
