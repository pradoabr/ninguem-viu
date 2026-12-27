import { PINTOR, aguada2, misto2, noEmblema } from "./emblemas"
import { type Tela2, borrao } from "./papel"
import { sorteio } from "../util/conta"

export const pintaGravura = (c: HTMLCanvasElement, id: string, n: number) => {
  const W = (c.width = 560)
  const H = (c.height = 600)
  const x = c.getContext("2d")!
  const q = sorteio(id.length * 31 + n * 97 + id.charCodeAt(1))
  const [clara, escura] = PINTOR(id).cor
  const gira = (n * 1.9) % 6.28

  for (let k = 0; k < 3; k++) {
    x.globalAlpha = 0.5 - k * 0.1
    const a = gira + k * 2.2
    const tom = misto2(clara, "#fff6e4", 0.42 + k * 0.14)
    aguada2(
      x,
      W,
      H,
      (y) => {
        const s = sorteio(n * 13 + k + 5)
        y.beginPath()
        borraoP(y, W / 2 + Math.cos(a) * 42, H / 2 + Math.sin(a) * 40, 205 - k * 26, s)
      },
      tom,
      misto2(clara, escura, 0.3),
      q,
      20,
      0.26,
      0.32,
    )
  }

  x.globalAlpha = 0.45
  for (let i = 0; i < 16; i++) {
    const a = q() * 6.28
    const r = 205 + q() * 62
    x.fillStyle = i % 4 ? clara : "#d9a441"
    borrao(x, W / 2 + Math.cos(a) * r, H / 2 + Math.sin(a) * r, 2 + q() * 7, q, 0.4)
  }
  x.globalAlpha = 1
  noEmblema(x, W, H, id, W / 2, H / 2 + 6, 158, [misto2(clara, "#fff6e4", 0.62), misto2(clara, escura, 0.72), "#e5b04e"], q)
}

const borraoP = (x: Tela2, cx: number, cy: number, r: number, q: () => number) => {
  const p = Array.from({ length: 13 }, () => r * (0.84 + q() * 0.32))
  for (let i = 0; i <= 13; i++) {
    const a = (i / 13) * Math.PI * 2
    const a0 = ((i - 0.5) / 13) * Math.PI * 2
    const k = p[i % 13]
    const k0 = (p[(i + 12) % 13] + k) / 2
    if (!i) {
      x.moveTo(cx + Math.cos(a) * k, cy + Math.sin(a) * k)
    } else {
      x.quadraticCurveTo(cx + Math.cos(a0) * k0 * 1.05, cy + Math.sin(a0) * k0 * 1.05, cx + Math.cos(a) * k, cy + Math.sin(a) * k)
    }
  }
  x.closePath()
}
