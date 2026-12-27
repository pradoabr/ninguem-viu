import { ORDEM } from "../pensadores/garfos"
import { PINTOR, aguada2, misto2, noEmblema } from "./emblemas"
import { type Tela2, borrao } from "./papel"
import { sorteio } from "../util/conta"

export const BALAO_L = 260
export const BALAO_A = 330
export const NO_Y = 0.955

export const pintaBalao = (c: HTMLCanvasElement, id: string) => {
  const W = (c.width = BALAO_L)
  const H = (c.height = BALAO_A)
  const x = c.getContext("2d")!
  const q = sorteio(id.charCodeAt(0) * 7 + id.length)
  const [clara, escura] = PINTOR(id).cor
  const cx = W / 2
  const topo = 12
  const pe = 286
  const R = 116

  const lado = (k: number) => (y: Tela2) => {
    y.moveTo(cx, topo)
    y.bezierCurveTo(cx + k * R * 0.92, topo, cx + k * R * 1.14, topo + 96, cx + k * R * 0.86, topo + 168)
    y.bezierCurveTo(cx + k * R * 0.66, topo + 222, cx + k * R * 0.24, pe - 22, cx + k * 9, pe)
  }

  const gomo = (a: number, b: number) => (y: Tela2) => {
    lado(a)(y)
    y.lineTo(cx + b * 9, pe)
    y.bezierCurveTo(cx + b * R * 0.24, pe - 22, cx + b * R * 0.66, topo + 222, cx + b * R * 0.86, topo + 168)
    y.bezierCurveTo(cx + b * R * 1.14, topo + 96, cx + b * R * 0.92, topo, cx, topo)
    y.closePath()
  }

  const viva = misto2(clara, "#fff1d2", 0.1)
  const cortes = [-1, -0.8, -0.46, 0, 0.46, 0.8, 1]
  for (let i = 0; i < 6; i++) {
    const par = i % 2 === 0
    const tom = misto2(viva, escura, [0.44, 0.1, 0.02, 0.06, 0.2, 0.56][i])
    aguada2(x, W, H, gomo(cortes[i], cortes[i + 1]), par ? tom : misto2(tom, "#fff3dc", 0.22), escura, q, 12, 0.26, 0.4)
  }

  x.globalCompositeOperation = "source-atop"
  let g = x.createRadialGradient(cx - 26, 118, 6, cx - 10, 140, 128)
  g.addColorStop(0, "rgba(255,240,200,.62)")
  g.addColorStop(0.5, "rgba(255,224,160,.2)")
  g.addColorStop(1, "rgba(255,220,160,0)")
  x.fillStyle = g
  x.fillRect(0, 0, W, H)
  g = x.createLinearGradient(cx - R, 60, cx + R, 210)
  g.addColorStop(0.55, "rgba(30,20,60,0)")
  g.addColorStop(1, "rgba(30,20,60,.42)")
  x.fillStyle = g
  x.fillRect(0, 0, W, H)
  x.globalAlpha = 0.5
  x.fillStyle = "#fffaf0"
  x.beginPath()
  x.ellipse(cx - 66, 82, 9, 30, 0.42, 0, 7)
  x.fill()
  x.globalAlpha = 1
  x.globalCompositeOperation = "source-over"
  noEmblema(x, W, H, id, cx, 134, 58, ["#fff4dc", misto2(escura, "#1d1838", 0.3), "#ffd27a"], q)

  aguada2(
    x,
    W,
    H,
    (y) => {
      y.moveTo(cx - 10, pe - 3)
      y.lineTo(cx + 10, pe - 3)
      y.quadraticCurveTo(cx + 5, pe + 10, cx + 15, pe + 24)
      y.quadraticCurveTo(cx, pe + 17, cx - 15, pe + 24)
      y.quadraticCurveTo(cx - 5, pe + 10, cx - 10, pe - 3)
    },
    misto2(clara, escura, 0.45),
    escura,
    q,
    4,
    0.1,
    0.6,
  )
}

