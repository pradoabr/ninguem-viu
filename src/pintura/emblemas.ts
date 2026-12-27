import { PORTAIS } from "../pensadores/portais"
import { type Tela2, borrao, graos, misto } from "./papel"

type Forma = [0 | 1 | 2, (x: Tela2) => void]
const poli = (x: Tela2, p: number[]) => {
  x.moveTo(p[0], p[1])
  for (let i = 2; i < p.length; i += 2) {
    x.lineTo(p[i], p[i + 1])
  }
  x.closePath()
}

const arcoP = (x: Tela2, l: number, topo: number, pe: number) => {
  x.moveTo(-l, pe)
  x.lineTo(-l, topo + l)
  x.arc(0, topo + l, l, Math.PI, 0)
  x.lineTo(l, pe)
  x.closePath()
}

const astroP = (x: Tela2, cx: number, cy: number, r: number, n = 4, dentro = 0.34) => {
  for (let i = 0; i < n * 2; i++) {
    const a = (i / n) * Math.PI - Math.PI / 2
    const k = i % 2 ? r * dentro : r
    x[i ? "lineTo" : "moveTo"](cx + Math.cos(a) * k, cy + Math.sin(a) * k)
  }
  x.closePath()
}

const discoP = (x: Tela2, cx: number, cy: number, r: number) => {
  x.moveTo(cx + r, cy)
  x.arc(cx, cy, r, 0, 7)
}
const anelP = (x: Tela2, r: number, e: number, de: number, ate: number) => {
  x.arc(0, 0, r, de, ate)
  x.arc(0, 0, r - e, ate, de, true)
  x.closePath()
}

