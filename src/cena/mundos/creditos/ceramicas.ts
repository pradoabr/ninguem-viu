import type { Ferramentas } from "../../base/ferramentas"
import type { Letreiros } from "../../base/letreiros"
import type { Plantio } from "../../base/plantio"
import type { Base } from "../../contexto"
import type { Atelie } from "./atelie"
import type { Volta } from "./volta"
import { sorteio } from "../../../util/conta"

export function montaCeramicas(cenario: Base & Plantio & Ferramentas & Letreiros & Volta & Atelie) {
  const { matriz, caixaGeo, lateS, fv, Ma, azul, cla, ocre, Ru, Li, mancha, cavalete, quadro2 } = cenario

  const cola = (x: CanvasRenderingContext2D) => {
    const rasga = (cor: string, a: number, b: number, w: number, h: number, g0: number, s0: number) => {
      const q = sorteio(s0)
      x.save()
      x.translate(a, b)
      x.rotate(g0)
      for (const [c, e] of [
        ["#fffaf0", 9],
        [cor, 0],
      ] as [string, number][]) {
        x.fillStyle = c
        x.beginPath()
        for (let i = 0; i <= 40; i++) {
          const u = i / 10
          const l = Math.floor(u) % 4
          const f = u % 1
          const X = l === 0 ? f : l === 1 ? 1 : l === 2 ? 1 - f : 0
          const Y = l === 0 ? 0 : l === 1 ? f : l === 2 ? 1 : 1 - f
          x.lineTo((X - 0.5) * (w + e * 2) + (q() - 0.5) * 9, (Y - 0.5) * (h + e * 2) + (q() - 0.5) * 9)
        }
        x.fill()
      }
      x.restore()
    }
    rasga("#7fa8c4", 150, 150, 230, 210, -0.12, 3)
    rasga("#e0b26e", 270, 300, 220, 250, 0.16, 5)
    rasga("#c9685f", 120, 370, 170, 160, 0.3, 7)
    rasga("#8fb086", 300, 110, 150, 120, 0.24, 9)
    rasga("#4d5f91", 210, 430, 260, 70, -0.05, 11)
    x.fillStyle = "#f8ecd2"
    x.beginPath()
    x.arc(255, 235, 62, 0, 7)
    x.fill()
    mancha(x, "#a48fc0", 255, 235, 44, 6)
  }

  cavalete(46, 4.5, -0.6, quadro2(cola, 1.55, 2), 2)

  {
    const b = fv(45.5, -4.7, 0, 0.35)
    const em = (...a: Parameters<typeof matriz>) => b.clone().multiply(matriz(...a))
    for (const x of [-1.4, 1.4]) {
      Ma.por(caixaGeo(0.12, 2.3, 0.6), em(x, 1.15, 0))
    }
    for (const y of [0.5, 1.25, 2]) {
      Ma.por(caixaGeo(2.9, 0.09, 0.66), em(0, y, 0))
    }
    const pote = [
      [
        [0, 0],
        [0.2, 0],
        [0.27, 0.2],
        [0.15, 0.42],
        [0.17, 0.5],
        [0, 0.44],
      ],
      [
        [0, 0],
        [0.14, 0],
        [0.3, 0.14],
        [0.31, 0.24],
        [0.26, 0.24],
        [0, 0.08],
      ],
      [
        [0, 0],
        [0.17, 0],
        [0.18, 0.34],
        [0.14, 0.36],
        [0, 0.32],
      ],
    ].map((l) => lateS(l, 22))
    ;[0.55, 1.3, 2.05].forEach((y, j) => {
      for (let k = 0; k < 4; k++) {
        ;[azul, cla, ocre, Ru, Li][(k * 2 + j) % 5].por(pote[(k + j) % 3], em(-1.02 + k * 0.68, y, 0.04 * ((k % 2) * 2 - 1), k), {
          angulo: 70,
        })
      }
    })
  }
}