export const pintaMorro = (c: HTMLCanvasElement, tom: string, claro: boolean) => {
  const dpr = Math.min(1.5, devicePixelRatio || 1)
  const W = (c.width = Math.max(2, Math.round(c.clientWidth * dpr)))
  const H = (c.height = Math.max(2, Math.round(c.clientHeight * dpr)))
  const x = c.getContext("2d")!
  const q = sorteio(19)
  const u = Math.min(H / 260, W / 420)
  const fundo = claro
    ? ["#b9cbae", "#9db792", "#86a47e"]
    : [misto2(tom, "#1b2547", 0.62), misto2(tom, "#131b38", 0.76), misto2(tom, "#0c1229", 0.86)]

  const topo = (i: number, a: number) => {
    const d = (a - 0.5) * 2
    return H * (0.2 + i * 0.1 + 0.3 * d * d * (1 - i * 0.22) + 0.02 * Math.sin(a * 11 + i * 2.1) + 0.008 * Math.sin(a * 37 + i))
  }

  for (let i = 0; i < 3; i++) {
    x.globalAlpha = [0.5, 0.8, 1][i]
    aguada2(
      x,
      W,
      H,
      (y) => {
        y.moveTo(-9, H + 9)
        for (let k = 0; k <= 60; k++) {
          y.lineTo(-9 + (k / 60) * (W + 18), topo(i, k / 60))
        }
        y.lineTo(W + 9, H + 9)
        y.closePath()
      },
      fundo[i],
      misto2(fundo[i], claro ? "#4d6b4a" : "#070b1c", 0.6),
      q,
      40,
      0.55,
      0.4,
      true,
    )
    x.globalAlpha = [0.4, 0.75, 1][i]
    x.strokeStyle = misto2(fundo[i], claro ? "#4d6b4a" : "#8fa6c8", 0.28)
    x.lineCap = "round"
    for (let k = 0; k < W / (7 * u) / 1.4; k++) {
      const a = q()
      const px = a * W
      const py = topo(i, a) + 3
      const h = (6 + q() * 15) * u
      const t = (q() - 0.35) * 8 * u
      x.lineWidth = (0.8 + q() * 1.1) * u
      x.beginPath()
      x.moveTo(px, py)
      x.quadraticCurveTo(px + t * 0.2, py - h * 0.6, px + t, py - h)
      x.stroke()
    }
  }

  x.globalAlpha = 1
  const empe = c.clientWidth < innerHeight * 0.95

  ORDEM.forEach(({ id }, i) => {
    for (const lado of [0, 1]) {
      if (empe && lado) {
        continue
      }
      const a = empe ? 0.02 + 0.037 * i + q() * 0.015 : lado ? 0.6 + 0.045 * i + q() * 0.02 : 0.4 - 0.045 * i - q() * 0.02
      const px = a * W
      const py = topo(2, a) + 4
      const h = (15 + q() * 13) * u
      const r = (3 + q() * 1.6) * u
      const t = (q() - 0.4) * 9 * u
      x.strokeStyle = misto2(fundo[2], "#9fb48a", 0.45)
      x.lineWidth = 1.3 * u
      x.beginPath()
      x.moveTo(px, py)
      x.quadraticCurveTo(px, py - h * 0.6, px + t, py - h)
      x.stroke()
      x.fillStyle = PINTOR(id).cor[0]
      for (let p = 0; p < 5; p++) {
        const g = (p / 5) * 6.28 + i
        x.globalAlpha = 0.85
        borrao(x, px + t + Math.cos(g) * r * 0.9, py - h + Math.sin(g) * r * 0.9, r * 0.72, q, 0.3)
      }
      x.globalAlpha = 1
      x.fillStyle = "#ffe0a0"
      borrao(x, px + t, py - h, r * 0.45, q, 0.2)
    }
  })
}