const EMBLEMAS: Record<string, Forma[]> = {
  kant: [
    [1, (x) => arcoP(x, 0.62, -0.92, 0.62)],
    [0, (x) => arcoP(x, 0.43, -0.72, 0.62)],
    [
      2,
      (x) => {
        astroP(x, 0, -0.28, 0.24)
        discoP(x, -0.22, -0.02, 0.03)
        discoP(x, 0.2, 0.06, 0.035)
        discoP(x, 0.17, -0.52, 0.025)
      },
    ],
    [
      1,
      (x) => {
        x.rect(-0.5, 0.42, 1, 0.16)
      },
    ],
    [1, (x) => x.rect(-0.7, 0.6, 1.4, 0.16)],
    [1, (x) => x.rect(-0.9, 0.78, 1.8, 0.16)],
  ],
  platao: [
    [
      1,
      (x) => {
        x.moveTo(-0.98, 0.8)
        x.bezierCurveTo(-1, 0.1, -0.78, -0.62, -0.3, -0.84)
        x.bezierCurveTo(0.1, -1, 0.66, -0.74, 0.84, -0.2)
        x.bezierCurveTo(0.98, 0.2, 0.98, 0.5, 0.96, 0.8)
        x.closePath()
      },
    ],
    [
      0,
      (x) => {
        x.moveTo(-0.46, 0.8)
        x.bezierCurveTo(-0.6, 0.2, -0.4, -0.42, 0.02, -0.46)
        x.bezierCurveTo(0.46, -0.48, 0.62, 0.1, 0.52, 0.8)
        x.closePath()
      },
    ],
    [2, (x) => discoP(x, 0.08, 0.02, 0.21)],
    [
      2,
      (x) => {
        for (let i = 0; i < 9; i++) {
          const a = Math.PI + (i / 8) * Math.PI
          const c = Math.cos(a)
          const s = Math.sin(a)
          poli(x, [
            0.08 + c * 0.27 - s * 0.018,
            0.02 + s * 0.27 + c * 0.018,
            0.08 + c * 0.37,
            0.02 + s * 0.37,
            0.08 + c * 0.27 + s * 0.018,
            0.02 + s * 0.27 - c * 0.018,
          ])
        }
      },
    ],
    [
      1,
      (x) => {
        discoP(x, -0.12, 0.42, 0.065)
        poli(x, [-0.17, 0.5, -0.07, 0.5, -0.03, 0.8, -0.21, 0.8])
      },
    ],
    [
      1,
      (x) => {
        x.ellipse(0, 0.84, 1, 0.09, 0, 0, 7)
      },
    ],
  ],
  nietzsche: [
    [1, (x) => anelP(x, 0.94, 0.16, -1.25, 4.55)],
    [0, (x) => anelP(x, 0.66, 0.13, 0.5, 6.35)],
    [1, (x) => anelP(x, 0.42, 0.1, -2.4, 3.3)],
    [2, (x) => astroP(x, 0, 0, 0.24, 5, 0.44)],
    [
      1,
      (x) => {
        x.moveTo(0.22, -1.06)
        x.bezierCurveTo(0.44, -1.1, 0.58, -0.94, 0.56, -0.8)
        x.bezierCurveTo(0.42, -0.74, 0.26, -0.8, 0.2, -0.9)
        x.closePath()
      },
    ],
  ],
  sartre: [
    [1, (x) => x.rect(-0.62, -0.92, 1.12, 1.62)],
    [2, (x) => x.rect(-0.5, -0.8, 0.88, 1.5)],
    [1, (x) => poli(x, [-0.5, -0.8, 0.06, -0.62, 0.06, 0.92, -0.5, 0.7])],
    [
      0,
      (x) => {
        poli(x, [-0.4, -0.6, -0.04, -0.48, -0.04, 0.02, -0.4, -0.02])
        poli(x, [-0.4, 0.1, -0.04, 0.14, -0.04, 0.72, -0.4, 0.58])
      },
    ],
    [2, (x) => poli(x, [0.08, 0.7, 0.38, 0.7, 0.98, 0.96, 0.3, 0.96])],
    [2, (x) => discoP(x, -0.0, 0.1, 0.04)],
  ],
  montaigne: [
    [1, (x) => poli(x, [-0.46, -0.3, 0.42, -0.3, 0.5, 0.86, -0.54, 0.86])],
    [0, (x) => poli(x, [-0.6, -0.3, -0.02, -0.98, 0.56, -0.3])],
    [
      2,
      (x) => {
        x.moveTo(-0.13, 0.12)
        x.lineTo(-0.13, -0.06)
        x.arc(-0.02, -0.06, 0.11, Math.PI, 0)
        x.lineTo(0.09, 0.12)
        x.closePath()
      },
    ],
    [
      2,
      (x) => {
        x.rect(-0.3, 0.34, 0.1, 0.17)
        x.rect(0.17, 0.34, 0.1, 0.17)
      },
    ],
    [
      0,
      (x) => {
        x.moveTo(-0.16, 0.86)
        x.lineTo(-0.16, 0.66)
        x.arc(-0.02, 0.66, 0.14, Math.PI, 0)
        x.lineTo(0.12, 0.86)
        x.closePath()
      },
    ],
    [
      1,
      (x) => {
        for (const [a, b, k] of [
          [0.72, -0.62, 1],
          [0.92, -0.42, 0.7],
          [-0.8, -0.56, 0.8],
        ]) {
          x.moveTo(a - 0.14 * k, b - 0.05 * k)
          x.quadraticCurveTo(a - 0.05 * k, b - 0.08 * k, a, b)
          x.quadraticCurveTo(a + 0.05 * k, b - 0.08 * k, a + 0.14 * k, b - 0.05 * k)
          x.quadraticCurveTo(a + 0.05 * k, b - 0.02 * k, a, b + 0.05 * k)
          x.quadraticCurveTo(a - 0.05 * k, b - 0.02 * k, a - 0.14 * k, b - 0.05 * k)
        }
      },
    ],
    [0, (x) => x.ellipse(-0.02, 0.88, 0.95, 0.08, 0, 0, 7)],
  ],
  schopenhauer: [
    [2, (x) => discoP(x, 0, -0.34, 0.3)],
    [
      1,
      (x) => {
        x.rect(-0.9, -0.5, 0.26, 1.34)
        x.rect(0.64, -0.5, 0.26, 1.34)
        x.rect(-0.96, -0.6, 0.38, 0.11)
        x.rect(0.58, -0.6, 0.38, 0.11)
        discoP(x, -0.77, -0.72, 0.11)
        discoP(x, 0.77, -0.72, 0.11)
      },
    ],
    [
      1,
      (x) => {
        for (const s of [-1, 1]) {
          for (let i = 0; i < 4; i++) {
            const a = s * (0.56 - i * 0.135)
            const h = -0.26 + i * 0.15
            x.rect(a - 0.022, h, 0.044, 0.98 - h - 0.14 + i * 0.03)
            astroP(x, a, h - 0.05, 0.07, 4, 0.4)
          }
        }
      },
    ],
    [
      1,
      (x) => {
        for (const s of [-1, 1]) {
          poli(x, [s * 0.6, 0.02, s * 0.12, 0.3, s * 0.12, 0.35, s * 0.6, 0.07])
          poli(x, [s * 0.6, 0.62, s * 0.12, 0.72, s * 0.12, 0.77, s * 0.6, 0.67])
        }
      },
    ],
    [0, (x) => x.ellipse(0, 0.88, 0.98, 0.07, 0, 0, 7)],
  ],
  confucio: [
    [
      0,
      (x) => {
        x.moveTo(-0.5, -0.74)
        x.lineTo(0.52, -0.74)
        x.bezierCurveTo(0.44, -0.2, 0.6, 0.3, 0.5, 0.72)
        x.lineTo(-0.52, 0.72)
        x.bezierCurveTo(-0.44, 0.2, -0.6, -0.3, -0.5, -0.74)
      },
    ],
    [
      1,
      (x) => {
        for (const y of [-0.8, 0.76]) {
          x.rect(-0.66, y - 0.08, 1.32, 0.16)
          discoP(x, -0.72, y, 0.09)
          discoP(x, 0.72, y, 0.09)
        }
      },
    ],
    [
      1,
      (x) => {
        x.moveTo(-0.24, -0.46)
        x.quadraticCurveTo(0.02, -0.52, 0.28, -0.44)
        x.quadraticCurveTo(0.04, -0.38, -0.24, -0.46)
        x.moveTo(0, -0.58)
        x.quadraticCurveTo(0.08, -0.2, -0.02, 0.02)
        x.quadraticCurveTo(-0.08, -0.2, 0, -0.58)
        x.moveTo(-0.04, -0.12)
        x.quadraticCurveTo(-0.14, 0.12, -0.34, 0.2)
        x.quadraticCurveTo(-0.2, 0.02, -0.04, -0.12)
        x.moveTo(0.04, -0.12)
        x.quadraticCurveTo(0.14, 0.12, 0.36, 0.18)
        x.quadraticCurveTo(0.2, 0, 0.04, -0.12)
      },
    ],
    [
      1,
      (x) => {
        x.moveTo(-0.26, 0.38)
        x.quadraticCurveTo(0, 0.3, 0.1, 0.38)
        x.quadraticCurveTo(-0.02, 0.44, -0.26, 0.38)
      },
    ],
    [2, (x) => x.rect(0.22, 0.38, 0.17, 0.18)],
  ],
  maquiavel: [
    [
      1,
      (x) => {
        x.moveTo(-0.5, 0.82)
        x.lineTo(-0.5, -0.06)
        for (let i = 0; i < 5; i++) {
          const a = -0.5 + i * 0.22
          x.lineTo(a, -0.18)
          x.lineTo(a + 0.12, -0.18)
          x.lineTo(a + 0.12, -0.06)
          x.lineTo(a + 0.22, -0.06)
        }
        x.lineTo(0.5, 0.82)
        x.closePath()
      },
    ],
    [
      1,
      (x) => {
        for (const s of [-1, 1]) {
          x.rect(s * 0.68 - 0.21, -0.36, 0.42, 1.18)
          for (const k of [-0.24, -0.06, 0.12]) {
            x.rect(s * 0.68 + k, -0.5, 0.12, 0.16)
          }
        }
      },
    ],
    [
      1,
      (x) => {
        x.rect(-0.17, -0.62, 0.34, 0.6)
        for (const k of [-0.2, -0.05, 0.1]) {
          x.rect(k, -0.74, 0.1, 0.14)
        }
        x.rect(-0.014, -1.02, 0.028, 0.3)
      },
    ],
    [
      2,
      (x) => {
        x.moveTo(0.02, -1.02)
        x.quadraticCurveTo(0.16, -1.08, 0.26, -0.99)
        x.quadraticCurveTo(0.36, -0.93, 0.46, -0.96)
        x.quadraticCurveTo(0.38, -0.86, 0.46, -0.78)
        x.quadraticCurveTo(0.24, -0.76, 0.02, -0.84)
        x.closePath()
      },
    ],
    [
      0,
      (x) => {
        x.moveTo(-0.17, 0.82)
        x.lineTo(-0.17, 0.46)
        x.arc(0, 0.46, 0.17, Math.PI, 0)
        x.lineTo(0.17, 0.82)
        x.closePath()
      },
    ],
    [
      2,
      (x) => {
        x.rect(-0.72, -0.1, 0.08, 0.2)
        x.rect(0.64, -0.1, 0.08, 0.2)
        x.rect(-0.04, -0.48, 0.08, 0.18)
      },
    ],
    [0, (x) => x.ellipse(0, 0.85, 0.99, 0.07, 0, 0, 7)],
  ],
}

export const aguada2 = (
  x: Tela2,
  W: number,
  H: number,
  forma: (x: Tela2) => void,
  cor: string,
  funda: string,
  q: () => number,
  manchas = 14,
  raio = 0.3,
  beira = 0.5,
  macia = false,
) => {
  const c = document.createElement("canvas")
  c.width = W
  c.height = H
  const y = c.getContext("2d")!
  y.setTransform(x.getTransform())
  y.beginPath()
  forma(y)
  y.fillStyle = cor
  y.fill()
  y.globalCompositeOperation = "source-atop"
  const m = Math.min(W, H)
  y.setTransform(1, 0, 0, 1, 0, 0)

  for (let i = 0; i < manchas; i++) {
    y.globalAlpha = 0.16
    y.fillStyle = i % 3 ? misto2(cor, funda, 0.35 + q() * 0.6) : "#fffaf0"
    if (macia) {
      const a = q() * W
      const b = q() * H
      const r = m * raio * (0.6 + q())
      const g = y.createRadialGradient(a, b, 0, a, b, r)
      g.addColorStop(0, y.fillStyle as string)
      g.addColorStop(1, (y.fillStyle as string) + "00")
      y.fillStyle = g
      y.globalAlpha = i % 3 ? 0.34 : 0.07
      y.fillRect(a - r, b - r, r * 2, r * 2)
    } else {
      borrao(y, q() * W, q() * H, m * raio * (0.35 + q() * 0.75), q, 0.5)
    }
  }

  y.setTransform(x.getTransform())
  y.globalAlpha = beira
  y.strokeStyle = funda
  y.lineJoin = "round"
  const e = Math.abs(x.getTransform().a)
  y.lineWidth = Math.max(1.6, m * 0.011) / e
  y.beginPath()
  forma(y)
  y.stroke()
  y.setTransform(1, 0, 0, 1, 0, 0)
  y.globalAlpha = 0.5
  y.fillStyle = y.createPattern(graos(), "repeat")!
  y.fillRect(0, 0, W, H)
  x.save()
  x.setTransform(1, 0, 0, 1, 0, 0)
  x.drawImage(c, 0, 0)
  x.restore()
  c.width = c.height = 0
}

export const misto2 = (a: string, b: string, k: number) =>
  "#" +
  misto(a, b, k)
    .match(/\d+/g)!
    .map((n) => (+n).toString(16).padStart(2, "0"))
    .join("")
export const PINTOR = (id: string) => PORTAIS.find((p) => p.id === id)!

export const noEmblema = (
  x: Tela2,
  W: number,
  H: number,
  id: string,
  cx: number,
  cy: number,
  r: number,
  cores: [string, string, string],
  q: () => number,
) => {
  for (const [c, f] of EMBLEMAS[id]) {
    x.save()
    x.translate(cx, cy)
    x.scale(r, r)
    aguada2(x, W, H, f, cores[c], misto2(cores[c], "#231a33", c === 1 ? 0.55 : 0.42), q, 9, 0.2, 0.55)
    x.restore()
  }
}
